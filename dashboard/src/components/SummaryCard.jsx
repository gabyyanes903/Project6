// Simple card that shows a label and a value
function SummaryCard({ label, value }) {
    return (
      <div className="summary-card">
        <h3>{label}</h3>
        <p>{value}</p>
      </div>
    );
  }
  
  export default SummaryCard;