import * as React from 'react';
import { Message } from '../types';
interface MessageRowProps {
    message: Message;
    isSeparated: boolean;
    onMessageReceived?: (messageIds: string[]) => void;
    onDismissMessage?: (messageId: string) => void;
    scrollRoot?: React.RefObject<Element | null>;
    children: React.ReactNode;
}
/** Wraps a message row with a ref and viewport visibility observer to mark as received when visible. */
export declare const MessageRow: React.FC<MessageRowProps>;
export {};
//# sourceMappingURL=MessageRow.d.ts.map