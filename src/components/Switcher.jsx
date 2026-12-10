import { useState } from "react";

const Switcher = () => {
  const [sw, setSw] = useState(false);

  return (
    <div>
      {sw ? <p>Dark</p> : <p>Light</p>}

      {/* 
        The input field below is a visual demonstration of how React 
        destroys and recreates elements when their keys change.

        Since the key changes from "light" to "dark" (and vice versa),
        React treats the input as a new element rather than reusing 
        the previous one.

        Consequently, the input's value clears, demonstrating that 
        the previous input instance has been replaced.
      */}
      <input type="text" key={sw ? "dark" : "light"} />

      <button onClick={() => setSw((prevSw) => !prevSw)}>Toggle</button>
    </div>
  );
};

export default Switcher;
