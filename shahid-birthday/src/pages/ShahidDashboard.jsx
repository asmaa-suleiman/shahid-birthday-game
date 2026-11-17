import { useEffect, useState } from "react";
import axios from "axios";
import questions from "../data/questions";
import "./ShahidDashboard.css";

export default function ShahidDashboard({ token, onLogout }) {
  const [submissions, setSubmissions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchMessages() {
      try {
        const response = await axios.get(
          "https://shahid-birthday-game-vfjs.vercel.app/api/shahid/submissions",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (active) {
          setSubmissions(response.data.submissions);
        }
      } catch (err) {
        if (active) {
          setError("Could not load your birthday surprises.");
          if ([401, 403].includes(err.response?.status)) {
            onLogout();
          }
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchMessages();

    return () => {
      active = false;
    };
  }, [token, onLogout]);

  return (
    <div className="shahid-dashboard">
      <header className="shahid-dashboard-header">
        <div>
          <span className="shahid-header-label">
            ✦ YOUR BIRTHDAY SURPRISE ✦
          </span>
          <h1>Happy Birthday, Shahid! 👑</h1>
          <p>A collection of little messages from people who love you.</p>
        </div>

        <button className="shahid-logout" onClick={onLogout}>
          Leave Room
        </button>
      </header>

      <div className="shahid-message-count">
        <span>💌</span>
        <div>
          <strong>{submissions.length} Birthday Messages</strong>
          <p>Each one was written just for you!</p>
        </div>
      </div>

      {loading && <p className="shahid-empty">Opening your presents... 🎁</p>}

      {error && (
        <p className="shahid-empty" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && submissions.length === 0 && (
        <p className="shahid-empty">
          Your birthday surprises are still being prepared! 🎂
        </p>
      )}

      <div className="shahid-messages-grid">
        {submissions.map((submission, index) => (
          <button
            key={submission._id}
            className="shahid-message-card"
            onClick={() => setSelected(submission)}
          >
            <span className="shahid-envelope">💌</span>

            <span className="shahid-card-number">
              MESSAGE {String(index + 1).padStart(2, "0")}
            </span>

            <h2>{submission.playerName}</h2>

            <p>
              {submission.birthdayWish.length > 85
                ? submission.birthdayWish.slice(0, 85) + "..."
                : submission.birthdayWish}
            </p>

            <span className="shahid-open-label">Open this message ✨</span>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="shahid-message-overlay"
          onClick={() => setSelected(null)}
        >
          <div
            className="shahid-message-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Message from ${selected.playerName}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="shahid-modal-close"
              aria-label="Close message"
              onClick={() => setSelected(null)}
            >
              ✕
            </button>

            <div className="shahid-modal-heading">
              <span>💌</span>
              <h2>A Message From {selected.playerName}</h2>
              <p>
                Adventure: {selected.adventure} · Avatar: {selected.avatar}
              </p>
            </div>

            <div className="shahid-modal-wish">
              <h3>♡ A Birthday Wish For You</h3>
              <p>{selected.birthdayWish}</p>
            </div>

            <h3 className="shahid-answers-heading">✦ Their Answers ✦</h3>

            {Object.entries(selected.answers || {}).map(
              ([questionId, answer]) => {
                const question = questions.find(
                  (q) => String(q.id) === questionId,
                );

                return (
                  <div className="shahid-answer-item" key={questionId}>
                    <strong>{question?.question || questionId}</strong>
                    <p>{answer}</p>
                  </div>
                );
              },
            )}

            <div className="shahid-modal-footer">Made with love ♡</div>
          </div>
        </div>
      )}
    </div>
  );
}
