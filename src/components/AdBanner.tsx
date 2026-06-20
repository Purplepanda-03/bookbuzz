interface AdBannerProps {
  slot?: string;
  className?: string;
  label?: string;
}

export function AdBanner({ slot = "top-banner", className = "", label = "Advertisement" }: AdBannerProps) {
  return (
    <div className={`w-full flex items-center justify-center ${className}`}>
      <div className="w-full max-w-4xl">
        {/* ===== GOOGLE ADSENSE — PASTE YOUR AD CODE BELOW ===== */}
        {/* Slot: {slot} */}
        {/* Example:
          <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
          <ins class="adsbygoogle"
               style="display:block"
               data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
               data-ad-slot="XXXXXXXXXX"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
          <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
        */}
        {/* ===== END ADSENSE CODE ===== */}

        {/* Placeholder visible until AdSense code is pasted */}
        <div
          className="w-full h-[90px] flex items-center justify-center rounded-lg border border-dashed"
          style={{
            background: "hsl(220 13% 9%)",
            borderColor: "hsl(220 10% 20%)",
          }}
        >
          <span className="text-xs tracking-widest uppercase" style={{ color: "hsl(220 10% 40%)" }}>
            {label} · {slot}
          </span>
        </div>
      </div>
    </div>
  );
}
