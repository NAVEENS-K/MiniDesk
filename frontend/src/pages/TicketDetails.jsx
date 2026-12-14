
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function TicketDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [ticket, setTicket] = useState(null);
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch ticket details
  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const response = await api.get(`/tickets/${id}`);
        const ticketData = response.data.data;

        setTicket(ticketData);
        setStatus(ticketData.status);
        setPriority(ticketData.priority);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to fetch ticket details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [id]);

  // Update ticket
  const handleUpdate = async () => {
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await api.put(`/tickets/${id}`, {
        title: ticket.title,
        description: ticket.description,
        status,
        priority,
      });

      setTicket(response.data.data);
      setMessage("Ticket updated successfully.");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to update ticket"
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete ticket
  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (!confirmed) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      await api.delete(`/tickets/${id}`);
      navigate("/tickets");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to delete ticket"
      );
    } finally {
      setSaving(false);
    }
  };

  // Loading state
  if (loading) {
    return <p className="page-loading">Loading ticket details...</p>;
  }

  // Error state
  if (error && !ticket) {
    return (
      <div className="ticket-error-page">
        <h2>Unable to load ticket</h2>
        <p>{error}</p>
        <Link to="/tickets">Back to Tickets</Link>
      </div>
    );
  }

  // Empty state
  if (!ticket) {
    return <p>Ticket not found.</p>;
  }

  // Main UI
  return (
    <div className="ticket-details-page">
      <div className="page-header">
        <div>
          <Link to="/tickets" className="back-link">
            ← Back to Tickets
          </Link>
          <h1>Ticket Details</h1>
          <p>View and manage this support request.</p>
        </div>

        <span className={`status-badge ${ticket.status.toLowerCase()}`}>
          {ticket.status.replace("_", " ")}
        </span>
      </div>

      <div className="ticket-details-layout">
        <section className="ticket-information">
          <div className="detail-heading">
            <div>
              <span className="detail-label">Ticket ID</span>
              <p className="ticket-id">{ticket._id}</p>
            </div>

            <span className={`priority-badge ${ticket.priority.toLowerCase()}`}>
              {ticket.priority} PRIORITY
            </span>
          </div>

          <div className="detail-divider"></div>

          <div className="detail-content">
            <span className="detail-label">Title</span>
            <h2>{ticket.title}</h2>

            <span className="detail-label">Description</span>
            <p className="ticket-description">
              {ticket.description}
            </p>
          </div>

          <div className="detail-divider"></div>

          <div className="ticket-timestamps">
            <div>
              <span className="detail-label">Created</span>
              <p>{new Date(ticket.createdAt).toLocaleString()}</p>
            </div>

            <div>
              <span className="detail-label">Last Updated</span>
              <p>{new Date(ticket.updatedAt).toLocaleString()}</p>
            </div>
          </div>
        </section>

        <section className="ticket-edit-panel">
          <h2>Manage Ticket</h2>
          <p>Update the ticket's priority and status.</p>

          <div className="form-group">
            <label htmlFor="ticket-status">Status</label>

            <select
              id="ticket-status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="OPEN">Open</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="RESOLVED">Resolved</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="ticket-priority">Priority</label>

            <select
              id="ticket-priority"
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
          </div>

          {error && <p className="form-error">{error}</p>}
          {message && <p className="success-message">{message}</p>}

          <button
            className="submit-button"
            onClick={handleUpdate}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>

          <div className="detail-divider"></div>

          <div className="delete-section">
            <h3>Delete Ticket</h3>
            <p>This action permanently deletes this ticket.</p>

            <button
              className="delete-button"
              onClick={handleDelete}
              disabled={saving}
            >
              Delete Ticket
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default TicketDetails;
