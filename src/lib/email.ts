import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const adminEmail = process.env.ADMIN_EMAIL || "meenajamorri@gmail.com";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

let resend: Resend | null = null;

if (resendApiKey) {
  resend = new Resend(resendApiKey);
} else {
  console.warn("Resend API key is missing. Emails will be logged to console instead.");
}

// 1. Send Offer Notification to Admin
export async function sendOfferEmail({
  paintingTitle,
  amount,
  name,
  email,
  message,
}: {
  paintingTitle: string;
  amount: number;
  name: string;
  email: string;
  message?: string;
}) {
  const subject = `New Offer — ${paintingTitle}`;
  const htmlContent = `
    <div style="background-color: #0F1115; color: #F5F2EB; font-family: sans-serif; padding: 40px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(245,242,235,0.08);">
      <h2 style="font-family: serif; font-size: 24px; font-weight: normal; letter-spacing: 0.1em; color: #C9A96E; border-bottom: 1px solid rgba(245,242,235,0.08); padding-bottom: 20px; text-transform: uppercase;">
        New Offer Received
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <tr>
          <td style="padding: 10px 0; color: #B8B2A8; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; width: 120px;">Painting</td>
          <td style="padding: 10px 0; color: #F5F2EB; font-size: 15px;"><strong>${paintingTitle}</strong></td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #B8B2A8; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em;">Amount</td>
          <td style="padding: 10px 0; color: #C9A96E; font-size: 18px; font-weight: bold;">₹${amount.toLocaleString("en-IN")}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #B8B2A8; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em;">From</td>
          <td style="padding: 10px 0; color: #F5F2EB; font-size: 15px;">${name}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #B8B2A8; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em;">Email</td>
          <td style="padding: 10px 0; color: #F5F2EB; font-size: 15px;"><a href="mailto:${email}" style="color: #C9A96E; text-decoration: none;">${email}</a></td>
        </tr>
        ${
          message
            ? `
        <tr>
          <td style="padding: 10px 0; color: #B8B2A8; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; vertical-align: top;">Message</td>
          <td style="padding: 10px 0; color: #B8B2A8; font-size: 14px; line-height: 1.6; font-style: italic;">&ldquo;${message}&rdquo;</td>
        </tr>`
            : ""
        }
      </table>
      
      <div style="margin-top: 40px; border-top: 1px solid rgba(245,242,235,0.08); padding-top: 30px; text-align: center;">
        <a href="${siteUrl}/admin" style="display: inline-block; background-color: transparent; border: 1px solid #C9A96E; color: #C9A96E; padding: 12px 30px; text-decoration: none; font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase; transition: all 0.3s ease;">
          Review Offer In Dashboard
        </a>
      </div>
    </div>
  `;

  if (!resend) {
    console.log("=== SIMULATED EMAIL DISPATCH ===");
    console.log(`To: ${adminEmail}`);
    console.log(`Subject: ${subject}`);
    console.log(`Body: ${htmlContent}`);
    return { success: true, message: "Email simulated successfully." };
  }

  try {
    const data = await resend.emails.send({
      from: "Art By Meenaja <noreply@artbymeenaja.com>",
      to: adminEmail,
      subject,
      html: htmlContent,
    });
    return { success: true, data };
  } catch (error) {
    console.error("Failed to dispatch Resend offer email:", error);
    return { success: false, error };
  }
}

// 2. Send Reflection Notification to Admin
export async function sendReflectionEmail({
  paintingTitle,
  name,
  email,
  reflection,
}: {
  paintingTitle: string;
  name?: string;
  email?: string;
  reflection: string;
}) {
  const subject = `New Interpretation — ${paintingTitle}`;
  const authorName = name || "Anonymous Visitor";
  const authorEmail = email || "Not provided";
  
  const htmlContent = `
    <div style="background-color: #0F1115; color: #F5F2EB; font-family: sans-serif; padding: 40px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(245,242,235,0.08);">
      <h2 style="font-family: serif; font-size: 24px; font-weight: normal; letter-spacing: 0.1em; color: #C9A96E; border-bottom: 1px solid rgba(245,242,235,0.08); padding-bottom: 20px; text-transform: uppercase;">
        New Reflection Shared
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <tr>
          <td style="padding: 10px 0; color: #B8B2A8; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; width: 120px;">Painting</td>
          <td style="padding: 10px 0; color: #F5F2EB; font-size: 15px;"><strong>${paintingTitle}</strong></td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #B8B2A8; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em;">Viewer</td>
          <td style="padding: 10px 0; color: #F5F2EB; font-size: 15px;">${authorName}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #B8B2A8; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em;">Email</td>
          <td style="padding: 10px 0; color: #F5F2EB; font-size: 15px;">${authorEmail !== "Not provided" ? `<a href="mailto:${authorEmail}" style="color: #C9A96E; text-decoration: none;">${authorEmail}</a>` : authorEmail}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #B8B2A8; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; vertical-align: top;">Reflection</td>
          <td style="padding: 10px 0; color: #F5F2EB; font-size: 14px; line-height: 1.6; font-style: italic; background-color: #171A20; padding: 15px; border-radius: 4px;">
            &ldquo;${reflection}&rdquo;
          </td>
        </tr>
      </table>
      
      <div style="margin-top: 40px; border-top: 1px solid rgba(245,242,235,0.08); padding-top: 30px; text-align: center;">
        <a href="${siteUrl}/admin" style="display: inline-block; background-color: transparent; border: 1px solid #C9A96E; color: #C9A96E; padding: 12px 30px; text-decoration: none; font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase;">
          View in Dashboard
        </a>
      </div>
    </div>
  `;

  if (!resend) {
    console.log("=== SIMULATED EMAIL DISPATCH ===");
    console.log(`To: ${adminEmail}`);
    console.log(`Subject: ${subject}`);
    console.log(`Body: ${htmlContent}`);
    return { success: true, message: "Email simulated successfully." };
  }

  try {
    const data = await resend.emails.send({
      from: "Art By Meenaja <noreply@artbymeenaja.com>",
      to: adminEmail,
      subject,
      html: htmlContent,
    });
    return { success: true, data };
  } catch (error) {
    console.error("Failed to dispatch Resend reflection email:", error);
    return { success: false, error };
  }
}

// 3. Send Contact Message Notification to Admin
export async function sendContactEmail({
  name,
  email,
  message,
}: {
  name: string;
  email: string;
  message: string;
}) {
  const subject = `New Message from ${name}`;
  const htmlContent = `
    <div style="background-color: #0F1115; color: #F5F2EB; font-family: sans-serif; padding: 40px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(245,242,235,0.08);">
      <h2 style="font-family: serif; font-size: 24px; font-weight: normal; letter-spacing: 0.1em; color: #C9A96E; border-bottom: 1px solid rgba(245,242,235,0.08); padding-bottom: 20px; text-transform: uppercase;">
        New Contact Message
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <tr>
          <td style="padding: 10px 0; color: #B8B2A8; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; width: 120px;">Sender</td>
          <td style="padding: 10px 0; color: #F5F2EB; font-size: 15px;">${name}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #B8B2A8; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em;">Email</td>
          <td style="padding: 10px 0; color: #F5F2EB; font-size: 15px;"><a href="mailto:${email}" style="color: #C9A96E; text-decoration: none;">${email}</a></td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #B8B2A8; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; vertical-align: top;">Message</td>
          <td style="padding: 10px 0; color: #F5F2EB; font-size: 14px; line-height: 1.6; background-color: #171A20; padding: 15px; border-radius: 4px;">
            ${message}
          </td>
        </tr>
      </table>
    </div>
  `;

  if (!resend) {
    console.log("=== SIMULATED EMAIL DISPATCH ===");
    console.log(`To: ${adminEmail}`);
    console.log(`Subject: ${subject}`);
    console.log(`Body: ${htmlContent}`);
    return { success: true, message: "Email simulated successfully." };
  }

  try {
    const data = await resend.emails.send({
      from: "Art By Meenaja <noreply@artbymeenaja.com>",
      to: adminEmail,
      subject,
      html: htmlContent,
    });
    return { success: true, data };
  } catch (error) {
    console.error("Failed to dispatch Resend contact email:", error);
    return { success: false, error };
  }
}
