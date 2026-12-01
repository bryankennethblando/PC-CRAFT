import { useEffect, useRef, useState } from "react"
import { api, getToken, message, workspaceSaved } from "../api"
import type { CableSettings } from "./cableConfig"
import type { GuideProgress } from "./troubleshooting"

export type WorkspaceState =
  | { count: number; wiring: CableSettings }
  | { wiring: CableSettings; verified: boolean }
  | { guide: Omit<GuideProgress, "feedback" | "incorrect"> }

export type WorkspaceSave = {
  status: "in_progress" | "completed" | "abandoned"
  revision: number
  state: WorkspaceState
}

export function useWorkspaceSave(
  path: string | null,
  saved: WorkspaceSave | null,
  state: WorkspaceState,
  generation: number,
  importTabSave: boolean
) {
  const snapshot = JSON.stringify(state)
  const [token] = useState(getToken)
  const [status, setStatus] = useState("")
  const [error, setError] = useState("")
  const [retry, setRetry] = useState(0)
  const queue = useRef(Promise.resolve())
  const checkpoint = useRef({
    snapshot: importTabSave ? "" : snapshot,
    generation: 0,
    saved,
  })
  const pending = useRef<{ snapshot: string; generation: number }>(null)

  useEffect(() => {
    if (!path) return
    let active = true
    const current = checkpoint.current
    queue.current = queue.current.then(async () => {
      if (token !== getToken()) return
      if (
        !pending.current &&
        generation === current.generation &&
        (snapshot === current.snapshot || current.saved?.status === "completed")
      )
        return

      if (active) {
        setError("")
        setStatus("Saving progress…")
      }
      try {
        // Retry the same snapshot first in case the server committed before the connection failed.
        while (token === getToken()) {
          const next = pending.current ?? { snapshot, generation }
          if (
            !pending.current &&
            next.generation === current.generation &&
            (next.snapshot === current.snapshot ||
              current.saved?.status === "completed")
          )
            break
          pending.current = next
          current.saved = await api<WorkspaceSave>(path, "PUT", {
            revision: current.saved?.revision ?? 0,
            restart: next.generation !== current.generation,
            state: JSON.parse(next.snapshot),
          })
          current.snapshot = next.snapshot
          current.generation = next.generation
          pending.current = null
          window.dispatchEvent(new Event(workspaceSaved))
        }
        if (active) setStatus("Progress saved")
      } catch (failure) {
        if (active) {
          setStatus("")
          setError(message(failure))
        }
      }
    })
    return () => {
      active = false
    }
  }, [path, snapshot, generation, retry, token])

  return { status, error, retry: () => setRetry((value) => value + 1) }
}
