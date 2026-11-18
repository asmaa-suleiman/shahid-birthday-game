import { useState } from "react";
import questions from "../data/questions";
import { useBirthday } from "../context/BirthdayContext";
import "./BirthdayQuestions.css";
import quizBg from "../assets/quiz-bg.png";

function BirthdayQuestions({ onComplete }) {
  const { player, answers, setAnswers } = useBirthday();
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const question = questions[currentQuestion];
  const answer = answers[question.id] || "";

  const isLastQuestion = currentQuestion === questions.length - 1;

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  function handleAnswer(value) {
    setAnswers((prev) => ({
      ...prev,
      [question.id]: value,
    }));
  }

  function goToNextQuestion() {
    if (isLastQuestion) {
      onComplete?.();
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  }

  // NEXT: Save the written answer.
  // If empty, treat it as skipped.
  function handleNext() {
    if (!answer.trim()) {
      setAnswers((prev) => ({
        ...prev,
        [question.id]: "Skipped",
      }));
    }

    goToNextQuestion();
  }

  // SKIP: Save "Skipped" and continue.
  function handleSkip() {
    setAnswers((prev) => ({
      ...prev,
      [question.id]: "Skipped",
    }));

    goToNextQuestion();
  }

  function handleBack() {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  }

  return (
    <div
      className="birthday-questions-page"
      style={{ backgroundImage: `url(${quizBg})` }}
    >
      <div className="birthday-questions-container">
        <div className="questions-header">
          <span className="questions-sparkle">✦ ✧ ✦</span>

          <h1>A Little Something About Shahid 💜</h1>

          <p>
            Hey {player?.name || "friend"}! Before we celebrate, tell Shahid
            what makes him special to you!
          </p>
        </div>

        <div className="questions-progress">
          <div className="questions-progress-info">
            <span>
              Question {currentQuestion + 1} of {questions.length}
            </span>

            <span>{Math.round(progress)}%</span>
          </div>

          <div className="questions-progress-track">
            <div
              className="questions-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="question-card" key={question.id}>
          <div className="question-decoration">💌</div>

          <h2>{question.question}</h2>

          <textarea
            value={answer === "Skipped" ? "" : answer}
            onChange={(e) => handleAnswer(e.target.value)}
            placeholder="Write something from your heart..."
            maxLength={500}
            rows={4}
          />

          <span className="question-character-count">
            {answer === "Skipped" ? 0 : answer.length}/500
          </span>
        </div>

        <div className="questions-buttons">
          <button
            className="questions-back"
            onClick={handleBack}
            disabled={currentQuestion === 0}
          >
            ← Back
          </button>

          <button className="questions-skip" onClick={handleSkip}>
            Skip
          </button>

          <button className="questions-next" onClick={handleNext}>
            {isLastQuestion ? "Finish 💜" : "Next →"}
          </button>
        </div>

        <p className="questions-footer">
          Your answers will be a special surprise for Shahid! ✨
        </p>
      </div>
    </div>
  );
}

export default BirthdayQuestions;
