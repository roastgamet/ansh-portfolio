import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Loader2, Copy } from "lucide-react";
import Button from "./Button";
import { INSTAGRAM_PROFILE_URL } from "../lib/social";
import { useLocalization } from "../i18n";

type Status = "idle" | "loading" | "success" | "copy-failed";

const fieldBase =
  "w-full rounded-md bg-elevated border border-border px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors";



interface InquiryFields {
  name: string;
  email: string;
  type: string;
  budget: string;
  details: string;
}

/** Builds a natural, readable DM from the form fields. Empty optional fields are skipped. */
function buildInstagramMessage(fields: InquiryFields): string {
  const lines: string[] = [];

  lines.push(`Hi! I'm ${fields.name}.`, "", "I'm interested in getting a website.");

  if (fields.type.trim()) {
    lines.push("", "Website type:", fields.type.trim());
  }
  if (fields.budget.trim()) {
    lines.push("", "Budget:", fields.budget.trim());
  }
  if (fields.details.trim()) {
    lines.push("", "Project details:", fields.details.trim());
  }

  lines.push("", "My email:", fields.email);

  return lines.join("\n");
}

export default function Contact() {
  const { t } = useLocalization();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.reportValidity()) return;

    setStatus("loading");

    const data = new FormData(form);
    const fields: InquiryFields = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      type: String(data.get("type") ?? ""),
      budget: String(data.get("budget") ?? ""),
      details: String(data.get("details") ?? ""),
    };

    const generated = buildInstagramMessage(fields);
    setMessage(generated);

    try {
      await navigator.clipboard.writeText(generated);
      setStatus("success");
    } catch {
      setStatus("copy-failed");
    }

    // Give the user a moment to see the confirmation before redirecting.
    window.setTimeout(() => {
      window.open(INSTAGRAM_PROFILE_URL, "_blank", "noopener,noreferrer");
    }, 900);
  }

  const isDone = status === "success" || status === "copy-failed";

  return (
    <section id="contact" className="section-py">
      <div className="container-px max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs tracking-widest uppercase text-accent">
              {t("contactEyebrow")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              {t("contactTitle")}
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed">
              {t("contactDescription")}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-sm text-text-muted">{t("preferMessaging")}</span>
            <a
              href={"https://ig.me/m/bui.ltbyansh"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col gap-0.5 rounded-md border border-border bg-surface px-4 py-3 w-fit hover:border-accent/40 transition-colors"
            >
              <span className="text-xs text-text-muted">{t("instagram")}</span>
              <span className="text-sm text-text-primary font-mono truncate">
                @{"bui.ltbyansh"}
              </span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {isDone ? (
            <div
              role="status"
              aria-live="polite"
              className={`flex flex-col items-center justify-center gap-4 text-center rounded-lg border p-10 h-full ${
                status === "success"
                  ? "border-success/30 bg-success/5"
                  : "border-accent/30 bg-accent/5"
              }`}
            >
              {status === "success" ? (
                <>
                  <CheckCircle2 size={36} className="text-success" />
                  <div>
                      <h3 className="font-display font-semibold text-lg mb-1">
                        {t("messageCopied")}
                    </h3>
                    <p className="text-text-secondary text-sm">{t("openingInstagram")}</p>
                  </div>
                </>
              ) : (
                <>
                  <AlertCircle size={36} className="text-accent" />
                  <div className="flex flex-col gap-3 w-full">
                    <div>
                      <h3 className="font-display font-semibold text-lg mb-1">
                        {t("copyFailed")}
                      </h3>
                      <p className="text-text-secondary text-sm">{t("copyManually")}</p>
                    </div>
                    <textarea
                      readOnly
                      value={message}
                      aria-label={t("messageLabel")}
                      rows={6}
                      className={`${fieldBase} text-left font-mono text-xs`}
                      onFocus={(e) => e.currentTarget.select()}
                    />
                  </div>
                </>
              )}
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm text-text-secondary">
                    {t("name")}
                  </label>
                  <input id="name" name="name" type="text" required className={fieldBase} placeholder={t("namePlaceholder")} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm text-text-secondary">
                    {t("email")}
                  </label>
                  <input id="email" name="email" type="email" required className={fieldBase} placeholder={t("emailPlaceholder")} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="type" className="text-sm text-text-secondary">
                  {t("websiteType")}
                </label>
                <input id="type" name="type" type="text" className={fieldBase} placeholder={t("websitePlaceholder")} />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="budget" className="text-sm text-text-secondary">
                    {t("budget")}
                </label>
                  <input id="budget" name="budget" type="text" className={fieldBase} placeholder={t("budgetPlaceholder")} />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="details" className="text-sm text-text-secondary">
                  {t("details")}
                </label>
                <textarea id="details" name="details" required rows={4} className={fieldBase} placeholder={t("detailsPlaceholder")} />
              </div>

              <p className="text-xs text-text-muted flex items-center gap-1.5">
                <Copy size={13} />
                {t("copyNote")}
              </p>

              <Button
                type="submit"
                variant="primary"
                showArrow
                disabled={status === "loading"}
                className="w-full sm:w-fit"
              >
                {status === "loading" ? (
                  <span className="flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin" />
                    {t("sending")}
                  </span>
                ) : (
                  t("sendInstagram")
                )}
              </Button>
              <p className="sr-only" aria-live="polite">
                {status === "loading" ? "Preparing your message." : ""}
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
