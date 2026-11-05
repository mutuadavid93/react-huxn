const Greeting = ({ timeOfDay }) => {
  return (
    <h1>
      {timeOfDay == "morning"
        ? "Good morning!"
        : timeOfDay == "afternoon"
          ? "Good afternoon!"
          : "Como estas?"}
    </h1>
  );
};

export default Greeting;
