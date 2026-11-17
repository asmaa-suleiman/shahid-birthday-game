import { useEffect, useRef, useState } from "react";
import "./CookingStage.css";

import cookingBg from "../../assets/biryani/cooking-bg.png";
import stage3 from "../../assets/biryani/stage3.png";
import pot from "../../assets/biryani/pot.png";
import flame from "../../assets/biryani/flame.png";
import spoon from "../../assets/biryani/spoon.png";

import biryaniGood from "../../assets/biryani/biryani-good.png";
import biryaniBad from "../../assets/biryani/biryani-bad.png";

import shahidEating from "../../assets/biryani/shahid-eating.png";
import shahidEw from "../../assets/biryani/shahid-ew.png";
import shahidSmile from "../../assets/biryani/smile.png";
import shahidShock from "../../assets/biryani/shock.png";

import rice from "../../assets/biryani/rice.png";
import chicken from "../../assets/biryani/chicken.png";
import onion from "../../assets/biryani/onion-chopped.png";
import tomato from "../../assets/biryani/tomato-chopped.png";
import garlic from "../../assets/biryani/garlic.png";
import cilantro from "../../assets/biryani/silantro-chopped.png";
import spice from "../../assets/biryani/spice.png";

const ingredients = [
  { id: "rice", name: "Rice", image: rice, x: 8, y: 31 },
  { id: "chicken", name: "Chicken", image: chicken, x: 22, y: 46 },
  { id: "onion", name: "Onion", image: onion, x: 7, y: 65 },
  { id: "tomato", name: "Tomato", image: tomato, x: 37, y: 28 },
  { id: "garlic", name: "Garlic", image: garlic, x: 81, y: 30 },
  { id: "cilantro", name: "Cilantro", image: cilantro, x: 75, y: 47 },
  { id: "spice", name: "Spices", image: spice, x: 82, y: 65 },
];

export default function CookingStage({ onComplete }) {
  const [added, setAdded] = useState([]);
  const [phase, setPhase] = useState("adding");
  const [result, setResult] = useState(null);
  const [speech, setSpeech] = useState("FEED ME! I'M STARVING!");
  const [shahidFace, setShahidFace] = useState(shahidSmile);
  const [drag, setDrag] = useState(null);
  const [lastAdded, setLastAdded] = useState(null);

  const sceneRef = useRef(null);
  const potRef = useRef(null);
  const dragRef = useRef(null);
  const addedRef = useRef(new Set());
  const phaseRef = useRef("adding");
  const timersRef = useRef([]);

  const dishImage = result === "bad" ? biryaniBad : biryaniGood;

  function schedule(callback, delay) {
    const id = setTimeout(callback, delay);
    timersRef.current.push(id);
  }

  function clearTimers() {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }

  useEffect(() => {
    return () => clearTimers();
  }, []);

  function beginCooking() {
    phaseRef.current = "cooking";
    setPhase("cooking");
    setShahidFace(shahidShock);
    setSpeech("OH MY GOD! IT'S COOKING!! 🔥");

    schedule(() => {
      setSpeech("HURRY UPPP! I'M HUNGRY! 😭");
    }, 2000);

    schedule(() => {
      const randomResult = Math.random() < 0.5 ? "good" : "bad";

      setResult(randomResult);
      phaseRef.current = "revealing";
      setPhase("revealing");
      setSpeech("OOOOH! BIRYANI!! 🍛");
      setShahidFace(shahidShock);
    }, 5500);
  }

  function addIngredient(id) {
    if (phaseRef.current !== "adding") return;
    if (addedRef.current.has(id)) return;

    addedRef.current.add(id);
    const updated = [...addedRef.current];

    setAdded(updated);
    setLastAdded(id);

    const ingredient = ingredients.find((item) => item.id === id);

    if (updated.length === ingredients.length) {
      setSpeech("LET'S COOOOOK!! 🍛🔥");
      schedule(beginCooking, 900);
    } else {
      setSpeech(`${ingredient.name.toUpperCase()}! MORE MORE!`);
    }
  }

  function getScenePosition(clientX, clientY) {
    const rect = sceneRef.current?.getBoundingClientRect();
    if (!rect) return null;

    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  }

  function handlePointerDown(event, ingredient) {
    if (phaseRef.current !== "adding") return;
    if (addedRef.current.has(ingredient.id)) return;

    event.preventDefault();

    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();

    dragRef.current = {
      id: ingredient.id,
      pointerId: event.pointerId,
      offsetX: event.clientX - (rect.left + rect.width / 2),
      offsetY: event.clientY - (rect.top + rect.height / 2),
    };

    element.setPointerCapture(event.pointerId);

    setDrag({
      id: ingredient.id,
      x: 0,
      y: 0,
    });

    const position = getScenePosition(
      event.clientX - dragRef.current.offsetX,
      event.clientY - dragRef.current.offsetY,
    );

    if (position) {
      setDrag({
        id: ingredient.id,
        ...position,
      });
    }
  }

  function handlePointerMove(event) {
    const current = dragRef.current;

    if (!current || current.pointerId !== event.pointerId) return;

    const position = getScenePosition(
      event.clientX - current.offsetX,
      event.clientY - current.offsetY,
    );

    if (position) {
      setDrag({
        id: current.id,
        ...position,
      });
    }
  }

  function handlePointerUp(event) {
    const current = dragRef.current;

    if (!current || current.pointerId !== event.pointerId) return;

    const rect = potRef.current?.getBoundingClientRect();

    if (rect && event.type !== "pointercancel") {
      const centerX = event.clientX - current.offsetX;
      const centerY = event.clientY - current.offsetY;

      const inside =
        centerX >= rect.left + rect.width * 0.08 &&
        centerX <= rect.right - rect.width * 0.08 &&
        centerY >= rect.top &&
        centerY <= rect.top + rect.height * 0.75;

      if (inside) {
        addIngredient(current.id);
      }
    }

    dragRef.current = null;
    setDrag(null);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function handleFeed() {
    if (phaseRef.current !== "revealing") return;

    phaseRef.current = "tasting";
    setPhase("tasting");
    setSpeech("NOM NOM NOM... 🥄");

    schedule(() => {
      phaseRef.current = "finished";
      setPhase("finished");

      if (result === "good") {
        setShahidFace(shahidEating);
        setSpeech("YUMMYYYY!! 😍🍛");
      } else {
        setShahidFace(shahidEw);
        setSpeech("EWWWW!! WHAT IS THIS?! 🤢");
      }
    }, 1900);
  }

  function handleReplay() {
    clearTimers();

    addedRef.current = new Set();
    phaseRef.current = "adding";
    dragRef.current = null;

    setAdded([]);
    setPhase("adding");
    setResult(null);
    setSpeech("FEED ME! I'M STARVING!");
    setShahidFace(shahidSmile);
    setDrag(null);
    setLastAdded(null);
  }

  return (
    <div
      ref={sceneRef}
      className={`cooking-scene cooking-phase-${phase}`}
      style={{ backgroundImage: `url(${cookingBg})` }}
    >
      {/* STAGE TITLE */}
      <img
        src={stage3}
        alt="Stage 3: Let's Cook!"
        className="cooking-title"
        draggable={false}
      />

      {/* PROGRESS */}
      <div className="cooking-progress">
        🍛 {added.length} / {ingredients.length}
      </div>

      {phase === "adding" && (
        <div className="cooking-instructions">
          Drag the ingredients into the pot!
        </div>
      )}

      {/* FLOATING INGREDIENTS */}
      {phase === "adding" && (
        <div className="cooking-ingredients">
          {ingredients.map((ingredient) => {
            if (added.includes(ingredient.id)) return null;

            return (
              <div
                key={ingredient.id}
                className={`cooking-ingredient ${
                  drag?.id === ingredient.id
                    ? "cooking-ingredient-dragging"
                    : ""
                }`}
                style={{
                  left: `${ingredient.x}%`,
                  top: `${ingredient.y}%`,
                }}
                onPointerDown={(event) => handlePointerDown(event, ingredient)}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                role="button"
                tabIndex={0}
                aria-label={`Add ${ingredient.name} to pot`}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    addIngredient(ingredient.id);
                  }
                }}
              >
                <img
                  src={ingredient.image}
                  alt={ingredient.name}
                  draggable={false}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* DRAGGED INGREDIENT FOLLOWS POINTER */}
      {drag && (
        <div
          className="cooking-drag-preview"
          style={{
            left: drag.x,
            top: drag.y,
          }}
        >
          <img
            src={ingredients.find((item) => item.id === drag.id)?.image}
            alt=""
            draggable={false}
          />
        </div>
      )}

      {/* POT AREA */}
      <div className="cooking-pot-area">
        {phase === "cooking" && (
          <img src={flame} alt="" className="cooking-flame" />
        )}

        {(phase === "adding" || phase === "cooking") && (
          <div
            ref={potRef}
            className={`cooking-pot ${
              phase === "cooking" ? "cooking-pot-shaking" : ""
            }`}
          >
            <img src={pot} alt="Cooking pot" draggable={false} />

            {phase === "cooking" && (
              <div className="cooking-steam">
                <span>〰</span>
                <span>〰</span>
                <span>〰</span>
              </div>
            )}
          </div>
        )}

        {["revealing", "tasting", "finished"].includes(phase) && (
          <div className="cooking-result">
            <img
              src={dishImage}
              alt={result === "good" ? "Delicious biryani" : "Burnt biryani"}
              className="cooking-result-image"
            />
          </div>
        )}

        {phase === "adding" && lastAdded && (
          <div key={lastAdded} className="cooking-sparkle">
            ✨
          </div>
        )}
      </div>

      {/* SHAHID */}
      <div className="cooking-shahid">
        <div className="cooking-speech">{speech}</div>
        <img
          src={shahidFace}
          alt="Shahid reacting to biryani"
          draggable={false}
        />
      </div>

      {/* COOKING MESSAGE */}
      {phase === "cooking" && (
        <div className="cooking-status">🔥 COOKING... 🔥</div>
      )}

      {/* FEED SHAHID */}
      {phase === "revealing" && (
        <button className="cooking-action" onClick={handleFeed}>
          🥄 Feed Shahid!
        </button>
      )}

      {phase === "tasting" && (
        <img
          src={spoon}
          alt="Feeding Shahid"
          className="cooking-feeding-spoon"
        />
      )}

      {/* FINISHED */}
      {phase === "finished" && (
        <div className="cooking-finish-actions">
          <button onClick={handleReplay}>🔄 Cook Again!</button>

          {onComplete && (
            <button onClick={onComplete}>Continue Adventure ✨</button>
          )}
        </div>
      )}
    </div>
  );
}
