import { useState } from "react";

export default function CollapsibleSection({ title, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ marginTop: "15px" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: "#1976d2",
          color: "white",
          border: "none",
          padding: "6px 12px",
          cursor: "pointer",
          borderRadius: "4px"
        }}
      >
        {open ? "Hide" : "Explain"} {title}
      </button>

      <div
        style={{
          maxHeight: open ? "600px" : "0",
          overflow: "hidden",
          transition: "max-height 0.4s ease",
          marginTop: open ? "10px" : "0"
        }}
      >
        {open && (
          <div style={{ animation: "fadeIn 0.3s ease" }}>
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
