import { app, BrowserWindow, globalShortcut, ipcMain, screen } from "electron";

let win;
let clickThrough = false;
let isBubble = false;


ipcMain.handle("send-to-gemini", async (_event, msg: string) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;

  if (!apiKey) {
    return "Defina VITE_GEMINI_API_KEY em um arquivo .env na raiz do projeto.";
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: msg }],
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API error:", errorText);
      return "Erro ao chamar o Gemini.";
    }

    const data: any = await response.json();
    const text =
      data?.candidates?.[0]?.content?.parts
        ?.map((p: any) => p?.text ?? "")
        .join("") ?? "";

    return text || "Sem resposta do Gemini.";
  } catch (err) {
    console.error("Gemini API exception:", err);
    return "Erro de rede ao chamar o Gemini.";
  }
});

app.whenReady().then(() => {
  win = new BrowserWindow({
    width: 420,
    height: 650,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: true,
    hasShadow: false,
    webPreferences: {
      preload: __dirname + "/preload.js"
    }
  });

  win.loadURL("http://localhost:5173");

  // 🔥 Modo invisível para OBS, Meet, Zoom
  win.setContentProtection(true);
  win.setAlwaysOnTop(true, "screen-saver");

  // 🎮 CTRL + ` abre/fecha
  globalShortcut.register("Control+`", () => {
    win.isVisible() ? win.hide() : win.show();
  });

  // 👻 CTRL + ALT + G = Ghost mode
  globalShortcut.register("Control+Alt+G", () => {
    clickThrough = !clickThrough;
    win.setIgnoreMouseEvents(clickThrough, { forward: true });
  });

  win.setMovable(true);

});

// Alterna entre o modo chat completo e o balão flutuante
ipcMain.handle("overlay-toggle-bubble", async () => {
  if (!win) return;

  isBubble = !isBubble;

  if (isBubble) {
    const display = screen.getPrimaryDisplay();
    const { width, height } = display.workAreaSize;

    // Tamanho e posição do balão (canto inferior direito)
    const bubbleSize = 90;
    win.setResizable(false);
    win.setSize(bubbleSize, bubbleSize);
    win.setPosition(width - bubbleSize - 20, height - bubbleSize - 20);
  } else {
    // Volta para o tamanho padrão do chat
    win.setResizable(true);
    win.setSize(420, 650);
    win.center();
  }
});
