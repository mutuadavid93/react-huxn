const UserStatus = ({ loggedIn, isAdmin }) => {
  let status = "";

  if (loggedIn && isAdmin) {
    status = "Welcome Admin!";
  } else if (loggedIn && !isAdmin) {
    status = "Welcome User!";
  } else {
    status = "Please log in.";
  }

  return <h1>{status}</h1>;
};

export default UserStatus;
