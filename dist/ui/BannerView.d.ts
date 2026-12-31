import * as React from 'react';
import { BannerPosition, Message } from '../types';
interface BannerViewProps {
    message: Message;
    position: BannerPosition;
    /**
     * Auto-dismiss delay in ms. `0` (or any non-positive value) disables
     * auto-dismiss. Falls back to BANNER_AUTO_DISMISS_MS when undefined.
     */
    autoDismissMs?: number;
    onDismissMessage?: (messageId: string) => void;
    onMessageReceived?: (messageIds: string[]) => void;
    onLinkClick?: (url: string) => void;
}
export declare const BannerView: React.FC<BannerViewProps>;
export default BannerView;
//# sourceMappingURL=BannerView.d.ts.map