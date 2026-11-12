import { useState } from "react";

import ProfileCard from "./components/ProfileCard";
import StyledCard from "./components/StyledCard";
import IconComponent from "./components/IconComponent";

const App = () => {
  // Lokal state
  const [count, setCount] = useState(10);

  // Array state
  const [friends, setFriends] = useState(["Tom", "Kim"]);

  // Event handler function for decrementing the count
  const handleDecrement = () => setCount(count - 1);

  // HINT: Updating Array State. To add items into the list
  const addOneFriend = () => setFriends([...friends, "New Friend"]);

  // HINT: Updating Array State. To remove items from the list
  const removeOneFriend = () =>
    setFriends(() => {
      let newFriends = [...friends];

      if (newFriends.length > 0) {
        newFriends = newFriends.filter((friend, _) => friend !== "New Friend");
      }

      return newFriends;
    });

  // Event handler function for updating a friend
  const updateOneFriend = () => {
    setFriends(
      friends.map((friend) =>
        friend === "New Friend" ? "Updated Friend" : friend
      )
    );
  };

  return (
    <>
      <p>Count: {count}</p>

      {/* NOTE: Pass state as props to the child component e.g., Button */}
      <Button count={count} setCount={setCount} />

      {/* Normal HTML Element to Brainstorm */}
      <button onClick={handleDecrement}>Decrement Count</button>

      {/* Loop Through Friends Array */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginTop: "10px"
        }}
      >
        {friends.map((friend, index) => (
          <User
            key={index + "_" + friend}
            name={friend}
            isMarried={false}
            hobbies="Reading"
          />
        ))}

        <button onClick={addOneFriend}>Add new friend</button>
        <button onClick={removeOneFriend}>Remove one friend</button>
        <button onClick={updateOneFriend}>Update one friend</button>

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
        {name} {age} is married {isMarried}
      </h3>
      {/* <h3>Hobbies: {hobbies}</h3> */}
    </>
  );
};

const Button = ({ count, setCount }) => {
  const handleIncrement = () => setCount(count + 1);

  return <button onClick={handleIncrement}>Increment Count</button>;
};

// Export to be used in other places in the project
export default App;
