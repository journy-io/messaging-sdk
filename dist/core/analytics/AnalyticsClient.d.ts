import { JournyMessagingConfig } from "../JournyMessaging";
import { SDKEventType } from "../../types";
export declare class AnalyticsClient {
    private readonly config;
    private readonly analyticsHost;
    constructor(config: JournyMessagingConfig);
    private get trackIdentity();
    /**
     * General-purpose method: send an array of SDK events in a single batch.
     */
    trackEvents(events: Array<{
        event: SDKEventType;
        properties: Record<string, any>;
    }>): Promise<boolean>;
    /**
     * Convenience method for "message received" events. Calls trackEvents internally.
     */
    sendAnalyticsEvents(messageIds: string[]): Promise<boolean>;
}
//# sourceMappingURL=AnalyticsClient.d.ts.map