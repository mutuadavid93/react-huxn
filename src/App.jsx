import ProfileCard from "./components/ProfileCard";
import StyledCard from "./components/StyledCard";
import IconComponent from "./components/IconComponent";

const App = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <StyledCard />
      <ProfileCard />
      <IconComponent />
    </div>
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
