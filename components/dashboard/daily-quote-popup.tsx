"use client";

import React, { useEffect, useState } from "react";

type Quote = { text: string; author?: string; index?: number; total?: number };

const STORAGE_KEY = "dailyQuoteShownUtcDay";

export default function DailyQuotePopup() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  // compute UTC day number (days since epoch)
  function getUtcDayNumber(date = new Date()) {
    const utcMidnight = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
    return Math.floor(utcMidnight / 86400000);
  }

  useEffect(() => {
    // Only run in browser
    if (typeof window === "undefined") return;

    const lastShown = parseInt(localStorage.getItem(STORAGE_KEY) || "", 10);
    const today = getUtcDayNumber();

    if (Number.isNaN(lastShown) || lastShown < today) {
      // not shown today -> fetch quote and show
      (async () => {
        setLoading(true);
        try {
          const res = await fetch("/api/quote");
          if (!res.ok) throw new Error("Failed to fetch quote");
          const data: Quote = await res.json();
          setQuote(data);
          setVisible(true);
        } catch (err) {
          // silently fail, don't spam user
          console.error("DailyQuotePopup error:", err);
        } finally {
          setLoading(false);
        }
      })();
    }
  }, []);

  function closePopup() {
    const today = getUtcDayNumber();
    try {
      localStorage.setItem(STORAGE_KEY, String(today));
    } catch (err) {
      // ignore localStorage errors
      console.error(err);
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={closePopup}
        aria-hidden="true"
      />

      {/* modal */}
      <div className="relative z-10 max-w-lg w-full bg-card rounded-lg shadow-lg border border-border p-6">
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">Daily Motivation</p>
            {loading && <p className="mt-2 text-sm">Loading...</p>}
            {!loading && quote && (
              <>
                <p className="mt-3 text-lg italic">“{quote.text}”</p>
                <p className="mt-2 text-sm text-muted-foreground">— {quote.author ?? "Unknown"}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Quote {typeof quote.index === "number" ? quote.index + 1 : "-"} / {quote.total ?? "-"}
                </p>
              </>
            )}
          </div>

          <div className="flex flex-col items-end gap-2">
            <button
              onClick={closePopup}
              className="ml-2 rounded-md px-3 py-1 bg-primary text-white text-sm"
              aria-label="Close daily quote"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
