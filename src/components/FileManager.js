import "./filemanager-buttons.css";
import React, { useState } from "react";

function FileManager({ files, setFiles, activeFile, setActiveFile, search }) {
  const [newFileName, setNewFileName] = useState("");

  const addFile = () => {
    if (!newFileName.trim() || files[newFileName]) return;
    setFiles({ ...files, [newFileName]: "" });
    setActiveFile(newFileName);
    setNewFileName("");
  };

  const renameFile = (oldName, newName) => {
    if (!newName.trim() || files[newName]) return;
    const updatedFiles = { ...files };
    updatedFiles[newName] = updatedFiles[oldName];
    delete updatedFiles[oldName];
    setFiles(updatedFiles);
    setActiveFile(newName);
  };

  const deleteFile = (name) => {
    const updatedFiles = { ...files };
    delete updatedFiles[name];
    setFiles(updatedFiles);
    if (activeFile === name) {
      const remaining = Object.keys(updatedFiles);
      setActiveFile(remaining[0] || "");
    }
  };

  // Group files by extension and filter by search
  const grouped = { html: [], css: [], js: [], other: [] };
  Object.keys(files).forEach(name => {
    if (search && !name.toLowerCase().includes(search.toLowerCase())) return;
    if (name.endsWith(".html")) grouped.html.push(name);
    else if (name.endsWith(".css")) grouped.css.push(name);
    else if (name.endsWith(".js")) grouped.js.push(name);
    else grouped.other.push(name);
  });

  const sectionStyle = {
    marginTop: "16px",
    background: "#fff",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    padding: "10px 12px"
  };

  const fileRowStyle = name => ({
    display: "flex",
    alignItems: "center",
    marginBottom: "8px",
    background: activeFile === name ? "#e6f2fb" : "#f7f7f7",
    borderRadius: "6px",
    boxShadow: activeFile === name ? "0 2px 8px #0078d733" : "none",
    padding: "4px 0"
  });

  const icon = ext => {
    if (ext === "html") return <span style={{ color: "#e34c26", fontWeight: "bold", fontSize: "1.2em", marginRight: 6 }}>🟧</span>;
    if (ext === "css") return <span style={{ color: "#2965f1", fontWeight: "bold", fontSize: "1.2em", marginRight: 6 }}>🟦</span>;
    if (ext === "js") return <span style={{ color: "#f7df1e", fontWeight: "bold", fontSize: "1.2em", marginRight: 6 }}>🟨</span>;
    return <span style={{ color: "#888", fontWeight: "bold", fontSize: "1.2em", marginRight: 6 }}>📄</span>;
  };

  // Handle file upload
  const handleUpload = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = evt => {
      setFiles({ ...files, [file.name]: evt.target.result });
      setActiveFile(file.name);
    };
    if (file.type.startsWith("text") || file.type === "application/javascript" || file.type === "application/json" || file.type === "application/xml" || file.type === "application/xhtml+xml") {
      reader.readAsText(file);
    } else {
      reader.readAsDataURL(file); // For images, fonts, etc.
    }
    e.target.value = "";
  };

  return (
    <div style={{ padding: "18px 10px 10px 10px", borderBottom: "1px solid #eee", background: "linear-gradient(90deg,#f3f7fa 0%,#eaf6ff 100%)" }}>
      <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "8px" }}>
        <input
          type="text"
          value={newFileName}
          onChange={e => setNewFileName(e.target.value)}
          placeholder="New file name"
          style={{ padding: "6px 12px", borderRadius: "6px", border: "1px solid #b3d1f7", fontSize: "1em", background: "#f7fbff" }}
        />
        <button
          onClick={addFile}
          style={{
            padding: "6px 18px",
            borderRadius: "6px",
            border: "1px solid #0078d7",
            background: "#fff",
            color: "#0078d7",
            fontWeight: "bold",
            fontSize: "1em",
            cursor: "pointer",
            boxShadow: "0 2px 8px #0078d733",
            transition: "background 0.2s, color 0.2s"
          }}
          className="fm-btn fm-btn-add"
        >Add</button>
        <label
          style={{
            padding: "6px 18px",
            borderRadius: "6px",
            border: "1px solid #00bfae",
            background: "#fff",
            color: "#00bfae",
            fontWeight: "bold",
            fontSize: "1em",
            cursor: "pointer",
            boxShadow: "0 2px 8px #00bfae33",
            transition: "background 0.2s, color 0.2s"
          }}
          className="fm-btn fm-btn-upload"
        >
          Upload File
          <input type="file" style={{ display: "none" }} onChange={handleUpload} />
        </label>
      </div>
      {Object.entries({ HTML: grouped.html, CSS: grouped.css, JS: grouped.js, Other: grouped.other }).map(([label, arr]) => (
        arr.length > 0 && (
          <div key={label} style={sectionStyle}>
            <div style={{ fontWeight: "bold", fontSize: "1.1em", marginBottom: "8px", color: "#0078d7", letterSpacing: "1px" }}>{label} Files</div>
            {arr.map(name => (
              <div key={name} style={fileRowStyle(name)}>
                {icon(label.toLowerCase())}
                <button
                  style={{
                    background: "none",
                    color: "#0078d7",
                    border: "none",
                    fontWeight: "bold",
                    fontSize: "1em",
                    cursor: "pointer",
                    marginRight: "8px"
                  }}
                  onClick={() => setActiveFile(name)}
                >
                  {name}
                </button>
                <input
                  type="text"
                  defaultValue={name}
                  onBlur={e => {
                    if (e.target.value !== name) renameFile(name, e.target.value);
                  }}
                  style={{ padding: "2px 8px", borderRadius: "4px", border: "1px solid #b3d1f7", width: "120px", marginRight: "8px", fontSize: "1em" }}
                />
                <button
                  onClick={() => deleteFile(name)}
                  style={{
                    background: "#fff",
                    color: "#ff4d4f",
                    border: "1px solid #ff4d4f",
                    borderRadius: "4px",
                    padding: "2px 12px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    fontSize: "0.95em",
                    transition: "background 0.2s, color 0.2s"
                  }}
                  className="fm-btn fm-btn-delete"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )
      ))}
    </div>
  );
}

export default FileManager;
