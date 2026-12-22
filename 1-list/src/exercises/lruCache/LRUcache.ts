// Exercise 3 OOP concepts: LRU Cache for API Responses (LRU Cache with Doubly Linked List + HashMap)

import { DoublyLinkedList } from "../../core/doubleLinkedLink";
import { DoublyNode } from "../../core/doublynode";
import { HashMap } from "../../core/hashMap";
import { ICache, IKeyValueStore } from "../../core/interface";
import { CacheEntry } from "./cacheEntry";

export class LRUCache<K, V>
  extends DoublyLinkedList<CacheEntry<K, V>>
  implements ICache<K, V>
{
  constructor(
    private readonly capacity: number,
    private readonly store: IKeyValueStore<K, DoublyNode<CacheEntry<K, V>>> = new HashMap()
  ) {
    super();
    if (capacity <= 0) {
      throw new Error("Capacity must be greater than 0");
    }
  }

  private evictLeastRecent(): void {
    const lruNode = this.getLast();
    if (!lruNode) return;
    this.removeNode(lruNode);
    this.store.delete(lruNode.value.key);
  }

  get(key: K): V | null {
    const node = this.store.get(key);
    if (!node) return null;
    this.moveToFront(node);
    return node.value.value;
  }

  put(key: K, value: V): void {
    const existing = this.store.get(key);
    if (existing) {
      existing.value.value = value;
      this.moveToFront(existing);
      return;
    }

    if (this.size === this.capacity) {
      this.evictLeastRecent();
    }

    const newNode = new DoublyNode(new CacheEntry(key, value));
    this.insertFront(newNode);
    this.store.set(key, newNode);
  }
}