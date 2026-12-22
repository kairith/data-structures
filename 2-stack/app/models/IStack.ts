// What every stack can do, no matter how it stores its items.
export interface IStack<T> {
  push(element: T): void;
  pop(): T | undefined;
  peek(): T | undefined;
  isEmpty(): boolean;
  size(): number;
  clear(): void;
  toArray(): T[]; // base -> top, only for showing the items in the UI
}
