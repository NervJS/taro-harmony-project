import { localAnchorRect, cssLength } from './scroll-geometry.js';

function scrollContainerTo(container, position) {
    var _a;
    // SelectorQuery can replace the instance method with the mini-program adapter.
    const nativeScrollTo = (_a = container.ownerDocument.defaultView) === null || _a === void 0 ? void 0 : _a.HTMLElement.prototype.scrollTo;
    if (nativeScrollTo)
        nativeScrollTo.call(container, position);
    else
        container.scrollTo(position);
}
/** Interrupt a native anchor animation while its replacement has no layout box. */
function stopNativeScrollAnchor(container) {
    scrollContainerTo(container, {
        left: container.scrollLeft,
        top: container.scrollTop,
        behavior: 'instant',
    });
}
function anchorPosition(container, target, options) {
    const { offset, scrollX, scrollY, alignment, behavior } = options;
    const view = container.ownerDocument.defaultView;
    const css = view === null || view === void 0 ? void 0 : view.getComputedStyle(container);
    const targetStyle = view === null || view === void 0 ? void 0 : view.getComputedStyle(target);
    const rect = localAnchorRect(container, target, css, targetStyle);
    function delta(start, size, extent, align) {
        if (align === 'center')
            return start - (extent - size) / 2;
        if (align === 'end')
            return start - extent + size;
        if (align === 'nearest') {
            if (start >= 0 && start + size <= extent)
                return 0;
            if (start < 0 && start + size > extent)
                return 0;
            return (start < 0 && size <= extent) || (start >= 0 && size > extent) ? start : start + size - extent;
        }
        return start;
    }
    const scrollPadding = (value, extent) => Math.max(0, cssLength(container.ownerDocument, value, extent));
    const margin = (value) => Number.parseFloat(value || '') || 0;
    const position = { behavior };
    if (scrollY && options.top !== undefined) {
        position.top = options.top;
    }
    else if (scrollY && rect.top !== undefined) {
        const top = scrollPadding(css === null || css === void 0 ? void 0 : css.scrollPaddingTop, container.clientHeight);
        const bottom = scrollPadding(css === null || css === void 0 ? void 0 : css.scrollPaddingBottom, container.clientHeight);
        const marginStart = margin(targetStyle === null || targetStyle === void 0 ? void 0 : targetStyle.scrollMarginTop);
        const marginEnd = margin(targetStyle === null || targetStyle === void 0 ? void 0 : targetStyle.scrollMarginBottom);
        position.top = container.scrollTop + delta(rect.top - container.clientTop - top - marginStart + offset, rect.height + marginStart + marginEnd, Math.max(0, container.clientHeight - top - bottom), alignment || 'center');
    }
    if (scrollX && options.left !== undefined) {
        position.left = options.left;
    }
    else if (scrollX && rect.left !== undefined) {
        let inline = alignment || 'start';
        const rtl = (inline === 'start' || inline === 'end') &&
            (css === null || css === void 0 ? void 0 : css.direction) === 'rtl';
        if (rtl)
            inline = inline === 'start' ? 'end' : 'start';
        const left = scrollPadding(css === null || css === void 0 ? void 0 : css.scrollPaddingLeft, container.clientWidth);
        const right = scrollPadding(css === null || css === void 0 ? void 0 : css.scrollPaddingRight, container.clientWidth);
        const marginStart = margin(targetStyle === null || targetStyle === void 0 ? void 0 : targetStyle.scrollMarginLeft);
        const marginEnd = margin(targetStyle === null || targetStyle === void 0 ? void 0 : targetStyle.scrollMarginRight);
        position.left = container.scrollLeft + delta(rect.left - container.clientLeft - left - marginStart + offset, rect.width + marginStart + marginEnd, Math.max(0, container.clientWidth - left - right), inline);
    }
    return position;
}
/** Scroll only the supplied container. Retry just the axes that could not be measured. */
function scrollIntoViewWithOffset(container, target, options) {
    const position = anchorPosition(container, target, options);
    const { left, top, behavior } = position;
    const { scrollX, scrollY } = options;
    const pending = { left: scrollX && left === undefined, top: scrollY && top === undefined };
    const deferred = pending.left || pending.top ? pending : undefined;
    if (left === undefined && top === undefined)
        return deferred;
    // A native smooth scroll couples the axes. Independent animations let a new
    // coordinate replace one destination without stopping the other.
    if (behavior === 'smooth' && options.animateAxes && scrollX && scrollY &&
        (deferred || left !== container.scrollLeft || top !== container.scrollTop)) {
        options.animateAxes(left, top);
        return deferred;
    }
    scrollContainerTo(container, position);
    return deferred;
}

export { scrollIntoViewWithOffset, stopNativeScrollAnchor };
//# sourceMappingURL=scroll-into-view.js.map
