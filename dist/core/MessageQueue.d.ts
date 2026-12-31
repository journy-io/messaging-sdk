import { Message } from '../types';
export declare class MessageQueue {
    private queue;
    private messageMap;
    private allFetchedMessages;
    private readMessageIds;
    addMessage(message: Message): void;
    addMessages(messages: Message[]): void;
    getNextMessage(): Message | null;
    getNextBanner(): Message | null;
    getUnreadNonBannerCount(): number;
    getNonBannerMessages(): Message[];
    getBannerMessages(): Message[];
    getAlreadyReceivedIds(messageIds: string[]): string[];
    removeMessage(messageIds: string[]): void;
    /** Mark a message as received (user clicked/viewed it) without removing from queue */
    markMessageAsReceived(messageIds: string[]): void;
    /**
     * Undo an optimistic receipt the server never accepted. Without this the message
     * reads as received locally while still being unread server-side, so it silently
     * comes back on the next reload.
     */
    markMessagesAsUnreceived(messageIds: string[]): void;
    private setReceived;
    getAllMessages(): Message[];
    getAllFetchedMessages(): Message[];
    getActiveCount(): number;
    getReadCount(): number;
    clear(): void;
    size(): number;
    private sortByCreatedAt;
    private sortByPriority;
    private removeExpiredMessages;
    private updateMessageReceived;
}
//# sourceMappingURL=MessageQueue.d.ts.map