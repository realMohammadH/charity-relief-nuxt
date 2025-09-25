import { ref, mergeProps, unref, withCtx, createTextVNode, createVNode, toDisplayString, useSlots, inject, computed, renderSlot, createBlock, createCommentVNode, openBlock, resolveComponent, Fragment, renderList, withModifiers, isRef, toValue, resolveDynamicComponent, watch, nextTick, getCurrentInstance, provide, mergeModels, useModel, toRef as toRef$1, reactive, toRefs, useSSRContext, readonly, customRef } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderStyle, ssrInterpolate, ssrRenderAttr, ssrRenderSlot, ssrRenderClass, ssrRenderVNode } from 'vue/server-renderer';
import { A as serialize, p as publicAssetsURL, z as defu, B as isEqual } from '../nitro/nitro.mjs';
import { useForwardProps, Primitive, Slot } from 'reka-ui';
import { u as useHead, a as useAppConfig, b as appConfig, c as useRoute, d as useRuntimeConfig } from './server.mjs';
import { createTV } from 'tailwind-variants';
import __nuxt_component_0$1 from './index-CTbZxEuY.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-BJlvwh2C.mjs';
import { toast } from 'vue3-toastify';
import { createClient } from '@supabase/supabase-js';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '@iconify/utils';
import 'consola';
import 'vue-router';
import 'tailwindcss/colors';
import '@iconify/vue';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import '@iconify/utils/lib/css/icon';
import 'perfect-debounce';

function diff(obj1, obj2) {
  const h1 = _toHashedObject(obj1);
  const h2 = _toHashedObject(obj2);
  return _diff(h1, h2);
}
function _diff(h1, h2) {
  const diffs = [];
  const allProps = /* @__PURE__ */ new Set([
    ...Object.keys(h1.props || {}),
    ...Object.keys(h2.props || {})
  ]);
  if (h1.props && h2.props) {
    for (const prop of allProps) {
      const p1 = h1.props[prop];
      const p2 = h2.props[prop];
      if (p1 && p2) {
        diffs.push(..._diff(h1.props?.[prop], h2.props?.[prop]));
      } else if (p1 || p2) {
        diffs.push(
          new DiffEntry((p2 || p1).key, p1 ? "removed" : "added", p2, p1)
        );
      }
    }
  }
  if (allProps.size === 0 && h1.hash !== h2.hash) {
    diffs.push(new DiffEntry((h2 || h1).key, "changed", h2, h1));
  }
  return diffs;
}
function _toHashedObject(obj, key = "") {
  if (obj && typeof obj !== "object") {
    return new DiffHashedObject(key, obj, serialize(obj));
  }
  const props = {};
  const hashes = [];
  for (const _key in obj) {
    props[_key] = _toHashedObject(obj[_key], key ? `${key}.${_key}` : _key);
    hashes.push(props[_key].hash);
  }
  return new DiffHashedObject(key, obj, `{${hashes.join(":")}}`, props);
}
class DiffEntry {
  constructor(key, type, newValue, oldValue) {
    this.key = key;
    this.type = type;
    this.newValue = newValue;
    this.oldValue = oldValue;
  }
  toString() {
    return this.toJSON();
  }
  toJSON() {
    switch (this.type) {
      case "added": {
        return `Added   \`${this.key}\``;
      }
      case "removed": {
        return `Removed \`${this.key}\``;
      }
      case "changed": {
        return `Changed \`${this.key}\` from \`${this.oldValue?.toString() || "-"}\` to \`${this.newValue.toString()}\``;
      }
    }
  }
}
class DiffHashedObject {
  constructor(key, value, hash, props) {
    this.key = key;
    this.value = value;
    this.hash = hash;
    this.props = props;
  }
  toString() {
    if (this.props) {
      return `{${Object.keys(this.props).join(",")}}`;
    } else {
      return JSON.stringify(this.value);
    }
  }
  toJSON() {
    const k = this.key || ".";
    if (this.props) {
      return `${k}({${Object.keys(this.props).join(",")}})`;
    }
    return `${k}(${this.value})`;
  }
}

function useComponentIcons(componentProps) {
  const appConfig2 = useAppConfig();
  const props = computed(() => toValue(componentProps));
  const isLeading = computed(() => props.value.icon && props.value.leading || props.value.icon && !props.value.trailing || props.value.loading && !props.value.trailing || !!props.value.leadingIcon);
  const isTrailing = computed(() => props.value.icon && props.value.trailing || props.value.loading && props.value.trailing || !!props.value.trailingIcon);
  const leadingIconName = computed(() => {
    if (props.value.loading) {
      return props.value.loadingIcon || appConfig2.ui.icons.loading;
    }
    return props.value.leadingIcon || props.value.icon;
  });
  const trailingIconName = computed(() => {
    if (props.value.loading && !isLeading.value) {
      return props.value.loadingIcon || appConfig2.ui.icons.loading;
    }
    return props.value.trailingIcon || props.value.icon;
  });
  return {
    isLeading,
    isTrailing,
    leadingIconName,
    trailingIconName
  };
}
const fieldGroupInjectionKey = Symbol("nuxt-ui.field-group");
function useFieldGroup(props) {
  const fieldGroup = inject(fieldGroupInjectionKey, void 0);
  return {
    orientation: computed(() => fieldGroup?.value.orientation),
    size: computed(() => props?.size ?? fieldGroup?.value.size)
  };
}
function toReactive(objectRef) {
  if (!isRef(objectRef))
    return reactive(objectRef);
  const proxy = new Proxy({}, {
    get(_, p, receiver) {
      return unref(Reflect.get(objectRef.value, p, receiver));
    },
    set(_, p, value) {
      if (isRef(objectRef.value[p]) && !isRef(value))
        objectRef.value[p].value = value;
      else
        objectRef.value[p] = value;
      return true;
    },
    deleteProperty(_, p) {
      return Reflect.deleteProperty(objectRef.value, p);
    },
    has(_, p) {
      return Reflect.has(objectRef.value, p);
    },
    ownKeys() {
      return Object.keys(objectRef.value);
    },
    getOwnPropertyDescriptor() {
      return {
        enumerable: true,
        configurable: true
      };
    }
  });
  return reactive(proxy);
}
function reactiveComputed(fn) {
  return toReactive(computed(fn));
}
function reactiveOmit(obj, ...keys) {
  const flatKeys = keys.flat();
  const predicate = flatKeys[0];
  return reactiveComputed(() => typeof predicate === "function" ? Object.fromEntries(Object.entries(toRefs(obj)).filter(([k, v]) => !predicate(toValue(v), k))) : Object.fromEntries(Object.entries(toRefs(obj)).filter((e) => !flatKeys.includes(e[0]))));
}
typeof WorkerGlobalScope !== "undefined" && globalThis instanceof WorkerGlobalScope;
const isDef = (val) => typeof val !== "undefined";
const noop = () => {
};
function toRef(...args) {
  if (args.length !== 1)
    return toRef$1(...args);
  const r = args[0];
  return typeof r === "function" ? readonly(customRef(() => ({ get: r, set: noop }))) : ref(r);
}
function reactivePick(obj, ...keys) {
  const flatKeys = keys.flat();
  const predicate = flatKeys[0];
  return reactiveComputed(() => typeof predicate === "function" ? Object.fromEntries(Object.entries(toRefs(obj)).filter(([k, v]) => predicate(toValue(v), k))) : Object.fromEntries(flatKeys.map((k) => [k, toRef(obj, k)])));
}
function createFilterWrapper(filter, fn) {
  function wrapper(...args) {
    return new Promise((resolve, reject) => {
      Promise.resolve(filter(() => fn.apply(this, args), { fn, thisArg: this, args })).then(resolve).catch(reject);
    });
  }
  return wrapper;
}
function debounceFilter(ms, options = {}) {
  let timer;
  let maxTimer;
  let lastRejector = noop;
  const _clearTimeout = (timer2) => {
    clearTimeout(timer2);
    lastRejector();
    lastRejector = noop;
  };
  let lastInvoker;
  const filter = (invoke2) => {
    const duration = toValue(ms);
    const maxDuration = toValue(options.maxWait);
    if (timer)
      _clearTimeout(timer);
    if (duration <= 0 || maxDuration !== void 0 && maxDuration <= 0) {
      if (maxTimer) {
        _clearTimeout(maxTimer);
        maxTimer = void 0;
      }
      return Promise.resolve(invoke2());
    }
    return new Promise((resolve, reject) => {
      lastRejector = options.rejectOnCancel ? reject : resolve;
      lastInvoker = invoke2;
      if (maxDuration && !maxTimer) {
        maxTimer = setTimeout(() => {
          if (timer)
            _clearTimeout(timer);
          maxTimer = void 0;
          resolve(lastInvoker());
        }, maxDuration);
      }
      timer = setTimeout(() => {
        if (maxTimer)
          _clearTimeout(maxTimer);
        maxTimer = void 0;
        resolve(invoke2());
      }, duration);
    });
  };
  return filter;
}
// @__NO_SIDE_EFFECTS__
function useDebounceFn(fn, ms = 200, options = {}) {
  return createFilterWrapper(
    debounceFilter(ms, options),
    fn
  );
}
function cloneFnJSON(source) {
  return JSON.parse(JSON.stringify(source));
}
// @__NO_SIDE_EFFECTS__
function useVModel(props, key, emit, options = {}) {
  var _a, _b, _c;
  const {
    clone = false,
    passive = false,
    eventName,
    deep = false,
    defaultValue,
    shouldEmit
  } = options;
  const vm = getCurrentInstance();
  const _emit = emit || (vm == null ? void 0 : vm.emit) || ((_a = vm == null ? void 0 : vm.$emit) == null ? void 0 : _a.bind(vm)) || ((_c = (_b = vm == null ? void 0 : vm.proxy) == null ? void 0 : _b.$emit) == null ? void 0 : _c.bind(vm == null ? void 0 : vm.proxy));
  let event = eventName;
  event = event || `update:${key.toString()}`;
  const cloneFn = (val) => !clone ? val : typeof clone === "function" ? clone(val) : cloneFnJSON(val);
  const getValue2 = () => isDef(props[key]) ? cloneFn(props[key]) : defaultValue;
  const triggerEmit = (value) => {
    if (shouldEmit) {
      if (shouldEmit(value))
        _emit(event, value);
    } else {
      _emit(event, value);
    }
  };
  if (passive) {
    const initialValue = getValue2();
    const proxy = ref(initialValue);
    let isUpdating = false;
    watch(
      () => props[key],
      (v) => {
        if (!isUpdating) {
          isUpdating = true;
          proxy.value = cloneFn(v);
          nextTick(() => isUpdating = false);
        }
      }
    );
    watch(
      proxy,
      (v) => {
        if (!isUpdating && (v !== props[key] || deep))
          triggerEmit(v);
      },
      { deep }
    );
    return proxy;
  } else {
    return computed({
      get() {
        return getValue2();
      },
      set(value) {
        triggerEmit(value);
      }
    });
  }
}
const formOptionsInjectionKey = Symbol("nuxt-ui.form-options");
const formBusInjectionKey = Symbol("nuxt-ui.form-events");
const formFieldInjectionKey = Symbol("nuxt-ui.form-field");
const inputIdInjectionKey = Symbol("nuxt-ui.input-id");
const formLoadingInjectionKey = Symbol("nuxt-ui.form-loading");
function useFormField(props, opts) {
  const formOptions = inject(formOptionsInjectionKey, void 0);
  const formBus = inject(formBusInjectionKey, void 0);
  const formField = inject(formFieldInjectionKey, void 0);
  const inputId = inject(inputIdInjectionKey, void 0);
  provide(formFieldInjectionKey, void 0);
  if (formField && inputId) {
    if (opts?.bind === false) {
      inputId.value = void 0;
    } else if (props?.id) {
      inputId.value = props?.id;
    }
  }
  function emitFormEvent(type, name, eager) {
    if (formBus && formField && name) {
      formBus.emit({ type, name, eager });
    }
  }
  function emitFormBlur() {
    emitFormEvent("blur", formField?.value.name);
  }
  function emitFormFocus() {
    emitFormEvent("focus", formField?.value.name);
  }
  function emitFormChange() {
    emitFormEvent("change", formField?.value.name);
  }
  const emitFormInput = /* @__PURE__ */ useDebounceFn(
    () => {
      emitFormEvent("input", formField?.value.name, !opts?.deferInputValidation || formField?.value.eagerValidation);
    },
    formField?.value.validateOnInputDelay ?? formOptions?.value.validateOnInputDelay ?? 0
  );
  return {
    id: computed(() => props?.id ?? inputId?.value),
    name: computed(() => props?.name ?? formField?.value.name),
    size: computed(() => props?.size ?? formField?.value.size),
    color: computed(() => formField?.value.error ? "error" : props?.color),
    highlight: computed(() => formField?.value.error ? true : props?.highlight),
    disabled: computed(() => formOptions?.value.disabled || props?.disabled),
    emitFormBlur,
    emitFormInput,
    emitFormChange,
    emitFormFocus,
    ariaAttrs: computed(() => {
      if (!formField?.value) return;
      const descriptiveAttrs = ["error", "hint", "description", "help"].filter((type) => formField?.value?.[type]).map((type) => `${formField?.value.ariaId}-${type}`) || [];
      const attrs = {
        "aria-invalid": !!formField?.value.error
      };
      if (descriptiveAttrs.length > 0) {
        attrs["aria-describedby"] = descriptiveAttrs.join(" ");
      }
      return attrs;
    })
  };
}
function omit(data, keys) {
  const result = { ...data };
  for (const key of keys) {
    delete result[key];
  }
  return result;
}
function get(object, path, defaultValue) {
  if (typeof path === "string") {
    path = path.split(".").map((key) => {
      const numKey = Number(key);
      return Number.isNaN(numKey) ? key : numKey;
    });
  }
  let result = object;
  for (const key of path) {
    if (result === void 0 || result === null) {
      return defaultValue;
    }
    result = result[key];
  }
  return result !== void 0 ? result : defaultValue;
}
function looseToNumber(val) {
  const n = Number.parseFloat(val);
  return Number.isNaN(n) ? val : n;
}
function mergeClasses(appConfigClass, propClass) {
  if (!appConfigClass && !propClass) {
    return "";
  }
  return [
    ...Array.isArray(appConfigClass) ? appConfigClass : [appConfigClass],
    propClass
  ].filter(Boolean);
}
const appConfigTv = appConfig;
const tv = /* @__PURE__ */ createTV(appConfigTv.ui?.tv);
function pickLinkProps(link) {
  const keys = Object.keys(link);
  const ariaKeys = keys.filter((key) => key.startsWith("aria-"));
  const dataKeys = keys.filter((key) => key.startsWith("data-"));
  const propsToInclude = [
    "active",
    "activeClass",
    "ariaCurrentValue",
    "as",
    "disabled",
    "exact",
    "exactActiveClass",
    "exactHash",
    "exactQuery",
    "external",
    "href",
    "download",
    "inactiveClass",
    "noPrefetch",
    "noRel",
    "prefetch",
    "prefetchedClass",
    "rel",
    "replace",
    "target",
    "to",
    "type",
    "title",
    "onClick",
    ...ariaKeys,
    ...dataKeys
  ];
  return reactivePick(link, ...propsToInclude);
}
function isPartiallyEqual(item1, item2) {
  const diffedKeys = diff(item1, item2).reduce((filtered, q) => {
    if (q.type === "added") {
      filtered.add(q.key);
    }
    return filtered;
  }, /* @__PURE__ */ new Set());
  const item1Filtered = Object.fromEntries(Object.entries(item1).filter(([key]) => !diffedKeys.has(key)));
  const item2Filtered = Object.fromEntries(Object.entries(item2).filter(([key]) => !diffedKeys.has(key)));
  return isEqual(item1Filtered, item2Filtered);
}
const _sfc_main$e = {
  __name: "UIcon",
  __ssrInlineRender: true,
  props: {
    name: { type: [String, Object], required: true },
    mode: { type: String, required: false },
    size: { type: [String, Number], required: false },
    customize: { type: Function, required: false }
  },
  setup(__props) {
    const props = __props;
    const iconProps = useForwardProps(reactivePick(props, "name", "mode", "size", "customize"));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_0$1;
      if (typeof __props.name === "string") {
        _push(ssrRenderComponent(_component_Icon, mergeProps(unref(iconProps), _attrs), null, _parent));
      } else {
        ssrRenderVNode(_push, createVNode(resolveDynamicComponent(__props.name), _attrs, null), _parent);
      }
    };
  }
};
const _sfc_setup$e = _sfc_main$e.setup;
_sfc_main$e.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/@nuxt/ui/dist/runtime/components/Icon.vue");
  return _sfc_setup$e ? _sfc_setup$e(props, ctx) : void 0;
};
const ImageComponent = "img";
const avatarGroupInjectionKey = Symbol("nuxt-ui.avatar-group");
function useAvatarGroup(props) {
  const avatarGroup = inject(avatarGroupInjectionKey, void 0);
  const size = computed(() => props.size ?? avatarGroup?.value.size);
  provide(avatarGroupInjectionKey, computed(() => ({ size: size.value })));
  return {
    size
  };
}
const theme$7 = {
  "slots": {
    "root": "relative inline-flex items-center justify-center shrink-0",
    "base": "rounded-full ring ring-bg flex items-center justify-center text-inverted font-medium whitespace-nowrap"
  },
  "variants": {
    "color": {
      "primary": "bg-primary",
      "secondary": "bg-secondary",
      "success": "bg-success",
      "info": "bg-info",
      "warning": "bg-warning",
      "error": "bg-error",
      "neutral": "bg-inverted"
    },
    "size": {
      "3xs": "h-[4px] min-w-[4px] text-[4px]",
      "2xs": "h-[5px] min-w-[5px] text-[5px]",
      "xs": "h-[6px] min-w-[6px] text-[6px]",
      "sm": "h-[7px] min-w-[7px] text-[7px]",
      "md": "h-[8px] min-w-[8px] text-[8px]",
      "lg": "h-[9px] min-w-[9px] text-[9px]",
      "xl": "h-[10px] min-w-[10px] text-[10px]",
      "2xl": "h-[11px] min-w-[11px] text-[11px]",
      "3xl": "h-[12px] min-w-[12px] text-[12px]"
    },
    "position": {
      "top-right": "top-0 right-0",
      "bottom-right": "bottom-0 right-0",
      "top-left": "top-0 left-0",
      "bottom-left": "bottom-0 left-0"
    },
    "inset": {
      "false": ""
    },
    "standalone": {
      "false": "absolute"
    }
  },
  "compoundVariants": [
    {
      "position": "top-right",
      "inset": false,
      "class": "-translate-y-1/2 translate-x-1/2 transform"
    },
    {
      "position": "bottom-right",
      "inset": false,
      "class": "translate-y-1/2 translate-x-1/2 transform"
    },
    {
      "position": "top-left",
      "inset": false,
      "class": "-translate-y-1/2 -translate-x-1/2 transform"
    },
    {
      "position": "bottom-left",
      "inset": false,
      "class": "translate-y-1/2 -translate-x-1/2 transform"
    }
  ],
  "defaultVariants": {
    "size": "md",
    "color": "primary",
    "position": "top-right"
  }
};
const _sfc_main$d = /* @__PURE__ */ Object.assign({ inheritAttrs: false }, {
  __name: "UChip",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({
    as: { type: null, required: false },
    text: { type: [String, Number], required: false },
    color: { type: null, required: false },
    size: { type: null, required: false },
    position: { type: null, required: false },
    inset: { type: Boolean, required: false, default: false },
    standalone: { type: Boolean, required: false, default: false },
    class: { type: null, required: false },
    ui: { type: null, required: false }
  }, {
    "show": { type: Boolean, ...{ default: true } },
    "showModifiers": {}
  }),
  emits: ["update:show"],
  setup(__props) {
    const props = __props;
    const show = useModel(__props, "show", { type: Boolean, ...{ default: true } });
    const { size } = useAvatarGroup(props);
    const appConfig2 = useAppConfig();
    const ui = computed(() => tv({ extend: tv(theme$7), ...appConfig2.ui?.chip || {} })({
      color: props.color,
      size: size.value,
      position: props.position,
      inset: props.inset,
      standalone: props.standalone
    }));
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Primitive), mergeProps({
        as: __props.as,
        class: ui.value.root({ class: [props.ui?.root, props.class] })
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Slot), _ctx.$attrs, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push3, _parent3, _scopeId2);
                } else {
                  return [
                    renderSlot(_ctx.$slots, "default")
                  ];
                }
              }),
              _: 3
            }, _parent2, _scopeId));
            if (show.value) {
              _push2(`<span class="${ssrRenderClass(ui.value.base({ class: props.ui?.base }))}"${_scopeId}>`);
              ssrRenderSlot(_ctx.$slots, "content", {}, () => {
                _push2(`${ssrInterpolate(__props.text)}`);
              }, _push2, _parent2, _scopeId);
              _push2(`</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode(unref(Slot), _ctx.$attrs, {
                default: withCtx(() => [
                  renderSlot(_ctx.$slots, "default")
                ]),
                _: 3
              }, 16),
              show.value ? (openBlock(), createBlock("span", {
                key: 0,
                class: ui.value.base({ class: props.ui?.base })
              }, [
                renderSlot(_ctx.$slots, "content", {}, () => [
                  createTextVNode(toDisplayString(__props.text), 1)
                ])
              ], 2)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
});
const _sfc_setup$d = _sfc_main$d.setup;
_sfc_main$d.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/@nuxt/ui/dist/runtime/components/Chip.vue");
  return _sfc_setup$d ? _sfc_setup$d(props, ctx) : void 0;
};
const theme$6 = {
  "slots": {
    "root": "inline-flex items-center justify-center shrink-0 select-none rounded-full align-middle bg-elevated",
    "image": "h-full w-full rounded-[inherit] object-cover",
    "fallback": "font-medium leading-none text-muted truncate",
    "icon": "text-muted shrink-0"
  },
  "variants": {
    "size": {
      "3xs": {
        "root": "size-4 text-[8px]"
      },
      "2xs": {
        "root": "size-5 text-[10px]"
      },
      "xs": {
        "root": "size-6 text-xs"
      },
      "sm": {
        "root": "size-7 text-sm"
      },
      "md": {
        "root": "size-8 text-base"
      },
      "lg": {
        "root": "size-9 text-lg"
      },
      "xl": {
        "root": "size-10 text-xl"
      },
      "2xl": {
        "root": "size-11 text-[22px]"
      },
      "3xl": {
        "root": "size-12 text-2xl"
      }
    }
  },
  "defaultVariants": {
    "size": "md"
  }
};
const _sfc_main$c = /* @__PURE__ */ Object.assign({ inheritAttrs: false }, {
  __name: "UAvatar",
  __ssrInlineRender: true,
  props: {
    as: { type: null, required: false, default: "span" },
    src: { type: String, required: false },
    alt: { type: String, required: false },
    icon: { type: [String, Object], required: false },
    text: { type: String, required: false },
    size: { type: null, required: false },
    chip: { type: [Boolean, Object], required: false },
    class: { type: null, required: false },
    style: { type: null, required: false },
    ui: { type: null, required: false }
  },
  setup(__props) {
    const props = __props;
    const fallback = computed(() => props.text || (props.alt || "").split(" ").map((word) => word.charAt(0)).join("").substring(0, 2));
    const appConfig2 = useAppConfig();
    const { size } = useAvatarGroup(props);
    const ui = computed(() => tv({ extend: tv(theme$6), ...appConfig2.ui?.avatar || {} })({
      size: size.value
    }));
    const sizePx = computed(() => ({
      "3xs": 16,
      "2xs": 20,
      "xs": 24,
      "sm": 28,
      "md": 32,
      "lg": 36,
      "xl": 40,
      "2xl": 44,
      "3xl": 48
    })[props.size || "md"]);
    const error = ref(false);
    watch(() => props.src, () => {
      if (error.value) {
        error.value = false;
      }
    });
    function onError() {
      error.value = true;
    }
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderVNode(_push, createVNode(resolveDynamicComponent(props.chip ? _sfc_main$d : unref(Primitive)), mergeProps({ as: __props.as }, props.chip ? typeof props.chip === "object" ? { inset: true, ...props.chip } : { inset: true } : {}, {
        class: ui.value.root({ class: [props.ui?.root, props.class] }),
        style: props.style
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (__props.src && !error.value) {
              ssrRenderVNode(_push2, createVNode(resolveDynamicComponent(unref(ImageComponent)), mergeProps({
                role: "img",
                src: __props.src,
                alt: __props.alt,
                width: sizePx.value,
                height: sizePx.value
              }, _ctx.$attrs, {
                class: ui.value.image({ class: props.ui?.image }),
                onError
              }), null), _parent2, _scopeId);
            } else {
              _push2(ssrRenderComponent(unref(Slot), _ctx.$attrs, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    ssrRenderSlot(_ctx.$slots, "default", {}, () => {
                      if (__props.icon) {
                        _push3(ssrRenderComponent(_sfc_main$e, {
                          name: __props.icon,
                          class: ui.value.icon({ class: props.ui?.icon })
                        }, null, _parent3, _scopeId2));
                      } else {
                        _push3(`<span class="${ssrRenderClass(ui.value.fallback({ class: props.ui?.fallback }))}"${_scopeId2}>${ssrInterpolate(fallback.value || " ")}</span>`);
                      }
                    }, _push3, _parent3, _scopeId2);
                  } else {
                    return [
                      renderSlot(_ctx.$slots, "default", {}, () => [
                        __props.icon ? (openBlock(), createBlock(_sfc_main$e, {
                          key: 0,
                          name: __props.icon,
                          class: ui.value.icon({ class: props.ui?.icon })
                        }, null, 8, ["name", "class"])) : (openBlock(), createBlock("span", {
                          key: 1,
                          class: ui.value.fallback({ class: props.ui?.fallback })
                        }, toDisplayString(fallback.value || " "), 3))
                      ])
                    ];
                  }
                }),
                _: 3
              }, _parent2, _scopeId));
            }
          } else {
            return [
              __props.src && !error.value ? (openBlock(), createBlock(resolveDynamicComponent(unref(ImageComponent)), mergeProps({
                key: 0,
                role: "img",
                src: __props.src,
                alt: __props.alt,
                width: sizePx.value,
                height: sizePx.value
              }, _ctx.$attrs, {
                class: ui.value.image({ class: props.ui?.image }),
                onError
              }), null, 16, ["src", "alt", "width", "height", "class"])) : (openBlock(), createBlock(unref(Slot), mergeProps({ key: 1 }, _ctx.$attrs), {
                default: withCtx(() => [
                  renderSlot(_ctx.$slots, "default", {}, () => [
                    __props.icon ? (openBlock(), createBlock(_sfc_main$e, {
                      key: 0,
                      name: __props.icon,
                      class: ui.value.icon({ class: props.ui?.icon })
                    }, null, 8, ["name", "class"])) : (openBlock(), createBlock("span", {
                      key: 1,
                      class: ui.value.fallback({ class: props.ui?.fallback })
                    }, toDisplayString(fallback.value || " "), 3))
                  ])
                ]),
                _: 3
              }, 16))
            ];
          }
        }),
        _: 3
      }), _parent);
    };
  }
});
const _sfc_setup$c = _sfc_main$c.setup;
_sfc_main$c.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/@nuxt/ui/dist/runtime/components/Avatar.vue");
  return _sfc_setup$c ? _sfc_setup$c(props, ctx) : void 0;
};
const _sfc_main$b = {
  __name: "ULinkBase",
  __ssrInlineRender: true,
  props: {
    as: { type: String, required: false, default: "button" },
    type: { type: String, required: false, default: "button" },
    disabled: { type: Boolean, required: false },
    onClick: { type: [Function, Array], required: false },
    href: { type: String, required: false },
    navigate: { type: Function, required: false },
    target: { type: [String, Object, null], required: false },
    rel: { type: [String, Object, null], required: false },
    active: { type: Boolean, required: false },
    isExternal: { type: Boolean, required: false }
  },
  setup(__props) {
    const props = __props;
    function onClickWrapper(e) {
      if (props.disabled) {
        e.stopPropagation();
        e.preventDefault();
        return;
      }
      if (props.onClick) {
        for (const onClick of Array.isArray(props.onClick) ? props.onClick : [props.onClick]) {
          onClick(e);
        }
      }
      if (props.href && props.navigate && !props.isExternal) {
        props.navigate(e);
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Primitive), mergeProps(__props.href ? {
        "as": "a",
        "href": __props.disabled ? void 0 : __props.href,
        "aria-disabled": __props.disabled ? "true" : void 0,
        "role": __props.disabled ? "link" : void 0,
        "tabindex": __props.disabled ? -1 : void 0
      } : __props.as === "button" ? {
        as: __props.as,
        type: __props.type,
        disabled: __props.disabled
      } : {
        as: __props.as
      }, {
        rel: __props.rel,
        target: __props.target,
        onClick: onClickWrapper
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
          } else {
            return [
              renderSlot(_ctx.$slots, "default")
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
};
const _sfc_setup$b = _sfc_main$b.setup;
_sfc_main$b.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/@nuxt/ui/dist/runtime/components/LinkBase.vue");
  return _sfc_setup$b ? _sfc_setup$b(props, ctx) : void 0;
};
const theme$5 = {
  "base": "focus-visible:outline-primary",
  "variants": {
    "active": {
      "true": "text-primary",
      "false": "text-muted"
    },
    "disabled": {
      "true": "cursor-not-allowed opacity-75"
    }
  },
  "compoundVariants": [
    {
      "active": false,
      "disabled": false,
      "class": [
        "hover:text-default",
        "transition-colors"
      ]
    }
  ]
};
const _sfc_main$a = /* @__PURE__ */ Object.assign({ inheritAttrs: false }, {
  __name: "ULink",
  __ssrInlineRender: true,
  props: {
    as: { type: null, required: false, default: "button" },
    type: { type: null, required: false, default: "button" },
    disabled: { type: Boolean, required: false },
    active: { type: Boolean, required: false, default: void 0 },
    exact: { type: Boolean, required: false },
    exactQuery: { type: [Boolean, String], required: false },
    exactHash: { type: Boolean, required: false },
    inactiveClass: { type: String, required: false },
    custom: { type: Boolean, required: false },
    raw: { type: Boolean, required: false },
    class: { type: null, required: false },
    to: { type: null, required: false },
    href: { type: null, required: false },
    external: { type: Boolean, required: false },
    target: { type: [String, Object, null], required: false },
    rel: { type: [String, Object, null], required: false },
    noRel: { type: Boolean, required: false },
    prefetchedClass: { type: String, required: false },
    prefetch: { type: Boolean, required: false },
    prefetchOn: { type: [String, Object], required: false },
    noPrefetch: { type: Boolean, required: false },
    activeClass: { type: String, required: false },
    exactActiveClass: { type: String, required: false },
    ariaCurrentValue: { type: String, required: false, default: "page" },
    viewTransition: { type: Boolean, required: false },
    replace: { type: Boolean, required: false }
  },
  setup(__props) {
    const props = __props;
    const route = useRoute();
    const appConfig2 = useAppConfig();
    const nuxtLinkProps = useForwardProps(reactiveOmit(props, "as", "type", "disabled", "active", "exact", "exactQuery", "exactHash", "activeClass", "inactiveClass", "to", "href", "raw", "custom", "class"));
    const ui = computed(() => tv({
      extend: tv(theme$5),
      ...defu({
        variants: {
          active: {
            true: mergeClasses(appConfig2.ui?.link?.variants?.active?.true, props.activeClass),
            false: mergeClasses(appConfig2.ui?.link?.variants?.active?.false, props.inactiveClass)
          }
        }
      }, appConfig2.ui?.link || {})
    }));
    const to = computed(() => props.to ?? props.href);
    function isLinkActive({ route: linkRoute, isActive, isExactActive }) {
      if (props.active !== void 0) {
        return props.active;
      }
      if (props.exactQuery === "partial") {
        if (!isPartiallyEqual(linkRoute.query, route.query)) return false;
      } else if (props.exactQuery === true) {
        if (!isEqual(linkRoute.query, route.query)) return false;
      }
      if (props.exactHash && linkRoute.hash !== route.hash) {
        return false;
      }
      if (props.exact && isExactActive) {
        return true;
      }
      if (!props.exact && isActive) {
        return true;
      }
      return false;
    }
    function resolveLinkClass({ route: route2, isActive, isExactActive }) {
      const active = isLinkActive({ route: route2, isActive, isExactActive });
      if (props.raw) {
        return [props.class, active ? props.activeClass : props.inactiveClass];
      }
      return ui.value({ class: props.class, active, disabled: props.disabled });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(ssrRenderComponent(_component_NuxtLink, mergeProps(unref(nuxtLinkProps), {
        to: to.value,
        custom: ""
      }, _attrs), {
        default: withCtx(({ href, navigate, route: linkRoute, rel, target, isExternal, isActive, isExactActive }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (__props.custom) {
              ssrRenderSlot(_ctx.$slots, "default", {
                ..._ctx.$attrs,
                ...__props.exact && isExactActive ? { "aria-current": props.ariaCurrentValue } : {},
                as: __props.as,
                type: __props.type,
                disabled: __props.disabled,
                href,
                navigate,
                rel,
                target,
                isExternal,
                active: isLinkActive({ route: linkRoute, isActive, isExactActive })
              }, null, _push2, _parent2, _scopeId);
            } else {
              _push2(ssrRenderComponent(_sfc_main$b, mergeProps({
                ..._ctx.$attrs,
                ...__props.exact && isExactActive ? { "aria-current": props.ariaCurrentValue } : {},
                as: __props.as,
                type: __props.type,
                disabled: __props.disabled,
                href,
                navigate,
                rel,
                target,
                isExternal
              }, {
                class: resolveLinkClass({ route: linkRoute, isActive, isExactActive })
              }), {
                default: withCtx((_, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    ssrRenderSlot(_ctx.$slots, "default", {
                      active: isLinkActive({ route: linkRoute, isActive, isExactActive })
                    }, null, _push3, _parent3, _scopeId2);
                  } else {
                    return [
                      renderSlot(_ctx.$slots, "default", {
                        active: isLinkActive({ route: linkRoute, isActive, isExactActive })
                      })
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            }
          } else {
            return [
              __props.custom ? renderSlot(_ctx.$slots, "default", mergeProps({ key: 0 }, {
                ..._ctx.$attrs,
                ...__props.exact && isExactActive ? { "aria-current": props.ariaCurrentValue } : {},
                as: __props.as,
                type: __props.type,
                disabled: __props.disabled,
                href,
                navigate,
                rel,
                target,
                isExternal,
                active: isLinkActive({ route: linkRoute, isActive, isExactActive })
              })) : (openBlock(), createBlock(_sfc_main$b, mergeProps({ key: 1 }, {
                ..._ctx.$attrs,
                ...__props.exact && isExactActive ? { "aria-current": props.ariaCurrentValue } : {},
                as: __props.as,
                type: __props.type,
                disabled: __props.disabled,
                href,
                navigate,
                rel,
                target,
                isExternal
              }, {
                class: resolveLinkClass({ route: linkRoute, isActive, isExactActive })
              }), {
                default: withCtx(() => [
                  renderSlot(_ctx.$slots, "default", {
                    active: isLinkActive({ route: linkRoute, isActive, isExactActive })
                  })
                ]),
                _: 2
              }, 1040, ["class"]))
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
});
const _sfc_setup$a = _sfc_main$a.setup;
_sfc_main$a.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/@nuxt/ui/dist/runtime/components/Link.vue");
  return _sfc_setup$a ? _sfc_setup$a(props, ctx) : void 0;
};
const theme$4 = {
  "slots": {
    "base": [
      "rounded-md font-medium inline-flex items-center disabled:cursor-not-allowed aria-disabled:cursor-not-allowed disabled:opacity-75 aria-disabled:opacity-75",
      "transition-colors"
    ],
    "label": "truncate",
    "leadingIcon": "shrink-0",
    "leadingAvatar": "shrink-0",
    "leadingAvatarSize": "",
    "trailingIcon": "shrink-0"
  },
  "variants": {
    "fieldGroup": {
      "horizontal": "not-only:first:rounded-e-none not-only:last:rounded-s-none not-last:not-first:rounded-none focus-visible:z-[1]",
      "vertical": "not-only:first:rounded-b-none not-only:last:rounded-t-none not-last:not-first:rounded-none focus-visible:z-[1]"
    },
    "color": {
      "primary": "",
      "secondary": "",
      "success": "",
      "info": "",
      "warning": "",
      "error": "",
      "neutral": ""
    },
    "variant": {
      "solid": "",
      "outline": "",
      "soft": "",
      "subtle": "",
      "ghost": "",
      "link": ""
    },
    "size": {
      "xs": {
        "base": "px-2 py-1 text-xs gap-1",
        "leadingIcon": "size-4",
        "leadingAvatarSize": "3xs",
        "trailingIcon": "size-4"
      },
      "sm": {
        "base": "px-2.5 py-1.5 text-xs gap-1.5",
        "leadingIcon": "size-4",
        "leadingAvatarSize": "3xs",
        "trailingIcon": "size-4"
      },
      "md": {
        "base": "px-2.5 py-1.5 text-sm gap-1.5",
        "leadingIcon": "size-5",
        "leadingAvatarSize": "2xs",
        "trailingIcon": "size-5"
      },
      "lg": {
        "base": "px-3 py-2 text-sm gap-2",
        "leadingIcon": "size-5",
        "leadingAvatarSize": "2xs",
        "trailingIcon": "size-5"
      },
      "xl": {
        "base": "px-3 py-2 text-base gap-2",
        "leadingIcon": "size-6",
        "leadingAvatarSize": "xs",
        "trailingIcon": "size-6"
      }
    },
    "block": {
      "true": {
        "base": "w-full justify-center",
        "trailingIcon": "ms-auto"
      }
    },
    "square": {
      "true": ""
    },
    "leading": {
      "true": ""
    },
    "trailing": {
      "true": ""
    },
    "loading": {
      "true": ""
    },
    "active": {
      "true": {
        "base": ""
      },
      "false": {
        "base": ""
      }
    }
  },
  "compoundVariants": [
    {
      "color": "primary",
      "variant": "solid",
      "class": "text-inverted bg-primary hover:bg-primary/75 active:bg-primary/75 disabled:bg-primary aria-disabled:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    },
    {
      "color": "secondary",
      "variant": "solid",
      "class": "text-inverted bg-secondary hover:bg-secondary/75 active:bg-secondary/75 disabled:bg-secondary aria-disabled:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
    },
    {
      "color": "success",
      "variant": "solid",
      "class": "text-inverted bg-success hover:bg-success/75 active:bg-success/75 disabled:bg-success aria-disabled:bg-success focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success"
    },
    {
      "color": "info",
      "variant": "solid",
      "class": "text-inverted bg-info hover:bg-info/75 active:bg-info/75 disabled:bg-info aria-disabled:bg-info focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-info"
    },
    {
      "color": "warning",
      "variant": "solid",
      "class": "text-inverted bg-warning hover:bg-warning/75 active:bg-warning/75 disabled:bg-warning aria-disabled:bg-warning focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warning"
    },
    {
      "color": "error",
      "variant": "solid",
      "class": "text-inverted bg-error hover:bg-error/75 active:bg-error/75 disabled:bg-error aria-disabled:bg-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-error"
    },
    {
      "color": "primary",
      "variant": "outline",
      "class": "ring ring-inset ring-primary/50 text-primary hover:bg-primary/10 active:bg-primary/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    },
    {
      "color": "secondary",
      "variant": "outline",
      "class": "ring ring-inset ring-secondary/50 text-secondary hover:bg-secondary/10 active:bg-secondary/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
    },
    {
      "color": "success",
      "variant": "outline",
      "class": "ring ring-inset ring-success/50 text-success hover:bg-success/10 active:bg-success/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-success"
    },
    {
      "color": "info",
      "variant": "outline",
      "class": "ring ring-inset ring-info/50 text-info hover:bg-info/10 active:bg-info/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-info"
    },
    {
      "color": "warning",
      "variant": "outline",
      "class": "ring ring-inset ring-warning/50 text-warning hover:bg-warning/10 active:bg-warning/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-warning"
    },
    {
      "color": "error",
      "variant": "outline",
      "class": "ring ring-inset ring-error/50 text-error hover:bg-error/10 active:bg-error/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-error"
    },
    {
      "color": "primary",
      "variant": "soft",
      "class": "text-primary bg-primary/10 hover:bg-primary/15 active:bg-primary/15 focus:outline-none focus-visible:bg-primary/15 disabled:bg-primary/10 aria-disabled:bg-primary/10"
    },
    {
      "color": "secondary",
      "variant": "soft",
      "class": "text-secondary bg-secondary/10 hover:bg-secondary/15 active:bg-secondary/15 focus:outline-none focus-visible:bg-secondary/15 disabled:bg-secondary/10 aria-disabled:bg-secondary/10"
    },
    {
      "color": "success",
      "variant": "soft",
      "class": "text-success bg-success/10 hover:bg-success/15 active:bg-success/15 focus:outline-none focus-visible:bg-success/15 disabled:bg-success/10 aria-disabled:bg-success/10"
    },
    {
      "color": "info",
      "variant": "soft",
      "class": "text-info bg-info/10 hover:bg-info/15 active:bg-info/15 focus:outline-none focus-visible:bg-info/15 disabled:bg-info/10 aria-disabled:bg-info/10"
    },
    {
      "color": "warning",
      "variant": "soft",
      "class": "text-warning bg-warning/10 hover:bg-warning/15 active:bg-warning/15 focus:outline-none focus-visible:bg-warning/15 disabled:bg-warning/10 aria-disabled:bg-warning/10"
    },
    {
      "color": "error",
      "variant": "soft",
      "class": "text-error bg-error/10 hover:bg-error/15 active:bg-error/15 focus:outline-none focus-visible:bg-error/15 disabled:bg-error/10 aria-disabled:bg-error/10"
    },
    {
      "color": "primary",
      "variant": "subtle",
      "class": "text-primary ring ring-inset ring-primary/25 bg-primary/10 hover:bg-primary/15 active:bg-primary/15 disabled:bg-primary/10 aria-disabled:bg-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    },
    {
      "color": "secondary",
      "variant": "subtle",
      "class": "text-secondary ring ring-inset ring-secondary/25 bg-secondary/10 hover:bg-secondary/15 active:bg-secondary/15 disabled:bg-secondary/10 aria-disabled:bg-secondary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
    },
    {
      "color": "success",
      "variant": "subtle",
      "class": "text-success ring ring-inset ring-success/25 bg-success/10 hover:bg-success/15 active:bg-success/15 disabled:bg-success/10 aria-disabled:bg-success/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-success"
    },
    {
      "color": "info",
      "variant": "subtle",
      "class": "text-info ring ring-inset ring-info/25 bg-info/10 hover:bg-info/15 active:bg-info/15 disabled:bg-info/10 aria-disabled:bg-info/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-info"
    },
    {
      "color": "warning",
      "variant": "subtle",
      "class": "text-warning ring ring-inset ring-warning/25 bg-warning/10 hover:bg-warning/15 active:bg-warning/15 disabled:bg-warning/10 aria-disabled:bg-warning/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-warning"
    },
    {
      "color": "error",
      "variant": "subtle",
      "class": "text-error ring ring-inset ring-error/25 bg-error/10 hover:bg-error/15 active:bg-error/15 disabled:bg-error/10 aria-disabled:bg-error/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-error"
    },
    {
      "color": "primary",
      "variant": "ghost",
      "class": "text-primary hover:bg-primary/10 active:bg-primary/10 focus:outline-none focus-visible:bg-primary/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent"
    },
    {
      "color": "secondary",
      "variant": "ghost",
      "class": "text-secondary hover:bg-secondary/10 active:bg-secondary/10 focus:outline-none focus-visible:bg-secondary/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent"
    },
    {
      "color": "success",
      "variant": "ghost",
      "class": "text-success hover:bg-success/10 active:bg-success/10 focus:outline-none focus-visible:bg-success/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent"
    },
    {
      "color": "info",
      "variant": "ghost",
      "class": "text-info hover:bg-info/10 active:bg-info/10 focus:outline-none focus-visible:bg-info/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent"
    },
    {
      "color": "warning",
      "variant": "ghost",
      "class": "text-warning hover:bg-warning/10 active:bg-warning/10 focus:outline-none focus-visible:bg-warning/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent"
    },
    {
      "color": "error",
      "variant": "ghost",
      "class": "text-error hover:bg-error/10 active:bg-error/10 focus:outline-none focus-visible:bg-error/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent"
    },
    {
      "color": "primary",
      "variant": "link",
      "class": "text-primary hover:text-primary/75 active:text-primary/75 disabled:text-primary aria-disabled:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
    },
    {
      "color": "secondary",
      "variant": "link",
      "class": "text-secondary hover:text-secondary/75 active:text-secondary/75 disabled:text-secondary aria-disabled:text-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary"
    },
    {
      "color": "success",
      "variant": "link",
      "class": "text-success hover:text-success/75 active:text-success/75 disabled:text-success aria-disabled:text-success focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-success"
    },
    {
      "color": "info",
      "variant": "link",
      "class": "text-info hover:text-info/75 active:text-info/75 disabled:text-info aria-disabled:text-info focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-info"
    },
    {
      "color": "warning",
      "variant": "link",
      "class": "text-warning hover:text-warning/75 active:text-warning/75 disabled:text-warning aria-disabled:text-warning focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-warning"
    },
    {
      "color": "error",
      "variant": "link",
      "class": "text-error hover:text-error/75 active:text-error/75 disabled:text-error aria-disabled:text-error focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-error"
    },
    {
      "color": "neutral",
      "variant": "solid",
      "class": "text-inverted bg-inverted hover:bg-inverted/90 active:bg-inverted/90 disabled:bg-inverted aria-disabled:bg-inverted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverted"
    },
    {
      "color": "neutral",
      "variant": "outline",
      "class": "ring ring-inset ring-accented text-default bg-default hover:bg-elevated active:bg-elevated disabled:bg-default aria-disabled:bg-default focus:outline-none focus-visible:ring-2 focus-visible:ring-inverted"
    },
    {
      "color": "neutral",
      "variant": "soft",
      "class": "text-default bg-elevated hover:bg-accented/75 active:bg-accented/75 focus:outline-none focus-visible:bg-accented/75 disabled:bg-elevated aria-disabled:bg-elevated"
    },
    {
      "color": "neutral",
      "variant": "subtle",
      "class": "ring ring-inset ring-accented text-default bg-elevated hover:bg-accented/75 active:bg-accented/75 disabled:bg-elevated aria-disabled:bg-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-inverted"
    },
    {
      "color": "neutral",
      "variant": "ghost",
      "class": "text-default hover:bg-elevated active:bg-elevated focus:outline-none focus-visible:bg-elevated hover:disabled:bg-transparent dark:hover:disabled:bg-transparent hover:aria-disabled:bg-transparent dark:hover:aria-disabled:bg-transparent"
    },
    {
      "color": "neutral",
      "variant": "link",
      "class": "text-muted hover:text-default active:text-default disabled:text-muted aria-disabled:text-muted focus:outline-none focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-inverted"
    },
    {
      "size": "xs",
      "square": true,
      "class": "p-1"
    },
    {
      "size": "sm",
      "square": true,
      "class": "p-1.5"
    },
    {
      "size": "md",
      "square": true,
      "class": "p-1.5"
    },
    {
      "size": "lg",
      "square": true,
      "class": "p-2"
    },
    {
      "size": "xl",
      "square": true,
      "class": "p-2"
    },
    {
      "loading": true,
      "leading": true,
      "class": {
        "leadingIcon": "animate-spin"
      }
    },
    {
      "loading": true,
      "leading": false,
      "trailing": true,
      "class": {
        "trailingIcon": "animate-spin"
      }
    }
  ],
  "defaultVariants": {
    "color": "primary",
    "variant": "solid",
    "size": "md"
  }
};
const _sfc_main$9 = {
  __name: "UButton",
  __ssrInlineRender: true,
  props: {
    label: { type: String, required: false },
    color: { type: null, required: false },
    activeColor: { type: null, required: false },
    variant: { type: null, required: false },
    activeVariant: { type: null, required: false },
    size: { type: null, required: false },
    square: { type: Boolean, required: false },
    block: { type: Boolean, required: false },
    loadingAuto: { type: Boolean, required: false },
    onClick: { type: [Function, Array], required: false },
    class: { type: null, required: false },
    ui: { type: null, required: false },
    icon: { type: [String, Object], required: false },
    avatar: { type: Object, required: false },
    leading: { type: Boolean, required: false },
    leadingIcon: { type: [String, Object], required: false },
    trailing: { type: Boolean, required: false },
    trailingIcon: { type: [String, Object], required: false },
    loading: { type: Boolean, required: false },
    loadingIcon: { type: [String, Object], required: false },
    as: { type: null, required: false },
    type: { type: null, required: false },
    disabled: { type: Boolean, required: false },
    active: { type: Boolean, required: false },
    exact: { type: Boolean, required: false },
    exactQuery: { type: [Boolean, String], required: false },
    exactHash: { type: Boolean, required: false },
    inactiveClass: { type: String, required: false },
    to: { type: null, required: false },
    href: { type: null, required: false },
    external: { type: Boolean, required: false },
    target: { type: [String, Object, null], required: false },
    rel: { type: [String, Object, null], required: false },
    noRel: { type: Boolean, required: false },
    prefetchedClass: { type: String, required: false },
    prefetch: { type: Boolean, required: false },
    prefetchOn: { type: [String, Object], required: false },
    noPrefetch: { type: Boolean, required: false },
    activeClass: { type: String, required: false },
    exactActiveClass: { type: String, required: false },
    ariaCurrentValue: { type: String, required: false },
    viewTransition: { type: Boolean, required: false },
    replace: { type: Boolean, required: false }
  },
  setup(__props) {
    const props = __props;
    const slots = useSlots();
    const appConfig2 = useAppConfig();
    const { orientation, size: buttonSize } = useFieldGroup(props);
    const linkProps = useForwardProps(pickLinkProps(props));
    const loadingAutoState = ref(false);
    const formLoading = inject(formLoadingInjectionKey, void 0);
    async function onClickWrapper(event) {
      loadingAutoState.value = true;
      const callbacks = Array.isArray(props.onClick) ? props.onClick : [props.onClick];
      try {
        await Promise.all(callbacks.map((fn) => fn?.(event)));
      } finally {
        loadingAutoState.value = false;
      }
    }
    const isLoading = computed(() => {
      return props.loading || props.loadingAuto && (loadingAutoState.value || formLoading?.value && props.type === "submit");
    });
    const { isLeading, isTrailing, leadingIconName, trailingIconName } = useComponentIcons(
      computed(() => ({ ...props, loading: isLoading.value }))
    );
    const ui = computed(() => tv({
      extend: tv(theme$4),
      ...defu({
        variants: {
          active: {
            true: {
              base: mergeClasses(appConfig2.ui?.button?.variants?.active?.true?.base, props.activeClass)
            },
            false: {
              base: mergeClasses(appConfig2.ui?.button?.variants?.active?.false?.base, props.inactiveClass)
            }
          }
        }
      }, appConfig2.ui?.button || {})
    })({
      color: props.color,
      variant: props.variant,
      size: buttonSize.value,
      loading: isLoading.value,
      block: props.block,
      square: props.square || !slots.default && !props.label,
      leading: isLeading.value,
      trailing: isTrailing.value,
      fieldGroup: orientation.value
    }));
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$a, mergeProps({
        type: __props.type,
        disabled: __props.disabled || isLoading.value
      }, unref(omit)(unref(linkProps), ["type", "disabled", "onClick"]), { custom: "" }, _attrs), {
        default: withCtx(({ active, ...slotProps }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$b, mergeProps(slotProps, {
              class: ui.value.base({
                class: [props.ui?.base, props.class],
                active,
                ...active && __props.activeVariant ? { variant: __props.activeVariant } : {},
                ...active && __props.activeColor ? { color: __props.activeColor } : {}
              }),
              onClick: onClickWrapper
            }), {
              default: withCtx((_, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  ssrRenderSlot(_ctx.$slots, "leading", {}, () => {
                    if (unref(isLeading) && unref(leadingIconName)) {
                      _push3(ssrRenderComponent(_sfc_main$e, {
                        name: unref(leadingIconName),
                        class: ui.value.leadingIcon({ class: props.ui?.leadingIcon, active })
                      }, null, _parent3, _scopeId2));
                    } else if (!!__props.avatar) {
                      _push3(ssrRenderComponent(_sfc_main$c, mergeProps({
                        size: props.ui?.leadingAvatarSize || ui.value.leadingAvatarSize()
                      }, __props.avatar, {
                        class: ui.value.leadingAvatar({ class: props.ui?.leadingAvatar, active })
                      }), null, _parent3, _scopeId2));
                    } else {
                      _push3(`<!---->`);
                    }
                  }, _push3, _parent3, _scopeId2);
                  ssrRenderSlot(_ctx.$slots, "default", {}, () => {
                    if (__props.label !== void 0 && __props.label !== null) {
                      _push3(`<span class="${ssrRenderClass(ui.value.label({ class: props.ui?.label, active }))}"${_scopeId2}>${ssrInterpolate(__props.label)}</span>`);
                    } else {
                      _push3(`<!---->`);
                    }
                  }, _push3, _parent3, _scopeId2);
                  ssrRenderSlot(_ctx.$slots, "trailing", {}, () => {
                    if (unref(isTrailing) && unref(trailingIconName)) {
                      _push3(ssrRenderComponent(_sfc_main$e, {
                        name: unref(trailingIconName),
                        class: ui.value.trailingIcon({ class: props.ui?.trailingIcon, active })
                      }, null, _parent3, _scopeId2));
                    } else {
                      _push3(`<!---->`);
                    }
                  }, _push3, _parent3, _scopeId2);
                } else {
                  return [
                    renderSlot(_ctx.$slots, "leading", {}, () => [
                      unref(isLeading) && unref(leadingIconName) ? (openBlock(), createBlock(_sfc_main$e, {
                        key: 0,
                        name: unref(leadingIconName),
                        class: ui.value.leadingIcon({ class: props.ui?.leadingIcon, active })
                      }, null, 8, ["name", "class"])) : !!__props.avatar ? (openBlock(), createBlock(_sfc_main$c, mergeProps({
                        key: 1,
                        size: props.ui?.leadingAvatarSize || ui.value.leadingAvatarSize()
                      }, __props.avatar, {
                        class: ui.value.leadingAvatar({ class: props.ui?.leadingAvatar, active })
                      }), null, 16, ["size", "class"])) : createCommentVNode("", true)
                    ]),
                    renderSlot(_ctx.$slots, "default", {}, () => [
                      __props.label !== void 0 && __props.label !== null ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: ui.value.label({ class: props.ui?.label, active })
                      }, toDisplayString(__props.label), 3)) : createCommentVNode("", true)
                    ]),
                    renderSlot(_ctx.$slots, "trailing", {}, () => [
                      unref(isTrailing) && unref(trailingIconName) ? (openBlock(), createBlock(_sfc_main$e, {
                        key: 0,
                        name: unref(trailingIconName),
                        class: ui.value.trailingIcon({ class: props.ui?.trailingIcon, active })
                      }, null, 8, ["name", "class"])) : createCommentVNode("", true)
                    ])
                  ];
                }
              }),
              _: 2
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$b, mergeProps(slotProps, {
                class: ui.value.base({
                  class: [props.ui?.base, props.class],
                  active,
                  ...active && __props.activeVariant ? { variant: __props.activeVariant } : {},
                  ...active && __props.activeColor ? { color: __props.activeColor } : {}
                }),
                onClick: onClickWrapper
              }), {
                default: withCtx(() => [
                  renderSlot(_ctx.$slots, "leading", {}, () => [
                    unref(isLeading) && unref(leadingIconName) ? (openBlock(), createBlock(_sfc_main$e, {
                      key: 0,
                      name: unref(leadingIconName),
                      class: ui.value.leadingIcon({ class: props.ui?.leadingIcon, active })
                    }, null, 8, ["name", "class"])) : !!__props.avatar ? (openBlock(), createBlock(_sfc_main$c, mergeProps({
                      key: 1,
                      size: props.ui?.leadingAvatarSize || ui.value.leadingAvatarSize()
                    }, __props.avatar, {
                      class: ui.value.leadingAvatar({ class: props.ui?.leadingAvatar, active })
                    }), null, 16, ["size", "class"])) : createCommentVNode("", true)
                  ]),
                  renderSlot(_ctx.$slots, "default", {}, () => [
                    __props.label !== void 0 && __props.label !== null ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: ui.value.label({ class: props.ui?.label, active })
                    }, toDisplayString(__props.label), 3)) : createCommentVNode("", true)
                  ]),
                  renderSlot(_ctx.$slots, "trailing", {}, () => [
                    unref(isTrailing) && unref(trailingIconName) ? (openBlock(), createBlock(_sfc_main$e, {
                      key: 0,
                      name: unref(trailingIconName),
                      class: ui.value.trailingIcon({ class: props.ui?.trailingIcon, active })
                    }, null, 8, ["name", "class"])) : createCommentVNode("", true)
                  ])
                ]),
                _: 2
              }, 1040, ["class"])
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
};
const _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/@nuxt/ui/dist/runtime/components/Button.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
const _imports_0 = publicAssetsURL("/logo.png");
const _sfc_main$8 = {
  __name: "AppHeader",
  __ssrInlineRender: true,
  props: {
    showAdminButton: {
      type: Boolean,
      default: false
    },
    isAdminView: {
      type: Boolean,
      default: false
    }
  },
  emits: ["admin-click", "back-click"],
  setup(__props) {
    const mobileMenuOpen = ref(false);
    const handleMobileAction = (action) => {
      if (action === "admin") {
        $emit("admin-click");
      } else if (action === "back") {
        $emit("back-click");
      }
      mobileMenuOpen.value = false;
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UButton = _sfc_main$9;
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "bg-white shadow-sm border-b border-charity-green-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95" }, _attrs))}><div class="container-responsive py-4"><div class="flex items-center justify-between"><div class="flex items-center space-x-4"><div class="flex-shrink-0"><img${ssrRenderAttr("src", _imports_0)} alt="Hand of Giving Logo" class="h-12 w-12 object-contain"></div><div class="min-w-0 flex-1"><h1 class="text-xl font-bold text-charity-green-700 truncate"> Hand of Giving </h1><p class="text-sm text-gray-600 hidden sm:block truncate">${ssrInterpolate(__props.isAdminView ? "Admin Dashboard" : "Relief Program Application")}</p></div></div><div class="hidden md:flex items-center space-x-4">`);
      if (__props.isAdminView) {
        _push(ssrRenderComponent(_component_UButton, {
          onClick: ($event) => _ctx.$emit("back-click"),
          variant: "outline",
          class: "btn-charity-secondary"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Back to Form `);
            } else {
              return [
                createTextVNode(" Back to Form ")
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<div class="flex items-center space-x-4">`);
        if (__props.showAdminButton) {
          _push(ssrRenderComponent(_component_UButton, {
            onClick: ($event) => _ctx.$emit("admin-click"),
            variant: "outline",
            class: "btn-charity-secondary"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Admin Dashboard `);
              } else {
                return [
                  createTextVNode(" Admin Dashboard ")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-full"><div class="w-4 h-4 text-red-500">❤️</div><span class="font-medium">Making a difference together</span></div></div>`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_component_UButton, {
        variant: "ghost",
        size: "sm",
        class: "md:hidden p-2 hover:bg-charity-green-50 transition-colors duration-200",
        onClick: ($event) => mobileMenuOpen.value = !unref(mobileMenuOpen)
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="h-5 w-5 text-charity-green-600"${_scopeId}>${ssrInterpolate(unref(mobileMenuOpen) ? "✕" : "☰")}</div>`);
          } else {
            return [
              createVNode("div", { class: "h-5 w-5 text-charity-green-600" }, toDisplayString(unref(mobileMenuOpen) ? "✕" : "☰"), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (unref(mobileMenuOpen)) {
        _push(`<div class="md:hidden mt-4 pt-4 border-t border-charity-green-100 animate-slide-up"><div class="space-y-3">`);
        if (__props.isAdminView) {
          _push(ssrRenderComponent(_component_UButton, {
            onClick: ($event) => handleMobileAction("back"),
            variant: "outline",
            class: "w-full btn-charity-secondary"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Back to Form `);
              } else {
                return [
                  createTextVNode(" Back to Form ")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<div class="space-y-3">`);
          if (__props.showAdminButton) {
            _push(ssrRenderComponent(_component_UButton, {
              onClick: ($event) => handleMobileAction("admin"),
              variant: "outline",
              class: "w-full btn-charity-secondary"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(` Admin Dashboard `);
                } else {
                  return [
                    createTextVNode(" Admin Dashboard ")
                  ];
                }
              }),
              _: 1
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="flex items-center justify-center space-x-2 text-sm text-gray-600 bg-gray-50 px-4 py-3 rounded-lg"><div class="w-4 h-4 text-red-500">❤️</div><span class="font-medium">Making a difference together</span></div></div>`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></header>`);
    };
  }
};
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppHeader.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const theme$3 = {
  "slots": {
    "root": "rounded-lg overflow-hidden",
    "header": "p-4 sm:px-6",
    "body": "p-4 sm:p-6",
    "footer": "p-4 sm:px-6"
  },
  "variants": {
    "variant": {
      "solid": {
        "root": "bg-inverted text-inverted"
      },
      "outline": {
        "root": "bg-default ring ring-default divide-y divide-default"
      },
      "soft": {
        "root": "bg-elevated/50 divide-y divide-default"
      },
      "subtle": {
        "root": "bg-elevated/50 ring ring-default divide-y divide-default"
      }
    }
  },
  "defaultVariants": {
    "variant": "outline"
  }
};
const _sfc_main$7 = {
  __name: "UCard",
  __ssrInlineRender: true,
  props: {
    as: { type: null, required: false },
    variant: { type: null, required: false },
    class: { type: null, required: false },
    ui: { type: null, required: false }
  },
  setup(__props) {
    const props = __props;
    const slots = useSlots();
    const appConfig2 = useAppConfig();
    const ui = computed(() => tv({ extend: tv(theme$3), ...appConfig2.ui?.card || {} })({
      variant: props.variant
    }));
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Primitive), mergeProps({
        as: __props.as,
        class: ui.value.root({ class: [props.ui?.root, props.class] })
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (!!slots.header) {
              _push2(`<div class="${ssrRenderClass(ui.value.header({ class: props.ui?.header }))}"${_scopeId}>`);
              ssrRenderSlot(_ctx.$slots, "header", {}, null, _push2, _parent2, _scopeId);
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (!!slots.default) {
              _push2(`<div class="${ssrRenderClass(ui.value.body({ class: props.ui?.body }))}"${_scopeId}>`);
              ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (!!slots.footer) {
              _push2(`<div class="${ssrRenderClass(ui.value.footer({ class: props.ui?.footer }))}"${_scopeId}>`);
              ssrRenderSlot(_ctx.$slots, "footer", {}, null, _push2, _parent2, _scopeId);
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              !!slots.header ? (openBlock(), createBlock("div", {
                key: 0,
                class: ui.value.header({ class: props.ui?.header })
              }, [
                renderSlot(_ctx.$slots, "header")
              ], 2)) : createCommentVNode("", true),
              !!slots.default ? (openBlock(), createBlock("div", {
                key: 1,
                class: ui.value.body({ class: props.ui?.body })
              }, [
                renderSlot(_ctx.$slots, "default")
              ], 2)) : createCommentVNode("", true),
              !!slots.footer ? (openBlock(), createBlock("div", {
                key: 2,
                class: ui.value.footer({ class: props.ui?.footer })
              }, [
                renderSlot(_ctx.$slots, "footer")
              ], 2)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
};
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/@nuxt/ui/dist/runtime/components/Card.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
function buildTranslator(locale) {
  return (path, option) => translate(path, option, unref(locale));
}
function translate(path, option, locale) {
  const prop = get(locale, `messages.${path}`, path);
  return prop.replace(
    /\{(\w+)\}/g,
    (_, key) => `${option?.[key] ?? `{${key}}`}`
  );
}
function buildLocaleContext(locale) {
  const lang = computed(() => unref(locale).name);
  const code = computed(() => unref(locale).code);
  const dir = computed(() => unref(locale).dir);
  const localeRef = isRef(locale) ? locale : ref(locale);
  return {
    lang,
    code,
    dir,
    locale: localeRef,
    t: buildTranslator(locale)
  };
}
// @__NO_SIDE_EFFECTS__
function defineLocale(options) {
  return defu(options, { dir: "ltr" });
}
const en = /* @__PURE__ */ defineLocale({
  name: "English",
  code: "en",
  messages: {
    alert: {
      close: "Close"
    },
    authForm: {
      hidePassword: "Hide password",
      showPassword: "Show password",
      submit: "Continue"
    },
    banner: {
      close: "Close"
    },
    calendar: {
      nextMonth: "Next month",
      nextYear: "Next year",
      prevMonth: "Previous month",
      prevYear: "Previous year"
    },
    carousel: {
      dots: "Choose slide to display",
      goto: "Go to slide {slide}",
      next: "Next",
      prev: "Prev"
    },
    chatPrompt: {
      placeholder: "Type your message here..."
    },
    chatPromptSubmit: {
      label: "Send prompt"
    },
    colorMode: {
      dark: "Dark",
      light: "Light",
      switchToDark: "Switch to dark mode",
      switchToLight: "Switch to light mode",
      system: "System"
    },
    commandPalette: {
      back: "Back",
      close: "Close",
      noData: "No data",
      noMatch: "No matching data",
      placeholder: "Type a command or search..."
    },
    contentSearch: {
      links: "Links",
      theme: "Theme"
    },
    contentSearchButton: {
      label: "Search..."
    },
    contentToc: {
      title: "On this page"
    },
    dashboardSearch: {
      theme: "Theme"
    },
    dashboardSearchButton: {
      label: "Search..."
    },
    dashboardSidebarCollapse: {
      collapse: "Collapse sidebar",
      expand: "Expand sidebar"
    },
    dashboardSidebarToggle: {
      close: "Close sidebar",
      open: "Open sidebar"
    },
    error: {
      clear: "Back to home"
    },
    fileUpload: {
      removeFile: "Remove {filename}"
    },
    header: {
      close: "Close menu",
      open: "Open menu"
    },
    inputMenu: {
      create: 'Create "{label}"',
      noData: "No data",
      noMatch: "No matching data"
    },
    inputNumber: {
      decrement: "Decrement",
      increment: "Increment"
    },
    modal: {
      close: "Close"
    },
    pricingTable: {
      caption: "Pricing plan comparison"
    },
    prose: {
      codeCollapse: {
        closeText: "Collapse",
        name: "code",
        openText: "Expand"
      },
      collapsible: {
        closeText: "Hide",
        name: "properties",
        openText: "Show"
      },
      pre: {
        copy: "Copy code to clipboard"
      }
    },
    selectMenu: {
      create: 'Create "{label}"',
      noData: "No data",
      noMatch: "No matching data",
      search: "Search..."
    },
    slideover: {
      close: "Close"
    },
    table: {
      noData: "No data"
    },
    toast: {
      close: "Close"
    }
  }
});
const localeContextInjectionKey = Symbol.for("nuxt-ui.locale-context");
const _useLocale = (localeOverrides) => {
  const locale = localeOverrides || toRef$1(inject(localeContextInjectionKey, en));
  return buildLocaleContext(computed(() => locale.value || en));
};
const useLocale = _useLocale;
const theme$2 = {
  "slots": {
    "root": "relative overflow-hidden w-full rounded-lg p-4 flex gap-2.5",
    "wrapper": "min-w-0 flex-1 flex flex-col",
    "title": "text-sm font-medium",
    "description": "text-sm opacity-90",
    "icon": "shrink-0 size-5",
    "avatar": "shrink-0",
    "avatarSize": "2xl",
    "actions": "flex flex-wrap gap-1.5 shrink-0",
    "close": "p-0"
  },
  "variants": {
    "color": {
      "primary": "",
      "secondary": "",
      "success": "",
      "info": "",
      "warning": "",
      "error": "",
      "neutral": ""
    },
    "variant": {
      "solid": "",
      "outline": "",
      "soft": "",
      "subtle": ""
    },
    "orientation": {
      "horizontal": {
        "root": "items-center",
        "actions": "items-center"
      },
      "vertical": {
        "root": "items-start",
        "actions": "items-start mt-2.5"
      }
    },
    "title": {
      "true": {
        "description": "mt-1"
      }
    }
  },
  "compoundVariants": [
    {
      "color": "primary",
      "variant": "solid",
      "class": {
        "root": "bg-primary text-inverted"
      }
    },
    {
      "color": "secondary",
      "variant": "solid",
      "class": {
        "root": "bg-secondary text-inverted"
      }
    },
    {
      "color": "success",
      "variant": "solid",
      "class": {
        "root": "bg-success text-inverted"
      }
    },
    {
      "color": "info",
      "variant": "solid",
      "class": {
        "root": "bg-info text-inverted"
      }
    },
    {
      "color": "warning",
      "variant": "solid",
      "class": {
        "root": "bg-warning text-inverted"
      }
    },
    {
      "color": "error",
      "variant": "solid",
      "class": {
        "root": "bg-error text-inverted"
      }
    },
    {
      "color": "primary",
      "variant": "outline",
      "class": {
        "root": "text-primary ring ring-inset ring-primary/25"
      }
    },
    {
      "color": "secondary",
      "variant": "outline",
      "class": {
        "root": "text-secondary ring ring-inset ring-secondary/25"
      }
    },
    {
      "color": "success",
      "variant": "outline",
      "class": {
        "root": "text-success ring ring-inset ring-success/25"
      }
    },
    {
      "color": "info",
      "variant": "outline",
      "class": {
        "root": "text-info ring ring-inset ring-info/25"
      }
    },
    {
      "color": "warning",
      "variant": "outline",
      "class": {
        "root": "text-warning ring ring-inset ring-warning/25"
      }
    },
    {
      "color": "error",
      "variant": "outline",
      "class": {
        "root": "text-error ring ring-inset ring-error/25"
      }
    },
    {
      "color": "primary",
      "variant": "soft",
      "class": {
        "root": "bg-primary/10 text-primary"
      }
    },
    {
      "color": "secondary",
      "variant": "soft",
      "class": {
        "root": "bg-secondary/10 text-secondary"
      }
    },
    {
      "color": "success",
      "variant": "soft",
      "class": {
        "root": "bg-success/10 text-success"
      }
    },
    {
      "color": "info",
      "variant": "soft",
      "class": {
        "root": "bg-info/10 text-info"
      }
    },
    {
      "color": "warning",
      "variant": "soft",
      "class": {
        "root": "bg-warning/10 text-warning"
      }
    },
    {
      "color": "error",
      "variant": "soft",
      "class": {
        "root": "bg-error/10 text-error"
      }
    },
    {
      "color": "primary",
      "variant": "subtle",
      "class": {
        "root": "bg-primary/10 text-primary ring ring-inset ring-primary/25"
      }
    },
    {
      "color": "secondary",
      "variant": "subtle",
      "class": {
        "root": "bg-secondary/10 text-secondary ring ring-inset ring-secondary/25"
      }
    },
    {
      "color": "success",
      "variant": "subtle",
      "class": {
        "root": "bg-success/10 text-success ring ring-inset ring-success/25"
      }
    },
    {
      "color": "info",
      "variant": "subtle",
      "class": {
        "root": "bg-info/10 text-info ring ring-inset ring-info/25"
      }
    },
    {
      "color": "warning",
      "variant": "subtle",
      "class": {
        "root": "bg-warning/10 text-warning ring ring-inset ring-warning/25"
      }
    },
    {
      "color": "error",
      "variant": "subtle",
      "class": {
        "root": "bg-error/10 text-error ring ring-inset ring-error/25"
      }
    },
    {
      "color": "neutral",
      "variant": "solid",
      "class": {
        "root": "text-inverted bg-inverted"
      }
    },
    {
      "color": "neutral",
      "variant": "outline",
      "class": {
        "root": "text-highlighted bg-default ring ring-inset ring-default"
      }
    },
    {
      "color": "neutral",
      "variant": "soft",
      "class": {
        "root": "text-highlighted bg-elevated/50"
      }
    },
    {
      "color": "neutral",
      "variant": "subtle",
      "class": {
        "root": "text-highlighted bg-elevated/50 ring ring-inset ring-accented"
      }
    }
  ],
  "defaultVariants": {
    "color": "primary",
    "variant": "solid"
  }
};
const _sfc_main$6 = {
  __name: "UAlert",
  __ssrInlineRender: true,
  props: {
    as: { type: null, required: false },
    title: { type: String, required: false },
    description: { type: String, required: false },
    icon: { type: [String, Object], required: false },
    avatar: { type: Object, required: false },
    color: { type: null, required: false },
    variant: { type: null, required: false },
    orientation: { type: null, required: false, default: "vertical" },
    actions: { type: Array, required: false },
    close: { type: [Boolean, Object], required: false },
    closeIcon: { type: [String, Object], required: false },
    class: { type: null, required: false },
    ui: { type: null, required: false }
  },
  emits: ["update:open"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emits = __emit;
    const slots = useSlots();
    const { t } = useLocale();
    const appConfig2 = useAppConfig();
    const ui = computed(() => tv({ extend: tv(theme$2), ...appConfig2.ui?.alert || {} })({
      color: props.color,
      variant: props.variant,
      orientation: props.orientation,
      title: !!props.title || !!slots.title
    }));
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Primitive), mergeProps({
        as: __props.as,
        "data-orientation": __props.orientation,
        class: ui.value.root({ class: [props.ui?.root, props.class] })
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "leading", {}, () => {
              if (__props.avatar) {
                _push2(ssrRenderComponent(_sfc_main$c, mergeProps({
                  size: props.ui?.avatarSize || ui.value.avatarSize()
                }, __props.avatar, {
                  class: ui.value.avatar({ class: props.ui?.avatar })
                }), null, _parent2, _scopeId));
              } else if (__props.icon) {
                _push2(ssrRenderComponent(_sfc_main$e, {
                  name: __props.icon,
                  class: ui.value.icon({ class: props.ui?.icon })
                }, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
            }, _push2, _parent2, _scopeId);
            _push2(`<div class="${ssrRenderClass(ui.value.wrapper({ class: props.ui?.wrapper }))}"${_scopeId}>`);
            if (__props.title || !!slots.title) {
              _push2(`<div class="${ssrRenderClass(ui.value.title({ class: props.ui?.title }))}"${_scopeId}>`);
              ssrRenderSlot(_ctx.$slots, "title", {}, () => {
                _push2(`${ssrInterpolate(__props.title)}`);
              }, _push2, _parent2, _scopeId);
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.description || !!slots.description) {
              _push2(`<div class="${ssrRenderClass(ui.value.description({ class: props.ui?.description }))}"${_scopeId}>`);
              ssrRenderSlot(_ctx.$slots, "description", {}, () => {
                _push2(`${ssrInterpolate(__props.description)}`);
              }, _push2, _parent2, _scopeId);
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.orientation === "vertical" && (__props.actions?.length || !!slots.actions)) {
              _push2(`<div class="${ssrRenderClass(ui.value.actions({ class: props.ui?.actions }))}"${_scopeId}>`);
              ssrRenderSlot(_ctx.$slots, "actions", {}, () => {
                _push2(`<!--[-->`);
                ssrRenderList(__props.actions, (action, index) => {
                  _push2(ssrRenderComponent(_sfc_main$9, mergeProps({
                    key: index,
                    size: "xs"
                  }, { ref_for: true }, action), null, _parent2, _scopeId));
                });
                _push2(`<!--]-->`);
              }, _push2, _parent2, _scopeId);
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            if (__props.orientation === "horizontal" && (__props.actions?.length || !!slots.actions) || __props.close) {
              _push2(`<div class="${ssrRenderClass(ui.value.actions({ class: props.ui?.actions, orientation: "horizontal" }))}"${_scopeId}>`);
              if (__props.orientation === "horizontal" && (__props.actions?.length || !!slots.actions)) {
                ssrRenderSlot(_ctx.$slots, "actions", {}, () => {
                  _push2(`<!--[-->`);
                  ssrRenderList(__props.actions, (action, index) => {
                    _push2(ssrRenderComponent(_sfc_main$9, mergeProps({
                      key: index,
                      size: "xs"
                    }, { ref_for: true }, action), null, _parent2, _scopeId));
                  });
                  _push2(`<!--]-->`);
                }, _push2, _parent2, _scopeId);
              } else {
                _push2(`<!---->`);
              }
              ssrRenderSlot(_ctx.$slots, "close", { ui: ui.value }, () => {
                if (__props.close) {
                  _push2(ssrRenderComponent(_sfc_main$9, mergeProps({
                    icon: __props.closeIcon || unref(appConfig2).ui.icons.close,
                    color: "neutral",
                    variant: "link",
                    "aria-label": unref(t)("alert.close")
                  }, typeof __props.close === "object" ? __props.close : {}, {
                    class: ui.value.close({ class: props.ui?.close }),
                    onClick: ($event) => emits("update:open", false)
                  }), null, _parent2, _scopeId));
                } else {
                  _push2(`<!---->`);
                }
              }, _push2, _parent2, _scopeId);
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              renderSlot(_ctx.$slots, "leading", {}, () => [
                __props.avatar ? (openBlock(), createBlock(_sfc_main$c, mergeProps({
                  key: 0,
                  size: props.ui?.avatarSize || ui.value.avatarSize()
                }, __props.avatar, {
                  class: ui.value.avatar({ class: props.ui?.avatar })
                }), null, 16, ["size", "class"])) : __props.icon ? (openBlock(), createBlock(_sfc_main$e, {
                  key: 1,
                  name: __props.icon,
                  class: ui.value.icon({ class: props.ui?.icon })
                }, null, 8, ["name", "class"])) : createCommentVNode("", true)
              ]),
              createVNode("div", {
                class: ui.value.wrapper({ class: props.ui?.wrapper })
              }, [
                __props.title || !!slots.title ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: ui.value.title({ class: props.ui?.title })
                }, [
                  renderSlot(_ctx.$slots, "title", {}, () => [
                    createTextVNode(toDisplayString(__props.title), 1)
                  ])
                ], 2)) : createCommentVNode("", true),
                __props.description || !!slots.description ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: ui.value.description({ class: props.ui?.description })
                }, [
                  renderSlot(_ctx.$slots, "description", {}, () => [
                    createTextVNode(toDisplayString(__props.description), 1)
                  ])
                ], 2)) : createCommentVNode("", true),
                __props.orientation === "vertical" && (__props.actions?.length || !!slots.actions) ? (openBlock(), createBlock("div", {
                  key: 2,
                  class: ui.value.actions({ class: props.ui?.actions })
                }, [
                  renderSlot(_ctx.$slots, "actions", {}, () => [
                    (openBlock(true), createBlock(Fragment, null, renderList(__props.actions, (action, index) => {
                      return openBlock(), createBlock(_sfc_main$9, mergeProps({
                        key: index,
                        size: "xs"
                      }, { ref_for: true }, action), null, 16);
                    }), 128))
                  ])
                ], 2)) : createCommentVNode("", true)
              ], 2),
              __props.orientation === "horizontal" && (__props.actions?.length || !!slots.actions) || __props.close ? (openBlock(), createBlock("div", {
                key: 0,
                class: ui.value.actions({ class: props.ui?.actions, orientation: "horizontal" })
              }, [
                __props.orientation === "horizontal" && (__props.actions?.length || !!slots.actions) ? renderSlot(_ctx.$slots, "actions", { key: 0 }, () => [
                  (openBlock(true), createBlock(Fragment, null, renderList(__props.actions, (action, index) => {
                    return openBlock(), createBlock(_sfc_main$9, mergeProps({
                      key: index,
                      size: "xs"
                    }, { ref_for: true }, action), null, 16);
                  }), 128))
                ]) : createCommentVNode("", true),
                renderSlot(_ctx.$slots, "close", { ui: ui.value }, () => [
                  __props.close ? (openBlock(), createBlock(_sfc_main$9, mergeProps({
                    key: 0,
                    icon: __props.closeIcon || unref(appConfig2).ui.icons.close,
                    color: "neutral",
                    variant: "link",
                    "aria-label": unref(t)("alert.close")
                  }, typeof __props.close === "object" ? __props.close : {}, {
                    class: ui.value.close({ class: props.ui?.close }),
                    onClick: ($event) => emits("update:open", false)
                  }), null, 16, ["icon", "aria-label", "class", "onClick"])) : createCommentVNode("", true)
                ])
              ], 2)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
};
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/@nuxt/ui/dist/runtime/components/Alert.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const theme$1 = {
  "slots": {
    "root": "relative inline-flex items-center",
    "base": [
      "w-full rounded-md border-0 appearance-none placeholder:text-dimmed focus:outline-none disabled:cursor-not-allowed disabled:opacity-75",
      "transition-colors"
    ],
    "leading": "absolute inset-y-0 start-0 flex items-center",
    "leadingIcon": "shrink-0 text-dimmed",
    "leadingAvatar": "shrink-0",
    "leadingAvatarSize": "",
    "trailing": "absolute inset-y-0 end-0 flex items-center",
    "trailingIcon": "shrink-0 text-dimmed"
  },
  "variants": {
    "fieldGroup": {
      "horizontal": {
        "root": "group has-focus-visible:z-[1]",
        "base": "group-not-only:group-first:rounded-e-none group-not-only:group-last:rounded-s-none group-not-last:group-not-first:rounded-none"
      },
      "vertical": {
        "root": "group has-focus-visible:z-[1]",
        "base": "group-not-only:group-first:rounded-b-none group-not-only:group-last:rounded-t-none group-not-last:group-not-first:rounded-none"
      }
    },
    "size": {
      "xs": {
        "base": "px-2 py-1 text-xs gap-1",
        "leading": "ps-2",
        "trailing": "pe-2",
        "leadingIcon": "size-4",
        "leadingAvatarSize": "3xs",
        "trailingIcon": "size-4"
      },
      "sm": {
        "base": "px-2.5 py-1.5 text-xs gap-1.5",
        "leading": "ps-2.5",
        "trailing": "pe-2.5",
        "leadingIcon": "size-4",
        "leadingAvatarSize": "3xs",
        "trailingIcon": "size-4"
      },
      "md": {
        "base": "px-2.5 py-1.5 text-sm gap-1.5",
        "leading": "ps-2.5",
        "trailing": "pe-2.5",
        "leadingIcon": "size-5",
        "leadingAvatarSize": "2xs",
        "trailingIcon": "size-5"
      },
      "lg": {
        "base": "px-3 py-2 text-sm gap-2",
        "leading": "ps-3",
        "trailing": "pe-3",
        "leadingIcon": "size-5",
        "leadingAvatarSize": "2xs",
        "trailingIcon": "size-5"
      },
      "xl": {
        "base": "px-3 py-2 text-base gap-2",
        "leading": "ps-3",
        "trailing": "pe-3",
        "leadingIcon": "size-6",
        "leadingAvatarSize": "xs",
        "trailingIcon": "size-6"
      }
    },
    "variant": {
      "outline": "text-highlighted bg-default ring ring-inset ring-accented",
      "soft": "text-highlighted bg-elevated/50 hover:bg-elevated focus:bg-elevated disabled:bg-elevated/50",
      "subtle": "text-highlighted bg-elevated ring ring-inset ring-accented",
      "ghost": "text-highlighted bg-transparent hover:bg-elevated focus:bg-elevated disabled:bg-transparent dark:disabled:bg-transparent",
      "none": "text-highlighted bg-transparent"
    },
    "color": {
      "primary": "",
      "secondary": "",
      "success": "",
      "info": "",
      "warning": "",
      "error": "",
      "neutral": ""
    },
    "leading": {
      "true": ""
    },
    "trailing": {
      "true": ""
    },
    "loading": {
      "true": ""
    },
    "highlight": {
      "true": ""
    },
    "type": {
      "file": "file:me-1.5 file:font-medium file:text-muted file:outline-none"
    }
  },
  "compoundVariants": [
    {
      "color": "primary",
      "variant": [
        "outline",
        "subtle"
      ],
      "class": "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
    },
    {
      "color": "secondary",
      "variant": [
        "outline",
        "subtle"
      ],
      "class": "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary"
    },
    {
      "color": "success",
      "variant": [
        "outline",
        "subtle"
      ],
      "class": "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-success"
    },
    {
      "color": "info",
      "variant": [
        "outline",
        "subtle"
      ],
      "class": "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-info"
    },
    {
      "color": "warning",
      "variant": [
        "outline",
        "subtle"
      ],
      "class": "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-warning"
    },
    {
      "color": "error",
      "variant": [
        "outline",
        "subtle"
      ],
      "class": "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-error"
    },
    {
      "color": "primary",
      "highlight": true,
      "class": "ring ring-inset ring-primary"
    },
    {
      "color": "secondary",
      "highlight": true,
      "class": "ring ring-inset ring-secondary"
    },
    {
      "color": "success",
      "highlight": true,
      "class": "ring ring-inset ring-success"
    },
    {
      "color": "info",
      "highlight": true,
      "class": "ring ring-inset ring-info"
    },
    {
      "color": "warning",
      "highlight": true,
      "class": "ring ring-inset ring-warning"
    },
    {
      "color": "error",
      "highlight": true,
      "class": "ring ring-inset ring-error"
    },
    {
      "color": "neutral",
      "variant": [
        "outline",
        "subtle"
      ],
      "class": "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-inverted"
    },
    {
      "color": "neutral",
      "highlight": true,
      "class": "ring ring-inset ring-inverted"
    },
    {
      "leading": true,
      "size": "xs",
      "class": "ps-7"
    },
    {
      "leading": true,
      "size": "sm",
      "class": "ps-8"
    },
    {
      "leading": true,
      "size": "md",
      "class": "ps-9"
    },
    {
      "leading": true,
      "size": "lg",
      "class": "ps-10"
    },
    {
      "leading": true,
      "size": "xl",
      "class": "ps-11"
    },
    {
      "trailing": true,
      "size": "xs",
      "class": "pe-7"
    },
    {
      "trailing": true,
      "size": "sm",
      "class": "pe-8"
    },
    {
      "trailing": true,
      "size": "md",
      "class": "pe-9"
    },
    {
      "trailing": true,
      "size": "lg",
      "class": "pe-10"
    },
    {
      "trailing": true,
      "size": "xl",
      "class": "pe-11"
    },
    {
      "loading": true,
      "leading": true,
      "class": {
        "leadingIcon": "animate-spin"
      }
    },
    {
      "loading": true,
      "leading": false,
      "trailing": true,
      "class": {
        "trailingIcon": "animate-spin"
      }
    }
  ],
  "defaultVariants": {
    "size": "md",
    "color": "primary",
    "variant": "outline"
  }
};
const _sfc_main$5 = /* @__PURE__ */ Object.assign({ inheritAttrs: false }, {
  __name: "UInput",
  __ssrInlineRender: true,
  props: {
    as: { type: null, required: false },
    id: { type: String, required: false },
    name: { type: String, required: false },
    type: { type: null, required: false, default: "text" },
    placeholder: { type: String, required: false },
    color: { type: null, required: false },
    variant: { type: null, required: false },
    size: { type: null, required: false },
    required: { type: Boolean, required: false },
    autocomplete: { type: null, required: false, default: "off" },
    autofocus: { type: Boolean, required: false },
    autofocusDelay: { type: Number, required: false, default: 0 },
    disabled: { type: Boolean, required: false },
    highlight: { type: Boolean, required: false },
    modelValue: { type: null, required: false },
    defaultValue: { type: null, required: false },
    modelModifiers: { type: Object, required: false },
    class: { type: null, required: false },
    ui: { type: null, required: false },
    icon: { type: [String, Object], required: false },
    avatar: { type: Object, required: false },
    leading: { type: Boolean, required: false },
    leadingIcon: { type: [String, Object], required: false },
    trailing: { type: Boolean, required: false },
    trailingIcon: { type: [String, Object], required: false },
    loading: { type: Boolean, required: false },
    loadingIcon: { type: [String, Object], required: false }
  },
  emits: ["update:modelValue", "blur", "change"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emits = __emit;
    const slots = useSlots();
    const modelValue = /* @__PURE__ */ useVModel(props, "modelValue", emits, { defaultValue: props.defaultValue });
    const appConfig2 = useAppConfig();
    const { emitFormBlur, emitFormInput, emitFormChange, size: formGroupSize, color, id, name, highlight, disabled, emitFormFocus, ariaAttrs } = useFormField(props, { deferInputValidation: true });
    const { orientation, size: fieldGroupSize } = useFieldGroup(props);
    const { isLeading, isTrailing, leadingIconName, trailingIconName } = useComponentIcons(props);
    const inputSize = computed(() => fieldGroupSize.value || formGroupSize.value);
    const ui = computed(() => tv({ extend: tv(theme$1), ...appConfig2.ui?.input || {} })({
      type: props.type,
      color: color.value,
      variant: props.variant,
      size: inputSize?.value,
      loading: props.loading,
      highlight: highlight.value,
      leading: isLeading.value || !!props.avatar || !!slots.leading,
      trailing: isTrailing.value || !!slots.trailing,
      fieldGroup: orientation.value
    }));
    const inputRef = ref(null);
    function updateInput(value) {
      if (props.modelModifiers?.trim) {
        value = value?.trim() ?? null;
      }
      if (props.modelModifiers?.number || props.type === "number") {
        value = looseToNumber(value);
      }
      if (props.modelModifiers?.nullable) {
        value ||= null;
      }
      if (props.modelModifiers?.optional) {
        value ||= void 0;
      }
      modelValue.value = value;
      emitFormInput();
    }
    function onInput(event) {
      if (!props.modelModifiers?.lazy) {
        updateInput(event.target.value);
      }
    }
    function onChange(event) {
      const value = event.target.value;
      if (props.modelModifiers?.lazy) {
        updateInput(value);
      }
      if (props.modelModifiers?.trim) {
        event.target.value = value.trim();
      }
      emitFormChange();
      emits("change", event);
    }
    function onBlur(event) {
      emitFormBlur();
      emits("blur", event);
    }
    __expose({
      inputRef
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Primitive), mergeProps({
        as: __props.as,
        class: ui.value.root({ class: [props.ui?.root, props.class] })
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<input${ssrRenderAttrs(mergeProps({
              id: unref(id),
              ref_key: "inputRef",
              ref: inputRef,
              type: __props.type,
              value: unref(modelValue),
              name: unref(name),
              placeholder: __props.placeholder,
              class: ui.value.base({ class: props.ui?.base }),
              disabled: unref(disabled),
              required: __props.required,
              autocomplete: __props.autocomplete
            }, { ..._ctx.$attrs, ...unref(ariaAttrs) }))}${_scopeId}>`);
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
            if (unref(isLeading) || !!__props.avatar || !!slots.leading) {
              _push2(`<span class="${ssrRenderClass(ui.value.leading({ class: props.ui?.leading }))}"${_scopeId}>`);
              ssrRenderSlot(_ctx.$slots, "leading", {}, () => {
                if (unref(isLeading) && unref(leadingIconName)) {
                  _push2(ssrRenderComponent(_sfc_main$e, {
                    name: unref(leadingIconName),
                    class: ui.value.leadingIcon({ class: props.ui?.leadingIcon })
                  }, null, _parent2, _scopeId));
                } else if (!!__props.avatar) {
                  _push2(ssrRenderComponent(_sfc_main$c, mergeProps({
                    size: props.ui?.leadingAvatarSize || ui.value.leadingAvatarSize()
                  }, __props.avatar, {
                    class: ui.value.leadingAvatar({ class: props.ui?.leadingAvatar })
                  }), null, _parent2, _scopeId));
                } else {
                  _push2(`<!---->`);
                }
              }, _push2, _parent2, _scopeId);
              _push2(`</span>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(isTrailing) || !!slots.trailing) {
              _push2(`<span class="${ssrRenderClass(ui.value.trailing({ class: props.ui?.trailing }))}"${_scopeId}>`);
              ssrRenderSlot(_ctx.$slots, "trailing", {}, () => {
                if (unref(trailingIconName)) {
                  _push2(ssrRenderComponent(_sfc_main$e, {
                    name: unref(trailingIconName),
                    class: ui.value.trailingIcon({ class: props.ui?.trailingIcon })
                  }, null, _parent2, _scopeId));
                } else {
                  _push2(`<!---->`);
                }
              }, _push2, _parent2, _scopeId);
              _push2(`</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("input", mergeProps({
                id: unref(id),
                ref_key: "inputRef",
                ref: inputRef,
                type: __props.type,
                value: unref(modelValue),
                name: unref(name),
                placeholder: __props.placeholder,
                class: ui.value.base({ class: props.ui?.base }),
                disabled: unref(disabled),
                required: __props.required,
                autocomplete: __props.autocomplete
              }, { ..._ctx.$attrs, ...unref(ariaAttrs) }, {
                onInput,
                onBlur,
                onChange,
                onFocus: unref(emitFormFocus)
              }), null, 16, ["id", "type", "value", "name", "placeholder", "disabled", "required", "autocomplete", "onFocus"]),
              renderSlot(_ctx.$slots, "default"),
              unref(isLeading) || !!__props.avatar || !!slots.leading ? (openBlock(), createBlock("span", {
                key: 0,
                class: ui.value.leading({ class: props.ui?.leading })
              }, [
                renderSlot(_ctx.$slots, "leading", {}, () => [
                  unref(isLeading) && unref(leadingIconName) ? (openBlock(), createBlock(_sfc_main$e, {
                    key: 0,
                    name: unref(leadingIconName),
                    class: ui.value.leadingIcon({ class: props.ui?.leadingIcon })
                  }, null, 8, ["name", "class"])) : !!__props.avatar ? (openBlock(), createBlock(_sfc_main$c, mergeProps({
                    key: 1,
                    size: props.ui?.leadingAvatarSize || ui.value.leadingAvatarSize()
                  }, __props.avatar, {
                    class: ui.value.leadingAvatar({ class: props.ui?.leadingAvatar })
                  }), null, 16, ["size", "class"])) : createCommentVNode("", true)
                ])
              ], 2)) : createCommentVNode("", true),
              unref(isTrailing) || !!slots.trailing ? (openBlock(), createBlock("span", {
                key: 1,
                class: ui.value.trailing({ class: props.ui?.trailing })
              }, [
                renderSlot(_ctx.$slots, "trailing", {}, () => [
                  unref(trailingIconName) ? (openBlock(), createBlock(_sfc_main$e, {
                    key: 0,
                    name: unref(trailingIconName),
                    class: ui.value.trailingIcon({ class: props.ui?.trailingIcon })
                  }, null, 8, ["name", "class"])) : createCommentVNode("", true)
                ])
              ], 2)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/@nuxt/ui/dist/runtime/components/Input.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const theme = {
  "slots": {
    "root": "relative inline-flex items-center",
    "base": [
      "w-full rounded-md border-0 appearance-none placeholder:text-dimmed focus:outline-none disabled:cursor-not-allowed disabled:opacity-75",
      "transition-colors"
    ],
    "leading": "absolute start-0 flex items-start",
    "leadingIcon": "shrink-0 text-dimmed",
    "leadingAvatar": "shrink-0",
    "leadingAvatarSize": "",
    "trailing": "absolute end-0 flex items-start",
    "trailingIcon": "shrink-0 text-dimmed"
  },
  "variants": {
    "fieldGroup": {
      "horizontal": {
        "root": "group has-focus-visible:z-[1]",
        "base": "group-not-only:group-first:rounded-e-none group-not-only:group-last:rounded-s-none group-not-last:group-not-first:rounded-none"
      },
      "vertical": {
        "root": "group has-focus-visible:z-[1]",
        "base": "group-not-only:group-first:rounded-b-none group-not-only:group-last:rounded-t-none group-not-last:group-not-first:rounded-none"
      }
    },
    "size": {
      "xs": {
        "base": "px-2 py-1 text-xs gap-1",
        "leading": "ps-2 inset-y-1",
        "trailing": "pe-2 inset-y-1",
        "leadingIcon": "size-4",
        "leadingAvatarSize": "3xs",
        "trailingIcon": "size-4"
      },
      "sm": {
        "base": "px-2.5 py-1.5 text-xs gap-1.5",
        "leading": "ps-2.5 inset-y-1.5",
        "trailing": "pe-2.5 inset-y-1.5",
        "leadingIcon": "size-4",
        "leadingAvatarSize": "3xs",
        "trailingIcon": "size-4"
      },
      "md": {
        "base": "px-2.5 py-1.5 text-sm gap-1.5",
        "leading": "ps-2.5 inset-y-1.5",
        "trailing": "pe-2.5 inset-y-1.5",
        "leadingIcon": "size-5",
        "leadingAvatarSize": "2xs",
        "trailingIcon": "size-5"
      },
      "lg": {
        "base": "px-3 py-2 text-sm gap-2",
        "leading": "ps-3 inset-y-2",
        "trailing": "pe-3 inset-y-2",
        "leadingIcon": "size-5",
        "leadingAvatarSize": "2xs",
        "trailingIcon": "size-5"
      },
      "xl": {
        "base": "px-3 py-2 text-base gap-2",
        "leading": "ps-3 inset-y-2",
        "trailing": "pe-3 inset-y-2",
        "leadingIcon": "size-6",
        "leadingAvatarSize": "xs",
        "trailingIcon": "size-6"
      }
    },
    "variant": {
      "outline": "text-highlighted bg-default ring ring-inset ring-accented",
      "soft": "text-highlighted bg-elevated/50 hover:bg-elevated focus:bg-elevated disabled:bg-elevated/50",
      "subtle": "text-highlighted bg-elevated ring ring-inset ring-accented",
      "ghost": "text-highlighted bg-transparent hover:bg-elevated focus:bg-elevated disabled:bg-transparent dark:disabled:bg-transparent",
      "none": "text-highlighted bg-transparent"
    },
    "color": {
      "primary": "",
      "secondary": "",
      "success": "",
      "info": "",
      "warning": "",
      "error": "",
      "neutral": ""
    },
    "leading": {
      "true": ""
    },
    "trailing": {
      "true": ""
    },
    "loading": {
      "true": ""
    },
    "highlight": {
      "true": ""
    },
    "type": {
      "file": "file:me-1.5 file:font-medium file:text-muted file:outline-none"
    },
    "autoresize": {
      "true": {
        "base": "resize-none"
      }
    }
  },
  "compoundVariants": [
    {
      "color": "primary",
      "variant": [
        "outline",
        "subtle"
      ],
      "class": "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
    },
    {
      "color": "secondary",
      "variant": [
        "outline",
        "subtle"
      ],
      "class": "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary"
    },
    {
      "color": "success",
      "variant": [
        "outline",
        "subtle"
      ],
      "class": "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-success"
    },
    {
      "color": "info",
      "variant": [
        "outline",
        "subtle"
      ],
      "class": "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-info"
    },
    {
      "color": "warning",
      "variant": [
        "outline",
        "subtle"
      ],
      "class": "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-warning"
    },
    {
      "color": "error",
      "variant": [
        "outline",
        "subtle"
      ],
      "class": "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-error"
    },
    {
      "color": "primary",
      "highlight": true,
      "class": "ring ring-inset ring-primary"
    },
    {
      "color": "secondary",
      "highlight": true,
      "class": "ring ring-inset ring-secondary"
    },
    {
      "color": "success",
      "highlight": true,
      "class": "ring ring-inset ring-success"
    },
    {
      "color": "info",
      "highlight": true,
      "class": "ring ring-inset ring-info"
    },
    {
      "color": "warning",
      "highlight": true,
      "class": "ring ring-inset ring-warning"
    },
    {
      "color": "error",
      "highlight": true,
      "class": "ring ring-inset ring-error"
    },
    {
      "color": "neutral",
      "variant": [
        "outline",
        "subtle"
      ],
      "class": "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-inverted"
    },
    {
      "color": "neutral",
      "highlight": true,
      "class": "ring ring-inset ring-inverted"
    },
    {
      "leading": true,
      "size": "xs",
      "class": "ps-7"
    },
    {
      "leading": true,
      "size": "sm",
      "class": "ps-8"
    },
    {
      "leading": true,
      "size": "md",
      "class": "ps-9"
    },
    {
      "leading": true,
      "size": "lg",
      "class": "ps-10"
    },
    {
      "leading": true,
      "size": "xl",
      "class": "ps-11"
    },
    {
      "trailing": true,
      "size": "xs",
      "class": "pe-7"
    },
    {
      "trailing": true,
      "size": "sm",
      "class": "pe-8"
    },
    {
      "trailing": true,
      "size": "md",
      "class": "pe-9"
    },
    {
      "trailing": true,
      "size": "lg",
      "class": "pe-10"
    },
    {
      "trailing": true,
      "size": "xl",
      "class": "pe-11"
    },
    {
      "loading": true,
      "leading": true,
      "class": {
        "leadingIcon": "animate-spin"
      }
    },
    {
      "loading": true,
      "leading": false,
      "trailing": true,
      "class": {
        "trailingIcon": "animate-spin"
      }
    }
  ],
  "defaultVariants": {
    "size": "md",
    "color": "primary",
    "variant": "outline"
  }
};
const _sfc_main$4 = /* @__PURE__ */ Object.assign({ inheritAttrs: false }, {
  __name: "UTextarea",
  __ssrInlineRender: true,
  props: {
    as: { type: null, required: false },
    id: { type: String, required: false },
    name: { type: String, required: false },
    placeholder: { type: String, required: false },
    color: { type: null, required: false },
    variant: { type: null, required: false },
    size: { type: null, required: false },
    required: { type: Boolean, required: false },
    autofocus: { type: Boolean, required: false },
    autofocusDelay: { type: Number, required: false, default: 0 },
    autoresize: { type: Boolean, required: false },
    autoresizeDelay: { type: Number, required: false, default: 0 },
    disabled: { type: Boolean, required: false },
    rows: { type: Number, required: false, default: 3 },
    maxrows: { type: Number, required: false, default: 0 },
    highlight: { type: Boolean, required: false },
    modelValue: { type: null, required: false },
    defaultValue: { type: null, required: false },
    modelModifiers: { type: Object, required: false },
    class: { type: null, required: false },
    ui: { type: null, required: false },
    icon: { type: [String, Object], required: false },
    avatar: { type: Object, required: false },
    leading: { type: Boolean, required: false },
    leadingIcon: { type: [String, Object], required: false },
    trailing: { type: Boolean, required: false },
    trailingIcon: { type: [String, Object], required: false },
    loading: { type: Boolean, required: false },
    loadingIcon: { type: [String, Object], required: false }
  },
  emits: ["update:modelValue", "blur", "change"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emits = __emit;
    const slots = useSlots();
    const modelValue = /* @__PURE__ */ useVModel(props, "modelValue", emits, { defaultValue: props.defaultValue });
    const appConfig2 = useAppConfig();
    const { emitFormFocus, emitFormBlur, emitFormInput, emitFormChange, size, color, id, name, highlight, disabled, ariaAttrs } = useFormField(props, { deferInputValidation: true });
    const { isLeading, isTrailing, leadingIconName, trailingIconName } = useComponentIcons(props);
    const ui = computed(() => tv({ extend: tv(theme), ...appConfig2.ui?.textarea || {} })({
      color: color.value,
      variant: props.variant,
      size: size?.value,
      loading: props.loading,
      highlight: highlight.value,
      autoresize: props.autoresize,
      leading: isLeading.value || !!props.avatar || !!slots.leading,
      trailing: isTrailing.value || !!slots.trailing
    }));
    const textareaRef = ref(null);
    function updateInput(value) {
      if (props.modelModifiers?.trim) {
        value = value?.trim() ?? null;
      }
      if (props.modelModifiers?.number) {
        value = looseToNumber(value);
      }
      if (props.modelModifiers?.nullable) {
        value ||= null;
      }
      if (props.modelModifiers?.optional) {
        value ||= void 0;
      }
      modelValue.value = value;
      emitFormInput();
    }
    function onInput(event) {
      autoResize();
      if (!props.modelModifiers?.lazy) {
        updateInput(event.target.value);
      }
    }
    function onChange(event) {
      const value = event.target.value;
      if (props.modelModifiers?.lazy) {
        updateInput(value);
      }
      if (props.modelModifiers?.trim) {
        event.target.value = value.trim();
      }
      emitFormChange();
      emits("change", event);
    }
    function onBlur(event) {
      emitFormBlur();
      emits("blur", event);
    }
    function autoResize() {
      if (props.autoresize && textareaRef.value) {
        textareaRef.value.rows = props.rows;
        const overflow = textareaRef.value.style.overflow;
        textareaRef.value.style.overflow = "hidden";
        const styles = (void 0).getComputedStyle(textareaRef.value);
        const paddingTop = Number.parseInt(styles.paddingTop);
        const paddingBottom = Number.parseInt(styles.paddingBottom);
        const padding = paddingTop + paddingBottom;
        const lineHeight = Number.parseInt(styles.lineHeight);
        const { scrollHeight } = textareaRef.value;
        const newRows = (scrollHeight - padding) / lineHeight;
        if (newRows > props.rows) {
          textareaRef.value.rows = props.maxrows ? Math.min(newRows, props.maxrows) : newRows;
        }
        textareaRef.value.style.overflow = overflow;
      }
    }
    watch(modelValue, () => {
      nextTick(autoResize);
    });
    __expose({
      textareaRef
    });
    return (_ctx, _push, _parent, _attrs) => {
      let _temp0;
      _push(ssrRenderComponent(unref(Primitive), mergeProps({
        as: __props.as,
        class: ui.value.root({ class: [props.ui?.root, props.class] })
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<textarea${ssrRenderAttrs(_temp0 = mergeProps({
              id: unref(id),
              ref_key: "textareaRef",
              ref: textareaRef,
              value: unref(modelValue),
              name: unref(name),
              rows: __props.rows,
              placeholder: __props.placeholder,
              class: ui.value.base({ class: props.ui?.base }),
              disabled: unref(disabled),
              required: __props.required
            }, { ..._ctx.$attrs, ...unref(ariaAttrs) }), "textarea")}${_scopeId}>${ssrInterpolate("value" in _temp0 ? _temp0.value : "")}</textarea>`);
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
            if (unref(isLeading) || !!__props.avatar || !!slots.leading) {
              _push2(`<span class="${ssrRenderClass(ui.value.leading({ class: props.ui?.leading }))}"${_scopeId}>`);
              ssrRenderSlot(_ctx.$slots, "leading", {}, () => {
                if (unref(isLeading) && unref(leadingIconName)) {
                  _push2(ssrRenderComponent(_sfc_main$e, {
                    name: unref(leadingIconName),
                    class: ui.value.leadingIcon({ class: props.ui?.leadingIcon })
                  }, null, _parent2, _scopeId));
                } else if (!!__props.avatar) {
                  _push2(ssrRenderComponent(_sfc_main$c, mergeProps({
                    size: props.ui?.leadingAvatarSize || ui.value.leadingAvatarSize()
                  }, __props.avatar, {
                    class: ui.value.leadingAvatar({ class: props.ui?.leadingAvatar })
                  }), null, _parent2, _scopeId));
                } else {
                  _push2(`<!---->`);
                }
              }, _push2, _parent2, _scopeId);
              _push2(`</span>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(isTrailing) || !!slots.trailing) {
              _push2(`<span class="${ssrRenderClass(ui.value.trailing({ class: props.ui?.trailing }))}"${_scopeId}>`);
              ssrRenderSlot(_ctx.$slots, "trailing", {}, () => {
                if (unref(trailingIconName)) {
                  _push2(ssrRenderComponent(_sfc_main$e, {
                    name: unref(trailingIconName),
                    class: ui.value.trailingIcon({ class: props.ui?.trailingIcon })
                  }, null, _parent2, _scopeId));
                } else {
                  _push2(`<!---->`);
                }
              }, _push2, _parent2, _scopeId);
              _push2(`</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("textarea", mergeProps({
                id: unref(id),
                ref_key: "textareaRef",
                ref: textareaRef,
                value: unref(modelValue),
                name: unref(name),
                rows: __props.rows,
                placeholder: __props.placeholder,
                class: ui.value.base({ class: props.ui?.base }),
                disabled: unref(disabled),
                required: __props.required
              }, { ..._ctx.$attrs, ...unref(ariaAttrs) }, {
                onInput,
                onBlur,
                onChange,
                onFocus: unref(emitFormFocus)
              }), null, 16, ["id", "value", "name", "rows", "placeholder", "disabled", "required", "onFocus"]),
              renderSlot(_ctx.$slots, "default"),
              unref(isLeading) || !!__props.avatar || !!slots.leading ? (openBlock(), createBlock("span", {
                key: 0,
                class: ui.value.leading({ class: props.ui?.leading })
              }, [
                renderSlot(_ctx.$slots, "leading", {}, () => [
                  unref(isLeading) && unref(leadingIconName) ? (openBlock(), createBlock(_sfc_main$e, {
                    key: 0,
                    name: unref(leadingIconName),
                    class: ui.value.leadingIcon({ class: props.ui?.leadingIcon })
                  }, null, 8, ["name", "class"])) : !!__props.avatar ? (openBlock(), createBlock(_sfc_main$c, mergeProps({
                    key: 1,
                    size: props.ui?.leadingAvatarSize || ui.value.leadingAvatarSize()
                  }, __props.avatar, {
                    class: ui.value.leadingAvatar({ class: props.ui?.leadingAvatar })
                  }), null, 16, ["size", "class"])) : createCommentVNode("", true)
                ])
              ], 2)) : createCommentVNode("", true),
              unref(isTrailing) || !!slots.trailing ? (openBlock(), createBlock("span", {
                key: 1,
                class: ui.value.trailing({ class: props.ui?.trailing })
              }, [
                renderSlot(_ctx.$slots, "trailing", {}, () => [
                  unref(trailingIconName) ? (openBlock(), createBlock(_sfc_main$e, {
                    key: 0,
                    name: unref(trailingIconName),
                    class: ui.value.trailingIcon({ class: props.ui?.trailingIcon })
                  }, null, 8, ["name", "class"])) : createCommentVNode("", true)
                ])
              ], 2)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/@nuxt/ui/dist/runtime/components/Textarea.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const useValidation = () => {
  const validateName = (name, fieldName) => {
    const errors = [];
    if (!name || name.trim().length === 0) {
      errors.push(`${fieldName} is required`);
    } else if (name.trim().length < 2) {
      errors.push(`${fieldName} must be at least 2 characters`);
    } else if (name.trim().length > 50) {
      errors.push(`${fieldName} must be less than 50 characters`);
    } else if (!/^[a-zA-Z\s'-]+$/.test(name.trim())) {
      errors.push(`${fieldName} can only contain letters, spaces, hyphens, and apostrophes`);
    }
    return errors;
  };
  const validateIdNumber = (idNumber) => {
    const errors = [];
    if (!idNumber || idNumber.trim().length === 0) {
      errors.push("ID Number is required");
    } else if (idNumber.trim().length < 8) {
      errors.push("ID Number must be at least 8 characters");
    } else if (idNumber.trim().length > 20) {
      errors.push("ID Number must be less than 20 characters");
    } else if (!/^[a-zA-Z0-9]+$/.test(idNumber.trim())) {
      errors.push("ID Number can only contain letters and numbers");
    }
    return errors;
  };
  const validateDisplacedPlace = (place) => {
    const errors = [];
    if (!place || place.trim().length === 0) {
      errors.push("Displaced place is required");
    } else if (place.trim().length < 2) {
      errors.push("Displaced place must be at least 2 characters");
    } else if (place.trim().length > 200) {
      errors.push("Displaced place must be less than 200 characters");
    }
    return errors;
  };
  const validateSituation = (situation) => {
    const errors = [];
    if (!situation || situation.trim().length === 0) {
      errors.push("Current situation is required");
    } else if (situation.trim().length < 10) {
      errors.push("Current situation must be at least 10 characters");
    } else if (situation.trim().length > 1e3) {
      errors.push("Current situation must be less than 1000 characters");
    }
    return errors;
  };
  const validateDocuments = (documents) => {
    const errors = [];
    if (!documents || documents.length === 0) {
      errors.push("At least one document is required");
    } else if (documents.length > 5) {
      errors.push("Maximum 5 documents allowed");
    } else {
      documents.forEach((file, index) => {
        const allowedTypes = ["application/pdf", "image/png", "image/jpeg", "image/jpg"];
        if (!allowedTypes.includes(file.type)) {
          errors.push(`File ${index + 1}: Only PDF, PNG, and JPG files are allowed`);
        }
        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
          errors.push(`File ${index + 1}: File size must be less than 5MB`);
        }
      });
    }
    return errors;
  };
  const validateForm = (formData) => {
    const errors = {};
    let isValid = true;
    const firstNameErrors = validateName(formData.firstName, "First name");
    if (firstNameErrors.length > 0) {
      errors.firstName = firstNameErrors;
      isValid = false;
    }
    if (formData.middleName && formData.middleName.trim().length > 0) {
      const middleNameErrors = validateName(formData.middleName, "Middle name");
      if (middleNameErrors.length > 0) {
        errors.middleName = middleNameErrors;
        isValid = false;
      }
    }
    const lastNameErrors = validateName(formData.lastName, "Last name");
    if (lastNameErrors.length > 0) {
      errors.lastName = lastNameErrors;
      isValid = false;
    }
    const idNumberErrors = validateIdNumber(formData.idNumber);
    if (idNumberErrors.length > 0) {
      errors.idNumber = idNumberErrors;
      isValid = false;
    }
    const displacedPlaceErrors = validateDisplacedPlace(formData.displacedPlace);
    if (displacedPlaceErrors.length > 0) {
      errors.displacedPlace = displacedPlaceErrors;
      isValid = false;
    }
    const situationErrors = validateSituation(formData.situation);
    if (situationErrors.length > 0) {
      errors.situation = situationErrors;
      isValid = false;
    }
    const documentErrors = validateDocuments(formData.documents);
    if (documentErrors.length > 0) {
      errors.documents = documentErrors;
      isValid = false;
    }
    return { isValid, errors };
  };
  const sanitizeFormData = (formData) => {
    return {
      firstName: formData.firstName?.trim() || "",
      middleName: formData.middleName?.trim() || "",
      lastName: formData.lastName?.trim() || "",
      idNumber: formData.idNumber?.trim() || "",
      displacedPlace: formData.displacedPlace?.trim() || "",
      situation: formData.situation?.trim() || ""
    };
  };
  const formatErrorMessages = (errors) => {
    const messages = [];
    Object.values(errors).forEach((errorArray) => {
      if (Array.isArray(errorArray)) {
        messages.push(...errorArray);
      }
    });
    return messages;
  };
  return {
    validateForm,
    sanitizeFormData,
    formatErrorMessages,
    validateName,
    validateIdNumber,
    validateDisplacedPlace,
    validateSituation,
    validateDocuments
  };
};
const useSupabase = () => {
  const config = useRuntimeConfig();
  const supabase = createClient(
    config.public.supabaseUrl,
    config.public.supabaseAnonKey
  );
  return supabase;
};
const getClientIP = async () => {
  try {
    const response = await fetch("https://api.ipify.org?format=json");
    const data = await response.json();
    return data.ip;
  } catch (error) {
    console.error("Error getting IP:", error);
    return "unknown";
  }
};
const getBrowserFingerprint = () => {
  const canvas = (void 0).createElement("canvas");
  const ctx = canvas.getContext("2d");
  ctx.textBaseline = "top";
  ctx.font = "14px Arial";
  ctx.fillText("Browser fingerprint", 2, 2);
  const fingerprint = [
    (void 0).userAgent,
    (void 0).language,
    screen.width + "x" + screen.height,
    (/* @__PURE__ */ new Date()).getTimezoneOffset(),
    canvas.toDataURL()
  ].join("|");
  return btoa(fingerprint).substring(0, 32);
};
const useApplicationService = () => {
  const supabase = useSupabase();
  const submitApplication = async (applicationData, ipAddress) => {
    try {
      const { data: existingSubmissions, error: checkError } = await supabase.from("ip_submissions").select("*").eq("ip_address", ipAddress);
      if (checkError) {
        console.error("Error checking existing submissions:", checkError);
        return { success: false, error: "DATABASE_ERROR", message: "Database error occurred" };
      }
      const { data: settings } = await supabase.from("admin_settings").select("*").eq("key", "allow_multiple_submissions").single();
      const allowMultiple = settings?.value === "true";
      if (!allowMultiple && existingSubmissions && existingSubmissions.length > 0) {
        return {
          success: false,
          error: "ALREADY_SUBMITTED",
          message: "An application has already been submitted from this device."
        };
      }
      const { data: capacitySettings } = await supabase.from("admin_settings").select("*").eq("key", "max_applications").single();
      if (capacitySettings) {
        const { count } = await supabase.from("relief_applications").select("*", { count: "exact", head: true });
        if (count >= parseInt(capacitySettings.value)) {
          return {
            success: false,
            error: "CAPACITY_REACHED",
            message: "We have reached our current capacity for applications. Please check back later."
          };
        }
      }
      const { data: application, error: submitError } = await supabase.from("relief_applications").insert([{
        ...applicationData,
        ip_address: ipAddress,
        browser_fingerprint: getBrowserFingerprint(),
        submitted_at: (/* @__PURE__ */ new Date()).toISOString()
      }]).select().single();
      if (submitError) {
        console.error("Error submitting application:", submitError);
        return { success: false, error: "SUBMIT_ERROR", message: "Failed to submit application" };
      }
      await supabase.from("ip_submissions").insert([{
        ip_address: ipAddress,
        browser_fingerprint: getBrowserFingerprint(),
        application_id: application.id,
        submitted_at: (/* @__PURE__ */ new Date()).toISOString()
      }]);
      return {
        success: true,
        message: "Application submitted successfully!",
        applicationId: application.id
      };
    } catch (error) {
      console.error("Unexpected error:", error);
      return { success: false, error: "UNEXPECTED_ERROR", message: "An unexpected error occurred" };
    }
  };
  const getApplicationStats = async () => {
    try {
      const { count: totalApplications } = await supabase.from("relief_applications").select("*", { count: "exact", head: true });
      const { count: totalIPs } = await supabase.from("ip_submissions").select("ip_address", { count: "exact", head: true });
      const { data: maxApplicationsSettings } = await supabase.from("admin_settings").select("*").eq("key", "max_applications").single();
      const maxApplications = maxApplicationsSettings ? parseInt(maxApplicationsSettings.value) : 1e3;
      return {
        totalApplications: totalApplications || 0,
        totalIPs: totalIPs || 0,
        maxApplications,
        capacityPercentage: Math.round((totalApplications || 0) / maxApplications * 100)
      };
    } catch (error) {
      console.error("Error getting stats:", error);
      return {
        totalApplications: 0,
        totalIPs: 0,
        maxApplications: 1e3,
        capacityPercentage: 0
      };
    }
  };
  const getAllApplications = async () => {
    try {
      const { data, error } = await supabase.from("relief_applications").select("*").order("submitted_at", { ascending: false });
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error("Error getting applications:", error);
      return [];
    }
  };
  const updateAdminSetting = async (key, value) => {
    try {
      const { error } = await supabase.from("admin_settings").upsert([{ key, value: value.toString() }]);
      if (error) throw error;
      return { success: true };
    } catch (error) {
      console.error("Error updating setting:", error);
      return { success: false, error };
    }
  };
  return {
    submitApplication,
    getApplicationStats,
    getAllApplications,
    updateAdminSetting
  };
};
const _sfc_main$3 = {
  __name: "ReliefApplicationForm",
  __ssrInlineRender: true,
  setup(__props) {
    const { validateForm, sanitizeFormData, formatErrorMessages } = useValidation();
    const { submitApplication } = useApplicationService();
    const formData = ref({
      firstName: "",
      middleName: "",
      lastName: "",
      idNumber: "",
      displacedPlace: "",
      situation: "",
      documents: []
    });
    const errors = ref({});
    const isSubmitting = ref(false);
    const submitStatus = ref(null);
    const handleFileUpload = (event) => {
      const files = Array.from(event.target.files);
      const newDocuments = [...formData.value.documents, ...files];
      if (newDocuments.length > 5) {
        toast.error("Maximum 5 files allowed");
        return;
      }
      formData.value.documents = newDocuments;
      if (errors.value.documents) {
        errors.value.documents = null;
      }
    };
    const removeDocument = (index) => {
      formData.value.documents = formData.value.documents.filter((_, i) => i !== index);
    };
    const formatFileSize = (bytes) => {
      if (bytes === 0) return "0 Bytes";
      const k = 1024;
      const sizes = ["Bytes", "KB", "MB", "GB"];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
    };
    const handleSubmit = async () => {
      isSubmitting.value = true;
      submitStatus.value = null;
      try {
        const cleanedData = sanitizeFormData(formData.value);
        const validation = validateForm({ ...cleanedData, documents: formData.value.documents });
        if (!validation.isValid) {
          errors.value = validation.errors;
          const errorMessages = formatErrorMessages(validation.errors);
          toast.error(`Please fix the following errors: ${errorMessages.join(", ")}`);
          isSubmitting.value = false;
          return;
        }
        const ipAddress = await getClientIP();
        const applicationData = {
          first_name: cleanedData.firstName,
          middle_name: cleanedData.middleName,
          last_name: cleanedData.lastName,
          id_number: cleanedData.idNumber,
          displaced_place: cleanedData.displacedPlace,
          situation: cleanedData.situation,
          documents: formData.value.documents.map((file) => ({
            name: file.name,
            size: file.size,
            type: file.type
          }))
        };
        const result = await submitApplication(applicationData, ipAddress);
        if (result.success) {
          submitStatus.value = "success";
          toast.success(result.message);
          formData.value = {
            firstName: "",
            middleName: "",
            lastName: "",
            idNumber: "",
            displacedPlace: "",
            situation: "",
            documents: []
          };
          errors.value = {};
        } else {
          if (result.error === "CAPACITY_REACHED") {
            submitStatus.value = "capacity_reached";
          } else if (result.error === "ALREADY_SUBMITTED") {
            submitStatus.value = "already_submitted";
          } else {
            submitStatus.value = "error";
          }
          toast.error(result.message);
        }
      } catch (error) {
        console.error("Form submission error:", error);
        submitStatus.value = "error";
        toast.error("An unexpected error occurred. Please try again.");
      } finally {
        isSubmitting.value = false;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UCard = _sfc_main$7;
      const _component_UAlert = _sfc_main$6;
      const _component_UFormGroup = resolveComponent("UFormGroup");
      const _component_UInput = _sfc_main$5;
      const _component_UTextarea = _sfc_main$4;
      const _component_UButton = _sfc_main$9;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full max-w-4xl mx-auto" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_UCard, { class: "card-charity shadow-charity" }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="text-center pb-8"${_scopeId}><h2 class="text-3xl font-bold text-charity-green-700 mb-2"${_scopeId}> Relief Program Application </h2><p class="text-gray-600 max-w-2xl mx-auto"${_scopeId}> Please fill out all required fields to apply for our charity relief program. All information will be kept confidential and secure. </p></div>`);
          } else {
            return [
              createVNode("div", { class: "text-center pb-8" }, [
                createVNode("h2", { class: "text-3xl font-bold text-charity-green-700 mb-2" }, " Relief Program Application "),
                createVNode("p", { class: "text-gray-600 max-w-2xl mx-auto" }, " Please fill out all required fields to apply for our charity relief program. All information will be kept confidential and secure. ")
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="px-8"${_scopeId}>`);
            if (unref(submitStatus) === "success") {
              _push2(ssrRenderComponent(_component_UAlert, {
                color: "green",
                variant: "soft",
                class: "mb-8 animate-bounce-gentle",
                ui: { wrapper: "alert-success" }
              }, {
                title: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Success!`);
                  } else {
                    return [
                      createTextVNode("Success!")
                    ];
                  }
                }),
                description: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Your application has been submitted successfully! We will review your application and contact you soon. `);
                  } else {
                    return [
                      createTextVNode(" Your application has been submitted successfully! We will review your application and contact you soon. ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (unref(submitStatus) === "capacity_reached") {
              _push2(ssrRenderComponent(_component_UAlert, {
                color: "orange",
                variant: "soft",
                class: "mb-8",
                ui: { wrapper: "alert-warning" }
              }, {
                title: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Program Capacity Reached`);
                  } else {
                    return [
                      createTextVNode("Program Capacity Reached")
                    ];
                  }
                }),
                description: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` We sincerely appreciate your interest in our relief program. Unfortunately, we have reached our current capacity for applications. Please stay connected with us through our social media channels for updates on future opportunities. Thank you for your understanding. `);
                  } else {
                    return [
                      createTextVNode(" We sincerely appreciate your interest in our relief program. Unfortunately, we have reached our current capacity for applications. Please stay connected with us through our social media channels for updates on future opportunities. Thank you for your understanding. ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (unref(submitStatus) === "already_submitted") {
              _push2(ssrRenderComponent(_component_UAlert, {
                color: "blue",
                variant: "soft",
                class: "mb-8",
                ui: { wrapper: "alert-info" }
              }, {
                title: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Application Already Submitted`);
                  } else {
                    return [
                      createTextVNode("Application Already Submitted")
                    ];
                  }
                }),
                description: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Our records show that an application has already been submitted from this device. If you believe this is an error, please contact our support team. `);
                  } else {
                    return [
                      createTextVNode(" Our records show that an application has already been submitted from this device. If you believe this is an error, please contact our support team. ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (unref(submitStatus) === "error") {
              _push2(ssrRenderComponent(_component_UAlert, {
                color: "red",
                variant: "soft",
                class: "mb-8",
                ui: { wrapper: "alert-error" }
              }, {
                title: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Submission Error`);
                  } else {
                    return [
                      createTextVNode("Submission Error")
                    ];
                  }
                }),
                description: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` There was an error submitting your application. Please check your information and try again. `);
                  } else {
                    return [
                      createTextVNode(" There was an error submitting your application. Please check your information and try again. ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`<form class="space-y-8"${_scopeId}><div class="space-y-6"${_scopeId}><div class="flex items-center space-x-2 pb-2 border-b border-gray-200"${_scopeId}><div class="text-charity-green-600"${_scopeId}>👤</div><h3 class="text-xl font-semibold text-gray-800"${_scopeId}>Personal Information</h3></div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UFormGroup, {
              label: "First Name",
              required: "",
              error: unref(errors).firstName?.[0]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UInput, {
                    modelValue: unref(formData).firstName,
                    "onUpdate:modelValue": ($event) => unref(formData).firstName = $event,
                    placeholder: "Enter first name",
                    disabled: unref(isSubmitting),
                    class: "form-input",
                    ui: { wrapper: unref(errors).firstName ? "border-red-500 focus:ring-red-500" : "" }
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UInput, {
                      modelValue: unref(formData).firstName,
                      "onUpdate:modelValue": ($event) => unref(formData).firstName = $event,
                      placeholder: "Enter first name",
                      disabled: unref(isSubmitting),
                      class: "form-input",
                      ui: { wrapper: unref(errors).firstName ? "border-red-500 focus:ring-red-500" : "" }
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "ui"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UFormGroup, {
              label: "Middle Name",
              error: unref(errors).middleName?.[0]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UInput, {
                    modelValue: unref(formData).middleName,
                    "onUpdate:modelValue": ($event) => unref(formData).middleName = $event,
                    placeholder: "Enter middle name",
                    disabled: unref(isSubmitting),
                    class: "form-input",
                    ui: { wrapper: unref(errors).middleName ? "border-red-500 focus:ring-red-500" : "" }
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UInput, {
                      modelValue: unref(formData).middleName,
                      "onUpdate:modelValue": ($event) => unref(formData).middleName = $event,
                      placeholder: "Enter middle name",
                      disabled: unref(isSubmitting),
                      class: "form-input",
                      ui: { wrapper: unref(errors).middleName ? "border-red-500 focus:ring-red-500" : "" }
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "ui"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UFormGroup, {
              label: "Last Name",
              required: "",
              error: unref(errors).lastName?.[0],
              class: "sm:col-span-2 lg:col-span-1"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UInput, {
                    modelValue: unref(formData).lastName,
                    "onUpdate:modelValue": ($event) => unref(formData).lastName = $event,
                    placeholder: "Enter last name",
                    disabled: unref(isSubmitting),
                    class: "form-input",
                    ui: { wrapper: unref(errors).lastName ? "border-red-500 focus:ring-red-500" : "" }
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UInput, {
                      modelValue: unref(formData).lastName,
                      "onUpdate:modelValue": ($event) => unref(formData).lastName = $event,
                      placeholder: "Enter last name",
                      disabled: unref(isSubmitting),
                      class: "form-input",
                      ui: { wrapper: unref(errors).lastName ? "border-red-500 focus:ring-red-500" : "" }
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "ui"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
            _push2(ssrRenderComponent(_component_UFormGroup, {
              label: "ID Number",
              required: "",
              error: unref(errors).idNumber?.[0]
            }, {
              label: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center space-x-2"${_scopeId2}><div class="text-charity-green-600"${_scopeId2}>🆔</div><span${_scopeId2}>ID Number <span class="text-red-500"${_scopeId2}>*</span></span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center space-x-2" }, [
                      createVNode("div", { class: "text-charity-green-600" }, "🆔"),
                      createVNode("span", null, [
                        createTextVNode("ID Number "),
                        createVNode("span", { class: "text-red-500" }, "*")
                      ])
                    ])
                  ];
                }
              }),
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UInput, {
                    modelValue: unref(formData).idNumber,
                    "onUpdate:modelValue": ($event) => unref(formData).idNumber = $event,
                    placeholder: "Enter your government-issued ID number",
                    disabled: unref(isSubmitting),
                    class: "form-input",
                    ui: { wrapper: unref(errors).idNumber ? "border-red-500 focus:ring-red-500" : "" }
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UInput, {
                      modelValue: unref(formData).idNumber,
                      "onUpdate:modelValue": ($event) => unref(formData).idNumber = $event,
                      placeholder: "Enter your government-issued ID number",
                      disabled: unref(isSubmitting),
                      class: "form-input",
                      ui: { wrapper: unref(errors).idNumber ? "border-red-500 focus:ring-red-500" : "" }
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "ui"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="space-y-6"${_scopeId}><div class="flex items-center space-x-2 pb-2 border-b border-gray-200"${_scopeId}><div class="text-charity-green-600"${_scopeId}>📍</div><h3 class="text-xl font-semibold text-gray-800"${_scopeId}>Location Information</h3></div>`);
            _push2(ssrRenderComponent(_component_UFormGroup, {
              label: "Displaced From",
              required: "",
              error: unref(errors).displacedPlace?.[0]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UInput, {
                    modelValue: unref(formData).displacedPlace,
                    "onUpdate:modelValue": ($event) => unref(formData).displacedPlace = $event,
                    placeholder: "Enter the place you were displaced from",
                    disabled: unref(isSubmitting),
                    class: "form-input",
                    ui: { wrapper: unref(errors).displacedPlace ? "border-red-500 focus:ring-red-500" : "" }
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_UInput, {
                      modelValue: unref(formData).displacedPlace,
                      "onUpdate:modelValue": ($event) => unref(formData).displacedPlace = $event,
                      placeholder: "Enter the place you were displaced from",
                      disabled: unref(isSubmitting),
                      class: "form-input",
                      ui: { wrapper: unref(errors).displacedPlace ? "border-red-500 focus:ring-red-500" : "" }
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "ui"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UFormGroup, {
              label: "Current Situation",
              required: "",
              error: unref(errors).situation?.[0]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UTextarea, {
                    modelValue: unref(formData).situation,
                    "onUpdate:modelValue": ($event) => unref(formData).situation = $event,
                    placeholder: "Please describe your current situation and why you need assistance. Be as detailed as possible to help us understand your needs.",
                    disabled: unref(isSubmitting),
                    class: "form-textarea",
                    ui: { wrapper: unref(errors).situation ? "border-red-500 focus:ring-red-500" : "" },
                    rows: 5
                  }, null, _parent3, _scopeId2));
                  _push3(`<div class="flex justify-between items-center mt-1"${_scopeId2}>`);
                  if (unref(errors).situation) {
                    _push3(`<p class="text-sm text-red-600"${_scopeId2}>${ssrInterpolate(unref(errors).situation[0])}</p>`);
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(`<p class="text-xs text-gray-500 ml-auto"${_scopeId2}>${ssrInterpolate(unref(formData).situation.length)}/1000 characters </p></div>`);
                } else {
                  return [
                    createVNode(_component_UTextarea, {
                      modelValue: unref(formData).situation,
                      "onUpdate:modelValue": ($event) => unref(formData).situation = $event,
                      placeholder: "Please describe your current situation and why you need assistance. Be as detailed as possible to help us understand your needs.",
                      disabled: unref(isSubmitting),
                      class: "form-textarea",
                      ui: { wrapper: unref(errors).situation ? "border-red-500 focus:ring-red-500" : "" },
                      rows: 5
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "ui"]),
                    createVNode("div", { class: "flex justify-between items-center mt-1" }, [
                      unref(errors).situation ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "text-sm text-red-600"
                      }, toDisplayString(unref(errors).situation[0]), 1)) : createCommentVNode("", true),
                      createVNode("p", { class: "text-xs text-gray-500 ml-auto" }, toDisplayString(unref(formData).situation.length) + "/1000 characters ", 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="space-y-6"${_scopeId}><div class="flex items-center space-x-2 pb-2 border-b border-gray-200"${_scopeId}><div class="text-charity-green-600"${_scopeId}>📎</div><h3 class="text-xl font-semibold text-gray-800"${_scopeId}>Supporting Documents</h3></div>`);
            _push2(ssrRenderComponent(_component_UFormGroup, {
              label: "Upload Documents",
              required: "",
              error: unref(errors).documents?.[0]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-charity-green-400 transition-colors duration-200"${_scopeId2}><div class="text-6xl text-gray-400 mb-4"${_scopeId2}>📤</div><div class="space-y-3"${_scopeId2}><p class="text-gray-600 font-medium"${_scopeId2}> Click to upload or drag and drop </p><p class="text-sm text-gray-500"${_scopeId2}> PDF, PNG, JPG up to 5MB each (maximum 5 files) </p>`);
                  _push3(ssrRenderComponent(_component_UButton, {
                    type: "button",
                    variant: "outline",
                    onClick: ($event) => _ctx.$refs.fileInput?.click(),
                    disabled: unref(isSubmitting),
                    class: "mt-4"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` Choose Files `);
                      } else {
                        return [
                          createTextVNode(" Choose Files ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div><input type="file" multiple accept=".pdf,.png,.jpg,.jpeg" class="hidden"${_scopeId2}></div>`);
                  if (unref(formData).documents.length > 0) {
                    _push3(`<div class="space-y-3 mt-4"${_scopeId2}><p class="text-sm font-medium text-gray-700"${_scopeId2}>Uploaded Files:</p><!--[-->`);
                    ssrRenderList(unref(formData).documents, (file, index) => {
                      _push3(`<div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg border"${_scopeId2}><div class="flex items-center space-x-3 min-w-0 flex-1"${_scopeId2}><div class="text-gray-500 flex-shrink-0"${_scopeId2}>📄</div><div class="min-w-0 flex-1"${_scopeId2}><p class="text-gray-700 truncate"${_scopeId2}>${ssrInterpolate(file.name)}</p><p class="text-sm text-gray-500"${_scopeId2}>${ssrInterpolate(formatFileSize(file.size))}</p></div></div>`);
                      _push3(ssrRenderComponent(_component_UButton, {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        onClick: ($event) => removeDocument(index),
                        disabled: unref(isSubmitting),
                        class: "flex-shrink-0 ml-2 text-red-500 hover:text-red-700 hover:bg-red-50"
                      }, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(` ✕ `);
                          } else {
                            return [
                              createTextVNode(" ✕ ")
                            ];
                          }
                        }),
                        _: 2
                      }, _parent3, _scopeId2));
                      _push3(`</div>`);
                    });
                    _push3(`<!--]--></div>`);
                  } else {
                    _push3(`<!---->`);
                  }
                } else {
                  return [
                    createVNode("div", { class: "border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-charity-green-400 transition-colors duration-200" }, [
                      createVNode("div", { class: "text-6xl text-gray-400 mb-4" }, "📤"),
                      createVNode("div", { class: "space-y-3" }, [
                        createVNode("p", { class: "text-gray-600 font-medium" }, " Click to upload or drag and drop "),
                        createVNode("p", { class: "text-sm text-gray-500" }, " PDF, PNG, JPG up to 5MB each (maximum 5 files) "),
                        createVNode(_component_UButton, {
                          type: "button",
                          variant: "outline",
                          onClick: ($event) => _ctx.$refs.fileInput?.click(),
                          disabled: unref(isSubmitting),
                          class: "mt-4"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" Choose Files ")
                          ]),
                          _: 1
                        }, 8, ["onClick", "disabled"])
                      ]),
                      createVNode("input", {
                        ref: "fileInput",
                        type: "file",
                        multiple: "",
                        accept: ".pdf,.png,.jpg,.jpeg",
                        onChange: handleFileUpload,
                        class: "hidden"
                      }, null, 544)
                    ]),
                    unref(formData).documents.length > 0 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "space-y-3 mt-4"
                    }, [
                      createVNode("p", { class: "text-sm font-medium text-gray-700" }, "Uploaded Files:"),
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(formData).documents, (file, index) => {
                        return openBlock(), createBlock("div", {
                          key: index,
                          class: "flex items-center justify-between p-4 bg-gray-50 rounded-lg border"
                        }, [
                          createVNode("div", { class: "flex items-center space-x-3 min-w-0 flex-1" }, [
                            createVNode("div", { class: "text-gray-500 flex-shrink-0" }, "📄"),
                            createVNode("div", { class: "min-w-0 flex-1" }, [
                              createVNode("p", { class: "text-gray-700 truncate" }, toDisplayString(file.name), 1),
                              createVNode("p", { class: "text-sm text-gray-500" }, toDisplayString(formatFileSize(file.size)), 1)
                            ])
                          ]),
                          createVNode(_component_UButton, {
                            type: "button",
                            variant: "ghost",
                            size: "sm",
                            onClick: ($event) => removeDocument(index),
                            disabled: unref(isSubmitting),
                            class: "flex-shrink-0 ml-2 text-red-500 hover:text-red-700 hover:bg-red-50"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" ✕ ")
                            ]),
                            _: 1
                          }, 8, ["onClick", "disabled"])
                        ]);
                      }), 128))
                    ])) : createCommentVNode("", true)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="pt-8"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              type: "submit",
              class: "w-full btn-charity-primary h-14 text-lg font-semibold",
              disabled: unref(isSubmitting),
              loading: unref(isSubmitting)
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (unref(isSubmitting)) {
                    _push3(`<!--[--> Submitting Application... <!--]-->`);
                  } else {
                    _push3(`<!--[--> Submit Application <!--]-->`);
                  }
                } else {
                  return [
                    unref(isSubmitting) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                      createTextVNode(" Submitting Application... ")
                    ], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                      createTextVNode(" Submit Application ")
                    ], 64))
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<p class="text-sm text-gray-500 text-center mt-3"${_scopeId}> By submitting this form, you agree to our terms and conditions and privacy policy. </p></div></form></div>`);
          } else {
            return [
              createVNode("div", { class: "px-8" }, [
                unref(submitStatus) === "success" ? (openBlock(), createBlock(_component_UAlert, {
                  key: 0,
                  color: "green",
                  variant: "soft",
                  class: "mb-8 animate-bounce-gentle",
                  ui: { wrapper: "alert-success" }
                }, {
                  title: withCtx(() => [
                    createTextVNode("Success!")
                  ]),
                  description: withCtx(() => [
                    createTextVNode(" Your application has been submitted successfully! We will review your application and contact you soon. ")
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                unref(submitStatus) === "capacity_reached" ? (openBlock(), createBlock(_component_UAlert, {
                  key: 1,
                  color: "orange",
                  variant: "soft",
                  class: "mb-8",
                  ui: { wrapper: "alert-warning" }
                }, {
                  title: withCtx(() => [
                    createTextVNode("Program Capacity Reached")
                  ]),
                  description: withCtx(() => [
                    createTextVNode(" We sincerely appreciate your interest in our relief program. Unfortunately, we have reached our current capacity for applications. Please stay connected with us through our social media channels for updates on future opportunities. Thank you for your understanding. ")
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                unref(submitStatus) === "already_submitted" ? (openBlock(), createBlock(_component_UAlert, {
                  key: 2,
                  color: "blue",
                  variant: "soft",
                  class: "mb-8",
                  ui: { wrapper: "alert-info" }
                }, {
                  title: withCtx(() => [
                    createTextVNode("Application Already Submitted")
                  ]),
                  description: withCtx(() => [
                    createTextVNode(" Our records show that an application has already been submitted from this device. If you believe this is an error, please contact our support team. ")
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                unref(submitStatus) === "error" ? (openBlock(), createBlock(_component_UAlert, {
                  key: 3,
                  color: "red",
                  variant: "soft",
                  class: "mb-8",
                  ui: { wrapper: "alert-error" }
                }, {
                  title: withCtx(() => [
                    createTextVNode("Submission Error")
                  ]),
                  description: withCtx(() => [
                    createTextVNode(" There was an error submitting your application. Please check your information and try again. ")
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                createVNode("form", {
                  onSubmit: withModifiers(handleSubmit, ["prevent"]),
                  class: "space-y-8"
                }, [
                  createVNode("div", { class: "space-y-6" }, [
                    createVNode("div", { class: "flex items-center space-x-2 pb-2 border-b border-gray-200" }, [
                      createVNode("div", { class: "text-charity-green-600" }, "👤"),
                      createVNode("h3", { class: "text-xl font-semibold text-gray-800" }, "Personal Information")
                    ]),
                    createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" }, [
                      createVNode(_component_UFormGroup, {
                        label: "First Name",
                        required: "",
                        error: unref(errors).firstName?.[0]
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_UInput, {
                            modelValue: unref(formData).firstName,
                            "onUpdate:modelValue": ($event) => unref(formData).firstName = $event,
                            placeholder: "Enter first name",
                            disabled: unref(isSubmitting),
                            class: "form-input",
                            ui: { wrapper: unref(errors).firstName ? "border-red-500 focus:ring-red-500" : "" }
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "ui"])
                        ]),
                        _: 1
                      }, 8, ["error"]),
                      createVNode(_component_UFormGroup, {
                        label: "Middle Name",
                        error: unref(errors).middleName?.[0]
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_UInput, {
                            modelValue: unref(formData).middleName,
                            "onUpdate:modelValue": ($event) => unref(formData).middleName = $event,
                            placeholder: "Enter middle name",
                            disabled: unref(isSubmitting),
                            class: "form-input",
                            ui: { wrapper: unref(errors).middleName ? "border-red-500 focus:ring-red-500" : "" }
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "ui"])
                        ]),
                        _: 1
                      }, 8, ["error"]),
                      createVNode(_component_UFormGroup, {
                        label: "Last Name",
                        required: "",
                        error: unref(errors).lastName?.[0],
                        class: "sm:col-span-2 lg:col-span-1"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_UInput, {
                            modelValue: unref(formData).lastName,
                            "onUpdate:modelValue": ($event) => unref(formData).lastName = $event,
                            placeholder: "Enter last name",
                            disabled: unref(isSubmitting),
                            class: "form-input",
                            ui: { wrapper: unref(errors).lastName ? "border-red-500 focus:ring-red-500" : "" }
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "ui"])
                        ]),
                        _: 1
                      }, 8, ["error"])
                    ]),
                    createVNode(_component_UFormGroup, {
                      label: "ID Number",
                      required: "",
                      error: unref(errors).idNumber?.[0]
                    }, {
                      label: withCtx(() => [
                        createVNode("div", { class: "flex items-center space-x-2" }, [
                          createVNode("div", { class: "text-charity-green-600" }, "🆔"),
                          createVNode("span", null, [
                            createTextVNode("ID Number "),
                            createVNode("span", { class: "text-red-500" }, "*")
                          ])
                        ])
                      ]),
                      default: withCtx(() => [
                        createVNode(_component_UInput, {
                          modelValue: unref(formData).idNumber,
                          "onUpdate:modelValue": ($event) => unref(formData).idNumber = $event,
                          placeholder: "Enter your government-issued ID number",
                          disabled: unref(isSubmitting),
                          class: "form-input",
                          ui: { wrapper: unref(errors).idNumber ? "border-red-500 focus:ring-red-500" : "" }
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "ui"])
                      ]),
                      _: 1
                    }, 8, ["error"])
                  ]),
                  createVNode("div", { class: "space-y-6" }, [
                    createVNode("div", { class: "flex items-center space-x-2 pb-2 border-b border-gray-200" }, [
                      createVNode("div", { class: "text-charity-green-600" }, "📍"),
                      createVNode("h3", { class: "text-xl font-semibold text-gray-800" }, "Location Information")
                    ]),
                    createVNode(_component_UFormGroup, {
                      label: "Displaced From",
                      required: "",
                      error: unref(errors).displacedPlace?.[0]
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_UInput, {
                          modelValue: unref(formData).displacedPlace,
                          "onUpdate:modelValue": ($event) => unref(formData).displacedPlace = $event,
                          placeholder: "Enter the place you were displaced from",
                          disabled: unref(isSubmitting),
                          class: "form-input",
                          ui: { wrapper: unref(errors).displacedPlace ? "border-red-500 focus:ring-red-500" : "" }
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "ui"])
                      ]),
                      _: 1
                    }, 8, ["error"]),
                    createVNode(_component_UFormGroup, {
                      label: "Current Situation",
                      required: "",
                      error: unref(errors).situation?.[0]
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_UTextarea, {
                          modelValue: unref(formData).situation,
                          "onUpdate:modelValue": ($event) => unref(formData).situation = $event,
                          placeholder: "Please describe your current situation and why you need assistance. Be as detailed as possible to help us understand your needs.",
                          disabled: unref(isSubmitting),
                          class: "form-textarea",
                          ui: { wrapper: unref(errors).situation ? "border-red-500 focus:ring-red-500" : "" },
                          rows: 5
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "ui"]),
                        createVNode("div", { class: "flex justify-between items-center mt-1" }, [
                          unref(errors).situation ? (openBlock(), createBlock("p", {
                            key: 0,
                            class: "text-sm text-red-600"
                          }, toDisplayString(unref(errors).situation[0]), 1)) : createCommentVNode("", true),
                          createVNode("p", { class: "text-xs text-gray-500 ml-auto" }, toDisplayString(unref(formData).situation.length) + "/1000 characters ", 1)
                        ])
                      ]),
                      _: 1
                    }, 8, ["error"])
                  ]),
                  createVNode("div", { class: "space-y-6" }, [
                    createVNode("div", { class: "flex items-center space-x-2 pb-2 border-b border-gray-200" }, [
                      createVNode("div", { class: "text-charity-green-600" }, "📎"),
                      createVNode("h3", { class: "text-xl font-semibold text-gray-800" }, "Supporting Documents")
                    ]),
                    createVNode(_component_UFormGroup, {
                      label: "Upload Documents",
                      required: "",
                      error: unref(errors).documents?.[0]
                    }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-charity-green-400 transition-colors duration-200" }, [
                          createVNode("div", { class: "text-6xl text-gray-400 mb-4" }, "📤"),
                          createVNode("div", { class: "space-y-3" }, [
                            createVNode("p", { class: "text-gray-600 font-medium" }, " Click to upload or drag and drop "),
                            createVNode("p", { class: "text-sm text-gray-500" }, " PDF, PNG, JPG up to 5MB each (maximum 5 files) "),
                            createVNode(_component_UButton, {
                              type: "button",
                              variant: "outline",
                              onClick: ($event) => _ctx.$refs.fileInput?.click(),
                              disabled: unref(isSubmitting),
                              class: "mt-4"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(" Choose Files ")
                              ]),
                              _: 1
                            }, 8, ["onClick", "disabled"])
                          ]),
                          createVNode("input", {
                            ref: "fileInput",
                            type: "file",
                            multiple: "",
                            accept: ".pdf,.png,.jpg,.jpeg",
                            onChange: handleFileUpload,
                            class: "hidden"
                          }, null, 544)
                        ]),
                        unref(formData).documents.length > 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "space-y-3 mt-4"
                        }, [
                          createVNode("p", { class: "text-sm font-medium text-gray-700" }, "Uploaded Files:"),
                          (openBlock(true), createBlock(Fragment, null, renderList(unref(formData).documents, (file, index) => {
                            return openBlock(), createBlock("div", {
                              key: index,
                              class: "flex items-center justify-between p-4 bg-gray-50 rounded-lg border"
                            }, [
                              createVNode("div", { class: "flex items-center space-x-3 min-w-0 flex-1" }, [
                                createVNode("div", { class: "text-gray-500 flex-shrink-0" }, "📄"),
                                createVNode("div", { class: "min-w-0 flex-1" }, [
                                  createVNode("p", { class: "text-gray-700 truncate" }, toDisplayString(file.name), 1),
                                  createVNode("p", { class: "text-sm text-gray-500" }, toDisplayString(formatFileSize(file.size)), 1)
                                ])
                              ]),
                              createVNode(_component_UButton, {
                                type: "button",
                                variant: "ghost",
                                size: "sm",
                                onClick: ($event) => removeDocument(index),
                                disabled: unref(isSubmitting),
                                class: "flex-shrink-0 ml-2 text-red-500 hover:text-red-700 hover:bg-red-50"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(" ✕ ")
                                ]),
                                _: 1
                              }, 8, ["onClick", "disabled"])
                            ]);
                          }), 128))
                        ])) : createCommentVNode("", true)
                      ]),
                      _: 1
                    }, 8, ["error"])
                  ]),
                  createVNode("div", { class: "pt-8" }, [
                    createVNode(_component_UButton, {
                      type: "submit",
                      class: "w-full btn-charity-primary h-14 text-lg font-semibold",
                      disabled: unref(isSubmitting),
                      loading: unref(isSubmitting)
                    }, {
                      default: withCtx(() => [
                        unref(isSubmitting) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                          createTextVNode(" Submitting Application... ")
                        ], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                          createTextVNode(" Submit Application ")
                        ], 64))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    createVNode("p", { class: "text-sm text-gray-500 text-center mt-3" }, " By submitting this form, you agree to our terms and conditions and privacy policy. ")
                  ])
                ], 32)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ReliefApplicationForm.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_1 = Object.assign(_sfc_main$3, { __name: "ReliefApplicationForm" });
const _sfc_main$2 = {
  __name: "AdminDashboard",
  __ssrInlineRender: true,
  setup(__props) {
    const { getApplicationStats, getAllApplications, updateAdminSetting } = useApplicationService();
    const stats = ref({
      totalApplications: 0,
      totalIPs: 0,
      maxApplications: 1e3,
      capacityPercentage: 0
    });
    const applications = ref([]);
    const maxApplications = ref(1e3);
    const allowMultipleSubmissions = ref(false);
    const refreshing = ref(false);
    const loadingApplications = ref(false);
    const updatingSettings = ref(false);
    const exporting = ref(false);
    const loadStats = async () => {
      try {
        const data = await getApplicationStats();
        stats.value = data;
        maxApplications.value = data.maxApplications;
      } catch (error) {
        console.error("Error loading stats:", error);
        toast.error("Failed to load statistics");
      }
    };
    const loadApplications = async () => {
      loadingApplications.value = true;
      try {
        const data = await getAllApplications();
        applications.value = data.slice(0, 20);
      } catch (error) {
        console.error("Error loading applications:", error);
        toast.error("Failed to load applications");
      } finally {
        loadingApplications.value = false;
      }
    };
    const refreshStats = async () => {
      refreshing.value = true;
      try {
        await loadStats();
        toast.success("Statistics refreshed");
      } catch (error) {
        toast.error("Failed to refresh statistics");
      } finally {
        refreshing.value = false;
      }
    };
    const updateMaxApplications = async () => {
      updatingSettings.value = true;
      try {
        const result = await updateAdminSetting("max_applications", maxApplications.value);
        if (result.success) {
          await loadStats();
          toast.success("Maximum applications updated");
        } else {
          toast.error("Failed to update setting");
        }
      } catch (error) {
        console.error("Error updating max applications:", error);
        toast.error("Failed to update setting");
      } finally {
        updatingSettings.value = false;
      }
    };
    const updateMultipleSubmissions = async () => {
      try {
        const result = await updateAdminSetting("allow_multiple_submissions", allowMultipleSubmissions.value);
        if (result.success) {
          toast.success("Multiple submissions setting updated");
        } else {
          toast.error("Failed to update setting");
        }
      } catch (error) {
        console.error("Error updating multiple submissions:", error);
        toast.error("Failed to update setting");
      }
    };
    const exportApplications = async () => {
      exporting.value = true;
      try {
        const allApplications = await getAllApplications();
        const headers = ["Name", "ID Number", "Displaced From", "Current Situation", "Submitted At", "IP Address"];
        const csvContent = [
          headers.join(","),
          ...allApplications.map((app) => [
            `"${app.first_name} ${app.middle_name} ${app.last_name}".trim()`,
            `"${app.id_number}"`,
            `"${app.displaced_place}"`,
            `"${app.situation.replace(/"/g, '""')}"`,
            `"${formatDate(app.submitted_at)}"`,
            `"${app.ip_address}"`
          ].join(","))
        ].join("\n");
        const blob = new Blob([csvContent], { type: "text/csv" });
        const url = (void 0).URL.createObjectURL(blob);
        const link = (void 0).createElement("a");
        link.href = url;
        link.download = `relief-applications-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.csv`;
        link.click();
        (void 0).URL.revokeObjectURL(url);
        toast.success("Applications exported successfully");
      } catch (error) {
        console.error("Error exporting applications:", error);
        toast.error("Failed to export applications");
      } finally {
        exporting.value = false;
      }
    };
    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UCard = _sfc_main$7;
      const _component_UFormGroup = resolveComponent("UFormGroup");
      const _component_UInput = _sfc_main$5;
      const _component_UButton = _sfc_main$9;
      const _component_UToggle = resolveComponent("UToggle");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "container-responsive py-8" }, _attrs))}><div class="mb-8"><h1 class="text-3xl font-bold text-charity-green-700 mb-2">Admin Dashboard</h1><p class="text-gray-600">Manage relief program applications and system settings</p></div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">`);
      _push(ssrRenderComponent(_component_UCard, { class: "card-charity" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-sm font-medium text-gray-600"${_scopeId}>Total Applications</p><p class="text-2xl font-bold text-charity-green-700"${_scopeId}>${ssrInterpolate(unref(stats).totalApplications)}</p></div><div class="text-3xl"${_scopeId}>📝</div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between" }, [
                createVNode("div", null, [
                  createVNode("p", { class: "text-sm font-medium text-gray-600" }, "Total Applications"),
                  createVNode("p", { class: "text-2xl font-bold text-charity-green-700" }, toDisplayString(unref(stats).totalApplications), 1)
                ]),
                createVNode("div", { class: "text-3xl" }, "📝")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UCard, { class: "card-charity" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-sm font-medium text-gray-600"${_scopeId}>Unique Devices</p><p class="text-2xl font-bold text-blue-600"${_scopeId}>${ssrInterpolate(unref(stats).totalIPs)}</p></div><div class="text-3xl"${_scopeId}>📱</div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between" }, [
                createVNode("div", null, [
                  createVNode("p", { class: "text-sm font-medium text-gray-600" }, "Unique Devices"),
                  createVNode("p", { class: "text-2xl font-bold text-blue-600" }, toDisplayString(unref(stats).totalIPs), 1)
                ]),
                createVNode("div", { class: "text-3xl" }, "📱")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UCard, { class: "card-charity" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-sm font-medium text-gray-600"${_scopeId}>Capacity Used</p><p class="text-2xl font-bold text-orange-600"${_scopeId}>${ssrInterpolate(unref(stats).capacityPercentage)}%</p></div><div class="text-3xl"${_scopeId}>📊</div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between" }, [
                createVNode("div", null, [
                  createVNode("p", { class: "text-sm font-medium text-gray-600" }, "Capacity Used"),
                  createVNode("p", { class: "text-2xl font-bold text-orange-600" }, toDisplayString(unref(stats).capacityPercentage) + "%", 1)
                ]),
                createVNode("div", { class: "text-3xl" }, "📊")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UCard, { class: "card-charity" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-sm font-medium text-gray-600"${_scopeId}>Max Applications</p><p class="text-2xl font-bold text-purple-600"${_scopeId}>${ssrInterpolate(unref(stats).maxApplications)}</p></div><div class="text-3xl"${_scopeId}>🎯</div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between" }, [
                createVNode("div", null, [
                  createVNode("p", { class: "text-sm font-medium text-gray-600" }, "Max Applications"),
                  createVNode("p", { class: "text-2xl font-bold text-purple-600" }, toDisplayString(unref(stats).maxApplications), 1)
                ]),
                createVNode("div", { class: "text-3xl" }, "🎯")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_UCard, { class: "mb-8" }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h3 class="text-lg font-semibold text-gray-800"${_scopeId}>Program Capacity</h3>`);
          } else {
            return [
              createVNode("h3", { class: "text-lg font-semibold text-gray-800" }, "Program Capacity")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-4"${_scopeId}><div class="flex justify-between text-sm text-gray-600"${_scopeId}><span${_scopeId}>${ssrInterpolate(unref(stats).totalApplications)} of ${ssrInterpolate(unref(stats).maxApplications)} applications</span><span${_scopeId}>${ssrInterpolate(unref(stats).capacityPercentage)}% full</span></div><div class="w-full bg-gray-200 rounded-full h-3"${_scopeId}><div class="${ssrRenderClass([unref(stats).capacityPercentage >= 90 ? "bg-red-500" : unref(stats).capacityPercentage >= 70 ? "bg-orange-500" : "bg-charity-green-500", "h-3 rounded-full transition-all duration-500"])}" style="${ssrRenderStyle({ width: `${Math.min(unref(stats).capacityPercentage, 100)}%` })}"${_scopeId}></div></div><div class="flex justify-between text-xs text-gray-500"${_scopeId}><span${_scopeId}>0</span><span${_scopeId}>${ssrInterpolate(Math.floor(unref(stats).maxApplications * 0.5))}</span><span${_scopeId}>${ssrInterpolate(unref(stats).maxApplications)}</span></div></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4" }, [
                createVNode("div", { class: "flex justify-between text-sm text-gray-600" }, [
                  createVNode("span", null, toDisplayString(unref(stats).totalApplications) + " of " + toDisplayString(unref(stats).maxApplications) + " applications", 1),
                  createVNode("span", null, toDisplayString(unref(stats).capacityPercentage) + "% full", 1)
                ]),
                createVNode("div", { class: "w-full bg-gray-200 rounded-full h-3" }, [
                  createVNode("div", {
                    class: ["h-3 rounded-full transition-all duration-500", unref(stats).capacityPercentage >= 90 ? "bg-red-500" : unref(stats).capacityPercentage >= 70 ? "bg-orange-500" : "bg-charity-green-500"],
                    style: { width: `${Math.min(unref(stats).capacityPercentage, 100)}%` }
                  }, null, 6)
                ]),
                createVNode("div", { class: "flex justify-between text-xs text-gray-500" }, [
                  createVNode("span", null, "0"),
                  createVNode("span", null, toDisplayString(Math.floor(unref(stats).maxApplications * 0.5)), 1),
                  createVNode("span", null, toDisplayString(unref(stats).maxApplications), 1)
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">`);
      _push(ssrRenderComponent(_component_UCard, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h3 class="text-lg font-semibold text-gray-800"${_scopeId}>System Settings</h3>`);
          } else {
            return [
              createVNode("h3", { class: "text-lg font-semibold text-gray-800" }, "System Settings")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-6"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UFormGroup, { label: "Maximum Applications" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex space-x-2"${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_UInput, {
                    modelValue: unref(maxApplications),
                    "onUpdate:modelValue": ($event) => isRef(maxApplications) ? maxApplications.value = $event : null,
                    type: "number",
                    min: "1",
                    max: "10000",
                    class: "flex-1"
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_UButton, {
                    onClick: updateMaxApplications,
                    loading: unref(updatingSettings),
                    class: "btn-charity-primary"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` Update `);
                      } else {
                        return [
                          createTextVNode(" Update ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex space-x-2" }, [
                      createVNode(_component_UInput, {
                        modelValue: unref(maxApplications),
                        "onUpdate:modelValue": ($event) => isRef(maxApplications) ? maxApplications.value = $event : null,
                        type: "number",
                        min: "1",
                        max: "10000",
                        class: "flex-1"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                      createVNode(_component_UButton, {
                        onClick: updateMaxApplications,
                        loading: unref(updatingSettings),
                        class: "btn-charity-primary"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Update ")
                        ]),
                        _: 1
                      }, 8, ["loading"])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UFormGroup, { label: "Allow Multiple Submissions" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center justify-between"${_scopeId2}><span class="text-sm text-gray-600"${_scopeId2}> Allow users to submit multiple applications from the same device </span>`);
                  _push3(ssrRenderComponent(_component_UToggle, {
                    modelValue: unref(allowMultipleSubmissions),
                    "onUpdate:modelValue": ($event) => isRef(allowMultipleSubmissions) ? allowMultipleSubmissions.value = $event : null,
                    onChange: updateMultipleSubmissions
                  }, null, _parent3, _scopeId2));
                  _push3(`</div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center justify-between" }, [
                      createVNode("span", { class: "text-sm text-gray-600" }, " Allow users to submit multiple applications from the same device "),
                      createVNode(_component_UToggle, {
                        modelValue: unref(allowMultipleSubmissions),
                        "onUpdate:modelValue": ($event) => isRef(allowMultipleSubmissions) ? allowMultipleSubmissions.value = $event : null,
                        onChange: updateMultipleSubmissions
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-6" }, [
                createVNode(_component_UFormGroup, { label: "Maximum Applications" }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "flex space-x-2" }, [
                      createVNode(_component_UInput, {
                        modelValue: unref(maxApplications),
                        "onUpdate:modelValue": ($event) => isRef(maxApplications) ? maxApplications.value = $event : null,
                        type: "number",
                        min: "1",
                        max: "10000",
                        class: "flex-1"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                      createVNode(_component_UButton, {
                        onClick: updateMaxApplications,
                        loading: unref(updatingSettings),
                        class: "btn-charity-primary"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Update ")
                        ]),
                        _: 1
                      }, 8, ["loading"])
                    ])
                  ]),
                  _: 1
                }),
                createVNode(_component_UFormGroup, { label: "Allow Multiple Submissions" }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "flex items-center justify-between" }, [
                      createVNode("span", { class: "text-sm text-gray-600" }, " Allow users to submit multiple applications from the same device "),
                      createVNode(_component_UToggle, {
                        modelValue: unref(allowMultipleSubmissions),
                        "onUpdate:modelValue": ($event) => isRef(allowMultipleSubmissions) ? allowMultipleSubmissions.value = $event : null,
                        onChange: updateMultipleSubmissions
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ])
                  ]),
                  _: 1
                })
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UCard, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h3 class="text-lg font-semibold text-gray-800"${_scopeId}>Quick Actions</h3>`);
          } else {
            return [
              createVNode("h3", { class: "text-lg font-semibold text-gray-800" }, "Quick Actions")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              onClick: exportApplications,
              loading: unref(exporting),
              variant: "outline",
              class: "w-full"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="mr-2"${_scopeId2}>📥</div> Export Applications (CSV) `);
                } else {
                  return [
                    createVNode("div", { class: "mr-2" }, "📥"),
                    createTextVNode(" Export Applications (CSV) ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              onClick: refreshStats,
              loading: unref(refreshing),
              variant: "outline",
              class: "w-full"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="mr-2"${_scopeId2}>🔄</div> Refresh Statistics `);
                } else {
                  return [
                    createVNode("div", { class: "mr-2" }, "🔄"),
                    createTextVNode(" Refresh Statistics ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4" }, [
                createVNode(_component_UButton, {
                  onClick: exportApplications,
                  loading: unref(exporting),
                  variant: "outline",
                  class: "w-full"
                }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "mr-2" }, "📥"),
                    createTextVNode(" Export Applications (CSV) ")
                  ]),
                  _: 1
                }, 8, ["loading"]),
                createVNode(_component_UButton, {
                  onClick: refreshStats,
                  loading: unref(refreshing),
                  variant: "outline",
                  class: "w-full"
                }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "mr-2" }, "🔄"),
                    createTextVNode(" Refresh Statistics ")
                  ]),
                  _: 1
                }, 8, ["loading"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_UCard, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex justify-between items-center"${_scopeId}><h3 class="text-lg font-semibold text-gray-800"${_scopeId}>Recent Applications</h3>`);
            _push2(ssrRenderComponent(_component_UButton, {
              onClick: loadApplications,
              loading: unref(loadingApplications),
              variant: "ghost",
              size: "sm"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` 🔄 Refresh `);
                } else {
                  return [
                    createTextVNode(" 🔄 Refresh ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex justify-between items-center" }, [
                createVNode("h3", { class: "text-lg font-semibold text-gray-800" }, "Recent Applications"),
                createVNode(_component_UButton, {
                  onClick: loadApplications,
                  loading: unref(loadingApplications),
                  variant: "ghost",
                  size: "sm"
                }, {
                  default: withCtx(() => [
                    createTextVNode(" 🔄 Refresh ")
                  ]),
                  _: 1
                }, 8, ["loading"])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="overflow-x-auto"${_scopeId}><table class="min-w-full divide-y divide-gray-200"${_scopeId}><thead class="bg-gray-50"${_scopeId}><tr${_scopeId}><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"${_scopeId}> Name </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"${_scopeId}> ID Number </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"${_scopeId}> Displaced From </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"${_scopeId}> Submitted </th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"${_scopeId}> IP Address </th></tr></thead><tbody class="bg-white divide-y divide-gray-200"${_scopeId}><!--[-->`);
            ssrRenderList(unref(applications), (application) => {
              _push2(`<tr class="hover:bg-gray-50"${_scopeId}><td class="px-6 py-4 whitespace-nowrap"${_scopeId}><div class="text-sm font-medium text-gray-900"${_scopeId}>${ssrInterpolate(application.first_name)} ${ssrInterpolate(application.middle_name)} ${ssrInterpolate(application.last_name)}</div></td><td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500"${_scopeId}>${ssrInterpolate(application.id_number)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500"${_scopeId}>${ssrInterpolate(application.displaced_place)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500"${_scopeId}>${ssrInterpolate(formatDate(application.submitted_at))}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500"${_scopeId}>${ssrInterpolate(application.ip_address)}</td></tr>`);
            });
            _push2(`<!--]--></tbody></table>`);
            if (unref(applications).length === 0) {
              _push2(`<div class="text-center py-8 text-gray-500"${_scopeId}> No applications found </div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "overflow-x-auto" }, [
                createVNode("table", { class: "min-w-full divide-y divide-gray-200" }, [
                  createVNode("thead", { class: "bg-gray-50" }, [
                    createVNode("tr", null, [
                      createVNode("th", { class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" }, " Name "),
                      createVNode("th", { class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" }, " ID Number "),
                      createVNode("th", { class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" }, " Displaced From "),
                      createVNode("th", { class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" }, " Submitted "),
                      createVNode("th", { class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" }, " IP Address ")
                    ])
                  ]),
                  createVNode("tbody", { class: "bg-white divide-y divide-gray-200" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(applications), (application) => {
                      return openBlock(), createBlock("tr", {
                        key: application.id,
                        class: "hover:bg-gray-50"
                      }, [
                        createVNode("td", { class: "px-6 py-4 whitespace-nowrap" }, [
                          createVNode("div", { class: "text-sm font-medium text-gray-900" }, toDisplayString(application.first_name) + " " + toDisplayString(application.middle_name) + " " + toDisplayString(application.last_name), 1)
                        ]),
                        createVNode("td", { class: "px-6 py-4 whitespace-nowrap text-sm text-gray-500" }, toDisplayString(application.id_number), 1),
                        createVNode("td", { class: "px-6 py-4 whitespace-nowrap text-sm text-gray-500" }, toDisplayString(application.displaced_place), 1),
                        createVNode("td", { class: "px-6 py-4 whitespace-nowrap text-sm text-gray-500" }, toDisplayString(formatDate(application.submitted_at)), 1),
                        createVNode("td", { class: "px-6 py-4 whitespace-nowrap text-sm text-gray-500" }, toDisplayString(application.ip_address), 1)
                      ]);
                    }), 128))
                  ])
                ]),
                unref(applications).length === 0 ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "text-center py-8 text-gray-500"
                }, " No applications found ")) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AdminDashboard.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main$2, { __name: "AdminDashboard" });
const _sfc_main$1 = {
  __name: "AppFooter",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UInput = _sfc_main$5;
      const _component_UButton = _sfc_main$9;
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "bg-white border-t border-gray-200 mt-auto" }, _attrs))}><div class="container-responsive py-12"><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8"><div class="lg:col-span-2"><div class="flex items-center space-x-3 mb-4"><img${ssrRenderAttr("src", _imports_0)} alt="Hand of Giving" class="h-8 w-8"><h3 class="text-xl font-bold text-charity-green-700">Hand of Giving</h3></div><p class="text-gray-600 mb-4 leading-relaxed"> Dedicated to providing relief and support to those in need. Together, we can make a meaningful difference in people&#39;s lives and build stronger, more compassionate communities. </p><p class="text-sm text-gray-500"><strong>Registered Charity • Tax ID:</strong> 12-3456789 </p></div><div><h4 class="text-lg font-semibold text-gray-800 mb-4">Contact Us</h4><div class="space-y-3"><a href="mailto:info@handofgiving.org" class="flex items-center space-x-2 text-gray-600 hover:text-charity-green-600 transition-colors"><div class="w-5 h-5">📧</div><span>info@handofgiving.org</span></a><a href="tel:+15551234567" class="flex items-center space-x-2 text-gray-600 hover:text-charity-green-600 transition-colors"><div class="w-5 h-5">📞</div><span>+1 (555) 123-4567</span></a><div class="flex items-center space-x-2 text-gray-600"><div class="w-5 h-5">📍</div><span>123 Charity Street, Hope City</span></div></div><div class="mt-6"><h5 class="font-semibold text-gray-700 mb-2">Office Hours</h5><div class="text-sm text-gray-600 space-y-1"><div class="flex justify-between"><span>Monday - Friday:</span><span>9:00 AM - 5:00 PM</span></div><div class="flex justify-between"><span>Saturday:</span><span>10:00 AM - 2:00 PM</span></div><div class="flex justify-between"><span>Sunday:</span><span>Closed</span></div></div></div></div><div><h4 class="text-lg font-semibold text-gray-800 mb-4">Quick Links</h4><div class="space-y-2"><a href="#" class="block text-gray-600 hover:text-charity-green-600 transition-colors"> About Our Mission </a><a href="#" class="block text-gray-600 hover:text-charity-green-600 transition-colors"> How We Help </a><a href="#" class="block text-gray-600 hover:text-charity-green-600 transition-colors"> Volunteer Opportunities </a><a href="#" class="block text-gray-600 hover:text-charity-green-600 transition-colors"> Donate Now </a><a href="#" class="block text-gray-600 hover:text-charity-green-600 transition-colors"> Contact Support </a></div></div></div><div class="border-t border-gray-200 pt-8 mb-8"><div class="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0"><div><h4 class="text-lg font-semibold text-gray-800 mb-2">Connect With Us</h4><div class="flex space-x-4"><a href="#" class="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors" aria-label="Follow us on Facebook"><div class="text-sm">f</div></a><a href="#" class="w-10 h-10 bg-blue-400 text-white rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors" aria-label="Follow us on Twitter"><div class="text-sm">t</div></a><a href="#" class="w-10 h-10 bg-pink-600 text-white rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors" aria-label="Follow us on Instagram"><div class="text-sm">📷</div></a></div></div><div class="text-center sm:text-right"><h5 class="font-semibold text-gray-700 mb-2">Stay Updated</h5><p class="text-sm text-gray-600 mb-3">Subscribe to our newsletter for updates on relief programs and community initiatives.</p><div class="flex space-x-2">`);
      _push(ssrRenderComponent(_component_UInput, {
        placeholder: "Your email address",
        class: "flex-1"
      }, null, _parent));
      _push(ssrRenderComponent(_component_UButton, { class: "btn-charity-primary" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Subscribe `);
          } else {
            return [
              createTextVNode(" Subscribe ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></div><div class="border-t border-gray-200 pt-6"><div class="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0"><div class="text-sm text-gray-600"> © 2025 Hand of Giving. All rights reserved. <span class="mx-2">•</span><span class="text-charity-green-600 font-medium">Making a difference 🤝 together</span></div><div class="flex space-x-6 text-sm"><a href="#" class="text-gray-600 hover:text-charity-green-600 transition-colors"> Privacy Policy </a><a href="#" class="text-gray-600 hover:text-charity-green-600 transition-colors"> Terms of Service </a><a href="#" class="text-gray-600 hover:text-charity-green-600 transition-colors"> Accessibility </a></div></div><div class="text-center mt-6"><div class="inline-flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm"><div class="w-4 h-4">✓</div><span class="font-medium">Verified Charity Organization</span></div></div></div></div></footer>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppFooter.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Hand of Giving - Relief Program Application",
      meta: [
        { name: "description", content: "Apply for charity relief assistance through our secure and confidential application form. Hand of Giving is dedicated to helping those in need." }
      ]
    });
    const currentView = ref("form");
    const processSteps = [
      {
        step: "1",
        title: "Submit Application",
        description: "Fill out the form with your accurate information and upload required documents.",
        icon: "📝"
      },
      {
        step: "2",
        title: "Review Process",
        description: "Our team will carefully review your application and verify the provided information.",
        icon: "🔍"
      },
      {
        step: "3",
        title: "Receive Support",
        description: "If approved, you'll be contacted with details about the relief assistance available.",
        icon: "🤝"
      }
    ];
    const importantInfo = [
      "Applications are processed in the order they are received",
      "All information provided must be accurate and truthful",
      "Supporting documents are required for verification",
      "You will be contacted within 5-7 business days",
      "Only one application per household/device is allowed"
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AppHeader = _sfc_main$8;
      const _component_ReliefApplicationForm = __nuxt_component_1;
      const _component_AdminDashboard = __nuxt_component_2;
      const _component_AppFooter = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen flex flex-col bg-gradient-to-br from-charity-green-50 via-white to-charity-green-50" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_AppHeader, {
        "show-admin-button": unref(currentView) === "form",
        onAdminClick: ($event) => currentView.value = "admin",
        "is-admin-view": unref(currentView) === "admin",
        onBackClick: ($event) => currentView.value = "form"
      }, null, _parent));
      _push(`<main class="flex-1">`);
      if (unref(currentView) === "form") {
        _push(`<div class="container-responsive py-8 lg:py-12"><div class="text-center space-y-6 mb-12 lg:mb-16 animate-fade-in"><div class="space-y-4"><h2 class="heading-responsive font-bold text-charity-green-700 leading-tight"> Relief Program Application </h2><p class="text-responsive text-gray-600 max-w-3xl mx-auto leading-relaxed"> We&#39;re here to help those in need during difficult times. Please fill out this application form to apply for our relief program. All information will be kept confidential and used solely for program evaluation. </p></div><div class="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8 mt-8"><div class="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-charity-green-100"><div class="w-3 h-3 bg-charity-green-500 rounded-full animate-pulse"></div><span class="text-sm font-medium text-gray-700">Secure &amp; Confidential</span></div><div class="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-charity-green-100"><div class="w-3 h-3 bg-charity-green-500 rounded-full animate-pulse"></div><span class="text-sm font-medium text-gray-700">Fast Processing</span></div><div class="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-charity-green-100"><div class="w-3 h-3 bg-charity-green-500 rounded-full animate-pulse"></div><span class="text-sm font-medium text-gray-700">Free Support</span></div></div></div><div class="animate-slide-up">`);
        _push(ssrRenderComponent(_component_ReliefApplicationForm, null, null, _parent));
        _push(`</div><div class="mt-16 lg:mt-20"><div class="text-center mb-12"><h3 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-charity-green-700 mb-4"> How It Works </h3><p class="text-responsive text-gray-600 max-w-2xl mx-auto"> Our simple three-step process ensures your application is handled efficiently and with care. </p></div><div class="grid grid-cols-1 md:grid-cols-3 gap-8"><!--[-->`);
        ssrRenderList(processSteps, (step, index) => {
          _push(`<div class="card-charity-hover p-8 text-center group" style="${ssrRenderStyle({ animationDelay: `${index * 0.1}s` })}"><div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-200">${ssrInterpolate(step.icon)}</div><div class="w-14 h-14 bg-charity-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-charity-green-200 transition-colors duration-200"><span class="text-charity-green-700 font-bold text-xl">${ssrInterpolate(step.step)}</span></div><h4 class="text-xl font-semibold text-charity-green-700 mb-3">${ssrInterpolate(step.title)}</h4><p class="text-gray-600 leading-relaxed">${ssrInterpolate(step.description)}</p></div>`);
        });
        _push(`<!--]--></div></div><div class="mt-16 lg:mt-20"><div class="card-charity p-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200"><div class="flex items-start space-x-4"><div class="flex-shrink-0"><div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center"><span class="text-blue-600 text-xl">ℹ️</span></div></div><div class="flex-1 min-w-0"><h3 class="text-xl font-semibold text-blue-800 mb-4"> Important Information </h3><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-blue-700"><!--[-->`);
        ssrRenderList(importantInfo, (info) => {
          _push(`<div class="flex items-start space-x-2"><span class="text-blue-500 mt-1">•</span><span>${ssrInterpolate(info)}</span></div>`);
        });
        _push(`<!--]--></div></div></div></div></div></div>`);
      } else {
        _push(`<div class="animate-fade-in">`);
        _push(ssrRenderComponent(_component_AdminDashboard, null, null, _parent));
        _push(`</div>`);
      }
      _push(`</main>`);
      _push(ssrRenderComponent(_component_AppFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-Dqm_FMzj.mjs.map
