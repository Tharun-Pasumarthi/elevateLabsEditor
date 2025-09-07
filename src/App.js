import React, { useState } from "react";
import Editor from "./components/Editor";
import Preview from "./components/Preview";
import LayoutSwitcher from "./components/LayoutSwitcher";
import FileManager from "./components/FileManager";
import ResizablePanels from "./components/ResizablePanels";


const defaultFiles = {
  "index.html": "<h1>Hello, world!</h1>",
  "style.css": "body { font-family: sans-serif; background: #f9f9f9; } h1 { color: #0078d7; }",
  "script.js": "console.log('Hello from JS!');"
};


function App() {
  const [files, setFiles] = useState(defaultFiles);
  const [activeFile, setActiveFile] = useState("index.html");
  const [layout, setLayout] = useState("side-by-side");
  const [search, setSearch] = useState("");

  // Get HTML, CSS, JS from files
  const html = files["index.html"] || "";
  const css = files["style.css"] || "";
  const js = files["script.js"] || "";

  // Replace <img src="filename"> with Data URLs if available
  let processedHtml = html;
  processedHtml = processedHtml.replace(/<img\s+[^>]*src=["']([^"']+)["'][^>]*>/gi, (match, src) => {
    if (files[src]) {
      return match.replace(src, files[src]);
    }
    return match;
  });

  const code = `
    <html>
      <head>
        <style>${css}</style>
      </head>
      <body>
        ${processedHtml}
        <script>${js}</script>
      </body>
    </html>
  `;

  // Update file content
  const setFileContent = (content) => {
    setFiles({ ...files, [activeFile]: content });
  };

  return (
  <div style={{ minHeight: "100vh", width: "100vw", display: "flex", flexDirection: "column", fontFamily: "Segoe UI, Arial, sans-serif", background: "radial-gradient(circle at 20% 20%, #eaf6ff 0%, #cbe7ff 40%, #f5f8fa 100%)" }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 40px 12px 40px",
        background: "linear-gradient(90deg,rgba(0,120,215,0.12) 0%,rgba(255,255,255,0.7) 100%)",
        boxShadow: "0 4px 24px #0078d733",
        borderRadius: "0 0 24px 24px",
        backdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 10
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <img src="/logo.svg" alt="Logo" style={{ width: 40, height: 40, borderRadius: "12px", boxShadow: "0 2px 8px #0078d733" }} />
          <span style={{ fontWeight: "bold", fontSize: "2em", letterSpacing: "2px", color: "#0078d7", textShadow: "0 2px 8px #0078d733" }}>Online Editor</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <input
            type="text"
            placeholder="Search files..."
            style={{
              padding: "8px 18px",
              borderRadius: "8px",
              border: "1px solid #b3d1f7",
              fontSize: "1em",
              background: "rgba(0,120,215,0.08)",
              boxShadow: "0 2px 8px #0078d733",
              outline: "none",
              transition: "border 0.2s"
            }}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>
  <div style={{ maxWidth: "1800px", width: "100%", margin: "0 auto", flex: 1, display: "flex", flexDirection: "column", minHeight: "0" }}>
    <FileManager files={files} setFiles={setFiles} activeFile={activeFile} setActiveFile={setActiveFile} search={search} />
        <LayoutSwitcher layout={layout} setLayout={setLayout} />
        {layout === "side-by-side" ? (
          <ResizablePanels>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", borderRight: "2px solid #e3eaf2", background: "#fff", borderRadius: "12px 0 0 12px", boxShadow: "0 2px 8px #e3eaf233", minWidth: "0", height: "calc(100vh - 120px)" }}>
              <Editor
                value={files[activeFile] || ""}
                language={activeFile.endsWith(".js") ? "javascript" : activeFile.endsWith(".css") ? "css" : "html"}
                onChange={setFileContent}
                fileName={activeFile}
              />
            </div>
            <div style={{ flex: 1, background: "#fff", borderRadius: "0 12px 12px 0", boxShadow: "0 2px 8px #e3eaf233", minWidth: "0", display: "flex", alignItems: "stretch", height: "calc(100vh - 120px)" }}>
              <Preview code={code} />
            </div>
          </ResizablePanels>
        ) : (
          <div style={{ flex: 1, background: "#fff", borderRadius: "12px", boxShadow: "0 2px 8px #e3eaf233", marginTop: "18px", display: "flex", alignItems: "stretch", height: "calc(100vh - 120px)" }}>
            <Preview code={code} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
