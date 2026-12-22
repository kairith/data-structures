// Exercise 3 OOP concepts: LRU Cache for API Responses (LRU Cache with Doubly Linked List + HashMap)
import {IKeyValueStore } from "./interface";

interface BucketEntry<K, V> {
  key: K;
  value: V;
}

export class HashMap<K, V> implements IKeyValueStore<K, V> {
  private buckets: BucketEntry<K, V>[][] = [];

  constructor(private readonly bucketCount = 16) {
    for (let i = 0; i < this.bucketCount; i++) {
      this.buckets.push([]);
    }
  }

  private hash(key: K): number {
    const str = String(key);
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash) % this.bucketCount;
  }

  set(key: K, value: V): void {
    const bucket = this.buckets[this.hash(key)];
    for (const entry of bucket) {
      if (entry.key === key) {
        entry.value = value;
        return;
      }
    }
    bucket.push({ key, value });
  }

  get(key: K): V | null {
    const bucket = this.buckets[this.hash(key)];
    for (const entry of bucket) {
      if (entry.key === key) return entry.value;
    }
    return null;
  }

  delete(key: K): void {
    const bucket = this.buckets[this.hash(key)];
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket.splice(i, 1);
        return;
      }
    }
  }
}