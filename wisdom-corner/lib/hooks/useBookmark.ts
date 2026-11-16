"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export interface BookmarkedBook {
  _id: string;
  title: string;
  author?: string;
  description: string;
  image?: string;
  level?: string;
}

const GUEST_KEY = "wisdom-quiz:guest-bookmarks";

// If your login keeps the token in localStorage instead of a cookie, return it here, e.g.
// return { Authorization: `Bearer ${localStorage.getItem("accessToken")}` };
function authHeaders(): Record<string, string> {
  return {};
}

// Keep only the fields the cards need, so the saved copy stays small
function pickBook(b: BookmarkedBook): BookmarkedBook {
  return {
    _id: b._id,
    title: b.title,
    author: b.author,
    description: b.description,
    image: b.image,
    level: b.level,
  };
}

function readGuest(): BookmarkedBook[] {
  try {
    const raw = localStorage.getItem(GUEST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter(
          (b) => b && typeof b._id === "string" && typeof b.title === "string",
        )
      : [];
  } catch {
    return [];
  }
}

function writeGuest(books: BookmarkedBook[]) {
  try {
    if (books.length === 0) localStorage.removeItem(GUEST_KEY);
    else localStorage.setItem(GUEST_KEY, JSON.stringify(books.map(pickBook)));
  } catch {
    // Storage unavailable (private mode or full): bookmarks just won't survive a reload
  }
}

type Pending = { book: BookmarkedBook; on: boolean };

// Apply clicks that happened during the first load on top of the freshly loaded list
function withPending(
  list: BookmarkedBook[],
  pending: Pending[],
): BookmarkedBook[] {
  let next = list;
  for (const { book, on } of pending) {
    next = on
      ? next.some((b) => b._id === book._id)
        ? next
        : [book, ...next]
      : next.filter((b) => b._id !== book._id);
  }
  return next;
}

async function sendAdd(bookId: string) {
  return fetch("/api/bookmarks", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify({ bookId }),
  });
}

async function sendRemove(bookId: string) {
  return fetch(`/api/bookmarks?bookId=${bookId}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
}

export function useBookmarks() {
  const [books, setBooks] = useState<BookmarkedBook[]>([]);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(true); // assumed until the first load answers
  const [ready, setReady] = useState(false); // true once the first load has finished
  const [error, setError] = useState<string | null>(null);

  // Clicks made before the first load finished. They are kept on screen and
  // applied once we know whether this visitor is logged in.
  const pendingRef = useRef(new Map<string, Pending>());

  useEffect(() => {
    const controller = new AbortController();

    // No account to talk to: work from the copy saved in this browser
    function useThisDevice(reason?: string) {
      const pending = Array.from(pendingRef.current.values());
      pendingRef.current.clear();
      setLoggedIn(false);
      setBooks(withPending(readGuest(), pending));
      if (reason) setError(reason);
    }

    async function load() {
      try {
        const res = await fetch("/api/bookmarks", {
          headers: authHeaders(),
          signal: controller.signal,
        });

        // Not logged in
        if (res.status === 401) {
          useThisDevice();
          return;
        }

        // The API is missing or failing: do not lose the visitor's clicks, keep them on this device
        if (!res.ok) {
          console.warn(`GET /api/bookmarks failed with status ${res.status}`);
          useThisDevice(
            `Could not load your account bookmarks (status ${res.status}). Showing the ones saved on this device.`,
          );
          return;
        }

        const serverBooks: BookmarkedBook[] = (await res.json()).data;
        const serverIds = new Set(serverBooks.map((b) => b._id));
        const pending = Array.from(pendingRef.current.values());
        pendingRef.current.clear();

        setLoggedIn(true);
        setBooks(withPending(serverBooks, pending));

        // Send the clicks made during loading (skip ones the account already matches)
        await Promise.all(
          pending.map(async ({ book, on }) => {
            if (on === serverIds.has(book._id)) return;
            try {
              const r = on
                ? await sendAdd(book._id)
                : await sendRemove(book._id);
              if (!r.ok) throw new Error(`status ${r.status}`);
            } catch {
              setBooks((prev) => withPending(prev, [{ book, on: !on }])); // roll back
              setError("Could not update your bookmark. Please try again.");
            }
          }),
        );

        // Move anything saved on this device while logged out to the account
        const guest = readGuest();
        if (guest.length > 0) {
          const toAdd = guest.filter((b) => !serverIds.has(b._id));
          const added: BookmarkedBook[] = [];
          const keep: BookmarkedBook[] = [];

          await Promise.all(
            toAdd.map(async (b) => {
              try {
                const r = await sendAdd(b._id);
                if (r.ok) added.push(b);
                else if (r.status !== 404) keep.push(b); // 404 = book no longer exists, drop it
              } catch {
                keep.push(b); // network problem: try again on the next load
              }
            }),
          );

          writeGuest(keep);
          if (!controller.signal.aborted && added.length > 0) {
            setBooks((prev) =>
              withPending(
                prev,
                added.map((book) => ({ book, on: true })),
              ),
            );
          }
        }
      } catch (err: any) {
        if (err.name !== "AbortError") {
          console.warn("Loading bookmarks failed:", err);
          useThisDevice(
            "Could not reach the server. Showing the bookmarks saved on this device.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
          setReady(true);
        }
      }
    }

    load();
    return () => controller.abort();
  }, []);

  // While not using an account, keep this browser's copy in step with the list
  useEffect(() => {
    if (ready && !loggedIn) writeGuest(books);
  }, [books, loggedIn, ready]);

  const ids = useMemo(() => new Set(books.map((b) => b._id)), [books]);

  // Add or remove a bookmark. The screen updates immediately and the change is never silently undone.
  const toggle = useCallback(
    async (book: BookmarkedBook) => {
      const wasOn = ids.has(book._id);

      const apply = (on: boolean) =>
        setBooks((prev) =>
          on
            ? prev.some((b) => b._id === book._id)
              ? prev
              : [pickBook(book), ...prev]
            : prev.filter((b) => b._id !== book._id),
        );

      apply(!wasOn);
      setError(null);

      // First load still running: remember the click, it is applied when the load finishes
      if (!ready) {
        pendingRef.current.set(book._id, { book: pickBook(book), on: !wasOn });
        return;
      }

      // Not using an account: the effect above saves the change to this browser
      if (!loggedIn) return;

      try {
        const res = wasOn
          ? await sendRemove(book._id)
          : await sendAdd(book._id);

        // Session expired mid-visit: keep the change on this device instead of losing it
        if (res.status === 401) {
          setLoggedIn(false);
          return;
        }
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
      } catch (err) {
        console.warn("Updating bookmark failed:", err);
        apply(wasOn); // roll back
        setError("Could not update your bookmark. Please try again.");
      }
    },
    [ids, loggedIn, ready],
  );

  return { books, ids, loading, loggedIn, error, toggle };
}
