import { useState } from "react";
import "./CampingGame.css";

import TentSetupStage from "./TentSetupStage";
import StarConversationStage from "./StarConversationStage";

import campingBg from "../../assets/camping/camping-bg.png";

export default function CampingGame({ onComplete, player }) {
  const [stage, setStage] = useState(1);

  return (
    <main
      className="camping-game"
      style={{
        "--camping-background": `url("${campingBg}")`,
      }}
    >
      <div className="camping-game-overlay" />

      <div className="camping-game-content">
        {stage === 1 && <TentSetupStage onComplete={() => setStage(2)} />}

        {stage === 2 && (
          <StarConversationStage player={player} onComplete={onComplete} />
        )}
      </div>
    </main>
  );
}
