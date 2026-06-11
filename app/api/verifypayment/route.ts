import crypto from "crypto";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    let body;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ success: false, message: "Invalid or empty request body" }, { status: 400 });
    }
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = body;

    const keySecret = process.env.KEY_SECRET || "";
    const generatedSignature = crypto
        .createHmac("sha256", keySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

        const isValid= razorpay_signature === generatedSignature;

    if(isValid){
        return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, message: "Invalid signature" }, { status: 400 });
}
