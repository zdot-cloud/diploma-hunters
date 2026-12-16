"use client";

import { useActionState } from "react";
import { AlertCircle, Loader2, MessageCircle, Send, User } from "lucide-react";
import { submitPaymentAction, type CheckoutState } from "@/app/actions/orders";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";

export function PaymentForm({
  orderCode,
  productId,
  priceLabel,
  defaultName = "",
  whatsappUsername = "@diplomahunters.byshad",
}: {
  orderCode: string;
  productId: string;
  priceLabel: string;
  defaultName?: string;
  whatsappUsername?: string;
  locale?: Locale;
}) {
  const [state, formAction, pending] = useActionState<CheckoutState | undefined, FormData>(
    submitPaymentAction,
    undefined
  );

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="orderCode" value={orderCode} />
      <input type="hidden" name="productId" value={productId} />

      {state?.error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{state.error}</span>
        </div>
      )}

      <div>
        <Label className="text-[13px] font-semibold text-black/75">
          পেমেন্ট মাধ্যম নির্বাচন করুন *
        </Label>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {[
            { value: "bkash", label: "বিকাশ", sub: "bKash", color: "#E2136E" },
            { value: "nagad", label: "নগদ", sub: "Nagad", color: "#F6921E" },
            { value: "rocket", label: "রকেট", sub: "Rocket", color: "#8C3494" },
          ].map((method) => (
            <label
              key={method.value}
              className="group relative flex cursor-pointer flex-col items-start gap-1 rounded-xl border border-black/15 bg-white px-2.5 py-2.5 transition has-[:checked]:border-ink has-[:checked]:bg-black/[0.03] has-[:checked]:ring-1 has-[:checked]:ring-ink sm:flex-row sm:items-center sm:gap-2 sm:px-3 sm:py-3"
            >
              <div className="flex items-center gap-1.5">
                <input
                  type="radio"
                  name="method"
                  value={method.value}
                  required
                  className="size-4 accent-black"
                />
                <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: method.color }} />
              </div>
              <span className="text-xs font-bold leading-tight text-ink sm:text-sm">
                {method.label}
                <span className="block text-[10px] font-medium text-black/45 sm:ml-1 sm:inline">
                  ({method.sub})
                </span>
              </span>
            </label>
          ))}
        </div>
        {state?.fieldErrors?.method?.[0] && (
          <p className="mt-1.5 text-xs font-medium text-red-600">{state.fieldErrors.method[0]}</p>
        )}
      </div>

      <div>
        <Label htmlFor="payerName" className="text-[13px] font-semibold text-black/75">
          আপনার নাম *
        </Label>
        <div className="relative mt-1.5">
          <User className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-black/35" />
          <Input
            id="payerName"
            name="payerName"
            required
            defaultValue={defaultName}
            placeholder="আপনার পূর্ণ নাম লিখুন"
            className="h-11 rounded-xl border-black/15 bg-white pl-10"
          />
        </div>
        {state?.fieldErrors?.payerName?.[0] && (
          <p className="mt-1.5 text-xs font-medium text-red-600">{state.fieldErrors.payerName[0]}</p>
        )}
      </div>

      <div>
        <Label htmlFor="transactionId" className="text-[13px] font-semibold text-black/75">
          ট্রানজেকশন আইডি (TrxID) *
        </Label>
        <Input
          id="transactionId"
          name="transactionId"
          required
          autoComplete="off"
          placeholder="যেমন: 9F2K7A1B3C"
          className={cn("mt-1.5 h-11 rounded-xl border-black/15 bg-white uppercase placeholder:normal-case")}
        />
        {state?.fieldErrors?.transactionId?.[0] ? (
          <p className="mt-1.5 text-xs font-medium text-red-600">{state.fieldErrors.transactionId[0]}</p>
        ) : (
          <p className="mt-1.5 text-[11px] text-black/45">
            বিকাশ, নগদ বা রকেট কনফার্মেশন SMS থেকে TrxID কপি করে দিন।
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="senderNumber" className="text-[13px] font-semibold text-black/75">
          যে ফোন নাম্বার থেকে টাকা পাঠানো হয়েছে *
        </Label>
        <Input
          id="senderNumber"
          name="senderNumber"
          required
          inputMode="numeric"
          autoComplete="tel"
          placeholder="01XXXXXXXXX"
          className="mt-1.5 h-11 rounded-xl border-black/15 bg-white"
        />
        {state?.fieldErrors?.senderNumber?.[0] ? (
          <p className="mt-1.5 text-xs font-medium text-red-600">{state.fieldErrors.senderNumber[0]}</p>
        ) : (
          <p className="mt-1.5 text-[11px] text-black/45">
            যে ১১ ডিজিটের মোবাইল নাম্বার থেকে টাকা পাঠিয়েছেন সেটি লিখুন।
          </p>
        )}
      </div>

      <div className="flex items-start gap-2.5 rounded-xl border border-green-200 bg-green-50/80 px-3.5 py-3 text-xs leading-relaxed text-green-950">
        <MessageCircle className="mt-0.5 size-4 shrink-0 text-green-700" />
        <p>
          <strong>{priceLabel}</strong> অর্ডার সাবমিট করার পর হোয়াটসঅ্যাপে (
          <strong>{whatsappUsername}</strong>) ক্লিক করে পেমেন্টের স্ক্রিনশট পাঠিয়ে দেবেন। আপনার নাম,
          ট্রানজেকশন আইডি ও ফোন নাম্বার হোয়াটসঅ্যাপ চ্যাট বক্সে অটোমেটিক বসে যাবে — শুধু Send করবেন।
        </p>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink text-sm font-semibold text-white transition hover:bg-black disabled:opacity-60"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
        {pending ? "অর্ডার সাবমিট হচ্ছে…" : "অর্ডার সাবমিট করুন"}
      </button>
    </form>
  );
}
