import { useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { AdBanner } from "@/components/AdBanner";

const GENRES = [
  { name: "Crime", icon: "🔍", color: "from-red-900/60 to-red-800/40", border: "border-red-800/40" },
  { name: "Dark Romance", icon: "🥀", color: "from-rose-950/70 to-pink-900/40", border: "border-rose-800/40" },
  { name: "Fantasy", icon: "🐉", color: "from-violet-950/70 to-purple-900/40", border: "border-violet-800/40" },
  { name: "Thriller", icon: "⚡", color: "from-amber-950/70 to-yellow-900/40", border: "border-amber-800/40" },
  { name: "Mystery", icon: "🌒", color: "from-slate-900/80 to-blue-950/60", border: "border-slate-700/40" },
  { name: "Sci-Fi", icon: "🚀", color: "from-cyan-950/70 to-teal-900/40", border: "border-cyan-800/40" },
];

const FEATURED = [
  { name: "Crime", desc: "Dark deeds & deadly investigations" },
  { name: "Thriller", desc: "Edge-of-your-seat suspense" },
  { name: "Fantasy", desc: "Worlds beyond imagination" },
];

const WATTPAD_STORIES = [
  {
    title: "After",
    author: "Anna Todd",
    genre: "Dark Romance",
    genreColor: "#e11d48",
    url: "https://www.wattpad.com/story/7853021",
    desc: "A girl-next-door falls for a tattooed bad boy who challenges everything she knows.",
  },
  {
    title: "The Bad Boy's Girl",
    author: "Blair Holden",
    genre: "Dark Romance",
    genreColor: "#e11d48",
    url: "https://www.wattpad.com/story/8058503",
    desc: "Childhood rivals, one house, and sparks that won't quit.",
  },
  {
    title: "The Dragon King",
    author: "Various",
    genre: "Fantasy",
    genreColor: "#7c3aed",
    url: "https://www.wattpad.com/story/60275404",
    desc: "An epic fantasy of power, dragons, and forbidden alliances.",
  },
  {
    title: "Deadly Attraction",
    author: "Various",
    genre: "Crime / Thriller",
    genreColor: "#dc2626",
    url: "https://www.wattpad.com/story/30338073",
    desc: "When obsession turns deadly, no one is safe.",
  },
];

const ROYAL_ROAD_STORIES = [
  {
    title: "The Wandering Inn",
    author: "pirateaba",
    genre: "Fantasy",
    genreColor: "#7c3aed",
    url: "https://www.royalroad.com/fiction/9469",
    desc: "A young woman falls into another world and opens an inn at a crossroads of civilisations.",
    chapters: "2000+ chapters",
  },
  {
    title: "Dungeon Crawler Carl",
    author: "Matt Dinniman",
    genre: "Sci-Fi / LitRPG",
    genreColor: "#0891b2",
    url: "https://www.royalroad.com/fiction/21210",
    desc: "An ex-military man and his princess cat survive a game-show apocalypse one dungeon at a time.",
    chapters: "900+ chapters",
  },
];

const KU_URL = "https://www.amazon.com/kindle-dbs/hz/subscribe/ku?tag=YOUR-AFFILIATE-ID";

export default function Home() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen" style={{ background: "hsl(220 13% 6%)" }}>
      <Navbar />

      {/* ===== TOP AD BANNER ===== */}
      <div className="px-4 md:px-8 pt-2 pb-4">
        <AdBanner slot="home-top-banner" label="Advertisement" />
      </div>

      {/* Hero */}
      <section className="px-4 md:px-8 py-8 md:py-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: "hsl(14 100% 57%)" }}>
            Discover your next obsession
          </p>
          <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight mb-4" style={{ color: "hsl(0 0% 96%)" }}>
            Books that keep<br />you up all night.
          </h1>
          <p className="text-base md:text-lg" style={{ color: "hsl(220 10% 55%)" }}>
            Browse trending reads by genre — from heart-pounding thrillers to sweeping fantasy epics.
          </p>
        </div>
      </section>

      {/* Featured genre spotlight */}
      <section className="px-4 md:px-8 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FEATURED.map((f) => (
            <button
              key={f.name}
              onClick={() => navigate(`/genre/${encodeURIComponent(f.name)}`)}
              className="relative rounded-2xl overflow-hidden text-left p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all duration-200 hover:-translate-y-1"
              style={{
                background: "linear-gradient(135deg, hsl(220 13% 10%), hsl(220 13% 13%))",
                border: "1px solid hsl(220 10% 16%)",
                minHeight: 120,
              }}
            >
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background:
                    f.name === "Crime"
                      ? "radial-gradient(circle at top right, hsl(0 80% 40%), transparent 60%)"
                      : f.name === "Thriller"
                      ? "radial-gradient(circle at top right, hsl(35 90% 40%), transparent 60%)"
                      : "radial-gradient(circle at top right, hsl(270 70% 50%), transparent 60%)",
                }}
              />
              <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: "hsl(14 100% 57%)" }}>
                Trending
              </p>
              <h2 className="text-xl font-bold mb-1" style={{ color: "hsl(0 0% 96%)" }}>{f.name}</h2>
              <p className="text-sm" style={{ color: "hsl(220 10% 55%)" }}>{f.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Genre grid */}
      <section className="px-4 md:px-8 mb-6">
        <h2 className="text-lg font-bold mb-5 tracking-tight" style={{ color: "hsl(0 0% 90%)" }}>
          Browse by Genre
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {GENRES.map((genre) => (
            <button
              key={genre.name}
              onClick={() => navigate(`/genre/${encodeURIComponent(genre.name)}`)}
              className={`genre-pill relative group rounded-2xl overflow-hidden flex flex-col items-center justify-center gap-3 py-8 px-4 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary border ${genre.border}`}
              style={{
                background: "linear-gradient(135deg, hsl(220 13% 9%), hsl(220 13% 12%))",
                minHeight: 130,
              }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${genre.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />
              <span className="relative text-3xl">{genre.icon}</span>
              <span className="relative text-sm font-semibold" style={{ color: "hsl(0 0% 90%)" }}>
                {genre.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ===== KINDLE UNLIMITED BANNER ===== */}
      <section className="px-4 md:px-8 py-6">
        <a
          href={KU_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full rounded-2xl overflow-hidden transition-all hover:opacity-95 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
          style={{
            background: "linear-gradient(135deg, #b45309 0%, #d97706 40%, #f59e0b 70%, #fbbf24 100%)",
          }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 md:px-10">
            <div className="flex items-center gap-4">
              <span className="text-4xl">📚</span>
              <div>
                <p className="text-lg md:text-xl font-black text-white leading-tight">
                  Read millions of books free
                </p>
                <p className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.85)" }}>
                  Try Kindle Unlimited — unlimited reading, unlimited listening
                </p>
              </div>
            </div>
            <div
              className="flex-shrink-0 px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all hover:scale-105"
              style={{ background: "white", color: "#92400e" }}
            >
              Start Free 30-Day Trial →
            </div>
          </div>
        </a>
      </section>

      {/* ===== WATTPAD — FREE TO READ NOW ===== */}
      <section className="px-4 md:px-8 py-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xl">📖</span>
          <h2 className="text-lg font-bold tracking-tight" style={{ color: "hsl(0 0% 90%)" }}>
            Free to Read Now
          </h2>
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ background: "hsl(338 80% 55% / 0.15)", color: "hsl(338 80% 65%)", border: "1px solid hsl(338 80% 55% / 0.3)" }}
          >
            Wattpad
          </span>
        </div>
        <p className="text-sm mb-5" style={{ color: "hsl(220 10% 50%)" }}>
          Popular stories you can read completely free
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WATTPAD_STORIES.map((story) => (
            <div
              key={story.url}
              className="flex flex-col rounded-xl overflow-hidden"
              style={{ background: "hsl(220 13% 9%)", border: "1px solid hsl(220 10% 14%)" }}
            >
              <div className="p-4 flex-1 flex flex-col gap-2">
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full self-start"
                  style={{
                    background: `${story.genreColor}22`,
                    color: story.genreColor,
                    border: `1px solid ${story.genreColor}44`,
                  }}
                >
                  {story.genre}
                </span>
                <h3 className="font-bold text-sm leading-snug" style={{ color: "hsl(0 0% 93%)" }}>
                  {story.title}
                </h3>
                <p className="text-xs" style={{ color: "hsl(220 10% 52%)" }}>
                  by {story.author}
                </p>
                <p className="text-xs leading-relaxed flex-1" style={{ color: "hsl(220 10% 55%)" }}>
                  {story.desc}
                </p>
              </div>
              <div className="px-4 pb-4">
                <a
                  href={story.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2.5 rounded-lg text-xs font-bold transition-all hover:opacity-90"
                  style={{ background: "hsl(338 80% 55%)", color: "white" }}
                >
                  Read Free on Wattpad →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== ROYAL ROAD — RISING WEB NOVELS ===== */}
      <section className="px-4 md:px-8 py-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xl">⚔️</span>
          <h2 className="text-lg font-bold tracking-tight" style={{ color: "hsl(0 0% 90%)" }}>
            Rising Web Novels
          </h2>
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ background: "hsl(220 80% 55% / 0.15)", color: "hsl(220 80% 70%)", border: "1px solid hsl(220 80% 55% / 0.3)" }}
          >
            Royal Road
          </span>
        </div>
        <p className="text-sm mb-5" style={{ color: "hsl(220 10% 50%)" }}>
          Massive free web serials with millions of readers
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ROYAL_ROAD_STORIES.map((story) => (
            <div
              key={story.url}
              className="flex flex-col rounded-xl overflow-hidden"
              style={{ background: "hsl(220 13% 9%)", border: "1px solid hsl(220 10% 14%)" }}
            >
              <div className="p-5 flex-1 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      background: story.genreColor === "#7c3aed" ? "#7c3aed22" : "#0891b222",
                      color: story.genreColor,
                      border: `1px solid ${story.genreColor}44`,
                    }}
                  >
                    {story.genre}
                  </span>
                  <span className="text-xs" style={{ color: "hsl(220 10% 40%)" }}>
                    {story.chapters}
                  </span>
                </div>
                <h3 className="font-bold text-base leading-snug" style={{ color: "hsl(0 0% 93%)" }}>
                  {story.title}
                </h3>
                <p className="text-xs" style={{ color: "hsl(220 10% 52%)" }}>
                  by {story.author}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "hsl(220 10% 58%)" }}>
                  {story.desc}
                </p>
              </div>
              <div className="px-5 pb-5">
                <a
                  href={story.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2.5 rounded-lg text-xs font-bold transition-all hover:opacity-90"
                  style={{ background: "hsl(220 70% 52%)", color: "white" }}
                >
                  Read Free on Royal Road →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 md:px-8 py-8 border-t mt-4" style={{ borderColor: "hsl(220 10% 12%)" }}>
        <span className="text-sm font-bold" style={{
            background: "linear-gradient(135deg, hsl(14 100% 57%), hsl(35 100% 65%))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>BookBuzz</span>
      </footer>
    </div>
  );
}
