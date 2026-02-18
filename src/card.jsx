import React, {useState, useEffect} from 'react';

import './App.css';

const Card = ({ title, content, color, image }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    useEffect(() => {
        setIsFlipped(false);
    }, [title]);

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

  return (
    <div className={`card ${isFlipped ? 'flipped' : ''}`} onClick={handleFlip}>
      <div className="card-inner">

        <div className="card-front" style={{ backgroundColor: color }}>
            {image && <img src={image} className="card-img" alt={title} />}
            <h2>{title}</h2>
        </div>

        <div className="card-back" style={{ backgroundColor: color }}>
          <h2>{content}</h2>
        </div>
      </div>
    </div>
  );
};

export default Card;