import { NextResponse, type NextRequest } from "next/server";
import { isDevSessionValid } from "@/lib/panel-auth";
import { getAdminStudents } from "@/lib/admin-data";
import { demoStudents } from "@/lib/demo-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";

function escapeCsv(value: unknown) {
  const str = String(value ?? "");
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

export async function GET(request: NextRequest) {
  const valid = await isDevSessionValid();
  if (!valid) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const format = new URL(request.url).searchParams.get("format") === "json" ? "json" : "csv";
  const users = isSupabaseConfigured
    ? (await getAdminStudents()).map((s) => ({
        id: s.id,
        fullName: s.fullName,
        phone: s.phone ?? "",
        department: s.department ?? "",
        email: s.email,
        status: s.isSuspended ? "banned" : "active",
        banReason: s.banReason ?? "",
        purchases: s.purchaseCount,
        createdAt: s.createdAt,
      }))
    : demoStudents.map((s) => ({
        id: s.id,
        fullName: s.fullName,
        phone: s.phone ?? "",
        department: s.department ?? "",
        email: s.email,
        status: s.isSuspended ? "banned" : "active",
        banReason: "",
        purchases: 1,
        createdAt: s.createdAt,
      }));

  if (format === "json") {
    return new NextResponse(JSON.stringify(users, null, 2), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": 'attachment; filename="diploma-hunters-users.json"',
      },
    });
  }

  const header = "id,fullName,phone,department,email,status,banReason,purchases,createdAt";
  const body = users
    .map((u) =>
      [u.id, u.fullName, u.phone, u.department, u.email, u.status, u.banReason, u.purchases, u.createdAt]
        .map(escapeCsv)
        .join(",")
    )
    .join("\n");

  return new NextResponse(`\uFEFF${header}\n${body}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="diploma-hunters-users.csv"',
    },
  });
}
