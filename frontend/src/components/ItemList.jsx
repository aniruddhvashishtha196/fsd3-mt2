import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function ItemList({ items, onDelete }) {
  if (!items.length) {
    return <div className="empty-state"><div className="empty-icon">⌕</div><h3>No items found</h3><p>Try changing your search or filters.</p></div>;
  }

  return (
    <div className="item-grid">
      {items.map((item) => (
        <article className="item-card" key={item._id}>
          <div className="item-card-top">
            <span className={`type-tag ${item.reportType.toLowerCase()}`}>{item.reportType}</span>
            <StatusBadge status={item.status} />
          </div>
          <h3>{item.itemName}</h3>
          <p className="item-description">{item.description}</p>
          <div className="item-meta">
            <span>▦ {item.category}</span>
            <span>⌖ {item.location}</span>
            <span>◷ {new Date(item.reportDate).toLocaleDateString()}</span>
          </div>
          <div className="item-card-footer">
            <span className="muted">By {item.studentName}</span>
            <div className="card-actions">
              <Link className="text-link" to={`/items/${item._id}`}>View details →</Link>
              {onDelete && <button className="delete-link" onClick={() => onDelete(item._id)}>Delete</button>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
