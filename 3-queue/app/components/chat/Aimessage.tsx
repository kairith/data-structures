'use client';

import React, { useState, useRef, useEffect, useEffectEvent } from 'react';
import Queue from '../../lib/queue';
import { AiMessageQueue, MessageChat, MessageQueueJob } from '../../models/chat.model';

// Random delay between 3000ms and 5000ms (kept outside the component so it's never treated as render logic)
function getRandomDelayMs(): number {
  return Math.floor(Math.random() * 2001) + 3000;
}

export default function AIMessageQueueChat() {
  const [messages, setMessages] = useState<MessageChat[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [queueCount, setQueueCount] = useState<number>(0);
  const [isAIThinking, setIsAIThinking] = useState<boolean>(false);

  // Instantiate our reusable Queue inside useRef so it persists across renders
  const messageQueueRef = useRef<Queue<MessageQueueJob>>(
    new Queue<MessageQueueJob>()
  );
  const isProcessingRef = useRef<boolean>(false);
  // Keeps the timer id so it can be cancelled on unmount
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lastResponseIndexRef = useRef<number>(-1);

  // Returns a randomly chosen AI response (avoids repeating the previous one)
  function getRandomAIResponse(): string {
    let randomIndex = Math.floor(Math.random() * AiMessageQueue.length);
    if (AiMessageQueue.length > 1 && randomIndex === lastResponseIndexRef.current) {
      randomIndex = (randomIndex + 1) % AiMessageQueue.length;
    }
    lastResponseIndexRef.current = randomIndex;
    return AiMessageQueue[randomIndex];
  }

  // Removes the next AI response from the queue after a 3-5s delay
  function processNextAIResponse(): void {
    const queue = messageQueueRef.current;

    if (isProcessingRef.current || queue.isEmpty()) {
      return;
    }

    isProcessingRef.current = true;
    setIsAIThinking(true);

    // Random delay between 3000ms (3s) and 5000ms (5s)
    const delayMs = getRandomDelayMs();

    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      const nextJob = queue.dequeue();
      setQueueCount(queue.size());

      if (nextJob) {
        const aiMessage: MessageChat = {
          id: crypto.randomUUID(),
          sender: 'ai',
          text: getRandomAIResponse(),
          timestamp: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }),
        };

        setMessages((prev) => [...prev, aiMessage]);
      }

      isProcessingRef.current = false;
      setIsAIThinking(false);
      processNextAIResponse();
    }, delayMs);
  }

  // Continues with any messages still waiting when the chat is shown again
  const resumeQueue = useEffectEvent(() => processNextAIResponse());

  // Cancel the pending timer when the component unmounts or is hidden
  useEffect(() => {
    resumeQueue();
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      isProcessingRef.current = false;
    };
  }, []);

  // Adds the user's message to the chat and queues an AI response
  function sendMessage(userMessage: string): void {
    const trimmed = userMessage.trim();
    if (!trimmed) return;

    // 1. Display user message immediately
    const newMessage: MessageChat = {
      id: crypto.randomUUID(),
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    };
    setMessages((prev) => [...prev, newMessage]);

    // 2. Enqueue job using Queue class
    messageQueueRef.current.enqueue({
      id: crypto.randomUUID(),
      userMessages: [newMessage],
      enqueuedMessages: [],
    });
    setQueueCount(messageQueueRef.current.size());

    // 3. Process queue sequentially
    processNextAIResponse();
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputText);
    setInputText('');
  };

  return (
    <div className="max-w-lg mx-auto my-8 p-4 border rounded-xl shadow-sm bg-white">
      <div className="flex items-center justify-between border-b pb-3 mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          AI Message Queue (FIFO)
        </h2>
        <span className="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-700">
          Queued: <strong>{queueCount}</strong>
        </span>
      </div>

      {/* Chat Messages */}
      <div className="h-80 overflow-y-auto flex flex-col gap-3 p-3 border rounded-lg bg-gray-50 mb-4">
        {messages.length === 0 && (
          <p className="text-sm text-gray-400 text-center my-auto">
            Send multiple messages to test sequential FIFO responses...
          </p>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`max-w-[75%] px-3.5 py-2 rounded-2xl text-sm ${
              msg.sender === 'user'
                ? 'self-end bg-blue-600 text-white'
                : 'self-start bg-white border text-gray-800 shadow-xs'
            }`}
          >
            <div className="font-semibold text-[11px] opacity-75 mb-0.5">
              {msg.sender === 'user' ? 'User' : 'AI'} • {msg.timestamp}
            </div>
            <div>{msg.text}</div>
          </div>
        ))}

        {isAIThinking && (
          <div className="self-start text-xs text-gray-500 italic px-2">
            AI is processing next response...
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-3 py-2 border rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition"
        >
          Send
        </button>
      </form>
    </div>
  );
}