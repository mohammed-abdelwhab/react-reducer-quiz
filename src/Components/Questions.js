import Counter from "./Counter";
import Progress from "./Progress";
import Question from "./Question";

export default function Questions({
  questions,
  currentQuestion,
  answerIndex,
  dispatch,
  sec,
  min,
  numQuestions,
  score,
  totalMaxPoints,
}) {
  return (
    <div>
      <Progress
        currentQuestion={currentQuestion}
        numQuestions={numQuestions}
        score={score}
        totalMaxPoints={totalMaxPoints}
        answerIndex={answerIndex}
      />
      {questions.map(
        (question, i) =>
          currentQuestion === i + 1 && (
            <Question
              key={question.question}
              questionObj={question}
              answerIndex={answerIndex}
              dispatch={dispatch}
            />
          ),
      )}
      <Counter sec={sec} min={min} dispatch={dispatch} />
    </div>
  );
}
