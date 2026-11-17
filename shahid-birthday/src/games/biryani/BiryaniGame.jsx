import { useEffect, useRef, useState } from "react";
import "./BiryaniGame.css";
import ChoppingStage from "./ChoppingStage";
import CookingStage from "./CookingStage";

import kitchen from "../../assets/biryani/kitchen.png";
import stage1 from "../../assets/biryani/stage1.png";

import chicken from "../../assets/biryani/chicken.png";
import garlic from "../../assets/biryani/garlic.png";
import onion from "../../assets/biryani/onion.png";
import rice from "../../assets/biryani/rice.png";
import silantro from "../../assets/biryani/silantro.png";
import spice from "../../assets/biryani/spice.png";
import tomato from "../../assets/biryani/tomato.png";

// Wrong ingredients
import lemon from "../../assets/biryani/lemon.png";
import potato from "../../assets/biryani/potato.png";
import yogurt from "../../assets/biryani/yogurt.png";

// Shahid expressions
import smile from "../../assets/biryani/smile.png";
import happy from "../../assets/biryani/happy.png";
import mad from "../../assets/biryani/mad.png";
import question from "../../assets/biryani/question.png";

// Scattered ingredients
const ingredients = [
  { id: "potato", image: potato, correct: false, x: 12, y: 46 },
  { id: "rice", image: rice, correct: true, x: 35, y: 42 },
  { id: "lemon", image: lemon, correct: false, x: 61, y: 49 },
  { id: "chicken", image: chicken, correct: true, x: 83, y: 43 },

  { id: "onion", image: onion, correct: true, x: 20, y: 62 },
  { id: "yogurt", image: yogurt, correct: false, x: 48, y: 60 },
  { id: "spice", image: spice, correct: true, x: 76, y: 65 },

  { id: "tomato", image: tomato, correct: true, x: 10, y: 79 },
  { id: "silantro", image: silantro, correct: true, x: 37, y: 82 },
  { id: "garlic", image: garlic, correct: true, x: 64, y: 80 },
];

const totalCorrect = ingredients.filter(
  (ingredient) => ingredient.correct,
).length;

export default function BiryaniGame({ onComplete }) {
  const [selected, setSelected] = useState([]);
  const [expression, setExpression] = useState(smile);
  const [speech, setSpeech] = useState("Hurry up! I'm starving!");
  const [mistakes, setMistakes] = useState(0);
  const [stage, setStage] = useState(1);

  const reactionTimer = useRef(null);

  const completed = selected.length === totalCorrect;

  useEffect(() => {
    return () => clearTimeout(reactionTimer.current);
  }, []);

  function reactTo(expressionImage, message) {
    clearTimeout(reactionTimer.current);

    setExpression(expressionImage);
    setSpeech(message);

    reactionTimer.current = setTimeout(() => {
      setExpression(smile);
      setSpeech("Come on! I'm hungry!");
    }, 1800);
  }

  function handleIngredientClick(ingredient) {
    if (completed) return;

    // WRONG INGREDIENT
    if (!ingredient.correct) {
      setMistakes((previous) => previous + 1);

      reactTo(mad, "ARRE IDIOT!! 😭");

      return;
    }

    // Prevent selecting the same ingredient twice
    if (selected.includes(ingredient.id)) return;

    const updated = [...selected, ingredient.id];
    setSelected(updated);

    // All correct ingredients collected
    if (updated.length === totalCorrect) {
      clearTimeout(reactionTimer.current);

      setExpression(happy);
      setSpeech("YAY! Let's cook!");
    } else {
      reactTo(question, "Hmm... what's next?");
    }
  }

  return (
    <main className="biryani-game">
      {stage === 1 && (
        <div
          className="biryani-scene"
          style={{ backgroundImage: `url(${kitchen})` }}
        >
          {/* Stage heading */}
          <div className="biryani-heading-image">
            <img src={stage1} alt="Stage 1: Pick the Ingredients" />
          </div>

          {/* Progress */}
          <div className="biryani-progress">
            🍛 {selected.length} / {totalCorrect}
          </div>

          {/* Scattered ingredients */}
          <div className="biryani-ingredients">
            {ingredients.map((ingredient) => (
              <button
                key={ingredient.id}
                type="button"
                className={`biryani-ingredient ${
                  selected.includes(ingredient.id) ? "ingredient-collected" : ""
                }`}
                style={{
                  left: `${ingredient.x}%`,
                  top: `${ingredient.y}%`,
                }}
                onClick={() => handleIngredientClick(ingredient)}
                disabled={selected.includes(ingredient.id) || completed}
                aria-label={`Select ${ingredient.id}`}
              >
                <img src={ingredient.image} alt={ingredient.id} />
              </button>
            ))}
          </div>

          {/* Shahid reaction */}
          <div className="biryani-shahid">
            <div className="biryani-speech">{speech}</div>

            <img src={expression} alt="Shahid reacting" />
          </div>

          {/* Next stage */}
          {completed && (
            <button className="biryani-next" onClick={() => setStage(2)}>
              Let's Chop! 🔪
            </button>
          )}

          {/* Mistakes counter */}
          <div className="biryani-mistakes">Mistakes: {mistakes}</div>
        </div>
      )}

      {/* Stage 2: Chopping */}
      {stage === 2 && <ChoppingStage onComplete={() => setStage(3)} />}

      {/* Stage 3: Cooking */}
      {stage === 3 && <CookingStage onComplete={onComplete} />}
    </main>
  );
}
