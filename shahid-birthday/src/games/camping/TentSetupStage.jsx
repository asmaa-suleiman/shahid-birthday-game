import { useState, useRef } from "react";
import "./TentSetupStage.css";

// Camping assets
import shahidHappy from "../../assets/camping/shahid-camping.png";
import shahidMad from "../../assets/camping/shahid-camping-mad.png";
import dialogueBox from "../../assets/camping/camping-dialogue.png";

import groundMat from "../../assets/camping/ground-mat.png";
import tentPoles from "../../assets/camping/tent-poles.png";
import tentFabric from "../../assets/camping/tent-fabric.png";

import tentOutline from "../../assets/camping/tent-outline.png";
import tentStep1 from "../../assets/camping/tent-step1.png";
import tentStep2 from "../../assets/camping/tent-step2.png";
import tentStep3 from "../../assets/camping/tent-step3.png";

import campingTitle from "../../assets/camping/camping-title.png";
import itemsPanel from "../../assets/camping/camping-items-panel.png";

const equipment = [
  {
    id: "mat",
    name: "Ground Mat",
    image: groundMat,
  },
  {
    id: "poles",
    name: "Tent Poles",
    image: tentPoles,
  },
  {
    id: "fabric",
    name: "Tent Fabric",
    image: tentFabric,
  },
];

const tentImages = [tentOutline, tentStep1, tentStep2, tentStep3];

const messages = [
  "Alright! Let's build this tent. I'm basically a camping expert... I watched one tutorial.",
  "Perfect! The ground mat is ready. Now we need the poles!",
  "LOOK AT THAT! Now put the tent fabric on!",
  "TADAAA! We actually built it! I knew exactly what I was doing.",
];

const wrongMessages = [
  "ARRE IDIOT! 😭 That's not how tents work!",
  "Brooo! We're going to sleep under the stars at this rate!",
  "Wrong order! Trust the camping expert, please!",
  "I watched a whole tutorial for THIS?!",
];

export default function TentSetupStage({ onComplete }) {
  const [step, setStep] = useState(0);
  const [dialogue, setDialogue] = useState(messages[0]);
  const [isMad, setIsMad] = useState(false);
  const [draggedItem, setDraggedItem] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [pointerPosition, setPointerPosition] = useState(null);

  const dropZoneRef = useRef(null);
  const activePointerRef = useRef(null);
  const resetTimeoutRef = useRef(null);

  const finished = step === equipment.length;

  const clearReaction = () => {
    if (resetTimeoutRef.current) {
      clearTimeout(resetTimeoutRef.current);
    }
  };

  const handleDrop = (itemId) => {
    if (finished) return;

    const expectedItem = equipment[step];

    clearReaction();

    if (itemId === expectedItem.id) {
      const nextStep = step + 1;

      setStep(nextStep);
      setDialogue(messages[nextStep]);
      setIsMad(false);
      setFeedback("correct");

      resetTimeoutRef.current = setTimeout(() => {
        setFeedback("");
      }, 650);
    } else {
      const randomMessage =
        wrongMessages[Math.floor(Math.random() * wrongMessages.length)];

      setDialogue(randomMessage);
      setIsMad(true);
      setFeedback("wrong");

      resetTimeoutRef.current = setTimeout(() => {
        setIsMad(false);
        setFeedback("");
        setDialogue(messages[step]);
      }, 1800);
    }
  };

  const isInsideDropZone = (x, y) => {
    const zone = dropZoneRef.current;
    if (!zone) return false;

    const rect = zone.getBoundingClientRect();

    return (
      x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom
    );
  };

  const handlePointerDown = (event, itemId) => {
    if (finished) return;

    if (event.pointerType === "mouse" && event.button !== 0) return;

    event.preventDefault();

    activePointerRef.current = {
      pointerId: event.pointerId,
      itemId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    };

    event.currentTarget.setPointerCapture(event.pointerId);

    setDraggedItem(itemId);
    setIsDragging(true);
    setPointerPosition({
      x: event.clientX,
      y: event.clientY,
    });
  };

  const handlePointerMove = (event) => {
    const active = activePointerRef.current;

    if (!active || active.pointerId !== event.pointerId) return;

    if (
      Math.hypot(event.clientX - active.startX, event.clientY - active.startY) >
      8
    ) {
      active.moved = true;
    }

    setPointerPosition({
      x: event.clientX,
      y: event.clientY,
    });
  };

  const handlePointerUp = (event) => {
    const active = activePointerRef.current;

    if (!active || active.pointerId !== event.pointerId) return;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (isInsideDropZone(event.clientX, event.clientY)) {
      handleDrop(active.itemId);
    } else if (!active.moved) {
      // Tap an item to select it; tap the tent to place it.
      setDraggedItem(active.itemId);
      setIsDragging(false);
      setPointerPosition(null);
      activePointerRef.current = null;
      return;
    }

    setDraggedItem(null);
    setIsDragging(false);
    setPointerPosition(null);
    activePointerRef.current = null;
  };

  const handlePointerCancel = () => {
    activePointerRef.current = null;
    setDraggedItem(null);
    setIsDragging(false);
    setPointerPosition(null);
  };

  const handleTentClick = () => {
    if (finished || isDragging || !draggedItem) return;

    handleDrop(draggedItem);
    setDraggedItem(null);
  };

  return (
    <section className="tent-stage">
      {/* STAGE TITLE */}
      <header className="tent-stage-header">
        <img
          src={campingTitle}
          alt="Stage 1: Set Up the Tent"
          className="tent-stage-title"
          draggable="false"
        />

        <div className="tent-stage-progress">
          {equipment.map((item, index) => (
            <span
              key={item.id}
              className={`tent-progress-dot ${
                index < step ? "completed" : ""
              } ${index === step ? "active" : ""}`}
            />
          ))}
        </div>
      </header>

      {/* MAIN GAME AREA */}
      <div className="tent-stage-scene">
        {/* SHAHID */}
        <div className="tent-shahid-area">
          <img
            src={isMad ? shahidMad : shahidHappy}
            alt="Shahid camping"
            className={`tent-shahid ${isMad ? "tent-shahid-mad" : ""}`}
            draggable="false"
          />

          <div className="tent-dialogue-container">
            <img
              src={dialogueBox}
              alt=""
              className="tent-dialogue-image"
              draggable="false"
            />

            <p className="tent-dialogue-text">{dialogue}</p>
          </div>
        </div>

        {/* TENT BUILDING AREA */}
        <div
          className={`tent-building-area ${finished ? "tent-is-finished" : ""}`}
        >
          <button
            type="button"
            ref={dropZoneRef}
            className={`tent-drop-zone ${
              feedback === "correct" ? "tent-correct" : ""
            } ${feedback === "wrong" ? "tent-wrong" : ""}`}
            onClick={handleTentClick}
            disabled={finished}
            aria-label={
              finished
                ? "Completed tent"
                : "Drop or tap to place the selected camping item"
            }
          >
            <img
              src={tentImages[step]}
              alt={`Tent construction step ${step} of 3`}
              className="tent-construction-image"
              draggable="false"
            />
          </button>

          {!finished && (
            <p className="tent-drop-hint">
              {draggedItem && !isDragging
                ? "Tap the tent to place your item!"
                : "Drag an item here!"}
            </p>
          )}

          {finished && (
            <div className="tent-complete-area">
              <p className="tent-complete-text">Tent Complete! ✨</p>

              <button
                type="button"
                className="tent-next-button"
                onClick={onComplete}
              >
                Let's Chill! 🌙
              </button>
            </div>
          )}
        </div>

        {/* CAMPING EQUIPMENT */}
        <div className="tent-equipment-area">
          <img
            src={itemsPanel}
            alt=""
            className="tent-equipment-panel"
            draggable="false"
          />

          <div className="tent-equipment-list">
            {equipment.map((item, index) => {
              const used = index < step;
              const selected = draggedItem === item.id;

              return (
                <div
                  key={item.id}
                  className={`tent-equipment-item ${
                    used ? "used" : ""
                  } ${selected ? "selected" : ""}`}
                >
                  <button
                    type="button"
                    className="tent-equipment-button"
                    disabled={used}
                    onPointerDown={(event) => handlePointerDown(event, item.id)}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerCancel}
                    onClick={() => {
                      if (!used && !isDragging) {
                        setDraggedItem(item.id);
                      }
                    }}
                    aria-label={`Select ${item.name}`}
                  >
                    <img src={item.image} alt={item.name} draggable="false" />
                  </button>

                  <span className="tent-equipment-label">
                    {used ? "✓ Done" : item.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* FLOATING DRAGGED ITEM */}
      {isDragging && draggedItem && pointerPosition && (
        <div
          className="tent-drag-preview"
          style={{
            left: pointerPosition.x,
            top: pointerPosition.y,
          }}
        >
          <img
            src={equipment.find((item) => item.id === draggedItem)?.image}
            alt=""
            draggable="false"
          />
        </div>
      )}
    </section>
  );
}
