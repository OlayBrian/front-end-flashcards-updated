import React, { useState, useEffect } from "react";

const InputBar = ({ currentGuess, stateChange, onSubmit, inputClass }) => {
  return (
    <div className="input-container">
      <input
        type="text"
        value={currentGuess}
        onChange={stateChange}
        className={inputClass}
        placeholder="Enter your guess... "
      />
      <button className="submit-button" onClick={onSubmit}>
        Submit
      </button>
    </div>
  );
};

export default InputBar;
