import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("overlay", {
  // Retorna uma Promise com a resposta do Gemini
  send: (msg: string) => ipcRenderer.invoke("send-to-gemini", msg),
  // Alterna entre o modo chat completo e o balão flutuante
  toggleBubble: () => ipcRenderer.invoke("overlay-toggle-bubble"),
});
