"use client";

import React, { useEffect, useState } from "react";

type Quote = { text: string; author?: string; index?: number; total?: number };

export default function MotivationQuote() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadQuote() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/quote");
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data: Quote = await res.json();
      setQuote(data);
    } catch (err) {
      console.error("Failed to load quote", err);
      setError("Failed to load quote");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadQuote();
  }, []);

  return (
    <div className="p-4 rounded-lg bg-card shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Daily Motivation</p>
          {loading && <p className="mt-2 text-sm">Loading...</p>}
          {!loading && error && <p className="mt-2 text-sm text-destructive">{error}</p>}
          {!loading && quote && (
            <>
              <p className="mt-2 text-base italic">“{quote.text}”</p>
              <p className="mt-1 text-sm text-muted-foreground">— {quote.author ?? "Unknown"}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Quote {quote.index! + 1} / {quote.total}
              </p>
            </>
          )}
        </div>

        <div className="flex flex-col items-end gap-2">
          <button
            onClick={loadQuote}
            className="inline-flex items-center px-3 py-1 text-sm rounded-md bg-primary text-white"
            aria-label="Refresh quote"
            disabled={loading}
          >
            Refresh
          </button>
        </div>
      </div>
    </div>
  );
}
