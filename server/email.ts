import nodemailer from "nodemailer";
import type { InsertContactMessage } from "@shared/schema";

const DEFAULT_SMTP_HOST = "smtp.hostinger.com";
const DEFAULT_SMTP_PORT = 465;
const DEFAULT_MAILBOX = "vipul@vipnetworks.in";

export async function sendContactNotification(
  contact: InsertContactMessage,
): Promise<void> {
  const password = process.env.HOSTINGER_SMTP_PASSWORD;
  if (!password) {
    throw new Error("HOSTINGER_SMTP_PASSWORD is not configured");
  }

  const port = Number(process.env.SMTP_PORT ?? DEFAULT_SMTP_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP_PORT must be a valid port number");
  }

  const mailbox = process.env.SMTP_USER ?? DEFAULT_MAILBOX;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? DEFAULT_SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: mailbox,
      pass: password,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  await transporter.sendMail({
    from: { name: "VIP Networks Website", address: mailbox },
    to: process.env.CONTACT_EMAIL_TO ?? DEFAULT_MAILBOX,
    replyTo: contact.email,
    subject: `New website enquiry from ${contact.name}`,
    text: [
      "A new contact request was submitted on the VIP Networks website.",
      "",
      `Name: ${contact.name}`,
      `Phone: ${contact.phone}`,
      `Email: ${contact.email}`,
      `Service: ${contact.service}`,
      "",
      "Message:",
      contact.message?.trim() || "(No message provided)",
    ].join("\n"),
  });
}
