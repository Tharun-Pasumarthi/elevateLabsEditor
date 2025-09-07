import React from "react";

function LayoutSwitcher({ layout, setLayout }) {
  return (
    <div style={{ display: "flex", gap: "10px", padding: "10px", background: "#f3f3f3", borderBottom: "1px solid #eee" }}>
      <button
        style={{
          padding: "6px 16px",
          borderRadius: "4px",
          border: layout === "side-by-side" ? "2px solid #0078d7" : "1px solid #ccc",
          background: layout === "side-by-side" ? "#e6f2fb" : "#fff",
          color: "#0078d7",
          fontWeight: "bold",
          cursor: "pointer"
        }}
        onClick={() => setLayout("side-by-side")}
      >
        Side by Side
      </button>
      <button
        style={{
          padding: "6px 16px",
          borderRadius: "4px",
          border: layout === "full-preview" ? "2px solid #0078d7" : "1px solid #ccc",
          background: layout === "full-preview" ? "#e6f2fb" : "#fff",
          color: "#0078d7",
          fontWeight: "bold",
          cursor: "pointer"
        }}
        onClick={() => setLayout("full-preview")}
      >
        Full Preview
      </button>
    </div>
  );
}

export default LayoutSwitcher;
