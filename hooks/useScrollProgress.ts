import { useRef } from "react"

export function useScrollProgress() {
  const progress = useRef<number>(0)
  return progress
}
