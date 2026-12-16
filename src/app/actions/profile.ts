"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { profileSchema } from "@/lib/validation";

export type ProfileState = { success?: string; error?: string; fieldErrors?: Record<string, string[] | undefined> };

export async function updateProfileAction(
  _prev: ProfileState | undefined,
  formData: FormData
): Promise<ProfileState> {
  const auth = await requireUser("/dashboard/settings");
  const parsed = profileSchema.safeParse({
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
  });

  if (!parsed.success) {
    return {
      error: "অনুগ্রহ করে সঠিক তথ্য দিন।",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: parsed.data.fullName,
    })
    .eq("id", auth.user.id);

  if (error) {
    return { error: "প্রোফাইল সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।" };
  }

  revalidatePath("/dashboard", "layout");
  return { success: "প্রোফাইল সফলভাবে আপডেট হয়েছে।" };
}
