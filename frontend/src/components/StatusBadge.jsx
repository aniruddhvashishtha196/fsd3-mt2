export default function StatusBadge({ status }) {
  return <span className={`status-badge status-${(status || "open").toLowerCase()}`}>{status}</span>;
}
