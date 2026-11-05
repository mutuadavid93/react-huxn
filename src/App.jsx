import InlineStyleCSS from "./components/InlineStyleCSS";

const App = () => {
  return (
    <section>
      <InlineStyleCSS />
    </section>
  );
};

// Multiple components can exist in a single JSX file
const User = ({ name, age, isMarried, hobbies }) => {
  return (
    <>
      <h1>
        {name} {age} is married {isMarried}
      </h1>
      <h3>Hobbies: {hobbies}</h3>
    </>
  );
};

// Export to be used in other places in the project
export default App;
