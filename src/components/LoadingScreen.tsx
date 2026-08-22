import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useLocalization } from "../i18n";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const { t } = useLocalization();
  const [ready, setReady] = useState(false);
  const [exiting, setExiting] = useState(false);
  const progress = useMotionValue(0);
  const percentage = useTransform(progress, (value) => `${Math.round(value).toString().padStart(2, "0")}`);
  const progressWidth = useTransform(progress, (value) => `${value}%`);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const progressDuration = reducedMotion ? 0.08 : 1.45;
    const readyDelay = reducedMotion ? 100 : 1450;
    const exitDelay = reducedMotion ? 350 : 1750;

    const progressAnimation = animate(progress, 100, {
      duration: progressDuration,
      ease: "easeInOut",
    });
    const readyTimer = window.setTimeout(() => setReady(true), readyDelay);
    const exitTimer = window.setTimeout(() => {
      setExiting(true);
      window.setTimeout(onComplete, reducedMotion ? 80 : 450);
    }, exitDelay);

    return () => {
      progressAnimation.stop();
      window.clearTimeout(readyTimer);
      window.clearTimeout(exitTimer);
    };
  }, [onComplete, progress]);

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={exiting ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-hidden bg-bg"
      aria-label={t("loading")}
      role="status"
    >
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative flex w-full max-w-3xl flex-col gap-12 px-7 sm:gap-16 sm:px-12">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">
          <span>Portfolio / 2026</span>
          <span>{t("entrySequence")}</span>
        </div>

        <div className="flex flex-col gap-5">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="font-display text-[clamp(2.8rem,8vw,7rem)] font-medium leading-[0.9] tracking-[-0.07em] text-text-primary"
          >
            {ready ? t("ready") : t("builtBy")}
          </motion.p>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 0.45 : 1 }}
            transition={{ duration: 0.35 }}
            className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent sm:text-xs"
          >
            {t("loadingTagline")}
          </motion.span>
        </div>

        <div className="flex flex-col gap-3">
          <div className="h-px w-full overflow-hidden bg-border" aria-hidden="true">
            <motion.div
              className="h-full origin-left bg-accent"
              style={{ width: progressWidth }}
            />
          </div>
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
            <span>{t("loading")}</span>
            <motion.span>{percentage}</motion.span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
