import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const formData = await request.formData();

const name = formData.get("name");
const age = formData.get("age");
const experience = formData.get("experience");
const education = formData.get("education");
const email = formData.get("email");
const phone = formData.get("phone");
const message = formData.get("message");
const resume = formData.get("resume");


    const headers = request.headers;
    const referer = headers.get("referer") || "Direct visit";

    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT || 587),
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 1️⃣ EMAIL TO YOU (ADMIN)
    await transporter.sendMail({
     from: `"VJC Overseas" <${process.env.EMAIL_USER}>`,

      to: process.env.EMAIL_USER,
      subject: `🎯 NEW UK Lead - ${name}`,
      html: `
        <h2 style="color:#f97316;">New UK Assessment Lead</h2>

        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Experience:</strong> ${experience}</p>
        <p><strong>Education:</strong> ${education}</p>
        <p><strong>Message:</strong> ${message || "N/A"}</p>

        <p><strong>Landing Page:</strong>
          <a href="${referer}">${referer}</a>
        </p>

        <div style="background:#fef3c7;padding:15px;border-left:5px solid #f59e0b;margin:20px 0;">
          <p><strong>📞 Call Immediately: +91 91604 49000</strong></p>
        </div>

        <hr />
        <p style="font-size:12px;color:#666;">
          VJC Overseas – Bangalore
        </p>
      `,
        attachments: resume
    ? [
        {
          filename: resume.name,
          content: Buffer.from(await resume.arrayBuffer()),
        },
      ]
    : [],

    });

    // 2️⃣ THANK YOU AUTO-REPLY TO USER
    await transporter.sendMail({
     from: `"VJC Overseas" <${process.env.EMAIL_USER}>`,

      to: email,
      subject: `✅ Thank You ${name} - UK Assessment Received`,
      html: `
        <h2 style="color:#f97316;">Thank You ${name}!</h2>

        <p>We’ve received your UK study assessment request.</p>
        <p>Our expert counsellor will contact you within <strong>24 hours</strong>.</p>

        <div style="background:#dbeafe;padding:20px;border-left:5px solid #3b82f6;margin:20px 0;">
          <p><strong>📞 Urgent? Call Now:</strong></p>
          <p style="font-size:24px;color:#1e40af;">
            <strong>+91 91604 49000</strong>
          </p>
        </div>

        <p style="font-size:14px;color:#666;">
          Best regards,<br/>
          VJC Overseas Team<br/>
          <a href="https://vjcoverseas.com">vjcoverseas.com</a><br/>
          Hyderabad | Bangalore | USA
        </p>
      `,
    });

    return NextResponse.json({ ok: true });

  } catch (err) {
    console.error("Email error:", err);
    return NextResponse.json(
      { error: "Failed" },
      { status: 500 }
    );
  }
}
