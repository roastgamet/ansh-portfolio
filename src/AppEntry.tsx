import { useEffect, useState } from "react";
import App from "./App";
import DemoRoutes from "./DemoRoutes";
import LoadingScreen from "./components/LoadingScreen";
import { LocalizationProvider, useLocalization } from "./i18n";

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
    <LocalizationProvider>
      <LocalizedApp homepage={isPortfolioHomepage} showIntro={showIntro} onIntroComplete={() => setShowIntro(false)} />
    </LocalizationProvider>
  );
}

function LocalizedApp({ homepage, showIntro, onIntroComplete }: { homepage: boolean; showIntro: boolean; onIntroComplete: () => void }) {
  const { t } = useLocalization();
  return (
    <>
      {homepage && <a className="skip-link" href="#main-content">{t("skip")}</a>}
      {homepage ? <App /> : <DemoRoutes />}
      {showIntro && <LoadingScreen onComplete={onIntroComplete} />}
    </>
  );
}