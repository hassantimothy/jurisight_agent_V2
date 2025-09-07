"use client"

import { useElectron } from "./useElectron"
import { useCallback } from "react"

export function useFileOperations() {
  const { electronAPI, isElectron } = useElectron()

  const openFile = useCallback(async () => {
    if (!electronAPI) return null

    try {
      const result = await electronAPI.showOpenDialog()
      if (!result.canceled && result.filePaths.length > 0) {
        return result.filePaths[0]
      }
    } catch (error) {
      console.error("Error opening file:", error)
    }
    return null
  }, [electronAPI])

  const saveFile = useCallback(async () => {
    if (!electronAPI) return null

    try {
      const result = await electronAPI.showSaveDialog()
      if (!result.canceled && result.filePath) {
        return result.filePath
      }
    } catch (error) {
      console.error("Error saving file:", error)
    }
    return null
  }, [electronAPI])

  const showMessage = useCallback(
    async (options: {
      type: "info" | "warning" | "error" | "question"
      title: string
      message: string
      detail?: string
    }) => {
      if (!electronAPI) return null

      try {
        return await electronAPI.showMessageBox(options)
      } catch (error) {
        console.error("Error showing message:", error)
      }
      return null
    },
    [electronAPI],
  )

  return {
    isElectron,
    openFile,
    saveFile,
    showMessage,
  }
}
