
import { Link } from "react-router-dom";

function TicketCard({ ticket }) {
  return (
    <Link
      to={`/tickets/${ticket._id}`}
      className="ticket-card-link"
    >
      <div className="ticket-card">
        <div className="ticket-card-header">
          <h3>{ticket.title}</h3>

          <div className="ticket-meta">
            <span className={`priority-badge ${ticket.priority.toLowerCase()}`}>
              {ticket.priority}
            </span>

            <span className={`status-badge ${ticket.status.toLowerCase()}`}>
              {ticket.status.replace("_", " ")}
            </span>
          </div>
        </div>

        <p>{ticket.description}</p>

        <small>
          Created: {new Date(ticket.createdAt).toLocaleDateString()}
        </small>
      </div>
    </Link>
  );
}

export default TicketCard;
