// Exercise 3 OOP concepts: LRU Cache for API Responses (LRU Cache with Doubly Linked List + HashMap)

import { useState } from "react";
import { LRUCache } from "../exercises/lruCache/LRUcache";
import  {CacheEntry}  from "../exercises/lruCache/cacheEntry";

const LRUCachePage = () => {
  const [cache] = useState(() => new LRUCache<string, string>(3));
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [entries, setEntries] = useState<CacheEntry<string, string>[]>([]);
  const [log, setLog] = useState<string[]>([]);

  const refresh = () => setEntries(cache.toArray());
  const addLog = (msg: string) => setLog((prev) => [msg, ...prev]);

  const handlePut = () => {
    if (!key) return;
    cache.put(key, value);
    refresh();
    addLog(`put("${key}", "${value}")`);
  };

  const handleGet = () => {
    if (!key) return;
    const output = cache.get(key);
    refresh();
    addLog(`get("${key}") → ${output === null ? "null" : `"${output}"`}`);
  };

  return (
    <div style={{ padding: 40, fontFamily: "system-ui, sans-serif" }}>
      <h2>LRU Cache (capacity 3)</h2>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input placeholder="key" value={key} onChange={(e) => setKey(e.target.value)} />
        <input placeholder="value" value={value} onChange={(e) => setValue(e.target.value)} />
        <button onClick={handlePut}>Put</button>
        <button onClick={handleGet}>Get</button>
      </div>

      <p>Size: {cache.size}</p>

      <h3>Cache Order (Most Recent → Least Recent)</h3>
      <ul>
        {entries.map((entry) => (
          <li key={entry.key}>
            <strong>{entry.key}</strong>: {entry.value}
          </li>
        ))}
      </ul>

      <h3>Log</h3>
      <ul>
        {log.map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ul>
    </div>
  );
};

export default LRUCachePage;