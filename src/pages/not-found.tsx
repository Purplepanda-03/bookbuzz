import { useLocation } from "wouter";

export default function NotFound() {
  const [, navigate] = useLocation();

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-6 text-center px-4"
      style={{ background: "hsl(220 13% 6%)" }}
    >
      <p className="text-7xl font-black" style={{
        background: "linear-gradient(135deg, hsl(14 100% 57%), hsl(35 100% 65%))",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}>
        404
      </p>
      <h1 className="text-2xl font-bold" style={{ color: "hsl(0 0% 90%)" }}>Page not found</h1>
      <p className="text-sm" style={{ color: "hsl(220 10% 50%)" }}>
        Looks like this page closed its cover permanently.
      </p>
      <button
        onClick={() => navigate("/")}
        className="mt-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
        style={{ background: "hsl(14 100% 57%)", color: "white" }}
      >
        Back to BookBuzz
      </button>
    </div>
  );
}
