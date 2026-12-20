
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function clean(value: unknown, maxLength = 500): string {
  return String(value ?? "").trim().slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return NextResponse.json(
        { success: false, message: "Invalid request." },
        { status: 400 }
      );
    }

    const agencyName = clean(data.agencyName, 150);
    const fullName = clean(data.fullName, 150);
    const email = clean(data.email, 254).toLowerCase();
    const phone = clean(data.phone, 30);
    const website = clean(data.website, 300);
    const activeClients = clean(data.activeClients, 100);
    const canCommit270 = clean(data.canCommit270, 100);

    if (!agencyName || !fullName || !email || !phone) {
      return NextResponse.json(
        { success: false, message: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("Booking email environment variables are missing.");

      return NextResponse.json(
        { success: false, message: "Email service is unavailable." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const safe = {
      agencyName: escapeHtml(agencyName),
      fullName: escapeHtml(fullName),
      email: escapeHtml(email),
      phone: escapeHtml(phone),
      website: escapeHtml(website || "Not provided"),
      activeClients: escapeHtml(activeClients || "Not answered"),
      canCommit270: escapeHtml(canCommit270 || "Not answered"),
    };

    const receivedAt = new Date().toLocaleString("en-US", {
      dateStyle: "long",
      timeStyle: "short",
    });

    const qaRows = [
      ["How many active clients do you currently have?", safe.activeClients],
      [
        "Can you commit to a minimum of $270 per client each month?",
        safe.canCommit270,
      ],
    ];

    const contactRows = [
      ["🏢", "Agency name", safe.agencyName],
      ["👤", "Full name", safe.fullName],
      ["✉️", "Email", safe.email],
      ["📞", "Phone", safe.phone],
      ["🌐", "Website", safe.website],
    ];

    const text = `New strategy call application

QUALIFICATION ANSWERS
Q1. Active clients: ${activeClients || "Not answered"}
Q2. Can commit to $270/client/month: ${canCommit270 || "Not answered"}

CONTACT DETAILS
Agency name: ${agencyName}
Full name: ${fullName}
Email: ${email}
Phone: ${phone}
Website: ${website || "Not provided"}

Received: ${receivedAt}`;

    await transporter.sendMail({
      from: `"SushiScale Booking" <${process.env.EMAIL_USER}>`,
      to: "sushiscale@gmail.com",
      replyTo: email,
      subject: `New Strategy Call Booking - ${agencyName.replace(/[\r\n]/g, " ")}`,
      text,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        </head>
        <body style="margin:0;padding:0;background:#f4f4f0;font-family:Arial,sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 16px;">
            <tr>
              <td align="center">
                <table width="100%" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e5e3;">

                  <tr>
                    <td style="background:#1a1a2e;padding:32px;">
                      <div style="color:#5ebf8f;font-size:12px;margin-bottom:16px;">
                        ✓ New booking received
                      </div>
                      <h1 style="margin:0 0 8px;font-size:22px;color:#ffffff;">
                        Strategy Call Booking
                      </h1>
                      <p style="margin:0;font-size:13px;color:#cccccc;">
                        Someone submitted an application through your website.
                      </p>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding:28px 32px;">
                      <p style="margin:0 0 24px;font-size:12px;color:#888;">
                        Received: ${escapeHtml(receivedAt)}
                      </p>

                      <p style="font-size:11px;color:#999;text-transform:uppercase;">
                        Qualification answers
                      </p>

                      <table width="100%" cellpadding="0" cellspacing="0"
                        style="border:1px solid #e5e5e3;border-radius:8px;margin-bottom:28px;">
                        ${qaRows.map(([question, answer], index) => `
                          <tr>
                            <td style="padding:14px;border-bottom:${index === 0 ? "1px solid #e5e5e3" : "none"};">
                              <div style="font-size:12px;color:#777;margin-bottom:5px;">
                                Q${index + 1}. ${question}
                              </div>
                              <div style="font-size:14px;font-weight:bold;color:#1a1a1a;">
                                ${answer}
                              </div>
                            </td>
                          </tr>
                        `).join("")}
                      </table>

                      <p style="font-size:11px;color:#999;text-transform:uppercase;">
                        Contact details
                      </p>

                      <table width="100%" cellpadding="0" cellspacing="0"
                        style="border:1px solid #e5e5e3;border-radius:8px;">
                        ${contactRows.map(([icon, label, value], index) => `
                          <tr>
                            <td style="padding:12px;font-size:13px;color:#777;border-bottom:${index < contactRows.length - 1 ? "1px solid #e5e5e3" : "none"};">
                              ${icon} ${label}
                            </td>
                            <td style="padding:12px;font-size:13px;font-weight:600;color:#1a1a1a;text-align:right;border-bottom:${index < contactRows.length - 1 ? "1px solid #e5e5e3" : "none"};">
                              ${value}
                            </td>
                          </tr>
                        `).join("")}
                      </table>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding:18px 32px;background:#f9f9f7;border-top:1px solid #e5e5e3;">
                      <a href="mailto:${safe.email}"
                        style="font-size:13px;color:#4a7fe5;text-decoration:none;">
                        Reply to lead →
                      </a>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Booking submission failed:", error);

    return NextResponse.json(
      { success: false, message: "Unable to submit your application." },
      { status: 500 }
    );
  }
}
