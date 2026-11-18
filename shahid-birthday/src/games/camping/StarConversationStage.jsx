import { useState } from "react";
import "./StarConversationStage.css";

// Backgrounds
import stage2Bg from "../../assets/camping/stage2-bg.png";
import stage2MobileBg from "../../assets/camping/stage2-mobile-bg.png";

// Shahid expressions
import shahidChat from "../../assets/camping/shahid-chat.png";
import shahidThinking from "../../assets/camping/shahid-thinking.png";
import shahidLaughing from "../../assets/camping/shahid-laughing.png";
import shahidStar from "../../assets/camping/shahid-star.png";

// Sitting avatars
import girl1 from "../../assets/camping/girl1-sitting.png";
import girl2 from "../../assets/camping/girl2-sitting.png";
import boy1 from "../../assets/camping/boy1-sitting.png";
import boy2 from "../../assets/camping/boy2-sitting.png";

// UI assets
import dialogueBox from "../../assets/camping/chat-dialogue.png";
import titleImage from "../../assets/camping/chat-title.png";
import answerBox from "../../assets/camping/chat-answer-box.png";
import nextButton from "../../assets/camping/chat-next-button.png";

// Finale assets
import shootingStar from "../../assets/camping/shooting-star.png";
import makeWish from "../../assets/camping/make-wish.png";

// IDs match StartAdventure.jsx
const sittingAvatars = {
  girl1,
  girl2,
  boy1,
  boy3: boy2,
};

const conversations = [
  {
    question: "What is your dream?",
    reaction: "For me, my biggest dream is to travel the world! 🌍",
    expression: "thinking",
  },
  {
    question: "What is your biggest fear?",
    reaction: "My biggest fear? Definitely a world without biryani... 😭🍛",
    expression: "laughing",
  },
  {
    question: "If you were a fictional character, what would you be?",
    reaction: "I'd definitely be SLENDER MAN. 💀",
    expression: "laughing",
  },
];

const shahidExpressions = {
  chat: shahidChat,
  thinking: shahidThinking,
  laughing: shahidLaughing,
};

function getAvatarKey(player) {
  const value =
    player?.avatarId ?? player?.avatar ?? player?.avatarUrl ?? "girl1";

  if (typeof value !== "string") {
    return "girl1";
  }

  const normalized = value
    .split("?")[0]
    .split("/")
    .pop()
    .replace(/\.(png|jpg|jpeg|webp)$/i, "")
    .toLowerCase();

  if (sittingAvatars[normalized]) {
    return normalized;
  }

  // Supports alternate filename formats.
  if (normalized.includes("boy3")) return "boy3";
  if (normalized.includes("boy2")) return "boy3";
  if (normalized.includes("boy1")) return "boy1";
  if (normalized.includes("girl2")) return "girl2";

  return "girl1";
}

export default function StarConversationStage({ onComplete, player }) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");

  // "question" -> "reaction" -> "shooting" -> "wish"
  const [phase, setPhase] = useState("question");

  const conversation = conversations[questionIndex];

  const isLastQuestion = questionIndex === conversations.length - 1;

  const avatarKey = getAvatarKey(player);
  const selectedAvatar = sittingAvatars[avatarKey];

  const isFinale = phase === "shooting" || phase === "wish";

  const shahidImage = isFinale
    ? shahidStar
    : phase === "reaction"
      ? shahidExpressions[conversation.expression]
      : shahidChat;

  const dialogueText = isFinale
    ? "WAIT!! A SHOOTING STAR! QUICK, MAKE A WISH!! ✨"
    : phase === "reaction"
      ? conversation.reaction
      : conversation.question;

  const handleContinue = () => {
    if (phase === "question") {
      if (!answer.trim()) return;

      // Camping answers are not saved to MongoDB.
      setPhase("reaction");
      return;
    }

    if (phase === "reaction") {
      if (isLastQuestion) {
        setPhase("shooting");
      } else {
        setQuestionIndex((previous) => previous + 1);
        setAnswer("");
        setPhase("question");
      }
    }
  };

  const handleShootingStarEnd = () => {
    if (phase === "shooting") {
      setPhase("wish");
    }
  };

  return (
    <section
      className={`star-conversation ${isFinale ? "star-finale" : ""}`}
      style={{
        "--star-desktop-bg": `url("${stage2Bg}")`,
        "--star-mobile-bg": `url("${stage2MobileBg}")`,
      }}
    >
      {/* TITLE */}

      <header className="star-header">
        <img
          src={titleImage}
          alt="Chat Under the Stars"
          className="star-title"
          draggable="false"
        />

        {!isFinale && (
          <div
            className="star-progress"
            aria-label={`Question ${questionIndex + 1} of ${conversations.length}`}
          >
            {conversations.map((_, index) => (
              <span
                key={index}
                className={`star-progress-dot ${
                  index <= questionIndex ? "active" : ""
                }`}
              />
            ))}
          </div>
        )}
      </header>

      {/* SHOOTING STAR */}

      {isFinale && (
        <div className="star-shooting-area">
          <img
            src={shootingStar}
            alt="A golden shooting star"
            className="star-shooting-image"
            draggable="false"
            onAnimationEnd={handleShootingStarEnd}
          />
        </div>
      )}

      {/* SHAHID DIALOGUE */}

      <div className="star-dialogue" key={`${questionIndex}-${phase}`}>
        <img
          src={dialogueBox}
          alt=""
          className="star-dialogue-image"
          draggable="false"
        />

        <p className="star-dialogue-text">{dialogueText}</p>
      </div>

      {/* CHARACTERS */}

      <div className="star-characters">
        <img
          src={shahidImage}
          alt="Shahid sitting by the campfire"
          className="star-shahid"
          draggable="false"
        />

        <img
          src={selectedAvatar}
          alt={`${player?.name || "Player"} sitting by the campfire`}
          className="star-player"
          draggable="false"
        />
      </div>

      {/* QUESTION CONTROLS */}

      {!isFinale && (
        <div className="star-controls">
          {phase === "question" ? (
            <div className="star-answer-wrapper">
              <img
                src={answerBox}
                alt=""
                className="star-answer-image"
                draggable="false"
              />

              <input
                type="text"
                className="star-answer-input"
                placeholder="Type your answer..."
                aria-label="Your answer"
                value={answer}
                maxLength={180}
                onChange={(event) => setAnswer(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    handleContinue();
                  }
                }}
              />
            </div>
          ) : (
            <p className="star-reaction-hint">
              {isLastQuestion
                ? "Something magical is about to happen... ✨"
                : "Ready for the next question? ✨"}
            </p>
          )}

          <button
            type="button"
            className="star-continue-button"
            onClick={handleContinue}
            disabled={phase === "question" && !answer.trim()}
          >
            <img src={nextButton} alt="Continue" draggable="false" />
          </button>
        </div>
      )}

      {/* FINALE BUTTON */}

      {phase === "wish" && (
        <button
          type="button"
          className="star-wish-button"
          onClick={() => onComplete?.()}
          aria-label="Make Shahid a wish"
        >
          <img src={makeWish} alt="Make Shahid a Wish" draggable="false" />
        </button>
      )}
    </section>
  );
}
