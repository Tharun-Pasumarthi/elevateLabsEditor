import React, { useState, useRef, useEffect } from "react";

function ResizablePanels({ children }) {
  const [dividerX, setDividerX] = useState(0.5); // 50% split
  const containerRef = useRef();
  const dragging = useRef(false);

  useEffect(() => {
    const onMouseMove = e => {
      if (!dragging.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      let x = e.clientX - rect.left;
      let percent = Math.max(0.2, Math.min(0.8, x / rect.width));
      setDividerX(percent);
    };
    const onMouseUp = () => {
      dragging.current = false;
      document.body.style.cursor = "";
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  const onMouseDown = () => {
    dragging.current = true;
    document.body.style.cursor = "col-resize";
  };

  return (
    <div ref={containerRef} style={{ display: "flex", flex: 1, width: "100%", height: "100%", position: "relative", minHeight: 0 }}>
      <div style={{ flex: dividerX, minWidth: 0, height: "100%" }}>{children[0]}</div>
      <div
        style={{ width: "8px", cursor: "col-resize", background: "linear-gradient(90deg,#e3eaf2 0%,#0078d7 100%)", borderRadius: "6px", margin: "0 0.5px", zIndex: 2, position: "relative" }}
        onMouseDown={onMouseDown}
      />
      <div style={{ flex: 1 - dividerX, minWidth: 0, height: "100%" }}>{children[1]}</div>
    </div>
  );
}

export default ResizablePanels;
