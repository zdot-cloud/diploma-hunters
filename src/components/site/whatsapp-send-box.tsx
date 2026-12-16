"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, MessageCircle } from "lucide-react";

export function WhatsAppSendBox({
  whatsappUsername,
  orderCode,
  payerName,
  productTitle,
  amountLabel,
  methodLabel,
  transactionId,
  senderNumber,
}: {
  whatsappUsername: string;
  orderCode: string;
  payerName: string;
  productTitle: string;
  amountLabel: string;
  methodLabel: string;
  transactionId: string;
  senderNumber: string;
}) {
  const [copied, setCopied] = useState(false);

  const cleanUsername = whatsappUsername.trim().replace(/^@+/, "") || "diplomahunters.byshad";
  const displayUsername = `@${cleanUsername}`;

  const message = [
    "আসসালামু আলাইকুম, আমি Diploma Hunters থেকে পিডিএফ অর্ডার করেছি।",
    "",
    `অর্ডার কোড: ${orderCode}`,
    `নাম: ${payerName}`,
    `বই: ${productTitle} (${amountLabel})`,
    `পেমেন্ট মাধ্যম: ${methodLabel}`,
    `ট্রানজেকশন আইডি (TrxID): ${transactionId}`,
    `সেন্ডার নাম্বার: ${senderNumber}`,
    "",
    "নিচে পেমেন্টের স্ক্রিনশট দিচ্ছি। অনুগ্রহ করে অর্ডারটি অ্যাপ্রুভ করে দিন।",
  ].join("\n");

  // WhatsApp username URL only (no phone number URL)
  const whatsappUrl = `https://wa.me/${encodeURIComponent(cleanUsername)}?text=${encodeURIComponent(message)}`;

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="mt-5 rounded-2xl border-2 border-green-500/40 bg-green-50/75 p-5">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-green-600 text-white shadow-sm">
          <MessageCircle className="size-5" />
        </span>
        <div>
          <p className="font-display text-base font-bold text-green-950">
            ধাপ ২: এখন হোয়াটসঅ্যাপে স্ক্রিনশট ও তথ্য পাঠান
          </p>
          <p className="mt-1 text-xs leading-relaxed text-green-900/80">
            নিচের বাটনে ক্লিক করলে <strong>{displayUsername}</strong> হোয়াটসঅ্যাপ চ্যাট ওপেন হবে এবং
            আপনার নাম, ট্রানজেকশন আইডি ও ফোন নাম্বার চ্যাট বক্সে অটোমেটিক বসে যাবে। শুধু{" "}
            <strong>Send</strong> ক্লিক করুন এবং পেমেন্টের স্ক্রিনশট দিয়ে দিন — অ্যাডমিন দেখেই
            অ্যাপ্রুভ করে দেবেন।
          </p>
        </div>
      </div>

      <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-green-200 bg-white p-3.5 font-sans text-xs leading-relaxed text-ink">
        {message}
      </pre>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={copyMessage}
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-5 text-sm font-bold text-white shadow-sm transition hover:bg-green-700"
        >
          <MessageCircle className="size-4" />
          হোয়াটসঅ্যাপে পাঠান ({displayUsername})
          <ExternalLink className="size-3.5" />
        </a>
        <button
          type="button"
          onClick={copyMessage}
          className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl border border-green-300 bg-white px-4 text-xs font-bold text-green-900 transition hover:bg-green-100/60"
        >
          {copied ? <Check className="size-4 text-green-700" /> : <Copy className="size-4" />}
          {copied ? "কপি হয়েছে" : "মেসেজ কপি"}
        </button>
      </div>
    </div>
  );
}
