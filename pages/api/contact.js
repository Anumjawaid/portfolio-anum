const BREVO_API_KEY = process.env.BREVO_API_KEY;
const BREVO_LIST_ID = process.env.BREVO_LIST_ID;
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL;
const TO_EMAIL = process.env.CONTACT_TO_EMAIL;
console.log("KEY CHECK:", JSON.stringify(process.env.BREVO_API_KEY));
import { WHATSAPP_NUMBER, SOCIAL_LINKS } from "../../styles/theme";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { name, email, phone, reasonLabel, detailLine, brief } = req.body;
  if (!name || !email || !reasonLabel) return res.status(400).json({ error: "Missing required fields" });
  if (!BREVO_API_KEY || !FROM_EMAIL || !TO_EMAIL) {
    console.error("Brevo env vars not configured");
    return res.status(500).json({ error: "Email service not configured" });
  }

  const submittedAt = new Date().toLocaleString("en-US", { timeZone: "Asia/Karachi", dateStyle: "medium", timeStyle: "short" });
  const leadSummary = `
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ""}
    <p><strong>What they need:</strong> ${escapeHtml(reasonLabel)}</p>
    ${detailLine ? `<p><strong>Detail:</strong> ${escapeHtml(detailLine)}</p>` : ""}
    <p><strong>Brief:</strong><br/>${escapeHtml(brief || "—").replace(/\n/g, "<br/>")}</p>
    <p style="color:#888;font-size:12px;">Submitted ${submittedAt} (PKT)</p>
  `;

  try {
    await sendBrevoEmail({ to: [{ email: TO_EMAIL }], subject: `New inquiry: ${reasonLabel}`, htmlContent: leadSummary, replyTo: { email, name } });
    await sendBrevoEmail({ to: [{ email, name }], subject: "Got your project details — Anum Jawaid", htmlContent:`
  <p>Hi ${escapeHtml(name)},</p>
  <p>Thanks for reaching out — here's a copy of what you submitted. I read every inquiry personally and I'll get back to you within 24 hours.</p>
  ${leadSummary}
  <p><strong>Don't want to wait?</strong> Message me directly on WhatsApp and I'll reply as soon as I'm free:<br/>
  <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Anum, following up on my project inquiry")}">Chat on WhatsApp →</a></p>
  <p style="margin-top:20px;">In the meantime, feel free to look over past work and client feedback:</p>
  <p>
    <a href="${SOCIAL_LINKS.linkedin}">LinkedIn</a> ·
    <a href="${SOCIAL_LINKS.upwork}">Upwork (Top Rated, 100% Job Success)</a> ·
    <a href="${SOCIAL_LINKS.wixMarketplace}">Wix Marketplace reviews</a> ·
    <a href="${SOCIAL_LINKS.instagram}">Instagram</a>
  </p>
  <p>Talk soon,<br/>Anum</p>
`});
    if (BREVO_LIST_ID) await saveBrevoContact({ email, name, reasonLabel, detailLine });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Contact form send failed:", err);
    return res.status(500).json({ error: "Failed to send" });
  }
}

async function sendBrevoEmail({ to, subject, htmlContent, replyTo }) {
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": BREVO_API_KEY, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ sender: { email: FROM_EMAIL, name: "Anum Jawaid" }, to, subject, htmlContent, ...(replyTo ? { replyTo } : {}) }),
  });
  if (!res.ok) throw new Error(`Brevo email send failed: ${res.status} ${await res.text()}`);
}

async function saveBrevoContact({ email, name, reasonLabel, detailLine }) {
  try {
    await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: { "api-key": BREVO_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ email, attributes: { FIRSTNAME: name, WHAT_THEY_NEED: reasonLabel, DETAIL: detailLine || "" }, listIds: [Number(BREVO_LIST_ID)], updateEnabled: true }),
    });
  } catch (err) {
    console.error("Brevo contact save failed:", err); // don't fail the request — email already sent
  }
}

function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}