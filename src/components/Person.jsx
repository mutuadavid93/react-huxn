const Person = ({ name, age }) => {
  name = name ?? "Dave";
  age = age ?? 22;

  return (
    <div>
      <h2>Name: {name}</h2>
      <p>Age: {age}</p>
    </div>
  );
};

export default Person;
