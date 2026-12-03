import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      Counter: {count}
      <button onClick={() => setCount(count + 1)}>Add</button>
    </div>
  );
};

export default Counter;
