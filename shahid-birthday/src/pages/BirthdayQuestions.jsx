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

  // Check if the player has written an answer
  const hasAnswer = answer.trim() !== "" && answer !== "Skipped";

  // Save the player's answer
  function handleAnswer(value) {
    setAnswers((prev) => ({
      ...prev,
      [question.id]: value,
    }));
  }

  // Move to the next question or finish
  function goToNextQuestion() {
    if (isLastQuestion) {
      onComplete?.();
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  }

  // NEXT: Only continue if the player answered
  function handleNext() {
    if (!hasAnswer) {
      return;
    }

    goToNextQuestion();
  }

  // SKIP: Save "Skipped" and continue
  function handleSkip() {
    setAnswers((prev) => ({
      ...prev,
      [question.id]: "Skipped",
    }));

    goToNextQuestion();
  }

  // BACK: Return to previous question
  function handleBack() {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  }

  return (
    <div
      className="birthday-questions-page"
      style={{
        backgroundImage: `url(${quizBg})`,
      }}
    >
      <div className="birthday-questions-container">
        {/* HEADER */}
        <div className="questions-header">
          <span className="questions-sparkle">✦ ✧ ✦</span>

          <h1>A Little Something About Shahid 💜</h1>

          <p>
            Hey {player?.name || "friend"}! Before we celebrate, tell Shahid
            what makes him special to you!
          </p>
        </div>

        {/* PROGRESS BAR */}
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
              style={{
                width: `${progress}%`,
              }}
            />
          </div>
        </div>

        {/* QUESTION CARD */}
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

        {/* NAVIGATION BUTTONS */}
        <div className="questions-buttons">
          {/* BACK */}
          <button
            type="button"
            className="questions-back"
            onClick={handleBack}
            disabled={currentQuestion === 0}
          >
            ← Back
          </button>

          {/* SKIP */}
          <button type="button" className="questions-skip" onClick={handleSkip}>
            Skip
          </button>

          {/* NEXT / FINISH */}
          <button
            type="button"
            className="questions-next"
            onClick={handleNext}
            disabled={!hasAnswer}
          >
            {isLastQuestion ? "Finish 💜" : "Next →"}
          </button>
        </div>

        {/* FOOTER */}
        <p className="questions-footer">
          Your answers will be a special surprise for Shahid! ✨
        </p>
      </div>
    </div>
  );
}

export default BirthdayQuestions;
