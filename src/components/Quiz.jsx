import React, { useState } from "react";
import "./Quiz.css";
import { data } from "../assets/data";


const Quiz = () => {
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(data[index]);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  
  const checkAns = (optionNumber) => {
    if (!lock) {
      setSelectedOption(optionNumber);
      setLock(true);
      if (optionNumber === question.ans) {
        setScore(score + 1);
      }
    }
  };

  
  const nextQuestion = () => {
    if (index === data.length - 1) {
      setResult(true);
      return;
    }
    setIndex(index + 1);
    setQuestion(data[index + 1]);
    setLock(false);
    setSelectedOption(null);
  };

 
  const resetQuiz = () => {
    setIndex(0);
    setQuestion(data[0]);
    setScore(0);
    setLock(false);
    setResult(false);
    setSelectedOption(null);
  };

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />
      {result ? (
        <>
          <h2>You scored {score} out of {data.length}!</h2>
          <button onClick={resetQuiz}>Restart</button>
        </>
      ) : (
        <>
          <h2>{index + 1}. {question.question}</h2>
          <ul>
            <li
              className={selectedOption === 1 ? (question.ans === 1 ? "correct" : "wrong") : ""}
              onClick={() => checkAns(1)}
            >
              {question.option1}
            </li>
            <li
              className={selectedOption === 2 ? (question.ans === 2 ? "correct" : "wrong") : ""}
              onClick={() => checkAns(2)}
            >
              {question.option2}
            </li>
            <li
              className={selectedOption === 3 ? (question.ans === 3 ? "correct" : "wrong") : ""}
              onClick={() => checkAns(3)}
            >
              {question.option3}
            </li>
            <li
              className={selectedOption === 4 ? (question.ans === 4 ? "correct" : "wrong") : ""}
              onClick={() => checkAns(4)}
            >
              {question.option4}
            </li>
          </ul>
          <button onClick={nextQuestion} disabled={!lock}>Next</button>
          <div className="index">{index + 1} of {data.length} questions</div>
        </>
      )}
    </div>
  );
};

export default Quiz;
