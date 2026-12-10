import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/fredoka";
import "@fontsource-variable/nunito";
import "@fontsource-variable/caveat";
import "@fontsource-variable/vazirmatn";
import "./styles.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// The production build ships service-worker.js at the base path. It caches the
// page, images and fonts so the lesson also works with no network.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    const url = new URL("service-worker.js", document.baseURI).href;
    navigator.serviceWorker.register(url).catch((error: unknown) => {
      console.warn("Service worker registration failed", error);
    });
  });
}
