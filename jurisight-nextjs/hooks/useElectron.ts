"use client"

import { useEffect, useState } from "react"

export function useElectron() {
  const [isElectron, setIsElectron] = useState(false)
  const [electronAPI, setElectronAPI] = useState<Window["electronAPI"] | null>(null)

  useEffect(() => {
    // Check if we're running in Electron
    const checkElectron = () => {
      if (typeof window !== "undefined" && window.electronAPI) {
        setIsElectron(true)
        setElectronAPI(window.electronAPI)
      }
    }

    checkElectron()
  }, [])

  return {
    isElectron,
    electronAPI,
  }
}
