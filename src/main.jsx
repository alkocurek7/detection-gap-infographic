import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Infographic from "./components/Infographic.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Infographic />
  </StrictMode>
);
