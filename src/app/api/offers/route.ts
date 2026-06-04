import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { offerRateLimit, checkRateLimit } from "@/lib/rateLimit";
import { sendOfferEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    // 1. Resolve client IP and check rate limit
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const limitCheck = await checkRateLimit(offerRateLimit, ip);
    
    if (!limitCheck.success) {
      return NextResponse.json(
        { error: "Too many offer attempts. Please try again in an hour." },
        { status: 429 }
      );
    }

    // 2. Parse and validate body
    const body = await req.json();
    const { painting_id, name, email, amount, message } = body;

    if (!painting_id || !name || !email || !amount) {
      return NextResponse.json(
        { error: "Missing required offer parameters." },
        { status: 400 }
      );
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return NextResponse.json(
        { error: "Offer amount must be a positive numeric value." },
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

    // 4. Store offer in DB (status defaults to 'pending')
    const { error: dbError } = await supabase.from("offers").insert({
      painting_id,
      name,
      email,
      amount: parsedAmount,
      message,
      status: "pending",
    });

    if (dbError) {
      console.error("Failed to insert offer in database:", dbError);
      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 }
      );
    }

    // 5. Send Resend alert to admin (handled asynchronously/non-blocking for speedy client response)
    sendOfferEmail({
      paintingTitle: painting.title,
      amount: parsedAmount,
      name,
      email,
      message,
    }).catch((emailErr) => {
      console.error("Asynchronous offer email alert dispatch failed:", emailErr);
    });

    return NextResponse.json({ success: true, message: "Offer submitted successfully." });
  } catch (error) {
    console.error("API /api/offers error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
