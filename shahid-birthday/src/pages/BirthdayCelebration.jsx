import { useEffect, useState } from "react";
import { useBirthday } from "../context/BirthdayContext";

import shahidPose from "../assets/shahid-pose.png";
import girl1Pose from "../assets/girl1-pose.png";
import girl2Pose from "../assets/girl2-pose.png";
import boy1Pose from "../assets/boy1-pose.png";
import boy2Pose from "../assets/boy2-pose.png";

import "./BirthdayCelebration.css";

const avatarPoses = {
  girl1: girl1Pose,
  girl2: girl2Pose,
  boy1: boy1Pose,
  boy3: boy2Pose,
};

export default function BirthdayCelebration({ onBack }) {
  const { player } = useBirthday();
  const [showMessage, setShowMessage] = useState(false);

  const selectedPose = avatarPoses[player?.avatar];

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowMessage(true);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);
  console.log("PLAYER DATA:", player);
  console.log("AVATAR URL:", player?.avatarUrl);
  console.log("SELECTED POSE:", selectedPose);
  return (
    <div className="celebration-page">
      {/* CONFETTI */}
      <div className="celebration-confetti" aria-hidden="true">
        {Array.from({ length: 35 }, (_, index) => (
          <span
            key={index}
            style={{
              "--i": index,
              "--delay": `${(index % 10) * -0.6}s`,
              "--duration": `${3 + (index % 5)}s`,
            }}
          />
        ))}
      </div>

      {/* SHAHID */}
      <img
        src={shahidPose}
        alt="Shahid celebrating his birthday"
        className="celebration-shahid"
      />

      {/* PLAYER'S SELECTED AVATAR */}
      {selectedPose && (
        <img
          src={selectedPose}
          alt={`${player?.name || "Player"} celebrating`}
          className="celebration-player"
        />
      )}

      {/* FINAL MESSAGE */}
      {showMessage && (
        <div className="celebration-message">
          <h2>🎉 Happy Birthday, Shahid! 🎂</h2>

          <p>
            A birthday memory with{" "}
            <strong>{player?.name || "your friend"}</strong>!
          </p>

          <div className="celebration-screenshot">
            📸 Take a screenshot of this birthday moment and send it to Shahid!
          </div>
        </div>
      )}

      {/* BACK BUTTON */}
      <button type="button" className="celebration-back" onClick={onBack}>
        ← Back
      </button>
    </div>
  );
}
