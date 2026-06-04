import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { reflectionRateLimit, checkRateLimit } from "@/lib/rateLimit";
import { sendReflectionEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    // 1. Resolve client IP and check rate limit
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const limitCheck = await checkRateLimit(reflectionRateLimit, ip);
    
    if (!limitCheck.success) {
      return NextResponse.json(
        { error: "Too many reflection attempts. Please try again tomorrow." },
        { status: 429 }
      );
    }

    // 2. Parse and validate body
    const body = await req.json();
    const { painting_id, name, email, reflection } = body;

    if (!painting_id || !reflection) {
      return NextResponse.json(
        { error: "Missing required parameters." },
        { status: 400 }
      );
    }

    // 3. Retrieve painting metadata for email formatting
    const { data: painting, error: paintingError } = await supabase
      .from("paintings")
      .select("title")
      .eq("id", painting_id)
      .single();

    if (paintingError || !painting) {
      console.error("Database lookup error for painting:", paintingError);
      return NextResponse.json(
        { error: "Painting not found or unavailable." },
        { status: 404 }
      );
    }

    // 4. Store reflection in DB
    const { error: dbError } = await supabase.from("reflections").insert({
      painting_id,
      name: name || null,
      email: email || null,
      reflection,
    });

    if (dbError) {
      console.error("Failed to insert reflection in database:", dbError);
      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 }
      );
    }

    // 5. Send Resend alert to admin
    sendReflectionEmail({
      paintingTitle: painting.title,
      name,
      email,
      reflection,
    }).catch((emailErr) => {
      console.error("Asynchronous reflection email alert dispatch failed:", emailErr);
    });

    return NextResponse.json({ success: true, message: "Reflection submitted successfully." });
  } catch (error) {
    console.error("API /api/reflections error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
