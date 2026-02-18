import { useState } from 'react'
import './App.css'
import Card from './card.jsx'
import background from './assets/React-icon.svg.png'

function App() {
  const flashcards = [
  { title: "HTML", content: "HyperText Markup Language - The skeleton of the web.", color: "#00b894", image: "src/assets/HTML5_logo_and_wordmark.svg.png" },
  { title: "CSS", content: "Cascading Style Sheets - The skin and makeup of the web.", color: "#00b894", image: "src/assets/CSS-Logo-2011.png"},
  { title: "React", content: "A JavaScript library for building user interfaces.", color: "#00b894", image: "src/assets/React-icon.svg.png" },
  { title: "State", content: "An object that stores data for a component.", color: "#00b894" },
  { title: "The DOM", content: "Document Object Model - The tree-like structure of the page that JavaScript uses to change HTML.", color: "#ffeaa7", image: "src/assets/png-clipart-document-object-model-javascript-web-browser-byte-order-mark-dom-angle-white.png" },
  { title: "useEffect", content: "A React Hook that handles 'side effects' like fetching data, timers, or manually changing the DOM.", color: "#ffeaa7"  },
  { title: "Semantic HTML", content: "Using tags that have meaning (like <article> or <footer>) instead of just <div>, improving SEO and Accessibility.", color: "#ffeaa7"  },
  { title: "The Box Model", content: "The rule that every element is a rectangular box made of Content, Padding, Border, and Margin.", color: "#ff7675", image: "src/assets/1_2jZwpWH9XO_QllhEpyGqMA.png" },
  { title: "Prop Drilling", content: "Passing data through many layers of components just to get it to a deeply nested child.", color: "#ff7675" },
  { title: "Media Queries", content: "A CSS technique used to apply different styles based on the screen size (key for Responsive Design).", color: "#ff7675" }
];
  const [count, setCount] = useState(0)
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextCard = () => {
    let randomIdx = Math.floor(Math.random() * flashcards.length);

    while (randomIdx === currentIndex) {
      randomIdx = Math.floor(Math.random() * flashcards.length);
    }

    setCurrentIndex(randomIdx);
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };
  
  return (
    <>
      <div className = 'background-image'>
        <img src={background} alt="background" />
      </div>
    
      <div className = 'wrapper'>
        <div className = 'title'>
          <h1>Welcome to my Web Design FlashCard site</h1>
        </div>
        <div className = 'description'>
          <h3>Test your knowledge on Web Deisgn!</h3>
        </div>
        <div className = 'total-card-count'>
          <p>Card {currentIndex + 1 } of {flashcards.length}</p>
        </div>

        <div className = 'card-grid'>
          <Card 
            title={flashcards[currentIndex].title} 
            content={flashcards[currentIndex].content}
            color={flashcards[currentIndex].color}
            image={flashcards[currentIndex].image} 
          />
        </div>
        <div className="button-container">
           <button onClick={prevCard}>← Back</button>
           <button onClick={nextCard}>Next →</button>
        </div>
      </div>
    </>
  )
}

export default App
