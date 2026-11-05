const InlineStyleCSS = () => {
  // CSS Rules as JavaScript object
  const styles = {
    color: "crimson",
    backgroundColor: "yellow",
    padding: "2rem",
    borderRadius: "8px"
  };

  return (
    <section>
      <h1 style={styles}>Inline Style</h1>
    </section>
  );
};

export default InlineStyleCSS;
