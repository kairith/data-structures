import { PriorityQueue } from '../../lib/queue';
import {
  DownloadRequest,
  DownloadPRogress,
  MAX_CONCURRENT,
} from '../../models/download.model';

// Converts ticks to seconds (1 tick = 0.1s)
export function tickToSeconds(tick: number): number {
  return tick / 10;
}

// Inserts a request by priority (higher first, FIFO for ties)
export function addToQueue(
  queue: PriorityQueue<DownloadRequest>,
  fileName: string,
  priority: number,
  downloadTime: number
): void {
  queue.enqueue({ id: crypto.randomUUID(), fileName, priority, downloadTime });
}

// One tick: 1) complete finished  2) start new while slots free
export function processTick(
  queue: PriorityQueue<DownloadRequest>,
  active: DownloadPRogress[],
  tick: number,
  log: (message: string) => void
): { active: DownloadPRogress[]; isDone: boolean } {
  // 1. COMPLETE finished downloads (frees slots)
  const stillActive: DownloadPRogress[] = [];
  for (const d of active) {
    if (tick >= d.endTick) {
      log(`Download completed: ${d.fileName}`);
    } else {
      stillActive.push(d);
    }
  }

  // 2. START new downloads while slots are free
  while (stillActive.length < MAX_CONCURRENT && !queue.isEmpty()) {
    const next = queue.dequeue()!;
    stillActive.push({
      ...next,
      startTick: tick,
      endTick: tick + Math.round(next.downloadTime * 10),
    });
    log(`Download started: ${next.fileName} (priority ${next.priority})`);
  }

  const isDone = stillActive.length === 0 && queue.isEmpty();
  return { active: stillActive, isDone };
}
