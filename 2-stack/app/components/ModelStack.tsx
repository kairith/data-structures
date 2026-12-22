"use client";

import { useState } from "react";
import LinkedStack from "../models/LinkedStack";

export default function ModalStack() {
  const [modalStack] = useState(() => new LinkedStack<string>());
  // Copy of the stack used for drawing. Changing it tells React to re-render.
  const [openModals, setOpenModals] = useState<string[]>([]);
  const [counter, setCounter] = useState(1); // makes unique ids: Modal-1, Modal-2...

  // Push a new modal on top
  function openModal(modalId: string): void {
    modalStack.push(modalId);
    setOpenModals(modalStack.toArray());
  }

  // Pop the top modal (only the top one can close: LIFO)
  function closeModal(): void {
    if (modalStack.isEmpty()) return;
    modalStack.pop();
    setOpenModals(modalStack.toArray());
  }

  function getOpenModals(): string[] {
    return openModals;
  }

  function handleOpenModal(): void {
    openModal(`Modal-${counter}`);
    setCounter(counter + 1);
  }

  return (
    <div className="mx-auto mt-10 max-w-xl rounded-2xl border p-6">
      <h2 className="mb-4 text-lg font-semibold">Nested Modal Stack</h2>

      <button type="button" onClick={handleOpenModal} className="rounded-lg border px-3 py-1.5">
        + Open Modal
      </button>
      <p className="mt-4">Open modals (bottom → top): {getOpenModals().join(" → ") || "None"}</p>

      {getOpenModals().map((modalId, index) => {
        const isTop = index === getOpenModals().length - 1;
        return (
          <div
            key={modalId}
            style={{ zIndex: 10 + index }}
            className="fixed inset-0 flex items-center justify-center bg-black/30"
          >
            <div
              style={{ transform: `translate(${index * 20}px, ${index * 20}px)` }}
              className="w-80 rounded-2xl border bg-white p-6 text-black"
            >
              <h3 className="font-semibold">{modalId}</h3>
              <p className="mt-2 text-sm">
                {isTop ? "Top of stack" : "Close the modals above first (LIFO)"}
              </p>
              {isTop && (
                <div className="mt-4 flex justify-end gap-2">
                  <button type="button" onClick={handleOpenModal} className="rounded-lg border px-3 py-1.5">
                    + Open Nested
                  </button>
                  <button type="button" onClick={closeModal} className="rounded-lg border px-3 py-1.5">
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
