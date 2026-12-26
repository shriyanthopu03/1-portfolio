import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Home from "./app/page";
import { SmoothScroll } from "./components/smooth-scroll";
import "./app/globals.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Missing root element.");
}

createRoot(rootElement).render(
  <StrictMode>
    <SmoothScroll>
      <Home />
    </SmoothScroll>
  </StrictMode>,
);
