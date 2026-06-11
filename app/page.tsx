"use client";

import Script from "next/script";

export default function Home() {
  async function payNow() {
    const orderResponse = await fetch("/api/createorder", {
      method: "POST",
    });

    const data = await orderResponse.json();
    const order = data.order;

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      name: "My-Shop",
      description: "Payment of Rs 500",

      handler: async function (response: any) {
        const verifyPaymentResponse = await fetch("/api/verifypayment", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(response),
        });

        const finalResponse = await verifyPaymentResponse.json();

        if (finalResponse.success) {
          alert("Payment Successful!");
        } else {
          alert("Payment Verification Failed!");
        }
      },
    };

    const razorpay = new (window as any).Razorpay(options);
    razorpay.open();
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />

      <h1>Product Page</h1>

      <button onClick={payNow}>
        Pay Rs 500
      </button>
    </>
  );
}