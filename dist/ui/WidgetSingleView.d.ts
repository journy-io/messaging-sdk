import * as React from 'react';
import { Message } from '../types';
interface WidgetSingleViewProps {
    displayMessage: Message | null;
    allMessagesToShow: Message[];
    currentMessageIndex: number;
    canGoPrev: boolean;
    canGoNext: boolean;
    onMessageReceived?: (messageIds: string[]) => void;
    onDismissMessage?: (messageId: string) => void;
    onContentClick: (message: Message, e: React.MouseEvent) => void;
    onPrevMessage?: () => void;
    onNextMessage?: () => void;
}
/** Renders the expanded single/widget-mode content: one message at a time with prev/next navigation. */
export declare const WidgetSingleView: React.FC<WidgetSingleViewProps>;
export {};
//# sourceMappingURL=WidgetSingleView.d.ts.map