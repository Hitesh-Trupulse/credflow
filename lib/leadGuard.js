const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Probe strings seen on the public lead hook. Real names and notes do not match this. */
const INJECTION_RE =
  /('\s*or\s+\d+\s*=\s*\d+)|(\bor\b\s+1\s*=\s*1)|\/\*|\*\/|\bunion\b[\s\S]{0,40}\bselect\b|\bdrop\b\s+table\b|<script|javascript:/i;

function text(value) {
  if (value == null) return "";
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "";
}

function collectText(value, out) {
  if (value == null) return;
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    out.push(String(value));
    return;
  }
  if (typeof value === "object") {
    Object.values(value).forEach((item) => collectText(item, out));
  }
}

/**
 * Returns an error message when the lead must not be emailed or stored.
 * Blank name/email and injection probes are rejected. A normal lead returns null.
 */
export function leadRejection(payload) {
  if (!payload || typeof payload !== "object") return "Invalid submission.";

  const name = [payload.firstName, payload.fullName, payload.name]
    .map(text)
    .find(Boolean);
  const email = text(payload.email);

  if (!name || !email) return "Name and email are required.";
  if (email.length > 254 || !EMAIL_RE.test(email)) return "Enter a valid email.";

  const parts = [];
  collectText(payload, parts);
  if (INJECTION_RE.test(parts.join("\n"))) return "Invalid submission.";

  return null;
}
