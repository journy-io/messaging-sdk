import { RenderContext } from '../utils/renderContext';
import { MessagingStore } from './MessagingStore';
import { WidgetSettings } from '../types';
export interface WidgetProps {
    store: MessagingStore;
    onClose: () => void;
    onCloseWidget: () => void;
    onLinkClick: (url: string) => void;
    onToggleExpand: () => void;
    onMessageReceived: (messageIds: string[]) => void;
    onDismissMessage: (messageId: string) => void;
    onNextMessage: () => void;
    onPrevMessage: () => void;
    onSettingsChange: (settings: WidgetSettings) => void;
    configInfo: {
        entityType: string;
        userId?: string;
        accountId?: string;
    };
}
export declare class UIRenderer {
    private renderCtx;
    private reactRoot;
    private reactRootContainer;
    constructor(renderCtx: RenderContext);
    initialize(rootElement: HTMLElement, props: WidgetProps): void;
    private waitForReact;
    render(rootElement: HTMLElement, props: WidgetProps): void;
    unmount(): void;
}
//# sourceMappingURL=UIRenderer.d.ts.map