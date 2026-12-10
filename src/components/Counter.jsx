import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column"
      }}
    >
      <h2>Counter</h2>
      <p>Counter: {count}</p>
      <button style={{ width: "100px" }} onClick={() => setCount(count + 1)}>
        Add
      </button>
    </div>
  );
};

export default Counter;
