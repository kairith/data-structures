"use client";

import { useState } from "react";
import { BrowserHistory } from "../models/BrowserHistory";

export default function BrowserNavigation() {
  // BrowserHistory owns the back/forward logic. This component only calls it and shows the result.
  const [history] = useState(() => new BrowserHistory());
  const [currentPage, setCurrentPage] = useState<string | null>(null); // copy, so React re-renders
  const [urlInput, setUrlInput] = useState("");

  function visitPage(url: string): void {
    history.visitPage(url);
    setCurrentPage(history.getCurrentPage());
    setUrlInput("");
  }

  function goBack(): void {
    setCurrentPage(history.goBack());
  }

  function goForward(): void {
    setCurrentPage(history.goForward());
  }

  return (
    <div className="mx-auto mt-10 max-w-xl rounded-2xl border p-6">
      <h2 className="mb-4 text-lg font-semibold">Browser Navigation History</h2>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={goBack}
          disabled={!history.canGoBack()}
          className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={goForward}
          disabled={!history.canGoForward()}
          className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
        >
          Forward →
        </button>
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && visitPage(urlInput)}
          placeholder="Enter URL (e.g. github.com)"
          className="flex-1 rounded-lg border px-3 py-1.5"
        />
        <button
          type="button"
          onClick={() => visitPage(urlInput)}
          className="rounded-lg border px-3 py-1.5"
        >
          Visit
        </button>
      </div>

      <p className="mt-4">Current page: {currentPage ?? "No page visited yet"}</p>
      <p className="mt-2 text-sm">Back stack: {history.getBackHistory().join(" → ") || "Empty"}</p>
      <p className="text-sm">Forward stack: {history.getForwardHistory().join(" → ") || "Empty"}</p>
    </div>
  );
}
