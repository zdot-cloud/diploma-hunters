"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { clearSessionVersionCookie, enforceSingleDeviceOnLogin } from "@/lib/device-lock";
import { getRequestOrigin, safeNextPath } from "@/lib/server-utils";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  signInSchema,
  signUpSchema,
} from "@/lib/validation";

export type AuthState = {
  error?: string;
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

const NOT_CONFIGURED =
  "সিস্টেম কনফিগার করা হয়নি। Supabase কী যুক্ত করে আবার চেষ্টা করুন।";

function phoneToInternalEmail(phone: string) {
  return `${phone}@phone.diplomahunters.local`;
}

export async function signUpAction(
  _prev: AuthState | undefined,
  formData: FormData
): Promise<AuthState> {
  if (!isSupabaseConfigured) return { error: NOT_CONFIGURED };

  const parsed = signUpSchema.safeParse({
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    department: formData.get("department"),
    password: formData.get("password"),
    agreedTerms: formData.get("agreedTerms") === "on" || formData.get("agreedTerms") === "true",
  });
  if (!parsed.success) {
    return {
      error: "অনুগ্রহ করে সব ঘর সঠিকভাবে পূরণ করুন।",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { fullName, phone, department, password } = parsed.data;
  const internalEmail = phoneToInternalEmail(phone);
  const next = safeNextPath(formData.get("next") as string, "/dashboard");
  const supabase = await createSupabaseServerClient();

  let createdUserId: string | null = null;
  try {
    const admin = createSupabaseAdminClient();
    const { data: created, error: createErr } = await admin.auth.admin.createUser({
      email: internalEmail,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: fullName,
        phone,
        department,
      },
    });
    if (createErr) {
      if (/already|registered|exists|duplicate/i.test(createErr.message)) {
        return { error: "এই মোবাইল নাম্বার দিয়ে আগেই অ্যাকাউন্ট খোলা আছে। লগইন করুন।" };
      }
      return { error: createErr.message };
    }
    createdUserId = created.user?.id ?? null;

    if (createdUserId) {
      try {
        const profileUpdate: Record<string, unknown> = {
          full_name: fullName,
          phone,
          department,
          agreed_terms: true,
        };
        const { error: profErr } = await admin
          .from("profiles")
          .update(profileUpdate)
          .eq("id", createdUserId);
        if (profErr && profErr.code === "42703") {
          await admin
            .from("profiles")
            .update({ full_name: fullName, phone })
            .eq("id", createdUserId);
        }
      } catch {
        // profile row already created by auth trigger; continue to login
      }
    }
  } catch {
    if (!createdUserId) {
      const { data, error } = await supabase.auth.signUp({
        email: internalEmail,
        password,
        options: {
          data: { full_name: fullName, phone, department },
        },
      });
      if (error) {
        if (/already|registered|exists|duplicate/i.test(error.message)) {
          return { error: "এই মোবাইল নাম্বার দিয়ে আগেই অ্যাকাউন্ট খোলা আছে। লগইন করুন।" };
        }
        return { error: error.message };
      }
      createdUserId = data.user?.id ?? null;
    }
  }

  const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
    email: internalEmail,
    password,
  });

  if (signInError) {
    return {
      message: "অ্যাকাউন্ট তৈরি হয়েছে। এখন আপনার মোবাইল নাম্বার ও পাসওয়ার্ড দিয়ে লগইন করুন।",
    };
  }

  if (signInData.user) {
    const check = await enforceSingleDeviceOnLogin(signInData.user.id);
    if (check.error) {
      await supabase.auth.signOut({ scope: "local" });
      await clearSessionVersionCookie();
      return { error: check.error };
    }
    if (check.banned) {
      await supabase.auth.signOut({ scope: "local" });
      await clearSessionVersionCookie();
      redirect("/suspended?reason=device");
    }
  }

  redirect(next);
}

export async function signInAction(
  _prev: AuthState | undefined,
  formData: FormData
): Promise<AuthState> {
  if (!isSupabaseConfigured) return { error: NOT_CONFIGURED };

  const parsed = signInSchema.safeParse({
    phone: formData.get("phone"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return {
      error: "সঠিক মোবাইল নাম্বার এবং পাসওয়ার্ড দিন।",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const internalEmail = phoneToInternalEmail(parsed.data.phone);
  const supabase = await createSupabaseServerClient();
  const { data: signInData, error } = await supabase.auth.signInWithPassword({
    email: internalEmail,
    password: parsed.data.password,
  });

  if (error) {
    return { error: "মোবাইল নাম্বার বা পাসওয়ার্ড সঠিক নয়।" };
  }

  if (signInData.user) {
    const check = await enforceSingleDeviceOnLogin(signInData.user.id);
    if (check.error) {
      await supabase.auth.signOut({ scope: "local" });
      await clearSessionVersionCookie();
      return { error: check.error };
    }
    if (check.banned) {
      await supabase.auth.signOut({ scope: "local" });
      await clearSessionVersionCookie();
      redirect("/suspended?reason=device");
    }
  }

  redirect(safeNextPath(formData.get("next") as string, "/dashboard"));
}

export async function signOutAction() {
  if (isSupabaseConfigured) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut({ scope: "local" });
  }
  await clearSessionVersionCookie();
  revalidatePath("/", "layout");
  redirect("/");
}

export async function forgotPasswordAction(
  _prev: AuthState | undefined,
  formData: FormData
): Promise<AuthState> {
  if (!isSupabaseConfigured) return { error: NOT_CONFIGURED };

  const parsed = forgotPasswordSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { error: "Enter a valid email address." };
  }

  const supabase = await createSupabaseServerClient();
  const origin = await getRequestOrigin();
  await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${origin}/auth/callback?next=/reset-password`,
  });

  return {
    message:
      "If an account exists for that email, a password reset link is on its way. Check your inbox and spam folder.",
  };
}

export async function resetPasswordAction(
  _prev: AuthState | undefined,
  formData: FormData
): Promise<AuthState> {
  if (!isSupabaseConfigured) return { error: NOT_CONFIGURED };

  const parsed = resetPasswordSchema.safeParse({
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
    return {
      error: "Please fix the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Your reset link has expired. Request a new password reset email." };
  }

  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) return { error: error.message };

  redirect("/dashboard?password=updated");
}

export async function changeStudentPasswordAction(
  _prev: AuthState | undefined,
  formData: FormData
): Promise<AuthState> {
  const newPassword = String(formData.get("newPassword") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (newPassword.length < 6) {
    return { error: "নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।" };
  }
  if (newPassword !== confirmPassword) {
    return { error: "নতুন পাসওয়ার্ড দুটি মেলেনি।" };
  }

  if (!isSupabaseConfigured) {
    return {
      message: "পাসওয়ার্ড পরিবর্তনের অনুরোধ গৃহীত হয়েছে (ডেমো মোড)।",
    };
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "পাসওয়ার্ড পরিবর্তন করতে আগে লগ ইন করুন।" };
  }

  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) {
    return { error: error.message };
  }

  return { message: "আপনার পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে।" };
}
