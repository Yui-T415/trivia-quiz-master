import React, { useState, useEffect } from "react";
import QuizCard from "./components/QuizCard";
import StartScreen from "./components/StartScreen";
import Review from "./components/Review";
import "./App.css";

const decodeHtml = (html) => {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
};

function App() {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [answerHistory, setAnswerHistory] = useState([]);

  const [quizStarted, setQuizStarted] = useState(false);
  const [categories, setCategories] = useState([]);
  const [settings, setSettings] = useState({
    amount: 10,
    category: "any",
  });
  const [showReview, setShowReview] = useState(false);

  const shuffleArray = (array) => {
    let currentIndex = array.length,
      randomIndex;
    while (currentIndex !== 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex],
        array[currentIndex],
      ];
    }
    return array;
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("https://opentdb.com/api_category.php");
        const data = await response.json();
        setCategories(data.trivia_categories);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const fetchQuestions = async () => {
    const amountParam = `amount=${settings.amount}`;
    const categoryParam =
      settings.category !== "any" ? `&category=${settings.category}` : "";

    const API_URL = `https://opentdb.com/api.php?${amountParam}${categoryParam}&encode=base64`;

    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();

      if (data.response_code !== 0 || data.results.length === 0) {
        alert(
          "Selected settings did not return any questions. Please try different settings."
        );
        setQuizStarted(false);
        setLoading(false);
        return;
      }

      const formattedQuestions = data.results.map((item) => {
        const question = decodeHtml(atob(item.question));
        const correctAnswer = decodeHtml(atob(item.correct_answer));

        const incorrectAnswers = item.incorrect_answers.map((ans) =>
          decodeHtml(atob(ans))
        );

        const options = shuffleArray([correctAnswer, ...incorrectAnswers]);

        return {
          question: question,
          correctAnswer: correctAnswer,
          options: options,
        };
      });

      setQuestions(formattedQuestions);
      setQuizStarted(true);
    } catch (error) {
      console.error("Failed to fetch questions:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStartQuiz = (e) => {
    e.preventDefault();
    setLoading(true);
    setSettings((prev) => ({ ...prev, amount: parseInt(prev.amount, 10) }));
    fetchQuestions();
  };

  const handleAnswerClick = (selectedOption) => {
    if (disabled) return;

    setDisabled(true);

    const currentQuestion = questions[currentQuestionIndex];
    let isCorrect = selectedOption === currentQuestion.correctAnswer;

    if (isCorrect) {
      setScore((prevScore) => prevScore + 1);
      setFeedback("correct");
    } else {
      setFeedback("incorrect");
    }

    const historyEntry = {
      question: currentQuestion.question,
      selected: selectedOption,
      correct: currentQuestion.correctAnswer,
      isCorrect: isCorrect,
    };
    setAnswerHistory((prevHistory) => [...prevHistory, historyEntry]);

    setTimeout(() => {
      setFeedback(null);
      setDisabled(false);

      const nextQuestionIndex = currentQuestionIndex + 1;

      if (nextQuestionIndex < questions.length) {
        setCurrentQuestionIndex(nextQuestionIndex);
      } else {
        setShowScore(true);
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowScore(false);
    setAnswerHistory([]);
    setShowReview(false);

    setSettings({
      amount: 10,
      category: "any",
    });

    setQuizStarted(false);
    setLoading(false);
  };

  if (loading && !quizStarted) {
    return (
      <div className="App">
        <h1>Trivia Quiz Master</h1>
        <p>Loading categories... Please wait.</p>
      </div>
    );
  }

  if (!quizStarted) {
    return (
      <div className="App">
        <h1>Trivia Quiz Master</h1>
        <StartScreen
          categories={categories}
          handleStart={handleStartQuiz}
          setSettings={setSettings}
        />
      </div>
    );
  }

  if (loading && quizStarted) {
    return (
      <div className="App">
        <h1>Trivia Quiz Master</h1>
        <p>Loading questions... Please wait.</p>
      </div>
    );
  }

  if (showScore) {
    if (showReview) {
      return (
        <div className="App score-section">
          <Review history={answerHistory} goBack={() => setShowReview(false)} />
        </div>
      );
    }

    return (
      <div className="App score-section">
        <h2>Quiz Finished!</h2>
        <p>
          You scored {score} out of {questions.length} correct answers.
        </p>

        <div className="score-button-container">
          {answerHistory.length > 0 && (
            <button
              className="restart-button"
              onClick={() => setShowReview(true)}
              style={{ backgroundColor: "#8e90f4ff" }}
            >
              Review Answers
            </button>
          )}

          <button className="restart-button" onClick={restartQuiz}>
            Start New Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <h1>Trivia Quiz Master</h1>

      {questions.length > 0 && (
        <div className="question-section">
          <div className="question-count">
            <span>Question {currentQuestionIndex + 1}</span>/{questions.length}
          </div>
          <QuizCard
            question={questions[currentQuestionIndex].question}
            options={questions[currentQuestionIndex].options}
            handleAnswerClick={handleAnswerClick}
            feedback={feedback}
            disabled={disabled}
            correctAnswer={questions[currentQuestionIndex].correctAnswer}
          />
        </div>
      )}
    </div>
  );
}

export default App;
