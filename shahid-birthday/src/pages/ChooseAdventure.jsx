import { useState } from "react";
import "../styles/chooseAdventure.css";

// Background
import background from "../assets/background2.png";

// Page 3 images
import shahid from "../assets/shahid.png";
import chooseAdventure from "../assets/chooseAdventure.png";
import biryani from "../assets/biryani.png";
import dance from "../assets/dance.png";
import game from "../assets/game.png";
import restaurant from "../assets/restaurant.png";

// Player avatars from Page 2
import girl1 from "../assets/girl1.png";
import girl2 from "../assets/girl2.png";
import boy1 from "../assets/boy1.png";
import boy3 from "../assets/boy2.png";

// Match saved avatar IDs to images
const avatarImages = {
  girl1,
  girl2,
  boy1,
  boy3,
};

// Adventure options
const adventures = [
  {
    id: "biryani",
    title: "Make Biryani",
    image: biryani,
  },
  {
    id: "dance",
    title: "Dance with Shahid",
    image: dance,
  },
  {
    id: "game",
    title: "Game Night with Shahid",
    image: game,
  },
  {
    id: "restaurant",
    title: "Go to Restaurant",
    image: restaurant,
  },
];

function ChooseAdventure({ player, onChoose }) {
  const [selectedAdventure, setSelectedAdventure] = useState(null);

  // Restore player information if needed
  const [savedPlayer] = useState(() => {
    try {
      const storedPlayer = sessionStorage.getItem("shahPlayer");

      return storedPlayer ? JSON.parse(storedPlayer) : null;
    } catch {
      return null;
    }
  });

  // Player information from Page 2
  const currentPlayer = player || savedPlayer;

  const playerName = currentPlayer?.name || "Adventurer";

  const playerAvatar = avatarImages[currentPlayer?.avatar] || girl1;

  // Handle adventure selection
  function handleAdventureClick(adventureId) {
    setSelectedAdventure(adventureId);

    if (onChoose) {
      onChoose(adventureId);
    }
  }

  return (
    <main
      className="choose-adventure-screen"
      style={{
        backgroundImage: `url(${background})`,
      }}
    >
      <div className="choose-adventure-content">
        {/* SHAHID - SLIDES FROM LEFT */}
        <img src={shahid} alt="Shahid" className="choose-shahid" />

        {/* TITLE WITH PLAYER NAME */}
        <div className="choose-title-container">
          <img
            src={chooseAdventure}
            alt="Choose Your Adventure with Shahid"
            className="choose-title-image"
          />

          <span className="choose-player-name">{playerName}</span>
        </div>

        {/* PLAYER'S CHOSEN AVATAR */}
        <div className="choose-player-avatar">
          <img src={playerAvatar} alt={`${playerName}'s avatar`} />

          <span className="choose-avatar-label">Your Avatar</span>
        </div>

        {/* FOUR ADVENTURE OPTIONS */}
        <div className="choose-adventure-grid">
          {adventures.map((adventure, index) => (
            <button
              key={adventure.id}
              type="button"
              className={`choose-adventure-option ${
                selectedAdventure === adventure.id ? "selected" : ""
              }`}
              style={{
                animationDelay: `${1.1 + index * 0.18}s`,
              }}
              onClick={() => handleAdventureClick(adventure.id)}
              aria-label={adventure.title}
              aria-pressed={selectedAdventure === adventure.id}
            >
              <img src={adventure.image} alt={adventure.title} />
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}

export default ChooseAdventure;
