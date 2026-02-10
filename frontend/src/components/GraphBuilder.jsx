// import { useState } from "react";
// import { createGraph } from "../api/transportApi";
// import GraphVisualizer from "./GraphVisualizer";
// import TimeComplexity from "./TimeComplexity";
// import AlgorithmComparison from "./AlgorithmComparison";
// import AlgorithmInfo from "./AlgorithmInfo";
// import CollapsibleSection from "./CollapsibleSection";

// export default function GraphBuilder({ onCreated, setVertices, setEdges }) {

//   // 🔹 LOCAL state (different names)
//   const [localVertices, setLocalVertices] = useState(5);
//   const [localEdges, setLocalEdges] = useState([]);

//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [weight, setWeight] = useState("");

// //   const addEdge = () => {
// //     setLocalEdges([
// //       ...localEdges,
// //       {
// //         from: Number(from),
// //         to: Number(to),
// //         weight: Number(weight)
// //       }
// //     ]);
// //     setFrom(""); setTo(""); setWeight("");
// //   };
// const addEdge = () => {
//   if (
//     from === "" ||
//     to === "" ||
//     weight === "" ||
//     Number(weight) <= 0
//   ) {
//     alert("Enter valid FROM, TO and POSITIVE weight");
//     return;
//   }

//   setLocalEdges([
//     ...localEdges,
//     {
//       from: Number(from),
//       to: Number(to),
//       weight: Number(weight)
//     }
//   ]);

//   setFrom("");
//   setTo("");
//   setWeight("");
// };



//   const submitGraph = async () => {
//     await createGraph({
//       vertices: Number(localVertices),
//       edges: localEdges.map(e => ({
//         from: Number(e.from),
//         to: Number(e.to),
//         weight: Number(e.weight)
//       }))
//     });

//     // 🔥 SEND DATA TO APP (THIS NOW WORKS)
//     setVertices(Number(localVertices));
//     setEdges(localEdges);

//     if (onCreated) onCreated(true);
//   };

//   return (
//     <div className="card">
//       <h2>1️⃣ Build City Graph</h2>
//       <button
//   onClick={async () => {

//     const sampleVertices = 4;

//     const sampleEdges = [
//       { from: 0, to: 1, weight: 2 },
//       { from: 1, to: 2, weight: 3 },
//       { from: 2, to: 3, weight: 1 },
//       { from: 0, to: 3, weight: 5 }
//     ];

//     // 🔥 update local preview
//     setLocalVertices(sampleVertices);
//     setLocalEdges(sampleEdges);

//     // 🔥 ALSO create graph in backend
//     await createGraph({
//       vertices: sampleVertices,
//       edges: sampleEdges
//     });

//     // 🔥 update app state
//     setVertices(sampleVertices);
//     setEdges(sampleEdges);

//     if (onCreated) onCreated(true);
//   }}
// >
//   Load Sample City
// </button>


//       <label>Number of Stops:</label>
//       <input
//         type="number"
//         value={localVertices}
//         onChange={e => setLocalVertices(e.target.value)}
//       />

//       <h4>Add Road</h4>
//       <input placeholder="From" value={from} onChange={e => setFrom(e.target.value)} />
//       <input placeholder="To" value={to} onChange={e => setTo(e.target.value)} />
//       <input placeholder="Distance" value={weight} onChange={e => setWeight(e.target.value)} />
//       <button onClick={addEdge}>Add Edge</button>

//       <ul>
//         {localEdges.map((e, i) => (
//           <li key={i}>
//             {e.from} ↔ {e.to} ( {e.weight} )
//           </li>
//         ))}
//       </ul>

//       {/* 🔷 Local preview */}
//       <GraphVisualizer vertices={localVertices} edges={localEdges} />

//       <button onClick={submitGraph}>Create Graph</button>

//       {/* 📘 Floyd–Warshall explanation */}

//     </div>
//   );  
// }
import { useState } from "react";
import { createGraph } from "../api/transportApi";
import GraphVisualizer from "./GraphVisualizer";
import AlgorithmInfo from "./AlgorithmInfo";
import TimeComplexity from "./TimeComplexity";
import AlgorithmComparison from "./AlgorithmComparison";
import CollapsibleSection from "./CollapsibleSection";


export default function GraphBuilder({ onCreated, setVertices, setEdges }) {

  const [localVertices, setLocalVertices] = useState(4);
  const [localEdges, setLocalEdges] = useState([]);

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [weight, setWeight] = useState("");

  // 🔥 convert letter/number → index
  const toIndex = (val) => {
    if (isNaN(val)) return val.toUpperCase().charCodeAt(0) - 65;
    return Number(val);
  };

  const addEdge = () => {

    if (!from || !to || !weight) return;

    setLocalEdges([
      ...localEdges,
      {
        from: toIndex(from),
        to: toIndex(to),
        weight: Number(weight)
      }
    ]);

    setFrom("");
    setTo("");
    setWeight("");
  };

  // 🔥 random city generator
  const randomCity = () => {

    const v = 5;
    const e = [];

    for (let i = 0; i < v; i++) {
      for (let j = i + 1; j < v; j++) {
        if (Math.random() < 0.5) {
          e.push({
            from: i,
            to: j,
            weight: Math.floor(Math.random() * 9) + 1
          });
        }
      }
    }

    setLocalVertices(v);
    setLocalEdges(e);
  };

  const submitGraph = async () => {

    await createGraph({
      vertices: localVertices,
      edges: localEdges
    });

    setVertices(localVertices);
    setEdges(localEdges);

    if (onCreated) onCreated(true);
  };

  return (
    <div className="card">

      <h2>1️⃣ Build City Graph</h2>

      <button onClick={randomCity}>🎲 Random City</button>

      <br /><br />

      <input
        type="number"
        value={localVertices}
        onChange={e => setLocalVertices(Number(e.target.value))}
      />

      <h4>Add Road</h4>

      <input
        placeholder="From (A/B/0)"
        value={from}
        onChange={e => setFrom(e.target.value)}
      />

      <input
        placeholder="To (B/C/1)"
        value={to}
        onChange={e => setTo(e.target.value)}
      />

      <input
        placeholder="Weight"
        value={weight}
        onChange={e => setWeight(e.target.value)}
      />

      <button onClick={addEdge}>Add Edge</button>

      <GraphVisualizer
        vertices={localVertices}
        edges={localEdges}
      />

      <button onClick={submitGraph}>Create Graph</button>

          <CollapsibleSection title="Floyd–Warshall">
      <AlgorithmInfo
        title="Floyd–Warshall Algorithm"
        why="Precomputes shortest distances between all pairs of bus stops."
        input="City graph"
        output="Distance matrix of all stop pairs"
      />

      <TimeComplexity
        algorithm="Floyd–Warshall Algorithm"
        time="O(V³)"
        space="O(V²)"
      />

      <AlgorithmComparison
        title="All-Pairs Shortest Path Comparison"
        rows={[
          {
            name: "Floyd–Warshall",
            use: "All-pairs shortest path",
            time: "O(V³)",
            note: "Simple and effective for small graphs"
          },
          {
            name: "Repeated Dijkstra",
            use: "Multiple single-source runs",
            time: "O(V³)",
            note: "Complex to implement"
          }
        ]}
      />

      <p>
        📌 <b>Note:</b> This algorithm runs automatically in the backend
        whenever a new city graph is created.
      </p>
      </CollapsibleSection>
    </div>
  );
}
