import { localAnchorRect } from './scroll-geometry.js';
import { stopNativeScrollAnchor, scrollIntoViewWithOffset } from './scroll-into-view.js';

const axes = ['top', 'left'];
const property = { top: 'scrollTop', left: 'scrollLeft' };
const inputEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
function hiddenAnchor(el, target) {
    var _a, _b;
    return ((_a = target.getClientRects) === null || _a === void 0 ? void 0 : _a.call(target).length) === 0 || ((_b = el.getClientRects) === null || _b === void 0 ? void 0 : _b.call(el).length) === 0;
}
// Measure in content coordinates so scrolling itself doesn't count as layout.
function anchorLayout(el, target) {
    var _a, _b;
    const view = el.ownerDocument.defaultView;
    const rect = localAnchorRect(el, target, view === null || view === void 0 ? void 0 : view.getComputedStyle(el), view === null || view === void 0 ? void 0 : view.getComputedStyle(target));
    return {
        top: ((_a = rect.top) !== null && _a !== void 0 ? _a : NaN) + el.scrollTop,
        left: ((_b = rect.left) !== null && _b !== void 0 ? _b : NaN) + el.scrollLeft,
        height: rect.height,
        width: rect.width,
        clientHeight: el.clientHeight,
        clientWidth: el.clientWidth,
        scrollHeight: el.scrollHeight,
        scrollWidth: el.scrollWidth,
    };
}
// A visible anchor may be clamped at mount. Revisit only axes whose layout
// changed, without reversing subsequent scrolling.
function captureLayout(el, target, animated) {
    const before = anchorLayout(el, target);
    const { scrollTop, scrollLeft } = el;
    return (node, requested) => {
        const after = anchorLayout(el, node);
        return {
            top: requested.top && (animated || el.scrollTop === scrollTop) &&
                (before.clientHeight !== after.clientHeight || before.scrollHeight !== after.scrollHeight ||
                    Math.abs(before.top - after.top) >= 0.5 || before.height !== after.height),
            left: requested.left && (animated || el.scrollLeft === scrollLeft) &&
                (before.clientWidth !== after.clientWidth || before.scrollWidth !== after.scrollWidth ||
                    Math.abs(before.left - after.left) >= 0.5 || before.width !== after.width),
        };
    };
}
/** Match a literal ID locally, keeping the legacy document fallback for native scrolling. */
function findScrollAnchor(container, id, localOnly) {
    if (!id)
        return;
    const target = container.ownerDocument.getElementById(id);
    if (target && target !== container && container.contains(target))
        return target;
    // Another ScrollView can use the same ID. Only scan descendants on a lookup miss.
    const local = Array.from(container.querySelectorAll('[id]')).find(node => node.id === id);
    return local !== null && local !== void 0 ? local : (localOnly ? undefined : target);
}
/** Allow replacement nodes in the original ScrollView, even if the ID is reused elsewhere. */
function captureScrollAnchorScope(container, target, native) {
    const owner = (node) => { var _a; return (_a = node.parentElement) === null || _a === void 0 ? void 0 : _a.closest('taro-scroll-view-core, .taro-scroll'); };
    // A target missing at dispatch time may only appear in the requesting view.
    const originalOwner = target ? owner(target) : container;
    const local = !target || container.contains(target);
    // Native scrollIntoView can scroll ordinary overflow boxes between the target
    // and its owner. A delayed lookup must not pick up another box's copy of the ID.
    const scrollParents = (node) => {
        var _a;
        const parents = [];
        for (let p = node.parentElement; p && p !== container && p.nodeType === 1; p = p.parentElement) {
            const css = (_a = container.ownerDocument.defaultView) === null || _a === void 0 ? void 0 : _a.getComputedStyle(p);
            if (css && [css.overflow, css.overflowX, css.overflowY].some(value => /auto|scroll|hidden|overlay/.test(value)))
                parents.push(p);
        }
        return parents;
    };
    const original = native && target ? scrollParents(target) : undefined;
    return (node) => {
        if (container.contains(node) !== local || owner(node) !== originalOwner)
            return false;
        if (!original)
            return true;
        const current = scrollParents(node);
        return current.length === original.length && current.every((p, i) => p === original[i]);
    };
}
/** One destination per axis and one layout retry per scrollport. */
class ScrollController {
    constructor(el, options) {
        this.motions = {};
        this.userAxes = new Set();
        this.onScrollEnd = () => { this.nativeSmooth = undefined; };
        this.onInput = () => {
            var _a;
            // Keep interrupted axes across toggles until a coordinate or new anchor takes over.
            for (const axis of axes) {
                if ((_a = this.pending) === null || _a === void 0 ? void 0 : _a.axes[axis])
                    this.userAxes.add(axis);
            }
            this.clearPending();
            this.syncRetry();
        };
        this.el = el;
        this.options = options;
        el.addEventListener('scrollend', this.onScrollEnd);
    }
    get deferred() {
        var _a, _b;
        return ((_a = this.pending) === null || _a === void 0 ? void 0 : _a.recheck) ? undefined : (_b = this.pending) === null || _b === void 0 ? void 0 : _b.axes;
    }
    capture(id) {
        const find = () => findScrollAnchor(this.el, id, this.options().offset != null);
        const matches = captureScrollAnchorScope(this.el, find(), this.options().offset == null);
        return () => {
            const target = find();
            return target && matches(target) ? target : undefined;
        };
    }
    needsNativeDestination(axis) {
        return !!this.nativeSmooth && !this.motions[axis];
    }
    stop(axis) {
        const motion = this.motions[axis];
        if ((motion === null || motion === void 0 ? void 0 : motion.timer) !== undefined)
            clearTimeout(motion.timer);
        if ((motion === null || motion === void 0 ? void 0 : motion.frame) !== undefined && typeof cancelAnimationFrame === 'function')
            cancelAnimationFrame(motion.frame);
        delete this.motions[axis];
    }
    // Inspect the final axes after rendering. During a swap both may briefly be off.
    setAxis(axis, enabled) {
        if (!enabled)
            this.stop(axis);
        if (this.pending)
            this.pending.axes[axis] = enabled;
    }
    queueAnchor(pending) {
        this.pending = pending;
        for (const event of inputEvents)
            this.el.addEventListener(event, this.onInput, { passive: true });
        return pending;
    }
    clearPending() {
        if (!this.pending)
            return;
        for (const event of inputEvents)
            this.el.removeEventListener(event, this.onInput);
        this.pending = undefined;
    }
    cancelAnchor() {
        var _a;
        this.clearPending();
        this.userAxes.clear();
        // Single-axis offsets use the browser's scrollTo animation.
        if (this.nativeSmooth === 'scrollTo' && this.el.isConnected) {
            stopNativeScrollAnchor(this.el);
            this.nativeSmooth = undefined;
        }
        for (const axis of axes) {
            if ((_a = this.motions[axis]) === null || _a === void 0 ? void 0 : _a.anchor)
                this.stop(axis);
        }
        this.syncRetry();
    }
    disconnect() {
        this.el.removeEventListener('scrollend', this.onScrollEnd);
        for (const axis of axes)
            this.stop(axis);
        this.cancelAnchor();
        this.nativeSmooth = undefined;
    }
    retryAnchor() {
        if (!this.pending)
            return;
        const { find, axes, recheck, wasHidden } = this.pending;
        const target = find();
        // Restoring layout can move the viewport via browser scroll anchoring.
        // Keep listening for input and remeasure only axes still owned by the anchor.
        if (target && hiddenAnchor(this.el, target)) {
            this.pending.wasHidden = true;
            return;
        }
        this.clearPending();
        if (target) {
            const changed = typeof recheck === 'function' && !wasHidden ? recheck(target, axes) : axes;
            if (changed.top || changed.left)
                return this.align(find, { axes: changed });
        }
        this.syncRetry();
    }
    syncRetry() {
        var _a;
        if (this.pending && !this.pending.axes.top && !this.pending.axes.left)
            this.clearPending();
        if (this.pending || axes.some(axis => { var _a; return (_a = this.motions[axis]) === null || _a === void 0 ? void 0 : _a.paused; })) {
            (_a = this.timer) !== null && _a !== void 0 ? _a : (this.timer = setInterval(() => {
                if (!this.el.isConnected)
                    return this.disconnect();
                this.resume();
                this.retryAnchor();
            }, 500));
        }
        else if (this.timer !== undefined) {
            clearInterval(this.timer);
            this.timer = undefined;
        }
    }
    resume() {
        var _a, _b;
        for (const axis of axes) {
            const motion = this.motions[axis];
            if ((motion === null || motion === void 0 ? void 0 : motion.paused) && ((_b = (_a = this.el).getClientRects) === null || _b === void 0 ? void 0 : _b.call(_a).length) !== 0)
                this.run(axis, motion);
        }
        this.syncRetry();
    }
    write(coordinates, controlled = false) {
        var _a;
        const { scrollX, scrollY } = this.options();
        for (const axis of axes) {
            const command = coordinates[axis];
            if (!command || !(axis === 'top' ? scrollY : scrollX))
                continue;
            const valid = Number.isFinite(command.value);
            if (valid)
                this.userAxes.delete(axis);
            const key = property[axis];
            const current = this.motions[axis];
            // Claim the axis even if the same animation can continue. A visible
            // native mount needs no further layout check after a new command.
            if (((_a = this.pending) === null || _a === void 0 ? void 0 : _a.recheck) === 'native')
                this.clearPending();
            if (this.pending && (this.pending.recheck || valid))
                this.pending.axes[axis] = false;
            const reuse = controlled && current && current.command.value === command.value;
            if (reuse)
                current.anchor = undefined;
            else
                this.stop(axis);
            this.syncRetry();
            if (reuse || !valid)
                continue;
            // A visible subpixel difference can be rounding. Equal writes still have
            // to interrupt a native smooth scroll before its first frame.
            const close = controlled && Math.abs(this.el[key] - command.value) < 0.5 && this.el.getClientRects().length;
            if (close && !this.nativeSmooth)
                continue;
            const motion = { command };
            this.motions[axis] = motion;
            if (controlled && !close)
                motion.timer = setTimeout(() => this.run(axis, motion), 10);
            else
                this.run(axis, motion);
        }
    }
    run(axis, motion) {
        const key = property[axis];
        const { value, animated = this.options().animated, duration = 500 } = motion.command;
        const from = this.el[key];
        const start = Date.now();
        const animate = animated && from !== value && Number.isFinite(from) && Number.isFinite(duration) && duration > 0;
        motion.paused = false;
        const step = () => {
            var _a, _b, _c, _d;
            if (this.motions[axis] !== motion || !this.el.isConnected)
                return;
            if (((_b = (_a = this.el).getClientRects) === null || _b === void 0 ? void 0 : _b.call(_a).length) === 0) {
                // A coordinate keeps its destination. An anchor has to be measured again.
                if (motion.anchor) {
                    if ((_c = this.pending) === null || _c === void 0 ? void 0 : _c.recheck)
                        this.clearPending();
                    const pending = (_d = this.pending) !== null && _d !== void 0 ? _d : this.queueAnchor({ find: motion.anchor, axes: { top: false, left: false } });
                    pending.axes[axis] = true;
                    delete this.motions[axis];
                }
                else {
                    motion.paused = true;
                }
                this.syncRetry();
                return;
            }
            const elapsed = Date.now() - start;
            if (animate && elapsed < duration) {
                this.el[key] = from + (value - from) * elapsed / duration;
                motion.frame = requestAnimationFrame(step);
                return;
            }
            this.el[key] = value;
            // A compositor frame can still arrive after the first write.
            if (this.nativeSmooth && motion.frame === undefined) {
                motion.frame = requestAnimationFrame(step);
                return;
            }
            this.nativeSmooth = undefined;
            delete this.motions[axis];
        };
        step();
    }
    anchorAxes(requested, coordinates) {
        if (!this.userAxes.size)
            return requested;
        for (const axis of axes) {
            if (coordinates[axis])
                this.userAxes.delete(axis);
        }
        return {
            top: requested.top && !this.userAxes.has('top'),
            left: requested.left && !this.userAxes.has('left'),
        };
    }
    takeMountRecheck(find, target) {
        const pending = this.pending;
        this.clearPending();
        // Stencil captures a fresh lookup when another axis is enabled.
        if (typeof (pending === null || pending === void 0 ? void 0 : pending.recheck) === 'function' && (pending.find === find || pending.find() === target))
            return pending;
    }
    align(find, update = {}) {
        var _a;
        const { scrollX, scrollY, animated, alignment, offset } = this.options();
        const { coordinates = {}, fallback, initial } = update;
        const requested = this.anchorAxes((_a = update.axes) !== null && _a !== void 0 ? _a : { left: scrollX, top: scrollY }, coordinates);
        const target = find();
        const mount = this.takeMountRecheck(find, target);
        // Only local targets can be aligned on one axis without interrupting the other.
        const partial = (scrollX && !requested.left) || (scrollY && !requested.top);
        if (!target || (partial && !this.el.contains(target))) {
            this.syncRetry();
            return false;
        }
        const hidden = hiddenAnchor(this.el, target);
        const wasSmooth = this.nativeSmooth;
        const native = offset == null && !partial;
        if (hidden && wasSmooth) {
            stopNativeScrollAnchor(this.el);
            this.nativeSmooth = undefined;
        }
        if (native && (!hidden || initial)) {
            // A hidden native target cannot replace a pending coordinate.
            if (!hidden)
                for (const axis of axes)
                    this.stop(axis);
            this.nativeSmooth = animated && !hidden ? 'scrollIntoView' : undefined;
            target.scrollIntoView({
                behavior: animated ? 'smooth' : 'auto',
                block: scrollY ? (alignment || 'center') : 'nearest',
                inline: scrollX ? (alignment || 'start') : 'nearest',
            });
            this.write(coordinates);
        }
        if (hidden || (native && initial)) {
            this.write(Object.assign(Object.assign({}, fallback), coordinates));
            this.queueAnchor({
                find,
                recheck: hidden ? mount === null || mount === void 0 ? void 0 : mount.recheck : 'native',
                wasHidden: hidden,
                axes: {
                    top: (requested.top || !!(mount === null || mount === void 0 ? void 0 : mount.axes.top)) && !coordinates.top,
                    left: (requested.left || !!(mount === null || mount === void 0 ? void 0 : mount.axes.left)) && !coordinates.left,
                },
            });
        }
        else if (!native) {
            const deferred = this.alignOffset(target, find, requested, coordinates);
            if (deferred) {
                if (wasSmooth)
                    stopNativeScrollAnchor(this.el);
                // Keep earlier coordinates as fallbacks until their axes can be measured.
                if (fallback)
                    this.write({ top: deferred.top ? fallback.top : undefined, left: deferred.left ? fallback.left : undefined });
                this.queueAnchor({ find, axes: deferred });
            }
            else if (mount || (initial && (requested.top || requested.left))) {
                const pending = this.queueAnchor(mount !== null && mount !== void 0 ? mount : { find, axes: requested, recheck: captureLayout(this.el, target, animated) });
                for (const axis of axes) {
                    if (coordinates[axis])
                        pending.axes[axis] = false;
                }
            }
        }
        this.syncRetry();
        return true;
    }
    alignOffset(target, find, requested, coordinates) {
        var _a, _b, _c, _d;
        const { animated, offset, alignment, scrollX, scrollY } = this.options();
        const smooth = animated || ((_a = coordinates.top) === null || _a === void 0 ? void 0 : _a.animated) || ((_b = coordinates.left) === null || _b === void 0 ? void 0 : _b.animated);
        let custom = false;
        const deferred = scrollIntoViewWithOffset(this.el, target, {
            top: requested.top ? (_c = coordinates.top) === null || _c === void 0 ? void 0 : _c.value : this.el.scrollTop,
            left: requested.left ? (_d = coordinates.left) === null || _d === void 0 ? void 0 : _d.value : this.el.scrollLeft,
            offset: offset != null && Number.isFinite(offset) ? offset : 0,
            scrollX: requested.left || (scrollX && !!smooth),
            scrollY: requested.top || (scrollY && !!smooth),
            alignment,
            behavior: smooth ? 'smooth' : 'auto',
            animateAxes: (left, top) => {
                var _a;
                custom = true;
                this.nativeSmooth = undefined;
                const values = { left, top };
                for (const axis of axes) {
                    const value = values[axis];
                    if (!requested[axis] || value === undefined)
                        continue;
                    this.stop(axis);
                    const motion = { command: (_a = coordinates[axis]) !== null && _a !== void 0 ? _a : { value }, anchor: coordinates[axis] ? undefined : find };
                    this.motions[axis] = motion;
                    this.run(axis, motion);
                }
            },
        });
        if (!custom) {
            for (const axis of axes) {
                if (requested[axis] && !(deferred === null || deferred === void 0 ? void 0 : deferred[axis]))
                    this.stop(axis);
            }
            this.nativeSmooth = smooth && !deferred ? 'scrollTo' : undefined;
        }
        return deferred;
    }
}

export { ScrollController };
//# sourceMappingURL=scroll-controller.js.map
