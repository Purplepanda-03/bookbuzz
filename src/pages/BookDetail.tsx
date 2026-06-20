import { useRef, useState } from "react";
import { useRoute, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/Navbar";
import { AdBanner } from "@/components/AdBanner";
import { StarRating } from "@/components/StarRating";
import { getBook, getCoverImage, stripHtml } from "@/lib/googleBooks";
import { useReadingList } from "@/hooks/useReadingList";

const AFFILIATE_TAG = "YOUR-AFFILIATE-ID";
const KU_URL = `https://www.amazon.com/kindle-dbs/hz/subscribe/ku?tag=${AFFILIATE_TAG}`;

function getAmazonUrl(title: string) {
  const encoded = encodeURIComponent(title).replace(/%20/g, "+");
  return `https://www.amazon.com/s?k=${encoded}&tag=${AFFILIATE_TAG}`;
}

export default function BookDetail() {
  const [, params] = useRoute("/book/:id");
  const [, navigate] = useLocation();
  const id = params?.id ?? "";

  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { data: book, isLoading, isError } = useQuery({
    queryKey: ["book", id],
    queryFn: () => getBook(id),
    enabled: !!id,
  });

  const cover = book ? getCoverImage(book) : "";
  const info = book?.volumeInfo;

  const { addBook, removeBook, isSaved } = useReadingList();
  const saved = book ? isSaved(book.id) : false;

  const handleBookmark = () => {
    if (!book) return;
    if (saved) {
      removeBook(book.id);
    } else {
      addBook(book, cover);
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (audioPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setAudioPlaying(!audioPlaying);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen" style={{ background: "hsl(220 13% 6%)" }}>
      <Navbar />

      {/* ===== TOP AD BANNER ===== */}
      <div className="px-4 md:px-8 pt-2 pb-4">
        <AdBanner slot="detail-top-banner" label="Advertisement" />
      </div>

      {/* Back */}
      <div className="px-4 md:px-8 pt-4">
        <button
          onClick={() => navigate(-1 as never)}
          className="flex items-center gap-2 text-sm mb-2 transition-colors focus:outline-none"
          style={{ color: "hsl(220 10% 50%)" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "hsl(14 100% 57%)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "hsl(220 10% 50%)")}
        >
          ← Back
        </button>
      </div>

      {/* Loading skeleton */}
      {isLoading && (
        <div className="px-4 md:px-8 py-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-48 md:w-56 flex-shrink-0 mx-auto md:mx-0">
              <div className="w-full aspect-[2/3] skeleton rounded-xl" />
            </div>
            <div className="flex-1 flex flex-col gap-4 pt-2">
              <div className="h-8 w-2/3 skeleton rounded" />
              <div className="h-5 w-1/3 skeleton rounded" />
              <div className="h-4 w-1/4 skeleton rounded" />
              <div className="h-32 skeleton rounded mt-4" />
            </div>
          </div>
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="px-4 md:px-8 py-16 text-center">
          <p style={{ color: "hsl(0 72% 60%)" }}>Failed to load book details.</p>
        </div>
      )}

      {/* Content */}
      {book && info && (
        <>
          {/* Blurred background cover */}
          {cover && (
            <div className="absolute top-0 left-0 right-0 h-[420px] pointer-events-none" style={{ zIndex: 0 }} aria-hidden>
              <img src={cover} alt="" className="w-full h-full object-cover opacity-10 blur-2xl scale-110" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 0%, hsl(220 13% 6%) 80%)" }} />
            </div>
          )}

          <div className="relative z-10 px-4 md:px-8 py-6">
            <div className="flex flex-col md:flex-row gap-8 max-w-4xl">
              {/* Cover */}
              <div className="flex-shrink-0 mx-auto md:mx-0 w-44 md:w-52">
                {cover ? (
                  <img
                    src={cover}
                    alt={`Cover of ${info.title}`}
                    className="w-full rounded-xl shadow-2xl"
                    style={{ boxShadow: "0 25px 60px rgba(0,0,0,0.7)" }}
                  />
                ) : (
                  <div
                    className="w-full aspect-[2/3] rounded-xl flex items-center justify-center p-4"
                    style={{ background: "hsl(220 13% 12%)", border: "1px solid hsl(220 10% 16%)" }}
                  >
                    <span className="text-xs text-center" style={{ color: "hsl(220 10% 45%)" }}>{info.title}</span>
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="flex-1 flex flex-col gap-4">
                {/* Categories */}
                {info.categories && (
                  <div className="flex flex-wrap gap-2">
                    {info.categories.slice(0, 3).map((c) => (
                      <span
                        key={c}
                        className="text-xs font-medium px-3 py-1 rounded-full"
                        style={{ background: "hsl(14 100% 57% / 0.15)", color: "hsl(14 100% 65%)", border: "1px solid hsl(14 100% 57% / 0.3)" }}
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                )}

                <h1 className="text-3xl md:text-4xl font-black tracking-tight leading-tight" style={{ color: "hsl(0 0% 96%)" }}>
                  {info.title}
                </h1>

                {info.authors && (
                  <p className="text-lg font-medium" style={{ color: "hsl(220 10% 65%)" }}>
                    by {info.authors.join(", ")}
                  </p>
                )}

                <StarRating rating={info.averageRating} count={info.ratingsCount} size="lg" />

                <div className="flex flex-wrap gap-4 text-sm" style={{ color: "hsl(220 10% 50%)" }}>
                  {info.publishedDate && <span>Published {info.publishedDate.slice(0, 4)}</span>}
                  {info.publisher && <span>· {info.publisher}</span>}
                  {info.pageCount && <span>· {info.pageCount} pages</span>}
                  {info.language && <span>· {info.language.toUpperCase()}</span>}
                </div>

                {/* Description */}
                {info.description && (
                  <div
                    className="rounded-xl p-4 text-sm leading-relaxed"
                    style={{
                      background: "hsl(220 13% 9%)",
                      border: "1px solid hsl(220 10% 14%)",
                      color: "hsl(220 10% 70%)",
                      maxHeight: 240,
                      overflowY: "auto",
                    }}
                  >
                    {stripHtml(info.description)}
                  </div>
                )}

                {/* Action buttons */}
                <div className="flex flex-wrap gap-3 mt-1">
                  {/* Amazon Kindle — primary CTA */}
                  <a
                    href={getAmazonUrl(info.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all hover:opacity-90 active:scale-95 focus:outline-none"
                    style={{ background: "#FF9900", color: "#111" }}
                  >
                    <span>📱</span> Read on Amazon Kindle
                  </a>

                  {/* Google Preview */}
                  {info.previewLink && (
                    <a
                      href={info.previewLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90 active:scale-95 focus:outline-none"
                      style={{
                        background: "hsl(220 13% 13%)",
                        color: "hsl(0 0% 88%)",
                        border: "1px solid hsl(220 10% 20%)",
                      }}
                    >
                      <span>📖</span> Preview on Google Books
                    </a>
                  )}

                  {/* Bookmark */}
                  <button
                    onClick={handleBookmark}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90 focus:outline-none"
                    style={{
                      background: saved ? "hsl(14 100% 57% / 0.15)" : "hsl(220 13% 13%)",
                      color: saved ? "hsl(14 100% 65%)" : "hsl(0 0% 75%)",
                      border: saved ? "1px solid hsl(14 100% 57% / 0.4)" : "1px solid hsl(220 10% 20%)",
                    }}
                  >
                    <span>{saved ? "🔖" : "＋"}</span>
                    {saved ? "Saved to My List" : "Save to My List"}
                  </button>
                </div>
              </div>
            </div>

            {/* Kindle Unlimited banner */}
            <div className="max-w-4xl mt-8">
              <a
                href={KU_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 w-full rounded-2xl p-5 transition-all hover:opacity-95 focus:outline-none flex-wrap"
                style={{
                  background: "linear-gradient(135deg, #92400e 0%, #b45309 50%, #d97706 100%)",
                }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📚</span>
                  <div>
                    <p className="font-bold text-white text-sm">Get Kindle Unlimited Free Trial</p>
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.8)" }}>
                      Read this and millions more books free for 30 days
                    </p>
                  </div>
                </div>
                <span
                  className="px-4 py-2 rounded-lg text-xs font-bold flex-shrink-0"
                  style={{ background: "white", color: "#92400e" }}
                >
                  Try Free →
                </span>
              </a>
            </div>

            {/* ===== MID-PAGE AD BANNER ===== */}
            <div className="max-w-4xl mt-6 mb-4">
              <AdBanner slot="detail-mid-banner" label="Advertisement" />
            </div>

            {/* Audio Player Section */}
            <div
              className="max-w-4xl mt-4 rounded-2xl p-6"
              style={{ background: "hsl(220 13% 9%)", border: "1px solid hsl(220 10% 14%)" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xl">🎧</span>
                <div>
                  <h2 className="text-base font-bold" style={{ color: "hsl(0 0% 92%)" }}>
                    Audiobook Preview
                  </h2>
                  <p className="text-xs" style={{ color: "hsl(220 10% 45%)" }}>
                    Public domain audiobook — via LibriVox
                  </p>
                </div>
              </div>

              {/* Hidden audio element — swap src for a real LibriVox MP3 URL */}
              <audio
                ref={audioRef}
                src=""
                onTimeUpdate={() => setAudioTime(audioRef.current?.currentTime ?? 0)}
                onLoadedMetadata={() => setAudioDuration(audioRef.current?.duration ?? 0)}
                onEnded={() => setAudioPlaying(false)}
              />

              {/* Player UI */}
              <div className="rounded-xl p-4 flex flex-col gap-3" style={{ background: "hsl(220 13% 12%)" }}>
                <div className="flex items-center gap-4">
                  <button
                    onClick={togglePlay}
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all hover:scale-105 active:scale-95 focus:outline-none"
                    style={{ background: "hsl(14 100% 57%)" }}
                    aria-label={audioPlaying ? "Pause" : "Play"}
                  >
                    {audioPlaying ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                        <rect x="6" y="4" width="4" height="16" rx="1" />
                        <rect x="14" y="4" width="4" height="16" rx="1" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                        <path d="M8 5.14v14l11-7-11-7z" />
                      </svg>
                    )}
                  </button>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: "hsl(0 0% 90%)" }}>
                      {info.title}
                    </p>
                    <p className="text-xs" style={{ color: "hsl(220 10% 45%)" }}>
                      {info.authors?.[0] ?? "Unknown"} · Public Domain
                    </p>
                  </div>

                  <span className="text-xs flex-shrink-0" style={{ color: "hsl(220 10% 50%)" }}>
                    {formatTime(audioTime)}{audioDuration ? ` / ${formatTime(audioDuration)}` : ""}
                  </span>
                </div>

                <div
                  className="w-full h-1.5 rounded-full overflow-hidden cursor-pointer"
                  style={{ background: "hsl(220 10% 20%)" }}
                  onClick={(e) => {
                    if (!audioRef.current || !audioDuration) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pct = (e.clientX - rect.left) / rect.width;
                    audioRef.current.currentTime = pct * audioDuration;
                  }}
                >
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: audioDuration ? `${(audioTime / audioDuration) * 100}%` : "0%",
                      background: "hsl(14 100% 57%)",
                    }}
                  />
                </div>

                <p className="text-xs text-center" style={{ color: "hsl(220 10% 38%)" }}>
                  Placeholder — attach a LibriVox or archive.org MP3 URL to enable playback
                </p>
              </div>
            </div>
          </div>
        </>
      )}

    </div>
  );
}
