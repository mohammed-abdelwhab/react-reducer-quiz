function Progress({
  score,
  numQuestions,
  currentQuestion,
  totalMaxPoints,
  answerIndex,
}) {
  return (
    <div className="progress">
      {/** 1) I want the progress bar to start empty --> in the value ={}
       *   2) I want when the user select a choice i don't wait to click next to update the progress bar
       * Note: for the Number() --> it converts false value to 0 and true to  1
       */}
      <progress
        value={currentQuestion - 1 + Number(answerIndex !== null)}
        max={numQuestions}
      />
      <p>
        Question <strong>{currentQuestion}</strong> / {numQuestions}
      </p>
      <p>
        <strong>{score}</strong> / {totalMaxPoints} Points
      </p>
    </div>
  );
}

export default Progress;
