import { useEffect, useState } from "react"

function WindowSizeInfo() {
  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth)
    window.addEventListener("resize", handleResize)
    
    // Cleanup Function สำหรับลบ Event Listener เมื่อ Component Unmount
    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <div className="card" style={{ padding: "16px 28px" }}>
      <p style={{ margin: 0, fontWeight: "bold" }}>
        📱 ความกว้างหน้าจอปัจจุบัน: <span style={{ color: "#4285f4" }}>{width}px</span>
      </p>
    </div>
  )
}

export default WindowSizeInfo