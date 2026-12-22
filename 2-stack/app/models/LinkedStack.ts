import type { IStack } from "./IStack";

// One box in the chain: a value and a link to the box below it
interface StackNode<T> {
  value: T;
  below: StackNode<T> | null;
}

// Stack built with a singly linked list. No array is used to store the items.
// push and pop only change the top link, so both are always O(1).
export class LinkedStack<T> implements IStack<T> {
  #top: StackNode<T> | null = null;
  #count = 0;

  // The new node sits on top and points to the old top
  push(element: T): void {
    this.#top = { value: element, below: this.#top };
    this.#count++;
  }

  // Take the top node off; the node below becomes the new top
  pop(): T | undefined {
    if (!this.#top) return undefined;
    const { value, below } = this.#top;
    this.#top = below;
    this.#count--;
    return value;
  }

  peek(): T | undefined {
    return this.#top?.value;
  }

  isEmpty(): boolean {
    return this.#top === null;
  }

  size(): number {
    return this.#count;
  }

  clear(): void {
    this.#top = null;
    this.#count = 0;
  }

  // Walk from top to base, then reverse to get base -> top. Display only.
  toArray(): T[] {
    const result: T[] = [];
    for (let node = this.#top; node; node = node.below) {
      result.push(node.value);
    }
    return result.reverse();
  }
}

export default LinkedStack;
