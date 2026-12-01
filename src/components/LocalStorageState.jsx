import { useEffect, useState } from "react";

const LocalStorageState = () => {
  const [theme, setTheme] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme ? JSON.parse(storedTheme) : "light";
  });

  const handleThemeChange = (e) => {
    setTheme(e.target.value);
  };

  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(theme));
  }, [theme]);

  return (
    <div>
      <h1>You are using the {theme} theme.</h1>

      <label htmlFor="theme">Theme:</label>
      <input
        id="theme"
        type="text"
        placeholder="Enter theme name"
        value={theme}
        onChange={handleThemeChange}
      />

      <button onClick={() => setTheme("light")}>Clear Theme</button>
    </div>
  );
};

export default LocalStorageState;
