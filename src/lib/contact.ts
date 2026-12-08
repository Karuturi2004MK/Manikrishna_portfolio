export const gmailCompose = (to: string, subject = "", body = "") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}` +
  (subject ? `&su=${encodeURIComponent(subject)}` : "") +
  (body ? `&body=${encodeURIComponent(body)}` : "");

export const mailtoUrl = (to: string, subject = "", body = "") =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const WHATSAPP_URL = "https://wa.me/919059940059";
