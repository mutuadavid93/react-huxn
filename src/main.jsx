import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Import the exported 'default' component
import App from "./App.jsx";

const $root = document.querySelector("#root");

createRoot($root).render(
  // Removing StrictMode will disable additional checks and warnings in development mode.

  // Comment out StrictMode to disable these checks. Like invoking useEffect multiple times in development.

  // <StrictMode>
  <App />
  // </StrictMode>
);
