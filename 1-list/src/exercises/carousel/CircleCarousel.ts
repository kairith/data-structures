

import { DoublyNode } from "../../core/doublynode";
import { INavigable } from "../../core/interface";

export class CircularCarousel<T> implements INavigable<T> {
  private head: DoublyNode<T> | null = null;
  private current: DoublyNode<T> | null = null;
  private _size = 0;

  get size(): number {
    return this._size;
  }

  add(item: T): void {
    const node = new DoublyNode(item);

    if (!this.head) {
      node.prev = node;
      node.next = node;
      this.head = this.current = node;
    } else {
      const tail = this.head.prev!;
      tail.next = node;
      node.prev = tail;
      node.next = this.head;
      this.head.prev = node;
    }

    this._size++;
  }

  getCurrent(): T | null {
    return this.current ? this.current.value : null;
  }

  goNext(): T | null {
    if (!this.current) return null;
    this.current = this.current.next!;
    return this.current.value;
  }

  goPrev(): T | null {
    if (!this.current) return null;
    this.current = this.current.prev!;
    return this.current.value;
  }

  peekPrev(): T | null {
    return this.current?.prev ? this.current.prev.value : null;
  }

  peekNext(): T | null {
    return this.current?.next ? this.current.next.value : null;
  }

  get ToGoPrev(): boolean {
    return this._size > 1;
  }

  get ToGoNext(): boolean {
    return this._size > 1;
  }

  toArray(): T[] {
    const result: T[] = [];
    if (!this.head) return result;

    let node = this.head;
    for (let i = 0; i < this._size; i++) {
      result.push(node.value);
      node = node.next!;
    }
    return result;
  }
}
