"use server";

import Stripe from "stripe";
import { redirect } from "next/navigation";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16" as any,
});

export async function createCheckoutSession() {
  // Створюємо сесію оплати на $19
  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
        price_data: {
          currency: "usd",
       product_data: {
            name: "AutoArt AI - High-Res Download",
            description: "Remove watermark and download 8k image.",
          },
          unit_amount: 199, // 199 центів = $1.99
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    // Куди повернути клієнта після оплати
    success_url: `http://localhost:3000/?success=true`,
    cancel_url: `http://localhost:3000/?canceled=true`,
  });

  // Перенаправляємо користувача на сторінку оплати Stripe
  redirect(session.url!);
}
