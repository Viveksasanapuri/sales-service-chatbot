import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [categories, setCategories] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [userInput, setUserInput] = useState("");
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    setCategories([
      { id: 1, name: "Support" },
      { id: 2, name: "Service" }
    ]);
  }, []);

  const loadCategory = (category) => {
    setSelectedCategory(category);
    setUserInput("");
    setAnswer("");

    setQuestions([
      {
        question: "Do you offer discounts?",
        answer: "Yes, we offer seasonal discounts and special offers."
      },
      {
        question: "What is the warranty period?",
        answer: "All products come with a standard 1-year warranty."
      }
    ]);
  };

  const searchAnswer = async () => {
    if (!userInput.trim()) return;

    const match = questions.find(q =>
      q.question.toLowerCase().includes(userInput.toLowerCase())
    );

    if (match) {
      setAnswer(match.answer);
    } else {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/ai-chat/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: userInput })
        });

        const data = await res.json();
        setAnswer(data.answer || "No response from AI.");
      } catch {
        setAnswer("Unable to connect to the AI service.");
      }
    }
  };

  return (
    <div className="container">
      <div className="chatbox">
        <h2 className="title">🤖 Sales & Service Chatbot</h2>

        {/* Categories */}
        <div className="categories">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`category-btn ${
                selectedCategory?.id === cat.id ? "active" : ""
              }`}
              onClick={() => loadCategory(cat)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search */}
        {selectedCategory && (
          <>
            <div className="search-bar">
              <input
                type="text"
                placeholder={`Ask a ${selectedCategory.name} question...`}
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && searchAnswer()}
              />
              <button onClick={searchAnswer}>Ask</button>
            </div>

            {/* Answer */}
            <div className="answer-box">
              {answer || "Your answer will appear here..."}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
