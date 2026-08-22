import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import DemoRoutes from "./DemoRoutes.tsx";
import LoadingScreen from "./components/LoadingScreen";

const isPortfolioHomepage = window.location.pathname === "/";
const hasSeenIntro = sessionStorage.getItem("portfolio-intro-seen") === "true";

function Root() {
  const [showIntro, setShowIntro] = useState(isPortfolioHomepage && !hasSeenIntro);

  useEffect(() => {
    if (showIntro) {
      sessionStorage.setItem("portfolio-intro-seen", "true");
    }
  }, [showIntro]);

  return (
    <>
      {isPortfolioHomepage ? <App /> : <DemoRoutes />}
      {showIntro && <LoadingScreen onComplete={() => setShowIntro(false)} />}
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Root />
    </BrowserRouter>
  </StrictMode>
);
