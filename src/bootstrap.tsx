import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ROOT_ELEMENT_ID } from "./constants";

// The shared remote renders no screen of its own; it is served only for its remote entry.
const container = document.getElementById(ROOT_ELEMENT_ID);

if (container) createRoot(container).render(<StrictMode />);
