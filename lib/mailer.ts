import nodemailer from "nodemailer";
import type { AppointmentInput } from "@/lib/validations";
import { siteConfig } from "@/config/site";

export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  to: string;
  useGmailService: boolean;
}

export function getSmtpConfig(): SmtpConfig | null {
  const user = (
    process.env.EMAIL_USER ||
    process.env.EMAIL_SERVER_USER ||
    process.env.SMTP_USER ||
    ""
  ).trim();
  const pass = (
    process.env.EMAIL_PASS ||
    process.env.EMAIL_SERVER_PASSWORD ||
    process.env.SMTP_PASS ||
    ""
  ).trim();

  if (!user || !pass) {
    return null;
  }

  const rawHost = (process.env.EMAIL_HOST || process.env.SMTP_HOST || "").trim();
  const useGmailService = !rawHost && user.toLowerCase().includes("gmail.com");
  const host = rawHost || "smtp.gmail.com";

  const portRaw = (process.env.EMAIL_PORT || process.env.SMTP_PORT || "465").trim();
  const port = Number(portRaw);
  if (!Number.isInteger(port) || port <= 0) {
    return null;
  }

  return {
    host,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    user,
    pass,
    from:
      process.env.MAIL_FROM?.trim() ||
      `"${siteConfig.shortName}" <${user}>`,
    to: process.env.MAIL_TO?.trim() || siteConfig.contact.email,
    useGmailService,
  };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

let cachedTransporter: ReturnType<typeof nodemailer.createTransport> | null = null;
let cachedKey = "";

function getTransporter(config: SmtpConfig): ReturnType<typeof nodemailer.createTransport> {
  const key = `${config.useGmailService}:${config.host}:${config.port}:${config.secure}:${config.user}`;
  if (cachedTransporter && cachedKey === key) {
    return cachedTransporter;
  }

  cachedTransporter = config.useGmailService
    ? nodemailer.createTransport({
      service: "gmail",
      auth: { user: config.user, pass: config.pass },
    })
    : nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: { user: config.user, pass: config.pass },
    });

  cachedKey = key;
  return cachedTransporter;
}

export async function sendAppointmentEmail(data: AppointmentInput): Promise<void> {
  const config = getSmtpConfig();
  if (!config) {
    throw new Error("SMTP_NOT_CONFIGURED");
  }

  const transporter = getTransporter(config);
  const safeName = sanitizeHeaderValue(data.fullName);
  const safeEmail = data.email ? sanitizeHeaderValue(data.email) : undefined;

  const textLines = [
    `New appointment request for ${siteConfig.name}`,
    "",
    `Full Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email || "Not provided"}`,
    `Service Category: ${data.serviceCategory}`,
    `Preferred Date: ${data.preferredDate}`,
    `Preferred Time: ${data.preferredTime}`,
    `Notes: ${data.message || "None"}`,
    "",
    "Privacy notice: Submitted through the non-clinical public enquiry form.",
  ];

  const html = `
    <div style="font-family: system-ui, -apple-system, sans-serif; color: #10231D; line-height: 1.5;">
      <h2 style="margin: 0 0 12px; color: #064E3B;">New Appointment Request</h2>
      <p style="margin: 0 0 16px; color: #64748B;">${escapeHtml(siteConfig.name)}</p>
      <table cellpadding="6" cellspacing="0" style="border-collapse: collapse; width: 100%; max-width: 560px;">
        <tr><td><strong>Full Name</strong></td><td>${escapeHtml(data.fullName)}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${escapeHtml(data.phone)}</td></tr>
        <tr><td><strong>Email</strong></td><td>${data.email ? escapeHtml(data.email) : "Not provided"}</td></tr>
        <tr><td><strong>Service Category</strong></td><td>${escapeHtml(data.serviceCategory)}</td></tr>
        <tr><td><strong>Preferred Date</strong></td><td>${escapeHtml(data.preferredDate)}</td></tr>
        <tr><td><strong>Preferred Time</strong></td><td>${escapeHtml(data.preferredTime)}</td></tr>
        <tr><td><strong>Notes</strong></td><td>${data.message ? escapeHtml(data.message) : "None"}</td></tr>
      </table>
    </div>
  `;

  await transporter.sendMail({
    from: config.from,
    to: config.to,
    ...(safeEmail ? { replyTo: safeEmail } : {}),
    subject: `Appointment Enquiry: ${safeName} — ${data.serviceCategory}`,
    text: textLines.join("\n"),
    html,
  });
}
