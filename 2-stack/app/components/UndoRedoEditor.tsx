"use client";

import { useState } from "react";
import { TextHistory } from "../models/TextHistory";

export default function UndoRedoEditor() {
  // TextHistory owns the undo/redo logic. This component only calls it and shows the result.
  const [history] = useState(() => new TextHistory());
  const [text, setText] = useState(""); // copy of the current text, so React re-renders

  function handleInputChange(newText: string): void {
    history.write(newText);
    setText(history.getText());
  }

  function undo(): void {
    history.undo();
    setText(history.getText());
  }

  function redo(): void {
    history.redo();
    setText(history.getText());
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
          disabled={!history.canUndo()}
          className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
        >
          Undo ({history.getUndoCount()})
        </button>
        <button
          type="button"
          onClick={redo}
          disabled={!history.canRedo()}
          className="rounded-lg border px-3 py-1.5 disabled:opacity-40"
        >
          Redo ({history.getRedoCount()})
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
