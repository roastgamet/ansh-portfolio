import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Loader2, Copy } from "lucide-react";
import Button from "./Button";
import { INSTAGRAM_PROFILE_URL } from "../lib/social";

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
              Contact
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Have an idea? Tell me about it.
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed">
              You don't need a perfect plan. Just tell me what you're
              thinking and we can figure out the rest.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-sm text-text-muted">Prefer messaging?</span>
            <a
              href={"https://ig.me/m/bui.ltbyansh"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col gap-0.5 rounded-md border border-border bg-surface px-4 py-3 w-fit hover:border-accent/40 transition-colors"
            >
              <span className="text-xs text-text-muted">Instagram</span>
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
                        Message copied
                    </h3>
                    <p className="text-text-secondary text-sm">
                      Opening Instagram… paste your message into the DM and
                      hit send.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <AlertCircle size={36} className="text-accent" />
                  <div className="flex flex-col gap-3 w-full">
                    <div>
                      <h3 className="font-display font-semibold text-lg mb-1">
                        Couldn't copy automatically
                      </h3>
                      <p className="text-text-secondary text-sm">
                        Please copy your message manually below — Instagram
                        will still open.
                      </p>
                    </div>
                    <textarea
                      readOnly
                      value={message}
                      aria-label="Your message — copy this manually"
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
                    Name
                  </label>
                  <input id="name" name="name" type="text" required className={fieldBase} placeholder="Your name" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm text-text-secondary">
                    Email
                  </label>
                  <input id="email" name="email" type="email" required className={fieldBase} placeholder="you@email.com" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="type" className="text-sm text-text-secondary">
                  What kind of website do you need?
                </label>
                <input id="type" name="type" type="text" className={fieldBase} placeholder="e.g. business website, portfolio, landing page" />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="budget" className="text-sm text-text-secondary">
                    Budget (optional)
                </label>
                  <input id="budget" name="budget" type="text" className={fieldBase} placeholder="Optional — a range is fine" />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="details" className="text-sm text-text-secondary">
                  Tell me about your idea
                </label>
                <textarea id="details" name="details" required rows={4} className={fieldBase} placeholder="What are you trying to build?" />
              </div>

              <p className="text-xs text-text-muted flex items-center gap-1.5">
                <Copy size={13} />
                This copies your message and opens Instagram — you'll paste
                it into the DM yourself.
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
                    Sending...
                  </span>
                ) : (
                  "Send to Instagram"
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
