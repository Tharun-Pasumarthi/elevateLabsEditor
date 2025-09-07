import React, { useRef, useEffect } from "react";

function Preview({ code }) {
  const iframeRef = useRef(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (iframe) {
      iframe.srcdoc = code;
    }
  }, [code]);

  return (
    <div style={{ height: "100%", width: "100%", background: "#f4f4f4", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <iframe
        ref={iframeRef}
        title="Live Preview"
        style={{ width: "98%", height: "98%", border: "1px solid #ddd", borderRadius: "8px", background: "#fff" }}
        sandbox="allow-scripts"
      />
    </div>
  );
}

export default Preview;
