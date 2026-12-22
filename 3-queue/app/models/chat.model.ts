export type MessageSender = 'user' | 'ai';

export interface MessageChat {
    id: string;
    sender: MessageSender;
    timestamp: string;
    text: string;
}

export interface MessageQueueJob {
    id: string;
    userMessages: MessageChat[];
    enqueuedMessages: MessageChat[];
}

export const UserMessageQueue: string[] = [
        "hello",
        "how are you?",
        "Tell me a joke.",
]

export const AiMessageQueue: string[] = [
        "Hi! How can I help you?",
        "I'm doing great! How about you?",
        "Why did the chicken cross the road?",
]


