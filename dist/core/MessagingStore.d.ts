import { Message, AppDisplayMode } from '../types';
export interface MessagingState {
    messages: Message[];
    currentMessage: Message | null;
    currentBanner: Message | null;
    isCollapsed: boolean;
    widgetVisible: boolean;
    displayMode: AppDisplayMode;
}
export declare class MessagingStore {
    private state;
    private listeners;
    constructor(initialState: MessagingState);
    getState(): MessagingState;
    setState(partial: Partial<MessagingState>): void;
    subscribe(listener: () => void): () => void;
    destroy(): void;
}
//# sourceMappingURL=MessagingStore.d.ts.map