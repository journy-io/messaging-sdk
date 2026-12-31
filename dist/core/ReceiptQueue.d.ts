import { ApiResult, SDKError } from '../types';
interface ReceiptQueueOptions {
    send: (messageIds: string[]) => Promise<ApiResult<void>>;
    onDropped?: (messageIds: string[], error: SDKError) => void;
    batchWindow?: number;
}
/**
 * Collects read receipts and delivers them as batches.
 *
 * Two problems this exists to solve. The API takes up to 100 ids per call but the
 * UI acknowledges one message at a time, so reading an inbox used to cost one
 * request per message. And a receipt that failed in flight was simply lost — the
 * message stayed unread on the server and came back on the next reload, forever.
 *
 * Ids stay queued until the server confirms them, so a rate-limited receipt is
 * retried rather than dropped.
 */
export declare class ReceiptQueue {
    private readonly options;
    private pending;
    private inFlight;
    private attempts;
    private timer;
    private destroyed;
    private readonly batchWindow;
    constructor(options: ReceiptQueueOptions);
    add(messageIds: string[]): void;
    /** Sends whatever is queued right now, without waiting for the batch window. */
    flush(): Promise<void>;
    destroy(): void;
    /** Exposed for assertions; the queue owns its own retry scheduling. */
    getPendingCount(): number;
    private getRetryDelay;
    private schedule;
    private clearTimer;
}
export {};
//# sourceMappingURL=ReceiptQueue.d.ts.map