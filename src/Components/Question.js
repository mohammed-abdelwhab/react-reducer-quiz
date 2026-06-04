export default function Question({ questionObj, answerIndex, dispatch }) {
  const { correctOption, options, question } = questionObj;
  //* fixing bug: I can't rely on answerIndex state only as when it's updated?
  //* for some question, the correct answer is of index 0 , which is a falsy value by defalut so i can't expect conditional redering for 0 && () and expect 0 is true
  //* so it's better to derive a boolean state from the answerIndex with the same logic:
  //* The user has answered--> then the answerIndex isn't null and is a number even if it's 0 this is a true value
  const hasAnswered = answerIndex !== null;

  return (
    <>
      <h4>{question}</h4>

      <div className="options">
        {options.map((option, i) => {
          return (
            <button
              className={`btn btn-option ${hasAnswered ? (i === correctOption ? "correct" : "wrong") : ""} ${answerIndex === i ? "answer" : ""}`}
              key={`option${i + 1}`}
              onClick={() => dispatch({ type: "newAnswer", payload: i })}
              disabled={hasAnswered}
            >
              {option}
            </button>
          );
        })}
      </div>
      {hasAnswered && (
        <button
          className="btn btn-ui"
          onClick={() => dispatch({ type: "nextQuestion" })}
        >
          Next
        </button>
      )}
    </>
  );
}
