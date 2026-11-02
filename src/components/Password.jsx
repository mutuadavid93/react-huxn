const Password = ({ isValid }) => {
  // Ternary to condition render components.
  return isValid ? <ValidPassword /> : <InvalidPassword />;
};

const ValidPassword = () => <div>Valid Password</div>;
const InvalidPassword = () => <div>Invalid Password</div>;

export default Password;
