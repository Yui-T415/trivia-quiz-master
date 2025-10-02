import React from "react";
import "./Review.css";

function Review({ history, goBack }) {
  return (
    <div className="review-container">
      <h2>Answer Review</h2>
      <button onClick={goBack} className="back-button">
        Back to Score
      </button>

      <div className="history-list">
        {history.map((entry, index) => (
          <div
            key={index}
            className={`review-card ${
              entry.isCorrect ? "correct" : "incorrect"
            }`}
          >
            <p className="review-question-count">Question {index + 1}</p>
            <p className="review-question">{entry.question}</p>

            <div className="review-details">
              <p>
                <span className="label">Your Answer:</span>
                <span className="user-answer">{entry.selected}</span>
                {entry.isCorrect ? " (Correct)" : " (Wrong)"}
              </p>

              {!entry.isCorrect && (
                <p>
                  <span className="label">Correct Answer:</span>
                  <span className="correct-answer-text">{entry.correct}</span>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      <button onClick={goBack} className="back-button bottom">
        Back to Score
      </button>
    </div>
  );
}

export default Review;
