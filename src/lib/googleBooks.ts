const API_KEY = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY as string;
const BASE_URL = "https://www.googleapis.com/books/v1";

export interface BookVolume {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    description?: string;
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
      large?: string;
      medium?: string;
    };
    averageRating?: number;
    ratingsCount?: number;
    previewLink?: string;
    infoLink?: string;
    pageCount?: number;
    publishedDate?: string;
    publisher?: string;
    categories?: string[];
    language?: string;
  };
  saleInfo?: {
    buyLink?: string;
  };
}

export interface BooksSearchResponse {
  totalItems: number;
  items?: BookVolume[];
}

export async function searchBooks(
  query: string,
  maxResults = 40,
  startIndex = 0
): Promise<BooksSearchResponse> {
  const params = new URLSearchParams({
    q: query,
    maxResults: String(Math.min(maxResults, 40)),
    startIndex: String(startIndex),
    orderBy: "relevance",
    printType: "books",
    langRestrict: "en",
    key: API_KEY,
  });

  const res = await fetch(`${BASE_URL}/volumes?${params}`);
  if (!res.ok) {
    throw new Error(`Google Books API error: ${res.status}`);
  }
  return res.json();
}

export async function getBook(id: string): Promise<BookVolume> {
  const params = new URLSearchParams({ key: API_KEY });
  const res = await fetch(`${BASE_URL}/volumes/${id}?${params}`);
  if (!res.ok) {
    throw new Error(`Google Books API error: ${res.status}`);
  }
  return res.json();
}

export interface GenreQueries {
  primary: string;
  fallback: string;
}

export function getGenreQueries(genre: string): GenreQueries {
  const ex = '-"how to write" -"writing guide" -guide -handbook -criticism -anthology -"short stories"';
  const map: Record<string, GenreQueries> = {
    Crime: {
      primary: `subject:crime+fiction novel series ${ex}`,
      fallback: `crime thriller novel series popular ${ex}`,
    },
    "Dark Romance": {
      primary: `"dark romance" novel series ${ex}`,
      fallback: `forbidden romance novel popular fiction ${ex}`,
    },
    Fantasy: {
      primary: `subject:fantasy+fiction novel series ${ex}`,
      fallback: `fantasy magic novel series popular ${ex}`,
    },
    Thriller: {
      primary: `subject:thriller+fiction novel series ${ex}`,
      fallback: `thriller suspense novel series popular ${ex}`,
    },
    Mystery: {
      primary: `subject:mystery+fiction novel series ${ex}`,
      fallback: `mystery detective novel series popular ${ex}`,
    },
    "Sci-Fi": {
      primary: `subject:science+fiction novel series ${ex}`,
      fallback: `dystopian novel series popular fiction ${ex}`,
    },
  };
  return (
    map[genre] ?? {
      primary: `subject:${genre.toLowerCase().replace(/\s+/g, "+")}+fiction novel ${ex}`,
      fallback: `${genre} fiction novel popular ${ex}`,
    }
  );
}

/** @deprecated use getGenreQueries */
export function getGenreQuery(genre: string): string {
  return getGenreQueries(genre).primary;
}

export function getCoverImage(book: BookVolume): string {
  const links = book.volumeInfo.imageLinks;
  const raw =
    links?.large ??
    links?.medium ??
    links?.thumbnail ??
    links?.smallThumbnail;
  if (!raw) return "";
  return raw.replace(/^http:/, "https:").replace("zoom=1", "zoom=2");
}

const ACADEMIC_PATTERNS = [
  /encyclopedia/i,
  /\bindex\b/i,
  /handbook/i,
  /\bguide to\b/i,
  /\bhow to write\b/i,
  /\bwriting guide\b/i,
  /\bwriter'?s market/i,
  /\bwriting a best/i,
  /introduction to\b/i,
  /bachelor thesis/i,
  /critical companion/i,
  /annotated bibliography/i,
  /\bcriticism\b/i,
  /\bstudies in\b/i,
  /science fiction studies/i,
  /frontiers past/i,
  /nesfa/i,
  /greenwood/i,
  /\bcontemporary authors\b/i,
  /\bsubject collections\b/i,
  /dime novels/i,
  /\bmarketplace\b/i,
  /\bworkbook\b/i,
  /\btextbook\b/i,
  /\bmagazine\b/i,
  /\bbook review\b/i,
  /the history of\b/i,
  /\bstoryteller\b/i,
  /\bessays on\b/i,
  /\bthe best \w+ fiction\b/i,
  /\bbest \w+ stories\b/i,
  /year'?s best/i,
  /\bannual\b/i,
  /\bsymposium\b/i,
  /\bcompendium\b/i,
];

/** Remove obvious academic/reference books from API results */
export function filterFictionBooks(books: BookVolume[]): BookVolume[] {
  return books.filter((book) => {
    const title = book.volumeInfo.title ?? "";
    const cats = (book.volumeInfo.categories ?? []).join(" ").toLowerCase();

    if (ACADEMIC_PATTERNS.some((re) => re.test(title))) return false;
    if (cats.includes("education") && !cats.includes("fiction")) return false;
    if (cats.includes("reference") && !cats.includes("fiction")) return false;
    if (cats.includes("literary criticism")) return false;
    return true;
  });
}

export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, max).trimEnd() + "…";
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "");
}
