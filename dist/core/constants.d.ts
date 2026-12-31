import { WidgetSettings } from '../types';
export declare const DEFAULT_API_ENDPOINT = "https://analyze.journy.io";
export declare const DEFAULT_POLLING_INTERVAL = 30000;
/**
 * Poll pacing. Every tab draws from a budget shared across the whole write key,
 * so the client has to be a good citizen rather than assume it is alone.
 */
/** Random spread applied to every scheduled poll, as a fraction of the interval. */
export declare const POLLING_JITTER_RATIO = 0.2;
/** Backoff ceiling. Long enough to relieve the server, short enough that a tab recovers on its own. */
export declare const MAX_BACKOFF_INTERVAL = 300000;
/** Each consecutive failure multiplies the wait by this. */
export declare const BACKOFF_MULTIPLIER = 2;
/**
 * Receipts. The API accepts up to 100 ids per call, so a reader scrolling an
 * inbox should cost one request, not one per message.
 */
/** How long to collect ids before sending them as one batch. */
export declare const RECEIPT_BATCH_WINDOW = 1000;
/** Server-enforced ceiling on `messageIds` per request. */
export declare const RECEIPT_MAX_BATCH_SIZE = 100;
/** Attempts per batch before the ids are dropped and reported. */
export declare const RECEIPT_MAX_ATTEMPTS = 4;
/** First retry wait after a failed batch; doubles per attempt. */
export declare const RECEIPT_RETRY_BASE_DELAY = 2000;
export declare const ROOT_ELEMENT_ID = "journy-messages-root";
export declare const DEFAULT_STYLE_ID = "journy-messages-default";
export declare const REACT_CHECK_INTERVAL = 100;
export declare const REACT_WAIT_TIMEOUT = 10000;
export declare const MESSAGE_CLOSE_DELAY = 300;
export declare const BANNER_AUTO_DISMISS_MS = 20000;
export declare const BANNER_FADE_OUT_MS = 200;
export declare const BANNER_DEFAULT_WIDTH = 480;
export declare const BANNER_DEFAULT_HEIGHT = 64;
export declare const BANNER_MIN_WIDTH = 280;
export declare const BANNER_MIN_HEIGHT = 48;
export declare const BANNER_MAX_WIDTH_VW = 95;
export declare const BANNER_MAX_HEIGHT_VH = 70;
export declare const DEFAULT_WIDGET_SETTINGS: WidgetSettings;
export declare const STORAGE_KEYS: {
    readonly WIDGET_SETTINGS: "widget_settings";
    readonly WIDGET_VISIBLE: "widget_visible";
    readonly WIDGET_COLLAPSED: "widget_collapsed";
    readonly CURRENT_MESSAGE_ID: "current_message_id";
};
//# sourceMappingURL=constants.d.ts.map