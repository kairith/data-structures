// One box in the linked list: a value and a link to the next box
interface QueueNode<T> {
  value: T;
  next: QueueNode<T> | null;
}

// FIFO queue using a linked list: enqueue and dequeue are both O(1)
export class Queue<T> {
  private head: QueueNode<T> | null = null; // front of the queue
  private tail: QueueNode<T> | null = null; // back of the queue
  private count = 0;

  // add a new item at the back - O(1)
  enqueue(item: T): void {
    const node: QueueNode<T> = { value: item, next: null };
    if (this.tail) {
      this.tail.next = node;
    } else {
      this.head = node; // queue was empty
    }
    this.tail = node;
    this.count++;
  }

  // remove and return the front item - O(1), nothing is shifted
  dequeue(): T | undefined {
    if (!this.head) return undefined;

    const value = this.head.value;
    this.head = this.head.next;
    if (!this.head) {
      this.tail = null; // queue is now empty
    }
    this.count--;
    return value;
  }

  // view the front item without removing it
  front(): T | undefined {
    return this.head?.value;
  }

  isEmpty(): boolean {
    return this.count === 0;
  }

  size(): number {
    return this.count;
  }

  toArray(): T[] {
    const result: T[] = [];
    for (let node = this.head; node; node = node.next) {
      result.push(node.value);
    }
    return result;
  }

  clear(): void {
    this.head = null;
    this.tail = null;
    this.count = 0;
  }
}

interface HeapEntry<T> {
  value: T;
  priority: number;
  order: number; // arrival number, keeps ties FIFO
}

// Max priority queue using a binary heap: enqueue and dequeue are O(log n)
// For index i: parent = (i - 1) / 2, children = 2i + 1 and 2i + 2
export class PriorityQueue<T> {
  private heap: HeapEntry<T>[] = [];
  private nextOrder = 0;

  constructor(private getPriority: (item: T) => number) {}

  // add at the end, then move up to the correct place - O(log n)
  enqueue(item: T): void {
    this.heap.push({
      value: item,
      priority: this.getPriority(item),
      order: this.nextOrder++,
    });
    this.moveUp(this.heap.length - 1);
  }

  // remove the top, put the last entry there, then move it down - O(log n)
  dequeue(): T | undefined {
    const top = this.heap[0];
    const last = this.heap.pop();
    if (!top || !last) return undefined;

    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.moveDown(0);
    }
    return top.value;
  }

  // view the highest priority item without removing it
  front(): T | undefined {
    return this.heap[0]?.value;
  }

  isEmpty(): boolean {
    return this.heap.length === 0;
  }

  size(): number {
    return this.heap.length;
  }

  // a heap is only partly sorted, so sort a copy for display
  toArray(): T[] {
    return [...this.heap]
      .sort((a, b) => (this.comesBefore(a, b) ? -1 : 1))
      .map((entry) => entry.value);
  }

  clear(): void {
    this.heap = [];
    this.nextOrder = 0;
  }

  // higher priority first, earlier arrival first for ties
  private comesBefore(a: HeapEntry<T>, b: HeapEntry<T>): boolean {
    if (a.priority !== b.priority) return a.priority > b.priority;
    return a.order < b.order;
  }

  private moveUp(index: number): void {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (!this.comesBefore(this.heap[index], this.heap[parent])) break;
      this.swap(index, parent);
      index = parent;
    }
  }

  private moveDown(index: number): void {
    while (true) {
      const left = 2 * index + 1;
      const right = 2 * index + 2;
      let best = index;

      if (left < this.heap.length && this.comesBefore(this.heap[left], this.heap[best])) {
        best = left;
      }
      if (right < this.heap.length && this.comesBefore(this.heap[right], this.heap[best])) {
        best = right;
      }
      if (best === index) break;

      this.swap(index, best);
      index = best;
    }
  }

  private swap(a: number, b: number): void {
    [this.heap[a], this.heap[b]] = [this.heap[b], this.heap[a]];
  }
}

export default Queue;
