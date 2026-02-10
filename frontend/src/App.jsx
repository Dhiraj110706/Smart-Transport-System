import { useState } from "react";
import GraphBuilder from "./components/GraphBuilder";
import RouteFinder from "./components/RouteFinder";
import BusScheduler from "./components/BusScheduler";
import FloydMatrixPreview from "./components/FloydMatrixPreview";


function App() {
  const [graphCreated, setGraphCreated] = useState(false);
  const [vertices, setVertices] = useState(0);
  const [edges, setEdges] = useState([]);

  return (
    <div className="container">
      <h1>Smart Transport Optimization System</h1>

      <GraphBuilder
        onCreated={setGraphCreated}
        setVertices={setVertices}   // 🔥 PASS THIS
        setEdges={setEdges}         // 🔥 PASS THIS
      />
      <FloydMatrixPreview enabled={graphCreated} />

      <RouteFinder
        vertices={vertices}
        edges={edges}
        enabled={graphCreated}
      />

      <BusScheduler enabled={graphCreated} />
    </div>
  );
}

export default App;
