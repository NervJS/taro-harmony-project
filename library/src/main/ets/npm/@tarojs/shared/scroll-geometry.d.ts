// @ts-nocheck
export declare function cssLength(doc: Document, value: string | undefined, extent: number): number;
export declare function localAnchorRect(container: HTMLElement, target: Element, css?: CSSStyleDeclaration, targetStyle?: CSSStyleDeclaration): {
    left: number | undefined;
    top: number | undefined;
    width: number;
    height: number;
};
