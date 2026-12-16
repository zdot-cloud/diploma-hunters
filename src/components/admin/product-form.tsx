"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowLeft, FileText, ImageIcon, Layers, Loader2, Plus, Save, Trash2, UploadCloud, X } from "lucide-react";
import { createUploadTargetAction, saveProductAction, type UploadKind } from "@/app/actions/admin";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { CATEGORIES } from "@/lib/constants";
import { slugify } from "@/lib/format";
import type { BundlePdfItem, Product } from "@/lib/types";
import type { Locale } from "@/lib/i18n";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ProductCover } from "@/components/site/product-cover";

type EditableBundleItem = BundlePdfItem & {
  pendingFile?: File | null;
};

const categories = CATEGORIES.filter((c) => c !== "All");

const copy = {
  bn: {
    back: "পিডিএফে ফিরে যান",
    editTitle: "পিডিএফ এডিট করুন",
    newTitle: "নতুন পিডিএফ আপলোড করুন",
    editSub: "তথ্য আপডেট করুন, ফাইল বদলান বা দৃশ্যমানতা পরিবর্তন করুন।",
    newSub: "স্টাডি প্যাক, কভার ও দাম যোগ করে প্রকাশ করুন।",
    saveChanges: "পরিবর্তন সংরক্ষণ",
    publish: "পিডিএফ প্রকাশ",
    saving: "সংরক্ষণ হচ্ছে…",
    uploadCover: "কভার আপলোড হচ্ছে…",
    uploadPdf: "পিডিএফ আপলোড হচ্ছে…",
    uploadPreview: "প্রিভিউ আপলোড হচ্ছে…",
    savingPdf: "পিডিএফ সংরক্ষণ হচ্ছে…",
    somethingWrong: "কিছু একটা ভুল হয়েছে।",
    uploadFailed: "আপলোড ব্যর্থ। সংযোগ দেখে আবার চেষ্টা করো।",
    details: "বিস্তারিত",
    title: "শিরোনাম",
    titlePlaceholder: "যেমন Mathematics-1",
    slug: "URL স্লাগ",
    shortDescription: "সংক্ষিপ্ত বিবরণ",
    shortPlaceholder: "প্রোডাক্ট কার্ডে দেখানো এক-দুই লাইন।",
    description: "পূর্ণ বিবরণ",
    descriptionPlaceholder: "প্যাকে কী আছে, কার জন্য, কী কী অন্তর্ভুক্ত।",
    files: "ফাইল",
    filesBlurb: "পিডিএফ প্রাইভেট বাকেটে সংরক্ষিত থাকে। শুধু অনুমোদিত ক্রেতারা সাইনড লিংক পান।",
    coverImage: "কভার ছবি",
    coverHint: "PNG, JPG বা WebP · সর্বোচ্চ ৫ MB",
    replacePdf: "পিডিএফ বদলান (ঐচ্ছিক)",
    pdfFile: "পিডিএফ ফাইল",
    pdfHint: "শুধু PDF · সর্বোচ্চ ২৫ MB · প্রাইভেট",
    previewPdf: "প্রিভিউ পিডিএফ (ঐচ্ছিক)",
    previewHint: "ওয়াটারমার্কযুক্ত স্যাম্পল · সর্বোচ্চ ২৫ MB · প্রাইভেট",
    currentCover: "বর্তমান কভার আপলোড করা আছে",
    currentPdf: "বর্তমান পিডিএফ আপলোড করা আছে",
    currentPreview: "বর্তমান প্রিভিউ আপলোড করা আছে",
    coverPreview: "কভার প্রিভিউ",
    yourTitle: "তোমার পিডিএফ শিরোনাম",
    preview: "প্রিভিউ",
    pricing: "মূল্য ও ক্যাটাগরি",
    price: "মূল্য (BDT)",
    category: "ক্যাটাগরি",
    pages: "পৃষ্ঠা",
    sortOrder: "ক্রম",
    edition: "সংস্করণ",
    visibility: "দৃশ্যমানতা",
    active: "স্টোরে সক্রিয়",
    activeHint: "শিক্ষার্থীরা এই পিডিএফ দেখতে ও কিনতে পারবে।",
    featured: "ফিচার্ড",
    featuredHint: "হোমপেজে এবং “জনপ্রিয়” হিসেবে দেখাও।",
    choose: "বেছে নাও",
    remove: "সিলেকশন সরাও",
    bundleTitle: "প্যাকেজের ভেতরের পিডিএফ সমূহ (একের ভিতরে সব)",
    bundleBlurb: "একটি বই কিনলেই ভেতরে এই সবগুলো পিডিএফ থাকবে। এখান থেকে যত খুশি পিডিএফ যোগ বা বাদ দিতে পারবেন।",
    addBundlePdf: "নতুন পিডিএফ যোগ করুন",
    bundlePdfName: "পিডিএফ-এর নাম (যেমন: Mathematics-1)",
    bundlePdfPages: "পেজ",
    bundlePdfUploaded: "আপলোড করা আছে",
    bundlePdfEmpty: "এখনো কোনো আলাদা পিডিএফ যোগ করা হয়নি। “নতুন পিডিএফ যোগ করুন” বাটনে ক্লিক করুন।",
    uploadBundlePdf: "বান্ডেল পিডিএফ আপলোড হচ্ছে…",
  },
  en: {
    back: "Back to PDFs",
    editTitle: "Edit PDF",
    newTitle: "Upload a new PDF",
    editSub: "Update details, replace files or change visibility.",
    newSub: "Add the study pack, cover and price to publish it.",
    saveChanges: "Save changes",
    publish: "Publish PDF",
    saving: "Saving…",
    uploadCover: "Uploading cover…",
    uploadPdf: "Uploading PDF…",
    uploadPreview: "Uploading preview…",
    savingPdf: "Saving PDF…",
    somethingWrong: "Something went wrong.",
    uploadFailed: "Upload failed. Check your connection and try again.",
    details: "Details",
    title: "Title",
    titlePlaceholder: "e.g. Mathematics-1",
    slug: "URL slug",
    shortDescription: "Short description",
    shortPlaceholder: "One or two lines shown on the product card.",
    description: "Full description",
    descriptionPlaceholder: "What the pack covers, who it's for, and what's included.",
    files: "Files",
    filesBlurb: "PDFs are stored in a private bucket. Only approved buyers get signed links.",
    coverImage: "Cover image",
    coverHint: "PNG, JPG or WebP · max 5 MB",
    replacePdf: "Replace PDF (optional)",
    pdfFile: "PDF file",
    pdfHint: "PDF only · max 25 MB · private",
    previewPdf: "Preview PDF (optional)",
    previewHint: "Watermarked sample · max 25 MB · private",
    currentCover: "Current cover uploaded",
    currentPdf: "Current PDF uploaded",
    currentPreview: "Current preview uploaded",
    coverPreview: "Cover preview",
    yourTitle: "Your PDF title",
    preview: "Preview",
    pricing: "Pricing & category",
    price: "Price (BDT)",
    category: "Category",
    pages: "Pages",
    sortOrder: "Sort order",
    edition: "Edition",
    visibility: "Visibility",
    active: "Active in store",
    activeHint: "Students can browse and buy this PDF.",
    featured: "Featured",
    featuredHint: "Show on the homepage and as “Popular”.",
    choose: "Choose",
    remove: "Remove selection",
    bundleTitle: "Included PDFs in this Pack (All-in-One)",
    bundleBlurb: "Buying this single book unlocks all PDFs listed below. Add or remove as many PDFs as needed.",
    addBundlePdf: "Add PDF",
    bundlePdfName: "PDF title (e.g. Mathematics-1)",
    bundlePdfPages: "Pages",
    bundlePdfUploaded: "Uploaded",
    bundlePdfEmpty: "No bundle PDFs added yet. Click “Add PDF” to include multiple PDFs in this book.",
    uploadBundlePdf: "Uploading bundle PDF…",
  },
} satisfies Record<Locale, unknown>;

export function ProductForm({ product, locale = "bn" }: { product?: Product; locale?: Locale }) {
  const [title, setTitle] = useState(product?.title ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(product));
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [coverName, setCoverName] = useState("");
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const [coverUrlInput, setCoverUrlInput] = useState(product?.coverUrl ?? "");
  const [removeCover, setRemoveCover] = useState(false);
  const [pdfName, setPdfName] = useState("");
  const [previewName, setPreviewName] = useState("");
  const [bundleItems, setBundleItems] = useState<EditableBundleItem[]>(
    () => product?.bundlePdfs?.map((item) => ({ ...item, pendingFile: null })) ?? []
  );
  const c = copy[locale];

  function addBundleItem() {
    setBundleItems((prev) => [
      ...prev,
      {
        id: `pdf-${Date.now()}-${prev.length + 1}`,
        title: "",
        filePath: null,
        fileSizeBytes: null,
        pageCount: null,
        pendingFile: null,
      },
    ]);
  }

  function updateBundleItem(id: string, patch: Partial<EditableBundleItem>) {
    setBundleItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function removeBundleItem(id: string) {
    setBundleItems((prev) => prev.filter((item) => item.id !== id));
  }

  const existingCoverPath = product?.coverUrl?.includes("/covers/")
    ? product.coverUrl.split("/covers/")[1] ?? ""
    : "";

  useEffect(() => {
    return () => {
      if (coverPreview) URL.revokeObjectURL(coverPreview);
    };
  }, [coverPreview]);

  function handleCoverChange() {
    const file = coverRef.current?.files?.[0] ?? null;
    setCoverName(file?.name ?? "");
    setCoverPreview(file ? URL.createObjectURL(file) : null);
  }

  const coverRef = useRef<HTMLInputElement>(null);
  const pdfRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<HTMLInputElement>(null);

  async function uploadFile(kind: UploadKind, file: File) {
    const target = await createUploadTargetAction(kind, file.name, file.size);
    if (target.error || !target.bucket || !target.path || !target.token) {
      throw new Error(target.error || "Upload failed.");
    }
    const supabase = createSupabaseBrowserClient();
    const { error: uploadError } = await supabase.storage
      .from(target.bucket)
      .uploadToSignedUrl(target.path, target.token, file, {
        contentType: file.type || (kind === "cover" ? "image/png" : "application/pdf"),
      });
    if (uploadError) throw new Error(c.uploadFailed);
    return target.path;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setBusy(true);

    const fd = new FormData(event.currentTarget);

    try {
      const cover = coverRef.current?.files?.[0];
      if (cover) {
        setStep(c.uploadCover);
        fd.set("coverPath", await uploadFile("cover", cover));
      }

      const pdf = pdfRef.current?.files?.[0];
      if (pdf) {
        setStep(c.uploadPdf);
        fd.set("filePath", await uploadFile("pdf", pdf));
        fd.set("fileSizeBytes", String(pdf.size));
      }

      const preview = previewRef.current?.files?.[0];
      if (preview) {
        setStep(c.uploadPreview);
        fd.set("previewPath", await uploadFile("preview", preview));
      }

      const uploadedBundle: BundlePdfItem[] = [];
      for (let i = 0; i < bundleItems.length; i++) {
        const item = bundleItems[i];
        const trimmedTitle = item.title.trim();
        if (!trimmedTitle) continue;
        let filePath = item.filePath;
        let fileSizeBytes = item.fileSizeBytes ?? null;
        if (item.pendingFile) {
          setStep(`${c.uploadBundlePdf} (${i + 1}/${bundleItems.length})`);
          filePath = await uploadFile("pdf", item.pendingFile);
          fileSizeBytes = item.pendingFile.size;
        }
        uploadedBundle.push({
          id: item.id,
          title: trimmedTitle,
          filePath: filePath ?? null,
          fileSizeBytes,
          pageCount: item.pageCount ?? null,
        });
      }
      fd.set("bundlePdfs", JSON.stringify(uploadedBundle));

      setStep(c.savingPdf);
      const result = await saveProductAction(fd);
      if (result?.error) {
        setError(result.error);
        setBusy(false);
        setStep("");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : c.somethingWrong);
      setBusy(false);
      setStep("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="pb-10">
      <input type="hidden" name="id" value={product?.id ?? ""} />
      <input type="hidden" name="coverPath" value={removeCover ? "" : existingCoverPath} />
      <input type="hidden" name="removeCover" value={String(removeCover)} />
      <input type="hidden" name="filePath" value={product?.filePath ?? ""} />
      <input type="hidden" name="previewPath" value={product?.previewPath ?? ""} />
      <input type="hidden" name="fileSizeBytes" value={product?.fileSizeBytes ? String(product.fileSizeBytes) : ""} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/dh-admin/products" className="inline-flex items-center gap-1.5 text-xs font-semibold text-black/45 hover:text-ink">
            <ArrowLeft className="size-3.5" /> {c.back}
          </Link>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
            {product ? c.editTitle : c.newTitle}
          </h1>
          <p className="mt-1.5 text-sm text-black/50">{product ? c.editSub : c.newSub}</p>
        </div>
        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition hover:bg-black disabled:opacity-60"
        >
          {busy ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          {busy ? step || c.saving : product ? c.saveChanges : c.publish}
        </button>
      </div>

      {error && (
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" /> {error}
        </div>
      )}

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-5">
          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="font-display text-base font-bold text-ink">{c.details}</h2>
            <div className="mt-4 space-y-4">
              <div>
                <Label htmlFor="title" className="text-[13px] font-semibold text-black/70">{c.title}</Label>
                <Input
                  id="title"
                  name="title"
                  required
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (!slugTouched) setSlug(slugify(e.target.value));
                  }}
                  placeholder={c.titlePlaceholder}
                  className="mt-1.5 h-11 rounded-xl border-black/15"
                />
              </div>

              <div>
                <Label htmlFor="slug" className="text-[13px] font-semibold text-black/70">{c.slug}</Label>
                <div className="mt-1.5 flex items-center rounded-xl border border-black/15 bg-white pl-3 focus-within:border-black/30">
                  <span className="text-sm text-black/35">/store/</span>
                  <Input
                    id="slug"
                    name="slug"
                    required
                    value={slug}
                    onChange={(e) => {
                      setSlug(e.target.value);
                      setSlugTouched(true);
                    }}
                    placeholder="mathematics-1"
                    className="h-11 border-0 bg-transparent pl-0 shadow-none focus-visible:ring-0"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="shortDescription" className="text-[13px] font-semibold text-black/70">{c.shortDescription}</Label>
                <Textarea
                  id="shortDescription"
                  name="shortDescription"
                  required
                  defaultValue={product?.shortDescription ?? ""}
                  rows={2}
                  maxLength={240}
                  placeholder={c.shortPlaceholder}
                  className="mt-1.5 rounded-xl border-black/15"
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-[13px] font-semibold text-black/70">{c.description}</Label>
                <Textarea
                  id="description"
                  name="description"
                  required
                  defaultValue={product?.description ?? ""}
                  rows={7}
                  placeholder={c.descriptionPlaceholder}
                  className="mt-1.5 rounded-xl border-black/15"
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="font-display text-base font-bold text-ink">{c.files}</h2>
            <p className="mt-1 text-xs text-black/45">{c.filesBlurb}</p>

            <div className="mt-4 space-y-3">
              <FileDrop
                label="বইয়ের কভার পেজ (ছবি আপলোড)"
                hint={c.coverHint}
                accept="image/png,image/jpeg,image/webp"
                inputRef={coverRef}
                fileName={coverName}
                onChange={() => {
                  setRemoveCover(false);
                  handleCoverChange();
                }}
                current={!removeCover && product?.coverUrl ? c.currentCover : null}
                icon="image"
                chooseLabel={c.choose}
                removeLabel={c.remove}
              />
              <div className="rounded-xl border border-black/10 bg-[#faf9f5] p-3.5">
                <Label htmlFor="coverUrl" className="text-xs font-bold text-ink">
                  অথবা বইয়ের কভার পেজ ছবির লিংক (URL — ঐচ্ছিক)
                </Label>
                <div className="mt-1.5 flex items-center gap-2">
                  <Input
                    id="coverUrl"
                    name="coverUrl"
                    type="url"
                    value={coverUrlInput}
                    onChange={(e) => {
                      setCoverUrlInput(e.target.value);
                      setRemoveCover(false);
                    }}
                    placeholder="https://example.com/book-cover.jpg"
                    className="h-10 rounded-xl border-black/15 bg-white text-xs"
                  />
                  {(coverUrlInput || product?.coverUrl || coverPreview) && (
                    <button
                      type="button"
                      onClick={() => {
                        setCoverUrlInput("");
                        setCoverName("");
                        setCoverPreview(null);
                        setRemoveCover(true);
                        if (coverRef.current) coverRef.current.value = "";
                      }}
                      className="h-10 shrink-0 rounded-xl border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 hover:bg-red-100"
                    >
                      মুছুন
                    </button>
                  )}
                </div>
              </div>
              <FileDrop
                label={product ? c.replacePdf : c.pdfFile}
                hint={c.pdfHint}
                accept="application/pdf"
                inputRef={pdfRef}
                fileName={pdfName}
                onChange={() => setPdfName(pdfRef.current?.files?.[0]?.name ?? "")}
                current={product?.filePath ? c.currentPdf : null}
                icon="pdf"
                chooseLabel={c.choose}
                removeLabel={c.remove}
              />
              <FileDrop
                label={c.previewPdf}
                hint={c.previewHint}
                accept="application/pdf"
                inputRef={previewRef}
                fileName={previewName}
                onChange={() => setPreviewName(previewRef.current?.files?.[0]?.name ?? "")}
                current={product?.previewPath ? c.currentPreview : null}
                icon="pdf"
                chooseLabel={c.choose}
                removeLabel={c.remove}
              />
            </div>
          </section>

          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                  <Layers className="size-4 text-brand" />
                  {c.bundleTitle}
                  <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-bold text-ink">
                    {bundleItems.length}
                  </span>
                </h2>
                <p className="mt-1 text-xs text-black/45">{c.bundleBlurb}</p>
              </div>
              <button
                type="button"
                onClick={addBundleItem}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-3.5 text-xs font-semibold text-white transition hover:bg-black"
              >
                <Plus className="size-3.5" /> {c.addBundlePdf}
              </button>
            </div>

            {bundleItems.length === 0 ? (
              <p className="mt-4 rounded-xl border border-dashed border-black/15 bg-black/[0.015] p-4 text-center text-xs text-black/45">
                {c.bundlePdfEmpty}
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {bundleItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-black/10 bg-[#faf9f5] p-3.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-2 grid size-6 shrink-0 place-items-center rounded-full bg-ink text-[11px] font-bold text-brand">
                        {idx + 1}
                      </span>
                      <div className="grid flex-1 gap-2.5 sm:grid-cols-[1fr_100px]">
                        <Input
                          value={item.title}
                          onChange={(e) => updateBundleItem(item.id, { title: e.target.value })}
                          placeholder={c.bundlePdfName}
                          className="h-10 rounded-xl border-black/15 bg-white text-sm"
                        />
                        <Input
                          type="number"
                          min={0}
                          value={item.pageCount ?? ""}
                          onChange={(e) =>
                            updateBundleItem(item.id, {
                              pageCount: e.target.value ? Number(e.target.value) : null,
                            })
                          }
                          placeholder={c.bundlePdfPages}
                          className="h-10 rounded-xl border-black/15 bg-white text-sm"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeBundleItem(item.id)}
                        aria-label={c.remove}
                        className="mt-1 grid size-8 shrink-0 place-items-center rounded-lg border border-black/10 bg-white text-black/45 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 pl-8">
                      <span className="truncate text-[11px] text-black/50">
                        {item.pendingFile
                          ? item.pendingFile.name
                          : item.filePath
                            ? c.bundlePdfUploaded
                            : c.pdfHint}
                      </span>
                      <label className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 text-[11px] font-semibold text-ink hover:border-ink">
                        <UploadCloud className="size-3.5" /> {c.choose}
                        <input
                          type="file"
                          accept="application/pdf"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0] ?? null;
                            updateBundleItem(item.id, {
                              pendingFile: file,
                              title: item.title || (file ? file.name.replace(/\.pdf$/i, "") : ""),
                            });
                          }}
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="space-y-5">
          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm">
            <h2 className="font-display text-base font-bold text-ink">{c.coverPreview}</h2>
            <div className="mt-3 overflow-hidden rounded-xl">
              <ProductCover
                product={{
                  title: title || c.yourTitle,
                  coverUrl: removeCover
                    ? null
                    : (coverPreview ?? (coverUrlInput.trim() || product?.coverUrl || null)),
                  category: c.preview,
                  pageCount: null,
                  edition: null,
                  accent: product?.accent,
                }}
                rounded="rounded-xl"
              />
            </div>
          </section>

          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm">
            <h2 className="font-display text-base font-bold text-ink">{c.pricing}</h2>
            <div className="mt-4 space-y-4">
              <div>
                <Label htmlFor="priceBdt" className="text-[13px] font-semibold text-black/70">{c.price}</Label>
                <Input
                  id="priceBdt"
                  name="priceBdt"
                  type="number"
                  min={0}
                  required
                  defaultValue={product?.priceBdt ?? 99}
                  className="mt-1.5 h-11 rounded-xl border-black/15"
                />
              </div>
              <div>
                <Label htmlFor="category" className="text-[13px] font-semibold text-black/70">{c.category}</Label>
                <select
                  id="category"
                  name="category"
                  defaultValue={product?.category ?? "Engineering"}
                  className="mt-1.5 h-11 w-full rounded-xl border border-black/15 bg-white px-3 text-sm text-ink outline-none focus:border-black/30"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="pageCount" className="text-[13px] font-semibold text-black/70">{c.pages}</Label>
                  <Input id="pageCount" name="pageCount" type="number" min={0} defaultValue={product?.pageCount ?? 0} className="mt-1.5 h-11 rounded-xl border-black/15" />
                </div>
                <div>
                  <Label htmlFor="sortOrder" className="text-[13px] font-semibold text-black/70">{c.sortOrder}</Label>
                  <Input id="sortOrder" name="sortOrder" type="number" min={0} defaultValue={product?.sortOrder ?? 0} className="mt-1.5 h-11 rounded-xl border-black/15" />
                </div>
              </div>
              <div>
                <Label htmlFor="edition" className="text-[13px] font-semibold text-black/70">{c.edition}</Label>
                <Input id="edition" name="edition" defaultValue={product?.edition ?? "2026 Edition"} className="mt-1.5 h-11 rounded-xl border-black/15" />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm">
            <h2 className="font-display text-base font-bold text-ink">{c.visibility}</h2>
            <div className="mt-4 space-y-3">
              <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-black/10 p-3">
                <input type="checkbox" name="isActive" value="true" defaultChecked={product?.isActive ?? true} className="mt-0.5 size-4 accent-black" />
                <span>
                  <span className="block text-xs font-bold text-ink">{c.active}</span>
                  <span className="block text-[11px] text-black/45">{c.activeHint}</span>
                </span>
              </label>
              <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-black/10 p-3">
                <input type="checkbox" name="isFeatured" value="true" defaultChecked={product?.isFeatured ?? false} className="mt-0.5 size-4 accent-black" />
                <span>
                  <span className="block text-xs font-bold text-ink">{c.featured}</span>
                  <span className="block text-[11px] text-black/45">{c.featuredHint}</span>
                </span>
              </label>
            </div>
          </section>

          <button
            type="submit"
            disabled={busy}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink text-sm font-semibold text-white transition hover:bg-black disabled:opacity-60"
          >
            {busy ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            {busy ? step || c.saving : product ? c.saveChanges : c.publish}
          </button>
        </div>
      </div>
    </form>
  );
}

function FileDrop({
  label,
  hint,
  accept,
  inputRef,
  fileName,
  onChange,
  current,
  icon,
  chooseLabel,
  removeLabel,
}: {
  label: string;
  hint: string;
  accept: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  fileName: string;
  onChange: () => void;
  current: string | null;
  icon: "image" | "pdf";
  chooseLabel: string;
  removeLabel: string;
}) {
  const Icon = icon === "image" ? ImageIcon : FileText;
  return (
    <div className="rounded-xl border border-dashed border-black/15 bg-black/[0.015] p-3.5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-black/45 shadow-sm">
            <Icon className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold text-ink">{label}</p>
            <p className="truncate text-[11px] text-black/40">{fileName || current || hint}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 text-[11px] font-semibold text-ink hover:border-ink"
        >
          <UploadCloud className="size-3.5" /> {chooseLabel}
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={onChange}
      />
      {fileName && (
        <button
          type="button"
          onClick={() => {
            if (inputRef.current) inputRef.current.value = "";
            onChange();
          }}
          className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-black/35 hover:text-red-600"
        >
          <X className="size-3" /> {removeLabel}
        </button>
      )}
    </div>
  );
}