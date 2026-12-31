import * as React from 'react';
import { WidgetSettings } from '../types';
import { MessagingStore } from '../core/MessagingStore';
import { ConfigInfo } from './SettingsPanel';
import './styles.css';
interface MessageWidgetProps {
    store: MessagingStore;
    onClose: () => void;
    onCloseWidget?: () => void;
    onLinkClick: (url: string) => void;
    onToggleExpand: () => void;
    onMessageReceived?: (messageIds: string[]) => void;
    onDismissMessage?: (messageId: string) => void;
    onNextMessage?: () => void;
    onPrevMessage?: () => void;
    onSettingsChange?: (settings: WidgetSettings) => void;
    configInfo?: ConfigInfo;
    initialSettings?: WidgetSettings;
}
export declare const MessageWidget: React.FC<MessageWidgetProps>;
export default MessageWidget;
//# sourceMappingURL=MessageWidget.d.ts.map