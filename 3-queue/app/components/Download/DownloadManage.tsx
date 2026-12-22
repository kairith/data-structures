'use client';

  import React, { useState, useRef, useEffect, useEffectEvent } from 'react';
  import { PriorityQueue } from '../../lib/queue';
  import {
    DownloadRequest,
    DownloadPRogress,
    MAX_CONCURRENT,
    TICK_MS,
  } from '../../models/download.model';
  import {
    tickToSeconds,
    addToQueue,
    processTick,
  } from '../../function/download/downloadFun';

  export default function DownloadManage() {
    // Live data for the timer
    const queueRef = useRef(new PriorityQueue<DownloadRequest>((d) => d.priority));
    const activeRef = useRef<DownloadPRogress[]>([]);
    const tickRef = useRef(0);

    // UI state
    const [logs, setLogs] = useState<string[]>([]);
    const [waiting, setWaiting] = useState<DownloadRequest[]>([]);
    const [active, setActive] = useState<DownloadPRogress[]>([]);
    const [tick, setTick] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    // Form state
    const [fileName, setFileName] = useState('');
    const [priority, setPriority] = useState(1);
    const [downloadTime, setDownloadTime] = useState(1);

    // ── Connect functions (function folder) to refs/state ──

    // ── Required signatures ──

    // Returns the current simulated time (seconds)
    function getCurrentTime(): number {
      return tickToSeconds(tickRef.current);
    }

    // Adds a file download request to the queue
    function enqueueDownload(fileName: string, priority: number, downloadTime: number): void {
      addToQueue(queueRef.current, fileName, priority, downloadTime);
      setWaiting(queueRef.current.toArray());
      setIsRunning(true);
    }

    // Runs every 0.1s to start or complete downloads
    function checkQueue(): void {
      const now = tickRef.current;
      const result = processTick(queueRef.current, activeRef.current, now, log);
      activeRef.current = result.active;

      setActive([...result.active]);
      setWaiting(queueRef.current.toArray());
      setTick(now);

      if (result.isDone) {
        setIsRunning(false);
        return;
      }
      tickRef.current += 1; // advance clock last
    }

    // ── Helper ──

    function log(message: string): void {
      const line = `[${getCurrentTime().toFixed(1)}s] ${message}`;
      console.log(line);
      setLogs((prev) => [...prev, line]);
    }

    // Timer: every 0.1s while running
    const onTick = useEffectEvent(() => checkQueue());

    useEffect(() => {
      if (!isRunning) return;
      const id = setInterval(onTick, TICK_MS);
      return () => clearInterval(id);
    }, [isRunning]);

    function reset(): void {
      setIsRunning(false);
      queueRef.current.clear();
      activeRef.current = [];
      tickRef.current = 0;
      setLogs([]);
      setWaiting([]);
      setActive([]);
      setTick(0);
    }

    function runExample(): void {
      reset();
      enqueueDownload('fileA.mp4', 2, 5);
      enqueueDownload('fileB.zip', 5, 8);
      enqueueDownload('fileC.jpg', 2, 4);
      enqueueDownload('fileD.docx', 4, 6);
      enqueueDownload('fileE.pdf', 1, 4);
    }

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const name = fileName.trim();
      if (!name || downloadTime <= 0) return;
      enqueueDownload(name, priority, downloadTime);
      setFileName('');
    };

return (
       <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow
       text-gray-800">
         <h2 className="text-xl font-bold mb-1">Download Manager</h2>
         <p className="text-sm text-gray-500 mb-4">
           Time: {tickToSeconds(tick).toFixed(1)}s ({isRunning ? 'running' :
           'idle'})
         </p>

         {/* Form */}
         <form onSubmit={handleSubmit} className="flex gap-2 mb-3">
           <input
             value={fileName}
             onChange={(e) => setFileName(e.target.value)}
             placeholder="File name"
             className="flex-1 border rounded px-2 py-1"
           />
           <input
             type="number"
             value={priority}
             onChange={(e) => setPriority(Number(e.target.value))}
             placeholder="Priority"
             className="w-20 border rounded px-2 py-1"
           />
           <input
             type="number"
             step={0.1}
             value={downloadTime}
             onChange={(e) => setDownloadTime(Number(e.target.value))}
             placeholder="Time (s)"
             className="w-20 border rounded px-2 py-1"
           />
           <button type="submit" className="bg-blue-600 text-white px-3 rounded">
             Add
           </button>
         </form>

         <div className="flex gap-2 mb-4">
           <button onClick={runExample} className="border px-3 py-1 rounded">
             Run Example
           </button>
           <button onClick={reset} className="border px-3 py-1 rounded">
             Reset
           </button>
         </div>

         {/* Waiting */}
         <h3 className="font-semibold">Waiting ({waiting.length})</h3>
         <ul className="mb-4 text-sm list-disc pl-5">
           {waiting.map((d) => (
             <li key={d.id}>
               {d.fileName} (priority {d.priority}, {d.downloadTime}s)
             </li>
           ))}
         </ul>

         {/* Downloading */}
         <h3 className="font-semibold">
           Downloading ({active.length}/{MAX_CONCURRENT})
         </h3>
         <ul className="mb-4 text-sm list-disc pl-5">
           {active.map((d) => (
             <li key={d.id}>
               {d.fileName} (priority {d.priority})
             </li>
           ))}
         </ul>

         {/* Logs */}
         <h3 className="font-semibold">Logs</h3>
         <div className="bg-gray-100 rounded p-2 text-xs font-mono h-48
         overflow-y-auto">
           {logs.map((line, i) => (
             <div key={i}>{line}</div>
           ))}
         </div>
       </div>
     );
  }