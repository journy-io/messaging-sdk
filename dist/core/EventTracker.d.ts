import { SDKEventType } from '../types';
import { AnalyticsClient } from './analytics/AnalyticsClient';
export declare class EventTracker {
    private analyticsClient;
    private eventQueue;
    private flushInterval;
    constructor(analyticsClient: AnalyticsClient);
    track(event: SDKEventType, properties?: Record<string, any>): void;
    flush(): Promise<void>;
    private static readonly FLUSH_INTERVAL_MS;
    private static readonly IMPORTANT_MESSAGES;
    private startFlushInterval;
    destroy(): void;
    private isImportantEvent;
    private saveQueuedEvents;
    private loadQueuedEvents;
}
//# sourceMappingURL=EventTracker.d.ts.map