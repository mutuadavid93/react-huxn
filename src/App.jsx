import ProfileCard from "./components/ProfileCard";
import CopyInput from "./components/CopyInput";
import Profile from "./components/Profile";
import TodoList from "./components/TodoList";
import StyledCard from "./components/StyledCard";
import LocalStorageState from "./components/LocalStorageState";
import IconComponent from "./components/IconComponent";
import ArrayState from "./components/ArrayState";
import SimpleState from "./components/SimpleState";
import ObjectState from "./components/ObjectState";
import InitialFunctionState from "./components/InitialFunctionState";
import Counter from "./components/Counter";
import ShoppingList from "./components/ShoppingList";
import Switcher from "./components/Switcher";
import DemoUseEffectHook from "./components/DemoUseEffectHook";

const App = () => {
  return (
    <>
      <DemoUseEffectHook />

      <Switcher />
      <CopyInput />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          border: "2px solid maroon",
          padding: "10px",
          borderRadius: "8px"
        }}
      >
        <ShoppingList />
        <Profile />
        <Counter />
        <TodoList />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginTop: "10px"
        }}
      >
        <LocalStorageState />
        <InitialFunctionState />
        <ObjectState />
        <SimpleState />
        <ArrayState />

        <User name="Dubouis" age={30} isMarried={0} hobbies="Reading" />

        <StyledCard />
        <ProfileCard />
        <IconComponent />
      </div>
    </>
  );
};

// Multiple components can exist in a single JSX file
const User = ({ name, age, isMarried, hobbies }) => {
  // Defaults
  age = age || 18;
  isMarried = isMarried || false;
  hobbies = hobbies || "Aluta";

  return (
    <>
      <h3>
        {name} {age} is {isMarried ? "married" : "not married"}
      </h3>
    </>
  );
};

const Button = ({ count, setCount }) => {
  const handleIncrement = () => setCount(count + 1);

  return <button onClick={handleIncrement}>Increment Count</button>;
};

// Export to be used in other places in the project
export default App;
