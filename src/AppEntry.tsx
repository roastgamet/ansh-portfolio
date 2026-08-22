import { useEffect, useState } from "react";
import App from "./App";
import DemoRoutes from "./DemoRoutes";
import LoadingScreen from "./components/LoadingScreen";

const isPortfolioHomepage = window.location.pathname === "/";

function hasSeenIntro() {
  try {
    return sessionStorage.getItem("portfolio-intro-seen") === "true";
  } catch {
    return false;
  }
}

export default function AppEntry() {
  const [showIntro, setShowIntro] = useState(isPortfolioHomepage && !hasSeenIntro());

  useEffect(() => {
    if (showIntro) {
      try {
        sessionStorage.setItem("portfolio-intro-seen", "true");
      } catch {
        // The intro can still complete when storage is unavailable.
      }
    }
  }, [showIntro]);

  return (
    <>
      {isPortfolioHomepage && <a className="skip-link" href="#main-content">Skip to content</a>}
      {isPortfolioHomepage ? <App /> : <DemoRoutes />}
      {showIntro && <LoadingScreen onComplete={() => setShowIntro(false)} />}
    </>
  );
}