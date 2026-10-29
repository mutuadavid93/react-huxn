const JSXExpressions = () => {
  // React component's variables
  const myName = "Street Money";

  // An expression
  const age = new Date().getFullYear() - 1990;

  // HTML Class Names
  const specialClass = "simple-class";

  // JavaScript functions
  const multiply = (a, b) => a * b;

  // JavaScript array
  const myArray = ["Waheed", "Wasim", "Mahamoud", "Guzma"];

  return (
    <>
      <h1>
        My name is {myName}. And I am {age} years old!
      </h1>

      <p className={specialClass}>
        Inspect to see the underlying 'simple-class' name from devtools.
      </p>

      <p>2 * 2 = {multiply(2, 2)}</p>

      <p>{myArray}</p>
    </>
  );
};

export default JSXExpressions;
