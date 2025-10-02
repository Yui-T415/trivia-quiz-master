import React from "react";
import "./StartScreen.css";

function StartScreen({ categories, handleStart, setSettings }) {
  return (
    <div className="start-screen">
      <h2>Quiz Settings</h2>
      <form onSubmit={handleStart} className="settings-form">
        <div className="form-group">
          <label htmlFor="amount">Number of Questions (1-50):</label>
          <input
            type="number"
            id="amount"
            defaultValue="10"
            min="1"
            max="50"
            onChange={(e) =>
              setSettings((prev) => ({ ...prev, amount: e.target.value }))
            }
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Select Category:</label>
          <select
            id="category"
            defaultValue="any"
            onChange={(e) =>
              setSettings((prev) => ({ ...prev, category: e.target.value }))
            }
          >
            <option value="any">Any Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="start-button">
          Start Quiz
        </button>
      </form>
    </div>
  );
}

export default StartScreen;
