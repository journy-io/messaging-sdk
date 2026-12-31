/**
 * Event name and payload helpers for SDK track events.
 * Used by the in-app messaging client (TS/JS) so payloads match server
 * expectations and isTrackAccountEventPayload for account scope.
 */
import { MessageScope, SDKEventType } from "../../types";
export interface TrackEventIdentity {
    userId?: string;
    anonymousId?: string;
    accountId?: string;
}
export interface TrackEventBatchItem {
    type: "track";
    event: string;
    properties: Record<string, any>;
    userId?: string;
    anonymousId?: string;
    context?: {
        groupId: string;
    };
}
/**
 * Builds a generic track batch item for any SDK event type.
 */
export declare function buildTrackEventPayload(scope: MessageScope, identity: TrackEventIdentity, event: SDKEventType, properties: Record<string, any>): TrackEventBatchItem;
//# sourceMappingURL=buildSDKTrackEvent.util.d.ts.map