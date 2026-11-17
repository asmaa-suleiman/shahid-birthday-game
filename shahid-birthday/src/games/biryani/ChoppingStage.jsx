import { useState, useRef, useEffect } from "react";
import "./ChoppingStage.css";

import choppingBg from "../../assets/biryani/chopping-bg.png";
import stage2 from "../../assets/biryani/stage2.png";
import knife from "../../assets/biryani/knife.png";

import onion from "../../assets/biryani/onion.png";
import tomato from "../../assets/biryani/tomato.png";
import silantro from "../../assets/biryani/silantro.png";

import onionChopped from "../../assets/biryani/onion-chopped.png";
import tomatoChopped from "../../assets/biryani/tomato-chopped.png";
import silantroChopped from "../../assets/biryani/silantro-chopped.png";

import smile from "../../assets/biryani/smile.png";
import happy from "../../assets/biryani/happy.png";
import cry from "../../assets/biryani/cry.png";
import shock from "../../assets/biryani/shock.png";

const vegetables = [
  {
    id: "onion",
    name: "Onion",
    whole: onion,
    chopped: onionChopped,
  },
  {
    id: "tomato",
    name: "Tomato",
    whole: tomato,
    chopped: tomatoChopped,
  },
  {
    id: "silantro",
    name: "Cilantro",
    whole: silantro,
    chopped: silantroChopped,
  },
];

const CUTS_REQUIRED = 4;

export default function ChoppingStage({ onComplete }) {
  const [vegetableIndex, setVegetableIndex] = useState(0);
  const [cuts, setCuts] = useState(0);
  const [finished, setFinished] = useState(false);

  const [expression, setExpression] = useState(smile);
  const [speech, setSpeech] = useState("Let's chop chop chop!");

  const [dragging, setDragging] = useState(false);
  const [knifePosition, setKnifePosition] = useState({
    x: 80,
    y: 70,
  });

  const sceneRef = useRef(null);
  const ingredientRef = useRef(null);
  const lastCutRef = useRef(0);
  const reactionTimerRef = useRef(null);
  const transitionTimerRef = useRef(null);
  const dragRef = useRef(false);
  const lastPointerRef = useRef(null);
  const cutLockRef = useRef(false);

  const vegetable = vegetables[vegetableIndex];
  const isLastVegetable = vegetableIndex === vegetables.length - 1;

  useEffect(() => {
    return () => {
      clearTimeout(reactionTimerRef.current);
      clearTimeout(transitionTimerRef.current);
    };
  }, []);

  function showReaction(face, message, duration = 1600) {
    clearTimeout(reactionTimerRef.current);

    setExpression(face);
    setSpeech(message);

    if (duration > 0) {
      reactionTimerRef.current = setTimeout(() => {
        setExpression(smile);
        setSpeech("Chop chop chop!");
      }, duration);
    }
  }

  function getKnifePosition(clientX, clientY) {
    const rect = sceneRef.current?.getBoundingClientRect();

    if (!rect) return null;

    return {
      x: ((clientX - rect.left) / rect.width) * 100,
      y: ((clientY - rect.top) / rect.height) * 100,
    };
  }

  function handleCut() {
    if (finished || cutLockRef.current) return;

    const now = Date.now();

    // Prevent one drag from counting too many cuts
    if (now - lastCutRef.current < 350) return;

    lastCutRef.current = now;

    const newCuts = cuts + 1;
    setCuts(newCuts);

    if (newCuts < CUTS_REQUIRED) {
      showReaction(happy, "CHOP CHOP CHOP!", 900);
      return;
    }

    cutLockRef.current = true;
    setFinished(true);

    clearTimeout(reactionTimerRef.current);

    if (vegetable.id === "onion") {
      setExpression(cry);
      setSpeech("AAAAHH! MY EYES!! 😭");
    } else if (vegetable.id === "tomato") {
      setExpression(shock);
      setSpeech("Whoa! Tomato explosion! 🍅");
    } else {
      setExpression(happy);
      setSpeech("TADAAA! Master chef! 🍛");
    }

    if (!isLastVegetable) {
      transitionTimerRef.current = setTimeout(() => {
        setVegetableIndex((previous) => previous + 1);
        setCuts(0);
        setFinished(false);
        cutLockRef.current = false;
        setExpression(smile);
        setSpeech("Next ingredient! Chop chop!");
      }, 2300);
    }
  }

  function checkKnifeCollision(clientX, clientY, previousPoint) {
    if (finished || !ingredientRef.current) return;

    const rect = ingredientRef.current.getBoundingClientRect();

    // Use the blade tip, not the mouse center
    const tipX = clientX - 35;
    const tipY = clientY + 25;

    const inside =
      tipX >= rect.left &&
      tipX <= rect.right &&
      tipY >= rect.top &&
      tipY <= rect.bottom;

    if (!inside) return;

    // Require some movement for a real chopping gesture
    if (previousPoint) {
      const distance = Math.hypot(
        clientX - previousPoint.x,
        clientY - previousPoint.y,
      );

      if (distance >= 5) {
        handleCut();
      }
    }
  }

  function handlePointerDown(event) {
    if (finished) return;

    event.preventDefault();

    dragRef.current = true;
    setDragging(true);

    event.currentTarget.setPointerCapture(event.pointerId);

    lastPointerRef.current = {
      x: event.clientX,
      y: event.clientY,
    };
  }

  function handlePointerMove(event) {
    if (!dragRef.current) return;

    const position = getKnifePosition(event.clientX, event.clientY);

    if (position) {
      setKnifePosition(position);
    }

    checkKnifeCollision(event.clientX, event.clientY, lastPointerRef.current);

    lastPointerRef.current = {
      x: event.clientX,
      y: event.clientY,
    };
  }

  function handlePointerUp(event) {
    dragRef.current = false;
    setDragging(false);
    lastPointerRef.current = null;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <div
      className="chopping-scene"
      ref={sceneRef}
      style={{ backgroundImage: `url(${choppingBg})` }}
    >
      {/* STAGE TITLE */}
      <img
        className="chopping-title"
        src={stage2}
        alt="Stage 2: Chop Chop Chop!"
      />

      {/* PROGRESS */}
      <div className="chopping-progress">
        🔪 {vegetableIndex + 1} / {vegetables.length}
      </div>

      <div className="chopping-cut-counter">
        Cuts: {cuts} / {CUTS_REQUIRED}
      </div>

      {/* CURRENT INGREDIENT */}
      <div className="chopping-food-area">
        <div
          ref={ingredientRef}
          className={`chopping-food ${
            finished ? "chopping-food-finished" : ""
          }`}
        >
          <img
            src={finished ? vegetable.chopped : vegetable.whole}
            alt={vegetable.name}
            draggable="false"
          />
        </div>

        <div className="chopping-food-label">
          {finished
            ? `${vegetable.name} chopped! ✓`
            : `Chop the ${vegetable.name}!`}
        </div>
      </div>

      {/* DRAGGABLE KNIFE */}
      <div
        className={`chopping-knife ${
          dragging ? "chopping-knife-dragging" : ""
        }`}
        style={{
          left: `${knifePosition.x}%`,
          top: `${knifePosition.y}%`,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="button"
        tabIndex={0}
        aria-label="Drag knife to chop the ingredient"
      >
        <img src={knife} alt="" draggable="false" />
      </div>

      {/* SHAHID */}
      <div className="chopping-shahid">
        <div className="chopping-speech">{speech}</div>
        <img src={expression} alt="Shahid reacting" />
      </div>

      {/* INSTRUCTIONS */}
      {!finished && (
        <div className="chopping-instruction">
          Drag the knife across the {vegetable.name.toLowerCase()}!
        </div>
      )}

      {/* FINAL BUTTON */}
      {finished && isLastVegetable && (
        <button className="chopping-next" onClick={() => onComplete?.()}>
          Let's Cook! 🍛
        </button>
      )}
    </div>
  );
}
