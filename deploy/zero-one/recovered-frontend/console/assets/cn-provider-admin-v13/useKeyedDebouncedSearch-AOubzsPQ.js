import { d as S, c as K, e as m, f as u, q as N, F as M, g as e, h as r, i as s, l as k, n as b, j as V, _ as q, s as R, X as U, p as E, a as j, z as F, B as C, y as H, o as L } from "./cnProviderAdminLeaf-B5ZOg-y8.js";
import { S as O } from "./ConfirmDialog.vue_vue_type_script_setup_true_lang-DrCv4tC5.js";
import { C as D, k as A, l as W, n as G, _ as X, i as Y, R as Z, v as J } from "./ModelTagInput.vue_vue_type_script_setup_true_lang-DtZq6bJL.js";
const Q = { class: "w-20" }, ee = { class: "text-xs text-gray-400" }, te = ["value"], ne = { class: "w-20" }, le = { class: "text-xs text-gray-400" }, se = { class: "text-gray-300" }, ae = ["value"], ie = { class: "flex-1" }, re = { class: "text-xs text-gray-400" }, oe = {
  key: 0,
  class: "text-red-500"
}, de = ["value"], me = { class: "flex-1" }, ue = { class: "text-xs text-gray-400" }, ce = {
  key: 0,
  class: "text-red-500"
}, pe = ["value"], xe = { class: "flex-1" }, ge = { class: "text-xs text-gray-400" }, ve = ["value"], ye = { class: "flex-1" }, fe = { class: "text-xs text-gray-400" }, he = ["value"], _e = { class: "w-24" }, be = { class: "text-xs text-gray-400" }, ke = ["value", "placeholder"], $e = { class: "w-20" }, we = { class: "text-xs text-gray-400" }, Ie = ["value"], Pe = { class: "w-20" }, Me = { class: "text-xs text-gray-400" }, Te = { class: "text-gray-300" }, Ve = ["value"], Ee = { class: "flex-1" }, Ce = { class: "text-xs text-gray-400" }, Re = {
  key: 0,
  class: "text-red-500"
}, qe = ["value"], z = /* @__PURE__ */ S({
  __name: "IntervalRow",
  props: {
    interval: {},
    mode: {}
  },
  emits: ["update", "remove"],
  setup(l, { emit: T }) {
    const { t } = K(), o = l, f = T, g = R(() => {
      const d = o.interval;
      return (d.input_price == null || d.input_price === "") && (d.output_price == null || d.output_price === "") && (d.cache_write_price == null || d.cache_write_price === "") && (d.cache_read_price == null || d.cache_read_price === "") && (d.per_request_price == null || d.per_request_price === "");
    });
    function y(d, i) {
      f("update", { ...o.interval, [d]: i === "" ? null : i });
    }
    function w(d) {
      const i = parseInt(d, 10);
      return isNaN(i) ? 0 : i;
    }
    function p(d) {
      if (d === "") return null;
      const i = parseInt(d, 10);
      return isNaN(i) ? null : i;
    }
    return (d, i) => (m(), u("div", {
      class: N(["flex items-start gap-2 rounded border p-2", g.value ? "border-red-400 bg-red-50 dark:border-red-500 dark:bg-red-950/20" : "border-gray-200 bg-white dark:border-dark-500 dark:bg-dark-700"])
    }, [
      l.mode === "token" ? (m(), u(M, { key: 0 }, [
        e("div", Q, [
          e("label", ee, r(s(t)("admin.channels.form.minTokens")), 1),
          e("input", {
            value: l.interval.min_tokens,
            onInput: i[0] || (i[0] = (x) => y("min_tokens", w(x.target.value))),
            type: "number",
            min: "0",
            class: "input mt-0.5 text-xs"
          }, null, 40, te)
        ]),
        e("div", ne, [
          e("label", le, [
            k(r(s(t)("admin.channels.form.maxTokens")) + " ", 1),
            e("span", se, r(s(t)("admin.channels.form.inclusive")), 1)
          ]),
          e("input", {
            value: l.interval.max_tokens ?? "",
            onInput: i[1] || (i[1] = (x) => y("max_tokens", p(x.target.value))),
            type: "number",
            min: "0",
            class: "input mt-0.5 text-xs",
            placeholder: "∞"
          }, null, 40, ae)
        ]),
        e("div", ie, [
          e("label", re, [
            k(r(s(t)("admin.channels.form.inputPrice")) + " ", 1),
            g.value ? (m(), u("span", oe, "*")) : b("", !0),
            i[11] || (i[11] = k()),
            i[12] || (i[12] = e("span", { class: "text-gray-300" }, "$/M", -1))
          ]),
          e("input", {
            value: l.interval.input_price,
            onInput: i[2] || (i[2] = (x) => y("input_price", x.target.value)),
            type: "number",
            step: "any",
            min: "0",
            class: "input mt-0.5 text-xs"
          }, null, 40, de)
        ]),
        e("div", me, [
          e("label", ue, [
            k(r(s(t)("admin.channels.form.outputPrice")) + " ", 1),
            g.value ? (m(), u("span", ce, "*")) : b("", !0),
            i[13] || (i[13] = k()),
            i[14] || (i[14] = e("span", { class: "text-gray-300" }, "$/M", -1))
          ]),
          e("input", {
            value: l.interval.output_price,
            onInput: i[3] || (i[3] = (x) => y("output_price", x.target.value)),
            type: "number",
            step: "any",
            min: "0",
            class: "input mt-0.5 text-xs"
          }, null, 40, pe)
        ]),
        e("div", xe, [
          e("label", ge, [
            k(r(s(t)("admin.channels.form.cacheWritePriceShort")) + " ", 1),
            i[15] || (i[15] = e("span", { class: "text-gray-300" }, "$/M", -1))
          ]),
          e("input", {
            value: l.interval.cache_write_price,
            onInput: i[4] || (i[4] = (x) => y("cache_write_price", x.target.value)),
            type: "number",
            step: "any",
            min: "0",
            class: "input mt-0.5 text-xs"
          }, null, 40, ve)
        ]),
        e("div", ye, [
          e("label", fe, [
            k(r(s(t)("admin.channels.form.cacheReadPriceShort")) + " ", 1),
            i[16] || (i[16] = e("span", { class: "text-gray-300" }, "$/M", -1))
          ]),
          e("input", {
            value: l.interval.cache_read_price,
            onInput: i[5] || (i[5] = (x) => y("cache_read_price", x.target.value)),
            type: "number",
            step: "any",
            min: "0",
            class: "input mt-0.5 text-xs"
          }, null, 40, he)
        ])
      ], 64)) : (m(), u(M, { key: 1 }, [
        e("div", _e, [
          e("label", be, r(l.mode === "image" ? s(t)("admin.channels.form.resolution") : s(t)("admin.channels.form.tierLabel")), 1),
          e("input", {
            value: l.interval.tier_label,
            onInput: i[6] || (i[6] = (x) => y("tier_label", x.target.value)),
            type: "text",
            class: "input mt-0.5 text-xs",
            placeholder: l.mode === "image" ? "1K / 2K / 4K / 8K" : ""
          }, null, 40, ke)
        ]),
        e("div", $e, [
          e("label", we, r(s(t)("admin.channels.form.minTokens")), 1),
          e("input", {
            value: l.interval.min_tokens,
            onInput: i[7] || (i[7] = (x) => y("min_tokens", w(x.target.value))),
            type: "number",
            min: "0",
            class: "input mt-0.5 text-xs"
          }, null, 40, Ie)
        ]),
        e("div", Pe, [
          e("label", Me, [
            k(r(s(t)("admin.channels.form.maxTokens")) + " ", 1),
            e("span", Te, r(s(t)("admin.channels.form.inclusive")), 1)
          ]),
          e("input", {
            value: l.interval.max_tokens ?? "",
            onInput: i[8] || (i[8] = (x) => y("max_tokens", p(x.target.value))),
            type: "number",
            min: "0",
            class: "input mt-0.5 text-xs",
            placeholder: "∞"
          }, null, 40, Ve)
        ]),
        e("div", Ee, [
          e("label", Ce, [
            k(r(s(t)("admin.channels.form.perRequestPrice")) + " ", 1),
            g.value ? (m(), u("span", Re, "*")) : b("", !0),
            i[17] || (i[17] = k()),
            i[18] || (i[18] = e("span", { class: "text-gray-300" }, "$", -1))
          ]),
          e("input", {
            value: l.interval.per_request_price,
            onInput: i[9] || (i[9] = (x) => y("per_request_price", x.target.value)),
            type: "number",
            step: "any",
            min: "0",
            class: "input mt-0.5 text-xs"
          }, null, 40, qe)
        ])
      ], 64)),
      e("button", {
        type: "button",
        onClick: i[10] || (i[10] = (x) => f("remove")),
        class: "mt-4 rounded p-0.5 text-gray-400 hover:text-red-500"
      }, [
        V(q, {
          name: "x",
          size: "sm"
        })
      ])
    ], 2));
  }
}), ze = { class: "mt-3 border-t border-gray-200 pt-3 dark:border-dark-600" }, Ne = { class: "flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between" }, Se = { class: "min-w-0 flex-1 sm:max-w-sm" }, Ke = { class: "block text-xs font-medium text-gray-500 dark:text-gray-400" }, Ue = { class: "mt-2 block text-xs text-gray-400" }, Oe = {
  key: 0,
  class: "mt-3 space-y-3"
}, Be = { class: "min-w-0" }, je = ["for"], Fe = ["id", "value", "onInput"], He = { class: "min-w-0" }, Le = ["for"], De = ["id", "value", "onInput"], Ae = { class: "min-w-0" }, We = ["for"], Ge = ["id", "value", "onInput", "onBlur"], Xe = ["title", "aria-label", "data-testid", "onClick"], Ye = /* @__PURE__ */ S({
  __name: "TimePricingSection",
  props: {
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(l, { emit: T }) {
    var P;
    const { t } = K(), o = l, f = T, g = `time-pricing-${(P = U()) == null ? void 0 : P.uid}`, y = D.map((v) => {
      const _ = A(v);
      return { value: v, label: _ ? `${v} (${_})` : v };
    });
    function w(v) {
      f("update:modelValue", { ...o.modelValue, timezone: String(v ?? "") });
    }
    function p(v) {
      const _ = v.replace(/：/g, ":");
      return _ === "24:00:00" ? "00:00:00" : _;
    }
    function d() {
      f("update:modelValue", {
        ...o.modelValue,
        periods: [
          ...o.modelValue.periods,
          { start_time: "", end_time: "", multiplier: "1.00" }
        ]
      });
    }
    function i(v, _, c) {
      const n = o.modelValue.periods.map((a, h) => h === v ? { ...a, [_]: c } : a);
      f("update:modelValue", { ...o.modelValue, periods: n });
    }
    function x(v, _) {
      W(_) && i(v, "multiplier", Number(_).toFixed(2));
    }
    function I(v) {
      f("update:modelValue", {
        ...o.modelValue,
        periods: o.modelValue.periods.filter((_, c) => c !== v)
      });
    }
    return (v, _) => (m(), u("section", ze, [
      e("div", Ne, [
        e("div", Se, [
          e("label", Ke, r(s(t)("admin.channels.form.timePricing")), 1),
          e("label", Ue, r(s(t)("admin.channels.form.timezone")), 1),
          V(O, {
            "model-value": l.modelValue.timezone,
            options: s(y),
            "aria-label": s(t)("admin.channels.form.timezone"),
            searchable: "",
            creatable: "",
            class: "mt-1 w-full",
            "onUpdate:modelValue": w
          }, null, 8, ["model-value", "options", "aria-label"])
        ]),
        e("button", {
          type: "button",
          class: "self-start text-xs text-primary-600 hover:text-primary-700 sm:self-end sm:pb-2",
          "data-testid": "add-time-period",
          onClick: d
        }, " + " + r(s(t)("admin.channels.form.addTimePeriod")), 1)
      ]),
      l.modelValue.periods.length > 0 ? (m(), u("div", Oe, [
        (m(!0), u(M, null, E(l.modelValue.periods, (c, n) => (m(), u("div", {
          key: n,
          class: "grid grid-cols-1 gap-2 border-t border-gray-200 pt-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_2rem] sm:items-end dark:border-dark-600"
        }, [
          e("div", Be, [
            e("label", {
              for: `${g}-start-${n}`,
              class: "block text-xs text-gray-400"
            }, r(s(t)("admin.channels.form.startTime")), 9, je),
            e("input", {
              id: `${g}-start-${n}`,
              value: c.start_time,
              type: "text",
              inputmode: "numeric",
              maxlength: "8",
              placeholder: "HH:mm:ss",
              pattern: "[0-9]{2}:[0-9]{2}:[0-9]{2}",
              autocomplete: "off",
              class: "input mt-1 w-full text-sm",
              onInput: (a) => i(n, "start_time", p(a.target.value))
            }, null, 40, Fe)
          ]),
          e("div", He, [
            e("label", {
              for: `${g}-end-${n}`,
              class: "block text-xs text-gray-400"
            }, r(s(t)("admin.channels.form.endTime")), 9, Le),
            e("input", {
              id: `${g}-end-${n}`,
              value: c.end_time,
              type: "text",
              inputmode: "numeric",
              maxlength: "8",
              placeholder: "HH:mm:ss",
              pattern: "[0-9]{2}:[0-9]{2}:[0-9]{2}",
              autocomplete: "off",
              class: "input mt-1 w-full text-sm",
              onInput: (a) => i(n, "end_time", p(a.target.value))
            }, null, 40, De)
          ]),
          e("div", Ae, [
            e("label", {
              for: `${g}-multiplier-${n}`,
              class: "block text-xs text-gray-400"
            }, r(s(t)("admin.channels.form.multiplier")), 9, We),
            e("input", {
              id: `${g}-multiplier-${n}`,
              value: c.multiplier,
              type: "number",
              min: "0.01",
              step: "0.01",
              class: "input mt-1 w-full text-sm",
              onInput: (a) => i(n, "multiplier", a.target.value),
              onBlur: (a) => x(n, a.target.value)
            }, null, 40, Ge)
          ]),
          e("button", {
            type: "button",
            class: "flex h-8 w-8 items-center justify-center rounded text-gray-400 hover:text-red-500",
            title: s(t)("admin.channels.form.removeTimePeriod"),
            "aria-label": s(t)("admin.channels.form.removeTimePeriod"),
            "data-testid": `remove-time-period-${n}`,
            onClick: (a) => I(n)
          }, [
            V(q, {
              name: "trash",
              size: "sm"
            })
          ], 8, Xe)
        ]))), 128))
      ])) : b("", !0)
    ]));
  }
}), Ze = { class: "rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-dark-600 dark:bg-dark-800" }, Je = {
  key: 0,
  class: "flex min-w-0 flex-1 items-center gap-2 overflow-hidden"
}, Qe = { class: "flex min-w-0 flex-1 flex-wrap items-center gap-1" }, et = {
  key: 0,
  class: "whitespace-nowrap text-xs text-gray-400"
}, tt = {
  key: 1,
  class: "text-xs italic text-gray-400"
}, nt = { class: "flex-shrink-0 rounded-full bg-primary-100 px-2 py-0.5 text-xs font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300" }, lt = {
  key: 1,
  class: "flex-1 text-xs font-medium text-gray-500 dark:text-gray-400"
}, st = { class: "collapsible-inner" }, at = { class: "mt-3 flex items-start gap-2" }, it = { class: "flex-1" }, rt = { class: "text-xs font-medium text-gray-500 dark:text-gray-400" }, ot = { class: "w-40" }, dt = { class: "text-xs font-medium text-gray-500 dark:text-gray-400" }, mt = { key: 0 }, ut = { class: "mt-3 block text-xs font-medium text-gray-500 dark:text-gray-400" }, ct = { class: "mt-1 grid grid-cols-2 gap-2 sm:grid-cols-6" }, pt = { class: "text-xs text-gray-400" }, xt = ["value", "placeholder"], gt = { class: "text-xs text-gray-400" }, vt = ["value", "placeholder"], yt = { class: "text-xs text-gray-400" }, ft = ["value", "placeholder"], ht = { class: "text-xs text-gray-400" }, _t = ["value", "placeholder"], bt = { class: "text-xs text-gray-400" }, kt = ["value", "placeholder"], $t = { class: "text-xs text-gray-400" }, wt = ["value", "placeholder"], It = {
  key: 0,
  class: "mt-3 grid max-w-3xl grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
}, Pt = { class: "text-xs text-gray-400" }, Mt = ["value", "placeholder"], Tt = { class: "text-xs text-gray-400" }, Vt = ["value", "placeholder"], Et = { key: 0 }, Ct = { class: "text-xs text-gray-400" }, Rt = ["value", "placeholder"], qt = {
  key: 1,
  class: "mt-3"
}, zt = { class: "flex items-center justify-between" }, Nt = { class: "text-xs font-medium text-gray-500 dark:text-gray-400" }, St = {
  key: 0,
  class: "mt-2 space-y-2"
}, Kt = { key: 1 }, Ut = { class: "mt-3 block text-xs font-medium text-gray-500 dark:text-gray-400" }, Ot = { class: "mt-1 w-48" }, Bt = ["value", "placeholder"], jt = { class: "mt-3 flex items-center justify-between" }, Ft = { class: "text-xs font-medium text-gray-500 dark:text-gray-400" }, Ht = {
  key: 0,
  class: "mt-2 space-y-2"
}, Lt = {
  key: 1,
  class: "mt-2 rounded border border-dashed border-gray-300 p-3 text-center text-xs text-gray-400 dark:border-dark-500"
}, Dt = { key: 2 }, At = { class: "mt-3 block text-xs font-medium text-gray-500 dark:text-gray-400" }, Wt = { class: "mt-1 w-48" }, Gt = ["value", "placeholder"], Xt = { class: "mt-3 flex items-center justify-between" }, Yt = { class: "text-xs font-medium text-gray-500 dark:text-gray-400" }, Zt = {
  key: 0,
  class: "mt-2 space-y-2"
}, Jt = {
  key: 3,
  class: "mt-3 border-t border-gray-200 pt-3 dark:border-dark-600",
  "data-testid": "reasoning-effort-multipliers"
}, Qt = { class: "flex items-center justify-between gap-2" }, en = { class: "text-xs font-medium text-gray-500 dark:text-gray-400" }, tn = { class: "mt-1 text-xs text-gray-400" }, nn = { class: "mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7" }, ln = ["value", "aria-label", "aria-invalid", "data-reasoning-effort", "onInput", "placeholder"], sn = {
  key: 0,
  role: "alert",
  class: "mt-1 text-xs text-red-500"
}, an = /* @__PURE__ */ S({
  __name: "PricingEntryCard",
  props: {
    entry: {},
    platform: {},
    hideTokenIntervals: { type: Boolean, default: !1 },
    enableTimePricing: { type: Boolean, default: !1 },
    enableTierMultipliers: { type: Boolean, default: !1 }
  },
  emits: ["update", "remove"],
  setup(l, { emit: T }) {
    const { t } = K(), o = l, f = R(
      () => J(o.entry.reasoning_effort_multipliers, t)
    ), g = T, y = j(o.entry.models.length > 0), w = R(() => [
      { value: "token", label: t("admin.channels.billingMode.token") },
      { value: "per_request", label: t("admin.channels.billingMode.perRequest") },
      { value: "image", label: t("admin.channels.billingMode.image") },
      { value: "video", label: t("admin.channels.billingMode.video") }
    ]), p = R(() => {
      const c = w.value.find((n) => n.value === o.entry.billing_mode);
      return c ? c.label : o.entry.billing_mode;
    });
    function d(c, n) {
      g("update", { ...o.entry, [c]: n === "" ? null : n });
    }
    function i() {
      const c = [...o.entry.intervals || []];
      c.push({
        min_tokens: 0,
        max_tokens: null,
        tier_label: "",
        input_price: null,
        output_price: null,
        cache_write_price: null,
        cache_read_price: null,
        per_request_price: null,
        sort_order: c.length
      }), g("update", { ...o.entry, intervals: c });
    }
    function x() {
      const c = [...o.entry.intervals || []], n = o.entry.billing_mode === "video" ? ["480p", "720p", "1080p"] : ["1K", "2K", "4K", "8K", "HD"];
      c.push({
        min_tokens: 0,
        max_tokens: null,
        tier_label: n[c.length] || "",
        input_price: null,
        output_price: null,
        cache_write_price: null,
        cache_read_price: null,
        per_request_price: null,
        sort_order: c.length
      }), g("update", { ...o.entry, intervals: c });
    }
    function I(c, n) {
      const a = [...o.entry.intervals || []];
      a[c] = n, g("update", { ...o.entry, intervals: a });
    }
    function P(c) {
      const n = [...o.entry.intervals || []];
      n.splice(c, 1), g("update", { ...o.entry, intervals: n });
    }
    function v(c) {
      g("update", { ...o.entry, models: c });
    }
    function _(c, n) {
      const a = { ...o.entry.reasoning_effort_multipliers };
      n === "" ? delete a[c] : a[c] = n, g("update", {
        ...o.entry,
        reasoning_effort_multipliers: Object.keys(a).length ? a : null
      });
    }
    return (c, n) => (m(), u("div", Ze, [
      e("div", {
        class: "flex cursor-pointer select-none items-center gap-2",
        onClick: n[1] || (n[1] = (a) => y.value = !y.value)
      }, [
        V(q, {
          name: y.value ? "chevronRight" : "chevronDown",
          size: "sm",
          "stroke-width": 2,
          class: "flex-shrink-0 text-gray-400 transition-transform duration-200"
        }, null, 8, ["name"]),
        y.value ? (m(), u("div", Je, [
          e("div", Qe, [
            (m(!0), u(M, null, E(l.entry.models.slice(0, 3), (a, h) => (m(), u("span", {
              key: h,
              class: N(["inline-flex shrink-0 rounded px-1.5 py-0.5 text-xs", s(G)(o.platform || "")])
            }, r(a), 3))), 128)),
            l.entry.models.length > 3 ? (m(), u("span", et, " +" + r(l.entry.models.length - 3), 1)) : b("", !0),
            l.entry.models.length === 0 ? (m(), u("span", tt, r(s(t)("admin.channels.form.noModels")), 1)) : b("", !0)
          ]),
          e("span", nt, r(p.value), 1)
        ])) : (m(), u("div", lt, r(s(t)("admin.channels.form.pricingEntry")), 1)),
        e("button", {
          type: "button",
          onClick: n[0] || (n[0] = F((a) => g("remove"), ["stop"])),
          class: "flex-shrink-0 rounded p-1 text-gray-400 hover:text-red-500"
        }, [
          V(q, {
            name: "trash",
            size: "sm"
          })
        ])
      ]),
      e("div", {
        class: N(["collapsible-content", { "collapsible-content--collapsed": y.value }])
      }, [
        e("div", st, [
          e("div", at, [
            e("div", it, [
              e("label", rt, [
                k(r(s(t)("admin.channels.form.models")) + " ", 1),
                n[17] || (n[17] = e("span", { class: "text-red-500" }, "*", -1))
              ]),
              V(X, {
                models: l.entry.models,
                platform: o.platform,
                "onUpdate:models": n[2] || (n[2] = (a) => v(a)),
                placeholder: s(t)("admin.channels.form.modelsPlaceholder"),
                class: "mt-1"
              }, null, 8, ["models", "platform", "placeholder"])
            ]),
            e("div", ot, [
              e("label", dt, r(s(t)("admin.channels.form.billingMode")), 1),
              V(O, {
                modelValue: l.entry.billing_mode,
                "onUpdate:modelValue": n[3] || (n[3] = (a) => g("update", {
                  ...l.entry,
                  billing_mode: a,
                  intervals: [],
                  time_pricing: { ...l.entry.time_pricing, periods: [] }
                })),
                options: w.value,
                class: "mt-1"
              }, null, 8, ["modelValue", "options"])
            ])
          ]),
          l.entry.billing_mode === "token" ? (m(), u("div", mt, [
            e("label", ut, [
              k(r(s(t)("admin.channels.form.defaultPrices")) + " ", 1),
              n[18] || (n[18] = e("span", { class: "ml-1 font-normal text-gray-400" }, "$/MTok", -1))
            ]),
            e("div", ct, [
              e("div", null, [
                e("label", pt, r(s(t)("admin.channels.form.inputPrice")), 1),
                e("input", {
                  value: l.entry.input_price,
                  onInput: n[4] || (n[4] = (a) => d("input_price", a.target.value)),
                  type: "number",
                  step: "any",
                  min: "0",
                  class: "input mt-0.5 text-sm",
                  placeholder: s(t)("admin.channels.form.pricePlaceholder")
                }, null, 40, xt)
              ]),
              e("div", null, [
                e("label", gt, r(s(t)("admin.channels.form.outputPrice")), 1),
                e("input", {
                  value: l.entry.output_price,
                  onInput: n[5] || (n[5] = (a) => d("output_price", a.target.value)),
                  type: "number",
                  step: "any",
                  min: "0",
                  class: "input mt-0.5 text-sm",
                  placeholder: s(t)("admin.channels.form.pricePlaceholder")
                }, null, 40, vt)
              ]),
              e("div", null, [
                e("label", yt, r(s(t)("admin.channels.form.cacheWritePrice")), 1),
                e("input", {
                  value: l.entry.cache_write_price,
                  onInput: n[6] || (n[6] = (a) => d("cache_write_price", a.target.value)),
                  type: "number",
                  step: "any",
                  min: "0",
                  class: "input mt-0.5 text-sm",
                  placeholder: s(t)("admin.channels.form.pricePlaceholder")
                }, null, 40, ft)
              ]),
              e("div", null, [
                e("label", ht, r(s(t)("admin.channels.form.cacheReadPrice")), 1),
                e("input", {
                  value: l.entry.cache_read_price,
                  onInput: n[7] || (n[7] = (a) => d("cache_read_price", a.target.value)),
                  type: "number",
                  step: "any",
                  min: "0",
                  class: "input mt-0.5 text-sm",
                  placeholder: s(t)("admin.channels.form.pricePlaceholder")
                }, null, 40, _t)
              ]),
              e("div", null, [
                e("label", bt, r(s(t)("admin.channels.form.imageInputPrice")), 1),
                e("input", {
                  value: l.entry.image_input_price,
                  onInput: n[8] || (n[8] = (a) => d("image_input_price", a.target.value)),
                  type: "number",
                  step: "any",
                  min: "0",
                  class: "input mt-0.5 text-sm",
                  placeholder: s(t)("admin.channels.form.pricePlaceholder")
                }, null, 40, kt)
              ]),
              e("div", null, [
                e("label", $t, r(s(t)("admin.channels.form.imageTokenPrice")), 1),
                e("input", {
                  value: l.entry.image_output_price,
                  onInput: n[9] || (n[9] = (a) => d("image_output_price", a.target.value)),
                  type: "number",
                  step: "any",
                  min: "0",
                  class: "input mt-0.5 text-sm",
                  placeholder: s(t)("admin.channels.form.pricePlaceholder")
                }, null, 40, wt)
              ])
            ]),
            l.enableTierMultipliers ? (m(), u("div", It, [
              e("div", null, [
                e("label", Pt, r(s(t)("admin.channels.form.fastMultiplier")), 1),
                e("input", {
                  value: l.entry.fast_multiplier,
                  onInput: n[10] || (n[10] = (a) => d("fast_multiplier", a.target.value)),
                  type: "number",
                  step: "any",
                  min: "0.000001",
                  class: "input mt-0.5 text-sm",
                  placeholder: s(t)("admin.channels.form.multiplierPlaceholder")
                }, null, 40, Mt)
              ]),
              e("div", null, [
                e("label", Tt, r(s(t)("admin.channels.form.flexMultiplier")), 1),
                e("input", {
                  value: l.entry.flex_multiplier,
                  onInput: n[11] || (n[11] = (a) => d("flex_multiplier", a.target.value)),
                  type: "number",
                  step: "any",
                  min: "0.000001",
                  class: "input mt-0.5 text-sm",
                  placeholder: s(t)("admin.channels.form.multiplierPlaceholder")
                }, null, 40, Vt)
              ]),
              o.platform === "openai" ? (m(), u("div", Et, [
                e("label", Ct, r(s(t)("admin.channels.form.ultrafastMultiplier")), 1),
                e("input", {
                  value: l.entry.ultrafast_multiplier,
                  onInput: n[12] || (n[12] = (a) => d("ultrafast_multiplier", a.target.value)),
                  type: "number",
                  step: "any",
                  min: "0.000001",
                  class: "input mt-0.5 text-sm",
                  placeholder: s(t)("admin.channels.form.multiplierPlaceholder")
                }, null, 40, Rt)
              ])) : b("", !0)
            ])) : b("", !0),
            l.hideTokenIntervals ? b("", !0) : (m(), u("div", qt, [
              e("div", zt, [
                e("label", Nt, [
                  k(r(s(t)("admin.channels.form.intervals")) + " ", 1),
                  n[19] || (n[19] = e("span", { class: "ml-1 font-normal text-gray-400" }, "(min, max]", -1))
                ]),
                e("button", {
                  type: "button",
                  onClick: i,
                  class: "text-xs text-primary-600 hover:text-primary-700"
                }, " + " + r(s(t)("admin.channels.form.addInterval")), 1)
              ]),
              l.entry.intervals && l.entry.intervals.length > 0 ? (m(), u("div", St, [
                (m(!0), u(M, null, E(l.entry.intervals, (a, h) => (m(), C(z, {
                  key: h,
                  interval: a,
                  mode: l.entry.billing_mode,
                  onUpdate: ($) => I(h, $),
                  onRemove: ($) => P(h)
                }, null, 8, ["interval", "mode", "onUpdate", "onRemove"]))), 128))
              ])) : b("", !0)
            ])),
            l.enableTimePricing ? (m(), C(Ye, {
              key: 2,
              "model-value": l.entry.time_pricing,
              "onUpdate:modelValue": n[13] || (n[13] = (a) => g("update", { ...l.entry, time_pricing: a }))
            }, null, 8, ["model-value"])) : b("", !0)
          ])) : l.entry.billing_mode === "per_request" ? (m(), u("div", Kt, [
            e("label", Ut, [
              k(r(s(t)("admin.channels.form.defaultPerRequestPrice")) + " ", 1),
              n[20] || (n[20] = e("span", { class: "ml-1 font-normal text-gray-400" }, "$", -1))
            ]),
            e("div", Ot, [
              e("input", {
                value: l.entry.per_request_price,
                onInput: n[14] || (n[14] = (a) => d("per_request_price", a.target.value)),
                type: "number",
                step: "any",
                min: "0",
                class: "input text-sm",
                placeholder: s(t)("admin.channels.form.pricePlaceholder")
              }, null, 40, Bt)
            ]),
            e("div", jt, [
              e("label", Ft, r(s(t)("admin.channels.form.requestTiers")), 1),
              e("button", {
                type: "button",
                onClick: i,
                class: "text-xs text-primary-600 hover:text-primary-700"
              }, " + " + r(s(t)("admin.channels.form.addTier")), 1)
            ]),
            l.entry.intervals && l.entry.intervals.length > 0 ? (m(), u("div", Ht, [
              (m(!0), u(M, null, E(l.entry.intervals, (a, h) => (m(), C(z, {
                key: h,
                interval: a,
                mode: l.entry.billing_mode,
                onUpdate: ($) => I(h, $),
                onRemove: ($) => P(h)
              }, null, 8, ["interval", "mode", "onUpdate", "onRemove"]))), 128))
            ])) : (m(), u("div", Lt, r(s(t)("admin.channels.form.noTiersYet")), 1))
          ])) : l.entry.billing_mode === "image" || l.entry.billing_mode === "video" ? (m(), u("div", Dt, [
            e("label", At, [
              k(r(l.entry.billing_mode === "video" ? s(t)("admin.channels.form.defaultVideoPrice") : s(t)("admin.channels.form.defaultImagePrice")) + " ", 1),
              n[21] || (n[21] = e("span", { class: "ml-1 font-normal text-gray-400" }, "$", -1))
            ]),
            e("div", Wt, [
              e("input", {
                value: l.entry.per_request_price,
                onInput: n[15] || (n[15] = (a) => d("per_request_price", a.target.value)),
                type: "number",
                step: "any",
                min: "0",
                class: "input text-sm",
                placeholder: s(t)("admin.channels.form.pricePlaceholder")
              }, null, 40, Gt)
            ]),
            e("div", Xt, [
              e("label", Yt, r(l.entry.billing_mode === "video" ? s(t)("admin.channels.form.videoTiers") : s(t)("admin.channels.form.imageTiers")), 1),
              e("button", {
                type: "button",
                onClick: x,
                class: "text-xs text-primary-600 hover:text-primary-700"
              }, " + " + r(s(t)("admin.channels.form.addTier")), 1)
            ]),
            l.entry.intervals && l.entry.intervals.length > 0 ? (m(), u("div", Zt, [
              (m(!0), u(M, null, E(l.entry.intervals, (a, h) => (m(), C(z, {
                key: h,
                interval: a,
                mode: l.entry.billing_mode,
                onUpdate: ($) => I(h, $),
                onRemove: ($) => P(h)
              }, null, 8, ["interval", "mode", "onUpdate", "onRemove"]))), 128))
            ])) : b("", !0)
          ])) : b("", !0),
          l.enableTierMultipliers ? (m(), u("div", Jt, [
            e("div", Qt, [
              e("label", en, r(s(t)("admin.channels.form.reasoningEffortMultipliers")), 1),
              Object.keys(l.entry.reasoning_effort_multipliers || {}).length ? (m(), u("button", {
                key: 0,
                type: "button",
                class: "text-xs text-gray-500 hover:text-red-500",
                onClick: n[16] || (n[16] = (a) => g("update", { ...l.entry, reasoning_effort_multipliers: null }))
              }, r(s(t)("admin.channels.form.clearReasoningEffortMultipliers")), 1)) : b("", !0)
            ]),
            e("p", tn, r(s(t)("admin.channels.form.reasoningEffortMultipliersHint")), 1),
            e("div", nn, [
              (m(!0), u(M, null, E(s(Z), (a) => {
                var h, $;
                return m(), u("label", {
                  key: a,
                  class: "text-xs text-gray-500 dark:text-gray-400"
                }, [
                  k(r(a) + " ", 1),
                  e("input", {
                    value: (h = l.entry.reasoning_effort_multipliers) == null ? void 0 : h[a],
                    "aria-label": s(t)("admin.channels.form.reasoningEffortMultiplierLabel", { effort: a }),
                    "aria-invalid": !s(Y)(($ = l.entry.reasoning_effort_multipliers) == null ? void 0 : $[a]),
                    "data-reasoning-effort": a,
                    onInput: (B) => _(a, B.target.value),
                    type: "number",
                    step: "any",
                    min: "0",
                    class: "input mt-0.5 text-sm",
                    placeholder: s(t)("admin.channels.form.reasoningEffortMultiplierDefault")
                  }, null, 40, ln)
                ]);
              }), 128))
            ]),
            f.value ? (m(), u("p", sn, r(f.value), 1)) : b("", !0)
          ])) : b("", !0)
        ])
      ], 2)
    ]));
  }
}), mn = /* @__PURE__ */ H(an, [["__scopeId", "data-v-a010fac4"]]);
function un(l) {
  const T = l.delay ?? 300, t = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), g = (p) => {
    const d = t.get(p);
    d && (clearTimeout(d), t.delete(p));
    const i = o.get(p);
    i && (i.abort(), o.delete(p)), f.delete(p);
  }, y = () => {
    (/* @__PURE__ */ new Set([
      ...t.keys(),
      ...o.keys(),
      ...f.keys()
    ])).forEach((d) => g(d));
  }, w = (p, d) => {
    const i = (f.get(p) ?? 0) + 1;
    f.set(p, i);
    const x = t.get(p);
    x && (clearTimeout(x), t.delete(p));
    const I = o.get(p);
    I && (I.abort(), o.delete(p));
    const P = setTimeout(async () => {
      var c;
      t.delete(p);
      const v = new AbortController();
      o.set(p, v);
      const _ = f.get(p);
      try {
        const n = await l.search(d, { key: p, signal: v.signal });
        if (v.signal.aborted || f.get(p) !== _) return;
        l.onSuccess(p, n);
      } catch (n) {
        if (v.signal.aborted || f.get(p) !== _) return;
        (c = l.onError) == null || c.call(l, p, n);
      } finally {
        o.get(p) === v && o.delete(p);
      }
    }, T);
    t.set(p, P);
  };
  return U() && L(() => {
    y();
  }), {
    trigger: w,
    clearKey: g,
    clearAll: y
  };
}
export {
  mn as P,
  un as u
};
