
export interface INavigable<T> {
  getCurrent(): T | null;
  goPrev(): T | null;
  goNext(): T | null;
  readonly ToGoPrev: boolean;
  readonly ToGoNext: boolean;
}

export interface IKeyValueStore<K, V> {
  get(key: K): V | null;
  set(key: K, value: V): void;
  delete(key: K): void;
}

export interface ICache<K, V> {
  get(key: K): V | null;
  put(key: K, value: V): void;
  readonly size: number;
}