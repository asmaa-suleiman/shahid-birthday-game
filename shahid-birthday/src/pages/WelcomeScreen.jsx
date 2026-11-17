import { useEffect, useState } from "react";
import "../styles/WelcomeScreen.css";

import background from "../assets/shah-background.png";
import title from "../assets/shah-title.png";
import dialogueBox from "../assets/dialogue-box.png";
import gameButton from "../assets/game-button.png";

function WelcomeScreen({ onStart }) {
  const [showTitle, setShowTitle] = useState(false);
  const [showDialogue, setShowDialogue] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const titleTimer = setTimeout(() => setShowTitle(true), 500);
    const dialogueTimer = setTimeout(() => setShowDialogue(true), 1600);
    const buttonTimer = setTimeout(() => setShowButton(true), 3000);

    return () => {
      clearTimeout(titleTimer);
      clearTimeout(dialogueTimer);
      clearTimeout(buttonTimer);
    };
  }, []);

  function startAdventure() {
    onStart();
  }

  return (
    <main className="game-welcome">
      <div
        className="game-background"
        style={{ backgroundImage: `url(${background})` }}
      />

      <div className="game-content">
        <img
          src={title}
          alt="Shah's Birthday Quest"
          className={`game-title ${showTitle ? "visible" : ""}`}
        />

        <div className={`game-dialogue ${showDialogue ? "visible" : ""}`}>
          <img src={dialogueBox} alt="" className="dialogue-image" />

          <span className="dialogue-speaker">SHAH ★</span>

          <p className="dialogue-text">
            "Hey, you made it! ⭐
            <br />
            It's my birthday, and I want YOU to spend it with me! Ready for a
            little adventure? 👑💜"
          </p>
        </div>

        <button
          type="button"
          className={`game-start ${showButton ? "visible" : ""}`}
          onClick={startAdventure}
          disabled={!showButton}
          aria-label="Start Adventure"
        >
          <img src={gameButton} alt="" />
          <span>Start Adventure ▶</span>
        </button>
      </div>
    </main>
  );
}

export default WelcomeScreen;
