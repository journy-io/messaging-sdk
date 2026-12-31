import * as React from 'react';
import { Message } from '../types';
interface WidgetHeaderProps {
    isCollapsed: boolean;
    isListMode: boolean;
    unreadCount: number;
    displayMessage: Message | null;
    allMessagesToShow: Message[];
    onToggleExpand: () => void;
    onClose: () => void;
    onCloseWidget?: () => void;
    onOpenSettings: () => void;
    handleMouseDown: (e: React.MouseEvent) => void;
}
/** Widget header: drag handle, title/badge area (collapsed vs expanded), and control buttons. */
export declare const WidgetHeader: React.FC<WidgetHeaderProps>;
export {};
//# sourceMappingURL=WidgetHeader.d.ts.map