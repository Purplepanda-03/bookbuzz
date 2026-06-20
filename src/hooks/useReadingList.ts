import { useState, useEffect, useCallback } from "react";
import { BookVolume } from "@/lib/googleBooks";

const STORAGE_KEY = "bookbuzz-reading-list";

export interface SavedBook {
  id: string;
  title: string;
  author: string;
  cover: string;
  rating?: number;
  savedAt: number;
}

function loadList(): SavedBook[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveList(list: SavedBook[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // localStorage unavailable
  }
}

export function useReadingList() {
  const [list, setList] = useState<SavedBook[]>(loadList);

  useEffect(() => {
    saveList(list);
  }, [list]);

  const addBook = useCallback((book: BookVolume, cover: string) => {
    setList((prev) => {
      if (prev.some((b) => b.id === book.id)) return prev;
      const entry: SavedBook = {
        id: book.id,
        title: book.volumeInfo.title,
        author: book.volumeInfo.authors?.[0] ?? "Unknown",
        cover,
        rating: book.volumeInfo.averageRating,
        savedAt: Date.now(),
      };
      return [entry, ...prev];
    });
  }, []);

  const removeBook = useCallback((id: string) => {
    setList((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const isSaved = useCallback(
    (id: string) => list.some((b) => b.id === id),
    [list]
  );

  return { list, addBook, removeBook, isSaved };
}
