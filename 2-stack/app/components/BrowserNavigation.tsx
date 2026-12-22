"use client";

import { useState } from "react";
import Stack from "../models/Stack";

export default function BrowserNavigation() {
  const [backStack] = useState(() => new Stack<string>()); // pages behind us
  const [forwardStack] = useState(() => new Stack<string>()); // pages ahead of us
  const [currentPage, setCurrentPage] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState("");

  // Go to a new page
  function visitPage(url: string): void {
    const cleanUrl = url.trim();
    if (!cleanUrl || cleanUrl === currentPage) return;

    if (currentPage !== null) {
      backStack.push(currentPage); // current page goes behind us
    }
    forwardStack.clear(); // a new visit kills the forward history
    setCurrentPage(cleanUrl);
    setUrlInput("");
  }

  // Back: current page goes to forward stack, top of back stack becomes current
  function goBack(): string | null {
    if (backStack.isEmpty() || currentPage === null) return currentPage;
    forwardStack.push(currentPage);
    const previousPage = backStack.pop()!;
    setCurrentPage(previousPage);
    return previousPage;
  }

  // Forward: the opposite of goBack
  function goForward(): string | null {
    if (forwardStack.isEmpty() || currentPage === null) return currentPage;
    backStack.push(currentPage);
    const nextPage = forwardStack.pop()!;
    setCurrentPage(nextPage);
    return nextPage;
  }

  function getCurrentPage(): string | null {
    return currentPage;
  }

  return (
    <div className="mx-auto mt-10 max-w-xl rounded-2xl border p-6">
      <h2 className="mb-4 text-lg font-semibold">Browser Navigation History</h2>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={goBack}
          disabled={backStack.isEmpty()}
          className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
        >
          ← Back
        </button>
        <button
          type="button"
          onClick={goForward}
          disabled={forwardStack.isEmpty()}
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

      <p className="mt-4">Current page: {getCurrentPage() ?? "No page visited yet"}</p>
      <p className="mt-2 text-sm">Back stack: {backStack.toArray().join(" → ") || "Empty"}</p>
      <p className="text-sm">Forward stack: {forwardStack.toArray().join(" → ") || "Empty"}</p>
    </div>
  );
}
