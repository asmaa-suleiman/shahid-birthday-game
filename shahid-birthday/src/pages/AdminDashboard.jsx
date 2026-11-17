import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";
import questions from "../data/questions";

const API_URL = "https://shahid-birthday-game-vfjs.vercel.app/api/submissions";

export default function AdminDashboard({ token, onLogout }) {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [filter, setFilter] = useState("all");
  const [busyId, setBusyId] = useState(null);

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  useEffect(() => {
    let active = true;

    async function fetchSubmissions() {
      try {
        const response = await axios.get(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (active) {
          setSubmissions(response.data.submissions);
        }
      } catch (err) {
        if (active) {
          setError("Could not load submissions.");
          if (err.response?.status === 401) {
            onLogout();
          }
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchSubmissions();

    return () => {
      active = false;
    };
  }, [token, onLogout]);

  async function approveSubmission(id) {
    setBusyId(id);
    setError("");

    try {
      const response = await axios.patch(
        `${API_URL}/${id}/approve`,
        {},
        authConfig,
      );

      setSubmissions((previous) =>
        previous.map((submission) =>
          submission._id === id ? response.data.submission : submission,
        ),
      );

      setSelectedSubmission((previous) =>
        previous?._id === id ? response.data.submission : previous,
      );
    } catch {
      setError("Could not approve submission.");
    } finally {
      setBusyId(null);
    }
  }

  async function deleteSubmission(id) {
    if (!window.confirm("Delete this birthday submission permanently?")) {
      return;
    }

    setBusyId(id);
    setError("");

    try {
      await axios.delete(`${API_URL}/${id}`, authConfig);

      setSubmissions((previous) =>
        previous.filter((submission) => submission._id !== id),
      );

      setSelectedSubmission(null);
    } catch {
      setError("Could not delete submission.");
    } finally {
      setBusyId(null);
    }
  }

  const pendingCount = submissions.filter(
    (submission) => submission.status === "pending",
  ).length;

  const approvedCount = submissions.filter(
    (submission) => submission.status === "approved",
  ).length;

  const filteredSubmissions = submissions.filter(
    (submission) => filter === "all" || submission.status === filter,
  );

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div>
          <h1>💜 Birthday Control Room</h1>
          <p>Manage Shahid's birthday surprises!</p>
        </div>

        <button className="dashboard-logout" onClick={onLogout}>
          Log Out
        </button>
      </header>

      <section className="dashboard-stats">
        <div className="dashboard-stat">
          <span>Total Submissions</span>
          <strong>{submissions.length}</strong>
        </div>

        <div className="dashboard-stat">
          <span>Pending</span>
          <strong>{pendingCount}</strong>
        </div>

        <div className="dashboard-stat">
          <span>Approved</span>
          <strong>{approvedCount}</strong>
        </div>
      </section>

      <div className="dashboard-filters">
        {["all", "pending", "approved"].map((item) => (
          <button
            key={item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      {error && (
        <p className="dashboard-error" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p>Loading birthday submissions...</p>
      ) : filteredSubmissions.length === 0 ? (
        <p>No submissions found.</p>
      ) : (
        <div className="dashboard-grid">
          {filteredSubmissions.map((submission) => (
            <article className="submission-card" key={submission._id}>
              <div className="submission-card-top">
                <h2>{submission.playerName}</h2>
                <span className={`status-${submission.status}`}>
                  {submission.status}
                </span>
              </div>

              <p>🎮 Adventure: {submission.adventure}</p>
              <p>🎭 Avatar: {submission.avatar}</p>
              <p>📅 {new Date(submission.createdAt).toLocaleDateString()}</p>

              <button
                className="dashboard-view"
                onClick={() => setSelectedSubmission(submission)}
              >
                View Answers & Wish
              </button>

              <div className="submission-actions">
                {submission.status === "pending" && (
                  <button
                    className="dashboard-approve"
                    disabled={busyId === submission._id}
                    onClick={() => approveSubmission(submission._id)}
                  >
                    Approve ✓
                  </button>
                )}

                <button
                  className="dashboard-delete"
                  disabled={busyId === submission._id}
                  onClick={() => deleteSubmission(submission._id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedSubmission && (
        <div
          className="submission-modal-overlay"
          onClick={() => setSelectedSubmission(null)}
        >
          <div
            className="submission-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Submission details"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label="Close details"
              onClick={() => setSelectedSubmission(null)}
            >
              ✕
            </button>

            <h2>💌 {selectedSubmission.playerName}'s Message</h2>

            <h3>Birthday Questions</h3>

            {Object.entries(selectedSubmission.answers || {}).map(
              ([question, answer]) => (
                <div className="answer-item" key={question}>
                  <strong>
                    {" "}
                    {questions.find((q) => String(q.id) === question)
                      ?.question || question}
                  </strong>
                  <p>{answer}</p>
                </div>
              ),
            )}

            <h3>🎂 Birthday Wish</h3>
            <p className="birthday-wish-text">
              {selectedSubmission.birthdayWish}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
