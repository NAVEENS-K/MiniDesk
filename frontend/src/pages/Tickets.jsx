
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TicketCard from "../components/TicketCard";
import api from "../services/api";

function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");

  useEffect(() => {
    const fetchTickets = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.get("/tickets", {
          params: {
            search: search || undefined,
            status: status || undefined,
            priority: priority || undefined,
          },
        });

        setTickets(response.data.data);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to fetch tickets"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, [search, status, priority]);

  const resetFilters = () => {
    setSearch("");
    setStatus("");
    setPriority("");
  };

  const hasFilters = search || status || priority;

  return (
    <div className="tickets-page">
      <div className="page-header tickets-page-header">
        <div>
          <h1>Support Tickets</h1>
          <p>Manage and track all your support requests.</p>
        </div>

        <Link to="/tickets/create" className="create-ticket-button">
          + Create Ticket
        </Link>
      </div>

      <section className="ticket-filter-panel">
        <div className="filter-heading">
          <div>
            <h2>All Tickets</h2>
            <p>Search and filter your support tickets.</p>
          </div>

          {hasFilters && (
            <button
              className="reset-filters-button"
              onClick={resetFilters}
            >
              Clear Filters
            </button>
          )}
        </div>

        <div className="ticket-filters">
          <input
            type="text"
            placeholder="Search by ticket title..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
          </select>

          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
          >
            <option value="">All Priorities</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>
      </section>

      <div className="tickets-results-header">
        <h2>Ticket Results</h2>
        {!loading && !error && (
          <span>{tickets.length} tickets found</span>
        )}
      </div>

      {loading ? (
        <div className="tickets-state">
          <p>Loading tickets...</p>
        </div>
      ) : error ? (
        <div className="tickets-state error-message">
          <p>{error}</p>
        </div>
      ) : tickets.length === 0 ? (
        <div className="tickets-empty-state">
          <h3>No tickets found</h3>
          <p>
            {hasFilters
              ? "Try changing or clearing your filters."
              : "Create your first support ticket to get started."}
          </p>

          {hasFilters ? (
            <button
              className="reset-filters-button"
              onClick={resetFilters}
            >
              Clear Filters
            </button>
          ) : (
            <Link to="/tickets/create" className="create-ticket-button">
              Create Ticket
            </Link>
          )}
        </div>
      ) : (
        <div className="tickets-list">
          {tickets.map((ticket) => (
            <TicketCard key={ticket._id} ticket={ticket} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Tickets;
