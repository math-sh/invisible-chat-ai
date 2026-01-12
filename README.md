# Invisible AI Overlay

An Electron-based, transparent, always-on-top AI assistant, this overlay allows you to interact with a powerful AI without leaving your current application context.

## ✨ Features

*   **Transparent Overlay:** The application window is transparent and stays on top of all other windows.
*   **Gemini Integration:** Seamlessly sends prompts to the Gemini API and displays the results.
*   **Ghost Mode:** Make the window click-through, so you can interact with the applications underneath.
*   **Bubble View:** Switch between a full chat interface and a minimalist floating bubble.
*   **Content Protection:** The window content is protected from being captured by screen recording software like OBS, Meet, or Zoom.
*   **Global Shortcuts:**
    *   `Ctrl + \``: Show/Hide the application window.
    *   `Ctrl + Alt + G`: Toggle Ghost Mode (click-through).

## 🛠️ Setup

### Prerequisites

*   [Node.js](https://nodejs.org/) (which includes `npm`)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/invisible-ai-overlay.git
    cd invisible-ai-overlay
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up your environment variables:**

    Create a file named `.env` in the root of the project and add your Gemini API key:

    ```
    VITE_GEMINI_API_KEY=YOUR_GEMINI_API_KEY
    ```

    You can get a Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

## 🚀 Usage

To run the application in development mode:

```bash
npm start
```

## 📦 Building the Application

To package the application for your current platform:

```bash
npm run package
```

To create a distributable installer:

```bash
npm run make
```

## 💻 Key Technologies

*   [Electron](https://www.electronjs.org/)
*   [React](https://reactjs.org/)
*   [TypeScript](https://www.typescriptlang.org/)
*   [Vite](https://vitejs.dev/)
*   [Electron Forge](https://www.electronforge.io/)

