import { useState, useEffect } from "react";

const DemoUseEffectHook = () => {
  const [tally, setTally] = useState(0);
  const [name, setName] = useState("Dubouis");

  // Phase 1: Without passing a second argument to useEffect. It will run after
  // every render.
  useEffect(() => {
    console.log("calling useEffect after every render!");
  });

  // Phase 2: Passing an empty array as the second argument to useEffect. It will
  // run only once after the initial render.
  useEffect(() => {
    console.log("calling useEffect once during initial render!");
  }, []);

  // Phase 3: Passing a dependency array with specific values. It will run after
  // the initial render and whenever the specified dependencies change.
  useEffect(() => {
    console.log(
      `calling useEffect when dependency array item 'tally' state changes!`
    );
  }, [tally]);

  // NOTE: When another state that isn't in the dependency array changes, the
  // useEffect won't run.

  return (
    <div
      style={{
        padding: "10px",
        borderRadius: "8px",
        border: "2px solid rebeccapurple"
      }}
    >
      <p>Tally: {tally}</p>
      <button onClick={() => setTally(tally + 1)}>Tally</button>

      <p>Name: {name}</p>
      <button onClick={() => setName(name === "Dubouis" ? "React" : "Dubouis")}>
        Change Name
      </button>
    </div>
  );
};

export default DemoUseEffectHook;
