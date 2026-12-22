"use client";

import { useState } from "react";
import Stack from "../models/Stack";

export default function UndoRedoEditor() {
  // Create each stack ONCE. useState(() => ...) keeps the same stack between renders.
  const [undoStack] = useState(() => new Stack<string>()); // old texts
  const [redoStack] = useState(() => new Stack<string>()); // undone texts
  const [text, setText] = useState(""); // current text on screen

  // User typed: save the old text, then show the new text
  function handleInputChange(newText: string): void {
    undoStack.push(text); // remember old text
    redoStack.clear(); // a new change kills the redo history
    setText(newText);
  }

  // Go back one step
  function undo(): void {
    if (undoStack.isEmpty()) return;
    redoStack.push(text); // keep current text so we can redo it
    setText(undoStack.pop()!); // the last saved text comes back
  }

  // Go forward one step
  function redo(): void {
    if (redoStack.isEmpty()) return;
    undoStack.push(text); // keep current text so we can undo again
    setText(redoStack.pop()!);
  }

  // Ctrl+Z = undo, Ctrl+Y (or Ctrl+Shift+Z) = redo
  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>): void {
    if (!(e.ctrlKey || e.metaKey)) return;
    const key = e.key.toLowerCase();
    if (key === "z" && !e.shiftKey) {
      e.preventDefault(); // stop the browser's own undo
      undo();
    } else if (key === "y" || (key === "z" && e.shiftKey)) {
      e.preventDefault();
      redo();
    }
  }

  return (
    <div className="mx-auto mt-10 max-w-xl rounded-2xl border p-6">
      <h2 className="mb-4 text-lg font-semibold">Undo / Redo Editor</h2>

      <textarea
        rows={6}
        value={text}
        onChange={(e) => handleInputChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Start typing... (Ctrl+Z / Ctrl+Y)"
        className="w-full rounded-xl border p-3"
      />

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={undo}
          disabled={undoStack.isEmpty()}
          className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
        >
          Undo ({undoStack.size()})
        </button>
        <button
          type="button"
          onClick={redo}
          disabled={redoStack.isEmpty()}
          className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
        >
          Redo ({redoStack.size()})
        </button>
      </div>

      {/* Show the current state (assignment note: display the current text) */}
      <div className="mt-4 rounded-xl border p-3">
        <p className="text-xs font-medium uppercase text-zinc-400">Current Text</p>
        <p className="mt-1 whitespace-pre-wrap">
          {text || <span className="italic text-zinc-400">Empty</span>}
        </p>
      </div>
    </div>
  );
}
