// // // // export default function GraphVisualizer({ vertices, edges, activeNode, path }) {
// // // //   const radius = 150;
// // // //   const center = 200;

// // // //   const positions = Array.from({ length: vertices }, (_, i) => {
// // // //     const angle = (2 * Math.PI * i) / vertices;
// // // //     return {
// // // //       x: center + radius * Math.cos(angle),
// // // //       y: center + radius * Math.sin(angle)
// // // //     };
// // // //   });

// // // //   // 🔥 THIS FUNCTION MUST BE HERE (INSIDE COMPONENT)
// // // //   const isPathEdge = (u, v) => {
// // // //     if (!path || path.length < 2) return false;

// // // //     for (let i = 0; i < path.length - 1; i++) {
// // // //       const a = path[i];
// // // //       const b = path[i + 1];

// // // //       if ((a === u && b === v) || (a === v && b === u)) {
// // // //         return true;
// // // //       }
// // // //     }
// // // //     return false;
// // // //   };

// // // //   return (
// // // //     <svg width="400" height="400" style={{ border: "1px solid #ccc" }}>
      
// // // //       {/* Draw edges */}
// // // //       {edges.map((e, i) => (
// // // //         <g key={i}>
// // // //           <line
// // // //             x1={positions[e.from].x}
// // // //             y1={positions[e.from].y}
// // // //             x2={positions[e.to].x}
// // // //             y2={positions[e.to].y}
// // // //             stroke={isPathEdge(e.from, e.to) ? "green" : "black"}
// // // //             strokeWidth={isPathEdge(e.from, e.to) ? 4 : 1}
// // // //           />
// // // //           <text
// // // //             x={(positions[e.from].x + positions[e.to].x) / 2}
// // // //             y={(positions[e.from].y + positions[e.to].y) / 2}
// // // //             fontSize="12"
// // // //             fill="red"
// // // //           >
// // // //             {e.weight}
// // // //           </text>
// // // //         </g>
// // // //       ))}

// // // //       {/* Draw nodes */}
// // // //       {positions.map((p, i) => (
// // // //         <g key={i}>
// // // //           <circle
// // // //             cx={p.x}
// // // //             cy={p.y}
// // // //             r="15"
// // // //             fill={activeNode === i ? "orange" : "#4CAF50"}
// // // //           />
// // // //           <text x={p.x - 5} y={p.y + 5} fill="white">
// // // //             {i}
// // // //           </text>
// // // //         </g>
// // // //       ))}
// // // //     </svg>
// // // //   );
// // // // }
// // // export default function GraphVisualizer({ vertices, edges, activeNode, path }) {
// // //   const radius = 150;
// // //   const center = 200;

// // //   const positions = Array.from({ length: vertices }, (_, i) => {
// // //     const angle = (2 * Math.PI * i) / vertices;
// // //     return {
// // //       x: center + radius * Math.cos(angle),
// // //       y: center + radius * Math.sin(angle)
// // //     };
// // //   });

// // //   // 🔥 FINAL & CORRECT PATH EDGE CHECK
// // //   const isPathEdge = (u, v) => {
// // //     if (!path || path.length < 2) return false;

// // //     for (let i = 0; i < path.length - 1; i++) {
// // //       const a = Number(path[i]);
// // //       const b = Number(path[i + 1]);

// // //       if ((a === u && b === v) || (a === v && b === u)) {
// // //         return true;
// // //       }
// // //     }
// // //     return false;
// // //   };

// // //   return (
// // //     <svg width="400" height="400" style={{ border: "1px solid #ccc" }}>
// // //       {/* EDGES */}
// // //       {edges.map((e, i) => {
// // //         const u = Number(e.from);
// // //         const v = Number(e.to);

// // //         return (
// // //           <g key={i}>
// // //             <line
// // //               x1={positions[u].x}
// // //               y1={positions[u].y}
// // //               x2={positions[v].x}
// // //               y2={positions[v].y}
// // //               stroke={isPathEdge(u, v) ? "green" : "black"}
// // //               strokeWidth={isPathEdge(u, v) ? 4 : 1}
// // //             />
// // //             <text
// // //               x={(positions[u].x + positions[v].x) / 2}
// // //               y={(positions[u].y + positions[v].y) / 2}
// // //               fill="red"
// // //             >
// // //               {e.weight}
// // //             </text>
// // //           </g>
// // //         );
// // //       })}

// // //       {/* NODES */}
// // //       {positions.map((p, i) => (
// // //         <g key={i}>
// // //           <circle
// // //             cx={p.x}
// // //             cy={p.y}
// // //             r="15"
// // //             fill={activeNode === i ? "orange" : "#4CAF50"}
// // //           />
// // //           <text x={p.x - 5} y={p.y + 5} fill="white">
// // //             {i}
// // //           </text>
// // //         </g>
// // //       ))}
// // //     </svg>
// // //   );
// // // }
// // export default function GraphVisualizer({ vertices, edges, activeNode,path,busIndex }) {
// //   const radius = 150;
// //   const center = 200;

// //   const positions = Array.from({ length: vertices }, (_, i) => {
// //     const angle = (2 * Math.PI * i) / vertices;
// //     return {
// //       x: center + radius * Math.cos(angle),
// //       y: center + radius * Math.sin(angle)
// //     };
// //   });

// //   return (
// //     <svg width="400" height="400" style={{ border: "1px solid #ccc" }}>
      
// //       {/* EDGES */}
// //       {edges.map((e, i) => {
// //         const u = Number(e.from);
// //         const v = Number(e.to);

// //         return (
// //           <g key={i}>
// //             <line
// //               x1={positions[u].x}
// //               y1={positions[u].y}
// //               x2={positions[v].x}
// //               y2={positions[v].y}
// //               stroke="black"
// //               strokeWidth={1}
// //             />
// //             <text
// //               x={(positions[u].x + positions[v].x) / 2}
// //               y={(positions[u].y + positions[v].y) / 2}
// //               fill="red"
// //             >
// //               {e.weight}
// //             </text>
// //           </g>
// //         );
// //       })}

// //       {/* NODES */}
// //       {positions.map((p, i) => (
// //         <g key={i}>
// //           <circle
// //             cx={p.x}
// //             cy={p.y}
// //             r="15"
// //             fill={activeNode === i ? "orange" : "#4CAF50"}
// //           />
// //           {/* <text x={p.x - 5} y={p.y + 5} fill="white">
// //             {i}
// //           </text> */}
// //           {path && path[busIndex] !== undefined && (
// //   <text
// //     x={positions[path[busIndex]].x - 6}
// //     y={positions[path[busIndex]].y - 20}
// //     fontSize="20"
// //   >
// //     🚌
// //   </text>
// // )}

// //           <text x={p.x - 8} y={p.y + 5}>
// //   {String.fromCharCode(65 + i)}
// // </text>

// //         </g>
// //       ))}
// //     </svg>
// //   );
// // }
// import { useState, useEffect } from "react";

// export default function GraphVisualizer({
//   vertices,
//   edges,
//   activeNode,
//   path
// }) {

//   const radius = 140;
//   const center = 200;

//   const [positions, setPositions] = useState([]);

//   // 🔥 rebuild positions whenever vertices change
//   useEffect(() => {
//     const newPositions = Array.from({ length: vertices }, (_, i) => {
//       const angle = (2 * Math.PI * i) / vertices;

//       return {
//         x: center + radius * Math.cos(angle),
//         y: center + radius * Math.sin(angle)
//       };
//     });

//     setPositions(newPositions);

//   }, [vertices]);



//   const onDrag = (i, e) => {
//     const rect = e.target.ownerSVGElement.getBoundingClientRect();

//     const x = e.clientX - rect.left;
//     const y = e.clientY - rect.top;

//     const copy = [...positions];
//     copy[i] = { x, y };

//     setPositions(copy);
//   };


//   const isPathEdge = (u, v) => {
//     if (!path || path.length < 2) return false;

//     for (let i = 0; i < path.length - 1; i++) {
//       const a = path[i];
//       const b = path[i + 1];

//       if ((a === u && b === v) || (a === v && b === u))
//         return true;
//     }
//     return false;
//   };


//   if (!positions.length) return null; // 🔥 safety


//   return (
//     <svg
//       width="100%"
//       height="350"
//       style={{ maxWidth: "500px", border: "1px solid #ccc" }}
//     >

//       {/* EDGES */}
//       {edges.map((e, i) => (
//         <g key={i}>
//           <line
//             x1={positions[e.from]?.x}
//             y1={positions[e.from]?.y}
//             x2={positions[e.to]?.x}
//             y2={positions[e.to]?.y}
//             stroke={isPathEdge(e.from, e.to) ? "green" : "black"}
//             strokeWidth={isPathEdge(e.from, e.to) ? 4 : 1}
//           />

//           <text
//             x={(positions[e.from]?.x + positions[e.to]?.x) / 2}
//             y={(positions[e.from]?.y + positions[e.to]?.y) / 2}
//             fill="red"
//             fontSize="12"
//           >
//             {e.weight}
//           </text>
//         </g>
//       ))}

//       {/* NODES */}
//       {positions.map((p, i) => (
//         <g key={i}>
//           <circle
//             cx={p.x}
//             cy={p.y}
//             r="15"
//             fill={activeNode === i ? "orange" : "#4CAF50"}
//             style={{ cursor: "grab" }}
//             onMouseMove={(e) => e.buttons === 1 && onDrag(i, e)}
//           />
//           <text x={p.x - 6} y={p.y + 5} fill="white">
//             {String.fromCharCode(65 + i)}
//           </text>
//         </g>
//       ))}

//     </svg>
//   );
// }
import { useState, useEffect } from "react";

export default function GraphVisualizer({
  vertices = 0,
  edges = [],
  activeNode = null,
  path = []
}) {
  const radius = 140;
  const center = 200;

  const [positions, setPositions] = useState([]);

  // -----------------------------
  // Build node positions
  // -----------------------------
  useEffect(() => {
    if (!vertices || vertices <= 0) {
      setPositions([]);
      return;
    }

    const newPositions = [];

    for (let i = 0; i < vertices; i++) {
      const angle = (2 * Math.PI * i) / vertices;

      newPositions.push({
        x: center + radius * Math.cos(angle),
        y: center + radius * Math.sin(angle)
      });
    }

    setPositions(newPositions);
  }, [vertices]);

  // -----------------------------
  // Drag nodes
  // -----------------------------
  const onDrag = (i, e) => {
    const rect = e.target.ownerSVGElement.getBoundingClientRect(); 

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const copy = [...positions];
    copy[i] = { x, y };

    setPositions(copy);
  };

  // -----------------------------
  // Path highlight
  // -----------------------------
  const isPathEdge = (u, v) => {
    if (!path || path.length < 2) return false;

    for (let i = 0; i < path.length - 1; i++) {
      const a = Number(path[i]);
      const b = Number(path[i + 1]);

      if ((a === u && b === v) || (a === v && b === u)) {
        return true;
      }
    }
    return false;
  };

  // -----------------------------
  // SAFETY
  // -----------------------------
  if (!positions.length) return null;

  // -----------------------------
  // RENDER
  // -----------------------------
  return (
    <svg
      width="100%"
      height="380"
      style={{
        maxWidth: "650px",
        border: "1px solid #ccc",
        background: "#fafafa"
      }}
    >
      {/* ========= EDGES ========= */}
      {edges.map((e, i) => {
        const u = Number(e.from);
        const v = Number(e.to);

        // 🔥 CRITICAL FIX (NO NaN EVER)
        if (!positions[u] || !positions[v]) return null;

        const midX = (positions[u].x + positions[v].x) / 2;
        const midY = (positions[u].y + positions[v].y) / 2;

        return (
          <g key={i}>
            <line
              x1={positions[u].x}
              y1={positions[u].y}
              x2={positions[v].x}
              y2={positions[v].y}
              stroke={isPathEdge(u, v) ? "green" : "black"}
              strokeWidth={isPathEdge(u, v) ? 4 : 1}
            />

            <text
              x={midX}
              y={midY}
              fontSize="12"
              fill="red"
            >
              {e.weight}
            </text>
          </g>
        );
      })}

      {/* ========= NODES ========= */}
      {positions.map((p, i) => (
        <g key={i}>
          <circle
            cx={p.x}
            cy={p.y}
            r="16"
            fill={activeNode === i ? "orange" : "#4CAF50"}
            style={{ cursor: "grab" }}
            onMouseMove={(e) => e.buttons === 1 && onDrag(i, e)}
          />

          <text
            x={p.x - 6}
            y={p.y + 5}
            fill="white"
            fontSize="12"
          >
            {String.fromCharCode(65 + i)} {/* A B C D */}
          </text>
        </g>
      ))}
    </svg>
  );
}
