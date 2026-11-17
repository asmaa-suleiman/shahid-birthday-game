import { useBirthday } from "../context/BirthdayContext";
import "./BirthdayWish.css";

export default function BirthdayWish({ onBack, onComplete }) {
  const { birthdayWish, setBirthdayWish } = useBirthday();

  const maxLength = 1500;
  const isValid = birthdayWish.trim().length > 0;

  return (
    <div className="birthday-wish-page">
      {/* WRITING DIRECTLY ON THE LETTER */}
      <div className="birthday-wish-content">
        <textarea
          className="birthday-wish-textarea"
          value={birthdayWish}
          onChange={(e) => setBirthdayWish(e.target.value)}
          placeholder="Dear Shahid..."
          maxLength={maxLength}
          aria-label="Birthday wish for Shahid"
        />

        <span className="birthday-wish-counter">
          {birthdayWish.length} / {maxLength}
        </span>
      </div>

      {/* NAVIGATION */}
      <div className="birthday-wish-actions">
        <button type="button" className="birthday-wish-back" onClick={onBack}>
          ← Back
        </button>

        <button
          type="button"
          className="birthday-wish-next"
          onClick={onComplete}
          disabled={!isValid}
        >
          Celebrate Birthday! 🎉
        </button>
      </div>
    </div>
  );
}
