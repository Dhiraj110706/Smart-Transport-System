export default function AlgorithmComparison({ title, rows }) {
  return (
    <div className="compare-card">
      <h4>📊 Algorithm Comparison</h4>
      <table>
        <thead>
          <tr>
            <th>Algorithm</th>
            <th>Use Case</th>
            <th>Time Complexity</th>
            {/* <th>Why / Why Not</th> */}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.name}</td>
              <td>{r.use}</td>
              <td>{r.time}</td>
              {/* <td>{r.note}</td> */}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
