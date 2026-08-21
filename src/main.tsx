import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import DemoRoutes from "./DemoRoutes.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      {window.location.pathname.startsWith("/demos/") ? <DemoRoutes /> : <App />}
    </BrowserRouter>
  </StrictMode>
);
