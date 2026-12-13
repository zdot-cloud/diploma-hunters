"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BookOpen,
  Crown,
  Download,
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
  Terminal,
  Trash2,
  Unlock,
  Users,
  X,
} from "lucide-react";
import { CustomModal } from "@/components/CustomModal";
import { useStore } from "@/context/StoreContext";
import { downloadBookPdfForAdmin } from "@/lib/pdfDownload";
import { BookProduct, UserAccount } from "@/types/store";

type DevTab = "books" | "users" | "system";

async function uploadFileToLocalBackend(
  file: File,
  kind: "cover" | "pdf",
  bookId: string
): Promise<{ ok: boolean; url?: string; fileName?: string }> {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("kind", kind);
  fd.append("bookId", bookId);
  const res = await fetch("/api/upload", { method: "POST", body: fd });
  return res.json();
}

export default function ZdotsDevConsolePage() {
  const {
    users,
    books,
    siteControl,
    toggleUserRole,
    deleteUser,
    addBook,
    updateBook,
    deleteBook,
    setSiteOffline,
    updateDevCredentials,
    unlockAllBooksForCurrentSession,
    resetAllData,
    exportNonPaymentSnapshotJson,
  } = useStore();

  const [authenticated, setAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState(false);

  const [tab, setTab] = useState<DevTab>("books");

  // System Form
  const [offlineMsg, setOfflineMsg] = useState(siteControl.offlineMessage);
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
      // Developer gets automatic access to all books without buying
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
                type="password"
                required
                value={loginPassword}
                onChange={(e) => {
                  setLoginPassword(e.target.value);
                  setLoginError(false);
                }}
                placeholder="••••••••"
                className="min-h-[46px] w-full rounded-xl border border-white/15 bg-[#14233C] pr-3.5 pl-10 text-sm text-white outline-none focus:border-[#F5A623]"
              />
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
      setBookSavedMsg("বই সার্ভারে আপডেট হয়েছে।");
    } else {
      await addBook({ ...payload, hasUploadedPdf: uploadedPdf });
      setBookSavedMsg("নতুন বই সার্ভারে যোগ হয়েছে।");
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
                সিস্টেম ও কন্টেন্ট কন্ট্রোল (পেমেন্ট ও ব্যান ছাড়া)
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
                      siteControl.isOffline ? "text-red-400" : "text-emerald-400"
                    }
                  >
                    {siteControl.isOffline ? "বন্ধ আছে (OFFLINE)" : "চালু আছে (LIVE)"}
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

        {/* Non-Payment Stats */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#0B1628] p-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>মোট রেজিস্টার্ড ইউজার</span>
              <Users className="h-4 w-4 text-[#F5A623]" />
            </div>
            <p className="font-heading mt-1 text-2xl font-bold text-white">
              {users.length}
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
          <div className="col-span-2 rounded-xl border border-white/10 bg-[#0B1628] p-4 sm:col-span-1">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>সিস্টেম অবস্থা</span>
              <Terminal className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="font-heading mt-1 text-lg font-bold text-white">
              {siteControl.isOffline ? "Offline" : "Online"}
            </p>
          </div>
        </div>

        {/* Tabs — NO Payment Tab */}
        <div className="mt-6 flex flex-wrap gap-2">
          {(
            [
              { id: "books", label: `বই, কভার ও PDF (${books.length})` },
              { id: "users", label: `ইউজার তালিকা (${users.length})` },
              { id: "system", label: "সিস্টেম ও সিকিউরিটি" },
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

        {/* TAB 1: BOOKS + COVER + REAL PDF UPLOAD & DOWNLOAD */}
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
                  ডেভেলপার রিডার টেস্ট (সব বই আনলক)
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
                    কোড: {book.subjectCode} • {book.totalPages} পেজ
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

        {/* TAB 2: USERS (NO BAN, NO PAYMENT INFO) */}
        {tab === "users" && (
          <section className="mt-6 space-y-3">
            {users.length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-[#0B1628] p-8 text-center text-sm text-slate-400">
                এখনো কোনো রেজিস্টার্ড ইউজার নেই।
              </div>
            ) : (
              users.map((u) => (
                <div
                  key={u.id}
                  className="rounded-xl border border-white/10 bg-[#0B1628] p-4"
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
                      </div>
                      <p className="text-xs text-slate-400">
                        ইমেইল: {u.email} • মোবাইল: {u.phone} • ডিপার্টমেন্ট:{" "}
                        {u.department}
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

        {/* TAB 3: SYSTEM & CREDENTIALS */}
        {tab === "system" && (
          <section className="mt-6 max-w-xl space-y-4 rounded-2xl border border-white/10 bg-[#0B1628] p-5">
            <h2 className="font-heading text-base font-bold text-white">
              রক্ষণাবেক্ষণ বার্তা ও ডেভেলপার লগইন সেটিংস
            </h2>

            <div>
              <label className="block text-xs font-bold text-slate-300">
                ওয়েবসাইট বন্ধ থাকলে যে বার্তা দেখাবে
              </label>
              <textarea
                rows={3}
                value={offlineMsg}
                onChange={(e) => setOfflineMsg(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#14233C] p-3 text-sm text-white outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                <input
                  type="password"
                  value={newDevPassword}
                  onChange={(e) => setNewDevPassword(e.target.value)}
                  placeholder="পরিবর্তন করতে চাইলে লিখুন"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#14233C] px-3.5 text-sm text-white outline-none"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={async () => {
                await setSiteOffline(siteControl.isOffline, offlineMsg);
                await updateDevCredentials(newDevEmail, newDevPassword);
                setSystemNotice("সিস্টেম ও ডেভেলপার লগইন সেটিংস সেভ হয়েছে।");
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
            ? "ওয়েবসাইট আবার চালু করবেন?"
            : "পুরো ওয়েবসাইট বন্ধ করবেন?"
        }
        description={
          siteControl.isOffline
            ? "চালু করলে সবাই আবার ওয়েবসাইট ব্যবহার করতে পারবেন।"
            : "বন্ধ করলে পুরো ওয়েবসাইট অফলাইন দেখাবে। শুধু ডেভেলপার প্যানেল চালু থাকবে।"
        }
        variant={siteControl.isOffline ? "success" : "danger"}
        confirmLabel={
          siteControl.isOffline ? "হ্যাঁ, চালু করুন" : "হ্যাঁ, বন্ধ করুন"
        }
        onConfirm={async () => {
          await setSiteOffline(!siteControl.isOffline, offlineMsg);
          setConfirmOfflineModal(false);
        }}
        onClose={() => setConfirmOfflineModal(false)}
      />

      <CustomModal
        open={Boolean(deleteBookTarget)}
        title="বইটি ডিলিট করবেন?"
        description={
          deleteBookTarget ? `"${deleteBookTarget.title}" মুছে ফেলা হবে।` : ""
        }
        variant="danger"
        confirmLabel="ডিলিট করুন"
        onConfirm={async () => {
          if (deleteBookTarget) await deleteBook(deleteBookTarget.id);
          setDeleteBookTarget(null);
        }}
        onClose={() => setDeleteBookTarget(null)}
      />

      <CustomModal
        open={Boolean(deleteUserTarget)}
        title="ইউজার ডিলিট করবেন?"
        description={
          deleteUserTarget
            ? `${deleteUserTarget.fullName} (${deleteUserTarget.email}) স্থায়ীভাবে মুছে ফেলা হবে।`
            : ""
        }
        variant="danger"
        confirmLabel="ডিলিট করুন"
        onConfirm={async () => {
          if (deleteUserTarget) await deleteUser(deleteUserTarget.id);
          setDeleteUserTarget(null);
        }}
        onClose={() => setDeleteUserTarget(null)}
      />

      <CustomModal
        open={confirmResetModal}
        title="সব ডাটা রিসেট করবেন?"
        description="সব ডাটা ডিফল্ট অবস্থায় ফিরে যাবে।"
        variant="danger"
        confirmLabel="রিসেট করুন"
        onConfirm={async () => {
          await resetAllData();
          setConfirmResetModal(false);
        }}
        onClose={() => setConfirmResetModal(false)}
      />

      <CustomModal
        open={Boolean(infoModalText)}
        title="সফল হয়েছে"
        description={infoModalText ?? ""}
        variant="success"
        showCancel={false}
        confirmLabel="ঠিক আছে"
        onConfirm={() => setInfoModalText(null)}
        onClose={() => setInfoModalText(null)}
      />
    </div>
  );
}
