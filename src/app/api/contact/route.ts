import { NextRequest, NextResponse } from "next/server";
import { addSubmission } from "@/lib/db";
import { Resend } from "resend";

// Basic in-memory rate limiter (IP -> last submission timestamp)
// Note: In serverless environments, this memory is temporary but works perfectly for single-instance/dev setups.
const rateLimitMap = new Map<string, number>();
const RATE_LIMIT_COOLDOWN_MS = 60000; // 1 minute limit

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "unknown-ip";
    const now = Date.now();

    // 1. Rate Limiting Check
    if (rateLimitMap.has(ip)) {
      const lastSubmit = rateLimitMap.get(ip) || 0;
      if (now - lastSubmit < RATE_LIMIT_COOLDOWN_MS) {
        const remainingSec = Math.ceil((RATE_LIMIT_COOLDOWN_MS - (now - lastSubmit)) / 1000);
        return NextResponse.json(
          { error: `Too many submissions. Please wait ${remainingSec} seconds.` },
          { status: 429 }
        );
      }
    }

    const body = await req.json();
    const { name, email, phone, subject, message, recaptchaToken } = body;

    // 2. Input Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Required fields missing: Name, Email, and Message are required." },
        { status: 400 }
      );
    }

    // 3. Google reCAPTCHA Verification (if keys are configured)
    const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
    if (recaptchaSecret && recaptchaToken) {
      try {
        const verifyRes = await fetch("https://www.google.com/recaptcha/api/siteverify", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: `secret=${recaptchaSecret}&response=${recaptchaToken}`,
        });
        const verifyData = await verifyRes.json();
        if (!verifyData.success) {
          return NextResponse.json(
            { error: "reCAPTCHA verification failed. Spam detected." },
            { status: 400 }
          );
        }
      } catch (err) {
        console.error("reCAPTCHA validation error, continuing:", err);
      }
    }

    // 4. Record submission in DB (MySQL or mock memory database)
    const submission = await addSubmission({
      name,
      email,
      phone: phone || "",
      subject: subject || "No Subject",
      message,
    });

    // 5. Send Email Notifications via Resend
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
    const toEmail = process.env.RESEND_TO_EMAIL || "pavanbyagari9912@gmail.com";

    const dateStr = new Date(submission.created_at).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
    });

    const emailContent = `New Portfolio Contact Form Submission

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
Subject: ${subject || "No Subject"}

Message:
${message}

Submission Time:
${dateStr} (IST)`;

    if (resendApiKey) {
      try {
        const resend = new Resend(resendApiKey);

        // A. Send email notification to Pavan
        await resend.emails.send({
          from: fromEmail,
          to: toEmail,
          subject: "New Portfolio Contact Form Submission",
          text: emailContent,
        });

        // B. Send friendly auto-reply to the visitor
        await resend.emails.send({
          from: fromEmail,
          to: email,
          subject: `Thank you for contacting Pavan Byagari`,
          text: `Hi ${name},

Thank you for reaching out through my portfolio website!

This is an automated reply to confirm that I have received your message. I am excited to read about your inquiry regarding "${subject || "Collaboration"}" and will get back to you personally as soon as possible.

Here is a copy of your message:
----------------------------------------
${message}
----------------------------------------

Best regards,
Pavan Byagari
https://github.com/Pavan9912`,
        });

        console.log(`Emails successfully sent via Resend to ${toEmail} and ${email}.`);
      } catch (emailErr) {
        console.error("Resend API error sending email notifications:", emailErr);
      }
    } else {
      console.warn("Resend API Key not configured. Logging mock emails to console:");
      console.log("------------------- MOCK NOTIFICATION EMAIL -------------------");
      console.log(`TO: ${toEmail}\nSUBJECT: New Portfolio Contact Form Submission\n\n${emailContent}`);
      console.log("------------------- MOCK AUTO-REPLY EMAIL -------------------");
      console.log(`TO: ${email}\nSUBJECT: Thank you for contacting Pavan Byagari\n\nHi ${name},\n\nThank you for reaching out! (Simulated response)`);
      console.log("-------------------------------------------------------------");
    }

    // 6. Update rate limiter state on successful submission
    rateLimitMap.set(ip, now);

    return NextResponse.json({
      success: true,
      message: "Submission stored successfully.",
      data: submission,
    });

  } catch (err: any) {
    console.error("Error in POST /api/contact:", err);
    return NextResponse.json(
      { error: err.message || "Internal server error." },
      { status: 500 }
    );
  }
}
