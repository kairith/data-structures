# 3. Queue

Both exercises are on one page. The queue classes are in `app/lib/queue.ts`.

| Exercise | Data structure | Order |
|---|---|---|
| AI message queue | `Queue` (linked list) | First in, first out |
| Download manager | `PriorityQueue` (binary heap) | Highest priority first; ties are first in, first out |

`Queue` adds and removes in O(1). `PriorityQueue` adds and removes in O(log n).

Run: `pnpm install`, then `pnpm dev`.
