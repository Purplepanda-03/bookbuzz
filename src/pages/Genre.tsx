import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/Navbar";
import { AdBanner } from "@/components/AdBanner";
import { BookCard, BookCardSkeleton } from "@/components/BookCard";
import { searchBooks, getGenreQueries, getCoverImage, filterFictionBooks } from "@/lib/googleBooks";

const MIN_RESULTS = 15;
const PAGE_SIZE = 40;

const GENRE_DESCRIPTIONS: Record<string, string> = {
  Crime: "Gritty detective stories, heists, and criminal masterminds",
  "Dark Romance": "Forbidden love, morally grey characters, and heart-wrenching tension",
  Fantasy: "Dragons, magic systems, and worlds that feel more real than our own",
  Thriller: "Non-stop suspense, twists, and heroes who barely survive",
  Mystery: "Clues, red herrings, and satisfying reveals",
  "Sci-Fi": "Future civilisations, space opera, and big ideas wrapped in adventure",
};

export default function GenrePage() {
  const [, params] = useRoute("/genre/:genre");
  const [, navigate] = useLocation();
  const genre = decodeURIComponent(params?.genre ?? "");

  const [page, setPage] = useState(0);
  const queries = getGenreQueries(genre);

  const primaryQuery = useQuery({
    queryKey: ["books", genre, "primary", page],
    queryFn: () => searchBooks(queries.primary, PAGE_SIZE, page * PAGE_SIZE),
    enabled: !!genre,
  });

  const primaryItems = primaryQuery.data?.items ?? [];
  const primaryTotal = primaryQuery.data?.totalItems ?? 0;
  const primaryFiltered = primaryQuery.isSuccess
    ? filterFictionBooks(primaryItems)
    : [];

  const needsFallback =
    primaryQuery.isSuccess &&
    primaryFiltered.length < MIN_RESULTS &&
    page === 0;

  const fallbackQuery = useQuery({
    queryKey: ["books", genre, "fallback", page],
    queryFn: () => searchBooks(queries.fallback, PAGE_SIZE, page * PAGE_SIZE),
    enabled: needsFallback,
  });

  const isLoading = primaryQuery.isLoading || (needsFallback && fallbackQuery.isLoading);
  const isError = primaryQuery.isError;

  const books = (() => {
    if (needsFallback && fallbackQuery.isSuccess) {
      const fallbackItems = fallbackQuery.data?.items ?? [];
      const merged = [...primaryItems];
      const seen = new Set(merged.map((b) => b.id));
      for (const b of fallbackItems) {
        if (!seen.has(b.id)) {
          merged.push(b);
          seen.add(b.id);
        }
      }
      return filterFictionBooks(merged);
    }
    return filterFictionBooks(primaryItems);
  })();

  const hasCover = books.filter((b) => getCoverImage(b));
  const displayBooks = hasCover.length >= 5 ? hasCover : books;

  const total = needsFallback
    ? Math.max(primaryTotal, fallbackQuery.data?.totalItems ?? 0)
    : primaryTotal;

  const hasMore = (page + 1) * PAGE_SIZE < Math.min(total, 200);
  const hasPrev = page > 0;

  return (
    <div className="min-h-screen" style={{ background: "hsl(220 13% 6%)" }}>
      <Navbar />

      {/* ===== TOP AD BANNER ===== */}
      <div className="px-4 md:px-8 pt-2 pb-4">
        <AdBanner slot="genre-top-banner" label="Advertisement" />
      </div>

      {/* Header */}
      <section className="px-4 md:px-8 py-6">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sm mb-6 transition-colors focus:outline-none"
          style={{ color: "hsl(220 10% 50%)" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "hsl(14 100% 57%)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "hsl(220 10% 50%)")}
        >
          ← Back to Browse
        </button>
        <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-2" style={{ color: "hsl(14 100% 57%)" }}>
          Genre
        </p>
        <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2" style={{ color: "hsl(0 0% 96%)" }}>
          {genre}
        </h1>
        {GENRE_DESCRIPTIONS[genre] && (
          <p className="text-base" style={{ color: "hsl(220 10% 55%)" }}>
            {GENRE_DESCRIPTIONS[genre]}
          </p>
        )}
        {!isLoading && total > 0 && (
          <p className="text-xs mt-2" style={{ color: "hsl(220 10% 40%)" }}>
            {displayBooks.length} books shown · {total.toLocaleString()} found
          </p>
        )}
      </section>

      {/* Error */}
      {isError && (
        <div className="px-4 md:px-8 py-12 text-center">
          <p className="text-4xl mb-4">⚠️</p>
          <p className="text-base font-semibold mb-2" style={{ color: "hsl(0 72% 65%)" }}>
            Couldn't load books
          </p>
          <p className="text-sm" style={{ color: "hsl(220 10% 50%)" }}>
            Check your API key or internet connection and try again.
          </p>
          <button
            onClick={() => primaryQuery.refetch()}
            className="mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: "hsl(14 100% 57%)", color: "white" }}
          >
            Retry
          </button>
        </div>
      )}

      {/* Book grid */}
      <section className="px-4 md:px-8 pb-4">
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {Array.from({ length: 20 }).map((_, i) => (
              <BookCardSkeleton key={i} />
            ))}
          </div>
        ) : displayBooks.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {displayBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          /* Empty state */
          <div
            className="rounded-2xl flex flex-col items-center justify-center py-20 gap-4 text-center"
            style={{ background: "hsl(220 13% 9%)", border: "1px solid hsl(220 10% 14%)" }}
          >
            <span className="text-5xl">📚</span>
            <p className="text-base font-semibold" style={{ color: "hsl(0 0% 80%)" }}>
              No books found for {genre}
            </p>
            <p className="text-sm max-w-sm" style={{ color: "hsl(220 10% 48%)" }}>
              Google Books didn't return results for this genre right now. Try another genre or check back later.
            </p>
            <button
              onClick={() => navigate("/")}
              className="mt-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
              style={{ background: "hsl(14 100% 57%)", color: "white" }}
            >
              Browse Other Genres
            </button>
          </div>
        )}
      </section>

      {/* ===== MID-GRID AD BANNER ===== */}
      {!isLoading && displayBooks.length > 0 && (
        <div className="px-4 md:px-8 py-6">
          <AdBanner slot="genre-mid-banner" label="Advertisement" />
        </div>
      )}

      {/* Pagination */}
      {!isLoading && displayBooks.length > 0 && (
        <div className="px-4 md:px-8 py-8 flex items-center justify-center gap-4">
          <button
            onClick={() => { setPage((p) => p - 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            disabled={!hasPrev}
            className="px-5 py-2.5 rounded-lg text-sm font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              background: "hsl(220 13% 13%)",
              color: "hsl(0 0% 90%)",
              border: "1px solid hsl(220 10% 18%)",
            }}
          >
            ← Previous
          </button>
          <span className="text-sm" style={{ color: "hsl(220 10% 50%)" }}>
            Page {page + 1}
          </span>
          <button
            onClick={() => { setPage((p) => p + 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            disabled={!hasMore}
            className="px-5 py-2.5 rounded-lg text-sm font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              background: hasMore ? "hsl(14 100% 57%)" : "hsl(220 13% 10%)",
              color: hasMore ? "hsl(0 0% 100%)" : "hsl(0 0% 60%)",
              border: "1px solid hsl(220 10% 18%)",
            }}
          >
            Next →
          </button>
        </div>
      )}

    </div>
  );
}
