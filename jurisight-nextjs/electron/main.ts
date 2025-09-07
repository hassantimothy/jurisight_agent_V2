import { app, BrowserWindow, Menu, shell, ipcMain, dialog, systemPreferences } from "electron"
import { join } from "path"
import { isDev } from "./utils"

// Keep a global reference of the window object
let mainWindow: BrowserWindow | null = null

function createWindow(): void {
  // Create the browser window with security best practices
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1200,
    minHeight: 700,
    show: false,
    titleBarStyle: process.platform === "darwin" ? "hiddenInset" : "default",
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: join(__dirname, "preload.js"),
      webSecurity: true,
      allowRunningInsecureContent: false,
      experimentalFeatures: false,
      sandbox: false,
    },
    icon: join(__dirname, "../assets/icon.png"),
  })

  // Load the app
  if (isDev) {
    mainWindow.loadURL("http://localhost:3000")
    // Open DevTools in development
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(join(__dirname, "../.next/server/pages/index.html"))
  }

  // Show window when ready to prevent visual flash
  mainWindow.once("ready-to-show", () => {
    mainWindow?.show()

    // Focus on the window
    if (isDev) {
      mainWindow?.webContents.openDevTools()
    }
  })

  // Handle window closed
  mainWindow.on("closed", () => {
    mainWindow = null
  })

  // Handle external links
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: "deny" }
  })

  // Prevent navigation to external URLs
  mainWindow.webContents.on("will-navigate", (event, navigationUrl) => {
    const parsedUrl = new URL(navigationUrl)

    if (parsedUrl.origin !== "http://localhost:3000" && !isDev) {
      event.preventDefault()
    }
  })
}

// App event handlers
app.whenReady().then(() => {
  createWindow()
  createMenu()

  // macOS specific behavior
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit()
  }
})

// Security: Prevent new window creation
app.on("web-contents-created", (_, contents) => {
  contents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: "deny" }
  })
})

// Create application menu
function createMenu(): void {
  const template: any[] = [
    {
      label: "File",
      submenu: [
        {
          label: "New Document",
          accelerator: "CmdOrCtrl+N",
          click: () => {
            mainWindow?.webContents.send("menu-new-document")
          },
        },
        {
          label: "Open Document",
          accelerator: "CmdOrCtrl+O",
          click: async () => {
            const result = await dialog.showOpenDialog(mainWindow!, {
              properties: ["openFile"],
              filters: [
                { name: "Documents", extensions: ["pdf", "docx", "txt", "md"] },
                { name: "All Files", extensions: ["*"] },
              ],
            })

            if (!result.canceled && result.filePaths.length > 0) {
              mainWindow?.webContents.send("menu-open-document", result.filePaths[0])
            }
          },
        },
        { type: "separator" },
        {
          label: "Save",
          accelerator: "CmdOrCtrl+S",
          click: () => {
            mainWindow?.webContents.send("menu-save-document")
          },
        },
        {
          label: "Save As...",
          accelerator: "CmdOrCtrl+Shift+S",
          click: async () => {
            const result = await dialog.showSaveDialog(mainWindow!, {
              filters: [
                { name: "Documents", extensions: ["pdf", "docx", "txt", "md"] },
                { name: "All Files", extensions: ["*"] },
              ],
            })

            if (!result.canceled && result.filePath) {
              mainWindow?.webContents.send("menu-save-document-as", result.filePath)
            }
          },
        },
        { type: "separator" },
        {
          role: "quit",
        },
      ],
    },
    {
      label: "Edit",
      submenu: [
        { role: "undo" },
        { role: "redo" },
        { type: "separator" },
        { role: "cut" },
        { role: "copy" },
        { role: "paste" },
        { role: "selectall" },
      ],
    },
    {
      label: "View",
      submenu: [
        { role: "reload" },
        { role: "forceReload" },
        { role: "toggleDevTools" },
        { type: "separator" },
        { role: "resetZoom" },
        { role: "zoomIn" },
        { role: "zoomOut" },
        { type: "separator" },
        { role: "togglefullscreen" },
      ],
    },
    {
      label: "AI Tools",
      submenu: [
        {
          label: "Contract Analysis",
          accelerator: "CmdOrCtrl+1",
          click: () => {
            mainWindow?.webContents.send("menu-ai-contract-analysis")
          },
        },
        {
          label: "Legal Research",
          accelerator: "CmdOrCtrl+2",
          click: () => {
            mainWindow?.webContents.send("menu-ai-legal-research")
          },
        },
        {
          label: "Citation Check",
          accelerator: "CmdOrCtrl+3",
          click: () => {
            mainWindow?.webContents.send("menu-ai-citation-check")
          },
        },
        {
          label: "Risk Assessment",
          accelerator: "CmdOrCtrl+4",
          click: () => {
            mainWindow?.webContents.send("menu-ai-risk-assessment")
          },
        },
      ],
    },
    {
      label: "Window",
      submenu: [{ role: "minimize" }, { role: "close" }],
    },
    {
      role: "help",
      submenu: [
        {
          label: "About Jurisight",
          click: () => {
            dialog.showMessageBox(mainWindow!, {
              type: "info",
              title: "About Jurisight",
              message: "Jurisight Legal AI Assistant",
              detail: "Version 1.0.0\nPremium desktop application for legal professionals",
            })
          },
        },
      ],
    },
  ]

  const menu = Menu.buildFromTemplate(template)
  Menu.setApplicationMenu(menu)
}

// IPC handlers for file operations
ipcMain.handle("show-save-dialog", async () => {
  const result = await dialog.showSaveDialog(mainWindow!, {
    filters: [
      { name: "Documents", extensions: ["pdf", "docx", "txt", "md"] },
      { name: "All Files", extensions: ["*"] },
    ],
  })
  return result
})

ipcMain.handle("show-open-dialog", async () => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    properties: ["openFile", "multiSelections"],
    filters: [
      { name: "Documents", extensions: ["pdf", "docx", "txt", "md"] },
      { name: "All Files", extensions: ["*"] },
    ],
  })
  return result
})

ipcMain.handle("show-message-box", async (_, options) => {
  const result = await dialog.showMessageBox(mainWindow!, options)
  return result
})

// System integration
ipcMain.handle("get-system-theme", () => {
  if (process.platform === "darwin") {
    return systemPreferences.getEffectiveAppearance() === "dark" ? "dark" : "light"
  }
  return "light"
})

ipcMain.handle("get-app-version", () => {
  return app.getVersion()
})
