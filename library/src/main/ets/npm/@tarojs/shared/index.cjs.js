'use strict';

const DEFAULT_EMPTY_ARRAY = '[]';
const NO_DEFAULT_VALUE = '';
const DEFAULT_TRUE = '!0';
const DEFAULT_FALSE = '!1';
const touchEvents = {
    bindTouchStart: NO_DEFAULT_VALUE,
    bindTouchMove: NO_DEFAULT_VALUE,
    bindTouchEnd: NO_DEFAULT_VALUE,
    bindTouchCancel: NO_DEFAULT_VALUE,
    bindLongTap: NO_DEFAULT_VALUE
};
const animation = {
    animation: NO_DEFAULT_VALUE,
    bindAnimationStart: NO_DEFAULT_VALUE,
    bindAnimationIteration: NO_DEFAULT_VALUE,
    bindAnimationEnd: NO_DEFAULT_VALUE,
    bindTransitionEnd: NO_DEFAULT_VALUE
};
function singleQuote(s) {
    return `'${s}'`;
}
const View = Object.assign(Object.assign({ 'hover-class': singleQuote('none'), 'hover-stop-propagation': DEFAULT_FALSE, 'hover-start-time': '50', 'hover-stay-time': '400' }, touchEvents), animation);
const Icon = {
    type: NO_DEFAULT_VALUE,
    size: '23',
    color: NO_DEFAULT_VALUE
};
const MapComp = Object.assign({ longitude: NO_DEFAULT_VALUE, latitude: NO_DEFAULT_VALUE, scale: '16', markers: DEFAULT_EMPTY_ARRAY, covers: NO_DEFAULT_VALUE, polyline: DEFAULT_EMPTY_ARRAY, circles: DEFAULT_EMPTY_ARRAY, controls: DEFAULT_EMPTY_ARRAY, 'include-points': DEFAULT_EMPTY_ARRAY, 'show-location': NO_DEFAULT_VALUE, 'layer-style': '1', bindMarkerTap: NO_DEFAULT_VALUE, bindControlTap: NO_DEFAULT_VALUE, bindCalloutTap: NO_DEFAULT_VALUE, bindUpdated: NO_DEFAULT_VALUE }, touchEvents);
const Progress = {
    percent: NO_DEFAULT_VALUE,
    'stroke-width': '6',
    color: singleQuote('#09BB07'),
    activeColor: singleQuote('#09BB07'),
    backgroundColor: singleQuote('#EBEBEB'),
    active: DEFAULT_FALSE,
    'active-mode': singleQuote('backwards'),
    'show-info': DEFAULT_FALSE
};
const RichText = {
    nodes: DEFAULT_EMPTY_ARRAY
};
const Text = Object.assign({ selectable: DEFAULT_FALSE, space: NO_DEFAULT_VALUE, decode: DEFAULT_FALSE }, touchEvents);
const Button = Object.assign({ size: singleQuote('default'), type: NO_DEFAULT_VALUE, plain: DEFAULT_FALSE, disabled: NO_DEFAULT_VALUE, loading: DEFAULT_FALSE, 'form-type': NO_DEFAULT_VALUE, 'open-type': NO_DEFAULT_VALUE, 'hover-class': singleQuote('button-hover'), 'hover-stop-propagation': DEFAULT_FALSE, 'hover-start-time': '20', 'hover-stay-time': '70', name: NO_DEFAULT_VALUE, bindAgreePrivacyAuthorization: NO_DEFAULT_VALUE }, touchEvents);
const Checkbox = {
    value: NO_DEFAULT_VALUE,
    disabled: NO_DEFAULT_VALUE,
    checked: DEFAULT_FALSE,
    color: singleQuote('#09BB07'),
    name: NO_DEFAULT_VALUE
};
const CheckboxGroup = {
    bindChange: NO_DEFAULT_VALUE,
    name: NO_DEFAULT_VALUE
};
const Form = {
    'report-submit': DEFAULT_FALSE,
    bindSubmit: NO_DEFAULT_VALUE,
    bindReset: NO_DEFAULT_VALUE,
    name: NO_DEFAULT_VALUE
};
const Input = {
    value: NO_DEFAULT_VALUE,
    type: singleQuote(NO_DEFAULT_VALUE),
    password: DEFAULT_FALSE,
    placeholder: NO_DEFAULT_VALUE,
    'placeholder-style': NO_DEFAULT_VALUE,
    'placeholder-class': singleQuote('input-placeholder'),
    disabled: NO_DEFAULT_VALUE,
    maxlength: '140',
    'cursor-spacing': '0',
    focus: DEFAULT_FALSE,
    'confirm-type': singleQuote('done'),
    'confirm-hold': DEFAULT_FALSE,
    cursor: '-1',
    'selection-start': '-1',
    'selection-end': '-1',
    bindInput: NO_DEFAULT_VALUE,
    bindFocus: NO_DEFAULT_VALUE,
    bindBlur: NO_DEFAULT_VALUE,
    bindConfirm: NO_DEFAULT_VALUE,
    name: NO_DEFAULT_VALUE
};
const Label = Object.assign({ for: NO_DEFAULT_VALUE, name: NO_DEFAULT_VALUE }, touchEvents);
const Picker = {
    mode: singleQuote('selector'),
    disabled: NO_DEFAULT_VALUE,
    range: NO_DEFAULT_VALUE,
    'range-key': NO_DEFAULT_VALUE,
    value: NO_DEFAULT_VALUE,
    start: NO_DEFAULT_VALUE,
    end: NO_DEFAULT_VALUE,
    fields: singleQuote('day'),
    'custom-item': NO_DEFAULT_VALUE,
    name: NO_DEFAULT_VALUE,
    bindCancel: NO_DEFAULT_VALUE,
    bindChange: NO_DEFAULT_VALUE,
    bindColumnChange: NO_DEFAULT_VALUE
};
const PickerView = {
    value: NO_DEFAULT_VALUE,
    'indicator-style': NO_DEFAULT_VALUE,
    'indicator-class': NO_DEFAULT_VALUE,
    'mask-style': NO_DEFAULT_VALUE,
    'mask-class': NO_DEFAULT_VALUE,
    bindChange: NO_DEFAULT_VALUE,
    name: NO_DEFAULT_VALUE
};
const PickerViewColumn = {
    name: NO_DEFAULT_VALUE
};
const Radio = {
    value: NO_DEFAULT_VALUE,
    checked: DEFAULT_FALSE,
    disabled: NO_DEFAULT_VALUE,
    color: singleQuote('#09BB07'),
    name: NO_DEFAULT_VALUE
};
const RadioGroup = {
    bindChange: NO_DEFAULT_VALUE,
    name: NO_DEFAULT_VALUE
};
const Slider = {
    min: '0',
    max: '100',
    step: '1',
    disabled: NO_DEFAULT_VALUE,
    value: '0',
    activeColor: singleQuote('#1aad19'),
    backgroundColor: singleQuote('#e9e9e9'),
    'block-size': '28',
    'block-color': singleQuote('#ffffff'),
    'show-value': DEFAULT_FALSE,
    bindChange: NO_DEFAULT_VALUE,
    bindChanging: NO_DEFAULT_VALUE,
    name: NO_DEFAULT_VALUE
};
const Switch = {
    checked: DEFAULT_FALSE,
    disabled: NO_DEFAULT_VALUE,
    type: singleQuote('switch'),
    color: singleQuote('#04BE02'),
    bindChange: NO_DEFAULT_VALUE,
    name: NO_DEFAULT_VALUE
};
const Textarea = {
    value: NO_DEFAULT_VALUE,
    placeholder: NO_DEFAULT_VALUE,
    'placeholder-style': NO_DEFAULT_VALUE,
    'placeholder-class': singleQuote('textarea-placeholder'),
    disabled: NO_DEFAULT_VALUE,
    maxlength: '140',
    'auto-focus': DEFAULT_FALSE,
    focus: DEFAULT_FALSE,
    'auto-height': DEFAULT_FALSE,
    fixed: DEFAULT_FALSE,
    'cursor-spacing': '0',
    cursor: '-1',
    'selection-start': '-1',
    'selection-end': '-1',
    bindFocus: NO_DEFAULT_VALUE,
    bindBlur: NO_DEFAULT_VALUE,
    bindLineChange: NO_DEFAULT_VALUE,
    bindInput: NO_DEFAULT_VALUE,
    bindConfirm: NO_DEFAULT_VALUE,
    name: NO_DEFAULT_VALUE
};
const CoverImage = {
    src: NO_DEFAULT_VALUE,
    bindLoad: 'eh',
    bindError: 'eh'
};
const CoverView = Object.assign({ 'scroll-top': DEFAULT_FALSE }, touchEvents);
const MovableArea = {
    'scale-area': DEFAULT_FALSE
};
const MovableView = Object.assign(Object.assign({ direction: 'none', inertia: DEFAULT_FALSE, 'out-of-bounds': DEFAULT_FALSE, x: NO_DEFAULT_VALUE, y: NO_DEFAULT_VALUE, damping: '20', friction: '2', disabled: NO_DEFAULT_VALUE, scale: DEFAULT_FALSE, 'scale-min': '0.5', 'scale-max': '10', 'scale-value': '1', bindChange: NO_DEFAULT_VALUE, bindScale: NO_DEFAULT_VALUE, bindHTouchMove: NO_DEFAULT_VALUE, bindVTouchMove: NO_DEFAULT_VALUE, width: singleQuote('10px'), height: singleQuote('10px') }, touchEvents), animation);
const ScrollView = Object.assign(Object.assign({ 'scroll-x': DEFAULT_FALSE, 'scroll-y': DEFAULT_FALSE, 'upper-threshold': '50', 'lower-threshold': '50', 'scroll-top': NO_DEFAULT_VALUE, 'scroll-left': NO_DEFAULT_VALUE, 'scroll-into-view': NO_DEFAULT_VALUE, 'scroll-with-animation': DEFAULT_FALSE, 'enable-back-to-top': DEFAULT_FALSE, bindScrollToUpper: NO_DEFAULT_VALUE, bindScrollToLower: NO_DEFAULT_VALUE, bindScroll: NO_DEFAULT_VALUE }, touchEvents), animation);
const Swiper = Object.assign({ 'indicator-dots': DEFAULT_FALSE, 'indicator-color': singleQuote('rgba(0, 0, 0, .3)'), 'indicator-active-color': singleQuote('#000000'), autoplay: DEFAULT_FALSE, current: '0', interval: '5000', duration: '500', circular: DEFAULT_FALSE, vertical: DEFAULT_FALSE, 'previous-margin': singleQuote('0px'), 'next-margin': singleQuote('0px'), 'display-multiple-items': '1', bindChange: NO_DEFAULT_VALUE, bindTransition: NO_DEFAULT_VALUE, bindAnimationFinish: NO_DEFAULT_VALUE }, touchEvents);
const SwiperItem = {
    'item-id': NO_DEFAULT_VALUE
};
const Navigator = {
    url: NO_DEFAULT_VALUE,
    'open-type': singleQuote('navigate'),
    delta: '1',
    'hover-class': singleQuote('navigator-hover'),
    'hover-stop-propagation': DEFAULT_FALSE,
    'hover-start-time': '50',
    'hover-stay-time': '600',
    bindSuccess: NO_DEFAULT_VALUE,
    bindFail: NO_DEFAULT_VALUE,
    bindComplete: NO_DEFAULT_VALUE
};
const Audio = {
    id: NO_DEFAULT_VALUE,
    src: NO_DEFAULT_VALUE,
    loop: DEFAULT_FALSE,
    controls: DEFAULT_FALSE,
    poster: NO_DEFAULT_VALUE,
    name: NO_DEFAULT_VALUE,
    author: NO_DEFAULT_VALUE,
    bindError: NO_DEFAULT_VALUE,
    bindPlay: NO_DEFAULT_VALUE,
    bindPause: NO_DEFAULT_VALUE,
    bindTimeUpdate: NO_DEFAULT_VALUE,
    bindEnded: NO_DEFAULT_VALUE
};
const Camera = {
    'device-position': singleQuote('back'),
    flash: singleQuote('auto'),
    bindStop: NO_DEFAULT_VALUE,
    bindError: NO_DEFAULT_VALUE
};
const Image = Object.assign({ src: NO_DEFAULT_VALUE, mode: singleQuote('scaleToFill'), 'lazy-load': DEFAULT_FALSE, bindError: NO_DEFAULT_VALUE, bindLoad: NO_DEFAULT_VALUE }, touchEvents);
const LivePlayer = Object.assign({ src: NO_DEFAULT_VALUE, autoplay: DEFAULT_FALSE, muted: DEFAULT_FALSE, orientation: singleQuote('vertical'), 'object-fit': singleQuote('contain'), 'background-mute': DEFAULT_FALSE, 'min-cache': '1', 'max-cache': '3', bindStateChange: NO_DEFAULT_VALUE, bindFullScreenChange: NO_DEFAULT_VALUE, bindNetStatus: NO_DEFAULT_VALUE }, animation);
const Video = Object.assign({ src: NO_DEFAULT_VALUE, duration: NO_DEFAULT_VALUE, controls: DEFAULT_TRUE, 'danmu-list': NO_DEFAULT_VALUE, 'danmu-btn': NO_DEFAULT_VALUE, 'enable-danmu': NO_DEFAULT_VALUE, autoplay: DEFAULT_FALSE, loop: DEFAULT_FALSE, muted: DEFAULT_FALSE, 'initial-time': '0', 'page-gesture': DEFAULT_FALSE, direction: NO_DEFAULT_VALUE, 'show-progress': DEFAULT_TRUE, 'show-fullscreen-btn': DEFAULT_TRUE, 'show-play-btn': DEFAULT_TRUE, 'show-center-play-btn': DEFAULT_TRUE, 'enable-progress-gesture': DEFAULT_TRUE, 'object-fit': singleQuote('contain'), poster: NO_DEFAULT_VALUE, 'show-mute-btn': DEFAULT_FALSE, bindPlay: NO_DEFAULT_VALUE, bindPause: NO_DEFAULT_VALUE, bindEnded: NO_DEFAULT_VALUE, bindTimeUpdate: NO_DEFAULT_VALUE, bindFullScreenChange: NO_DEFAULT_VALUE, bindWaiting: NO_DEFAULT_VALUE, bindError: NO_DEFAULT_VALUE }, animation);
const Canvas = Object.assign({ 'canvas-id': NO_DEFAULT_VALUE, 'disable-scroll': DEFAULT_FALSE, bindError: NO_DEFAULT_VALUE }, touchEvents);
const Ad = {
    'unit-id': NO_DEFAULT_VALUE,
    'ad-intervals': NO_DEFAULT_VALUE,
    bindLoad: NO_DEFAULT_VALUE,
    bindError: NO_DEFAULT_VALUE,
    bindClose: NO_DEFAULT_VALUE
};
const WebView = {
    src: NO_DEFAULT_VALUE,
    bindMessage: NO_DEFAULT_VALUE,
    bindLoad: NO_DEFAULT_VALUE,
    bindError: NO_DEFAULT_VALUE
};
const Block = {};
// For Vue，因为 slot 标签被 vue 占用了
const SlotView = {
    name: NO_DEFAULT_VALUE
};
// For React
// Slot 和 SlotView 最终都会编译成 <view slot={{ i.name }} />
// 因为 <slot name="{{ i.name }}" /> 适用性没有前者高（无法添加类和样式）
// 不给 View 直接加 slot 属性的原因是性能损耗
const Slot = {
    name: NO_DEFAULT_VALUE
};
const NativeSlot = {
    name: NO_DEFAULT_VALUE
};
const Script = {};
const internalComponents = {
    View,
    Icon,
    Progress,
    RichText,
    Text,
    Button,
    Checkbox,
    CheckboxGroup,
    Form,
    Input,
    Label,
    Picker,
    PickerView,
    PickerViewColumn,
    Radio,
    RadioGroup,
    Slider,
    Switch,
    CoverImage,
    Textarea,
    CoverView,
    MovableArea,
    MovableView,
    ScrollView,
    Swiper,
    SwiperItem,
    Navigator,
    Audio,
    Camera,
    Image,
    LivePlayer,
    Video,
    Canvas,
    Ad,
    WebView,
    Block,
    Map: MapComp,
    Slot,
    SlotView,
    NativeSlot,
    Script,
};
const controlledComponent = new Set([
    'input',
    'checkbox',
    'picker',
    'picker-view',
    'radio',
    'slider',
    'switch',
    'textarea'
]);
const focusComponents = new Set([
    'input',
    'textarea'
]);
const voidElements = new Set([
    'progress',
    'icon',
    'rich-text',
    'input',
    'textarea',
    'slider',
    'switch',
    'audio',
    'ad',
    'official-account',
    'open-data',
    'navigation-bar'
]);
const nestElements = new Map([
    ['view', -1],
    ['catch-view', -1],
    ['cover-view', -1],
    ['static-view', -1],
    ['pure-view', -1],
    ['click-view', -1],
    ['block', -1],
    ['text', -1],
    ['static-text', 6],
    ['slot', 8],
    ['slot-view', 8],
    ['label', 6],
    ['form', 4],
    ['scroll-view', 4],
    ['swiper', 4],
    ['swiper-item', 4],
]);

exports.PLATFORM_TYPE = void 0;
(function (PLATFORM_TYPE) {
    PLATFORM_TYPE["MINI"] = "mini";
    PLATFORM_TYPE["ASCF"] = "ascf";
    PLATFORM_TYPE["WEB"] = "web";
    PLATFORM_TYPE["RN"] = "rn";
    PLATFORM_TYPE["HARMONY"] = "harmony";
    PLATFORM_TYPE["QUICK"] = "quickapp";
})(exports.PLATFORM_TYPE || (exports.PLATFORM_TYPE = {}));
const COMPILE_MODE_IDENTIFIER_PREFIX = 'f';
const COMPILE_MODE_SUB_RENDER_FN = 'subRenderFn';
const PLATFORM_CONFIG_MAP = {
    h5: {
        type: exports.PLATFORM_TYPE.WEB
    },
    harmony: {
        type: exports.PLATFORM_TYPE.HARMONY
    },
    ascf: {
        type: exports.PLATFORM_TYPE.ASCF
    },
    mini: {
        type: exports.PLATFORM_TYPE.MINI
    },
    rn: {
        type: exports.PLATFORM_TYPE.RN
    },
    quickapp: {
        type: exports.PLATFORM_TYPE.QUICK
    },
};
const TT_SPECIFIC_COMPONENTS = new Set([
    'page-container',
    'slot',
    'custom-wrapper',
    'clue-order-form',
    'aweme-group',
    'pay-button',
    'address-area',
    'consume-card',
    'aweme-data',
    'rate-button',
    'store-area',
    'inline-payment-panel',
    'aweme-user-card',
    'aweme-live-book',
    'draw-ad',
    'lynx-view',
    'flow-ad',
    'ai-agent-chat',
    'component'
]);
const DEFAULT_COMPONENTS = new Set([
    'view',
    'scroll-view',
    'swiper',
    'cover-view',
    'cover-image',
    'icon',
    'text',
    'rich-text',
    'progress',
    'button',
    'checkbox',
    'form',
    'input',
    'label',
    'picker',
    'picker-view',
    'picker-view-column',
    'radio',
    'radio-group',
    'checkbox-group',
    'slider',
    'switch',
    'textarea',
    'navigator',
    'audio',
    'image',
    'video',
    'camera',
    'live-player',
    'live-pusher',
    'map',
    'canvas',
    'open-data',
    'web-view',
    'swiper-item',
    'movable-area',
    'movable-view',
    'functional-page-navigator',
    'ad',
    'block',
    'import',
    'official-account',
    'editor'
]);
const UNITLESS_PROPERTIES_SET = new Set([
    'animation-iteration-count',
    'border-image-outset',
    'border-image-slice',
    'border-image-width',
    'box-flex',
    'box-flex-group',
    'box-ordinal-group',
    'column-count',
    'columns',
    'flex',
    'flex-grow',
    'flex-positive',
    'flex-shrink',
    'flex-negative',
    'flex-order',
    'grid-area',
    'grid-row',
    'grid-row-end',
    'grid-row-span',
    'grid-row-start',
    'grid-column',
    'grid-column-end',
    'grid-column-span',
    'grid-column-start',
    'font-weight',
    'line-clamp',
    'line-height',
    'opacity',
    'order',
    'orphans',
    'tab-size',
    'widows',
    'z-index',
    'zoom',
    // SVG-related properties
    'fill-opacity',
    'flood-opacity',
    'stop-opacity',
    'stroke-dasharray',
    'stroke-dashoffset',
    'stroke-miterlimit',
    'stroke-opacity',
    'stroke-width',
]);

// 记录 once 包装函数对应的原回调，仅模块内部可见，避免误匹配带有同名属性的普通监听器
const onceCallbacks = new WeakMap();
class Events {
    constructor(opts) {
        var _a;
        this.callbacks = (_a = opts === null || opts === void 0 ? void 0 : opts.callbacks) !== null && _a !== void 0 ? _a : {};
    }
    on(eventName, callback, context) {
        let event, tail, _eventName;
        if (!callback) {
            return this;
        }
        if (typeof eventName === 'symbol') {
            _eventName = [eventName];
        }
        else {
            _eventName = eventName.split(Events.eventSplitter);
        }
        this.callbacks || (this.callbacks = {});
        const calls = this.callbacks;
        while ((event = _eventName.shift())) {
            const list = calls[event];
            const node = list ? list.tail : {};
            node.next = tail = {};
            node.context = context;
            node.callback = callback;
            calls[event] = {
                tail,
                next: list ? list.next : node
            };
        }
        return this;
    }
    once(events, callback, context) {
        let fired = false;
        const wrapper = (...args) => {
            // Note: 监听器内再次 trigger 同一事件时，wrapper 会在 off 之前被重入，
            // 因此用 fired 标记保证回调只执行一次；回调报错时也需要解绑。
            if (fired) {
                return;
            }
            fired = true;
            try {
                callback.apply(this, args);
            }
            finally {
                this.off(events, wrapper, context);
            }
        };
        // 记录原回调，使 off(events, callback) 也能解绑通过 once 注册的监听器
        onceCallbacks.set(wrapper, callback);
        this.on(events, wrapper, context);
        return this;
    }
    off(events, callback, context) {
        let event, calls, _events;
        if (!(calls = this.callbacks)) {
            return this;
        }
        if (!(events || callback || context)) {
            delete this.callbacks;
            return this;
        }
        if (typeof events === 'symbol') {
            _events = [events];
        }
        else {
            _events = events ? events.split(Events.eventSplitter) : Object.keys(calls);
        }
        while ((event = _events.shift())) {
            let node = calls[event];
            delete calls[event];
            if (!node || !(callback || context)) {
                continue;
            }
            const tail = node.tail;
            while ((node = node.next) !== tail) {
                const cb = node.callback;
                const ctx = node.context;
                if ((callback && cb !== callback && onceCallbacks.get(cb) !== callback) || (context && ctx !== context)) {
                    this.on(event, cb, ctx);
                }
            }
        }
        return this;
    }
    trigger(events, ...args) {
        let event, node, calls, _events;
        if (!(calls = this.callbacks)) {
            return this;
        }
        if (typeof events === 'symbol') {
            _events = [events];
        }
        else {
            _events = events.split(Events.eventSplitter);
        }
        while ((event = _events.shift())) {
            if ((node = calls[event])) {
                const tail = node.tail;
                while ((node = node.next) !== tail) {
                    node.callback.apply(node.context || this, args);
                }
            }
        }
        return this;
    }
}
Events.eventSplitter = ','; // Note: Harmony ACE API 8 开发板不支持使用正则 split 字符串 /\s+/

class PageEvts extends Events {
    constructor() {
        super(...arguments);
        this.exeList = [];
    }
    on(eventName, callback) {
        super.on(eventName, callback, this);
        this.exeList = this.exeList.reduce((prev, item) => {
            if (item.eventName === eventName) {
                super.trigger(item.eventName, item.data);
            }
            else {
                prev.push(item);
            }
            return prev;
        }, []);
        return this;
    }
    emit(events, data) {
        // eslint-disable-next-line
        routeChannel.trigger(events, data);
    }
}
const pageChannel = new PageEvts();
class RouteEvts extends Events {
    emit(events, data) {
        pageChannel.off(events);
        pageChannel.exeList.push({
            eventName: events,
            data
        });
    }
    addEvents(events) {
        if (!events || typeof events !== 'object')
            return;
        Object.keys(events).forEach(key => {
            this.off(key);
            this.on(key, events[key], this);
        });
    }
}
const routeChannel = new RouteEvts();
const EventChannel = { pageChannel, routeChannel };

function isString(o) {
    return typeof o === 'string';
}
function isUndefined(o) {
    return typeof o === 'undefined';
}
function isNull(o) {
    return o === null;
}
function isObject(o) {
    return o !== null && typeof o === 'object';
}
function isBoolean(o) {
    return o === true || o === false;
}
function isFunction(o) {
    return typeof o === 'function';
}
function isNumber(o) {
    if (Number.isFinite)
        return Number.isFinite(o);
    return typeof o === 'number';
}
function isBooleanStringLiteral(o) {
    return o === 'true' || o === 'false' || o === '!0' || o === '!1';
}
function isObjectStringLiteral(o) {
    return o === '{}';
}
const isArray = Array.isArray;
const isWebPlatform = () => "harmony_cpp" === 'h5' || "harmony" === 'web';

exports.HOOK_TYPE = void 0;
(function (HOOK_TYPE) {
    HOOK_TYPE[HOOK_TYPE["SINGLE"] = 0] = "SINGLE";
    HOOK_TYPE[HOOK_TYPE["MULTI"] = 1] = "MULTI";
    HOOK_TYPE[HOOK_TYPE["WATERFALL"] = 2] = "WATERFALL";
})(exports.HOOK_TYPE || (exports.HOOK_TYPE = {}));
const defaultMiniLifecycle = {
    app: [
        'onLaunch',
        'onShow',
        'onHide'
    ],
    page: [
        'onLoad',
        'onUnload',
        'onReady',
        'onShow',
        'onHide',
        [
            'onPullDownRefresh',
            'onReachBottom',
            'onPageScroll',
            'onResize',
            'defer:onTabItemTap', // defer: 需要等页面组件挂载后再调用
            'onTitleClick',
            'onOptionMenuClick',
            'events:onKeyboardHeight', // events: 支付宝平台需要挂载到 config.events 上
            'onPopMenuClick',
            'onPullIntercept',
            'onAddToFavorites'
        ],
        [
            'onShareAppMessage',
            'onShareTimeline'
        ]
    ],
    component: [
        'attached',
        'detached'
    ]
};
function TaroHook(type, initial) {
    return {
        type,
        initial: initial || null
    };
}
class TaroHooks extends Events {
    constructor(hooks, opts) {
        super(opts);
        this.hooks = hooks;
        for (const hookName in hooks) {
            const { initial } = hooks[hookName];
            if (isFunction(initial)) {
                this.on(hookName, initial);
            }
        }
    }
    tapOneOrMany(hookName, callback) {
        const list = isFunction(callback) ? [callback] : callback;
        list.forEach(cb => this.on(hookName, cb));
    }
    tap(hookName, callback) {
        const hooks = this.hooks;
        const { type, initial } = hooks[hookName];
        if (type === exports.HOOK_TYPE.SINGLE) {
            this.off(hookName);
            this.on(hookName, isFunction(callback) ? callback : callback[callback.length - 1]);
        }
        else {
            initial && this.off(hookName, initial);
            this.tapOneOrMany(hookName, callback);
        }
    }
    call(hookName, ...rest) {
        var _a;
        const hook = this.hooks[hookName];
        if (!hook)
            return;
        const { type } = hook;
        const calls = this.callbacks;
        if (!calls)
            return;
        const list = calls[hookName];
        if (list) {
            const tail = list.tail;
            let node = list.next;
            let args = rest;
            let res;
            while (node !== tail) {
                res = (_a = node.callback) === null || _a === void 0 ? void 0 : _a.apply(node.context || this, args);
                if (type === exports.HOOK_TYPE.WATERFALL) {
                    const params = [res];
                    args = params;
                }
                node = node.next;
            }
            return res;
        }
    }
    isExist(hookName) {
        var _a;
        return Boolean((_a = this.callbacks) === null || _a === void 0 ? void 0 : _a[hookName]);
    }
}
const hooks = new TaroHooks({
    getNativeScope: TaroHook(exports.HOOK_TYPE.SINGLE, scope => scope),
    getMiniLifecycle: TaroHook(exports.HOOK_TYPE.SINGLE, defaultConfig => defaultConfig),
    getMiniLifecycleImpl: TaroHook(exports.HOOK_TYPE.SINGLE, function () {
        return this.call('getMiniLifecycle', defaultMiniLifecycle);
    }),
    getLifecycle: TaroHook(exports.HOOK_TYPE.SINGLE, (instance, lifecycle) => instance[lifecycle]),
    modifyRecursiveComponentConfig: TaroHook(exports.HOOK_TYPE.SINGLE, (defaultConfig) => defaultConfig),
    getPathIndex: TaroHook(exports.HOOK_TYPE.SINGLE, indexOfNode => `[${indexOfNode}]`),
    getEventCenter: TaroHook(exports.HOOK_TYPE.SINGLE, Events => new Events()),
    isBubbleEvents: TaroHook(exports.HOOK_TYPE.SINGLE, eventName => {
        /**
         * 支持冒泡的事件, 除 支付宝小程序外，其余的可冒泡事件都和微信保持一致
         * 详见 见 https://developers.weixin.qq.com/miniprogram/dev/framework/view/wxml/event.html
         */
        const BUBBLE_EVENTS = new Set([
            'touchstart',
            'touchmove',
            'touchcancel',
            'touchend',
            'touchforcechange',
            'tap',
            'longpress',
            'longtap',
            'transitionend',
            'animationstart',
            'animationiteration',
            'animationend'
        ]);
        return BUBBLE_EVENTS.has(eventName);
    }),
    getSpecialNodes: TaroHook(exports.HOOK_TYPE.SINGLE, () => ['view', 'text', 'image']),
    onRemoveAttribute: TaroHook(exports.HOOK_TYPE.SINGLE),
    batchedEventUpdates: TaroHook(exports.HOOK_TYPE.SINGLE),
    mergePageInstance: TaroHook(exports.HOOK_TYPE.SINGLE),
    modifyPageObject: TaroHook(exports.HOOK_TYPE.SINGLE),
    createPullDownComponent: TaroHook(exports.HOOK_TYPE.SINGLE),
    getDOMNode: TaroHook(exports.HOOK_TYPE.SINGLE),
    getComponentDOMRoots: TaroHook(exports.HOOK_TYPE.SINGLE),
    modifyHydrateData: TaroHook(exports.HOOK_TYPE.SINGLE),
    transferHydrateData: TaroHook(exports.HOOK_TYPE.SINGLE),
    modifySetAttrPayload: TaroHook(exports.HOOK_TYPE.SINGLE),
    modifyRmAttrPayload: TaroHook(exports.HOOK_TYPE.SINGLE),
    onAddEvent: TaroHook(exports.HOOK_TYPE.SINGLE),
    proxyToRaw: TaroHook(exports.HOOK_TYPE.SINGLE, function (proxyObj) {
        return proxyObj;
    }),
    modifyMpEvent: TaroHook(exports.HOOK_TYPE.MULTI),
    modifyMpEventImpl: TaroHook(exports.HOOK_TYPE.SINGLE, function (e) {
        try {
            // 有些小程序的事件对象的某些属性只读
            this.call('modifyMpEvent', e);
        }
        catch (error) {
            console.warn('[Taro modifyMpEvent hook Error]: ' + (error === null || error === void 0 ? void 0 : error.message));
        }
    }),
    injectNewStyleProperties: TaroHook(exports.HOOK_TYPE.SINGLE),
    modifyTaroEvent: TaroHook(exports.HOOK_TYPE.MULTI),
    dispatchTaroEvent: TaroHook(exports.HOOK_TYPE.SINGLE, (e, node) => {
        node.dispatchEvent(e);
    }),
    dispatchTaroEventFinish: TaroHook(exports.HOOK_TYPE.MULTI),
    modifyTaroEventReturn: TaroHook(exports.HOOK_TYPE.SINGLE, () => undefined),
    modifyDispatchEvent: TaroHook(exports.HOOK_TYPE.MULTI),
    initNativeApi: TaroHook(exports.HOOK_TYPE.MULTI),
    patchElement: TaroHook(exports.HOOK_TYPE.MULTI),
    modifyAddEventListener: TaroHook(exports.HOOK_TYPE.SINGLE),
    modifyRemoveEventListener: TaroHook(exports.HOOK_TYPE.SINGLE),
    getMemoryLevel: TaroHook(exports.HOOK_TYPE.SINGLE),
});

const EMPTY_OBJ = {};
const EMPTY_ARR = [];
const noop = (..._) => { };
/**
 * box creates a boxed value.
 *
 * @typeparam T Value type.
 * @param v Value.
 * @returns Boxed value.
 */
const box = (v) => ({ v });
/**
 * box creates a boxed value.
 *
 * @typeparam T Value type.
 * @param b Boxed value.
 * @returns Value.
 */
const unbox = (b) => b.v;
function toDashed(s) {
    return s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}
function toCamelCase(s) {
    let camel = '';
    let nextCap = false;
    for (let i = 0; i < s.length; i++) {
        if (s[i] !== '-') {
            camel += nextCap ? s[i].toUpperCase() : s[i];
            nextCap = false;
        }
        else {
            nextCap = true;
        }
    }
    return camel;
}
const toKebabCase = function (string) {
    return string.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
};
function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
}
const hasOwnProperty = Object.prototype.hasOwnProperty;
const hasOwn = (val, key) => hasOwnProperty.call(val, key);
/**
 * ensure takes a condition and throw a error if the condition fails,
 * like failure::ensure: https://docs.rs/failure/0.1.1/failure/macro.ensure.html
 * @param condition condition.
 * @param msg error message.
 */
function ensure(condition, msg) {
    if (!condition) {
        if ("production" !== 'production') {
            const reportIssue = '\n如有疑问，请提交 issue 至：https://github.com/nervjs/taro/issues';
            throw new Error(msg + reportIssue);
        }
        else {
            throw new Error(msg);
        }
    }
}
function warn(condition, msg) {
    if ("production" !== 'production') {
        if (condition) {
            console.warn(`[taro warn] ${msg}`);
        }
    }
}
function queryToJson(str) {
    const dec = decodeURIComponent;
    const qp = str.split('&');
    const ret = {};
    let name;
    let val;
    for (let i = 0, l = qp.length, item; i < l; ++i) {
        item = qp[i];
        if (item.length) {
            const s = item.indexOf('=');
            if (s < 0) {
                name = dec(item);
                val = '';
            }
            else {
                name = dec(item.slice(0, s));
                val = dec(item.slice(s + 1));
            }
            if (typeof ret[name] === 'string') { // inline'd type check
                ret[name] = [ret[name]];
            }
            if (Array.isArray(ret[name])) {
                ret[name].push(val);
            }
            else {
                ret[name] = val;
            }
        }
    }
    return ret; // Object
}
let _uniqueId = 1;
const _loadTime = (new Date()).getTime().toString();
function getUniqueKey() {
    return _loadTime + (_uniqueId++);
}
const cacheData = {};
function cacheDataSet(key, val) {
    cacheData[key] = val;
}
function cacheDataGet(key, delelteAfterGet) {
    const temp = cacheData[key];
    delelteAfterGet && delete cacheData[key];
    return temp;
}
function cacheDataHas(key) {
    return key in cacheData;
}
function mergeInternalComponents(components) {
    Object.keys(components).forEach(name => {
        if (name in internalComponents) {
            Object.assign(internalComponents[name], components[name]);
        }
        else {
            internalComponents[name] = components[name];
        }
    });
    return internalComponents;
}
function getComponentsAlias(origin) {
    const mapping = {};
    const viewAttrs = origin.View;
    const extraList = {
        '#text': {},
        StaticView: viewAttrs,
        StaticImage: origin.Image,
        StaticText: origin.Text,
        PureView: viewAttrs,
        CatchView: viewAttrs,
        ClickView: viewAttrs,
    };
    origin = Object.assign(Object.assign({}, origin), extraList);
    Object.keys(origin)
        .sort((a, b) => {
        const reg = /^(Static|Pure|Catch|Click)*(View|Image|Text)$/;
        const isACommonly = reg.test(a);
        const isBCommonly = reg.test(b);
        if (isACommonly && isBCommonly) {
            return a > b ? 1 : -1;
        }
        else if (isACommonly) {
            return -1;
        }
        else if (isBCommonly) {
            return 1;
        }
        else {
            return a >= b ? 1 : -1;
        }
    })
        .forEach((key, num) => {
        const obj = {
            _num: String(num)
        };
        Object.keys(origin[key])
            .filter(attr => !(/^bind/.test(attr)) && !['focus', 'blur', '$duplicateFromComponent'].includes(attr))
            .sort()
            .forEach((attr, index) => {
            obj[toCamelCase(attr)] = 'p' + index;
        });
        mapping[toDashed(key)] = obj;
    });
    return mapping;
}
function getPlatformType(platform = 'weapp', configNameOrType = exports.PLATFORM_TYPE.MINI) {
    if (Object.keys(PLATFORM_CONFIG_MAP).includes(platform)) {
        configNameOrType = platform;
    }
    const param = PLATFORM_CONFIG_MAP[configNameOrType] || {};
    return param.type || configNameOrType;
}
function mergeReconciler(hostConfig, hooksForTest) {
    const obj = hooksForTest || hooks;
    const keys = Object.keys(hostConfig);
    keys.forEach(key => {
        obj.tap(key, hostConfig[key]);
    });
}
function nonsupport(api) {
    return function () {
        console.warn(`小程序暂不支持 ${api}`);
    };
}
function setUniqueKeyToRoute(key, obj) {
    const routerParamsPrivateKey = '__key_';
    const useDataCacheApis = [
        'navigateTo',
        'redirectTo',
        'reLaunch',
        'switchTab'
    ];
    if (useDataCacheApis.indexOf(key) > -1) {
        const url = obj.url = obj.url || '';
        const hasMark = url.indexOf('?') > -1;
        const cacheKey = getUniqueKey();
        obj.url += (hasMark ? '&' : '?') + `${routerParamsPrivateKey}=${cacheKey}`;
    }
}
function indent(str, size) {
    return str.split('\n')
        .map((line, index) => {
        const indent = index === 0 ? '' : Array(size).fill(' ').join('');
        return indent + line;
    })
        .join('\n');
}
exports.TTRenderType = void 0;
(function (TTRenderType) {
    TTRenderType[TTRenderType["V1"] = 1] = "V1";
    TTRenderType[TTRenderType["V2"] = 2] = "V2";
})(exports.TTRenderType || (exports.TTRenderType = {}));
let ttUseV2TTDom;
function isEnableTTDom() {
    // 目前仅对于 react 支持 ttdom
    if ("harmony_cpp" !== 'tt' || "react" !== 'react' || typeof tt === 'undefined') {
        return false;
    }
    if (ttUseV2TTDom !== undefined)
        return ttUseV2TTDom;
    const ttMode = tt.getRenderMode ? tt.getRenderMode() : exports.TTRenderType.V1;
    ttMode === exports.TTRenderType.V2 && tt.__$enableTTDom$__ ? (ttUseV2TTDom = true) : (ttUseV2TTDom = false);
    return ttUseV2TTDom;
}

const needPromiseApis = new Set([
    'addPhoneContact',
    'authorize',
    'canvasGetImageData',
    'canvasPutImageData',
    'canvasToTempFilePath',
    'checkSession',
    'chooseAddress',
    'chooseImage',
    'chooseInvoiceTitle',
    'chooseLocation',
    'chooseVideo',
    'clearStorage',
    'closeBLEConnection',
    'closeBluetoothAdapter',
    'closeSocket',
    'compressImage',
    'connectSocket',
    'createBLEConnection',
    'downloadFile',
    'exitMiniProgram',
    'getAvailableAudioSources',
    'getBLEDeviceCharacteristics',
    'getBLEDeviceServices',
    'getBatteryInfo',
    'getBeacons',
    'getBluetoothAdapterState',
    'getBluetoothDevices',
    'getClipboardData',
    'getConnectedBluetoothDevices',
    'getConnectedWifi',
    'getExtConfig',
    'getFileInfo',
    'getImageInfo',
    'getLocation',
    'getNetworkType',
    'getSavedFileInfo',
    'getSavedFileList',
    'getScreenBrightness',
    'getSetting',
    'getStorage',
    'getStorageInfo',
    'getSystemInfo',
    'getUserInfo',
    'getWifiList',
    'hideHomeButton',
    'hideShareMenu',
    'hideTabBar',
    'hideTabBarRedDot',
    'loadFontFace',
    'login',
    'makePhoneCall',
    'navigateBack',
    'navigateBackMiniProgram',
    'navigateTo',
    'navigateToBookshelf',
    'navigateToMiniProgram',
    'notifyBLECharacteristicValueChange',
    'hideKeyboard',
    'hideLoading',
    'hideNavigationBarLoading',
    'hideToast',
    'openBluetoothAdapter',
    'openDocument',
    'openLocation',
    'openSetting',
    'pageScrollTo',
    'previewImage',
    'queryBookshelf',
    'reLaunch',
    'readBLECharacteristicValue',
    'redirectTo',
    'removeSavedFile',
    'removeStorage',
    'removeTabBarBadge',
    'requestSubscribeMessage',
    'saveFile',
    'saveImageToPhotosAlbum',
    'saveVideoToPhotosAlbum',
    'scanCode',
    'sendSocketMessage',
    'setBackgroundColor',
    'setBackgroundTextStyle',
    'setClipboardData',
    'setEnableDebug',
    'setInnerAudioOption',
    'setKeepScreenOn',
    'setNavigationBarColor',
    'setNavigationBarTitle',
    'setScreenBrightness',
    'setStorage',
    'setTabBarBadge',
    'setTabBarItem',
    'setTabBarStyle',
    'showActionSheet',
    'showFavoriteGuide',
    'showLoading',
    'showModal',
    'showShareMenu',
    'showTabBar',
    'showTabBarRedDot',
    'showToast',
    'startBeaconDiscovery',
    'startBluetoothDevicesDiscovery',
    'startDeviceMotionListening',
    'startPullDownRefresh',
    'stopBeaconDiscovery',
    'stopBluetoothDevicesDiscovery',
    'stopCompass',
    'startCompass',
    'startAccelerometer',
    'stopAccelerometer',
    'showNavigationBarLoading',
    'stopDeviceMotionListening',
    'stopPullDownRefresh',
    'switchTab',
    'uploadFile',
    'vibrateLong',
    'vibrateShort',
    'writeBLECharacteristicValue'
]);
function getCanIUseWebp(taro) {
    return function () {
        var _a;
        const res = (_a = taro.getSystemInfoSync) === null || _a === void 0 ? void 0 : _a.call(taro);
        if (!res) {
            if ("production" !== 'production') {
                console.error('不支持 API canIUseWebp');
            }
            return false;
        }
        const { platform } = res;
        const platformLower = platform.toLowerCase();
        if (platformLower === 'android' || platformLower === 'devtools') {
            return true;
        }
        return false;
    };
}
function getNormalRequest(global) {
    return function request(options) {
        options = options
            ? (isString(options)
                ? { url: options }
                : options)
            : {};
        const originSuccess = options.success;
        const originFail = options.fail;
        const originComplete = options.complete;
        let requestTask;
        const p = new Promise((resolve, reject) => {
            options.success = res => {
                originSuccess && originSuccess(res);
                resolve(res);
            };
            options.fail = res => {
                originFail && originFail(res);
                reject(res);
            };
            options.complete = res => {
                originComplete && originComplete(res);
            };
            requestTask = global.request(options);
        });
        equipTaskMethodsIntoPromise(requestTask, p);
        p.abort = (cb) => {
            cb && cb();
            if (requestTask) {
                requestTask.abort();
            }
            return p;
        };
        return p;
    };
}
// Only native selector/id scope parameters with verified weapp contracts.
const nativeScopeApis = new Set([
    'createCanvasContext', 'canvasToTempFilePath', 'canvasPutImageData', 'canvasGetImageData',
    'createAudioContext', 'createVideoContext', 'createMapContext', 'createLivePlayerContext'
]);
const scopedQueries = new WeakSet();
function resolveNativeScopeArgs(api, args) {
    if ("harmony_cpp" !== 'weapp')
        return args;
    const index = api === 'createIntersectionObserver' ? 0 : nativeScopeApis.has(api) ? 1 : -1;
    if (index < 0 || args.length <= index)
        return args;
    const scope = hooks.call('getNativeScope', args[index]);
    if (scope === args[index])
        return args;
    const resolved = args.slice();
    resolved[index] = scope;
    return resolved;
}
function processApis(taro, global, config = {}) {
    const patchNeedPromiseApis = config.needPromiseApis || [];
    const _needPromiseApis = new Set([...patchNeedPromiseApis, ...needPromiseApis]);
    const preserved = [
        'getEnv',
        'interceptors',
        'Current',
        'getCurrentInstance',
        'options',
        'nextTick',
        'eventCenter',
        'Events',
        'preload',
        'webpackJsonp'
    ];
    const apis = new Set(!config.isOnlyPromisify
        ? Object.keys(global).filter(api => preserved.indexOf(api) === -1)
        : patchNeedPromiseApis);
    if (config.modifyApis) {
        config.modifyApis(apis);
    }
    apis.forEach(key => {
        if (_needPromiseApis.has(key)) {
            const originKey = key;
            taro[originKey] = (options = {}, ...args) => {
                let key = originKey;
                // 第一个参数 options 为字符串，单独处理
                if (typeof options === 'string') {
                    if (args.length) {
                        return global[key](...resolveNativeScopeArgs(key, [options, ...args]));
                    }
                    return global[key](options);
                }
                // 改变 key 或 option 字段，如需要把支付宝标准的字段对齐微信标准的字段
                if (config.transformMeta) {
                    const transformResult = config.transformMeta(key, options);
                    key = transformResult.key;
                    options = transformResult.options;
                    // 新 key 可能不存在
                    if (!global.hasOwnProperty(key)) {
                        return nonsupport(key)();
                    }
                }
                let task = null;
                const obj = Object.assign({}, options);
                // 为页面跳转相关的 API 设置一个随机数作为路由参数。为了给 runtime 区分页面。
                setUniqueKeyToRoute(key, options);
                // Promise 化
                const p = new Promise((resolve, reject) => {
                    obj.success = res => {
                        var _a, _b;
                        (_a = config.modifyAsyncResult) === null || _a === void 0 ? void 0 : _a.call(config, key, res);
                        (_b = options.success) === null || _b === void 0 ? void 0 : _b.call(options, res);
                        if (key === 'connectSocket') {
                            resolve(Promise.resolve().then(() => task ? Object.assign(task, res) : res));
                        }
                        else {
                            resolve(res);
                        }
                    };
                    obj.fail = res => {
                        var _a;
                        (_a = options.fail) === null || _a === void 0 ? void 0 : _a.call(options, res);
                        reject(res);
                    };
                    obj.complete = res => {
                        var _a;
                        (_a = options.complete) === null || _a === void 0 ? void 0 : _a.call(options, res);
                    };
                    let nativeArgs;
                    try {
                        nativeArgs = resolveNativeScopeArgs(key, [obj, ...args]);
                    }
                    catch (error) {
                        const result = { errMsg: `${key}:fail ${error instanceof Error ? error.message : error}` };
                        obj.fail(result);
                        obj.complete(result);
                        return;
                    }
                    task = global[key](...nativeArgs);
                });
                // 给 promise 对象挂载属性
                if (['uploadFile', 'downloadFile'].includes(key)) {
                    equipTaskMethodsIntoPromise(task, p);
                    p.progress = cb => {
                        task === null || task === void 0 ? void 0 : task.onProgressUpdate(cb);
                        return p;
                    };
                    p.headersReceive = cb => {
                        task === null || task === void 0 ? void 0 : task.onHeadersReceived(cb);
                        return p;
                    };
                    p.abort = cb => {
                        cb === null || cb === void 0 ? void 0 : cb();
                        task === null || task === void 0 ? void 0 : task.abort();
                        return p;
                    };
                }
                return p;
            };
        }
        else {
            let platformKey = key;
            // 改变 key 或 option 字段，如需要把支付宝标准的字段对齐微信标准的字段
            if (config.transformMeta) {
                platformKey = config.transformMeta(key, {}).key;
            }
            // API 不存在
            if (!global.hasOwnProperty(platformKey)) {
                taro[key] = nonsupport(key);
                return;
            }
            if (isFunction(global[key])) {
                taro[key] = (...args) => {
                    args = resolveNativeScopeArgs(key, args);
                    if (config.handleSyncApis) {
                        return config.handleSyncApis(key, global, args);
                    }
                    else {
                        return global[platformKey].apply(global, args);
                    }
                };
            }
            else {
                taro[key] = global[platformKey];
            }
        }
    });
    !config.isOnlyPromisify && equipCommonApis(taro, global, config);
}
/**
 * 挂载常用 API
 * @param taro Taro 对象
 * @param global 小程序全局对象，如微信的 wx，支付宝的 my
 */
function equipCommonApis(taro, global, apis = {}) {
    taro.canIUseWebp = getCanIUseWebp(taro);
    taro.getCurrentPages = getCurrentPages || nonsupport('getCurrentPages');
    taro.getApp = getApp || nonsupport('getApp');
    taro.env = global.env || {};
    try {
        taro.requirePlugin = requirePlugin || nonsupport('requirePlugin');
    }
    catch (error) {
        taro.requirePlugin = nonsupport('requirePlugin');
    }
    // request & interceptors
    const request = apis.request || getNormalRequest(global);
    function taroInterceptor(chain) {
        return request(chain.requestParams);
    }
    const link = new taro.Link(taroInterceptor);
    taro.request = link.request.bind(link);
    taro.addInterceptor = link.addInterceptor.bind(link);
    taro.cleanInterceptors = link.cleanInterceptors.bind(link);
    taro.miniGlobal = taro.options.miniGlobal = global;
    taro.getAppInfo = function () {
        return {
            platform: "harmony" || 'MiniProgram',
            taroVersion: "4.4.0" || 'unknown',
            designWidth: taro.config.designWidth
        };
    };
    taro.createSelectorQuery = delayRef(taro, global, 'createSelectorQuery', 'exec');
    taro.createIntersectionObserver = delayRef(taro, global, 'createIntersectionObserver', 'observe');
}
/**
 * 将Task对象中的方法挂载到promise对象中，适配小程序api原生返回结果
 * @param task Task对象 {RequestTask | DownloadTask | UploadTask}
 * @param promise Promise
 */
function equipTaskMethodsIntoPromise(task, promise) {
    if (!task || !promise)
        return;
    const taskMethods = ['abort', 'onHeadersReceived', 'offHeadersReceived', 'onProgressUpdate', 'offProgressUpdate', 'onChunkReceived', 'offChunkReceived'];
    task && taskMethods.forEach(method => {
        if (method in task) {
            promise[method] = task[method].bind(task);
        }
    });
}
// A native factory can return the same object again. Each method needs only one nextTick.
const delayedMethods = {
    exec: new WeakSet(),
    observe: new WeakSet()
};
function delayRef(taro, global, name, method) {
    return function (...args) {
        const res = global[name](...resolveNativeScopeArgs(name, args));
        if ("harmony_cpp" === 'weapp' && name === 'createSelectorQuery' && isFunction(res.in) && !scopedQueries.has(res)) {
            const rawIn = res.in;
            res.in = function (...scopeArgs) {
                if (scopeArgs.length)
                    scopeArgs[0] = hooks.call('getNativeScope', scopeArgs[0]);
                return rawIn.apply(this, scopeArgs);
            };
            scopedQueries.add(res);
        }
        const wrapped = delayedMethods[method];
        if (wrapped.has(res))
            return res;
        const raw = res[method].bind(res);
        res[method] = function (...methodArgs) {
            taro.nextTick(() => raw(...methodArgs));
        };
        wrapped.add(res);
        return res;
    };
}

// Computed styles can report transforms even on boxes that do not apply them.
function hasTransformBox(node, display) {
    if (display === 'inline' && node.namespaceURI === 'http://www.w3.org/1999/xhtml') {
        // Text fragments have neither a client box nor a scrollable area.
        // An atomic inline can transform its own box and its rendered descendants.
        return node.clientWidth > 0 || node.clientHeight > 0 || node.scrollWidth > 0 || node.scrollHeight > 0;
    }
    return display !== 'contents' && display !== 'table-column' && display !== 'table-column-group';
}
function composedParent(node) {
    const parent = node.parentNode;
    return node.assignedSlot || node.parentElement || ((parent === null || parent === void 0 ? void 0 : parent.nodeType) === 11 ? parent.host : null);
}
// Computed percentages and calc() expressions need a length basis. Resolve
// mixed values as a CSS inset so negative translations are preserved.
function cssLength(doc, value, extent) {
    var _a;
    if (!value || value === 'auto')
        return 0;
    if (value.endsWith('%'))
        return extent * parseFloat(value) / 100;
    if (!value.includes('('))
        return parseFloat(value) || 0;
    const host = doc.createElement('div');
    const probe = host.appendChild(doc.createElement('div'));
    host.style.cssText = `all:initial;position:fixed;visibility:hidden;pointer-events:none;contain:strict;width:${extent}px;height:0;left:0;top:0`;
    probe.style.cssText = 'all:initial;position:absolute';
    probe.style.left = value;
    if (!probe.style.left)
        return 0;
    (doc.body || doc.documentElement).appendChild(host);
    try {
        return parseFloat(((_a = doc.defaultView) === null || _a === void 0 ? void 0 : _a.getComputedStyle(probe).left) || '') || 0;
    }
    finally {
        host.remove();
    }
}
function translateParts(value) {
    if (!value || value === 'none')
        return [];
    // Only spaces outside CSS functions separate translation components.
    const parts = [];
    let depth = 0;
    let start = 0;
    for (let i = 0; i < value.length; i++) {
        if (value[i] === '(')
            depth++;
        if (value[i] === ')')
            depth--;
        if (value[i] === ' ' && depth === 0) {
            parts.push(value.slice(start, i));
            start = i + 1;
        }
    }
    parts.push(value.slice(start));
    return parts;
}
function layoutZoom(css) {
    var _a;
    return parseFloat(((_a = css === null || css === void 0 ? void 0 : css.getPropertyValue) === null || _a === void 0 ? void 0 : _a.call(css, 'zoom')) || '') || 1;
}
function transformMatrix(transform) {
    if (transform === null || transform === void 0 ? void 0 : transform.startsWith('matrix'))
        return transform.slice(transform.indexOf('(') + 1, -1).split(',').map(Number);
}
// Apply the same CSS transform order to direction vectors and local corners.
// Translations cancel for directions. Points also need the perspective divide.
function transformVectors(vectors, style, zoom = 1, points = false) {
    const m = transformMatrix(style === null || style === void 0 ? void 0 : style.transform);
    if (m) {
        for (const vector of vectors) {
            const [x, y, z] = vector;
            if (m.length === 16) {
                const w = points ? m[3] * x + m[7] * y + m[11] * z + m[15] : 1;
                for (let i = 0; i < 3; i++) {
                    vector[i] = (m[i] * x + m[4 + i] * y + m[8 + i] * z + (points ? m[12 + i] : 0)) / w;
                }
            }
            else if (m.length === 6) {
                vector[0] = m[0] * x + m[2] * y + (points ? m[4] : 0);
                vector[1] = m[1] * x + m[3] * y + (points ? m[5] : 0);
            }
        }
    }
    function prepend(colX, colY, colZ = [0, 0, 1]) {
        for (const axis of vectors) {
            const [x, y, z] = axis;
            for (let i = 0; i < 3; i++)
                axis[i] = colX[i] * x + colY[i] * y + colZ[i] * z;
        }
    }
    if ((style === null || style === void 0 ? void 0 : style.scale) && style.scale !== 'none') {
        const [sx, sy = sx, sz = 1] = style.scale.split(' ').map(Number);
        prepend([sx * zoom, 0, 0], [0, sy * zoom, 0], [0, 0, sz]);
    }
    else if (zoom !== 1) {
        prepend([zoom, 0, 0], [0, zoom, 0]);
    }
    if ((style === null || style === void 0 ? void 0 : style.rotate) && style.rotate !== 'none') {
        // Computed rotate is an optional axis (keyword or vector) and degrees.
        const parts = style.rotate.split(' ');
        const angle = Number.parseFloat(parts.pop()) * Math.PI / 180;
        const axis = parts.length === 3 ? parts.map(Number)
            : parts[0] === 'x' ? [1, 0, 0] : parts[0] === 'y' ? [0, 1, 0] : [0, 0, 1];
        const length = Math.hypot(...axis);
        if (length) {
            const [x, y, z] = axis.map(n => n / length);
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            const k = 1 - cos;
            // Axis-angle rotation, with depth retained for preserve-3d ancestors.
            prepend([cos + x * x * k, x * y * k + z * sin, x * z * k - y * sin], [x * y * k - z * sin, cos + y * y * k, y * z * k + x * sin], [x * z * k + y * sin, y * z * k - x * sin, cos + z * z * k]);
        }
    }
    return (m === null || m === void 0 ? void 0 : m.length) === 16 && !!(m[3] || m[7] || m[11] || m[15] !== 1);
}
function scrollTransform(element, css, stopBefore, transformElement = hasTransformBox(element, css === null || css === void 0 ? void 0 : css.display)) {
    const view = element.ownerDocument.defaultView;
    const horizontal = [1, 0, 0];
    const vertical = [0, 1, 0];
    let perspective = false;
    let node = element;
    while (node && node !== stopBefore) {
        const computed = node === element ? css : view === null || view === void 0 ? void 0 : view.getComputedStyle(node);
        const transformable = node === element ? transformElement : hasTransformBox(node, computed === null || computed === void 0 ? void 0 : computed.display);
        const style = transformable ? computed : undefined;
        if (node !== element && (style === null || style === void 0 ? void 0 : style.perspective) && style.perspective !== 'none')
            perspective = true;
        if ((style === null || style === void 0 ? void 0 : style.transformStyle) !== 'preserve-3d') {
            horizontal[2] = 0;
            vertical[2] = 0;
        }
        // Layout zoom also applies to non-replaced inline wrappers.
        const zoom = layoutZoom(computed);
        if (transformVectors([horizontal, vertical], style, zoom))
            perspective = true;
        node = composedParent(node);
    }
    return { a: horizontal[0], b: horizontal[1], c: vertical[0], d: vertical[1], perspective };
}
// Keep fractional pixels before scaling, but trust the layout box when a
// scrollbar or a non-pixel size makes the computed dimensions disagree.
function borderBoxSize(element, css) {
    var _a, _b;
    const px = (value) => Number.parseFloat(value) || 0;
    const borderBox = (css === null || css === void 0 ? void 0 : css.boxSizing) === 'border-box';
    let width = element.offsetWidth;
    let height = element.offsetHeight;
    if ((_a = css === null || css === void 0 ? void 0 : css.width) === null || _a === void 0 ? void 0 : _a.endsWith('px')) {
        const extra = borderBox ? 0 : px(css.paddingLeft) + px(css.paddingRight) + px(css.borderLeftWidth) + px(css.borderRightWidth);
        const resolved = px(css.width) + extra;
        if (Math.abs(resolved - width) <= 0.5)
            width = resolved;
    }
    if ((_b = css === null || css === void 0 ? void 0 : css.height) === null || _b === void 0 ? void 0 : _b.endsWith('px')) {
        const extra = borderBox ? 0 : px(css.paddingTop) + px(css.paddingBottom) + px(css.borderTopWidth) + px(css.borderBottomWidth);
        const resolved = px(css.height) + extra;
        if (Math.abs(resolved - height) <= 0.5)
            height = resolved;
    }
    return { width, height };
}
// Walk layout boxes inside the port. Screen rectangles lose the depth needed
// to undo perspective. Project the four corners locally without changing any
// ancestor's transform, scroll range or in-flight scroll.
function projectedRect(container, target, style) {
    const view = container.ownerDocument.defaultView;
    const { width, height } = borderBoxSize(target, style);
    const corners = [[0, 0, 0], [width, 0, 0], [0, height, 0], [width, height, 0]];
    let node = target;
    while (node !== container) {
        const css = view === null || view === void 0 ? void 0 : view.getComputedStyle(node);
        const parent = node.offsetParent;
        if (!parent)
            return;
        // Each intervening scroll offset is in that wrapper's CSS pixels. Subtract
        // it before applying the wrapper's zoom, even when it is statically positioned.
        const outside = !container.contains(parent);
        if (outside && parent !== container.offsetParent)
            return;
        const next = outside ? container : parent;
        let zoom = layoutZoom(css);
        let x = node.offsetLeft * zoom;
        let y = node.offsetTop * zoom;
        for (let p = composedParent(node); p && p !== next; p = composedParent(p)) {
            const scale = layoutZoom(view === null || view === void 0 ? void 0 : view.getComputedStyle(p));
            x = (x - p.scrollLeft) * scale;
            y = (y - p.scrollTop) * scale;
            zoom *= scale;
        }
        x += (outside ? -container.offsetLeft : next.clientLeft) - next.scrollLeft;
        y += (outside ? -container.offsetTop : next.clientTop) - next.scrollTop;
        const [ox, oy, oz = 0] = ((css === null || css === void 0 ? void 0 : css.transformOrigin) || '0 0').split(' ').map(parseFloat);
        const projection = view === null || view === void 0 ? void 0 : view.getComputedStyle(next);
        const distance = parseFloat((projection === null || projection === void 0 ? void 0 : projection.perspective) || '');
        const [px, py] = ((projection === null || projection === void 0 ? void 0 : projection.perspectiveOrigin) || '0 0').split(' ').map(parseFloat);
        const [tx, ty, tz] = translateParts(css === null || css === void 0 ? void 0 : css.translate);
        const box = borderBoxSize(node, css);
        x += (ox + cssLength(node.ownerDocument, tx, box.width)) * zoom;
        y += (oy + cssLength(node.ownerDocument, ty, box.height)) * zoom;
        const depth = oz + cssLength(node.ownerDocument, tz, 0);
        for (const p of corners) {
            p[0] -= ox;
            p[1] -= oy;
            p[2] -= oz;
        }
        transformVectors(corners, css, 1, true);
        for (const point of corners) {
            const [left, top] = point;
            const z = (point[2] + depth) * zoom;
            const w = distance ? 1 - z / distance : 1;
            point[0] = px + (x + left * zoom - px) / w;
            point[1] = py + (y + top * zoom - py) / w;
            point[2] = (projection === null || projection === void 0 ? void 0 : projection.transformStyle) === 'preserve-3d' ? z / w : 0;
        }
        node = next;
    }
    const xs = corners.map(p => p[0]);
    const ys = corners.map(p => p[1]);
    const left = Math.min(...xs);
    const top = Math.min(...ys);
    if (corners.every(p => p.every(Number.isFinite))) {
        return { left, top, width: Math.max(...xs) - left, height: Math.max(...ys) - top };
    }
}
// SVG graphics lack offsetParent. Compare their CTM to an empty SVG viewport
// at the scroll origin, so browser viewBox and intermediate transforms cancel.
function svgRect(container, target, css) {
    if (!target.getScreenCTM || !target.getBBox)
        return;
    const doc = container.ownerDocument;
    const marker = doc.createElement('div');
    marker.style.cssText = 'all:initial;position:absolute;left:0;top:0;width:0;height:0;contain:strict;visibility:hidden;pointer-events:none';
    const origin = marker.appendChild(doc.createElementNS('http://www.w3.org/2000/svg', 'svg'));
    origin.style.cssText = 'all:initial;display:block;width:0;height:0';
    container.appendChild(marker);
    try {
        const base = origin.getScreenCTM();
        const screen = target.getScreenCTM();
        if (!base || !screen || !(base.a * base.d - base.b * base.c))
            return;
        let matrix = base.inverse().multiply(screen);
        const viewport = target.localName === 'svg' && !target.ownerSVGElement;
        if (viewport) {
            const ctm = target.getCTM();
            if (!ctm || !(ctm.a * ctm.d - ctm.b * ctm.c))
                return;
            matrix = matrix.multiply(ctm.inverse());
        }
        const box = viewport
            ? { x: 0, y: 0, width: parseFloat((css === null || css === void 0 ? void 0 : css.width) || ''), height: parseFloat((css === null || css === void 0 ? void 0 : css.height) || '') }
            : target.getBBox();
        const { a, b, c, d, e, f } = matrix;
        const left = e + a * box.x + c * box.y + Math.min(0, a * box.width) + Math.min(0, c * box.height);
        const top = f + b * box.x + d * box.y + Math.min(0, b * box.width) + Math.min(0, d * box.height);
        const width = Math.abs(a * box.width) + Math.abs(c * box.height);
        const height = Math.abs(b * box.width) + Math.abs(d * box.height);
        if (![left, top, width, height].every(Number.isFinite))
            return;
        // A static port shares its offset parent with the absolute marker.
        if (marker.offsetParent !== container)
            return { left: left - container.offsetLeft, top: top - container.offsetTop, width, height };
        return { left: left + container.clientLeft - container.scrollLeft, top: top + container.clientTop - container.scrollTop, width, height };
    }
    finally {
        marker.remove();
    }
}
function localAnchorRect(container, target, css, targetStyle) {
    var _a, _b, _c;
    const { a, b, c, d, perspective } = scrollTransform(container, css);
    const pending = { left: undefined, top: undefined, width: 0, height: 0 };
    const html = target;
    if ((perspective || b || c) && !Number.isFinite(html.offsetWidth)) {
        return (_a = svgRect(container, target, targetStyle)) !== null && _a !== void 0 ? _a : pending;
    }
    if (perspective)
        return (_b = projectedRect(container, html, targetStyle)) !== null && _b !== void 0 ? _b : pending;
    const outer = container.getBoundingClientRect();
    const inner = target.getBoundingClientRect();
    if (!b && !c) {
        // A collapsed axis has a client rect but no usable screen distance.
        return {
            left: Math.abs(a) > Number.EPSILON ? (a > 0 ? inner.left - outer.left : inner.right - outer.right) / a : undefined,
            top: Math.abs(d) > Number.EPSILON ? (d > 0 ? inner.top - outer.top : inner.bottom - outer.bottom) / d : undefined,
            width: a ? inner.width / Math.abs(a) : 0,
            height: d ? inner.height / Math.abs(d) : 0,
        };
    }
    // An axis-aligned bounding box keeps the projected center even when its
    // corners are rotated. Invert the center displacement in scrollport space.
    const dx = inner.left - outer.left + (inner.width - outer.width) / 2;
    const dy = inner.top - outer.top + (inner.height - outer.height) / 2;
    const det = a * d - b * c;
    // Project both edges into the scrollport before taking their bounding box.
    // The center already accounts for translation and transform origins.
    const transformTarget = hasTransformBox(target, targetStyle === null || targetStyle === void 0 ? void 0 : targetStyle.display);
    let local = scrollTransform(target, targetStyle, container, transformTarget);
    if (local.perspective || ((css === null || css === void 0 ? void 0 : css.perspective) && css.perspective !== 'none')) {
        return (_c = projectedRect(container, html, targetStyle)) !== null && _c !== void 0 ? _c : pending;
    }
    const port = borderBoxSize(container, css);
    // A rendered point stays a point under an invertible transform, even when
    // an empty inline fragment reports a nonzero offsetWidth.
    const box = inner.width === 0 && inner.height === 0 && det !== 0
        ? { width: 0, height: 0 }
        : borderBoxSize(html, targetStyle);
    // Border-only and subpixel controls can have zero integer client dimensions.
    // In that case compare both projections with the actual screen bounds.
    if (!transformTarget && (targetStyle === null || targetStyle === void 0 ? void 0 : targetStyle.display) === 'inline' &&
        [targetStyle.transform, targetStyle.scale, targetStyle.rotate].some(value => value && value !== 'none')) {
        const error = (m) => {
            const w = Math.abs(a * m.a + c * m.b) * box.width + Math.abs(a * m.c + c * m.d) * box.height;
            const h = Math.abs(b * m.a + d * m.b) * box.width + Math.abs(b * m.c + d * m.d) * box.height;
            return Math.abs(w - inner.width) + Math.abs(h - inner.height);
        };
        const transformed = scrollTransform(target, targetStyle, container, true);
        if (error(transformed) < error(local))
            local = transformed;
    }
    const width = Math.abs(local.a) * box.width + Math.abs(local.c) * box.height;
    const height = Math.abs(local.b) * box.width + Math.abs(local.d) * box.height;
    // If exactly one projected axis vanishes, the other is still measurable.
    const x = a * a + b * b;
    const y = c * c + d * d;
    const collapsedX = x <= Math.pow(Number.EPSILON, 2);
    const collapsedY = y <= Math.pow(Number.EPSILON, 2);
    let left;
    let top;
    if (collapsedX || collapsedY) {
        if (!collapsedX)
            left = (a * dx + b * dy) / x;
        if (!collapsedY)
            top = (c * dx + d * dy) / y;
    }
    else if (Math.abs(det) > Number.EPSILON * Math.sqrt(x * y)) {
        left = (d * dx - c * dy) / det;
        top = (a * dy - b * dx) / det;
    }
    return {
        left: left === undefined ? undefined : left + (port.width - width) / 2,
        top: top === undefined ? undefined : top + (port.height - height) / 2,
        width,
        height,
    };
}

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

// 字符串简写
exports.Shortcuts = void 0;
(function (Shortcuts) {
    Shortcuts["Container"] = "container";
    Shortcuts["Childnodes"] = "cn";
    Shortcuts["Text"] = "v";
    Shortcuts["NodeType"] = "nt";
    Shortcuts["NodeName"] = "nn";
    // Attributes
    Shortcuts["Sid"] = "sid";
    Shortcuts["Style"] = "st";
    Shortcuts["Class"] = "cl";
    Shortcuts["Src"] = "src";
})(exports.Shortcuts || (exports.Shortcuts = {}));

exports.COMPILE_MODE_IDENTIFIER_PREFIX = COMPILE_MODE_IDENTIFIER_PREFIX;
exports.COMPILE_MODE_SUB_RENDER_FN = COMPILE_MODE_SUB_RENDER_FN;
exports.DEFAULT_COMPONENTS = DEFAULT_COMPONENTS;
exports.EMPTY_ARR = EMPTY_ARR;
exports.EMPTY_OBJ = EMPTY_OBJ;
exports.EventChannel = EventChannel;
exports.Events = Events;
exports.PLATFORM_CONFIG_MAP = PLATFORM_CONFIG_MAP;
exports.ScrollController = ScrollController;
exports.TT_SPECIFIC_COMPONENTS = TT_SPECIFIC_COMPONENTS;
exports.TaroHook = TaroHook;
exports.TaroHooks = TaroHooks;
exports.UNITLESS_PROPERTIES_SET = UNITLESS_PROPERTIES_SET;
exports.animation = animation;
exports.box = box;
exports.cacheDataGet = cacheDataGet;
exports.cacheDataHas = cacheDataHas;
exports.cacheDataSet = cacheDataSet;
exports.capitalize = capitalize;
exports.controlledComponent = controlledComponent;
exports.ensure = ensure;
exports.focusComponents = focusComponents;
exports.getComponentsAlias = getComponentsAlias;
exports.getPlatformType = getPlatformType;
exports.getUniqueKey = getUniqueKey;
exports.hasOwn = hasOwn;
exports.hooks = hooks;
exports.indent = indent;
exports.internalComponents = internalComponents;
exports.isArray = isArray;
exports.isBoolean = isBoolean;
exports.isBooleanStringLiteral = isBooleanStringLiteral;
exports.isEnableTTDom = isEnableTTDom;
exports.isFunction = isFunction;
exports.isNull = isNull;
exports.isNumber = isNumber;
exports.isObject = isObject;
exports.isObjectStringLiteral = isObjectStringLiteral;
exports.isString = isString;
exports.isUndefined = isUndefined;
exports.isWebPlatform = isWebPlatform;
exports.mergeInternalComponents = mergeInternalComponents;
exports.mergeReconciler = mergeReconciler;
exports.nestElements = nestElements;
exports.nonsupport = nonsupport;
exports.noop = noop;
exports.processApis = processApis;
exports.queryToJson = queryToJson;
exports.scrollIntoViewWithOffset = scrollIntoViewWithOffset;
exports.setUniqueKeyToRoute = setUniqueKeyToRoute;
exports.singleQuote = singleQuote;
exports.toCamelCase = toCamelCase;
exports.toDashed = toDashed;
exports.toKebabCase = toKebabCase;
exports.touchEvents = touchEvents;
exports.unbox = unbox;
exports.voidElements = voidElements;
exports.warn = warn;
//# sourceMappingURL=index.cjs.js.map
