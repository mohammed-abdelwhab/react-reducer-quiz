import { useEffect } from "react";

function Counter({ sec, dispatch, min }) {
  useEffect(() => {
    const id = setInterval(() => {
      dispatch({ type: "counter" });
    }, 1000);
    // cleanUp:
    return () => clearInterval(id);
  }, [dispatch]);
  return (
    <div className="timer">
      <span>
        {min}:{sec}
      </span>
    </div>
  );
}

export default Counter;
