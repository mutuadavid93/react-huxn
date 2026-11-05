/* const Password = ({ isValid }) => {
  // Ternary to condition render components.

  // return isValid ? <ValidPassword /> : <InvalidPassword />;

  // Normal Condition Check Pattern
  if (isValid) {
    return <ValidPassword />;
  }

  // TIP: By default, always return the negative case.
  return <InvalidPassword />;
};

*/

const Password = ({ isValid }) =>
  isValid ? <ValidPassword /> : <InvalidPassword />;

const ValidPassword = () => <h1>Valid Password</h1>;
const InvalidPassword = () => <h1>Invalid Password</h1>;

export default Password;
