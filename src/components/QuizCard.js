import React from "react";
import "./QuizCard.css";

function QuizCard({
  question,
  options,
  handleAnswerClick,
  feedback,
  disabled,
  correctAnswer,
}) {
  const getButtonClass = (option) => {
    if (feedback) {
      if (option === correctAnswer) {
        return "correct-answer";
      }
      if (feedback === "incorrect" && disabled && option !== correctAnswer) {
        return "wrong-answer";
      }
    }
    return "option-button";
  };

  return (
    <div className="quiz-card">
      <p className="question-text">{question}</p>
      <div className="options-container">
        {options.map((option, index) => (
          <button
            key={index}
            className={getButtonClass(option)}
            disabled={disabled}
            onClick={() => handleAnswerClick(option)}
          >
            {option}
          </button>
        ))}
      </div>
      {feedback && (
        <p className={`feedback-message ${feedback}`}>
          {feedback === "correct"
            ? "Correct!"
            : `Wrong! The correct answer was: ${correctAnswer}`}
        </p>
      )}
    </div>
  );
}

export default QuizCard;
