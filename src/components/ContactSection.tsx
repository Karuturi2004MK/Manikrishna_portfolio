import { Check, Copy, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { PROFILE } from "../data/portfolio";
import { gmailCompose, mailtoUrl, WHATSAPP_URL } from "../lib/contact";
import AnimatedCard from "./AnimatedCard";
import SectionHeading from "./SectionHeading";
import SocialLinks from "./SocialLinks";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = { type: "idle" | "sending" | "sent" } | { type: "error"; fallback: string };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Web3Forms access key (public by design)
const WEB3FORMS_KEY = "056fe7ad-df59-4a2f-b3f8-8d617f6dc4d5";

export default function ContactSection() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [copied, setCopied] = useState(false);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!values.name.trim()) e.name = "Please enter your name.";
    if (!values.email.trim()) e.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(values.email.trim())) e.email = "Please enter a valid email address.";
    if (!values.message.trim()) e.message = "Please write a message.";
    return e;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (status.type === "sending") return;
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) { setStatus({ type: "idle" }); return; }
    const name = values.name.trim(), email = values.email.trim(), message = values.message.trim();
    const subject = `Portfolio enquiry from ${name}`;
    setStatus({ type: "sending" });

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject, name, email, message }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setValues({ name: "", email: "", message: "" });
      setStatus({ type: "sent" });
    } catch {
      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      setStatus({ type: "error", fallback: mailtoUrl(PROFILE.email, subject, body) });
    }
  };

  const copyPhone = async () => {
    try { await navigator.clipboard.writeText(PROFILE.phone); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ }
  };

  const field = (k: keyof typeof values) => ({
    id: `f-${k}`,
    name: k,
    value: values[k],
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
    onChange: (ev: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: ev.target.value })),
    className:
      "w-full rounded-xl border border-[color:var(--border)] bg-bg/40 px-4 py-3 text-sm text-fg placeholder:text-muted/70 outline-none transition focus:border-cyan focus:ring-2 focus:ring-cyan/30 aria-[invalid=true]:border-red-500",
  });
  const Err = ({ k }: { k: keyof Errors }) => (errors[k] ? <p id={`e-${k}`} className="mt-1.5 text-xs text-red-500">{errors[k]}</p> : null);

  const iconBtn = "glass flex h-9 w-9 items-center justify-center rounded-full text-muted hover:border-cyan/60 hover:text-cyan";

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad band">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              id="contact-title"
              eyebrow="Let's connect"
              title="Have an idea? Let's build something intelligent."
              subtitle="I'm always interested in connecting with people, exploring new opportunities, and discussing innovative applications of Generative AI."
            />
            <AnimatedCard className="space-y-3">
              <a
                href={gmailCompose(PROFILE.email)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Email ${PROFILE.email} in Gmail (opens in a new tab)`}
                className="glass glass-hover flex items-center gap-4 rounded-2xl p-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet/15 text-violet"><Mail size={20} aria-hidden /></span>
                <span className="min-w-0"><span className="block text-xs text-muted">Email (opens Gmail)</span><span className="block break-all font-medium">{PROFILE.email}</span></span>
              </a>

              <div className="glass glass-hover flex items-center gap-3 rounded-2xl p-4">
                <a href={PROFILE.phoneHref} className="flex min-w-0 flex-1 items-center gap-4" aria-label={`Call ${PROFILE.phone}`}>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan/15 text-cyan"><Phone size={20} aria-hidden /></span>
                  <span><span className="block text-xs text-muted">Phone</span><span className="block font-medium">{PROFILE.phone}</span></span>
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp (opens in a new tab)" title="WhatsApp" className={iconBtn}>
                  <MessageCircle size={17} aria-hidden />
                </a>
                <button type="button" onClick={copyPhone} aria-label={copied ? "Phone number copied" : "Copy phone number"} title="Copy number" className={iconBtn}>
                  {copied ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
                </button>
              </div>

              <div className="pt-4">
                <h3 className="mb-3 text-sm font-semibold text-muted">Find me online</h3>
                <SocialLinks />
              </div>
            </AnimatedCard>
          </div>

          <AnimatedCard delay={120}>
            <form onSubmit={onSubmit} noValidate className="glass space-y-5 rounded-3xl p-6 sm:p-8">
              <div>
                <label htmlFor="f-name" className="mb-2 block text-sm font-medium">Name</label>
                <input type="text" autoComplete="name" placeholder="Your name" {...field("name")} />
                <Err k="name" />
              </div>
              <div>
                <label htmlFor="f-email" className="mb-2 block text-sm font-medium">Email</label>
                <input type="email" autoComplete="email" placeholder="you@example.com" {...field("email")} />
                <Err k="email" />
              </div>
              <div>
                <label htmlFor="f-message" className="mb-2 block text-sm font-medium">Message</label>
                <textarea rows={5} placeholder="How can I help?" {...field("message")} />
                <Err k="message" />
              </div>
              <button type="submit" disabled={status.type === "sending"} className="btn btn-primary w-full disabled:opacity-60">
                <Send size={17} aria-hidden /> {status.type === "sending" ? "Sending..." : "Send Message"}
              </button>
              <p className="text-xs leading-relaxed text-muted" role="status" aria-live="polite">
                {status.type === "sent" && "Message sent! I'll get back to you soon."}
                {status.type === "error" && (
                  <>
                    Sorry, your message could not be sent.{" "}
                    <a href={status.fallback} className="accent underline">Send it from your email app instead</a>
                  </>
                )}
              </p>
            </form>
          </AnimatedCard>
        </div>
      </div>
    </section>
  );
}