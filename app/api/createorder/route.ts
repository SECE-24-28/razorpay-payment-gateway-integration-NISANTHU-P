import Razorpay from "razorpay";
import { NextResponse } from "next/server";

const razorpay = new Razorpay({
    key_id: process.env.KEY_ID || "",
    key_secret: process.env.KEY_SECRET || "",
    });

    export async function POST(request: Request) {
    try {
        const order = await razorpay.orders.create({
        amount: 500 * 100,
        currency: "INR",
        });
        console.log("Order", order);
        return NextResponse.json({ status: "success", order });
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Unknown error";
        return NextResponse.json({ status: "error", message }, { status: 500 });
    }
}