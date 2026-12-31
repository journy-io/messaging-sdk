import { MessageScope, SDKError, StylesConfig, RenderTarget, BannerPosition, AppDisplayMode } from '../types';
export interface JournyMessagingConfig {
    writeKey: string;
    userId?: string;
    accountId?: string;
    entityType: MessageScope;
    /**
     * HMAC-SHA256, as lowercase hex, of the userId when entityType is 'user' or
     * the accountId when it is 'account', keyed with your Journy site's
     * identity-verification secret. Compute it on your server
     * and hand it to the page; the secret must never reach the browser. Required
     * when identity verification is on for any site of your business.
     */
    verification?: string;
    apiEndpoint?: string;
    pollingInterval?: number;
    isCollapsed?: boolean;
    styles?: StylesConfig;
    renderTarget?: RenderTarget;
    /**
     * When true (default), the widget stays hidden until at least one message
     * has been fetched. Set to false to render the widget shell immediately
     * on initialization, even before the first fetch completes.
     */
    hideUntilMessages?: boolean;
    bannerPosition?: BannerPosition;
    /**
     * Auto-dismiss delay (ms) for banner mode. `0` disables auto-dismiss.
     * Falls back to the default of 20 000 ms when omitted.
     */
    bannerAutoDismissMs?: number;
    displayMode?: AppDisplayMode;
    /**
     * Called when a fetch or receipt fails. Without this the host app cannot tell a
     * rate-limited widget from an empty inbox — which is exactly what prompts users
     * to reload, adding still more load.
     */
    onError?: (error: SDKError) => void;
}
export declare class JournyMessaging {
    private config;
    private messageQueue;
    private apiClient;
    private eventTracker;
    private analyticsClient;
    private initialized;
    private uiInitialized;
    private pollTimer;
    private store;
    private uiRenderer;
    private rootElementId;
    private unsubscribePersistence;
    private widgetSettings;
    private renderCtx;
    private beforeUnloadHandler;
    private receiptQueue;
    private consecutiveFailures;
    private retryAfterMs;
    private destroyed;
    private visibilityHandler;
    private instanceKey;
    constructor(config: JournyMessagingConfig);
    private get uiState();
    private init;
    private shouldHideUntilMessages;
    private ensureUIInitialized;
    private injectDebugMessages;
    private loadMessages;
    /**
     * Banners surface whenever the widget is closed. Unread non-banner messages
     * don't block a banner — the user has dismissed the widget, so the banner is
     * the only remaining surface for new notifications. They sit in their own
     * slot on the store; pin / dismiss / drag state lives in the BannerView
     * component.
     */
    private maybeShowBanner;
    private getBaseInterval;
    /**
     * Backs off while the server is rejecting us, and spreads every poll out so a
     * wave of tabs opened at the same moment (a deploy, a morning login rush) does
     * not arrive on the same second.
     */
    private getNextPollDelay;
    /**
     * Self-scheduling rather than setInterval: a fixed-rate timer keeps firing while
     * a request is still in flight, so a slow or rate-limited server just gets more
     * traffic. Each poll now schedules the next one only once it has finished.
     */
    private scheduleNextPoll;
    private isDocumentHidden;
    private clearPollTimer;
    /** Polls straight away when the tab comes back, so a returning user isn't stale. */
    private listenForVisibility;
    private handleError;
    private applyStyles;
    private initializeUI;
    private buildWidgetProps;
    private handleSettingsChange;
    private handleToggleExpand;
    private displayNextMessage;
    private showMessage;
    private handleMessageClose;
    private handleCloseWidget;
    private handleDismissMessage;
    private reopenWidgetForUnread;
    private navigateMessage;
    private handleNextMessage;
    private handlePrevMessage;
    private handleLinkClick;
    markAsRead(messageIds: string[] | string): Promise<void>;
    private handleMessageReceived;
    /** Track a link click event for analytics. Called by host apps when a user clicks a link inside a message. */
    trackLinkClick(messageId: string, linkUrl: string): void;
    /** Track a message closed event. Called by host apps when a user dismisses a message. */
    trackMessageClosed(messageId: string): void;
    /** Track a message opened event. Called by host apps when a user views a message. */
    trackMessageOpened(messageId: string): void;
    destroy(): void;
}
//# sourceMappingURL=JournyMessaging.d.ts.map