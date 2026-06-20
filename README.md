# BookBuzz — Standalone Export

## Quick start (local dev)

```bash
cd bookbuzz
npm install
npm run dev        # http://localhost:3000
npm run build      # outputs to dist/
```

## Capacitor (iOS & Android)

The `dist/` folder is pre-built and ready. After running locally:

```bash
npm install
npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android
npx cap init BookBuzz com.yourname.bookbuzz --web-dir dist
npx cap add ios
npx cap add android
npm run build
npx cap sync
npx cap open ios     # opens Xcode
npx cap open android # opens Android Studio
```

## Environment variable

Add your Google Books API key to a `.env` file in this folder:

```
VITE_GOOGLE_BOOKS_API_KEY=your_key_here
```

## Notes

- Uses **Vite 6** + **Tailwind CSS v4** (requires Node 18+)
- Tailwind v4 uses @tailwindcss/vite — no tailwind.config.js needed
- All Replit-specific plugins have been removed
