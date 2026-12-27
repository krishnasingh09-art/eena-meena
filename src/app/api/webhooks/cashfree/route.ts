import crypto from "crypto";
import { NextResponse } from "next/server";

/**
 * Cashfree webhook handler (fail-closed, HMAC-SHA256 verified on raw body).
 * Set CASHFREE_SECRET_KEY in .env.local before enabling live webhooks.
 */
export async function POST(req: Request) {
  const secret = process.env.CASHFREE_SECRET_KEY;
  if (!secret) {
    return NextResponse.json(
      { error: "Payment webhook not configured" },
      { status: 503 }
    );
  }

  const signature = req.headers.get("x-webhook-signature") || "";
  const timestamp = req.headers.get("x-webhook-timestamp") || "";
  if (!signature || !timestamp) {
    return NextResponse.json({ error: "Missing signature headers" }, { status: 400 });
  }

  // Reject stale webhook timestamps (> 5 minutes)
  const tsMs = Number(timestamp);
  if (!Number.isFinite(tsMs) || Math.abs(Date.now() - tsMs) > 5 * 60 * 1000) {
    return NextResponse.json({ error: "Expired webhook timestamp" }, { status: 401 });
  }

  const rawBody = await req.text();
  const expected = crypto
    .createHmac("sha256", secret)
    .update(timestamp + rawBody)
    .digest("base64");

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
  }

  // TODO: Process verified payment event idempotently inside a Neon PostgreSQL transaction.
  return NextResponse.json({ received: true });
}
