import { ImageResponse } from "next/og"

export const alt = "books: learn it once, keep it"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#ebe7da", color: "#16140f" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 40, fontWeight: 700 }}>
          <div style={{ display: "flex", position: "relative", width: 44, height: 52, borderRadius: 8, background: "#7F22FE" }}>
            <div style={{ position: "absolute", left: 26, top: 40, width: 11, height: 22, background: "#ff4f9a" }} />
          </div>
          books
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          <span>Learn it once.</span>
          <span style={{ color: "#2a4c9c" }}>Keep it.</span>
        </div>
        <div style={{ fontSize: 28, color: "#5c574b" }}>Guess first. Recall with the page hidden. Come back on a schedule.</div>
      </div>
    ),
    size,
  )
}
