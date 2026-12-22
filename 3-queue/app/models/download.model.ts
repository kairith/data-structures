export interface DownloadRequest{
      id : string;
      fileName: string;
      priority: number;
      downloadTime: number;
} 

export interface DownloadPRogress extends DownloadRequest{
      startTick: number;
      endTick: number;
}
export const MAX_CONCURRENT = 3;
export const TICK_MS = 100; // 0.1s