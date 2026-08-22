import { motion } from "framer-motion";
import Button from "./Button";
import { useLocalization } from "../i18n";

export default function FinalCTA() {
  const { t } = useLocalization();
  return (
    <section className="section-py">
      <div className="container-px max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative rounded-xl border border-border bg-gradient-to-br from-surface to-elevated p-10 sm:p-16 text-center overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 50% 0%, rgba(124,92,255,0.18), transparent 60%)",
            }}
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-center gap-5">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight max-w-2xl">
              {t("finalTitle")}
            </h2>
            <p className="text-text-secondary text-lg max-w-md">
              {t("finalDescription")}
            </p>
            <div className="pt-2">
              <Button href="#contact" variant="primary" showArrow>
                {t("finalButton")}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
