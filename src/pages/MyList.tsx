import { useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { useReadingList } from "@/hooks/useReadingList";
import { StarRating } from "@/components/StarRating";

export default function MyList() {
  const [, navigate] = useLocation();
  const { list, removeBook } = useReadingList();

  return (
    <div className="min-h-screen" style={{ background: "hsl(220 13% 6%)" }}>
      <Navbar />

      <section className="px-4 md:px-8 py-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sm mb-6 transition-colors focus:outline-none"
          style={{ color: "hsl(220 10% 50%)" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "hsl(14 100% 57%)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "hsl(220 10% 50%)")}
        >
          ← Back to Browse
        </button>

        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">🔖</span>
          <h1 className="text-3xl font-black tracking-tight" style={{ color: "hsl(0 0% 96%)" }}>
            My Reading List
          </h1>
        </div>
        <p className="text-sm mb-8" style={{ color: "hsl(220 10% 50%)" }}>
          {list.length === 0
            ? "No books saved yet — bookmark books while browsing to add them here."
            : `${list.length} book${list.length === 1 ? "" : "s"} saved`}
        </p>

        {list.length === 0 ? (
          <div
            className="rounded-2xl flex flex-col items-center justify-center py-20 gap-4 text-center"
            style={{ background: "hsl(220 13% 9%)", border: "1px solid hsl(220 10% 14%)" }}
          >
            <span className="text-5xl">📚</span>
            <p className="text-base font-semibold" style={{ color: "hsl(0 0% 80%)" }}>Your list is empty</p>
            <p className="text-sm max-w-xs" style={{ color: "hsl(220 10% 48%)" }}>
              Tap the bookmark icon on any book to save it here for later.
            </p>
            <button
              onClick={() => navigate("/")}
              className="mt-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
              style={{ background: "hsl(14 100% 57%)", color: "white" }}
            >
              Browse Books
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {list.map((book) => (
              <div
                key={book.id}
                className="flex items-center gap-4 rounded-xl p-4 transition-all"
                style={{ background: "hsl(220 13% 9%)", border: "1px solid hsl(220 10% 14%)" }}
              >
                {/* Cover */}
                <button
                  onClick={() => navigate(`/book/${book.id}`)}
                  className="flex-shrink-0 focus:outline-none"
                  aria-label={`View ${book.title}`}
                >
                  {book.cover ? (
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="w-14 h-20 object-cover rounded-lg shadow-lg"
                    />
                  ) : (
                    <div
                      className="w-14 h-20 rounded-lg flex items-center justify-center"
                      style={{ background: "hsl(220 13% 14%)" }}
                    >
                      <span className="text-xl">📖</span>
                    </div>
                  )}
                </button>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <button
                    onClick={() => navigate(`/book/${book.id}`)}
                    className="text-left focus:outline-none"
                  >
                    <h3
                      className="font-semibold text-sm leading-snug line-clamp-2 hover:underline"
                      style={{ color: "hsl(0 0% 93%)" }}
                    >
                      {book.title}
                    </h3>
                  </button>
                  <p className="text-xs mt-0.5 truncate" style={{ color: "hsl(220 10% 52%)" }}>
                    {book.author}
                  </p>
                  <div className="mt-1.5">
                    <StarRating rating={book.rating} size="sm" />
                  </div>
                  <p className="text-xs mt-1" style={{ color: "hsl(220 10% 38%)" }}>
                    Saved {new Date(book.savedAt).toLocaleDateString()}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 flex-shrink-0">
                  <button
                    onClick={() => navigate(`/book/${book.id}`)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:opacity-90"
                    style={{ background: "hsl(14 100% 57%)", color: "white" }}
                  >
                    View
                  </button>
                  <button
                    onClick={() => removeBook(book.id)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:opacity-80"
                    style={{ background: "hsl(220 13% 14%)", color: "hsl(220 10% 55%)", border: "1px solid hsl(220 10% 18%)" }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
