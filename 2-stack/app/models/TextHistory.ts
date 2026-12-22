import type { IStack } from "./IStack";
import Stack from "./Stack";

// Manages text history using two LIFO stacks for undo and redo operations
export class TextHistory {
  private undoStack: IStack<string>;
  private redoStack: IStack<string>;
  private currentText: string;

  constructor(
    currentText: string = "",
    undoStack: IStack<string> = new Stack<string>(), // stores previous text states for undo
    redoStack: IStack<string> = new Stack<string>() // stores undone text states for redo
  ) {
    // Initialize the current text and both stacks
    this.currentText = currentText;
    this.undoStack = undoStack;
    this.redoStack = redoStack;
  }

  // Record a new text change: save old text to undo stack and clear redo history
  write(newText: string): void {
    if (newText === this.currentText) return;
    this.undoStack.push(this.currentText);
    this.currentText = newText;
    this.redoStack.clear();
  }

  // Revert to the previous text state from the undo stack
  undo(): void {
    if (this.undoStack.isEmpty()) return;
    this.redoStack.push(this.currentText); // save current text to redo stack before undoing
    this.currentText = this.undoStack.pop()!;
  }

  // Restore the most recently undone text state from the redo stack
  redo(): void {
    if (this.redoStack.isEmpty()) return;
    this.undoStack.push(this.currentText); // save current text back to undo stack before redoing
    this.currentText = this.redoStack.pop()!;
  }

  // Return the current text value
  getText(): string {
    return this.currentText;
  }

  canUndo(): boolean { 
    return !this.undoStack.isEmpty();
  }

  canRedo(): boolean {
    return !this.redoStack.isEmpty();
  }

  getUndoCount(): number {
    return this.undoStack.size();
  }

  getRedoCount(): number {
    return this.redoStack.size();
  }
}