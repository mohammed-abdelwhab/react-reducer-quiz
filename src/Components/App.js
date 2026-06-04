import Main from "./Main";
import Header from "./Header";
import Loader from "./Loader";
import Error from "./Error";
import Result from "./Result";
import StartingScreen from "./StartingScreen";
import Questions from "./Questions";
import { useReducer, useEffect } from "react";
const initialState = {
  questions: [],
  status: "", // possibilities: loading, error, ready, active, finished
  currentQuestion: 1,
  score: 0,
  answerIndex: null,
  min: 7,
  sec: 30,
  highScore: 0,
  secRemaining: null,
};
// State Management Logic:
function reducer(state, action) {
  switch (action.type) {
    case "status":
      return { ...state, status: action.payload };
    case "questions":
      return { ...state, questions: action.payload };
    case "newAnswer":
      //* the most part I struggled with:
      const currentQuestionObject = state.questions.at(
        state.currentQuestion - 1,
      ); // i made -1 bec. is started from index 1 not 0
      const isCorrect = action.payload === currentQuestionObject.correctOption;
      return {
        ...state,
        answerIndex: action.payload,
        score: isCorrect
          ? state.score + currentQuestionObject.points
          : state.score,
        highScore:
          state.score > state.highScore ? state.score : state.highScore,
      };
    case "nextQuestion":
      const fininshed = state.currentQuestion === state.questions.length;
      return {
        ...state,
        currentQuestion: state.currentQuestion + 1,
        answerIndex: null, //* Fixing a bug: when the next question shows, the style class "answer" remains on the same answerIndex of the previous question
        status: fininshed ? "finished" : state.status,
      };

    case "counter":
      //* A bug: Take care of short circuting specially with && and 0 values
      // 1- check if the entire time is over
      if (state.min === 0 && state.sec === 0)
        return { ...state, status: "finished" };
      // 2- check if the seconds hit 0 --> requires min decrement && resetting the seconds
      if (state.sec === 0) return { ...state, min: state.min - 1, sec: 59 };
      // 3- otherwise: just decrement the seconds
      return { ...state, sec: state.sec - 1 };

    case "reset":
      return {
        ...initialState,
        status: "ready",
        questions: state.questions,
        highScore: state.highScore,
      };
    default:
      throw new Error("Unknown Action");
  }
}
function App() {
  // State:
  const [
    {
      questions,
      status,
      currentQuestion,
      answerIndex,
      score,
      sec,
      min,
      highScore,
    },
    dispatch,
  ] = useReducer(reducer, initialState);
  const numQuestions = questions.length;
  const totalMaxPoints = questions.reduce((acc, question) => {
    return acc + question.points;
  }, 0);

  // Effect:
  useEffect(() => {
    async function LoadQuestions() {
      dispatch({ type: "status", payload: "loading" });

      try {
        const response = await fetch("/questions.json");
        if (response.ok) {
          const data = await response.json();
          dispatch({ type: "status", payload: "ready" });
          dispatch({ type: "questions", payload: data.questions });
        }
      } catch (error) {
        dispatch({ type: "status", payload: "error" });
      }
    }
    LoadQuestions();
  }, []);
  // JSX:
  return (
    <div className="app">
      <Header />
      <Main>
        {status === "loading" && <Loader />}
        {status === "error" && <Error />}
        {status === "ready" && (
          <StartingScreen numQuestions={numQuestions} dispatch={dispatch} />
        )}
        {status === "active" && (
          <Questions
            questions={questions}
            currentQuestion={currentQuestion}
            answerIndex={answerIndex}
            dispatch={dispatch}
            sec={sec}
            min={min}
            score={score}
            numQuestions={numQuestions}
            totalMaxPoints={totalMaxPoints}
          />
        )}
        {status === "finished" && (
          <Result
            score={score}
            totalMaxPoints={totalMaxPoints}
            highScore={highScore}
            dispatch={dispatch}
          />
        )}
      </Main>
    </div>
  );
}

export default App;
