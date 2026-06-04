function Result({ score, dispatch, totalMaxPoints, highScore, trials }) {
  const percentage = (score / totalMaxPoints) * 100;

  return (
    <div className="result">
      <p>
        Final Score: <strong>{score}</strong> / {totalMaxPoints} (
        <strong>{Math.round(percentage)}%</strong>)
      </p>
      <p></p>
      <p>HighScore: {highScore}</p>
      <p>Remainig trials: {trials}</p>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "reset" })}
      >
        Re-take Exam
      </button>
    </div>
  );
}

export default Result;
