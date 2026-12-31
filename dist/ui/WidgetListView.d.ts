import * as React from 'react';
import { Message } from '../types';
interface WidgetListViewProps {
    messages: Message[];
    contentRef: React.RefObject<HTMLDivElement>;
    isEmpty: boolean;
    onMessageReceived?: (messageIds: string[]) => void;
    onDismissMessage?: (messageId: string) => void;
    onContentClick: (message: Message, e: React.MouseEvent) => void;
    handleResizeStart: (e: React.MouseEvent) => void;
}
/** Renders the expanded list-mode content: scrollable message list (or empty state) + resize handle. */
export declare const WidgetListView: React.FC<WidgetListViewProps>;
export {};
//# sourceMappingURL=WidgetListView.d.ts.map