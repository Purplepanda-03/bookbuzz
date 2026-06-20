import { useLocation } from "wouter";
import { useReadingList } from "@/hooks/useReadingList";

export function Navbar() {
  const [, navigate] = useLocation();
  const { list } = useReadingList();

  return (
    <header
      className="sticky top-0 z-50 w-full px-4 md:px-8 py-4 flex items-center justify-between"
      style={{
        background: "linear-gradient(to bottom, hsl(220 13% 5%) 0%, transparent 100%)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid hsl(220 10% 12%)",
      }}
    >
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 focus:outline-none"
        aria-label="Go to home"
      >
        <span
          className="text-2xl font-black tracking-tight"
          style={{
            background: "linear-gradient(135deg, hsl(14 100% 57%) 0%, hsl(35 100% 65%) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          BookBuzz
        </span>
      </button>

      <nav className="flex items-center gap-5">
        <button
          onClick={() => navigate("/")}
          className="text-sm font-medium transition-colors"
          style={{ color: "hsl(220 10% 60%)" }}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "hsl(0 0% 96%)")}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "hsl(220 10% 60%)")}
        >
          Browse
        </button>
        <button
          onClick={() => navigate("/my-list")}
          className="relative flex items-center gap-1.5 text-sm font-medium transition-colors focus:outline-none"
          style={{ color: "hsl(220 10% 60%)" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "hsl(0 0% 96%)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "hsl(220 10% 60%)")}
        >
          <span>🔖</span>
          <span>My List</span>
          {list.length > 0 && (
            <span
              className="absolute -top-2 -right-3 text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold"
              style={{ background: "hsl(14 100% 57%)", color: "white", fontSize: 10 }}
            >
              {list.length > 9 ? "9+" : list.length}
            </span>
          )}
        </button>
      </nav>
    </header>
  );
}
