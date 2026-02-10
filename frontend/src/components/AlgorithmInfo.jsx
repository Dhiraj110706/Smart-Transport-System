export default function AlgorithmInfo({ title, why, input, output }) {
  return (
    <div className="info-card">
      <h3>{title}</h3>
      <p><b>Why:</b> {why}</p>
      <p><b>Input:</b> {input}</p>
      <p><b>Output:</b> {output}</p>
    </div>
  );
}
