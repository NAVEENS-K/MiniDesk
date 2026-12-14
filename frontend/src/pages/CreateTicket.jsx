
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function CreateTicket() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("LOW");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (title.trim().length < 3) {
      setError("Title must contain at least 3 characters.");
      return;
    }

    if (description.trim().length < 10) {
      setError("Description must contain at least 10 characters.");
      return;
    }

    setLoading(true);

    try {
      await api.post("/tickets", {
        title: title.trim(),
        description: description.trim(),
        priority,
      });

      navigate("/tickets");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to create ticket. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-ticket-page">
      <div className="page-header">
        <div>
          <h1>Create Ticket</h1>
          <p>Create a new support ticket and track its progress.</p>
        </div>

        <Link to="/tickets" className="back-link">
          Back to Tickets
        </Link>
      </div>

      <div className="create-ticket-container">
        <form onSubmit={handleSubmit} className="create-ticket-form">

          <div className="form-section">
            <h2>Ticket Information</h2>
            <p className="form-description">
              Provide the details of the issue you want to track.
            </p>

            <div className="form-group">
              <label htmlFor="title">Ticket Title</label>

              <input
                id="title"
                type="text"
                placeholder="e.g. Unable to access dashboard"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                minLength={3}
                maxLength={100}
                required
              />

              <small>
                {title.length}/100 characters
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>

              <textarea
                id="description"
                placeholder="Describe the issue in detail..."
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                minLength={10}
                required
                rows={6}
              />

              <small>
                Minimum 10 characters
              </small>
            </div>
          </div>

          <div className="form-section">
            <h2>Ticket Priority</h2>
            <p className="form-description">
              Select the urgency level of this ticket.
            </p>

            <div className="priority-options">
              {["LOW", "MEDIUM", "HIGH"].map((level) => (
                <label
                  key={level}
                  className={`priority-option ${level.toLowerCase()} ${
                    priority === level ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="priority"
                    value={level}
                    checked={priority === level}
                    onChange={() => setPriority(level)}
                  />

                  <span>{level}</span>
                </label>
              ))}
            </div>
          </div>

          {error && (
            <div className="form-error">
              {error}
            </div>
          )}

          <div className="form-actions">
            <Link to="/tickets" className="cancel-button">
              Cancel
            </Link>

            <button
              type="submit"
              className="submit-button"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Ticket"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default CreateTicket;
