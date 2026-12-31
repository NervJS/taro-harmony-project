// @ts-nocheck
/** Interrupt a native anchor animation while its replacement has no layout box. */
export declare function stopNativeScrollAnchor(container: HTMLElement): void;
interface ScrollTarget {
    offset: number;
    scrollX: boolean;
    scrollY: boolean;
    top?: number;
    left?: number;
    alignment?: ScrollLogicalPosition;
    behavior: ScrollBehavior;
    animateAxes?: (left: number | undefined, top: number | undefined) => void;
}
/** Scroll only the supplied container. Retry just the axes that could not be measured. */
export declare function scrollIntoViewWithOffset(container: HTMLElement, target: Element, options: ScrollTarget): {
    left: boolean;
    top: boolean;
} | undefined;
export {};
