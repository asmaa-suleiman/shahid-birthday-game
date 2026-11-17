import { useState } from "react";
import axios from "axios";
import "./ShahidLogin.css";

export default function ShahidLogin({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "https://shahid-birthday-game-vfjs.vercel.app/api/shahid/login",
        { username, password },
      );

      if (response.data.success) {
        onLogin(response.data.token);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong. Try again!",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="shahid-login-page">
      <div className="shahid-login-sparkle sparkle-one">✦</div>
      <div className="shahid-login-sparkle sparkle-two">✧</div>
      <div className="shahid-login-sparkle sparkle-three">✦</div>

      <form className="shahid-login-card" onSubmit={handleSubmit}>
        <div className="shahid-login-crown">👑</div>

        <h1>A Surprise Awaits You!</h1>

        <p className="shahid-login-subtitle">
          A little corner of the universe made just for you, Shahid.
        </p>

        <div className="shahid-login-divider">✦ ✦ ✦</div>

        <label htmlFor="shahid-username">Your Username</label>
        <input
          id="shahid-username"
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          required
        />

        <label htmlFor="shahid-password">Secret Password</label>
        <input
          id="shahid-password"
          type="password"
          placeholder="Enter your secret password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />

        {error && <p className="shahid-login-error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Opening your surprise..." : "Unlock My Surprise ✨"}
        </button>

        <p className="shahid-login-footer">
          Made with love, exclusively for the birthday king ♡
        </p>
      </form>
    </div>
  );
}
