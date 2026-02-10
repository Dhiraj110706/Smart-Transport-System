// import { useState, useEffect } from "react";
// import { findRoute } from "../api/transportApi";
// import TimeComplexity from "./TimeComplexity";
// import AlgorithmComparison from "./AlgorithmComparison";
// import AlgorithmInfo from "./AlgorithmInfo";
// import GraphVisualizer from "./GraphVisualizer";

// export default function RouteFinder({ vertices, edges, enabled }) {

//   const [source, setSource] = useState("");
//   const [destination, setDestination] = useState("");
// const [distances, setDistances] = useState([]);

//   const [result, setResult] = useState(null);
//   const [steps, setSteps] = useState([]);
//   const [activeNode, setActiveNode] = useState(null);

//   useEffect(() => {
//   if (!steps || steps.length === 0) return;

//   steps.forEach((step, i) => {
//     setTimeout(() => {
//       setActiveNode(step.currentNode);
//       setDistances(step.distances);
//     }, i * 800);
//   });
// }, [steps]);


//   // 🔁 Call backend for route
//   const getRoute = async () => {
//     if (!enabled) {
//       alert("Create graph first");
//       return;
//     }

//     const src = Number(source);
//     const dest = Number(destination);

//     if (
//       isNaN(src) || isNaN(dest) ||
//       src < 0 || dest < 0 ||
//       src >= vertices || dest >= vertices
//     ) {
//       alert(`Enter valid nodes between 0 and ${vertices - 1}`);
//       return;
//     }

//     const res = await findRoute({
//       source: src,
//       destination: dest
//     });

//     setResult(res.data);
//     setSteps(res.data.steps || []);
//   };

//   // 🔥 Dijkstra animation
//   useEffect(() => {
//     if (!steps || steps.length === 0) return;

//     steps.forEach((step, i) => {
//       setTimeout(() => {
//         setActiveNode(step.currentNode);
//       }, i * 800);
//     });
//   }, [steps]);

//   if (!enabled) {
//     return <p className="card">⚠️ Create graph first to find routes</p>;
//   }

//   return (
//     <div className="card">
//       <h2>2️⃣ Passenger Route Finder</h2>

//       {/* 🔷 Graph Visualization */}
//       <GraphVisualizer
//         vertices={vertices}
//         edges={edges}
//         activeNode={activeNode}
//         path={result?.path}
//       />

//       {/* 🔢 Inputs */}
//       <input
//         type="number"
//         min="0"
//         max={vertices - 1}
//         placeholder={`Source (0 to ${vertices - 1})`}
//         onChange={e => setSource(e.target.value)}
//       />

//       <input
//         type="number"
//         min="0"
//         max={vertices - 1}
//         placeholder={`Destination (0 to ${vertices - 1})`}
//         onChange={e => setDestination(e.target.value)}
//       />

//       <button onClick={getRoute}>Find Route</button>
//       {distances.length > 0 && (
//   <table border="1">
//     <thead>
//       <tr>
//         {distances.map((_, i) => (
//           <th key={i}>Node {i}</th>
//         ))}
//       </tr>
//     </thead>
//     <tbody>
//       <tr>
//         {distances.map((d, i) => (
//           <td key={i}>{d === 99999 ? "∞" : d}</td>
//         ))}
//       </tr>
//     </tbody>
//   </table>
// )}


//       {/* 📤 Output */}
//       {result && result.path && (
//         <>
//           <p><b>Shortest Distance:</b> {result.distance}</p>
//           <p><b>Path:</b> {result.path.join(" → ")}</p>
//         </>
//       )}

//       {/* 📘 Algorithm Explanation */}
//       <AlgorithmInfo
//         title="Dijkstra’s Algorithm"
//         why="Used to find the shortest route between two bus stops in a weighted graph."
//         input="Source stop, Destination stop, City graph"
//         output="Shortest distance and optimal path"
//       />

//       {/* ⏱ Complexity */}
//       <TimeComplexity
//         algorithm="Dijkstra’s Algorithm"
//         time="O(V²) using adjacency matrix"
//         space="O(V)"
//       />

//       {/* 📊 Comparison */}
//       <AlgorithmComparison
//         title="Shortest Path Algorithms Comparison"
//         rows={[
//           {
//             name: "Dijkstra",
//             use: "Single-source shortest path",
//             time: "O(V²)",
//             note: "Best for non-negative weights"
//           },
//           {
//             name: "Bellman-Ford",
//             use: "Negative weights allowed",
//             time: "O(VE)",
//             note: "Slower, not required here"
//           },
//           {
//             name: "Floyd-Warshall",
//             use: "All-pairs shortest path",
//             time: "O(V³)",
//             note: "Used only as preprocessing"
//           }
//         ]}
//       />
//     </div>
//   );
// }
// import { useState, useEffect } from "react";
// import { findRoute } from "../api/transportApi";
// import GraphVisualizer from "./GraphVisualizer";
// import TimeComplexity from "./TimeComplexity";
// import AlgorithmComparison from "./AlgorithmComparison";
// import AlgorithmInfo from "./AlgorithmInfo";
// import CollapsibleSection from "./CollapsibleSection";

// export default function RouteFinder({ vertices, edges, enabled }) {
//   const [source, setSource] = useState("");
//   const [destination, setDestination] = useState("");
// const [busIndex, setBusIndex] = useState(0);

//   const [result, setResult] = useState(null);
//   const [steps, setSteps] = useState([]);
//   const [activeNode, setActiveNode] = useState(null);
//   const [distances, setDistances] = useState([]);

//   // 🔥 Animate Dijkstra
//   // useEffect(() => {
//   //   if (!steps || steps.length === 0) return;

//   //   steps.forEach((step, i) => {
//   //     setTimeout(() => {
//   //       setActiveNode(step.currentNode);
//   //       setDistances(step.distances);
//   //     }, i * 700);
//   //   });
//   // }, [steps]);

// //   useEffect(() => {
// //   if (!result?.path) return;

// //   result.path.forEach((node, i) => {
// //     setTimeout(() => {
// //       setActiveNode(node);
// //     }, i * 700);
// //   });

// // }, [result]);
// useEffect(() => {
//   if (!result?.path) return;

//   result.path.forEach((node, i) => {
//     setTimeout(() => {
//       setActiveNode(node);
//       setBusIndex(i);
//     }, i * 700);
//   });
// }, [result]);



//   // 🔴 FIND ROUTE BUTTON LOGIC
//   const getRoute = async () => {
//     if (!enabled) {
//       alert("Please create graph first");
//       return;
//     }

//     const src = Number(source);
//     const dest = Number(destination);

//     if (
//       isNaN(src) || isNaN(dest) ||
//       src < 0 || dest < 0 ||
//       src >= vertices || dest >= vertices
//     ) {
//       alert(`Enter valid nodes between 0 and ${vertices - 1}`);
//       return;
//     }

//     const res = await findRoute({
//       source: src,
//       destination: dest
//     });

//     setResult(res.data);
//     setSteps(res.data.steps || []);
//   };

//   if (!enabled) {
//     return <p className="card">⚠️ Create graph first to find route</p>;
//   }

//   return (
//     <div className="card">
//       <h2>2️⃣ Passenger Route Finder</h2>

//       {/* GRAPH */}
//       <GraphVisualizer
//   vertices={vertices}
//   edges={edges}
//   activeNode={activeNode}
//   path={result?.path}
//   busIndex={busIndex}
// />


//       {/* INPUTS */}
//       <div style={{ marginTop: "10px" }}>
//         <input
//           type="number"
//           placeholder={`Source (0-${vertices - 1})`}
//           value={source}
//           onChange={e => setSource(e.target.value)}
//         />

//         <input
//           type="number"
//           placeholder={`Destination (0-${vertices - 1})`}
//           value={destination}
//           onChange={e => setDestination(e.target.value)}
//           style={{ marginLeft: "10px" }}
//         />

//         {/* 🔥 THIS IS THE FIND ROUTE BUTTON */}
//         <button
//           onClick={getRoute}
//           style={{ marginLeft: "10px" }}
//         >
//           Find Route
//         </button>
//       </div>

//       {/* DISTANCE TABLE (ANIMATION) */}
//       {distances.length > 0 && (
//         <table border="1" style={{ marginTop: "15px" }}>
//           <thead>
//             <tr>
//               {distances.map((_, i) => (
//                 <th key={i}>Node {i}</th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               {distances.map((d, i) => (
//                 <td key={i}>{d === 99999 ? "∞" : d}</td>
//               ))}
//             </tr>
//           </tbody>
//         </table>
//       )}

//       {/* OUTPUT */}
//       {result && (
//         <>
//           <p><b>Shortest Distance:</b> {result.distance}</p>
//           <p><b>Path:</b> {result.path.join(" → ")}</p>
//         </>
//       )}

//       {/* INFO */}
//       <CollapsibleSection title="Dijkstra Algorithm">

//       <AlgorithmInfo
//         title="Dijkstra’s Algorithm"
//         why="Used to find the shortest route between two bus stops."
//         input="Source, Destination, Weighted Graph"
//         output="Shortest distance and optimal path"
//       />

//       <TimeComplexity
//         algorithm="Dijkstra"
//         time="O(V²)"
//         space="O(V)"
//       />

//       <AlgorithmComparison
//         title="Shortest Path Algorithms"
//         rows={[
//           {
//             name: "Dijkstra",
//             use: "Single source shortest path",
//             time: "O(V²)"
//           },
//           {
//             name: "Bellman-Ford",
//             use: "Negative weights",
//             time: "O(VE)"
//           },
//           {
//             name: "Floyd-Warshall",
//             use: "All pairs shortest path",
//             time: "O(V³)"
//           }
//         ]}
//       />
//       </CollapsibleSection>
//     </div>
//   );
// }

// import { useState, useEffect } from "react";
// import { findRoute } from "../api/transportApi";
// import GraphVisualizer from "./GraphVisualizer";
// import AlgorithmInfo from "./AlgorithmInfo";
// import TimeComplexity from "./TimeComplexity";
// import AlgorithmComparison from "./AlgorithmComparison";
// import CollapsibleSection from "./CollapsibleSection";


// export default function RouteFinder({ vertices, edges, enabled }) {

//   const [source, setSource] = useState("");
//   const [destination, setDestination] = useState("");
//   const [result, setResult] = useState(null);
//   const [activeNode, setActiveNode] = useState(null);

//   const toIndex = (val) => {
//     if (!val) return 0;
//     if (isNaN(val)) return val.toUpperCase().charCodeAt(0) - 65;
//     return Number(val);
//   };

//   // 🔥 smooth animation
//   useEffect(() => {
//     if (!result?.path) return;

//     result.path.forEach((node, i) => {
//       setTimeout(() => setActiveNode(node), i * 600);
//     });
//   }, [result]);

//   const getRoute = async () => {

//     if (!enabled) {
//       alert("Create graph first");
//       return;
//     }

//     const res = await findRoute({
//       source: toIndex(source),
//       destination: toIndex(destination)
//     });

//     setResult(res.data);
//   };

//   if (!enabled) return null;

//   return (

//     <div className="card" style={{ marginTop: "20px" }}>

//       <h2>🚍 Route Finder</h2>

//       {/* GRAPH */}
//       <GraphVisualizer
//         vertices={vertices}
//         edges={edges}
//         activeNode={activeNode}
//         path={result?.path}
//       />

//       {/* CONTROLS */}
//       <div style={{ marginTop: "15px" }}>

//         <input
//           placeholder="Source (A/B/0)"
//           value={source}
//           onChange={e => setSource(e.target.value)}
//         />

//         <input
//           style={{ marginLeft: "10px" }}
//           placeholder="Destination (C/D/2)"
//           value={destination}
//           onChange={e => setDestination(e.target.value)}
//         />

//         <button
//           style={{ marginLeft: "10px" }}
//           onClick={getRoute}
//         >
//           Find Route
//         </button>
//       </div>

//       {/* RESULT */}
//       {result && (
//         <div style={{ marginTop: "10px" }}>
//           {result.distance === -1 ? (
//             <p style={{ color: "red" }}>
//               ❌ No route found
//             </p>
//           ) : (
//             <>
//               <p><b>Distance:</b> {result.distance}</p>
//               {/* <p><b>Path:</b> {result.path.join(" → ")}</p> */}
//               <p>
//   <b>Path:</b>{" "}
//   {result.path
//     .map(i => String.fromCharCode(65 + i))
//     .join(" → ")}
// </p>

//             </>
//           )}
//         </div>
//       )}
//       {/* 📘 ALGORITHM INFO PANEL */}
// <CollapsibleSection title="📚 Dijkstra Algorithm Details">

//   <AlgorithmInfo
//     title="Dijkstra’s Algorithm"
//     why="Used to find the shortest route between two bus stops in a weighted graph."
//     input="Source stop, Destination stop, Weighted city graph"
//     output="Shortest distance and optimal path"
//   />

//   <TimeComplexity
//     algorithm="Dijkstra"
//     time="O(V²)"
//     space="O(V)"
//   />

//   <AlgorithmComparison
//     title="Shortest Path Algorithm Comparison"
//     rows={[
//       {
//         name: "Dijkstra",
//         use: "Single source shortest path",
//         time: "O(V²)",
//         note: "Fast for our case"
//       },
//       {
//         name: "Bellman-Ford",
//         use: "Negative weights allowed",
//         time: "O(VE)",
//         note: "Slower"
//       },
//       {
//         name: "Floyd-Warshall",
//         use: "All pairs shortest path",
//         time: "O(V³)",
//         note: "Used for preprocessing"
//       }
//     ]}
//   />

// </CollapsibleSection>


//     </div>
//   );
// }
import { useState, useEffect } from "react";
import { findRoute } from "../api/transportApi";
import GraphVisualizer from "./GraphVisualizer";
import AlgorithmInfo from "./AlgorithmInfo";
import TimeComplexity from "./TimeComplexity";
import AlgorithmComparison from "./AlgorithmComparison";
import CollapsibleSection from "./CollapsibleSection";


export default function RouteFinder({ vertices, edges, enabled }) {

  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");

  const [result, setResult] = useState(null);
  const [activeNode, setActiveNode] = useState(null);

  const [steps, setSteps] = useState([]);
  const [distances, setDistances] = useState([]);

  const toIndex = (val) => {
    if (!val) return 0;
    if (isNaN(val)) return val.toUpperCase().charCodeAt(0) - 65;
    return Number(val);
  };

  const toLetter = (i) => String.fromCharCode(65 + i);

  // 🔥 animate Dijkstra steps + table
  useEffect(() => {
    if (!steps.length) return;

    steps.forEach((step, i) => {
      setTimeout(() => {
        setActiveNode(step.currentNode);
        setDistances(step.distances);
      }, i * 600);
    });
  }, [steps]);


  const getRoute = async () => {

    if (!enabled) {
      alert("Create graph first");
      return;
    }

    const res = await findRoute({
      source: toIndex(source),
      destination: toIndex(destination)
    });

    setResult(res.data);
    setSteps(res.data.steps || []);
  };

  if (!enabled) return null;

  return (
    <div className="card">

      <h2>🚍 Route Finder</h2>

      {/* GRAPH */}
      <GraphVisualizer
        vertices={vertices}
        edges={edges}
        activeNode={activeNode}
        path={result?.path}
      />


      {/* INPUTS */}
      <div style={{ marginTop: "10px" }}>
        <input
          placeholder="Source (A/B)"
          value={source}
          onChange={e => setSource(e.target.value)}
        />

        <input
          style={{ marginLeft: "10px" }}
          placeholder="Destination (C/D)"
          value={destination}
          onChange={e => setDestination(e.target.value)}
        />

        <button
          style={{ marginLeft: "10px" }}
          onClick={getRoute}
        >
          Find Route
        </button>
      </div>


      {/* RESULT */}
      {result && result.distance !== -1 && (
        <>
          <p><b>Distance:</b> {result.distance}</p>
          <p>
            <b>Path:</b>{" "}
            {result.path.map(toLetter).join(" → ")}
          </p>
        </>
      )}


      {/* 🔥 DISTANCE TABLE BACK */}
      {distances.length > 0 && (
        <div style={{ marginTop: "15px" }}>
          <h4>Dijkstra Distance Table</h4>

          <table border="1" cellPadding="6">
            <thead>
              <tr>
                {distances.map((_, i) => (
                  <th key={i}>{toLetter(i)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                {distances.map((d, i) => (
                  <td key={i}>
                    {d === 2147483647 ? "∞" : d}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>

        </div>
      )}

<CollapsibleSection title="Dijkstra Algorithm">

     <AlgorithmInfo
        title="Dijkstra’s Algorithm"
        why="Used to find the shortest route between two bus stops."
        input="Source, Destination, Weighted Graph"
        output="Shortest distance and optimal path"
      />

      <TimeComplexity
        algorithm="Dijkstra"
        time="O(V²)"
        space="O(V)"
      />

      <AlgorithmComparison
        title="Shortest Path Algorithms"
        rows={[
          {
            name: "Dijkstra",
            use: "Single source shortest path",
            time: "O(V²)"
          },
          {
            name: "Bellman-Ford",
            use: "Negative weights",
            time: "O(VE)"
          },
          {
            name: "Floyd-Warshall",
            use: "All pairs shortest path",
            time: "O(V³)"
          }
        ]}
      />
      </CollapsibleSection>
    </div>
  );
}
