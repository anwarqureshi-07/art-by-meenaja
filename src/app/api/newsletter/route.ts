import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { newsletterRateLimit, checkRateLimit } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  try {
    // 1. Resolve client IP and check rate limit
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const limitCheck = await checkRateLimit(newsletterRateLimit, ip);
    
    if (!limitCheck.success) {
      return NextResponse.json(
        { error: "Too many subscription attempts. Please try again tomorrow." },
        { status: 429 }
      );
    }

    // 2. Parse and validate body
    const body = await req.json();
    const { name, email } = body;

    if (!email) {
      return NextResponse.json(
        { error: "Email address is required." },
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

    // 3. Store subscriber in DB
    const { error: dbError } = await supabase.from("subscribers").insert({
      name: name || null,
      email,
    });

    if (dbError) {
      // Catch unique constraint violation (duplicate email subscription)
      if (dbError.code === "23505") {
        return NextResponse.json(
          { success: true, message: "You are already part of the private circle." }
        );
      }
      
      console.error("Failed to insert subscriber in database:", dbError);
      return NextResponse.json(
        { error: "Unable to subscribe right now. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Thank you. You have been added to the private circle.",
    });
  } catch (error) {
    console.error("API /api/newsletter error:", error);
    return NextResponse.json(
      { error: "Unable to subscribe right now. Please try again." },
      { status: 500 }
    );
  }
}
