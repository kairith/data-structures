import type { IStack } from "./IStack";

// Stack = LIFO (Last In, First Out).
// Items are added and removed only at the TOP (the end of the array).
export class Stack<T> implements IStack<T> {
  // "#" makes the array truly private (the book's WeakMap trick, built into modern JS).
  // Nobody outside the class can remove items from the middle of the stack.
  #items: T[] = [];

  // Add an item to the top
  push(element: T): void {
    this.#items.push(element);
  }

  // Remove the top item and return it
  pop(): T | undefined {
    return this.#items.pop();
  }

  // Look at the top item without removing it
  peek(): T | undefined {
    return this.#items[this.#items.length - 1];
  }

  // true if the stack has no items
  isEmpty(): boolean {
    return this.#items.length === 0;
  }

  // Number of items in the stack
  size(): number {
    return this.#items.length;
  }

  // Remove all items
  clear(): void {
    this.#items = [];
  }

  // Print the items to the console (for debugging)
  print(): void {
    console.log(this.#items.toString());
  }

  // Return a COPY of the items, base -> top (only for showing them in the UI)
  toArray(): T[] {
    return [...this.#items];
  }
}

export default Stack;