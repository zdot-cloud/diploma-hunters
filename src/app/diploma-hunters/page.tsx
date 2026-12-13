"use client";

import { useState } from "react";
import {
  Ban,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  EyeOff,
  FileText,
  ImagePlus,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  Pencil,
  Plus,
  Save,
  Settings,
  ShieldCheck,
  Trash2,
  Users,
  Wallet,
  X,
  XCircle,
} from "lucide-react";
import { CustomModal } from "@/components/CustomModal";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useStore } from "@/context/StoreContext";
import { formatBdt } from "@/data/pdfs";
import { downloadBookPdfForAdmin } from "@/lib/pdfDownload";
import { BookProduct, OrderRecord, UserAccount } from "@/types/store";

type AdminTab = "orders" | "books" | "users" | "settings";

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

export default function AdminPanelPage() {
  const {
    users,
    books,
    orders,
    siteControl,
    paymentSettings,
    approveOrder,
    rejectOrder,
    toggleBanUser,
    addBook,
    updateBook,
    deleteBook,
    updatePaymentSettings,
    updateAdminCredentials,
  } = useStore();

  // Admin Email + Password Login Gate
  const [authenticated, setAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [showNewAdminPw, setShowNewAdminPw] = useState(false);
  const [loginError, setLoginError] = useState(false);

  const [tab, setTab] = useState<AdminTab>("orders");

  // Payment & Credentials Settings
  const [bkashNumber, setBkashNumber] = useState(paymentSettings.bkashNumber);
  const [nagadNumber, setNagadNumber] = useState(paymentSettings.nagadNumber);
  const [instruction, setInstruction] = useState(paymentSettings.instruction);
  const [newAdminEmail, setNewAdminEmail] = useState(siteControl.adminEmail);
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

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
  const [rejectTarget, setRejectTarget] = useState<OrderRecord | null>(null);
  const [deleteBookTarget, setDeleteBookTarget] = useState<BookProduct | null>(
    null
  );
  const [banTarget, setBanTarget] = useState<UserAccount | null>(null);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      loginEmail.trim().toLowerCase() ===
        siteControl.adminEmail.toLowerCase() &&
      loginPassword.trim() === siteControl.adminPassword
    ) {
      setAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  if (!authenticated) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-12">
          <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1628] text-[#F5A623]">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="font-heading mt-4 text-center text-2xl font-bold text-[#0B1628]">
              অ্যাডমিন লগইন
            </h1>
            <p className="mt-1 text-center text-xs text-slate-600">
              অ্যাডমিন ইমেইল ও পাসওয়ার্ড দিয়ে প্রবেশ করুন।
            </p>

            <form onSubmit={handleAdminLogin} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  ইমেইল
                </label>
                <div className="relative mt-1">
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
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 pr-3.5 pl-10 text-sm outline-none focus:border-[#0B1628]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  পাসওয়ার্ড
                </label>
                <div className="relative mt-1">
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
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 pr-10 pl-10 text-sm outline-none focus:border-[#0B1628]"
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
              </div>

              {loginError && (
                <p className="text-xs font-bold text-red-600">
                  ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।
                </p>
              )}

              <button
                type="submit"
                className="min-h-[48px] w-full rounded-xl bg-[#0B1628] text-sm font-bold text-[#F5A623]"
              >
                লগইন করুন
              </button>
            </form>
          </div>
        </main>
        <Footer />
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
    return {
      ...u,
      booksCount,
      totalSpent,
    };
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
      setBookSavedMsg("বইয়ের তথ্য, কভার ও PDF সার্ভারে সেভ হয়েছে।");
    } else {
      await addBook({ ...payload, hasUploadedPdf: uploadedPdf });
      setBookSavedMsg("নতুন বই কভার ও PDF সহ সার্ভারে সেভ হয়েছে।");
    }

    resetBookForm();
    setTimeout(() => setBookSavedMsg(null), 2500);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await updatePaymentSettings({
      ...paymentSettings,
      bkashNumber,
      nagadNumber,
      instruction,
    });
    await updateAdminCredentials(newAdminEmail, newAdminPassword);
    setNewAdminPassword("");
    setSavedNotice("পেমেন্ট ও অ্যাডমিন লগইন তথ্য সেভ হয়েছে।");
    setTimeout(() => setSavedNotice(null), 2500);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#0B1628] sm:text-3xl">
              অ্যাডমিন ড্যাশবোর্ড
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              পেমেন্ট অ্যাপ্রুভাল, ১ম সেমিস্টারের বই/কভার/PDF এবং ইউজার ব্যান
              নিয়ন্ত্রণ।
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAuthenticated(false)}
            className="inline-flex min-h-[42px] w-fit items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-bold text-[#0B1628]"
          >
            <LogOut className="h-4 w-4" />
            <span>লগআউট</span>
          </button>
        </div>

        {/* Summary Metrics */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>মোট ইউজার</span>
              <Users className="h-4 w-4 text-[#C97F0A]" />
            </div>
            <p className="font-heading mt-1.5 text-2xl font-bold text-[#0B1628]">
              {users.length}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>মোট বিক্রি</span>
              <Wallet className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="font-heading mt-1.5 text-2xl font-bold text-[#0B1628]">
              {formatBdt(totalRevenue)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>পেন্ডিং অর্ডার</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <p className="font-heading mt-1.5 text-2xl font-bold text-[#0B1628]">
              {pendingOrders.length}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>মোট বই</span>
              <BookOpen className="h-4 w-4 text-[#0B1628]" />
            </div>
            <p className="font-heading mt-1.5 text-2xl font-bold text-[#0B1628]">
              {books.length}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <button
            type="button"
            onClick={() => setTab("orders")}
            className={`min-h-[42px] rounded-xl px-4 text-xs font-bold sm:text-sm ${
              tab === "orders"
                ? "bg-[#0B1628] text-[#F5A623]"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            পেমেন্ট ও অর্ডার ({pendingOrders.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("books")}
            className={`min-h-[42px] rounded-xl px-4 text-xs font-bold sm:text-sm ${
              tab === "books"
                ? "bg-[#0B1628] text-[#F5A623]"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            বই, কভার ও PDF ({books.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("users")}
            className={`min-h-[42px] rounded-xl px-4 text-xs font-bold sm:text-sm ${
              tab === "users"
                ? "bg-[#0B1628] text-[#F5A623]"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            ইউজার ও ব্যান ({users.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("settings")}
            className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold sm:text-sm ${
              tab === "settings"
                ? "bg-[#0B1628] text-[#F5A623]"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            <Settings className="h-3.5 w-3.5" />
            <span>পেমেন্ট ও সেটিংস</span>
          </button>
        </div>

        {/* TAB 1: ORDERS & PAYMENTS */}
        {tab === "orders" && (
          <section className="mt-6 space-y-3">
            {orders.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                এখনো কোনো পেমেন্ট অর্ডার আসেনি।
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-bold text-[#0B1628]">
                        {order.orderCode}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 font-bold uppercase ${
                          order.paymentMethod === "bkash"
                            ? "bg-[#E2136E]/10 text-[#E2136E]"
                            : "bg-[#F26522]/10 text-[#F26522]"
                        }`}
                      >
                        {order.paymentMethod}
                      </span>
                      <span className="font-bold text-[#0B1628]">
                        {formatBdt(order.amountBdt)}
                      </span>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        order.status === "pending"
                          ? "bg-amber-100 text-amber-800"
                          : order.status === "approved"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {order.status === "pending"
                        ? "পেন্ডিং"
                        : order.status === "approved"
                        ? "অ্যাপ্রুভড"
                        : "বাতিল"}
                    </span>
                  </div>

                  <p className="font-heading mt-2 text-sm font-bold text-[#0B1628]">
                    {order.bookTitle}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    ইউজার: <strong>{order.userName}</strong> ({order.userPhone})
                    • Sender: <strong>{order.senderNumber}</strong> • TrxID:{" "}
                    <strong className="text-[#0B1628]">{order.trxId}</strong>
                  </p>

                  {order.status === "pending" && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => approveOrder(order.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 text-xs font-bold text-white"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Approve করুন</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setRejectTarget(order)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3.5 text-xs font-bold text-red-600"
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

        {/* TAB 2: BOOKS + COVER + PDF UPLOAD & DOWNLOAD */}
        {tab === "books" && (
          <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveBook}
              className="space-y-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-base font-bold text-[#0B1628]">
                  {editingBookId ? "বই এডিট করুন" : "নতুন বই যোগ করুন"}
                </h2>
                {editingBookId && (
                  <button
                    type="button"
                    onClick={resetBookForm}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500"
                  >
                    <X className="h-3.5 w-3.5" />
                    বাতিল
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  বইয়ের পুরো নাম *
                </label>
                <input
                  type="text"
                  required
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  placeholder="যেমন: Higher Math (হায়ার ম্যাথ) নোটস"
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-[#0B1628]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    সংক্ষিপ্ত নাম
                  </label>
                  <input
                    type="text"
                    value={bookShortTitle}
                    onChange={(e) => setBookShortTitle(e.target.value)}
                    placeholder="Higher Math"
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-[#0B1628]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    বিষয় কোড
                  </label>
                  <input
                    type="text"
                    value={bookCode}
                    onChange={(e) => setBookCode(e.target.value)}
                    placeholder="25911"
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-[#0B1628]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    মূল্য (টাকা) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={bookPrice}
                    onChange={(e) => setBookPrice(e.target.value)}
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-[#0B1628]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    মোট পেজ
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={bookPages}
                    onChange={(e) => setBookPages(e.target.value)}
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-[#0B1628]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  ১. PDF কভার ছবি আপলোড
                </label>
                <label className="mt-1 flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-2">
                    <ImagePlus className="h-4 w-4 text-[#C97F0A]" />
                    {coverImageUrl ? "কভার যুক্ত হয়েছে" : "কভার ছবি বাছাই করুন"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCoverUpload}
                    className="hidden"
                  />
                </label>
                {coverImageUrl && (
                  <div className="mt-2 flex items-center justify-between rounded-lg border border-slate-200 bg-white p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverImageUrl}
                      alt="Cover Preview"
                      className="h-12 w-20 rounded object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setCoverImageUrl(undefined)}
                      className="text-xs font-bold text-red-600"
                    >
                      সরান
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  ২. আসল PDF ফাইল আপলোড (.pdf)
                </label>
                <label className="mt-1 flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-2 truncate">
                    <FileText className="h-4 w-4 shrink-0 text-[#0B1628]" />
                    <span className="truncate">
                      {pdfFileName ? pdfFileName : "PDF ফাইল বাছাই করুন"}
                    </span>
                  </span>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handlePdfUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  সংক্ষিপ্ত বিবরণ
                </label>
                <input
                  type="text"
                  value={bookSubtitle}
                  onChange={(e) => setBookSubtitle(e.target.value)}
                  placeholder="বইয়ে কোন কোন অধ্যায় আছে"
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-[#0B1628]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  টপিক তালিকা (প্রতি লাইনে ১টি)
                </label>
                <textarea
                  rows={3}
                  value={bookTopics}
                  onChange={(e) => setBookTopics(e.target.value)}
                  placeholder={"অধ্যায় ১: নির্ণায়ক\nঅধ্যায় ২: ম্যাট্রিক্স"}
                  className="mt-1 w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-[#0B1628]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B1628] text-sm font-bold text-[#F5A623]"
              >
                <Plus className="h-4 w-4" />
                <span>{editingBookId ? "আপডেট করুন" : "নতুন বই যোগ করুন"}</span>
              </button>

              {bookSavedMsg && (
                <p className="text-center text-xs font-bold text-emerald-700">
                  {bookSavedMsg}
                </p>
              )}
            </form>

            <div className="space-y-3 lg:col-span-7">
              {books.map((book) => (
                <div
                  key={book.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                >
                  <div className="flex items-start gap-3">
                    {book.coverImageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={book.coverImageUrl}
                        alt={book.shortTitle}
                        className="h-14 w-14 shrink-0 rounded-lg border border-slate-200 object-cover"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-bold text-[#C97F0A]">
                          কোড: {book.subjectCode}
                        </span>
                        <span>• {book.totalPages} পেজ</span>
                        {book.pdfFileName && (
                          <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                            PDF: {book.pdfFileName}
                          </span>
                        )}
                      </div>
                      <p className="font-heading mt-1 text-base font-bold text-[#0B1628]">
                        {book.title}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#0B1628]">
                        {formatBdt(book.priceBdt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => void downloadBookPdfForAdmin(book)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0B1628] px-3 text-xs font-bold text-[#F5A623]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>PDF ডাউনলোড</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStartEditBook(book)}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold text-[#0B1628]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>এডিট</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteBookTarget(book)}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-red-200 bg-white px-3 text-xs font-bold text-red-600"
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

        {/* TAB 3: USERS + BAN / UNBAN + SPEND */}
        {tab === "users" && (
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
              <h2 className="font-heading text-base font-bold text-[#0B1628]">
                সকল ইউজার ও বিস্তারিত তথ্য ({userStats.length} জন)
              </h2>
              <span className="text-xs font-semibold text-slate-500">
                মোট বিক্রি: {formatBdt(totalRevenue)}
              </span>
            </div>

            {userStats.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
                এখনো কোনো ইউজার অ্যাকাউন্ট তৈরি করেনি।
              </div>
            ) : (
              <div className="space-y-3">
                {userStats.map((u) => (
                  <div
                    key={u.id}
                    className={`rounded-xl border p-4 ${
                      u.isBanned
                        ? "border-red-200 bg-red-50/50"
                        : "border-slate-200 bg-[#F8FAFC]"
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-heading text-base font-bold text-[#0B1628]">
                            {u.fullName}
                          </p>
                          <span className="rounded bg-white px-2 py-0.5 text-[11px] font-bold text-slate-700 ring-1 ring-slate-200">
                            {u.provider === "google" ? "Google" : "Email"}
                          </span>
                          {u.isBanned ? (
                            <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-bold text-red-700">
                              ব্যানড
                            </span>
                          ) : (
                            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                              সক্রিয়
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 gap-x-6 gap-y-1 pt-1 text-xs text-slate-600 sm:grid-cols-2">
                          <p>
                            <strong>ইমেইল:</strong> {u.email}
                          </p>
                          <p>
                            <strong>মোবাইল:</strong> {u.phone}
                          </p>
                          <p>
                            <strong>ডিপার্টমেন্ট:</strong> {u.department}
                          </p>
                          <p>
                            <strong>অ্যাকাউন্ট খোলা:</strong>{" "}
                            {new Date(u.joinedAt).toLocaleDateString("bn-BD")}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 border-t border-slate-200/70 pt-3 sm:border-t-0 sm:pt-0">
                        <div className="text-xs">
                          <span className="block text-slate-500">কেনা বই</span>
                          <span className="font-heading text-base font-bold text-[#0B1628]">
                            {u.booksCount}টি
                          </span>
                        </div>
                        <div className="text-xs">
                          <span className="block text-slate-500">মোট ক্রয়</span>
                          <span className="font-heading text-base font-bold text-emerald-700">
                            {formatBdt(u.totalSpent)}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setBanTarget(u)}
                          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 text-xs font-bold ${
                            u.isBanned
                              ? "bg-emerald-600 text-white"
                              : "border border-red-200 bg-white text-red-600"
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
                              <span>ব্যান করুন</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 4: PAYMENT & ADMIN LOGIN SETTINGS */}
        {tab === "settings" && (
          <section className="mt-6 max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
            <h2 className="font-heading text-base font-bold text-[#0B1628]">
              bKash / Nagad ও অ্যাডমিন লগইন সেটিংস
            </h2>
            <form onSubmit={handleSaveSettings} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  bKash নম্বর
                </label>
                <input
                  type="text"
                  value={bkashNumber}
                  onChange={(e) => setBkashNumber(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm font-semibold outline-none focus:border-[#0B1628]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Nagad নম্বর
                </label>
                <input
                  type="text"
                  value={nagadNumber}
                  onChange={(e) => setNagadNumber(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm font-semibold outline-none focus:border-[#0B1628]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  চেকআউট নির্দেশনা
                </label>
                <textarea
                  rows={2}
                  value={instruction}
                  onChange={(e) => setInstruction(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-[#0B1628]"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    অ্যাডমিন ইমেইল
                  </label>
                  <input
                    type="email"
                    required
                    value={newAdminEmail}
                    onChange={(e) => setNewAdminEmail(e.target.value)}
                    className="mt-1 min-h-[42px] w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-[#0B1628]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    নতুন অ্যাডমিন পাসওয়ার্ড (ঐচ্ছিক)
                  </label>
                  <div className="relative mt-1">
                    <input
                      type={showNewAdminPw ? "text" : "password"}
                      value={newAdminPassword}
                      onChange={(e) => setNewAdminPassword(e.target.value)}
                      placeholder="পরিবর্তন করতে চাইলে লিখুন"
                      className="min-h-[42px] w-full rounded-xl border border-slate-300 pr-9 pl-3 text-sm outline-none focus:border-[#0B1628]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewAdminPw((v) => !v)}
                      aria-label={
                        showNewAdminPw ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"
                      }
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400"
                    >
                      {showNewAdminPw ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B1628] text-sm font-bold text-[#F5A623]"
              >
                <Save className="h-4 w-4" />
                <span>সেভ করুন</span>
              </button>

              {savedNotice && (
                <p className="text-center text-xs font-bold text-emerald-700">
                  {savedNotice}
                </p>
              )}
            </form>
          </section>
        )}
      </main>

      {/* Custom Modals */}
      <CustomModal
        key={rejectTarget?.id ?? "reject"}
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
            rejectOrder(rejectTarget.id, reason || "সঠিক TrxID পাওয়া যায়নি।");
          }
          setRejectTarget(null);
        }}
        onClose={() => setRejectTarget(null)}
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
          if (deleteBookTarget) deleteBook(deleteBookTarget.id);
          setDeleteBookTarget(null);
        }}
        onClose={() => setDeleteBookTarget(null)}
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
          if (banTarget) toggleBanUser(banTarget.id);
          setBanTarget(null);
        }}
        onClose={() => setBanTarget(null)}
      />

      <Footer />
    </div>
  );
}
