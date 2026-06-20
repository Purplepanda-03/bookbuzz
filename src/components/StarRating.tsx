interface StarRatingProps {
  rating?: number;
  count?: number;
  size?: "sm" | "md" | "lg";
}

export function StarRating({ rating, count, size = "sm" }: StarRatingProps) {
  const r = rating ?? 0;
  const sizeClass = size === "lg" ? "text-xl" : size === "md" ? "text-base" : "text-sm";

  return (
    <div className="flex items-center gap-1.5">
      <div className={`flex gap-0.5 ${sizeClass}`}>
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = r >= star;
          const half = !filled && r >= star - 0.5;
          return (
            <span key={star} className={filled || half ? "star-filled" : "star-empty"}>
              {filled ? "★" : half ? "⯨" : "☆"}
            </span>
          );
        })}
      </div>
      {r > 0 && (
        <span className="text-xs" style={{ color: "hsl(220 10% 55%)" }}>
          {r.toFixed(1)}{count ? ` (${count.toLocaleString()})` : ""}
        </span>
      )}
    </div>
  );
}
