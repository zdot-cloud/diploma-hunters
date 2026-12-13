import Image from "next/image";
import { FileText } from "lucide-react";
import { assetUrl } from "@/lib/assetPath";
import { BookProduct } from "@/types/store";

export function PdfCover({
  book,
  compact = false,
}: {
  book: BookProduct;
  compact?: boolean;
}) {
  if (book.coverImageUrl) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-slate-200 bg-[#0B1628] ${
          compact ? "aspect-[16/10]" : "aspect-[16/11]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={book.coverImageUrl}
          alt={book.shortTitle}
          draggable={false}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#0B1628]/85 px-3 py-2 text-[11px] text-white">
          <span className="font-bold text-[#F5A623]">
            কোড: {book.subjectCode}
          </span>
          <span>{book.totalPages} পেজ</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-xl border-l-4 border-[#F5A623] text-white ${
        compact ? "min-h-[140px] p-4" : "min-h-[168px] p-5"
      }`}
      style={{ backgroundColor: book.coverColor || "#0B1628" }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-amber-200">
          ১ম সেমিস্টার
        </span>
        <span className="text-[11px] font-semibold text-slate-300">
          কোড: {book.subjectCode}
        </span>
      </div>

      <div className="my-3">
        <h3
          className={`font-heading font-bold leading-snug text-white ${
            compact ? "text-base" : "text-xl"
          }`}
        >
          {book.shortTitle}
        </h3>
      </div>

      <div className="flex items-center justify-between border-t border-white/15 pt-2.5 text-[11px] text-slate-300">
        <span className="inline-flex items-center gap-1">
          <FileText className="h-3.5 w-3.5 text-[#F5A623]" />
          {book.totalPages} পেজ
        </span>
        <span className="inline-flex items-center gap-1.5 font-semibold text-white">
          <span className="relative inline-block h-4 w-4 overflow-hidden rounded-full bg-white">
            <Image
              src={assetUrl("/images/channel-logo.jpg")}
              alt="Diploma Hunters"
              fill
              sizes="16px"
              className="object-cover"
            />
          </span>
          @Diplomahunters
        </span>
      </div>
    </div>
  );
}
