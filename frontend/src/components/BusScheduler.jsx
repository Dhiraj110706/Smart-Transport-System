// import { useState } from "react";
// import { scheduleBuses } from "../api/transportApi";
// import TimeComplexity from "./TimeComplexity";
// import AlgorithmComparison from "./AlgorithmComparison";
// import AlgorithmInfo from "./AlgorithmInfo";
// import CollapsibleSection from "./CollapsibleSection";

// export default function BusScheduler({ enabled }) {
//   const [routes, setRoutes] = useState([]);
//   const [result, setResult] = useState([]);

//   const [start, setStart] = useState("");
//   const [end, setEnd] = useState("");
//   const [busId, setBusId] = useState("");

//   // ➕ Add route dynamically
//   const addRoute = () => {
//     if (!start || !end || !busId) {
//       alert("Enter all route details");
//       return;
//     }

//     setRoutes([
//       ...routes,
//       {
//         start: Number(start),
//         end: Number(end),
//         busId: Number(busId)
//       }
//     ]);

//     setStart("");
//     setEnd("");
//     setBusId("");
//   };

//   // 🚍 Schedule buses using Activity Selection
//   const schedule = async () => {
//     if (!enabled) {
//       alert("Create graph first");
//       return;
//     }

//     if (routes.length === 0) {
//       alert("Add at least one route");
//       return;
//     }

//     const res = await scheduleBuses(routes);
//     setResult(res.data);
//   };

//   if (!enabled) {
//     return <p className="card">⚠️ Create graph first to schedule buses</p>;
//   }

//   return (
//     <div className="card">
//       <h2>3️⃣ Bus Scheduling (Activity Selection)</h2>

//       {/* 🧾 Route Input */}
//       <h4>Add Bus Route</h4>
//       <input
//         type="number"
//         placeholder="Bus ID"
//         value={busId}
//         onChange={e => setBusId(e.target.value)}
//       />
//       <input
//         type="number"
//         placeholder="Start Time"
//         value={start}
//         onChange={e => setStart(e.target.value)}
//       />
//       <input
//         type="number"
//         placeholder="End Time"
//         value={end}
//         onChange={e => setEnd(e.target.value)}
//       />

//       <button onClick={addRoute}>Add Route</button>

//       {/* 📋 All Routes */}
//       <h4>All Routes</h4>
//       <ul>
//         {routes.map((r, i) => (
//           <li key={i}>
//             Bus {r.busId}: {r.start} – {r.end}
//           </li>
//         ))}
//       </ul>

//       <button onClick={schedule}>Schedule Optimally</button>

//       {/* ✅ Output */}
//       {result.length > 0 && (
//         <>
//           <h4>Optimally Selected Routes</h4>
//           <ul>
//             {result.map((b, i) => (
//               <li key={i}>
//                 ✅ Bus {b.busId}: {b.start} – {b.end}
//               </li>
//             ))}
//           </ul>
//         </>
//       )}

//       {/* 📘 Algorithm Explanation */}
//       <CollapsibleSection title="Activity Selection Algorithm">
//       <AlgorithmInfo
//         title="Activity Selection Algorithm (Greedy)"
//         why="Used to assign a limited number of buses to non-overlapping routes so that maximum routes are covered."
//         input="Route start and end times"
//         output="Optimal set of non-overlapping routes"
//       />

//       {/* ⏱ Complexity */}
//       <TimeComplexity
//         algorithm="Activity Selection (Greedy)"
//         time="O(n log n) due to sorting by end time"
//         space="O(n)"
//       />

//       {/* 📊 Comparison */}
//       <AlgorithmComparison
//         title="Bus Scheduling Algorithm Comparison"
//         rows={[
//           {
//             name: "Activity Selection",
//             use: "Non-overlapping scheduling",
//             time: "O(n log n)",
//             note: "Greedy and optimal"
//           },
//           {
//             name: "Brute Force",
//             use: "Check all combinations",
//             time: "O(2ⁿ)",
//             note: "Not scalable for real systems"
//           }
//         ]}
//       />
//       </CollapsibleSection>
//     </div>
//   );
// }
import { useState } from "react";
import { scheduleBuses } from "../api/transportApi";
import TimeComplexity from "./TimeComplexity";
import AlgorithmComparison from "./AlgorithmComparison";
import AlgorithmInfo from "./AlgorithmInfo";
import CollapsibleSection from "./CollapsibleSection";

export default function BusScheduler({ enabled }) {

  const [routes, setRoutes] = useState([]);
  const [result, setResult] = useState([]);

  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [busId, setBusId] = useState("");

  // ➕ Add route
  const addRoute = () => {

    if (!start || !end || !busId) {
      alert("Enter all route details");
      return;
    }

    if (Number(start) >= Number(end)) {
      alert("End time must be greater than start time");
      return;
    }

    setRoutes([
      ...routes,
      {
        start: Number(start),
        end: Number(end),
        busId: Number(busId)
      }
    ]);

    setStart("");
    setEnd("");
    setBusId("");
  };


  // 🚍 Schedule using greedy
  const schedule = async () => {

    if (!enabled) {
      alert("Create graph first");
      return;
    }

    if (routes.length === 0) {
      alert("Add at least one route");
      return;
    }

    const res = await scheduleBuses(routes);

    setResult(res.data);
  };


  const clearAll = () => {
    setRoutes([]);
    setResult([]);
  };


  // helper to check selected
  const isSelected = (r) =>
    result.some(b => b.busId === r.busId);


  if (!enabled) {
    return <p className="card">⚠️ Create graph first to schedule buses</p>;
  }


  return (
    <div className="card">

      <h2>🚌 Bus Scheduling (Activity Selection)</h2>

      {/* ---------------- INPUT FORM ---------------- */}
      <h4>Add Bus Route</h4>

      <input
        type="number"
        placeholder="Bus ID"
        value={busId}
        onChange={e => setBusId(e.target.value)}
      />

      <input
        type="number"
        placeholder="Start Time"
        value={start}
        onChange={e => setStart(e.target.value)}
      />

      <input
        type="number"
        placeholder="End Time"
        value={end}
        onChange={e => setEnd(e.target.value)}
      />

      <button onClick={addRoute}>Add Route</button>
      <button onClick={clearAll} style={{ marginLeft: "10px" }}>
        Clear
      </button>


      {/* ---------------- ROUTE LIST ---------------- */}
      <h4>All Routes</h4>

      <ul>
        {routes.map((r, i) => (
          <li key={i}>
            Bus {r.busId}: {r.start} – {r.end}
          </li>
        ))}
      </ul>


      <button onClick={schedule}>
        Schedule Optimally
      </button>


      {/* ---------------- RESULT METRIC ---------------- */}
      {result.length > 0 && (
        <h3 style={{ marginTop: "15px" }}>
          ✅ Total Buses Used: {result.length}
        </h3>
      )}


      {/* ---------------- TIMELINE VISUALIZATION ---------------- */}
      {routes.length > 0 && (
        <>
          <h4>Timeline Visualization</h4>

          <div style={{ marginTop: "10px" }}>

            {routes.map((r, i) => {

              const selected = isSelected(r);

              return (
                <div
                  key={i}
                  style={{
                    position: "relative",
                    height: "30px",
                    marginBottom: "8px",
                    background: "#eee"
                  }}
                >

                  <div
                    style={{
                      position: "absolute",
                      left: `${r.start * 30}px`,
                      width: `${(r.end - r.start) * 30}px`,
                      height: "100%",
                      background: selected ? "#4CAF50" : "#ff5252",
                      color: "white",
                      textAlign: "center",
                      lineHeight: "30px"
                    }}
                  >
                    Bus {r.busId}
                  </div>

                </div>
              );
            })}

          </div>
        </>
      )}


      {/* ---------------- ALGORITHM INFO ---------------- */}
      <CollapsibleSection title="Activity Selection Algorithm">

        <AlgorithmInfo
          title="Activity Selection (Greedy)"
          why="Selects maximum number of non-overlapping bus routes using earliest finish time strategy."
          input="Route start and end times"
          output="Optimal set of buses without conflicts"
        />

        <TimeComplexity
          algorithm="Activity Selection"
          time="O(n log n)"
          space="O(n)"
        />

        <AlgorithmComparison
          title="Scheduling Comparison"
          rows={[
            {
              name: "Greedy",
              use: "Non-overlapping intervals",
              time: "O(n log n)",
              note: "Optimal and fast"
            },
            {
              name: "Brute Force",
              use: "All combinations",
              time: "O(2ⁿ)",
              note: "Not scalable"
            }
          ]}
        />

      </CollapsibleSection>

    </div>
  );
}
