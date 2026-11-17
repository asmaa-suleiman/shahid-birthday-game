import { useState } from "react";
import "../styles/StartAdventure.css";

import background2 from "../assets/background2.png";
import choosaAvatar from "../assets/chooseAvatar.png";

import girl1 from "../assets/girl1.png";
import girl2 from "../assets/girl2.png";
import boy1 from "../assets/boy1.png";
import boy3 from "../assets/boy2.png";

import typeYourName from "../assets/typeyourname.png";
import gameButton from "../assets/game-button.png";

const avatars = [
  { id: "girl1", image: girl1, label: "Girl 1" },
  { id: "girl2", image: girl2, label: "Girl 2" },
  { id: "boy1", image: boy1, label: "Boy 1" },
  { id: "boy3", image: boy3, label: "Boy 3" },
];

function StartAdventure({ onNext }) {
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [playerName, setPlayerName] = useState("");
  const [error, setError] = useState("");

  function handleNext() {
    if (!selectedAvatar) {
      setError("Choose your avatar first! ✨");
      return;
    }

    if (!playerName.trim()) {
      setError("Tell us your name first! 💜");
      return;
    }

    const player = {
      name: playerName.trim(),
      avatar: selectedAvatar,
    };

    // Save the player for later game scenes.
    sessionStorage.setItem("shahPlayer", JSON.stringify(player));

    setError("");

    if (onNext) {
      onNext(player);
    }
  }

  return (
    <main
      className="adventure-screen"
      style={{ backgroundImage: `url(${background2})` }}
    >
      <div className="adventure-content">
        {/* CHOOSE AVATAR TITLE */}
        <img
          src={choosaAvatar}
          alt="Choose Your Avatar"
          className="avatar-title"
        />

        {/* FOUR CLICKABLE AVATARS */}
        <div className="avatar-options">
          {avatars.map((avatar, index) => (
            <button
              key={avatar.id}
              type="button"
              className={`avatar-option ${
                selectedAvatar === avatar.id ? "selected" : ""
              }`}
              style={{ animationDelay: `${0.5 + index * 0.15}s` }}
              onClick={() => {
                setSelectedAvatar(avatar.id);
                setError("");
              }}
              aria-label={`Choose ${avatar.label}`}
              aria-pressed={selectedAvatar === avatar.id}
            >
              <img src={avatar.image} alt={avatar.label} />
            </button>
          ))}
        </div>

        {/* NAME ENTRY */}
        <div className="name-section">
          <img src={typeYourName} alt="Type Your Name" className="name-image" />

          <input
            type="text"
            className="player-name-input"
            placeholder="Your name..."
            value={playerName}
            maxLength={25}
            onChange={(e) => {
              setPlayerName(e.target.value);
              setError("");
            }}
            aria-label="Your name"
          />
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <p className="adventure-error" role="alert">
            {error}
          </p>
        )}

        {/* NEXT BUTTON */}
        <button type="button" className="adventure-next" onClick={handleNext}>
          <img src={gameButton} alt="" />
          <span>NEXT ✦</span>
        </button>
      </div>
    </main>
  );
}

export default StartAdventure;
