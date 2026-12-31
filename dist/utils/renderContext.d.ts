import { RenderTarget } from '../types';
export interface RenderContext {
    /** The window whose document hosts the widget DOM. */
    targetWindow: Window;
    /** The document where the widget root element and styles are injected. */
    targetDocument: Document;
    /** True when the widget renders outside its own iframe (parent or top). */
    isRemote: boolean;
    /** The iframe's own window — used for timers, API calls, React lookup. */
    sourceWindow: Window;
}
export declare function resolveRenderContext(target?: RenderTarget): RenderContext;
//# sourceMappingURL=renderContext.d.ts.map