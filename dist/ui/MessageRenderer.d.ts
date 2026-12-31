import * as React from 'react';
import { Message } from '../types';
interface MessageRendererProps {
    message: Message;
    onClick?: (e: React.MouseEvent) => void;
}
/** Renders sanitized message HTML content and optional timestamp. */
export declare const MessageRenderer: React.FC<MessageRendererProps>;
export {};
//# sourceMappingURL=MessageRenderer.d.ts.map