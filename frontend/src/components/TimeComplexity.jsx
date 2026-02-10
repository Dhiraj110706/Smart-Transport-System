export default function TimeComplexity({ algorithm, time, space }) {
  return (
    <div className="complexity-card">
      <h4>⏱ Time & Space Complexity</h4>
      <p><b>Algorithm:</b> {algorithm}</p>
      <p><b>Time Complexity:</b> {time}</p>
      <p><b>Space Complexity:</b> {space}</p>
    </div>
  );
}
