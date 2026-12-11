import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/fraunces/latin-600.css";
import "@fontsource/fraunces/latin-900.css";
import "@fontsource/caveat/latin-600.css";
import "@fontsource/courier-prime/latin-400.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-600.css";
// the rupee sign lives in the "latin-ext" files
import "@fontsource/fraunces/latin-ext-900.css";
import "@fontsource/dm-sans/latin-ext-400.css";
import "@fontsource/dm-sans/latin-ext-600.css";
import "./styles.css";
import { applyRandomTheme } from "./theme";
import App from "./App";

applyRandomTheme();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
