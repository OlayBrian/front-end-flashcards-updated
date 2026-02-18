import { useState } from "react";
import Card from "./components/Card.jsx";
import background from "./assets/React-icon.svg.png";
import flashcards from "./components/FlashcardsData.jsx";
import InputBar from "./components/InputBar.jsx";

function App() {
  const [cards, setCards] = useState(flashcards);

  const [currentIndex, setCurrentIndex] = useState(0);

  const [count, setCount] = useState(0);

  const [feedback, setFeedback] = useState("");
  const [guess, setGuess] = useState("");

  const nextCard = () => {
    setGuess("");
    setFeedback("");

    if (currentIndex === cards.length - 1) {
      setCurrentIndex(0);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevCard = () => {
    setGuess("");
    setFeedback("");
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleChange = (e) => {
    setGuess(e.target.value);
  };

  const handleSubmit = () => {
    //  Clean the user's guess
    const cleanGuess = guess.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

    //  Clean the Title (e.g., "HTML")
    const cleanTitle = cards[currentIndex].title
      .replace(/[^a-zA-Z0-9]/g, "")
      .toLowerCase();

    //  Clean the Content (e.g., "HyperText Markup Language")
    const cleanContent = cards[currentIndex].content
      .replace(/[^a-zA-Z0-9]/g, "")
      .toLowerCase();

    if (cleanGuess === "") {
      setFeedback("Incorrect");
      return;
    }

    //  Check if the guess matches the Title OR the Content
    if (
      cleanGuess === cleanTitle ||
      cleanGuess === cleanContent ||
      cleanTitle.includes(cleanGuess) ||
      cleanContent.includes(cleanGuess)
    ) {
      setFeedback("Correct");
    } else {
      setFeedback("Incorrect");
    }
  };

  const shuffleCards = () => {
    const shuffled = [...cards];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    setCards(shuffled);

    setCurrentIndex(0);
    setGuess("");
    setFeedback("");
  };
  return (
    <>
      <div className="background-image">
        <img src={background} alt="background" />
      </div>

      <div className="wrapper">
        <div className="title">
          <h1>Welcome to my Web Design FlashCard site</h1>
        </div>
        <div className="description">
          <h3>Test your knowledge on Web Deisgn!</h3>
        </div>
        <div className="total-card-count">
          <p>
            Card {currentIndex + 1} of {cards.length}
          </p>
        </div>

        <div className="card-grid">
          <Card
            title={cards[currentIndex].title}
            content={cards[currentIndex].content}
            color={cards[currentIndex].color}
            image={cards[currentIndex].image}
          />
        </div>
        <div className="input-bar">
          <InputBar
            currentGuess={guess}
            stateChange={handleChange}
            onSubmit={handleSubmit}
            inputClass={
              feedback === "Correct"
                ? "input-bar-correct"
                : feedback
                  ? "input-bar-incorrect"
                  : ""
            }
          />
        </div>
        <div className="button-container">
          <button onClick={prevCard} disabled={currentIndex === 0}>
            ← Back
          </button>
          <button
            onClick={nextCard}
            disabled={currentIndex === cards.length - 1}
          >
            Next →
          </button>
          <button onClick={shuffleCards}>Shuffle</button>
        </div>
      </div>
    </>
  );
}

export default App;
