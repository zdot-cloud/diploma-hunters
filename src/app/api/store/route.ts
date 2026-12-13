import { NextResponse } from "next/server";
import { DIPLOMA_DEPARTMENTS, slugifyTitle } from "@/data/pdfs";
import {
  createDefaultDb,
  deleteUploadedPdf,
  readLocalDb,
  writeLocalDb,
} from "@/lib/localDb";
import {
  BookProduct,
  OrderBookItem,
  OrderRecord,
  PaymentMethod,
  UserAccount,
} from "@/types/store";

function createSessionId(): string {
  return `sess_${Math.random().toString(36).slice(2, 10)}`;
}

function upsertUserList(
  list: UserAccount[],
  account: UserAccount
): UserAccount[] {
  const exists = list.some(
    (u) => u.email.toLowerCase() === account.email.toLowerCase()
  );
  if (exists) {
    return list.map((u) =>
      u.email.toLowerCase() === account.email.toLowerCase()
        ? {
            ...u,
            fullName: account.fullName || u.fullName,
            phone: account.phone || u.phone,
            department: account.department || u.department,
            activeSessionId: account.activeSessionId,
          }
        : u
    );
  }
  return [account, ...list];
}

export async function GET() {
  const db = readLocalDb();
  return NextResponse.json(db, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, payload } = body as {
      action: string;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      payload?: any;
    };

    const db = readLocalDb();

    switch (action) {
      case "loginWithGoogle": {
        const cleanEmail = String(payload?.email || "student.google@gmail.com")
          .trim()
          .toLowerCase();
        const cleanName = String(payload?.name || "Google শিক্ষার্থী").trim();
        const cleanDept = String(
          payload?.department || DIPLOMA_DEPARTMENTS[0]
        ).trim();

        const existing = db.users.find(
          (u) => u.email.toLowerCase() === cleanEmail
        );
        const account: UserAccount = existing
          ? {
              ...existing,
              department: existing.department || cleanDept,
              activeSessionId: createSessionId(),
            }
          : {
              id: `usr_g_${Date.now()}`,
              fullName: cleanName,
              email: cleanEmail,
              phone: "দেওয়া হয়নি",
              department: cleanDept,
              provider: "google",
              role: "customer",
              isBanned: false,
              activeSessionId: createSessionId(),
              joinedAt: new Date().toISOString(),
            };

        db.users = upsertUserList(db.users, account);
        writeLocalDb(db);
        return NextResponse.json({ ok: true, db, account });
      }

      case "loginWithEmail": {
        const cleanEmail = String(payload?.email || "")
          .trim()
          .toLowerCase();
        const cleanName = payload?.fullName
          ? String(payload.fullName).trim()
          : undefined;
        const cleanPhone = payload?.phone
          ? String(payload.phone).trim()
          : undefined;
        const cleanDept = payload?.department
          ? String(payload.department).trim()
          : DIPLOMA_DEPARTMENTS[0];

        const existing = db.users.find(
          (u) => u.email.toLowerCase() === cleanEmail
        );
        const account: UserAccount = existing
          ? {
              ...existing,
              fullName: cleanName || existing.fullName,
              phone: cleanPhone || existing.phone,
              department: payload?.department
                ? cleanDept
                : existing.department,
              activeSessionId: createSessionId(),
            }
          : {
              id: `usr_${Date.now()}`,
              fullName: cleanName || "শিক্ষার্থী",
              email: cleanEmail,
              phone: cleanPhone || "দেওয়া হয়নি",
              department: cleanDept,
              provider: "email",
              role: "customer",
              isBanned: false,
              activeSessionId: createSessionId(),
              joinedAt: new Date().toISOString(),
            };

        db.users = upsertUserList(db.users, account);
        writeLocalDb(db);
        return NextResponse.json({ ok: true, db, account });
      }

      case "submitOrder": {
        const buyerEmail = String(payload?.buyerEmail || "")
          .trim()
          .toLowerCase();
        const existingUser = db.users.find(
          (u) => u.email.toLowerCase() === buyerEmail
        );
        if (existingUser?.isBanned) {
          return NextResponse.json(
            { ok: false, error: "আপনার অ্যাকাউন্ট ব্যান করা হয়েছে।" },
            { status: 403 }
          );
        }

        const normalizedTrx = String(payload?.trxId || "")
          .trim()
          .toUpperCase();
        if (normalizedTrx.length < 5) {
          return NextResponse.json(
            { ok: false, error: "সঠিক Transaction ID (TrxID) লিখুন।" },
            { status: 400 }
          );
        }

        const duplicate = db.orders.some(
          (o) =>
            o.trxId.toUpperCase() === normalizedTrx && o.status !== "rejected"
        );
        if (duplicate) {
          return NextResponse.json(
            { ok: false, error: "এই TrxID দিয়ে আগেই অর্ডার করা হয়েছে।" },
            { status: 409 }
          );
        }

        const items: OrderBookItem[] = Array.isArray(payload?.items)
          ? payload.items
          : [];
        if (items.length === 0) {
          return NextResponse.json(
            { ok: false, error: "অর্ডারে কোনো বই পাওয়া যায়নি।" },
            { status: 400 }
          );
        }

        const buyerName = String(payload?.buyerName || "").trim();
        const buyerPhone = String(payload?.buyerPhone || "").trim();
        const buyerDepartment = String(
          payload?.buyerDepartment || DIPLOMA_DEPARTMENTS[0]
        ).trim();

        const account: UserAccount = existingUser
          ? {
              ...existingUser,
              fullName: buyerName || existingUser.fullName,
              phone: buyerPhone || existingUser.phone,
              department: buyerDepartment || existingUser.department,
            }
          : {
              id: `usr_${Date.now()}`,
              fullName: buyerName,
              email: buyerEmail,
              phone: buyerPhone,
              department: buyerDepartment,
              provider: "email",
              role: "customer",
              isBanned: false,
              activeSessionId: createSessionId(),
              joinedAt: new Date().toISOString(),
            };

        const totalAmount = items.reduce(
          (sum, it) => sum + (Number(it.priceBdt) || 0),
          0
        );
        const combinedTitle =
          items.length === 1
            ? items[0].bookTitle
            : `${items[0].bookTitle} + আরও ${items.length - 1}টি বই`;

        const newOrder: OrderRecord = {
          id: `ord-${Date.now()}`,
          orderCode: `DH-${Math.floor(1000 + Math.random() * 9000)}`,
          userId: account.id,
          userName: account.fullName,
          userEmail: account.email,
          userPhone: account.phone,
          items,
          bookIds: items.map((i) => i.bookId),
          bookTitle: combinedTitle,
          amountBdt: totalAmount,
          paymentMethod: (payload?.paymentMethod as PaymentMethod) || "bkash",
          senderNumber: String(payload?.senderNumber || "").trim(),
          trxId: normalizedTrx,
          note: payload?.note ? String(payload.note).trim() : undefined,
          status: "pending",
          createdAt: new Date().toISOString(),
        };

        db.users = upsertUserList(db.users, account);
        db.orders = [newOrder, ...db.orders];
        writeLocalDb(db);
        return NextResponse.json({ ok: true, db, order: newOrder, account });
      }

      case "approveOrder": {
        const orderId = String(payload?.orderId || "");
        db.orders = db.orders.map((o) =>
          o.id === orderId
            ? { ...o, status: "approved", rejectionReason: undefined }
            : o
        );
        writeLocalDb(db);
        return NextResponse.json({ ok: true, db });
      }

      case "rejectOrder": {
        const orderId = String(payload?.orderId || "");
        const reason =
          String(payload?.reason || "").trim() ||
          "সঠিক TrxID বা টাকার পরিমাণ মেলেনি।";
        db.orders = db.orders.map((o) =>
          o.id === orderId
            ? { ...o, status: "rejected", rejectionReason: reason }
            : o
        );
        writeLocalDb(db);
        return NextResponse.json({ ok: true, db });
      }

      case "toggleBanUser": {
        const userId = String(payload?.userId || "");
        db.users = db.users.map((u) =>
          u.id === userId ? { ...u, isBanned: !u.isBanned } : u
        );
        writeLocalDb(db);
        return NextResponse.json({ ok: true, db });
      }

      case "toggleUserRole": {
        const userId = String(payload?.userId || "");
        db.users = db.users.map((u) =>
          u.id === userId
            ? { ...u, role: u.role === "admin" ? "customer" : "admin" }
            : u
        );
        writeLocalDb(db);
        return NextResponse.json({ ok: true, db });
      }

      case "deleteUser": {
        const userId = String(payload?.userId || "");
        db.users = db.users.filter((u) => u.id !== userId);
        writeLocalDb(db);
        return NextResponse.json({ ok: true, db });
      }

      case "addBook": {
        const existingSlugs = new Set(db.books.map((b) => b.slug));
        const rawShort = String(
          payload?.shortTitle || payload?.title || ""
        ).trim();
        let slug = slugifyTitle(rawShort);
        if (existingSlugs.has(slug)) {
          slug = `${slug}-${Date.now().toString().slice(-4)}`;
        }
        const topics: string[] = Array.isArray(payload?.topics)
          ? payload.topics
          : [];
        const newBook: BookProduct = {
          id: payload?.id ? String(payload.id) : `book-${Date.now()}`,
          slug,
          title: String(payload?.title || "").trim(),
          shortTitle: rawShort,
          subtitle: String(
            payload?.subtitle || "১ম সেমিস্টার সাজেশন ও হ্যান্ডনোটস।"
          ).trim(),
          subjectCode: String(payload?.subjectCode || "25900").trim(),
          priceBdt: Number(payload?.priceBdt) || 100,
          totalPages: Number(payload?.totalPages) || 40,
          coverColor: String(payload?.coverColor || "#0B1628"),
          coverImageUrl: payload?.coverImageUrl || undefined,
          pdfFileName: payload?.pdfFileName || undefined,
          hasUploadedPdf: Boolean(payload?.hasUploadedPdf),
          topics:
            topics.length > 0
              ? topics
              : ["১ম সেমিস্টার সম্পূর্ণ সাজেশন ও সমাধান"],
          pages: [
            {
              pageNumber: 1,
              heading: String(payload?.title || "").trim(),
              subheading: `১ম সেমিস্টার • বিষয় কোড: ${String(
                payload?.subjectCode || "25900"
              ).trim()}`,
              lines: [
                String(
                  payload?.subtitle ||
                    "Diploma Hunters (@Diplomahunters) — ১ম সেমিস্টার PDF নোটস।"
                ).trim(),
                ...topics.map((t, i) => `${i + 1}. ${t}`),
              ],
            },
          ],
        };
        db.books = [newBook, ...db.books];
        writeLocalDb(db);
        return NextResponse.json({ ok: true, db, book: newBook });
      }

      case "updateBook": {
        const bookId = String(payload?.bookId || "");
        const input = payload?.input || {};
        db.books = db.books.map((b) =>
          b.id === bookId
            ? {
                ...b,
                title:
                  input.title !== undefined ? String(input.title).trim() : b.title,
                shortTitle:
                  input.shortTitle !== undefined
                    ? String(input.shortTitle).trim()
                    : b.shortTitle,
                subtitle:
                  input.subtitle !== undefined
                    ? String(input.subtitle).trim()
                    : b.subtitle,
                subjectCode:
                  input.subjectCode !== undefined
                    ? String(input.subjectCode).trim()
                    : b.subjectCode,
                priceBdt:
                  input.priceBdt !== undefined
                    ? Number(input.priceBdt) || b.priceBdt
                    : b.priceBdt,
                totalPages:
                  input.totalPages !== undefined
                    ? Number(input.totalPages) || b.totalPages
                    : b.totalPages,
                topics: Array.isArray(input.topics) ? input.topics : b.topics,
                coverImageUrl:
                  input.coverImageUrl !== undefined
                    ? input.coverImageUrl
                    : b.coverImageUrl,
                pdfFileName:
                  input.pdfFileName !== undefined
                    ? input.pdfFileName
                    : b.pdfFileName,
                hasUploadedPdf:
                  input.hasUploadedPdf !== undefined
                    ? Boolean(input.hasUploadedPdf)
                    : b.hasUploadedPdf,
              }
            : b
        );
        writeLocalDb(db);
        return NextResponse.json({ ok: true, db });
      }

      case "deleteBook": {
        const bookId = String(payload?.bookId || "");
        deleteUploadedPdf(bookId);
        db.books = db.books.filter((b) => b.id !== bookId);
        writeLocalDb(db);
        return NextResponse.json({ ok: true, db });
      }

      case "updatePaymentSettings": {
        db.paymentSettings = {
          ...db.paymentSettings,
          ...(payload || {}),
        };
        writeLocalDb(db);
        return NextResponse.json({ ok: true, db });
      }

      case "setSiteOffline": {
        db.siteControl = {
          ...db.siteControl,
          isOffline: Boolean(payload?.offline),
          offlineMessage:
            payload?.message !== undefined
              ? String(payload.message)
              : db.siteControl.offlineMessage,
        };
        writeLocalDb(db);
        return NextResponse.json({ ok: true, db });
      }

      case "updateAdminCredentials": {
        const nextEmail = String(payload?.email || "").trim().toLowerCase();
        const nextPass = String(payload?.password || "").trim();
        if (nextEmail || nextPass) {
          db.siteControl = {
            ...db.siteControl,
            adminEmail: nextEmail || db.siteControl.adminEmail,
            adminPassword: nextPass || db.siteControl.adminPassword,
          };
          writeLocalDb(db);
        }
        return NextResponse.json({ ok: true, db });
      }

      case "changeStudentPassword": {
        const email = String(payload?.email || "")
          .trim()
          .toLowerCase();
        const newPassword = String(payload?.newPassword || "").trim();
        if (!email || newPassword.length < 6) {
          return NextResponse.json(
            { ok: false, error: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।" },
            { status: 400 }
          );
        }
        return NextResponse.json({ ok: true, db });
      }

      case "updateDevCredentials": {
        const nextEmail = String(payload?.email || "").trim().toLowerCase();
        const nextPass = String(payload?.password || "").trim();
        if (nextEmail || nextPass) {
          db.siteControl = {
            ...db.siteControl,
            devEmail: nextEmail || db.siteControl.devEmail,
            devPassword: nextPass || db.siteControl.devPassword,
          };
          writeLocalDb(db);
        }
        return NextResponse.json({ ok: true, db });
      }

      case "resetAllData": {
        const fresh = createDefaultDb();
        writeLocalDb(fresh);
        return NextResponse.json({ ok: true, db: fresh });
      }

      default:
        return NextResponse.json(
          { ok: false, error: "Unknown action" },
          { status: 400 }
        );
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "সার্ভারে সমস্যা হয়েছে।" },
      { status: 500 }
    );
  }
}
