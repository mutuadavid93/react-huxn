import Greet from "./components/Greet";
import Add from "./components/Add";
import Password from "./components/Password";

import UserList from "./components/UserList";
import Person from "./components/Person";
import Product from "./components/Product";

const App = () => {
  return (
    <div>
      {/* Pass props to child component(s) on parent component */}
      <User
        name="Kaithangio"
        age={22}
        isMarried={false}
        hobbies={[
          "Going Home After School",
          "Treating people as furniture",
          "Avoiding The Herd"
        ]}
      />

      <Person name="Kaithangio" age={32} />
      <Product name="Basmati Rice" price={250} />

      <Password isValid={true} />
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
