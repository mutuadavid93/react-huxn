import { useState } from "react";

const ArrayState = () => {
  // Array state
  const [friends, setFriends] = useState(["Tom", "Kim"]);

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

  // HINT: Updating Array State. To update items in the list
  const updateOneFriend = () => {
    setFriends(
      friends.map((friend) =>
        friend === "New Friend" ? "Updated Friend" : friend
      )
    );
  };

  return (
    <div>
      <button onClick={addOneFriend}>Add new friend</button>
      <button onClick={removeOneFriend}>Remove one friend</button>
      <button onClick={updateOneFriend}>Update one friend</button>

      <ul>
        {friends.map((friend, index) => (
          <li key={index}>{friend}</li>
        ))}
      </ul>
    </div>
  );
};

export default ArrayState;
