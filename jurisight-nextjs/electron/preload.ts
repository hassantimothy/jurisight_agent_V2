import { contextBridge, ipcRenderer } from "electron"
import type { SaveDialogReturnValue, OpenDialogReturnValue, MessageBoxOptions, MessageBoxReturnValue } from "electron"

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld("electronAPI", {
  // File operations
  showSaveDialog: () => ipcRenderer.invoke("show-save-dialog"),
  showOpenDialog: () => ipcRenderer.invoke("show-open-dialog"),
  showMessageBox: (options: MessageBoxOptions) => ipcRenderer.invoke("show-message-box", options),

  // System integration
  getSystemTheme: () => ipcRenderer.invoke("get-system-theme"),
  getAppVersion: () => ipcRenderer.invoke("get-app-version"),

  // Menu event listeners
  onMenuNewDocument: (callback: () => void) => {
    ipcRenderer.on("menu-new-document", callback)
  },
  onMenuOpenDocument: (callback: (filePath: string) => void) => {
    ipcRenderer.on("menu-open-document", (_, filePath) => callback(filePath))
  },
  onMenuSaveDocument: (callback: () => void) => {
    ipcRenderer.on("menu-save-document", callback)
  },
  onMenuSaveDocumentAs: (callback: (filePath: string) => void) => {
    ipcRenderer.on("menu-save-document-as", (_, filePath) => callback(filePath))
  },
  onMenuAIContractAnalysis: (callback: () => void) => {
    ipcRenderer.on("menu-ai-contract-analysis", callback)
  },
  onMenuAILegalResearch: (callback: () => void) => {
    ipcRenderer.on("menu-ai-legal-research", callback)
  },
  onMenuAICitationCheck: (callback: () => void) => {
    ipcRenderer.on("menu-ai-citation-check", callback)
  },
  onMenuAIRiskAssessment: (callback: () => void) => {
    ipcRenderer.on("menu-ai-risk-assessment", callback)
  },

  // Remove listeners
  removeAllListeners: (channel: string) => {
    ipcRenderer.removeAllListeners(channel)
  },
})

// Type definitions for the exposed API
export interface ElectronAPI {
  showSaveDialog: () => Promise<SaveDialogReturnValue>
  showOpenDialog: () => Promise<OpenDialogReturnValue>
  showMessageBox: (options: MessageBoxOptions) => Promise<MessageBoxReturnValue>
  getSystemTheme: () => Promise<"light" | "dark">
  getAppVersion: () => Promise<string>
  onMenuNewDocument: (callback: () => void) => void
  onMenuOpenDocument: (callback: (filePath: string) => void) => void
  onMenuSaveDocument: (callback: () => void) => void
  onMenuSaveDocumentAs: (callback: (filePath: string) => void) => void
  onMenuAIContractAnalysis: (callback: () => void) => void
  onMenuAILegalResearch: (callback: () => void) => void
  onMenuAICitationCheck: (callback: () => void) => void
  onMenuAIRiskAssessment: (callback: () => void) => void
  removeAllListeners: (channel: string) => void
}

declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
}
