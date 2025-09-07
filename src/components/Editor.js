import React from "react";
import MonacoEditor from "@monaco-editor/react";

const editorStyle = {
  margin: "10px 0",
  border: "1px solid #eee",
  borderRadius: "6px",
  overflow: "hidden",
  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
};

function Editor({ value, onChange, language, fileName }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "10px" }}>
      <div style={{ fontWeight: "bold", marginBottom: "4px" }}>{fileName}</div>
      <MonacoEditor
        height="350px"
        language={language}
        value={value}
        onChange={onChange}
        options={{ fontSize: 14, minimap: { enabled: false }, automaticLayout: true }}
        style={editorStyle}
        theme="vs-light"
        editorDidMount={(editor) => {
          // Prevent auto focus or cursor jump
          editor.blur();
        }}
      />
    </div>
  );
}

export default Editor;
