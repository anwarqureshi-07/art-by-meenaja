import { NextRequest, NextResponse } from "next/server";
import { contactRateLimit, checkRateLimit } from "@/lib/rateLimit";
import { sendContactEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    // 1. Resolve client IP and check rate limit
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const limitCheck = await checkRateLimit(contactRateLimit, ip);
    
    if (!limitCheck.success) {
      return NextResponse.json(
        { error: "Too many contact attempts. Please try again tomorrow." },
        { status: 429 }
      );
    }

    // 2. Parse and validate body
    const body = await req.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required contact parameters." },
        { status: 400 }
      );
    }

    // Validate email pattern
    const emailRegex = /^[A-Za-z0-9._%-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // 3. Send Resend alert to admin
    await sendContactEmail({
      name,
      email,
      message,
    });

    return NextResponse.json({ success: true, message: "Message sent successfully." });
  } catch (error) {
    console.error("API /api/contact error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
