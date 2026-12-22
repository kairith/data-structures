// Exercise 3 OOP concepts: LRU Cache for API Responses (LRU Cache with Doubly Linked List + HashMap)

export class CacheEntry<K, V> {
  constructor(
    public readonly key: K,
    public value: V
  ) {}
}