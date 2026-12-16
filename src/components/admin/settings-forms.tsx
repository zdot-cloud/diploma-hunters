"use client";

import { useActionState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Save } from "lucide-react";
import { updatePaymentSettingsAction, updateSiteSettingsAction, type AdminActionState } from "@/app/actions/admin";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { SiteSettings } from "@/lib/types";
import type { Locale } from "@/lib/i18n";

const labels = {
  bn: {
    bkash: "bKash নম্বর",
    nagad: "Nagad নম্বর",
    rocket: "Rocket নম্বর",
    instructions: "পেমেন্ট নির্দেশনা",
    instructionsHint: "প্রতিটি চেকআউট পেজে পেমেন্ট ফর্মের উপরে দেখানো হয়।",
    saving: "সংরক্ষণ হচ্ছে…",
    savePayment: "পেমেন্ট সেটিংস সংরক্ষণ করুন",
    brand: "ব্র্যান্ড নাম",
    tagline: "ট্যাগলাইন",
    announcement: "ঘোষণা বার",
    hero: "হিরো কনটেন্ট",
    eyebrow: "আইব্রো",
    heading: "শিরোনাম",
    subheading: "উপশিরোনাম",
    contactEmail: "যোগাযোগ ইমেইল",
    contactPhone: "যোগাযোগ ফোন",
    contactAddress: "ঠিকানা",
    address: "ঠিকানা",
    howToBuyVideo: "কিভাবে কিনবেন ভিডিও লিংক (YouTube / MP4)",
    howToBuyVideoHint: "হোমপেজের 'কীভাবে কিনবেন' অংশের উপরে এই ভিডিওটি প্লে হবে।",
    social: "সোশ্যাল লিংক",
    saveSite: "ওয়েবসাইট সেটিংস সংরক্ষণ করুন",
  },
  en: {
    bkash: "bKash number",
    nagad: "Nagad number",
    rocket: "Rocket number",
    instructions: "Payment instructions",
    instructionsHint: "Shown on every checkout page above the payment form.",
    saving: "Saving…",
    savePayment: "Save payment settings",
    brand: "Brand name",
    tagline: "Tagline",
    announcement: "Announcement bar",
    hero: "Hero content",
    eyebrow: "Eyebrow",
    heading: "Heading",
    subheading: "Subheading",
    contactEmail: "Contact email",
    contactPhone: "Contact phone",
    address: "Address",
    howToBuyVideo: "How to Buy Video Link (YouTube / MP4)",
    howToBuyVideoHint: "Shown directly above the 'How to Buy' section on the homepage.",
    social: "Social links",
    saveSite: "Save website settings",
  },
} satisfies Record<Locale, unknown>;

export function PaymentSettingsForm({ settings, locale = "bn" }: { settings: SiteSettings; locale?: Locale }) {
  const [state, formAction, pending] = useActionState<AdminActionState | undefined, FormData>(
    updatePaymentSettingsAction,
    undefined
  );
  const c = labels[locale];

  return (
    <form action={formAction} className="space-y-4">
      {state?.success && (
        <div className="flex items-start gap-2.5 rounded-xl border border-green-200 bg-green-50 px-3.5 py-3 text-sm text-green-800">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" /> {state.success}
        </div>
      )}
      {state?.error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" /> {state.error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="bkashNumber" className="text-[13px] font-semibold text-black/70">{c.bkash}</Label>
          <Input id="bkashNumber" name="bkashNumber" defaultValue={settings.bkashNumber} required className="mt-1.5 h-11 rounded-xl border-black/15" />
          {state?.fieldErrors?.bkashNumber?.[0] && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{state.fieldErrors.bkashNumber[0]}</p>
          )}
        </div>
        <div>
          <Label htmlFor="nagadNumber" className="text-[13px] font-semibold text-black/70">{c.nagad}</Label>
          <Input id="nagadNumber" name="nagadNumber" defaultValue={settings.nagadNumber} required className="mt-1.5 h-11 rounded-xl border-black/15" />
          {state?.fieldErrors?.nagadNumber?.[0] && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{state.fieldErrors.nagadNumber[0]}</p>
          )}
        </div>
        <div>
          <Label htmlFor="rocketNumber" className="text-[13px] font-semibold text-black/70">{c.rocket}</Label>
          <Input id="rocketNumber" name="rocketNumber" defaultValue={settings.rocketNumber} required className="mt-1.5 h-11 rounded-xl border-black/15" />
          {state?.fieldErrors?.rocketNumber?.[0] && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{state.fieldErrors.rocketNumber[0]}</p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="paymentInstructions" className="text-[13px] font-semibold text-black/70">{c.instructions}</Label>
        <Textarea
          id="paymentInstructions"
          name="paymentInstructions"
          defaultValue={settings.paymentInstructions}
          rows={5}
          required
          className="mt-1.5 rounded-xl border-black/15"
        />
        <p className="mt-1.5 text-[11px] text-black/40">{c.instructionsHint}</p>
      </div>

      <button type="submit" disabled={pending} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-ink px-5 text-sm font-semibold text-white hover:bg-black disabled:opacity-60">
        {pending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
        {pending ? c.saving : c.savePayment}
      </button>
    </form>
  );
}

export function SiteSettingsForm({ settings, locale = "bn" }: { settings: SiteSettings; locale?: Locale }) {
  const [state, formAction, pending] = useActionState<AdminActionState | undefined, FormData>(
    updateSiteSettingsAction,
    undefined
  );
  const c = labels[locale];

  return (
    <form action={formAction} className="space-y-4">
      {state?.success && (
        <div className="flex items-start gap-2.5 rounded-xl border border-green-200 bg-green-50 px-3.5 py-3 text-sm text-green-800">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" /> {state.success}
        </div>
      )}
      {state?.error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" /> {state.error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="brandName" className="text-[13px] font-semibold text-black/70">{c.brand}</Label>
          <Input id="brandName" name="brandName" defaultValue={settings.brandName} required className="mt-1.5 h-11 rounded-xl border-black/15" />
        </div>
        <div>
          <Label htmlFor="tagline" className="text-[13px] font-semibold text-black/70">{c.tagline}</Label>
          <Input id="tagline" name="tagline" defaultValue={settings.tagline} required className="mt-1.5 h-11 rounded-xl border-black/15" />
        </div>
      </div>

      <div>
        <Label htmlFor="announcement" className="text-[13px] font-semibold text-black/70">{c.announcement}</Label>
        <Input id="announcement" name="announcement" defaultValue={settings.announcement} className="mt-1.5 h-11 rounded-xl border-black/15" />
      </div>

      <div className="rounded-xl border border-black/10 bg-black/[0.02] p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/35">{c.hero}</p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="heroEyebrow" className="text-[13px] font-semibold text-black/70">{c.eyebrow}</Label>
            <Input id="heroEyebrow" name="heroEyebrow" defaultValue={settings.heroEyebrow} className="mt-1.5 h-11 rounded-xl border-black/15 bg-white" />
          </div>
          <div>
            <Label htmlFor="heroHeading" className="text-[13px] font-semibold text-black/70">{c.heading}</Label>
            <Input id="heroHeading" name="heroHeading" defaultValue={settings.heroHeading} className="mt-1.5 h-11 rounded-xl border-black/15 bg-white" />
          </div>
        </div>
        <div className="mt-4">
          <Label htmlFor="heroSubheading" className="text-[13px] font-semibold text-black/70">{c.subheading}</Label>
          <Textarea id="heroSubheading" name="heroSubheading" defaultValue={settings.heroSubheading} rows={3} className="mt-1.5 rounded-xl border-black/15 bg-white" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="contactEmail" className="text-[13px] font-semibold text-black/70">{c.contactEmail}</Label>
          <Input id="contactEmail" name="contactEmail" type="email" defaultValue={settings.contactEmail} required className="mt-1.5 h-11 rounded-xl border-black/15" />
        </div>
        <div>
          <Label htmlFor="contactPhone" className="text-[13px] font-semibold text-black/70">{c.contactPhone}</Label>
          <Input id="contactPhone" name="contactPhone" defaultValue={settings.contactPhone} className="mt-1.5 h-11 rounded-xl border-black/15" />
        </div>
      </div>
      <div>
        <Label htmlFor="contactAddress" className="text-[13px] font-semibold text-black/70">{c.address}</Label>
        <Input id="contactAddress" name="contactAddress" defaultValue={settings.contactAddress} className="mt-1.5 h-11 rounded-xl border-black/15" />
      </div>

      <div>
        <Label htmlFor="whatsappUsername" className="text-[13px] font-semibold text-black/70">WhatsApp সাপোর্ট ইউজারনেম</Label>
        <Input
          id="whatsappUsername"
          name="whatsappUsername"
          defaultValue={settings.whatsappUsername ?? "@diplomahunters.byshad"}
          placeholder="@diplomahunters.byshad"
          className="mt-1.5 h-11 rounded-xl border-black/15"
        />
      </div>

      <div>
        <Label htmlFor="howToBuyVideoUrl" className="text-[13px] font-semibold text-black/70">{c.howToBuyVideo}</Label>
        <Input
          id="howToBuyVideoUrl"
          name="howToBuyVideoUrl"
          defaultValue={settings.howToBuyVideoUrl ?? ""}
          placeholder="https://www.youtube.com/watch?v=..."
          className="mt-1.5 h-11 rounded-xl border-black/15"
        />
        <p className="mt-1.5 text-[11px] text-black/40">{c.howToBuyVideoHint}</p>
      </div>

      <div className="rounded-xl border border-black/10 bg-black/[0.02] p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/35">{c.social}</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {(["youtube", "facebook", "telegram", "instagram"] as const).map((key) => (
            <div key={key}>
              <Label htmlFor={key} className="text-[13px] font-semibold capitalize text-black/70">{key}</Label>
              <Input id={key} name={key} defaultValue={settings.socialLinks[key]} className="mt-1.5 h-10 rounded-xl border-black/15 bg-white text-xs" />
            </div>
          ))}
        </div>
      </div>

      <button type="submit" disabled={pending} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-ink px-5 text-sm font-semibold text-white hover:bg-black disabled:opacity-60">
        {pending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
        {pending ? c.saving : c.saveSite}
      </button>
    </form>
  );
}