"use client";

import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deleteProductAction } from "@/app/actions/admin";
import type { Locale } from "@/lib/i18n";

const copy = {
  bn: {
    aria: (title: string) => `${title} মুছুন`,
    title: (title: string) => `“${title}” মুছে ফেলবেন?`,
    body: "এটি স্টোরেজ থেকে পিডিএফ, এর কভার ও প্রিভিউ স্থায়ীভাবে মুছে ফেলবে। যেসব প্রোডাক্টের অর্ডার আছে সেগুলো মোছা যায় না — সেগুলো নিষ্ক্রিয় করুন।",
    cancel: "বাতিল",
    delete: "পিডিএফ মুছুন",
  },
  en: {
    aria: (title: string) => `Delete ${title}`,
    title: (title: string) => `Delete “${title}”?`,
    body: "This permanently removes the PDF, its cover and preview from storage. Products with existing orders cannot be deleted — deactivate those instead.",
    cancel: "Cancel",
    delete: "Delete PDF",
  },
} satisfies Record<Locale, unknown>;

export function DeleteProductButton({
  id,
  title,
  locale = "bn",
}: {
  id: string;
  title: string;
  locale?: Locale;
}) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const c = copy[locale];

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <button
          type="button"
          className="grid size-8 place-items-center rounded-lg border border-black/10 text-black/40 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
          aria-label={c.aria(title)}
        >
          <Trash2 className="size-3.5" />
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent className="rounded-2xl">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-display">{c.title(title)}</AlertDialogTitle>
          <AlertDialogDescription>{c.body}</AlertDialogDescription>
        </AlertDialogHeader>
        <form
          action={async (formData) => {
            setPending(true);
            await deleteProductAction(formData);
          }}
        >
          <input type="hidden" name="id" value={id} />
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending}>{c.cancel}</AlertDialogCancel>
            <button
              type="submit"
              disabled={pending}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-red-600 px-4 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
            >
              {pending ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
              {c.delete}
            </button>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
}
