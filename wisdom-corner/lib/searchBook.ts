export interface SearchableBook {
  _id: string;
  title: string;
  author: string;
  image?: string;
  category?: string;
  chapters?: { _id: string }[] | string[];
}

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Singularizes simple plurals ("questions" -> "question", "stories" -> "story")
function stemWord(word: string): string {
  if (word.length <= 3) return word;
  if (word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (word.endsWith("es") && !word.endsWith("ses")) return word.slice(0, -2);
  if (word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

// Levenshtein distance for typo tolerance ("bhagvad" <-> "bhagavad")
function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const dp = Array.from({ length: a.length + 1 }, (_, i) => i);
  for (let j = 1; j <= b.length; j++) {
    let prev = dp[0];
    dp[0] = j;
    for (let i = 1; i <= a.length; i++) {
      const temp = dp[i];
      dp[i] =
        a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[i], dp[i - 1]);
      prev = temp;
    }
  }
  return dp[a.length];
}

export function searchBooks(
  books: SearchableBook[],
  rawQuery: string,
): SearchableBook[] {
  const cleaned = normalizeText(rawQuery);
  if (!cleaned) return [];

  const queryTokens = cleaned.split(" ").map(stemWord);

  const scored = books
    .map((book) => {
      const titleNorm = normalizeText(book.title);
      const authorNorm = normalizeText(book.author);
      const fullNorm = `${titleNorm} ${authorNorm} ${normalizeText(book.category ?? "")}`;
      const targetTokens = fullNorm.split(" ").map(stemWord);

      // Exact phrase boost
      if (titleNorm.includes(cleaned)) {
        return { book, score: 100 };
      }

      // Score each query token against target tokens (exact stem, prefix, or fuzzy edit)
      let matchedTokens = 0;
      let tokenScore = 0;

      for (const qTok of queryTokens) {
        let bestForToken = 0;

        for (const tTok of targetTokens) {
          if (tTok === qTok) {
            bestForToken = Math.max(bestForToken, 20);
          } else if (tTok.startsWith(qTok) && qTok.length >= 2) {
            bestForToken = Math.max(bestForToken, 15);
          } else if (qTok.length >= 4) {
            const maxAllowedEdits = qTok.length >= 7 ? 2 : 1;
            const dist = editDistance(qTok, tTok);
            if (dist <= maxAllowedEdits) {
              bestForToken = Math.max(bestForToken, 12 - dist * 3);
            }
          }
        }

        if (bestForToken > 0) {
          matchedTokens += 1;
          tokenScore += bestForToken;
        }
      }

      // Require at least half of the query words to match (all words if 1-2 words)
      const minRequired =
        queryTokens.length <= 2
          ? queryTokens.length
          : Math.ceil(queryTokens.length * 0.6);

      if (matchedTokens < minRequired) {
        return { book, score: 0 };
      }

      return { book, score: tokenScore };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map((item) => item.book);
}
