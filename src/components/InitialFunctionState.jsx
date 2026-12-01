import { useState } from "react";

const InitialFunctionState = () => {
  // TIP: If a function is specified as the initial state, it will only be
  // executed once when the component mounts.
  const [score, setScore] = useState(() => {
    const initialScore = 10;

    return initialScore;
  });

  const incrementScore = () => setScore((prevScore) => prevScore + 1);

  return (
    <div>
      <p>Score: {score}</p>
      <button onClick={incrementScore}>Increment Score</button>
    </div>
  );
};

export default InitialFunctionState;
