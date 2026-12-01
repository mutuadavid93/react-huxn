import { useState } from "react";

const SimpleState = () => {
  // Lokal state for the count value
  const [count, setCount] = useState(0);

  // HINT: Event handler function for decrementing the count
  const handleDecrement = () => setCount(count - 1);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
    </div>
  );
};

export default SimpleState;
