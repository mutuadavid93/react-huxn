const UserList = () => {
  // The Array/List
  const users = [
    {
      username: "HuXn",
      "email-address": "huxn.waheed@rocket.com",
      location: "UAE"
    },
    {
      username: "Houthi",
      "email-address": "salim.nasra@rocket.com",
      location: "Sanaa"
    },
    {
      username: "Abdul",
      "email-address": "abduli.khalid@rocket.com",
      location: "Yemen"
    }
  ];

  // TIP: map list syntax :: users.map((arg) => ())

  return (
    <div>
      {users.map(({ username, "email-address": email, location }) => (
        <ul key={email ?? Math.random()}>
          <li>{username}</li>
          <li>{email}</li>
          <li>{location}</li>
        </ul>
      ))}
    </div>
  );
};

export default UserList;
