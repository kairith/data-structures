# 2. Stack

All three exercises are on one page. The classes in `app/models` own the logic; the components call them and show the result.

| Exercise | Logic | Stack used |
|---|---|---|
| Undo/redo editor | `TextHistory` | `Stack` (array) |
| Browser back/forward | `BrowserHistory` | `Stack` (array) |
| Nested modals | `ModelStack.tsx` | `LinkedStack` (linked list) |

## Array or linked list?

Both classes implement `IStack`, so one can replace the other.

| | `Stack` (array) | `LinkedStack` (linked list) |
|---|---|---|
| push | O(1) on average; sometimes the array must grow and copy its items | Always O(1) |
| pop, peek | O(1) | O(1) |
| Memory | Less per item, but may keep spare space | One extra object and link per item |
| Speed in practice | Usually faster, because items sit together in memory | Usually slower, because each push creates an object |

The array version is a good default. The linked list fits when every push must take the same number of steps.

Run: `pnpm install`, then `pnpm dev`.
