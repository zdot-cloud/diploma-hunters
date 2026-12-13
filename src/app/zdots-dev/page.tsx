"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Ban,
  BookOpen,
  CheckCircle2,
  Clock,
  Crown,
  Download,
  Eye,
  EyeOff,
  FileJson,
  FileText,
  ImagePlus,
  KeyRound,
  Lock,
  Mail,
  Pencil,
  Plus,
  Power,
  PowerOff,
  RotateCcw,
  Save,
  ShieldCheck,
  Terminal,
  Trash2,
  Unlock,
  Users,
  Wallet,
  X,
  XCircle,
} from "lucide-react";
import { CustomModal } from "@/components/CustomModal";
import { useStore } from "@/context/StoreContext";
import { formatBdt } from "@/data/pdfs";
import { downloadBookPdfForAdmin } from "@/lib/pdfDownload";
import { BookProduct, OrderRecord, UserAccount } from "@/types/store";

type DevTab = "orders" | "books" | "users" | "system";

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("read failed"));
    reader.readAsDataURL(file);
  });
}

async function uploadFileToLocalBackend(
  file: File,
  kind: "cover" | "pdf",
  bookId: string
): Promise<{ ok: boolean; url?: string; fileName?: string }> {
  try {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("kind", kind);
    fd.append("bookId", bookId);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Static export (GitHub Pages) fallback below
  }
  if (kind === "cover") {
    try {
      const dataUrl = await readFileAsDataUrl(file);
      return { ok: true, url: dataUrl, fileName: file.name };
    } catch {
      return { ok: false };
    }
  }
  return { ok: true, fileName: file.name };
}

export default function ZdotsDevConsolePage() {
  const {
    users,
    books,
    orders,
    siteControl,
    paymentSettings,
    approveOrder,
    rejectOrder,
    toggleBanUser,
    toggleUserRole,
    deleteUser,
    addBook,
    updateBook,
    deleteBook,
    updatePaymentSettings,
    setSiteOffline,
    updateDevCredentials,
    unlockAllBooksForCurrentSession,
    resetAllData,
    exportNonPaymentSnapshotJson,
  } = useStore();

  const [authenticated, setAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [showNewDevPw, setShowNewDevPw] = useState(false);
  const [loginError, setLoginError] = useState(false);

  const [tab, setTab] = useState<DevTab>("orders");

  // System & Payment Form
  const [offlineMsg, setOfflineMsg] = useState(siteControl.offlineMessage);
  const [bkashNumber, setBkashNumber] = useState(paymentSettings.bkashNumber);
  const [nagadNumber, setNagadNumber] = useState(paymentSettings.nagadNumber);
  const [instruction, setInstruction] = useState(paymentSettings.instruction);
  const [newDevEmail, setNewDevEmail] = useState(siteControl.devEmail);
  const [newDevPassword, setNewDevPassword] = useState("");
  const [systemNotice, setSystemNotice] = useState<string | null>(null);

  // Add / Edit Book Form
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [bookTitle, setBookTitle] = useState("");
  const [bookShortTitle, setBookShortTitle] = useState("");
  const [bookCode, setBookCode] = useState("");
  const [bookPrice, setBookPrice] = useState("150");
  const [bookPages, setBookPages] = useState("50");
  const [bookSubtitle, setBookSubtitle] = useState("");
  const [bookTopics, setBookTopics] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState<string | undefined>(
    undefined
  );
  const [pendingCoverFile, setPendingCoverFile] = useState<File | null>(null);
  const [pdfFileName, setPdfFileName] = useState<string | undefined>(undefined);
  const [pendingPdfFile, setPendingPdfFile] = useState<File | null>(null);
  const [bookSavedMsg, setBookSavedMsg] = useState<string | null>(null);

  // Custom Modals
  const [confirmOfflineModal, setConfirmOfflineModal] = useState(false);
  const [confirmResetModal, setConfirmResetModal] = useState(false);
  const [rejectTarget, setRejectTarget] = useState<OrderRecord | null>(null);
  const [banTarget, setBanTarget] = useState<UserAccount | null>(null);
  const [deleteBookTarget, setDeleteBookTarget] = useState<BookProduct | null>(
    null
  );
  const [deleteUserTarget, setDeleteUserTarget] = useState<UserAccount | null>(
    null
  );
  const [infoModalText, setInfoModalText] = useState<string | null>(null);

  const handleDevLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      loginEmail.trim().toLowerCase() === siteControl.devEmail.toLowerCase() &&
      loginPassword.trim() === siteControl.devPassword
    ) {
      setAuthenticated(true);
      setLoginError(false);
      // Developer automatically gets access to all books without buying
      unlockAllBooksForCurrentSession();
    } else {
      setLoginError(true);
    }
  };

  if (!authenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#060D18] px-4 text-white">
        <div className="w-full max-w-sm rounded-2xl border border-[#F5A623]/30 bg-[#0B1628] p-6 shadow-2xl">
          <div className="flex items-center gap-2.5 text-[#F5A623]">
            <Terminal className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Zdots Developer Panel
            </span>
          </div>
          <h1 className="font-heading mt-3 text-xl font-bold text-white">
            ডেভেলপার লগইন
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            ডেভেলপার ইমেইল ও পাসওয়ার্ড দিয়ে প্রবেশ করুন।
          </p>

          <form onSubmit={handleDevLogin} className="mt-5 space-y-3.5">
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => {
                  setLoginEmail(e.target.value);
                  setLoginError(false);
                }}
                placeholder="আপনার ইমেইল"
                className="min-h-[46px] w-full rounded-xl border border-white/15 bg-[#14233C] pr-3.5 pl-10 text-sm text-white outline-none focus:border-[#F5A623]"
              />
            </div>

            <div className="relative">
              <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type={showLoginPw ? "text" : "password"}
                required
                value={loginPassword}
                onChange={(e) => {
                  setLoginPassword(e.target.value);
                  setLoginError(false);
                }}
                placeholder="••••••••"
                className="min-h-[46px] w-full rounded-xl border border-white/15 bg-[#14233C] pr-10 pl-10 text-sm text-white outline-none focus:border-[#F5A623]"
              />
              <button
                type="button"
                onClick={() => setShowLoginPw((v) => !v)}
                aria-label={
                  showLoginPw ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"
                }
                className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400"
              >
                {showLoginPw ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            {loginError && (
              <p className="text-xs font-bold text-red-400">
                ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5A623] text-sm font-bold text-[#0B1628]"
            >
              <Lock className="h-4 w-4" />
              <span>লগইন করুন</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  const pendingOrders = orders.filter((o) => o.status === "pending");
  const approvedOrders = orders.filter((o) => o.status === "approved");
  const totalRevenue = approvedOrders.reduce((sum, o) => sum + o.amountBdt, 0);

  const userStats = users.map((u) => {
    const userApprovedOrders = approvedOrders.filter(
      (o) =>
        o.userId === u.id ||
        o.userEmail.toLowerCase() === u.email.toLowerCase()
    );
    const totalSpent = userApprovedOrders.reduce(
      (sum, o) => sum + o.amountBdt,
      0
    );
    const booksCount = userApprovedOrders.reduce(
      (sum, o) => sum + (Array.isArray(o.bookIds) ? o.bookIds.length : 1),
      0
    );
    return { ...u, booksCount, totalSpent };
  });

  const resetBookForm = () => {
    setEditingBookId(null);
    setBookTitle("");
    setBookShortTitle("");
    setBookCode("");
    setBookPrice("150");
    setBookPages("50");
    setBookSubtitle("");
    setBookTopics("");
    setCoverImageUrl(undefined);
    setPendingCoverFile(null);
    setPdfFileName(undefined);
    setPendingPdfFile(null);
  };

  const handleStartEditBook = (book: BookProduct) => {
    setEditingBookId(book.id);
    setBookTitle(book.title);
    setBookShortTitle(book.shortTitle);
    setBookCode(book.subjectCode);
    setBookPrice(String(book.priceBdt));
    setBookPages(String(book.totalPages));
    setBookSubtitle(book.subtitle);
    setBookTopics(book.topics.join("\n"));
    setCoverImageUrl(book.coverImageUrl);
    setPendingCoverFile(null);
    setPdfFileName(book.pdfFileName);
    setPendingPdfFile(null);
  };

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPendingCoverFile(file);
    setCoverImageUrl(URL.createObjectURL(file));
  };

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPdfFileName(file.name);
    setPendingPdfFile(file);
  };

  const handleSaveBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitle.trim()) return;
    const topicsList = bookTopics
      .split("\n")
      .map((t) => t.trim())
      .filter(Boolean);

    const targetBookId = editingBookId || `book-${Date.now()}`;
    let finalCoverUrl = coverImageUrl;
    let uploadedPdf = false;

    if (pendingCoverFile) {
      const up = await uploadFileToLocalBackend(
        pendingCoverFile,
        "cover",
        targetBookId
      );
      if (up.ok && up.url) finalCoverUrl = up.url;
    }

    if (pendingPdfFile) {
      const up = await uploadFileToLocalBackend(
        pendingPdfFile,
        "pdf",
        targetBookId
      );
      if (up.ok) uploadedPdf = true;
    }

    const payload = {
      id: targetBookId,
      title: bookTitle,
      shortTitle: bookShortTitle || bookTitle,
      subjectCode: bookCode || "25900",
      priceBdt: Number(bookPrice) || 100,
      totalPages: Number(bookPages) || 40,
      subtitle: bookSubtitle || "১ম সেমিস্টার সাজেশন ও হ্যান্ডনোটস।",
      topics: topicsList,
      coverImageUrl: finalCoverUrl,
      pdfFileName,
      hasUploadedPdf: uploadedPdf || undefined,
    };

    if (editingBookId) {
      await updateBook(editingBookId, payload);
      setBookSavedMsg("বই আপডেট হয়েছে।");
    } else {
      await addBook({ ...payload, hasUploadedPdf: uploadedPdf });
      setBookSavedMsg("নতুন বই যোগ হয়েছে।");
    }
    resetBookForm();
    setTimeout(() => setBookSavedMsg(null), 2500);
  };

  const handleDownloadBackup = () => {
    const json = exportNonPaymentSnapshotJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `zdots-dev-backup-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="min-h-screen bg-[#060D18] text-slate-100">
      {/* Top Dev Header */}
      <header className="sticky top-0 z-40 border-b border-[#F5A623]/25 bg-[#0B1628]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5A623] text-[#0B1628]">
              <Terminal className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="font-heading text-base font-bold text-white">
                Zdots <span className="text-[#F5A623]">Developer Panel</span>
              </p>
              <p className="text-[11px] text-slate-400">
                সম্পূর্ণ সিস্টেম, পেমেন্ট, বই ও ইউজার কন্ট্রোল
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex min-h-[38px] items-center rounded-lg border border-white/15 bg-[#14233C] px-3 text-xs font-bold text-white"
            >
              ওয়েবসাইট
            </Link>
            <button
              type="button"
              onClick={() => setAuthenticated(false)}
              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-white/10 px-3 text-xs font-bold text-slate-200"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>লগআউট</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {/* MASTER WEBSITE KILL-SWITCH */}
        <section
          className={`rounded-2xl border p-4 sm:p-5 ${
            siteControl.isOffline
              ? "border-red-500/50 bg-red-950/40"
              : "border-emerald-500/35 bg-emerald-950/30"
          }`}
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div
                className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  siteControl.isOffline
                    ? "bg-red-500/20 text-red-400"
                    : "bg-emerald-500/20 text-emerald-400"
                }`}
              >
                {siteControl.isOffline ? (
                  <PowerOff className="h-5 w-5" />
                ) : (
                  <Power className="h-5 w-5" />
                )}
              </div>
              <div>
                <p className="font-heading text-base font-bold text-white">
                  ওয়েবসাইট স্ট্যাটাস:{" "}
                  <span
                    className={
                      siteControl.isOffline
                        ? "text-red-400"
                        : "text-emerald-400"
                    }
                  >
                    {siteControl.isOffline
                      ? "বন্ধ আছে (OFFLINE)"
                      : "চালু আছে (LIVE)"}
                  </span>
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  কোনো সমস্যা হলে এখান থেকে এক ক্লিকে পুরো ওয়েবসাইট বন্ধ বা চালু
                  করতে পারবেন।
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setConfirmOfflineModal(true)}
              className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-xs font-bold sm:text-sm ${
                siteControl.isOffline
                  ? "bg-emerald-500 text-[#0B1628]"
                  : "bg-red-600 text-white"
              }`}
            >
              {siteControl.isOffline ? (
                <>
                  <Power className="h-4 w-4" />
                  <span>ওয়েবসাইট চালু করুন</span>
                </>
              ) : (
                <>
                  <PowerOff className="h-4 w-4" />
                  <span>পুরো ওয়েবসাইট বন্ধ করুন</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Full Metrics */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-[#0B1628] p-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>মোট ইউজার</span>
              <Users className="h-4 w-4 text-[#F5A623]" />
            </div>
            <p className="font-heading mt-1 text-2xl font-bold text-white">
              {users.length}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0B1628] p-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>মোট বিক্রি</span>
              <Wallet className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="font-heading mt-1 text-2xl font-bold text-white">
              {formatBdt(totalRevenue)}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0B1628] p-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>পেন্ডিং অর্ডার</span>
              <Clock className="h-4 w-4 text-amber-400" />
            </div>
            <p className="font-heading mt-1 text-2xl font-bold text-white">
              {pendingOrders.length}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0B1628] p-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>মোট বই / PDF</span>
              <BookOpen className="h-4 w-4 text-sky-400" />
            </div>
            <p className="font-heading mt-1 text-2xl font-bold text-white">
              {books.length}
            </p>
          </div>
        </div>

        {/* Full Access Tabs */}
        <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {(
            [
              {
                id: "orders",
                label: `পেমেন্ট ও অর্ডার (${pendingOrders.length})`,
              },
              { id: "books", label: `বই, কভার ও PDF (${books.length})` },
              { id: "users", label: `ইউজার ও ব্যান (${users.length})` },
              { id: "system", label: "সিস্টেম ও সেটিংস" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`min-h-[42px] rounded-xl px-4 text-xs font-bold sm:text-sm ${
                tab === t.id
                  ? "bg-[#F5A623] text-[#0B1628]"
                  : "border border-white/10 bg-[#0B1628] text-slate-300"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 1: ORDERS & PAYMENTS */}
        {tab === "orders" && (
          <section className="mt-6 space-y-3">
            {orders.length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-[#0B1628] p-8 text-center text-sm text-slate-400">
                এখনো কোনো পেমেন্ট অর্ডার আসেনি।
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl border border-white/10 bg-[#0B1628] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded bg-[#14233C] px-2 py-0.5 font-bold text-[#F5A623]">
                        {order.orderCode}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 font-bold uppercase ${
                          order.paymentMethod === "bkash"
                            ? "bg-[#E2136E]/20 text-pink-300"
                            : "bg-[#F26522]/20 text-orange-300"
                        }`}
                      >
                        {order.paymentMethod}
                      </span>
                      <span className="font-bold text-white">
                        {formatBdt(order.amountBdt)}
                      </span>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        order.status === "pending"
                          ? "bg-amber-500/20 text-amber-300"
                          : order.status === "approved"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-red-500/20 text-red-300"
                      }`}
                    >
                      {order.status === "pending"
                        ? "পেন্ডিং"
                        : order.status === "approved"
                        ? "অ্যাপ্রুভড"
                        : "বাতিল"}
                    </span>
                  </div>

                  <p className="font-heading mt-2 text-sm font-bold text-white">
                    {order.bookTitle}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    ইউজার: <strong className="text-slate-200">{order.userName}</strong>{" "}
                    ({order.userPhone}) • Sender:{" "}
                    <strong className="text-slate-200">{order.senderNumber}</strong> •
                    TrxID: <strong className="text-[#F5A623]">{order.trxId}</strong>
                  </p>

                  {order.status === "pending" && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void approveOrder(order.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 text-xs font-bold text-[#0B1628]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Approve করুন</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setRejectTarget(order)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 text-xs font-bold text-red-300"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        <span>Reject করুন</span>
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </section>
        )}

        {/* TAB 2: BOOKS + COVER + REAL PDF UPLOAD & DOWNLOAD */}
        {tab === "books" && (
          <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveBook}
              className="space-y-3 rounded-2xl border border-white/10 bg-[#0B1628] p-5 lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-base font-bold text-white">
                  {editingBookId ? "বই এডিট করুন" : "নতুন বই যোগ করুন"}
                </h2>
                {editingBookId && (
                  <button
                    type="button"
                    onClick={resetBookForm}
                    className="inline-flex items-center gap-1 text-xs text-slate-400"
                  >
                    <X className="h-3.5 w-3.5" />
                    বাতিল
                  </button>
                )}
              </div>

              <input
                type="text"
                required
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                placeholder="বইয়ের পুরো নাম *"
                className="min-h-[42px] w-full rounded-xl border border-white/15 bg-[#14233C] px-3 text-sm text-white outline-none focus:border-[#F5A623]"
              />

              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={bookShortTitle}
                  onChange={(e) => setBookShortTitle(e.target.value)}
                  placeholder="সংক্ষিপ্ত নাম"
                  className="min-h-[42px] w-full rounded-xl border border-white/15 bg-[#14233C] px-3 text-sm text-white outline-none"
                />
                <input
                  type="text"
                  value={bookCode}
                  onChange={(e) => setBookCode(e.target.value)}
                  placeholder="বিষয় কোড"
                  className="min-h-[42px] w-full rounded-xl border border-white/15 bg-[#14233C] px-3 text-sm text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="number"
                  required
                  min={1}
                  value={bookPrice}
                  onChange={(e) => setBookPrice(e.target.value)}
                  placeholder="মূল্য (৳)"
                  className="min-h-[42px] w-full rounded-xl border border-white/15 bg-[#14233C] px-3 text-sm text-white outline-none"
                />
                <input
                  type="number"
                  min={1}
                  value={bookPages}
                  onChange={(e) => setBookPages(e.target.value)}
                  placeholder="মোট পেজ"
                  className="min-h-[42px] w-full rounded-xl border border-white/15 bg-[#14233C] px-3 text-sm text-white outline-none"
                />
              </div>

              <label className="flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border border-dashed border-white/20 bg-[#14233C] px-3 text-xs font-semibold text-slate-200">
                <span className="inline-flex items-center gap-2">
                  <ImagePlus className="h-4 w-4 text-[#F5A623]" />
                  {coverImageUrl ? "কভার যুক্ত হয়েছে" : "PDF কভার ছবি আপলোড"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverUpload}
                  className="hidden"
                />
              </label>

              {coverImageUrl && (
                <div className="flex items-center justify-between rounded-lg border border-white/15 bg-[#14233C] p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={coverImageUrl}
                    alt="Cover Preview"
                    className="h-12 w-20 rounded object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setCoverImageUrl(undefined)}
                    className="text-xs font-bold text-red-400"
                  >
                    সরান
                  </button>
                </div>
              )}

              <label className="flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border border-dashed border-white/20 bg-[#14233C] px-3 text-xs font-semibold text-slate-200">
                <span className="inline-flex items-center gap-2 truncate">
                  <FileText className="h-4 w-4 shrink-0 text-[#F5A623]" />
                  <span className="truncate">
                    {pdfFileName ? pdfFileName : "আসল PDF ফাইল আপলোড (.pdf)"}
                  </span>
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handlePdfUpload}
                  className="hidden"
                />
              </label>

              <input
                type="text"
                value={bookSubtitle}
                onChange={(e) => setBookSubtitle(e.target.value)}
                placeholder="সংক্ষিপ্ত বিবরণ"
                className="min-h-[42px] w-full rounded-xl border border-white/15 bg-[#14233C] px-3 text-sm text-white outline-none"
              />

              <textarea
                rows={3}
                value={bookTopics}
                onChange={(e) => setBookTopics(e.target.value)}
                placeholder="টপিক তালিকা (প্রতি লাইনে ১টি)"
                className="w-full rounded-xl border border-white/15 bg-[#14233C] p-3 text-sm text-white outline-none"
              />

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5A623] text-sm font-bold text-[#0B1628]"
              >
                <Plus className="h-4 w-4" />
                <span>{editingBookId ? "আপডেট করুন" : "নতুন বই যোগ করুন"}</span>
              </button>

              {bookSavedMsg && (
                <p className="text-center text-xs font-bold text-emerald-400">
                  {bookSavedMsg}
                </p>
              )}
            </form>

            <div className="space-y-3 lg:col-span-7">
              <div className="flex items-center justify-between rounded-xl border border-[#F5A623]/25 bg-[#0B1628] p-3.5">
                <span className="text-xs font-semibold text-slate-300">
                  ডেভেলপার রিডার অ্যাক্সেস (সব বই অটো-আনলক)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    unlockAllBooksForCurrentSession();
                    setInfoModalText(
                      "বর্তমান ব্রাউজারে সবগুলো বই রিডার টেস্টের জন্য আনলক করা হয়েছে।"
                    );
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#F5A623] px-3 text-xs font-bold text-[#0B1628]"
                >
                  <Unlock className="h-3.5 w-3.5" />
                  <span>সব বই আনলক</span>
                </button>
              </div>

              {books.map((book) => (
                <div
                  key={book.id}
                  className="rounded-xl border border-white/10 bg-[#0B1628] p-4"
                >
                  <p className="text-xs text-[#F5A623]">
                    কোড: {book.subjectCode} • {book.totalPages} পেজ •{" "}
                    {formatBdt(book.priceBdt)}
                    {book.pdfFileName ? ` • PDF: ${book.pdfFileName}` : ""}
                  </p>
                  <p className="font-heading mt-1 text-base font-bold text-white">
                    {book.title}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => void downloadBookPdfForAdmin(book)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#F5A623] px-3 text-xs font-bold text-[#0B1628]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>PDF ডাউনলোড</span>
                    </button>
                    <Link
                      href={`/read/${book.slug}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#14233C] px-3 text-xs font-bold text-white"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>রিডার খুলুন</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleStartEditBook(book)}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-white/15 px-3 text-xs font-bold text-slate-200"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>এডিট</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteBookTarget(book)}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-red-500/30 bg-red-500/10 px-3 text-xs font-bold text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>ডিলিট</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 3: USERS + ROLE + BAN + DELETE */}
        {tab === "users" && (
          <section className="mt-6 space-y-3">
            {userStats.length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-[#0B1628] p-8 text-center text-sm text-slate-400">
                এখনো কোনো রেজিস্টার্ড ইউজার নেই।
              </div>
            ) : (
              userStats.map((u) => (
                <div
                  key={u.id}
                  className={`rounded-xl border p-4 ${
                    u.isBanned
                      ? "border-red-500/40 bg-red-950/30"
                      : "border-white/10 bg-[#0B1628]"
                  }`}
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-heading text-base font-bold text-white">
                          {u.fullName}
                        </p>
                        <span className="rounded bg-[#14233C] px-2 py-0.5 text-[11px] font-bold text-[#F5A623]">
                          {u.role === "admin" ? "Admin" : "Student"}
                        </span>
                        <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-slate-200">
                          {u.provider === "google" ? "Google" : "Email"}
                        </span>
                        {u.isBanned && (
                          <span className="rounded-full bg-red-500/20 px-2 py-0.5 text-[11px] font-bold text-red-300">
                            ব্যানড
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400">
                        ইমেইল: {u.email} • মোবাইল: {u.phone} • ডিপার্টমেন্ট:{" "}
                        {u.department}
                      </p>
                      <p className="text-xs text-slate-300">
                        কেনা বই: <strong>{u.booksCount}টি</strong> • মোট ক্রয়:{" "}
                        <strong className="text-emerald-400">
                          {formatBdt(u.totalSpent)}
                        </strong>
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void toggleUserRole(u.id)}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#F5A623]/30 bg-[#F5A623]/10 px-3 text-xs font-bold text-[#F5A623]"
                      >
                        <Crown className="h-3.5 w-3.5" />
                        <span>
                          {u.role === "admin" ? "Student করুন" : "Admin করুন"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setBanTarget(u)}
                        className={`inline-flex min-h-[38px] items-center gap-1 rounded-lg px-3 text-xs font-bold ${
                          u.isBanned
                            ? "bg-emerald-500 text-[#0B1628]"
                            : "border border-amber-500/30 bg-amber-500/10 text-amber-300"
                        }`}
                      >
                        {u.isBanned ? (
                          <>
                            <ShieldCheck className="h-3.5 w-3.5" />
                            <span>আনব্যান</span>
                          </>
                        ) : (
                          <>
                            <Ban className="h-3.5 w-3.5" />
                            <span>ব্যান</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteUserTarget(u)}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-red-500/30 bg-red-500/10 px-3 text-xs font-bold text-red-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>ডিলিট</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </section>
        )}

        {/* TAB 4: SYSTEM, PAYMENT & CREDENTIALS */}
        {tab === "system" && (
          <section className="mt-6 max-w-xl space-y-4 rounded-2xl border border-white/10 bg-[#0B1628] p-5">
            <h2 className="font-heading text-base font-bold text-white">
              সিস্টেম, পেমেন্ট ও ডেভেলপার লগইন সেটিংস
            </h2>

            <div>
              <label className="block text-xs font-bold text-slate-300">
                ওয়েবসাইট বন্ধ থাকলে যে বার্তা দেখাবে
              </label>
              <textarea
                rows={2}
                value={offlineMsg}
                onChange={(e) => setOfflineMsg(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#14233C] p-3 text-sm text-white outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-300">
                  bKash নম্বর
                </label>
                <input
                  type="text"
                  value={bkashNumber}
                  onChange={(e) => setBkashNumber(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#14233C] px-3.5 text-sm text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300">
                  Nagad নম্বর
                </label>
                <input
                  type="text"
                  value={nagadNumber}
                  onChange={(e) => setNagadNumber(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#14233C] px-3.5 text-sm text-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300">
                চেকআউট নির্দেশনা
              </label>
              <textarea
                rows={2}
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#14233C] p-3 text-sm text-white outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-300">
                  ডেভেলপার ইমেইল
                </label>
                <input
                  type="email"
                  value={newDevEmail}
                  onChange={(e) => setNewDevEmail(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#14233C] px-3.5 text-sm text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300">
                  নতুন ডেভেলপার পাসওয়ার্ড (ঐচ্ছিক)
                </label>
                <div className="relative mt-1.5">
                  <input
                    type={showNewDevPw ? "text" : "password"}
                    value={newDevPassword}
                    onChange={(e) => setNewDevPassword(e.target.value)}
                    placeholder="পরিবর্তন করতে চাইলে লিখুন"
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#14233C] pr-10 pl-3.5 text-sm text-white outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewDevPw((v) => !v)}
                    aria-label={
                      showNewDevPw ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"
                    }
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400"
                  >
                    {showNewDevPw ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={async () => {
                await setSiteOffline(siteControl.isOffline, offlineMsg);
                await updatePaymentSettings({
                  ...paymentSettings,
                  bkashNumber,
                  nagadNumber,
                  instruction,
                });
                await updateDevCredentials(newDevEmail, newDevPassword);
                setNewDevPassword("");
                setSystemNotice("সিস্টেম, পেমেন্ট ও লগইন সেটিংস সেভ হয়েছে।");
                setTimeout(() => setSystemNotice(null), 2500);
              }}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5A623] text-sm font-bold text-[#0B1628]"
            >
              <Save className="h-4 w-4" />
              <span>সেটিংস সেভ করুন</span>
            </button>

            {systemNotice && (
              <p className="text-center text-xs font-bold text-emerald-400">
                {systemNotice}
              </p>
            )}

            <div className="flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#14233C] px-4 text-xs font-bold text-white"
              >
                <FileJson className="h-4 w-4 text-[#F5A623]" />
                <span>JSON ব্যাকআপ</span>
              </button>

              <button
                type="button"
                onClick={() => setConfirmResetModal(true)}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl border border-red-500/40 bg-red-500/15 px-4 text-xs font-bold text-red-300"
              >
                <RotateCcw className="h-4 w-4" />
                <span>ফ্যাক্টরি রিসেট</span>
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Custom Modals */}
      <CustomModal
        open={confirmOfflineModal}
        title={
          siteControl.isOffline
            ? "ওয়েবসাইট আবার চালু করতে চান?"
            : "পুরো ওয়েবসাইট বন্ধ করতে চান?"
        }
        description={
          siteControl.isOffline
            ? "চালু করলে সকল ইউজার আবার ওয়েবসাইটে প্রবেশ করতে পারবেন।"
            : "বন্ধ করলে সাধারণ ইউজাররা রক্ষণাবেক্ষণ পেজ দেখবেন। শুধু ডেভেলপার প্যানেল চালু থাকবে।"
        }
        variant={siteControl.isOffline ? "success" : "danger"}
        confirmLabel={
          siteControl.isOffline ? "হ্যাঁ, চালু করুন" : "হ্যাঁ, বন্ধ করুন"
        }
        onConfirm={() => {
          void setSiteOffline(!siteControl.isOffline, offlineMsg);
          setConfirmOfflineModal(false);
        }}
        onClose={() => setConfirmOfflineModal(false)}
      />

      <CustomModal
        key={rejectTarget?.id ?? "dev-reject"}
        open={Boolean(rejectTarget)}
        title="অর্ডার বাতিল (Reject) করুন"
        description={
          rejectTarget
            ? `অর্ডার ${rejectTarget.orderCode} (${rejectTarget.trxId}) বাতিলের কারণ লিখুন:`
            : ""
        }
        variant="danger"
        confirmLabel="বাতিল নিশ্চিত করুন"
        inputPlaceholder="যেমন: TrxID মেলেনি"
        initialInputValue="সঠিক TrxID পাওয়া যায়নি।"
        onConfirm={(reason) => {
          if (rejectTarget) {
            void rejectOrder(
              rejectTarget.id,
              reason || "সঠিক TrxID পাওয়া যায়নি।"
            );
          }
          setRejectTarget(null);
        }}
        onClose={() => setRejectTarget(null)}
      />

      <CustomModal
        open={Boolean(banTarget)}
        title={
          banTarget?.isBanned
            ? "ইউজারকে আনব্যান করতে চান?"
            : "ইউজারকে ব্যান করতে চান?"
        }
        description={
          banTarget
            ? banTarget.isBanned
              ? `${banTarget.fullName} আবার PDF পড়তে পারবেন।`
              : `${banTarget.fullName}-এর সব PDF অ্যাক্সেস ও অর্ডার বন্ধ হয়ে যাবে।`
            : ""
        }
        variant={banTarget?.isBanned ? "success" : "danger"}
        confirmLabel={banTarget?.isBanned ? "আনব্যান করুন" : "ব্যান করুন"}
        onConfirm={() => {
          if (banTarget) void toggleBanUser(banTarget.id);
          setBanTarget(null);
        }}
        onClose={() => setBanTarget(null)}
      />

      <CustomModal
        open={confirmResetModal}
        title="সব ডেটা ফ্যাক্টরি রিসেট করবেন?"
        description="সকল অর্ডার, কাস্টম বই ও সেটিংস মুছে ডিফল্ট অবস্থায় ফিরে যাবে।"
        variant="danger"
        confirmLabel="হ্যাঁ, রিসেট করুন"
        onConfirm={() => {
          void resetAllData();
          setConfirmResetModal(false);
        }}
        onClose={() => setConfirmResetModal(false)}
      />

      <CustomModal
        open={Boolean(deleteBookTarget)}
        title="বইটি ডিলিট করতে চান?"
        description={
          deleteBookTarget
            ? `"${deleteBookTarget.title}" তালিকা থেকে মুছে ফেলা হবে।`
            : ""
        }
        variant="danger"
        confirmLabel="ডিলিট করুন"
        onConfirm={() => {
          if (deleteBookTarget) void deleteBook(deleteBookTarget.id);
          setDeleteBookTarget(null);
        }}
        onClose={() => setDeleteBookTarget(null)}
      />

      <CustomModal
        open={Boolean(deleteUserTarget)}
        title="ইউজার অ্যাকাউন্ট ডিলিট করবেন?"
        description={
          deleteUserTarget
            ? `${deleteUserTarget.fullName} (${deleteUserTarget.email}) মুছে ফেলা হবে।`
            : ""
        }
        variant="danger"
        confirmLabel="ডিলিট করুন"
        onConfirm={() => {
          if (deleteUserTarget) void deleteUser(deleteUserTarget.id);
          setDeleteUserTarget(null);
        }}
        onClose={() => setDeleteUserTarget(null)}
      />

      <CustomModal
        open={Boolean(infoModalText)}
        title="সম্পন্ন হয়েছে"
        description={infoModalText ?? ""}
        variant="success"
        confirmLabel="ঠিক আছে"
        cancelLabel="বন্ধ করুন"
        onConfirm={() => setInfoModalText(null)}
        onClose={() => setInfoModalText(null)}
      />
    </div>
  );
}
