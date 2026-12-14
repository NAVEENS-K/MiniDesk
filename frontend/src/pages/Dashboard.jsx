
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import TicketCard from "../components/TicketCard";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/tickets/stats");
        setStats(response.data.data);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to fetch dashboard statistics"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <p className="page-loading">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (!stats) {
    return <p>Dashboard data unavailable.</p>;
  }

  const statCards = [
    {
      title: "Total Tickets",
      count: stats.totalTickets,
      description: "All support requests",
      className: "total",
    },
    {
      title: "Open Tickets",
      count: stats.openTickets,
      description: "Awaiting attention",
      className: "open",
    },
    {
      title: "In Progress",
      count: stats.inProgressTickets,
      description: "Currently being handled",
      className: "progress",
    },
    {
      title: "Resolved",
      count: stats.resolvedTickets,
      description: "Successfully completed",
      className: "resolved",
    },
  ];

  const priorityCards = [
    {
      title: "Low",
      count: stats.lowPriorityTickets,
      className: "low",
    },
    {
      title: "Medium",
      count: stats.mediumPriorityTickets,
      className: "medium",
    },
    {
      title: "High",
      count: stats.highPriorityTickets,
      className: "high",
    },
  ];

  return (
    <div className="dashboard">
      <div className="page-header dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of your support operations.</p>
        </div>

        <Link to="/tickets/create" className="create-ticket-button">
          + Create Ticket
        </Link>
      </div>

      <section className="stats-grid">
        {statCards.map((stat) => (
          <div
            className={`dashboard-stat-card ${stat.className}`}
            key={stat.title}
          >
            <p>{stat.title}</p>
            <h2>{stat.count}</h2>
            <span>{stat.description}</span>
          </div>
        ))}
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-header">
          <div>
            <h2>Priority Overview</h2>
            <p>Tickets grouped by urgency.</p>
          </div>

          <Link to="/tickets">View all tickets</Link>
        </div>

        <div className="priority-grid">
          {priorityCards.map((item) => (
            <div
              className={`priority-stat-card ${item.className}`}
              key={item.title}
            >
              <span>{item.title} Priority</span>
              <h2>{item.count}</h2>
            </div>
          ))}
        </div>
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-header">
          <div>
            <h2>Recently Created Tickets</h2>
            <p>Your latest five support requests.</p>
          </div>

          <Link to="/tickets">View all tickets</Link>
        </div>

        {stats.recentTickets.length === 0 ? (
          <div className="dashboard-empty-state">
            <h3>No tickets yet</h3>
            <p>Create your first support ticket.</p>
            <Link to="/tickets/create" className="create-ticket-button">
              Create Ticket
            </Link>
          </div>
        ) : (
          <div className="tickets-list">
            {stats.recentTickets.map((ticket) => (
              <TicketCard key={ticket._id} ticket={ticket} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
