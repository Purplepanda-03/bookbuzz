import { useLocation } from "wouter";
import { StarRating } from "./StarRating";
import { BookVolume, getCoverImage, truncate } from "@/lib/googleBooks";
import { useReadingList } from "@/hooks/useReadingList";

interface BookCardProps {
  book: BookVolume;
}

export function BookCard({ book }: BookCardProps) {
  const [, navigate] = useLocation();
  const { addBook, removeBook, isSaved } = useReadingList();
  const cover = getCoverImage(book);
  const title = book.volumeInfo.title;
  const author = book.volumeInfo.authors?.[0] ?? "Unknown Author";
  const rating = book.volumeInfo.averageRating;
  const ratingCount = book.volumeInfo.ratingsCount;
  const saved = isSaved(book.id);

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (saved) {
      removeBook(book.id);
    } else {
      addBook(book, cover);
    }
  };

  return (
    <div
      className="book-card group flex flex-col rounded-xl overflow-hidden relative"
      style={{ background: "hsl(220 13% 9%)", border: "1px solid hsl(220 10% 14%)" }}
    >
      {/* Bookmark button */}
      <button
        onClick={handleBookmark}
        className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 focus:outline-none"
        style={{
          background: saved ? "hsl(14 100% 57%)" : "rgba(0,0,0,0.65)",
          backdropFilter: "blur(4px)",
          border: `1px solid ${saved ? "hsl(14 100% 57%)" : "rgba(255,255,255,0.15)"}`,
        }}
        aria-label={saved ? "Remove from reading list" : "Save to reading list"}
        title={saved ? "Remove from list" : "Save to My List"}
      >
        <span className="text-sm">{saved ? "🔖" : "＋"}</span>
      </button>

      {/* Cover image */}
      <button
        onClick={() => navigate(`/book/${book.id}`)}
        className="relative w-full aspect-[2/3] overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        style={{ background: "hsl(220 13% 12%)" }}
        aria-label={`View details for ${title}`}
      >
        {cover ? (
          <img
            src={cover}
            alt={`Cover of ${title}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4">
            <span className="text-center text-xs leading-snug" style={{ color: "hsl(220 10% 40%)" }}>
              {truncate(title, 60)}
            </span>
          </div>
        )}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)" }}
        />
      </button>

      {/* Info */}
      <button
        onClick={() => navigate(`/book/${book.id}`)}
        className="p-3 flex flex-col gap-1.5 flex-1 text-left focus:outline-none"
      >
        <h3 className="text-sm font-semibold leading-tight line-clamp-2" style={{ color: "hsl(0 0% 95%)" }}>
          {title}
        </h3>
        <p className="text-xs leading-tight truncate" style={{ color: "hsl(220 10% 55%)" }}>
          {author}
        </p>
        <StarRating rating={rating} count={ratingCount} size="sm" />
      </button>
    </div>
  );
}

export function BookCardSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden flex flex-col" style={{ background: "hsl(220 13% 9%)", border: "1px solid hsl(220 10% 14%)" }}>
      <div className="w-full aspect-[2/3] skeleton" />
      <div className="p-3 flex flex-col gap-2">
        <div className="h-4 w-3/4 skeleton rounded" />
        <div className="h-3 w-1/2 skeleton rounded" />
        <div className="h-3 w-1/3 skeleton rounded" />
      </div>
    </div>
  );
}
