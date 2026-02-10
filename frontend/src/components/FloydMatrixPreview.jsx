import { useEffect, useState } from "react";
import axios from "axios";

export default function FloydMatrixPreview({ enabled }) {
  const [matrix, setMatrix] = useState(null);

  useEffect(() => {
    if (!enabled) return;

    axios
      .get("http://localhost:8080/api/floyd")
      .then(res => setMatrix(res.data))
      .catch(err => console.error("Floyd matrix error:", err));
  }, [enabled]);

  if (!enabled) return null;
  if (!matrix) return <p className="card">Loading Floyd Matrix...</p>;

  return (
    <div className="card">
      <h3>📊 Floyd–Warshall Distance Matrix</h3>

      <table border="1" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th></th>
            {matrix.map((_, i) => (
              <th key={i}>Node {i}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {matrix.map((row, i) => (
            <tr key={i}>
              <th>Node {i}</th>
              {row.map((val, j) => (
                <td key={j} style={{ padding: "4px", textAlign: "center" }}>
                  {val === 99999 ? "∞" : val}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ marginTop: "8px", fontSize: "14px" }}>
        🔍 This matrix shows shortest distances between <b>all pairs</b> of nodes
        (precomputed using Floyd–Warshall).
      </p>
    </div>
  );
}
