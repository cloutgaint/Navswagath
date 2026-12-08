import crypto from "node:crypto";
import { Buffer } from "node:buffer";
import process from "node:process";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import cors from "cors";
import express from "express";
import Razorpay from "razorpay";

dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });

const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = process.env;
if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
  throw new Error(
    "Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in server/.env before starting the payment server."
  );
}

const razorpay = new Razorpay({
  key_id: RAZORPAY_KEY_ID,
  key_secret: RAZORPAY_KEY_SECRET,
});
const app = express();
const allowedOrigins = process.env.FRONTEND_ORIGINS
  ?.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({ origin: allowedOrigins?.length ? allowedOrigins : "*" }));
app.use(express.json({ limit: "10kb" }));

app.get("/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.post("/create-order", async (request, response) => {
  const amount = Number(request.body?.amount);
  const amountInPaise = Math.round(amount * 100);

  if (
    !Number.isFinite(amount) ||
    amount < 1 ||
    !Number.isSafeInteger(amountInPaise) ||
    Math.abs(amount * 100 - amountInPaise) > 1e-7
  ) {
    response.status(400).json({ error: "Enter a valid donation amount of at least ₹1." });
    return;
  }

  try {
    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: "INR",
      receipt: `donation_${crypto.randomUUID().replaceAll("-", "").slice(0, 20)}`,
    });

    response.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      key: RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("Razorpay order creation failed:", error);
    const razorpayError = error?.error;
    const diagnostics = Object.fromEntries(
      ["code", "description", "reason"]
        .filter((field) => typeof razorpayError?.[field] === "string")
        .map((field) => [field, razorpayError[field]])
    );

    response.status(502).json({
      error: "Razorpay could not create an order.",
      ...(process.env.NODE_ENV !== "production" && Object.keys(diagnostics).length
        ? { diagnostics }
        : {}),
    });
  }
});

app.post("/verify-payment", (request, response) => {
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } =
    request.body ?? {};

  if (
    typeof orderId !== "string" ||
    typeof paymentId !== "string" ||
    typeof signature !== "string"
  ) {
    response.status(400).json({ error: "Payment verification details are incomplete." });
    return;
  }

  const expectedSignature = crypto
    .createHmac("sha256", RAZORPAY_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
  const expectedBuffer = Buffer.from(expectedSignature);
  const suppliedBuffer = Buffer.from(signature);

  if (
    expectedBuffer.length !== suppliedBuffer.length ||
    !crypto.timingSafeEqual(expectedBuffer, suppliedBuffer)
  ) {
    response.status(400).json({ error: "Payment signature verification failed." });
    return;
  }

  response.json({ verified: true });
});

const port = Number(process.env.PORT || 5000);
app.listen(port, () => {
  console.log(`Razorpay payment API listening on port ${port}.`);
});
