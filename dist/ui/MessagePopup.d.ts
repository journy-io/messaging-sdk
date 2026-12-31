import * as React from 'react';
import { Message } from '../types';
import './styles.css';
interface MessagePopupProps {
    message: Message;
    onClose: () => void;
    onLinkClick: (url: string) => void;
}
export declare const MessagePopup: React.FC<MessagePopupProps>;
export {};
//# sourceMappingURL=MessagePopup.d.ts.map