declare const COLLAPSED_WIDTH = 160;
declare const COLLAPSED_HEIGHT = 44;
declare const WIDGET_MODE_EXPANDED_WIDTH = 340;
declare const WIDGET_MODE_EXPANDED_HEIGHT = 280;
declare const LIST_MODE_DEFAULT_WIDTH = 600;
declare const LIST_MODE_DEFAULT_HEIGHT = 800;
declare const MIN_LIST_WIDTH = 300;
declare const MIN_LIST_HEIGHT = 200;
interface TopLeft {
    left: number;
    top: number;
}
interface Size {
    width: number;
    height: number;
}
interface UseWidgetDragResizeOptions {
    isCollapsed: boolean;
    isListMode: boolean;
}
export declare function useWidgetDragResize({ isCollapsed, isListMode }: UseWidgetDragResizeOptions): {
    position: TopLeft;
    size: Size;
    isDragging: boolean;
    isResizing: boolean;
    widgetRef: import("react").RefObject<HTMLDivElement>;
    justFinishedDragging: import("react").MutableRefObject<boolean>;
    currentWidth: number;
    currentHeight: number;
    handleMouseDown: (e: React.MouseEvent) => void;
    handleResizeStart: (e: React.MouseEvent) => void;
};
export { COLLAPSED_WIDTH, COLLAPSED_HEIGHT, WIDGET_MODE_EXPANDED_WIDTH, WIDGET_MODE_EXPANDED_HEIGHT };
export { LIST_MODE_DEFAULT_WIDTH, LIST_MODE_DEFAULT_HEIGHT, MIN_LIST_WIDTH, MIN_LIST_HEIGHT };
export declare const TRANSITION_DURATION_S = 0.25;
//# sourceMappingURL=useWidgetDragResize.d.ts.map