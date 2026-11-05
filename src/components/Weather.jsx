const Weather = ({ temperature }) => {
  const temp = parseInt(temperature);

  // Nested ternary operator.
  return (
    <h1>
      {temp < 15
        ? "It's cold outside!"
        : temp >= 15 && temp <= 25
          ? "It's nice outside!"
          : temp > 25
            ? "It's hot outside!"
            : "Default case"}
    </h1>
  );
};

export default Weather;
