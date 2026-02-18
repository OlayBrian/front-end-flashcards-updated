import { useState } from "react";
import Card from "./components/Card.jsx";
import background from "./assets/React-icon.svg.png";
import flashcards from "./components/FlashcardsData.jsx";
import InputBar from "./components/InputBar.jsx";

function App() {
  const [masteredCards, setMasteredCards] = useState([]);

  const [currentStreak, setCurrentStreak] = useState(0);
  const [highestStreak, setHighestStreak] = useState(0);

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
    const cleanGuess = guess.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    const cleanTitle = cards[currentIndex].title
      .replace(/[^a-zA-Z0-9]/g, "")
      .toLowerCase();
    const cleanContent = cards[currentIndex].content
      .replace(/[^a-zA-Z0-9]/g, "")
      .toLowerCase();

    if (cleanGuess === "") {
      setFeedback("Incorrect");
      return;
    }

    if (
      cleanGuess === cleanTitle ||
      cleanGuess === cleanContent ||
      cleanTitle.includes(cleanGuess) ||
      cleanContent.includes(cleanGuess)
    ) {
      setFeedback("Correct");

      // Update Streaks
      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);

      // Update highest streak if current one is higher
      if (newStreak > highestStreak) {
        setHighestStreak(newStreak);
      }
    } else {
      setFeedback("Incorrect");
      // Reset current streak on a miss
      setCurrentStreak(0);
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

  const markAsMastered = () => {
    const currentCard = cards[currentIndex];

    //  Add the current card object to the mastered list
    setMasteredCards([...masteredCards, currentCard]);

    //  Remove the current card from the active deck
    const newCards = cards.filter((_, index) => index !== currentIndex);
    setCards(newCards);

    //  Reset UI state for the next card
    setGuess("");
    setFeedback("");

    //  Adjust the index so you don't go out of bounds
    if (currentIndex >= newCards.length - 1) {
      setCurrentIndex(0);
    }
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
          <div className="streak-container">
            <p>
              Current Streak: {currentStreak} 🔥, Highest Streak:{" "}
              {highestStreak} 🏆
            </p>
          </div>
        </div>

        <div className="card-grid">
          {cards.length > 0 ? (
            <Card
              title={cards[currentIndex].title}
              content={cards[currentIndex].content}
              color={cards[currentIndex].color}
              image={cards[currentIndex].image}
            />
          ) : (
            <div className="win-message">
              <h2>🎉 You've mastered all the cards!</h2>
              <button onClick={() => setCards(flashcards)}>Restart Deck</button>
            </div>
          )}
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
          <button
            onClick={markAsMastered}
            style={{ backgroundColor: "#28a745", color: "white" }}
            disabled={cards.length === 0}
          >
            Check as Mastered ✅
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
