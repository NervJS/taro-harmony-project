// @ts-nocheck
type Axis = 'top' | 'left';
type Axes = Record<Axis, boolean>;
type Anchor = () => HTMLElement | undefined;
interface ScrollOptions {
    scrollX: boolean;
    scrollY: boolean;
    animated: boolean;
    offset?: number;
    alignment?: ScrollLogicalPosition;
}
interface Coordinate {
    value: number;
    animated?: boolean;
    duration?: number;
}
export type ScrollCoordinates = Partial<Record<Axis, Coordinate>>;
interface AnchorUpdate {
    axes?: Axes;
    coordinates?: ScrollCoordinates;
    fallback?: ScrollCoordinates;
    initial?: boolean;
}
/** One destination per axis and one layout retry per scrollport. */
export declare class ScrollController {
    private el;
    private options;
    private motions;
    private readonly userAxes;
    private pending?;
    private timer?;
    private nativeSmooth?;
    private onScrollEnd;
    constructor(el: HTMLElement, options: () => ScrollOptions);
    get deferred(): Axes | undefined;
    capture(id: string): () => HTMLElement | undefined;
    needsNativeDestination(axis: Axis): boolean;
    private stop;
    setAxis(axis: Axis, enabled: boolean): void;
    private queueAnchor;
    private clearPending;
    private onInput;
    cancelAnchor(): void;
    disconnect(): void;
    private retryAnchor;
    private syncRetry;
    resume(): void;
    write(coordinates: ScrollCoordinates, controlled?: boolean): void;
    private run;
    private anchorAxes;
    private takeMountRecheck;
    align(find: Anchor, update?: AnchorUpdate): boolean;
    private alignOffset;
}
export {};
