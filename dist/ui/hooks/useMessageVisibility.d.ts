/** Shared counter so multiple messages becoming visible at the same time get sequential delays. */
export declare const getNextVisibilityDelay: () => number;
/**
 * Mark message as received when its element is visible in the viewport.
 * A staggered delay is applied so messages appear to be read one-by-one
 * rather than all at once.
 * When running inside an iframe without remote rendering (renderTarget: 'self'),
 * the IntersectionObserver would use the tiny iframe viewport and fire immediately,
 * so we skip it and rely on explicit user interactions instead.
 */
export declare function useMessageVisibility(ref: React.RefObject<HTMLDivElement | null>, messageId: string, received: boolean, onMessageReceived?: (messageIds: string[]) => void, scrollRoot?: React.RefObject<Element | null>): void;
//# sourceMappingURL=useMessageVisibility.d.ts.map