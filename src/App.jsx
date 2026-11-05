import Weather from "./components/Weather";
import UserStatus from "./components/UserStatus";
import Greeting from "./components/Greeting";

const App = () => {
  return (
    <div>
      {/* Pass props to child component(s) on parent component */}
      {/* <User
        name="Kaithangio"
        age={22}
        isMarried={false}
        hobbies={[
          "Going Home After School",
          "Treating people as furniture",
          "Avoiding The Herd"
        ]}
      /> */}

      {/* <Weather temperature={10} /> */}

      {/* <UserStatus loggedIn={false} /> */}

      <Greeting timeOfDay="morning" />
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
