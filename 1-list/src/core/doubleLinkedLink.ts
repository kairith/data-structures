import { DoublyNode } from "./doublynode";

export class DoublyLinkedList<T> {
  protected head = new DoublyNode<T>(null as T);
  protected tail = new DoublyNode<T>(null as T);
  protected _size = 0;

  constructor() {
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  get size(): number {
    return this._size;
  }

  protected insertFront(node: DoublyNode<T>): void {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next!.prev = node;
    this.head.next = node;
    this._size++;
  }

  protected removeNode(node: DoublyNode<T>): void {
    node.prev!.next = node.next;
    node.next!.prev = node.prev;
    node.prev = null;
    node.next = null;
    this._size--;
  }

  protected moveToFront(node: DoublyNode<T>): void {
    this.removeNode(node);
    this.insertFront(node);
  }

  protected getLast(): DoublyNode<T> | null {
    return this._size > 0 ? this.tail.prev : null;
  }

    
    protected findNode(predicate: (value: T) => boolean): DoublyNode<T> | null {
    let current = this.head.next;
    while (current && current !== this.tail) {
        if (predicate(current.value)) return current;
        current = current.next;
    }
    return null;
    }

  toArray(): T[] {
    const result: T[] = [];
    let current = this.head.next;
    while (current && current !== this.tail) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }
}