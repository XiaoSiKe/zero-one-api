import { Y as ve, d as le, D as Ie, c as se, e as c, f as y, g as e, j as w, _ as ee, m as Q, v as Y, i as n, q, l as z, h as a, G as He, s as P, w as re, B as ge, I as D, F as L, p as X, a as C, n as I, u as Re, r as fe, z as ze, E as ut, b as mt, o as pt } from "./cnProviderAdminLeaf-Cu_XRRMi.js";
import { a as W } from "./apiError-CZ75-ey5.js";
import { S as Se, M as qe, b as G, _ as Ke } from "./ConfirmDialog.vue_vue_type_script_setup_true_lang-BA-g6yi_.js";
import { T as vt } from "./TablePageLayout-B6C41LtO.js";
import { g as yt, P as ht, D as _t } from "./Pagination-BxLBaA2P.js";
import { _ as ft } from "./EmptyState.vue_vue_type_script_setup_true_lang-BZ6fYzN4.js";
import { _ as Le } from "./HelpTooltip.vue_vue_type_script_setup_true_lang-CVCmqkeh.js";
import { _ as Ge } from "./Toggle.vue_vue_type_script_setup_true_lang-dR4Rug-V.js";
import { _ as Ce, P as J, A as ae, a as be, D as Te, C as $e, b as Z, c as we, d as je, e as bt, f as gt, g as xt, h as kt, i as Mt, j as $t, k as Pe, l as Oe, m as Je, n as Qe, o as Ye, p as Xe, q as Ze, r as We, s as wt, t as Ct, u as Et, v as Ot } from "./BaseDialog.vue_vue_type_script_setup_true_lang-Asex5-uY.js";
import { o as Pt, _ as St } from "./ModelTagInput.vue_vue_type_script_setup_true_lang-GlfKWsrI.js";
import { _ as Rt } from "./GroupBadge.vue_vue_type_script_setup_true_lang-M1oM1RNB.js";
import { u as Ee, _ as At, a as et } from "./MonitorQuotaView.vue_vue_type_script_setup_true_lang-dBLMWrsR.js";
async function It(p = 1, _ = 10, v, x) {
  const { data: t } = await ve.get("/keys", {
    params: { page: p, page_size: _, ...v },
    signal: x == null ? void 0 : x.signal
  });
  return t;
}
async function Tt(p) {
  const { data: _ } = await ve.get(`/keys/${p}`);
  return _;
}
async function Dt(p, _, v, x, t, f, k, u) {
  const h = { name: p };
  _ !== void 0 && (h.group_id = _), v && (h.custom_key = v), x && x.length > 0 && (h.ip_whitelist = x), t && t.length > 0 && (h.ip_blacklist = t), f !== void 0 && f > 0 && (h.quota = f), k !== void 0 && k > 0 && (h.expires_in_days = k), u != null && u.rate_limit_5h && u.rate_limit_5h > 0 && (h.rate_limit_5h = u.rate_limit_5h), u != null && u.rate_limit_1d && u.rate_limit_1d > 0 && (h.rate_limit_1d = u.rate_limit_1d), u != null && u.rate_limit_7d && u.rate_limit_7d > 0 && (h.rate_limit_7d = u.rate_limit_7d);
  const { data: M } = await ve.post("/keys", h);
  return M;
}
async function De(p, _) {
  const { data: v } = await ve.put(`/keys/${p}`, _);
  return v;
}
async function Nt(p, _) {
  const v = [...new Set(p)], x = { succeededIds: [], failures: [] };
  for (let t = 0; t < v.length; t += 5) {
    const f = v.slice(t, t + 5);
    (await Promise.allSettled(f.map((u) => De(u, _)))).forEach((u, h) => {
      u.status === "fulfilled" ? x.succeededIds.push(f[h]) : x.failures.push({ id: f[h], error: u.reason });
    });
  }
  return x;
}
async function Ut(p) {
  const { data: _ } = await ve.delete(`/keys/${p}`);
  return _;
}
async function Vt(p, _) {
  return De(p, { status: _ });
}
const Bt = {
  list: It,
  getById: Tt,
  create: Dt,
  update: De,
  bulkUpdate: Nt,
  delete: Ut,
  toggleStatus: Vt
};
async function Ft() {
  const { data: p } = await ve.get("/groups/available");
  return p;
}
async function Ht() {
  const { data: p } = await ve.get("/groups/rates");
  return p || {};
}
const jt = {
  getAvailable: Ft,
  getUserGroupRates: Ht
}, zt = { class: "flex flex-col justify-between gap-4 lg:flex-row lg:items-start" }, qt = { class: "flex flex-1 flex-wrap items-center gap-3" }, Kt = { class: "relative w-full sm:w-64" }, Lt = ["placeholder"], Gt = { class: "flex w-full flex-shrink-0 flex-wrap items-center justify-end gap-3 lg:w-auto" }, Jt = ["disabled", "title"], Qt = ["title"], Yt = /* @__PURE__ */ le({
  __name: "MonitorFiltersBar",
  props: /* @__PURE__ */ He({
    loading: { type: Boolean }
  }, {
    search: { required: !0 },
    searchModifiers: {},
    provider: { required: !0 },
    providerModifiers: {},
    enabled: { required: !0 },
    enabledModifiers: {}
  }),
  emits: /* @__PURE__ */ He(["reload", "create", "manage-templates", "search-input"], ["update:search", "update:provider", "update:enabled"]),
  setup(p) {
    const _ = Ie(p, "search"), v = Ie(p, "provider"), x = Ie(p, "enabled"), { t } = se(), f = P(() => [
      { value: "", label: t("admin.channelMonitor.allProviders") },
      ...qe.map(({ value: u }) => ({
        value: u,
        label: t(`monitorCommon.providers.${u}`)
      }))
    ]), k = P(() => [
      { value: "", label: t("admin.channelMonitor.allStatus") },
      { value: "true", label: t("admin.channelMonitor.onlyEnabled") },
      { value: "false", label: t("admin.channelMonitor.onlyDisabled") }
    ]);
    return (u, h) => (c(), y("div", zt, [
      e("div", qt, [
        e("div", Kt, [
          w(ee, {
            name: "search",
            size: "md",
            class: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
          }),
          Q(e("input", {
            "onUpdate:modelValue": h[0] || (h[0] = (M) => _.value = M),
            type: "text",
            placeholder: n(t)("admin.channelMonitor.searchPlaceholder"),
            class: "input pl-10",
            onInput: h[1] || (h[1] = (M) => u.$emit("search-input"))
          }, null, 40, Lt), [
            [Y, _.value]
          ])
        ]),
        w(Se, {
          modelValue: v.value,
          "onUpdate:modelValue": h[2] || (h[2] = (M) => v.value = M),
          options: f.value,
          placeholder: n(t)("admin.channelMonitor.allProviders"),
          class: "w-44",
          onChange: h[3] || (h[3] = (M) => u.$emit("reload"))
        }, null, 8, ["modelValue", "options", "placeholder"]),
        w(Se, {
          modelValue: x.value,
          "onUpdate:modelValue": h[4] || (h[4] = (M) => x.value = M),
          options: k.value,
          placeholder: n(t)("admin.channelMonitor.enabledFilter"),
          class: "w-40",
          onChange: h[5] || (h[5] = (M) => u.$emit("reload"))
        }, null, 8, ["modelValue", "options", "placeholder"])
      ]),
      e("div", Gt, [
        e("button", {
          onClick: h[6] || (h[6] = (M) => u.$emit("reload")),
          disabled: p.loading,
          class: "btn btn-secondary",
          title: n(t)("common.refresh")
        }, [
          w(ee, {
            name: "refresh",
            size: "md",
            class: q(p.loading ? "animate-spin" : "")
          }, null, 8, ["class"])
        ], 8, Jt),
        e("button", {
          onClick: h[7] || (h[7] = (M) => u.$emit("manage-templates")),
          class: "btn btn-secondary",
          title: n(t)("admin.channelMonitor.template.manageButton")
        }, [
          w(ee, {
            name: "cog",
            size: "md",
            class: "mr-2"
          }),
          z(" " + a(n(t)("admin.channelMonitor.template.manageButton")), 1)
        ], 8, Qt),
        e("button", {
          onClick: h[8] || (h[8] = (M) => u.$emit("create")),
          class: "btn btn-primary"
        }, [
          w(ee, {
            name: "plus",
            size: "md",
            class: "mr-2"
          }),
          z(" " + a(n(t)("admin.channelMonitor.createButton")), 1)
        ])
      ])
    ]));
  }
});
function Xt(p) {
  return p ? p.length <= 12 ? `${p.slice(0, 4)}***` : `${p.slice(0, 6)}...${p.slice(-4)}` : "";
}
const Zt = { class: "space-y-3" }, Wt = { class: "text-xs text-gray-500 dark:text-gray-400" }, eo = { class: "relative" }, to = ["placeholder"], oo = {
  key: 0,
  class: "py-6 text-center text-sm text-gray-500"
}, no = {
  key: 1,
  class: "py-6 text-center text-sm text-gray-500"
}, ao = {
  key: 2,
  class: "max-h-96 overflow-auto rounded-lg border border-gray-200 dark:border-dark-600"
}, ro = { class: "w-full text-sm" }, lo = { class: "bg-gray-50 dark:bg-dark-800 sticky top-0 z-10" }, so = { class: "text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400" }, io = { class: "px-3 py-2" }, co = { class: "px-3 py-2" }, uo = { class: "px-3 py-2" }, mo = { class: "divide-y divide-gray-200 dark:divide-dark-700" }, po = ["onClick"], vo = { class: "px-3 py-2 font-medium text-gray-900 dark:text-white" }, yo = { class: "px-3 py-2 font-mono text-xs text-gray-500 dark:text-gray-400" }, ho = { class: "px-3 py-2" }, _o = {
  key: 1,
  class: "text-xs text-gray-400"
}, fo = { class: "flex justify-end" }, bo = /* @__PURE__ */ le({
  __name: "MonitorKeyPickerDialog",
  props: {
    show: { type: Boolean },
    loading: { type: Boolean },
    keys: {},
    provider: {},
    userGroupRates: { default: () => ({}) }
  },
  emits: ["close", "pick"],
  setup(p) {
    const _ = p, { t: v } = se(), x = C("");
    re(() => _.show, (f) => {
      f || (x.value = "");
    });
    const t = P(() => {
      const f = x.value.trim().toLowerCase();
      return _.keys.filter((k) => {
        var u, h;
        return ((u = k.group) == null ? void 0 : u.platform) !== _.provider ? !1 : f ? k.name.toLowerCase().includes(f) || k.key.toLowerCase().includes(f) || (((h = k.group) == null ? void 0 : h.name) || "").toLowerCase().includes(f) : !0;
      });
    });
    return (f, k) => (c(), ge(Ce, {
      show: p.show,
      title: n(v)("admin.channelMonitor.form.selectKeyTitle"),
      width: "wide",
      onClose: k[2] || (k[2] = (u) => f.$emit("close"))
    }, {
      footer: D(() => [
        e("div", fo, [
          e("button", {
            onClick: k[1] || (k[1] = (u) => f.$emit("close")),
            class: "btn btn-secondary"
          }, a(n(v)("common.cancel")), 1)
        ])
      ]),
      default: D(() => [
        e("div", Zt, [
          e("p", Wt, a(n(v)("admin.channelMonitor.form.selectKeyHint")), 1),
          e("div", eo, [
            Q(e("input", {
              "onUpdate:modelValue": k[0] || (k[0] = (u) => x.value = u),
              type: "text",
              class: "input pl-9",
              placeholder: n(v)("keys.searchPlaceholder")
            }, null, 8, to), [
              [Y, x.value]
            ]),
            k[3] || (k[3] = e("svg", {
              class: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [
              e("circle", {
                cx: "11",
                cy: "11",
                r: "8"
              }),
              e("path", { d: "m21 21-4.35-4.35" })
            ], -1))
          ]),
          p.loading ? (c(), y("div", oo, a(n(v)("common.loading")), 1)) : t.value.length === 0 ? (c(), y("div", no, a(n(v)("admin.channelMonitor.form.noActiveKey")), 1)) : (c(), y("div", ao, [
            e("table", ro, [
              e("thead", lo, [
                e("tr", so, [
                  e("th", io, a(n(v)("common.name")), 1),
                  e("th", co, a(n(v)("keys.apiKey")), 1),
                  e("th", uo, a(n(v)("keys.group")), 1)
                ])
              ]),
              e("tbody", mo, [
                (c(!0), y(L, null, X(t.value, (u) => (c(), y("tr", {
                  key: u.id,
                  class: "cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-700",
                  onClick: (h) => f.$emit("pick", u)
                }, [
                  e("td", vo, a(u.name), 1),
                  e("td", yo, a(n(Xt)(u.key)), 1),
                  e("td", ho, [
                    u.group ? (c(), ge(Rt, {
                      key: 0,
                      name: u.group.name,
                      platform: u.group.platform,
                      "subscription-type": u.group.subscription_type,
                      "rate-multiplier": u.group.rate_multiplier,
                      "user-rate-multiplier": p.userGroupRates[u.group.id]
                    }, null, 8, ["name", "platform", "subscription-type", "rate-multiplier", "user-rate-multiplier"])) : (c(), y("span", _o, "—"))
                  ])
                ], 8, po))), 128))
              ])
            ])
          ]))
        ])
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), go = { class: "space-y-4" }, xo = { class: "input-label" }, ko = { class: "space-y-1.5" }, Mo = ["onUpdate:modelValue", "placeholder"], $o = ["onUpdate:modelValue", "placeholder"], wo = ["title", "onClick"], Co = {
  key: 0,
  class: "mt-1 text-xs text-red-500"
}, Eo = {
  key: 1,
  class: "mt-1 text-xs text-gray-400"
}, Oo = { class: "input-label" }, Po = { class: "grid grid-cols-3 gap-3" }, So = ["onClick"], Ro = { class: "mt-1 text-xs text-gray-400" }, Ao = { key: 0 }, Io = { class: "mb-1 flex items-center justify-between" }, To = { class: "input-label !mb-0" }, Do = ["disabled"], No = ["placeholder"], Uo = {
  key: 0,
  class: "mt-1 text-xs text-red-500"
}, Vo = {
  key: 1,
  class: "mt-1 text-xs text-gray-400"
}, tt = /* @__PURE__ */ le({
  __name: "MonitorAdvancedRequestConfig",
  props: {
    provider: {},
    apiMode: {},
    extraHeaders: {},
    bodyOverrideMode: {},
    bodyOverride: {}
  },
  emits: ["update:extraHeaders", "update:bodyOverrideMode", "update:bodyOverride"],
  setup(p, { emit: _ }) {
    const v = p, x = _, { t } = se(), f = C(u(v.extraHeaders)), k = C("");
    re(
      () => v.extraHeaders,
      ($) => {
        M(h(f.value), $) || (f.value = u($)), k.value = "";
      }
    );
    function u($) {
      const g = Object.entries($ || {});
      return g.length === 0 ? [{ name: "", value: "" }] : g.map(([T, A]) => ({ name: T, value: A }));
    }
    function h($) {
      const g = {};
      for (const T of $) {
        const A = T.name.trim();
        A !== "" && (g[A] = T.value);
      }
      return g;
    }
    function M($, g) {
      const T = Object.keys($), A = Object.keys(g || {});
      if (T.length !== A.length) return !1;
      for (const F of T)
        if ($[F] !== g[F]) return !1;
      return !0;
    }
    function U() {
      for (const $ of f.value) {
        const g = $.name.trim();
        if (g !== "" && (g.includes(":") || /\s/.test(g))) {
          k.value = t("admin.channelMonitor.advanced.headerNameInvalid", { name: g });
          return;
        }
      }
      k.value = "", x("update:extraHeaders", h(f.value));
    }
    function B() {
      f.value.push({ name: "", value: "" });
    }
    function K($) {
      f.value.splice($, 1), f.value.length === 0 && f.value.push({ name: "", value: "" }), U();
    }
    const S = C(O(v.bodyOverride)), o = C("");
    re(
      () => v.bodyOverride,
      ($) => {
        S.value = O($), o.value = "";
      }
    );
    function V() {
      if (v.bodyOverrideMode === "off")
        return;
      const $ = S.value.trim();
      if ($ === "") {
        x("update:bodyOverride", null), o.value = "";
        return;
      }
      try {
        const g = JSON.parse($);
        if (g === null || typeof g != "object" || Array.isArray(g)) {
          o.value = t("admin.channelMonitor.advanced.bodyJsonObjectError");
          return;
        }
        x("update:bodyOverride", g), o.value = "";
      } catch (g) {
        o.value = t("admin.channelMonitor.advanced.bodyJsonError") + ": " + (g instanceof Error ? g.message : String(g));
      }
    }
    function d() {
      const $ = S.value.trim();
      if ($ !== "")
        try {
          const g = JSON.parse($);
          S.value = JSON.stringify(g, null, 2), o.value = "", g && typeof g == "object" && !Array.isArray(g) && x("update:bodyOverride", g);
        } catch (g) {
          o.value = t("admin.channelMonitor.advanced.bodyJsonError") + ": " + (g instanceof Error ? g.message : String(g));
        }
    }
    function O($) {
      return !$ || Object.keys($).length === 0 ? "" : JSON.stringify($, null, 2);
    }
    function R($) {
      x("update:bodyOverrideMode", $), $ === "off" && x("update:bodyOverride", null);
    }
    const te = P(() => [
      { value: "off", label: t("admin.channelMonitor.advanced.bodyModeOff") },
      { value: "merge", label: t("admin.channelMonitor.advanced.bodyModeMerge") },
      { value: "replace", label: t("admin.channelMonitor.advanced.bodyModeReplace") }
    ]);
    function de($) {
      return v.bodyOverrideMode === $ ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-300 dark:border-primary-400" : "border-gray-200 bg-white text-gray-600 hover:border-primary-300 dark:border-dark-700 dark:bg-dark-800 dark:text-gray-400";
    }
    const j = P(() => {
      switch (v.bodyOverrideMode) {
        case "merge":
          return t("admin.channelMonitor.advanced.bodyModeHintMerge");
        case "replace":
          return t("admin.channelMonitor.advanced.bodyModeHintReplace");
        default:
          return t("admin.channelMonitor.advanced.bodyModeHintOff");
      }
    }), N = P(() => v.provider === J && v.apiMode === ae ? v.bodyOverrideMode === "merge" ? `{
  "max_output_tokens": 20
}` : `{
  "model": "gpt-4o-mini",
  "instructions": "You are a health check endpoint. Reply briefly.",
  "input": "Reply with exactly: ok",
  "max_output_tokens": 20,
  "stream": false
}` : v.provider === J || v.provider === be ? v.bodyOverrideMode === "merge" ? `{
  "max_tokens": 20
}` : `{
  "model": "${v.provider === be ? Te : "gpt-4o-mini"}",
  "messages": [{"role":"user","content":"Reply with exactly: ok"}],
  "max_tokens": 20,
  "stream": false
}` : v.bodyOverrideMode === "merge" ? `{
  "system": "You are Claude Code..."
}` : `{
  "model": "claude-x",
  "messages": [{"role":"user","content":"hi"}],
  "max_tokens": 10
}`);
    return ($, g) => (c(), y("div", go, [
      e("div", null, [
        e("label", xo, a(n(t)("admin.channelMonitor.advanced.headers")), 1),
        e("div", ko, [
          (c(!0), y(L, null, X(f.value, (T, A) => (c(), y("div", {
            key: A,
            class: "flex items-center gap-2"
          }, [
            Q(e("input", {
              "onUpdate:modelValue": (F) => T.name = F,
              type: "text",
              spellcheck: "false",
              placeholder: n(t)("admin.channelMonitor.advanced.headerNamePlaceholder"),
              class: "input w-52 flex-none font-mono text-xs",
              onBlur: U
            }, null, 40, Mo), [
              [Y, T.name]
            ]),
            Q(e("input", {
              "onUpdate:modelValue": (F) => T.value = F,
              type: "text",
              spellcheck: "false",
              placeholder: n(t)("admin.channelMonitor.advanced.headerValuePlaceholder"),
              class: "input flex-1 font-mono text-xs",
              onBlur: U
            }, null, 40, $o), [
              [Y, T.value]
            ]),
            e("button", {
              type: "button",
              class: "flex-none rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400",
              title: n(t)("common.delete"),
              onClick: (F) => K(A)
            }, [...g[1] || (g[1] = [
              e("svg", {
                class: "h-4 w-4",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                e("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M6 18L18 6M6 6l12 12"
                })
              ], -1)
            ])], 8, wo)
          ]))), 128)),
          e("button", {
            type: "button",
            class: "inline-flex items-center gap-1 rounded border border-dashed border-gray-300 px-2 py-1 text-xs text-gray-500 hover:border-primary-400 hover:text-primary-600 dark:border-dark-600 dark:text-gray-400 dark:hover:border-primary-500 dark:hover:text-primary-400",
            onClick: B
          }, [
            g[2] || (g[2] = e("svg", {
              class: "h-3.5 w-3.5",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [
              e("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M12 4v16m8-8H4"
              })
            ], -1)),
            z(" " + a(n(t)("admin.channelMonitor.advanced.headerAddRow")), 1)
          ])
        ]),
        k.value ? (c(), y("p", Co, a(k.value), 1)) : (c(), y("p", Eo, a(n(t)("admin.channelMonitor.advanced.headersHint")), 1))
      ]),
      e("div", null, [
        e("label", Oo, a(n(t)("admin.channelMonitor.advanced.bodyMode")), 1),
        e("div", Po, [
          (c(!0), y(L, null, X(te.value, (T) => (c(), y("button", {
            key: T.value,
            type: "button",
            class: q(["rounded-lg border-2 px-3 py-2 text-sm font-medium transition-colors", de(T.value)]),
            onClick: (A) => R(T.value)
          }, a(T.label), 11, So))), 128))
        ]),
        e("p", Ro, a(j.value), 1)
      ]),
      p.bodyOverrideMode !== "off" ? (c(), y("div", Ao, [
        e("div", Io, [
          e("label", To, a(n(t)("admin.channelMonitor.advanced.bodyJson")), 1),
          e("button", {
            type: "button",
            class: "text-xs text-primary-600 hover:underline disabled:cursor-not-allowed disabled:text-gray-400 disabled:no-underline dark:text-primary-400",
            disabled: !S.value.trim(),
            onClick: d
          }, a(n(t)("admin.channelMonitor.advanced.bodyJsonFormat")), 9, Do)
        ]),
        Q(e("textarea", {
          "onUpdate:modelValue": g[0] || (g[0] = (T) => S.value = T),
          rows: "10",
          placeholder: N.value,
          class: "input font-mono text-xs",
          style: { "white-space": "pre", "overflow-wrap": "normal", "overflow-x": "auto" },
          spellcheck: "false",
          onBlur: V
        }, null, 40, No), [
          [Y, S.value]
        ]),
        o.value ? (c(), y("p", Uo, a(o.value), 1)) : (c(), y("p", Vo, a(n(t)("admin.channelMonitor.advanced.bodyJsonHint")), 1))
      ])) : I("", !0)
    ]));
  }
}), Bo = 1440 * 60;
function Fo(p, _) {
  return !Number.isFinite(p) || p <= 0 || !Number.isFinite(_) || _ <= 0 ? 0 : Math.round(Bo / p * _);
}
const Ho = { class: "input-label" }, jo = ["placeholder"], zo = { class: "input-label" }, qo = {
  class: "grid gap-3 sm:grid-cols-3",
  "data-testid": "monitor-check-mode"
}, Ko = ["data-testid", "aria-pressed", "disabled", "onClick"], Lo = { class: "block text-sm font-semibold" }, Go = { class: "mt-0.5 block text-xs opacity-80" }, Jo = ["data-daily-requests", "data-model-count"], Qo = { class: "font-semibold" }, Yo = { class: "mt-1 text-xs leading-5" }, Xo = {
  key: 1,
  "data-testid": "monitor-quota-no-generation",
  class: "mt-3 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2.5 text-sm text-blue-800 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-200"
}, Zo = { class: "input-label" }, Wo = { class: "grid grid-cols-2 gap-3 sm:grid-cols-4" }, en = ["data-testid", "aria-pressed", "onClick"], tn = { key: 0 }, on = { class: "input-label" }, nn = { "data-testid": "monitor-linked-account" }, an = { class: "mt-1 text-xs text-gray-400" }, rn = {
  key: 0,
  class: "mt-1 text-xs text-amber-600 dark:text-amber-400"
}, ln = {
  key: 1,
  class: "mt-1 text-xs text-amber-600 dark:text-amber-400"
}, sn = {
  key: 2,
  class: "mt-1 text-xs text-amber-600 dark:text-amber-400"
}, dn = {
  key: 1,
  class: "rounded-lg border border-blue-100 bg-blue-50/50 p-3 dark:border-blue-500/20 dark:bg-blue-500/10"
}, cn = { class: "input-label" }, un = { class: "grid gap-3 sm:grid-cols-2" }, mn = ["aria-pressed", "onClick"], pn = { class: "block text-sm font-semibold" }, vn = { class: "mt-0.5 block text-xs opacity-80" }, yn = { key: 2 }, hn = { class: "input-label" }, _n = { class: "flex gap-2" }, fn = ["placeholder"], bn = { key: 3 }, gn = { class: "input-label" }, xn = {
  key: 0,
  class: "text-red-500"
}, kn = { class: "flex gap-2" }, Mn = ["required", "placeholder"], $n = {
  key: 0,
  class: "mt-1 text-xs text-gray-400"
}, wn = { key: 4 }, Cn = { class: "input-label" }, En = ["placeholder"], On = { key: 5 }, Pn = { class: "input-label" }, Sn = { class: "input-label" }, Rn = ["placeholder"], An = { class: "input-label" }, In = { class: "mt-1 text-xs text-gray-400" }, Tn = { class: "input-label" }, Dn = ["max"], Nn = { class: "mt-1 text-xs text-gray-400" }, Un = { class: "flex items-center justify-between" }, Vn = { class: "input-label mb-0" }, Bn = {
  key: 6,
  class: "rounded-lg border border-gray-200 bg-gray-50/50 p-3 dark:border-dark-700 dark:bg-dark-900/30"
}, Fn = { class: "cursor-pointer text-sm font-medium text-gray-700 dark:text-gray-300" }, Hn = { class: "mt-1 text-xs text-gray-400" }, jn = { class: "mt-4 space-y-4" }, zn = { class: "input-label" }, qn = { class: "mt-1 text-xs text-gray-400" }, Kn = { class: "flex justify-end gap-3" }, Ln = ["disabled"], Gn = /* @__PURE__ */ le({
  __name: "MonitorFormDialog",
  props: {
    show: { type: Boolean },
    monitor: {}
  },
  emits: ["close", "saved"],
  setup(p, { emit: _ }) {
    const v = p, x = _, { t } = se(), f = Re(), { providerPickerClass: k } = Ee(), u = P(() => {
      var l;
      const s = (l = f.cachedPublicSettings) == null ? void 0 : l.channel_monitor_default_interval_seconds;
      return s && s > 0 ? s : wt;
    }), h = P(() => v.monitor), M = C(!1), U = C(!1), B = C(!1), K = C([]), S = C({}), o = fe({
      name: "",
      provider: we,
      api_mode: Z,
      check_mode: $e,
      account_id: null,
      endpoint: "",
      api_key: "",
      primary_model: "",
      extra_models: [],
      group_name: "",
      interval_seconds: u.value,
      jitter_seconds: 0,
      enabled: !0,
      template_id: null,
      extra_headers: {},
      body_override_mode: "off",
      body_override: null
    }), V = P(() => o.check_mode !== $e), d = P(() => o.check_mode !== Oe), O = P(() => 1 + o.extra_models.filter((s) => s.trim()).length), R = P(() => Fo(o.interval_seconds, O.value)), te = P(() => new Intl.NumberFormat().format(R.value)), de = P(() => Math.max(0, (o.interval_seconds || 0) - 15));
    let j = !1;
    const N = C([]), $ = C(!1), g = P(() => {
      const s = N.value.filter((l) => l.provider !== o.provider ? !1 : o.provider !== J ? !0 : ce(l.api_mode) === o.api_mode);
      return [
        { value: "", label: t("admin.channelMonitor.templateField.none") },
        ...s.map((l) => ({ value: String(l.id), label: ye(l) }))
      ];
    });
    async function T() {
      if (!(N.value.length > 0)) {
        $.value = !0;
        try {
          const { items: s } = await G.channelMonitorTemplate.list();
          N.value = s;
        } catch (s) {
          console.warn("load monitor templates failed", s);
        } finally {
          $.value = !1;
        }
      }
    }
    const A = P({
      get: () => o.template_id == null ? "" : String(o.template_id),
      set: (s) => {
        if (s === "") {
          o.template_id = null;
          return;
        }
        const l = Number(s);
        if (!Number.isFinite(l)) return;
        o.template_id = l;
        const i = N.value.find((H) => H.id === l);
        i && (j = !0, o.api_mode = ce(i.api_mode), o.template_id = l, o.extra_headers = { ...i.extra_headers || {} }, o.body_override_mode = i.body_override_mode, o.body_override = i.body_override ? { ...i.body_override } : null, j = !1);
      }
    }), F = P(() => [
      {
        value: Z,
        label: t("admin.channelMonitor.form.apiModeChatCompletions"),
        hint: t("admin.channelMonitor.form.apiModeChatCompletionsHint")
      },
      {
        value: ae,
        label: t("admin.channelMonitor.form.apiModeResponses"),
        hint: t("admin.channelMonitor.form.apiModeResponsesHint")
      }
    ]);
    function ce(s) {
      return s === ae ? ae : Z;
    }
    function xe(s) {
      return o.api_mode === s ? "border-primary-500 bg-white text-primary-700 shadow-sm dark:border-primary-400 dark:bg-primary-500/15 dark:text-primary-300" : "border-blue-100 bg-white/70 text-gray-600 hover:border-primary-300 dark:border-dark-700 dark:bg-dark-800 dark:text-gray-400";
    }
    function ye(s) {
      if (s.provider !== J) return s.name;
      const l = ce(s.api_mode) === ae ? "admin.channelMonitor.form.apiModeResponses" : "admin.channelMonitor.form.apiModeChatCompletions";
      return `${s.name} · ${t(l)}`;
    }
    function he() {
      o.template_id = null, o.extra_headers = {}, o.body_override_mode = "off", o.body_override = null;
    }
    const ke = P(() => qe.map(({ value: s }) => ({
      value: s,
      label: t(`monitorCommon.providers.${s}`)
    }))), ue = {
      [We]: $t,
      [Ze]: Mt,
      [Xe]: kt,
      [Ye]: xt,
      [Qe]: gt,
      [Je]: bt
    }, _e = P(() => [
      {
        value: $e,
        label: t("admin.channelMonitor.form.checkModeProbe"),
        hint: t("admin.channelMonitor.form.checkModeProbeHint"),
        // antigravity 无探活 adapter，仅配额模式。
        disabled: o.provider === Pe
      },
      {
        value: Oe,
        label: t("admin.channelMonitor.form.checkModeQuota"),
        hint: t("admin.channelMonitor.form.checkModeQuotaHint"),
        disabled: !1
      },
      {
        value: Ct,
        label: t("admin.channelMonitor.form.checkModeQuotaProbe"),
        hint: t("admin.channelMonitor.form.checkModeQuotaProbeHint"),
        // antigravity 无探活 adapter，只支持配额模式。
        disabled: o.provider === Pe
      }
    ]);
    function me(s) {
      return o.check_mode === s ? "border-primary-500 bg-white text-primary-700 shadow-sm dark:border-primary-400 dark:bg-primary-500/15 dark:text-primary-300" : "border-blue-100 bg-white/70 text-gray-600 hover:border-primary-300 dark:border-dark-700 dark:bg-dark-800 dark:text-gray-400";
    }
    function Me(s) {
      var l;
      (l = _e.value.find((i) => i.value === s)) != null && l.disabled || (o.check_mode = s, V.value || (o.account_id = null));
    }
    const oe = C([]), E = C(!1), r = C(""), m = C(!1), b = C(null);
    let ie = 0, pe = null;
    const Ae = /* @__PURE__ */ new Set(), Ne = P(() => {
      const s = oe.value.map((i) => ({
        value: String(i.id),
        label: `${i.name} (#${i.id})`
      })), l = b.value;
      return l && !oe.value.some((i) => i.id === l.id) && s.unshift({ value: String(l.id), label: `${l.name} (#${l.id})` }), s;
    }), Ue = P({
      get: () => o.account_id == null ? "" : String(o.account_id),
      set: (s) => {
        if (s === "") {
          o.account_id = null, b.value = null, m.value = !1;
          return;
        }
        const l = Number(s);
        Number.isFinite(l) && (o.account_id = l, b.value = oe.value.find((i) => i.id === l) ?? b.value);
      }
    });
    async function Ve(s = "") {
      if (!V.value || !v.show) return;
      r.value = s;
      const l = ++ie;
      pe == null || pe.abort();
      const i = new AbortController();
      pe = i, E.value = !0;
      try {
        const H = await G.accounts.list(
          1,
          50,
          { platform: o.provider, ...s ? { search: s } : {} },
          { signal: i.signal }
        );
        if (l !== ie) return;
        oe.value = (H.items || []).map((ne) => ({ id: ne.id, name: ne.name })), await ot();
      } catch (H) {
        if (i.signal.aborted) return;
        console.warn("load linked accounts failed", H), s || (oe.value = []);
      } finally {
        l === ie && (E.value = !1);
      }
    }
    async function ot() {
      var l;
      const s = o.account_id;
      if (!(s == null || !V.value) && !(oe.value.some((i) => i.id === s) || ((l = b.value) == null ? void 0 : l.id) === s) && !Ae.has(s)) {
        Ae.add(s);
        try {
          const i = await G.accounts.getById(s);
          if (o.account_id !== s) return;
          if (String(i.platform) !== o.provider) {
            o.account_id = null, b.value = null, m.value = !0;
            return;
          }
          b.value = { id: i.id, name: i.name };
        } catch {
          o.account_id === s && (o.account_id = null, b.value = null, m.value = !0);
        }
      }
    }
    function nt(s) {
      Ve(s);
    }
    re(
      () => [v.show, o.provider, o.check_mode],
      ([s, l], i) => {
        const [H, ne] = i ?? [];
        if (!s) {
          pe == null || pe.abort();
          return;
        }
        (s !== H || l !== ne) && (Ae.clear(), m.value = !1, b.value = null), Ve();
      },
      { immediate: !0 }
    );
    function at(s) {
      if (o.provider === s) return;
      const l = o.provider, i = l === be && o.endpoint === je, H = l === be && o.primary_model === Te, ne = !!ue[l] && o.endpoint === ue[l];
      if (o.provider = s, o.account_id = null, b.value = null, m.value = !1, s === Pe && o.check_mode !== Oe && (o.check_mode = Oe), s === be) {
        o.endpoint.trim() || (o.endpoint = je), o.primary_model.trim() || (o.primary_model = Te);
        return;
      }
      (i || ne) && (o.endpoint = ""), H && (o.primary_model = "");
      const Fe = ue[s];
      Fe && !o.endpoint.trim() && (o.endpoint = Fe);
    }
    re(() => o.provider, () => {
      j || (o.api_key = "", o.provider !== J && (o.api_mode = Z), he());
    }, { flush: "sync" }), re(() => o.api_mode, () => {
      j || o.provider === J && he();
    }, { flush: "sync" });
    function rt() {
      j = !0, o.name = "", o.provider = we, o.api_mode = Z, o.check_mode = $e, o.account_id = null, b.value = null, m.value = !1, o.endpoint = "", o.api_key = "", o.primary_model = "", o.extra_models = [], o.group_name = "", o.interval_seconds = u.value, o.jitter_seconds = 0, o.enabled = !0, o.template_id = null, o.extra_headers = {}, o.body_override_mode = "off", o.body_override = null, j = !1;
    }
    function lt(s) {
      j = !0, o.name = s.name, o.provider = s.provider, o.api_mode = ce(s.api_mode), o.check_mode = s.check_mode || $e, o.account_id = s.account_id ?? null, o.endpoint = s.endpoint, o.api_key = "", o.primary_model = s.primary_model, o.extra_models = [...s.extra_models || []], o.group_name = s.group_name || "", o.interval_seconds = s.interval_seconds || u.value, o.jitter_seconds = s.jitter_seconds || 0, o.enabled = s.enabled, o.template_id = s.template_id ?? null, o.extra_headers = { ...s.extra_headers || {} }, o.body_override_mode = s.body_override_mode || "off", o.body_override = s.body_override ? { ...s.body_override } : null, j = !1;
    }
    re(
      () => [v.show, v.monitor],
      ([s, l]) => {
        s && (T(), l ? lt(l) : rt());
      },
      { immediate: !0 }
    );
    function st() {
      o.endpoint = window.location.origin;
    }
    async function it() {
      if (U.value = !0, !(K.value.length > 0)) {
        B.value = !0;
        try {
          const [s, l] = await Promise.all([
            Bt.list(1, 100, { status: "active" }),
            jt.getUserGroupRates()
          ]), i = s.items || [], H = Date.now();
          K.value = i.filter((ne) => ne.status !== "active" ? !1 : ne.expires_at ? new Date(ne.expires_at).getTime() > H : !0), S.value = l;
        } catch (s) {
          f.showError(W(s, t("admin.channelMonitor.form.noActiveKey")));
        } finally {
          B.value = !1;
        }
      }
    }
    function dt(s) {
      o.api_key = s.key, U.value = !1;
    }
    function Be() {
      return {
        name: o.name.trim(),
        provider: o.provider,
        api_mode: o.provider === J ? o.api_mode : Z,
        check_mode: o.check_mode,
        account_id: V.value ? o.account_id : null,
        endpoint: d.value ? o.endpoint.trim() : "",
        api_key: d.value ? o.api_key.trim() : "",
        primary_model: d.value ? o.primary_model.trim() : "quota",
        extra_models: d.value ? o.extra_models : [],
        group_name: o.group_name.trim(),
        enabled: o.enabled,
        interval_seconds: o.interval_seconds,
        jitter_seconds: o.jitter_seconds || 0,
        template_id: d.value ? o.template_id : null,
        extra_headers: o.extra_headers,
        body_override_mode: o.body_override_mode,
        body_override: o.body_override
      };
    }
    async function ct() {
      if (!M.value) {
        if (!o.name.trim()) {
          f.showError(t("admin.channelMonitor.nameRequired"));
          return;
        }
        if (V.value && o.account_id == null) {
          f.showError(t("admin.channelMonitor.linkedAccountRequired"));
          return;
        }
        if (d.value && !o.primary_model.trim()) {
          f.showError(t("admin.channelMonitor.primaryModelRequired"));
          return;
        }
        M.value = !0;
        try {
          const s = h.value;
          if (s) {
            const { api_key: l, ...i } = Be(), H = { ...i };
            l && (H.api_key = l), d.value && o.template_id == null && (H.clear_template = !0, delete H.template_id), await G.channelMonitor.update(s.id, H), f.showSuccess(t("admin.channelMonitor.updateSuccess"));
          } else
            await G.channelMonitor.create(Be()), f.showSuccess(t("admin.channelMonitor.createSuccess"));
          x("saved"), x("close");
        } catch (s) {
          f.showError(W(s, t("common.error")));
        } finally {
          M.value = !1;
        }
      }
    }
    return (s, l) => (c(), y(L, null, [
      w(Ce, {
        show: p.show,
        title: h.value ? n(t)("admin.channelMonitor.editTitle") : n(t)("admin.channelMonitor.createTitle"),
        width: "wide",
        onClose: l[15] || (l[15] = (i) => s.$emit("close"))
      }, {
        footer: D(() => [
          e("div", Kn, [
            e("button", {
              onClick: l[14] || (l[14] = (i) => s.$emit("close")),
              type: "button",
              class: "btn btn-secondary"
            }, a(n(t)("common.cancel")), 1),
            e("button", {
              type: "submit",
              form: "channel-monitor-form",
              disabled: M.value,
              class: "btn btn-primary"
            }, a(M.value ? n(t)("common.submitting") : h.value ? n(t)("common.update") : n(t)("common.create")), 9, Ln)
          ])
        ]),
        default: D(() => [
          e("form", {
            id: "channel-monitor-form",
            onSubmit: ze(ct, ["prevent"]),
            class: "space-y-5"
          }, [
            e("div", null, [
              e("label", Ho, [
                z(a(n(t)("admin.channelMonitor.form.name")) + " ", 1),
                l[17] || (l[17] = e("span", { class: "text-red-500" }, "*", -1))
              ]),
              Q(e("input", {
                "onUpdate:modelValue": l[0] || (l[0] = (i) => o.name = i),
                type: "text",
                required: "",
                class: "input",
                placeholder: n(t)("admin.channelMonitor.form.namePlaceholder")
              }, null, 8, jo), [
                [Y, o.name]
              ])
            ]),
            e("div", null, [
              e("label", zo, a(n(t)("admin.channelMonitor.form.checkMode")), 1),
              e("div", qo, [
                (c(!0), y(L, null, X(_e.value, (i) => (c(), y("button", {
                  key: i.value,
                  type: "button",
                  "data-testid": `monitor-check-mode-${i.value}`,
                  "aria-pressed": o.check_mode === i.value,
                  disabled: i.disabled,
                  class: q(["rounded-lg border-2 px-3 py-2 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50", me(i.value)]),
                  onClick: (H) => Me(i.value)
                }, [
                  e("span", Lo, a(i.label), 1),
                  e("span", Go, a(i.hint), 1)
                ], 10, Ko))), 128))
              ]),
              d.value ? (c(), y("div", {
                key: 0,
                "data-testid": "monitor-probe-billing-warning",
                "data-daily-requests": R.value,
                "data-model-count": O.value,
                class: "mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200"
              }, [
                e("p", Qo, a(n(t)("admin.channelMonitor.form.probeBillingWarning")), 1),
                e("p", Yo, a(n(t)("admin.channelMonitor.form.probeDailyEstimate", { requests: te.value, models: O.value })), 1)
              ], 8, Jo)) : (c(), y("div", Xo, a(n(t)("admin.channelMonitor.form.quotaNoGeneration")), 1))
            ]),
            e("div", null, [
              e("label", Zo, [
                z(a(n(t)("admin.channelMonitor.form.provider")) + " ", 1),
                l[18] || (l[18] = e("span", { class: "text-red-500" }, "*", -1))
              ]),
              e("div", Wo, [
                (c(!0), y(L, null, X(ke.value, (i) => (c(), y("button", {
                  key: i.value,
                  type: "button",
                  "data-testid": `monitor-provider-${i.value}`,
                  "aria-pressed": o.provider === i.value,
                  class: q(["flex items-center justify-center gap-2 rounded-lg border-2 px-3 py-2.5 text-sm font-medium transition-colors", n(k)(i.value, o.provider === i.value)]),
                  onClick: (H) => at(i.value)
                }, [
                  w(At, {
                    provider: i.value,
                    size: 18
                  }, null, 8, ["provider"]),
                  e("span", null, a(i.label), 1)
                ], 10, en))), 128))
              ])
            ]),
            V.value ? (c(), y("div", tn, [
              e("label", on, [
                z(a(n(t)("admin.channelMonitor.form.linkedAccount")) + " ", 1),
                l[19] || (l[19] = e("span", { class: "text-red-500" }, "*", -1))
              ]),
              e("div", nn, [
                w(Se, {
                  modelValue: Ue.value,
                  "onUpdate:modelValue": l[1] || (l[1] = (i) => Ue.value = i),
                  options: Ne.value,
                  placeholder: n(t)("admin.channelMonitor.form.linkedAccountPlaceholder"),
                  remote: "",
                  loading: E.value,
                  onSearch: nt
                }, null, 8, ["modelValue", "options", "placeholder", "loading"])
              ]),
              e("p", an, a(n(t)("admin.channelMonitor.form.linkedAccountHint")), 1),
              o.provider === n(J) ? (c(), y("p", rn, a(n(t)("admin.channelMonitor.form.openAIQuotaProbeHint")), 1)) : I("", !0),
              m.value ? (c(), y("p", ln, a(n(t)("admin.channelMonitor.form.linkedAccountMissing")), 1)) : I("", !0),
              Ne.value.length === 0 && !E.value && !r.value ? (c(), y("p", sn, a(n(t)("admin.channelMonitor.form.linkedAccountEmpty")), 1)) : I("", !0)
            ])) : I("", !0),
            o.provider === n(J) && d.value ? (c(), y("div", dn, [
              e("label", cn, a(n(t)("admin.channelMonitor.form.apiMode")), 1),
              e("div", un, [
                (c(!0), y(L, null, X(F.value, (i) => (c(), y("button", {
                  key: i.value,
                  type: "button",
                  "aria-pressed": o.api_mode === i.value,
                  class: q(["rounded-lg border-2 px-3 py-2 text-left transition-colors", xe(i.value)]),
                  onClick: (H) => o.api_mode = i.value
                }, [
                  e("span", pn, a(i.label), 1),
                  e("span", vn, a(i.hint), 1)
                ], 10, mn))), 128))
              ])
            ])) : I("", !0),
            d.value ? (c(), y("div", yn, [
              e("label", hn, [
                z(a(n(t)("admin.channelMonitor.form.endpoint")) + " ", 1),
                l[20] || (l[20] = e("span", { class: "text-red-500" }, "*", -1))
              ]),
              e("div", _n, [
                Q(e("input", {
                  "onUpdate:modelValue": l[2] || (l[2] = (i) => o.endpoint = i),
                  "data-testid": "monitor-endpoint",
                  type: "text",
                  required: "",
                  class: "input flex-1",
                  placeholder: n(t)("admin.channelMonitor.form.endpointPlaceholder")
                }, null, 8, fn), [
                  [Y, o.endpoint]
                ]),
                e("button", {
                  type: "button",
                  onClick: st,
                  class: "btn btn-secondary whitespace-nowrap"
                }, a(n(t)("admin.channelMonitor.form.useCurrentDomain")), 1)
              ])
            ])) : I("", !0),
            d.value ? (c(), y("div", bn, [
              e("label", gn, [
                z(a(n(t)("admin.channelMonitor.form.apiKey")), 1),
                h.value ? I("", !0) : (c(), y("span", xn, " *"))
              ]),
              e("div", kn, [
                Q(e("input", {
                  "onUpdate:modelValue": l[3] || (l[3] = (i) => o.api_key = i),
                  type: "password",
                  required: !h.value,
                  class: "input flex-1",
                  placeholder: h.value ? n(t)("admin.channelMonitor.form.apiKeyEditPlaceholder") : n(t)("admin.channelMonitor.form.apiKeyPlaceholder")
                }, null, 8, Mn), [
                  [Y, o.api_key]
                ]),
                e("button", {
                  type: "button",
                  onClick: it,
                  class: "btn btn-secondary whitespace-nowrap"
                }, a(n(t)("admin.channelMonitor.form.useMyKey")), 1)
              ]),
              h.value && h.value.api_key_masked ? (c(), y("p", $n, a(h.value.api_key_masked), 1)) : I("", !0)
            ])) : I("", !0),
            d.value ? (c(), y("div", wn, [
              e("label", Cn, [
                z(a(n(t)("admin.channelMonitor.form.primaryModel")) + " ", 1),
                l[21] || (l[21] = e("span", { class: "text-red-500" }, "*", -1))
              ]),
              Q(e("input", {
                "onUpdate:modelValue": l[4] || (l[4] = (i) => o.primary_model = i),
                "data-testid": "monitor-primary-model",
                type: "text",
                required: "",
                class: q(["input font-medium", n(Pt)(o.provider)]),
                placeholder: n(t)("admin.channelMonitor.form.primaryModelPlaceholder")
              }, null, 10, En), [
                [Y, o.primary_model]
              ])
            ])) : I("", !0),
            d.value ? (c(), y("div", On, [
              e("label", Pn, a(n(t)("admin.channelMonitor.form.extraModels")), 1),
              w(St, {
                models: o.extra_models,
                platform: o.provider,
                placeholder: n(t)("admin.channelMonitor.form.extraModelsPlaceholder"),
                "onUpdate:models": l[5] || (l[5] = (i) => o.extra_models = i)
              }, null, 8, ["models", "platform", "placeholder"])
            ])) : I("", !0),
            e("div", null, [
              e("label", Sn, a(n(t)("admin.channelMonitor.form.groupName")), 1),
              Q(e("input", {
                "onUpdate:modelValue": l[6] || (l[6] = (i) => o.group_name = i),
                type: "text",
                class: "input",
                placeholder: n(t)("admin.channelMonitor.form.groupNamePlaceholder")
              }, null, 8, Rn), [
                [Y, o.group_name]
              ])
            ]),
            e("div", null, [
              e("label", An, [
                z(a(n(t)("admin.channelMonitor.form.intervalSeconds")) + " ", 1),
                l[22] || (l[22] = e("span", { class: "text-red-500" }, "*", -1))
              ]),
              Q(e("input", {
                "onUpdate:modelValue": l[7] || (l[7] = (i) => o.interval_seconds = i),
                type: "number",
                min: "15",
                max: "3600",
                required: "",
                class: "input"
              }, null, 512), [
                [
                  Y,
                  o.interval_seconds,
                  void 0,
                  { number: !0 }
                ]
              ]),
              e("p", In, a(n(t)("admin.channelMonitor.form.intervalSecondsHint")), 1)
            ]),
            e("div", null, [
              e("label", Tn, a(n(t)("admin.channelMonitor.form.jitterSeconds")), 1),
              Q(e("input", {
                "onUpdate:modelValue": l[8] || (l[8] = (i) => o.jitter_seconds = i),
                type: "number",
                min: "0",
                max: de.value,
                class: "input"
              }, null, 8, Dn), [
                [
                  Y,
                  o.jitter_seconds,
                  void 0,
                  { number: !0 }
                ]
              ]),
              e("p", Nn, a(n(t)("admin.channelMonitor.form.jitterSecondsHint")), 1)
            ]),
            e("div", Un, [
              e("label", Vn, a(n(t)("admin.channelMonitor.form.enabled")), 1),
              w(Ge, {
                modelValue: o.enabled,
                "onUpdate:modelValue": l[9] || (l[9] = (i) => o.enabled = i)
              }, null, 8, ["modelValue"])
            ]),
            d.value ? (c(), y("details", Bn, [
              e("summary", Fn, a(n(t)("admin.channelMonitor.advanced.section")), 1),
              e("p", Hn, a(n(t)("admin.channelMonitor.advanced.sectionHint")), 1),
              e("div", jn, [
                e("div", null, [
                  e("label", zn, a(n(t)("admin.channelMonitor.templateField.label")), 1),
                  w(Se, {
                    modelValue: A.value,
                    "onUpdate:modelValue": l[10] || (l[10] = (i) => A.value = i),
                    options: g.value,
                    placeholder: n(t)("admin.channelMonitor.templateField.placeholder")
                  }, null, 8, ["modelValue", "options", "placeholder"]),
                  e("p", qn, a(n(t)("admin.channelMonitor.templateField.applyHint")), 1)
                ]),
                w(tt, {
                  provider: o.provider,
                  "api-mode": o.api_mode,
                  "extra-headers": o.extra_headers,
                  "body-override-mode": o.body_override_mode,
                  "body-override": o.body_override,
                  "onUpdate:extraHeaders": l[11] || (l[11] = (i) => o.extra_headers = i),
                  "onUpdate:bodyOverrideMode": l[12] || (l[12] = (i) => o.body_override_mode = i),
                  "onUpdate:bodyOverride": l[13] || (l[13] = (i) => o.body_override = i)
                }, null, 8, ["provider", "api-mode", "extra-headers", "body-override-mode", "body-override"])
              ])
            ])) : I("", !0)
          ], 32)
        ]),
        _: 1
      }, 8, ["show", "title"]),
      w(bo, {
        show: U.value,
        loading: B.value,
        keys: K.value,
        provider: o.provider,
        "user-group-rates": S.value,
        onClose: l[16] || (l[16] = (i) => U.value = !1),
        onPick: dt
      }, null, 8, ["show", "loading", "keys", "provider", "user-group-rates"])
    ], 64));
  }
}), Jn = { class: "mb-3 text-sm text-gray-600 dark:text-gray-400" }, Qn = {
  key: 0,
  class: "py-6 text-center text-sm text-gray-400"
}, Yn = {
  key: 1,
  class: "py-6 text-center text-sm text-gray-400"
}, Xn = { key: 2 }, Zn = { class: "mb-2 flex items-center gap-3 text-xs" }, Wn = { class: "ml-auto text-gray-500 dark:text-gray-400" }, ea = { class: "max-h-80 divide-y divide-gray-100 overflow-y-auto rounded-lg border border-gray-200 dark:divide-dark-700 dark:border-dark-700" }, ta = ["onClick"], oa = ["checked", "onClick"], na = { class: "font-medium text-gray-900 dark:text-white" }, aa = { class: "text-xs text-gray-400" }, ra = {
  key: 0,
  class: "text-xs text-gray-400"
}, la = {
  key: 1,
  class: "ml-auto rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-500 dark:bg-dark-700 dark:text-gray-400"
}, sa = { class: "flex justify-end gap-2" }, ia = ["disabled"], da = /* @__PURE__ */ le({
  __name: "MonitorTemplateApplyPickerDialog",
  props: {
    show: { type: Boolean },
    templateId: {},
    templateName: {}
  },
  emits: ["close", "applied"],
  setup(p, { emit: _ }) {
    const v = p, x = _, { t } = se(), f = Re(), k = C(!1), u = C(!1), h = C([]), M = C([]), U = P(() => new Set(M.value));
    re(
      () => [v.show, v.templateId],
      ([d, O]) => {
        !d || O == null || B(O);
      },
      { immediate: !0 }
    );
    async function B(d) {
      k.value = !0, h.value = [], M.value = [];
      try {
        const { items: O } = await G.channelMonitorTemplate.listAssociatedMonitors(d);
        h.value = O, M.value = O.map((R) => R.id);
      } catch (O) {
        f.showError(W(O, t("common.error")));
      } finally {
        k.value = !1;
      }
    }
    function K(d) {
      const O = M.value.indexOf(d);
      O >= 0 ? M.value.splice(O, 1) : M.value.push(d);
    }
    function S() {
      M.value = h.value.map((d) => d.id);
    }
    function o() {
      M.value = [];
    }
    async function V() {
      if (!(v.templateId == null || M.value.length === 0 || u.value)) {
        u.value = !0;
        try {
          const { affected: d } = await G.channelMonitorTemplate.apply(
            v.templateId,
            [...M.value]
          );
          f.showSuccess(t("admin.channelMonitor.template.applySuccess", { n: d })), x("applied", d), x("close");
        } catch (d) {
          f.showError(W(d, t("common.error")));
        } finally {
          u.value = !1;
        }
      }
    }
    return (d, O) => (c(), ge(Ce, {
      show: p.show,
      title: n(t)("admin.channelMonitor.template.applyPickerTitle", { name: p.templateName }),
      onClose: O[1] || (O[1] = (R) => d.$emit("close"))
    }, {
      footer: D(() => [
        e("div", sa, [
          e("button", {
            class: "btn btn-secondary",
            onClick: O[0] || (O[0] = (R) => d.$emit("close"))
          }, a(n(t)("common.cancel")), 1),
          e("button", {
            class: "btn btn-primary",
            disabled: u.value || M.value.length === 0,
            onClick: V
          }, a(u.value ? n(t)("common.submitting") : n(t)("admin.channelMonitor.template.applyPickerConfirm", { n: M.value.length })), 9, ia)
        ])
      ]),
      default: D(() => [
        e("p", Jn, a(n(t)("admin.channelMonitor.template.applyPickerHint")), 1),
        k.value ? (c(), y("div", Qn, a(n(t)("common.loading")), 1)) : h.value.length === 0 ? (c(), y("div", Yn, a(n(t)("admin.channelMonitor.template.applyPickerEmpty")), 1)) : (c(), y("div", Xn, [
          e("div", Zn, [
            e("button", {
              type: "button",
              class: "text-primary-600 hover:underline dark:text-primary-400",
              onClick: S
            }, a(n(t)("common.selectAll")), 1),
            e("button", {
              type: "button",
              class: "text-gray-500 hover:underline dark:text-gray-400",
              onClick: o
            }, a(n(t)("admin.channelMonitor.template.selectNone")), 1),
            e("span", Wn, a(n(t)("admin.channelMonitor.template.selectedCount", {
              n: M.value.length,
              total: h.value.length
            })), 1)
          ]),
          e("ul", ea, [
            (c(!0), y(L, null, X(h.value, (R) => (c(), y("li", {
              key: R.id,
              class: "flex cursor-pointer items-center gap-3 px-3 py-2 hover:bg-gray-50 dark:hover:bg-dark-800",
              onClick: (te) => K(R.id)
            }, [
              e("input", {
                type: "checkbox",
                checked: U.value.has(R.id),
                class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500",
                onClick: ze((te) => K(R.id), ["stop"])
              }, null, 8, oa),
              e("span", na, a(R.name), 1),
              e("span", aa, a(R.provider), 1),
              R.provider === "openai" ? (c(), y("span", ra, a(R.api_mode), 1)) : I("", !0),
              R.enabled ? I("", !0) : (c(), y("span", la, a(n(t)("admin.channelMonitor.onlyDisabled").replace(/^仅|^Only /, "")), 1))
            ], 8, ta))), 128))
          ])
        ]))
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), ca = { class: "mb-4 border-b border-gray-200 dark:border-dark-700" }, ua = {
  role: "tablist",
  class: "flex flex-wrap gap-1"
}, ma = ["aria-selected", "onClick"], pa = {
  key: 0,
  class: "ml-1.5 rounded-full bg-gray-100 px-2 py-0.5 text-xs dark:bg-dark-700"
}, va = {
  key: 0,
  class: "space-y-2"
}, ya = { class: "flex justify-end" }, ha = {
  key: 0,
  class: "py-8 text-center text-sm text-gray-400"
}, _a = {
  key: 1,
  class: "py-8 text-center text-sm text-gray-400"
}, fa = { class: "flex items-start justify-between gap-3" }, ba = { class: "min-w-0 flex-1" }, ga = { class: "flex items-center gap-2" }, xa = { class: "font-medium text-gray-900 dark:text-white" }, ka = {
  key: 1,
  class: "text-xs text-gray-500 dark:text-gray-400"
}, Ma = {
  key: 0,
  class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400"
}, $a = { class: "mt-1 text-xs text-gray-400" }, wa = { class: "flex flex-shrink-0 gap-2" }, Ca = ["disabled", "title", "onClick"], Ea = ["onClick"], Oa = ["onClick"], Pa = {
  key: 1,
  class: "space-y-4"
}, Sa = { class: "input-label" }, Ra = ["placeholder"], Aa = { key: 0 }, Ia = { class: "input-label" }, Ta = { class: "grid grid-cols-2 gap-3 sm:grid-cols-4" }, Da = ["onClick"], Na = {
  key: 1,
  class: "rounded-lg border border-blue-100 bg-blue-50/50 p-3 dark:border-blue-500/20 dark:bg-blue-500/10"
}, Ua = { class: "input-label" }, Va = { class: "grid gap-3 sm:grid-cols-2" }, Ba = ["onClick"], Fa = { class: "block text-sm font-semibold" }, Ha = { class: "mt-0.5 block text-xs opacity-80" }, ja = { class: "input-label" }, za = ["placeholder"], qa = { class: "flex w-full items-center justify-between" }, Ka = { class: "flex gap-2" }, La = ["disabled"], Ga = /* @__PURE__ */ le({
  __name: "MonitorTemplateManagerDialog",
  props: {
    show: { type: Boolean }
  },
  emits: ["close", "updated"],
  setup(p, { emit: _ }) {
    const v = p, x = _, { t } = se(), f = Re(), { providerPickerClass: k } = Ee(), u = P(() => [
      { value: we, label: t("monitorCommon.providers.anthropic") },
      { value: J, label: t("monitorCommon.providers.openai") },
      { value: Et, label: t("monitorCommon.providers.gemini") },
      { value: be, label: t("monitorCommon.providers.grok") },
      { value: Pe, label: t("monitorCommon.providers.antigravity") },
      { value: We, label: t("monitorCommon.providers.kimi") },
      { value: Ze, label: t("monitorCommon.providers.zhipu") },
      { value: Xe, label: t("monitorCommon.providers.deepseek") },
      { value: Ye, label: t("monitorCommon.providers.minimax") },
      { value: Qe, label: t("monitorCommon.providers.opencode_go") },
      { value: Je, label: t("monitorCommon.providers.ollama_cloud") }
    ]), h = C(we), M = C([]), U = C(!1);
    let B = 0;
    ut(() => {
      B++;
    });
    const K = P(
      () => M.value.filter((r) => r.provider === h.value)
    ), S = P(() => {
      const r = Object.fromEntries(Ot.map((m) => [m, 0]));
      for (const m of M.value) r[m.provider]++;
      return r;
    }), o = C(null), V = C(!1), d = fe(O(we));
    function O(r) {
      return {
        id: null,
        name: "",
        provider: r,
        api_mode: Z,
        description: "",
        extra_headers: {},
        body_override_mode: "off",
        body_override: null
      };
    }
    function R(r) {
      d.id = r.id, d.name = r.name, d.provider = r.provider, d.api_mode = me(r.api_mode), d.description = r.description, d.extra_headers = { ...r.extra_headers || {} }, d.body_override_mode = r.body_override_mode, d.body_override = r.body_override ? { ...r.body_override } : null;
    }
    function te() {
      Object.assign(d, O(h.value)), o.value = "new";
    }
    function de(r) {
      R(r), o.value = r.id;
    }
    function j() {
      o.value = null;
    }
    async function N() {
      const r = ++B;
      U.value = !0;
      try {
        const { items: m } = await G.channelMonitorTemplate.list();
        if (r !== B) return;
        M.value = m;
      } catch (m) {
        if (r !== B) return;
        f.showError(W(m, t("common.error")));
      } finally {
        r === B && (U.value = !1);
      }
    }
    re(
      () => v.show,
      (r) => {
        r ? (o.value = null, N()) : (B++, U.value = !1);
      },
      { immediate: !0 }
    );
    async function $() {
      if (!V.value) {
        if (!d.name.trim()) {
          f.showError(t("admin.channelMonitor.template.missingName"));
          return;
        }
        V.value = !0;
        try {
          o.value === "new" ? (await G.channelMonitorTemplate.create({
            name: d.name.trim(),
            provider: d.provider,
            api_mode: d.provider === J ? d.api_mode : Z,
            description: d.description.trim(),
            extra_headers: d.extra_headers,
            body_override_mode: d.body_override_mode,
            body_override: d.body_override
          }), f.showSuccess(t("admin.channelMonitor.template.createSuccess"))) : typeof o.value == "number" && (await G.channelMonitorTemplate.update(o.value, {
            name: d.name.trim(),
            api_mode: d.provider === J ? d.api_mode : Z,
            description: d.description.trim(),
            extra_headers: d.extra_headers,
            body_override_mode: d.body_override_mode,
            body_override: d.body_override
          }), f.showSuccess(t("admin.channelMonitor.template.updateSuccess"))), await N(), x("updated"), o.value = null;
        } catch (r) {
          f.showError(W(r, t("common.error")));
        } finally {
          V.value = !1;
        }
      }
    }
    const g = fe({
      show: !1,
      tpl: null
    });
    function T(r) {
      g.tpl = r, g.show = !0;
    }
    async function A(r) {
      await N(), x("updated");
    }
    const F = fe({
      show: !1,
      tpl: null
    });
    function ce(r) {
      F.tpl = r, F.show = !0;
    }
    const xe = P(() => {
      const r = F.tpl;
      return r ? t("admin.channelMonitor.template.deleteConfirm", {
        name: r.name,
        n: r.associated_monitors
      }) : "";
    });
    async function ye() {
      const r = F.tpl;
      if (F.show = !1, !!r)
        try {
          await G.channelMonitorTemplate.del(r.id), f.showSuccess(t("admin.channelMonitor.template.deleteSuccess")), await N(), x("updated");
        } catch (m) {
          f.showError(W(m, t("common.error")));
        }
    }
    function he(r) {
      return h.value === r ? "border-b-2 border-primary-500 text-primary-600 dark:text-primary-400" : "border-b-2 border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200";
    }
    function ke(r) {
      switch (r) {
        case "merge":
          return "bg-zo-alert-100 text-zo-alert-700 dark:bg-zo-alert-500/15 dark:text-zo-alert-300";
        case "replace":
          return "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300";
        default:
          return "bg-gray-100 text-gray-600 dark:bg-dark-700 dark:text-gray-300";
      }
    }
    function ue(r) {
      return t(`admin.channelMonitor.advanced.bodyMode${r.charAt(0).toUpperCase()}${r.slice(1)}`);
    }
    const _e = P(() => [
      {
        value: Z,
        label: t("admin.channelMonitor.form.apiModeChatCompletions"),
        hint: t("admin.channelMonitor.form.apiModeChatCompletionsHint")
      },
      {
        value: ae,
        label: t("admin.channelMonitor.form.apiModeResponses"),
        hint: t("admin.channelMonitor.form.apiModeResponsesHint")
      }
    ]);
    re(() => d.provider, (r) => {
      r !== J && (d.api_mode = Z);
    });
    function me(r) {
      return r === ae ? ae : Z;
    }
    function Me(r) {
      return d.api_mode === r ? "border-primary-500 bg-white text-primary-700 shadow-sm dark:border-primary-400 dark:bg-primary-500/15 dark:text-primary-300" : "border-blue-100 bg-white/70 text-gray-600 hover:border-primary-300 dark:border-dark-700 dark:bg-dark-800 dark:text-gray-400";
    }
    function oe(r) {
      return me(r) === ae ? t("admin.channelMonitor.form.apiModeResponses") : t("admin.channelMonitor.form.apiModeChatCompletions");
    }
    function E(r) {
      return me(r) === ae ? "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300" : "bg-zo-signal-100 text-zo-signal-700 dark:bg-zo-signal-500/15 dark:text-zo-signal-300";
    }
    return (r, m) => (c(), y(L, null, [
      w(Ce, {
        show: p.show,
        title: n(t)("admin.channelMonitor.template.managerTitle"),
        width: "wide",
        onClose: m[6] || (m[6] = (b) => r.$emit("close"))
      }, {
        footer: D(() => [
          e("div", qa, [
            e("div", null, [
              o.value ? (c(), y("button", {
                key: 0,
                class: "btn btn-secondary",
                onClick: j
              }, a(n(t)("common.back")), 1)) : I("", !0)
            ]),
            e("div", Ka, [
              e("button", {
                class: "btn btn-secondary",
                onClick: m[5] || (m[5] = (b) => r.$emit("close"))
              }, a(n(t)("common.close")), 1),
              o.value ? (c(), y("button", {
                key: 0,
                class: "btn btn-primary",
                disabled: V.value,
                onClick: $
              }, a(V.value ? n(t)("common.submitting") : o.value === "new" ? n(t)("common.create") : n(t)("common.update")), 9, La)) : I("", !0)
            ])
          ])
        ]),
        default: D(() => [
          e("div", ca, [
            e("div", ua, [
              (c(!0), y(L, null, X(u.value, (b) => (c(), y("button", {
                key: b.value,
                type: "button",
                role: "tab",
                "aria-selected": h.value === b.value,
                class: q(["px-4 py-2 text-sm font-medium transition-colors", he(b.value)]),
                onClick: (ie) => h.value = b.value
              }, [
                z(a(b.label) + " ", 1),
                S.value[b.value] > 0 ? (c(), y("span", pa, a(S.value[b.value]), 1)) : I("", !0)
              ], 10, ma))), 128))
            ])
          ]),
          o.value ? (c(), y("div", Pa, [
            e("div", null, [
              e("label", Sa, [
                z(a(n(t)("admin.channelMonitor.template.form.name")) + " ", 1),
                m[9] || (m[9] = e("span", { class: "text-red-500" }, "*", -1))
              ]),
              Q(e("input", {
                "onUpdate:modelValue": m[0] || (m[0] = (b) => d.name = b),
                type: "text",
                required: "",
                class: "input",
                placeholder: n(t)("admin.channelMonitor.template.form.namePlaceholder")
              }, null, 8, Ra), [
                [Y, d.name]
              ])
            ]),
            o.value === "new" ? (c(), y("div", Aa, [
              e("label", Ia, [
                z(a(n(t)("admin.channelMonitor.form.provider")) + " ", 1),
                m[10] || (m[10] = e("span", { class: "text-red-500" }, "*", -1))
              ]),
              e("div", Ta, [
                (c(!0), y(L, null, X(u.value, (b) => (c(), y("button", {
                  key: b.value,
                  type: "button",
                  class: q(["rounded-lg border-2 px-3 py-2 text-sm font-medium transition-colors", n(k)(b.value, d.provider === b.value)]),
                  onClick: (ie) => d.provider = b.value
                }, a(b.label), 11, Da))), 128))
              ])
            ])) : I("", !0),
            d.provider === n(J) ? (c(), y("div", Na, [
              e("label", Ua, a(n(t)("admin.channelMonitor.form.apiMode")), 1),
              e("div", Va, [
                (c(!0), y(L, null, X(_e.value, (b) => (c(), y("button", {
                  key: b.value,
                  type: "button",
                  class: q(["rounded-lg border-2 px-3 py-2 text-left transition-colors", Me(b.value)]),
                  onClick: (ie) => d.api_mode = b.value
                }, [
                  e("span", Fa, a(b.label), 1),
                  e("span", Ha, a(b.hint), 1)
                ], 10, Ba))), 128))
              ])
            ])) : I("", !0),
            e("div", null, [
              e("label", ja, a(n(t)("admin.channelMonitor.template.form.description")), 1),
              Q(e("input", {
                "onUpdate:modelValue": m[1] || (m[1] = (b) => d.description = b),
                type: "text",
                class: "input",
                placeholder: n(t)("admin.channelMonitor.template.form.descriptionPlaceholder")
              }, null, 8, za), [
                [Y, d.description]
              ])
            ]),
            w(tt, {
              provider: d.provider,
              "api-mode": d.api_mode,
              "extra-headers": d.extra_headers,
              "body-override-mode": d.body_override_mode,
              "body-override": d.body_override,
              "onUpdate:extraHeaders": m[2] || (m[2] = (b) => d.extra_headers = b),
              "onUpdate:bodyOverrideMode": m[3] || (m[3] = (b) => d.body_override_mode = b),
              "onUpdate:bodyOverride": m[4] || (m[4] = (b) => d.body_override = b)
            }, null, 8, ["provider", "api-mode", "extra-headers", "body-override-mode", "body-override"])
          ])) : (c(), y("div", va, [
            e("div", ya, [
              e("button", {
                class: "btn btn-primary btn-sm",
                onClick: te
              }, [
                w(ee, {
                  name: "plus",
                  size: "sm",
                  class: "mr-1"
                }),
                z(" " + a(n(t)("admin.channelMonitor.template.createButton")), 1)
              ])
            ]),
            U.value ? (c(), y("div", ha, a(n(t)("common.loading")), 1)) : K.value.length === 0 ? (c(), y("div", _a, a(n(t)("admin.channelMonitor.template.emptyState")), 1)) : (c(!0), y(L, { key: 2 }, X(K.value, (b) => (c(), y("div", {
              key: b.id,
              class: "rounded-lg border border-gray-200 bg-white p-4 dark:border-dark-700 dark:bg-dark-800"
            }, [
              e("div", fa, [
                e("div", ba, [
                  e("div", ga, [
                    e("span", xa, a(b.name), 1),
                    e("span", {
                      class: q(["inline-flex items-center rounded-md px-1.5 py-0.5 text-xs", ke(b.body_override_mode)])
                    }, a(ue(b.body_override_mode)), 3),
                    b.provider === n(J) ? (c(), y("span", {
                      key: 0,
                      class: q(["inline-flex items-center rounded-md px-1.5 py-0.5 text-xs", E(b.api_mode)])
                    }, a(oe(b.api_mode)), 3)) : I("", !0),
                    b.associated_monitors > 0 ? (c(), y("span", ka, a(n(t)("admin.channelMonitor.template.associatedCount", { n: b.associated_monitors })), 1)) : I("", !0)
                  ]),
                  b.description ? (c(), y("p", Ma, a(b.description), 1)) : I("", !0),
                  e("p", $a, a(n(t)("admin.channelMonitor.template.headersSummary", {
                    n: Object.keys(b.extra_headers || {}).length
                  })), 1)
                ]),
                e("div", wa, [
                  e("button", {
                    class: "btn btn-secondary btn-sm",
                    disabled: b.associated_monitors === 0,
                    title: n(t)("admin.channelMonitor.template.applyTooltip"),
                    onClick: (ie) => T(b)
                  }, [
                    w(ee, {
                      name: "refresh",
                      size: "sm",
                      class: "mr-1"
                    }),
                    z(" " + a(n(t)("admin.channelMonitor.template.applyButton")), 1)
                  ], 8, Ca),
                  e("button", {
                    class: "btn btn-secondary btn-sm",
                    onClick: (ie) => de(b)
                  }, a(n(t)("common.edit")), 9, Ea),
                  e("button", {
                    class: "btn btn-secondary btn-sm text-red-600",
                    onClick: (ie) => ce(b)
                  }, a(n(t)("common.delete")), 9, Oa)
                ])
              ])
            ]))), 128))
          ]))
        ]),
        _: 1
      }, 8, ["show", "title"]),
      w(da, {
        show: g.show,
        "template-id": g.tpl ? g.tpl.id : null,
        "template-name": g.tpl ? g.tpl.name : "",
        onClose: m[7] || (m[7] = (b) => g.show = !1),
        onApplied: A
      }, null, 8, ["show", "template-id", "template-name"]),
      w(Ke, {
        show: F.show,
        title: n(t)("common.delete"),
        message: xe.value,
        "confirm-text": n(t)("common.delete"),
        "cancel-text": n(t)("common.cancel"),
        danger: !0,
        onConfirm: ye,
        onCancel: m[8] || (m[8] = (b) => F.show = !1)
      }, null, 8, ["show", "title", "message", "confirm-text", "cancel-text"])
    ], 64));
  }
}), Ja = { class: "space-y-2" }, Qa = { class: "flex flex-col" }, Ya = { class: "font-medium text-gray-900 dark:text-white" }, Xa = {
  key: 0,
  class: "text-xs text-gray-500 dark:text-gray-400"
}, Za = { class: "flex items-center gap-2" }, Wa = { class: "text-xs text-gray-500 dark:text-gray-400" }, er = { class: "flex justify-end" }, tr = /* @__PURE__ */ le({
  __name: "MonitorRunResultDialog",
  props: {
    show: { type: Boolean },
    results: {}
  },
  emits: ["close"],
  setup(p) {
    const { t: _ } = se(), { statusLabel: v, statusBadgeClass: x, formatLatency: t } = Ee();
    return (f, k) => (c(), ge(Ce, {
      show: p.show,
      title: n(_)("admin.channelMonitor.runResultTitle"),
      width: "normal",
      onClose: k[1] || (k[1] = (u) => f.$emit("close"))
    }, {
      footer: D(() => [
        e("div", er, [
          e("button", {
            onClick: k[0] || (k[0] = (u) => f.$emit("close")),
            class: "btn btn-primary"
          }, a(n(_)("common.close")), 1)
        ])
      ]),
      default: D(() => [
        e("div", Ja, [
          (c(!0), y(L, null, X(p.results, (u) => (c(), y("div", {
            key: u.model,
            class: "flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2 text-sm dark:border-dark-600"
          }, [
            e("div", Qa, [
              e("span", Ya, a(u.model), 1),
              u.message ? (c(), y("span", Xa, a(u.message), 1)) : I("", !0),
              w(et, {
                snapshot: u.quota,
                class: "mt-1"
              }, null, 8, ["snapshot"])
            ]),
            e("div", Za, [
              e("span", {
                class: q(["inline-flex items-center rounded-full px-2 py-0.5 text-[11px]", n(x)(u.status)])
              }, a(n(v)(u.status)), 3),
              e("span", Wa, a(n(t)(u.latency_ms)) + " ms", 1)
            ])
          ]))), 128))
        ])
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), or = { class: "flex flex-col gap-0.5" }, nr = { class: "flex items-center gap-2" }, ar = { class: "text-sm text-gray-900 dark:text-gray-100" }, rr = { class: "space-y-2" }, lr = { class: "text-xs font-semibold text-gray-100" }, sr = {
  key: 0,
  class: "text-[11px] text-gray-300"
}, ir = {
  key: 1,
  class: "space-y-1"
}, dr = { class: "text-[11px] font-semibold uppercase tracking-wide text-gray-400" }, cr = { class: "w-full text-left text-[11px]" }, ur = { class: "text-gray-400" }, mr = { class: "py-0.5 pr-2 font-medium" }, pr = { class: "py-0.5 pr-2 font-medium" }, vr = { class: "py-0.5 font-medium" }, yr = { class: "py-0.5 pr-2 text-gray-100" }, hr = { class: "py-0.5 pr-2" }, _r = { class: "py-0.5 text-gray-100" }, fr = /* @__PURE__ */ le({
  __name: "MonitorPrimaryModelCell",
  props: {
    row: {}
  },
  setup(p) {
    const { t: _ } = se(), { statusLabel: v, statusBadgeClass: x, formatLatency: t } = Ee();
    return (f, k) => (c(), y("div", or, [
      e("div", nr, [
        e("span", ar, a(p.row.primary_model), 1),
        w(Le, null, {
          trigger: D(() => [
            e("span", {
              class: q(["inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium", n(x)(p.row.primary_status)])
            }, a(n(v)(p.row.primary_status)), 3)
          ]),
          default: D(() => {
            var u;
            return [
              e("div", rr, [
                e("div", lr, [
                  z(a(p.row.primary_model) + " ", 1),
                  e("span", {
                    class: q(["ml-1 inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-medium", n(x)(p.row.primary_status)])
                  }, a(n(v)(p.row.primary_status)), 3)
                ]),
                (((u = p.row.extra_models) == null ? void 0 : u.length) ?? 0) === 0 ? (c(), y("div", sr, a(n(_)("monitorCommon.extraModelsEmpty")), 1)) : (c(), y("div", ir, [
                  e("div", dr, a(n(_)("monitorCommon.extraModelsHeader")), 1),
                  e("table", cr, [
                    e("thead", null, [
                      e("tr", ur, [
                        e("th", mr, a(n(_)("admin.channelMonitor.columns.primaryModel")), 1),
                        e("th", pr, a(n(_)("admin.channelMonitor.columns.actions")), 1),
                        e("th", vr, a(n(_)("admin.channelMonitor.columns.latency")), 1)
                      ])
                    ]),
                    e("tbody", null, [
                      (c(!0), y(L, null, X(p.row.extra_models_status || [], (h) => (c(), y("tr", {
                        key: h.model
                      }, [
                        e("td", yr, a(h.model), 1),
                        e("td", hr, [
                          e("span", {
                            class: q(["inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px]", n(x)(h.status)])
                          }, a(n(v)(h.status)), 3)
                        ]),
                        e("td", _r, a(n(t)(h.latency_ms)), 1)
                      ]))), 128))
                    ])
                  ])
                ]))
              ])
            ];
          }),
          _: 1
        })
      ]),
      w(et, {
        snapshot: p.row.latest_quota
      }, null, 8, ["snapshot"])
    ]));
  }
}), br = { class: "flex items-center gap-1" }, gr = ["disabled"], xr = { class: "text-xs" }, kr = ["title", "disabled"], Mr = { class: "text-xs" }, $r = { class: "text-xs" }, wr = { class: "text-xs" }, Cr = /* @__PURE__ */ le({
  __name: "MonitorActionsCell",
  props: {
    row: {},
    running: { type: Boolean },
    duplicating: { type: Boolean }
  },
  emits: ["run", "duplicate", "edit", "delete"],
  setup(p) {
    const _ = p, { t: v } = se(), x = P(() => _.row.api_key_decrypt_failed ? v("admin.channelMonitor.duplicateKeyUnavailable") : _.duplicating ? v("admin.channelMonitor.duplicating") : v("admin.channelMonitor.duplicate"));
    return (t, f) => (c(), y("div", br, [
      e("button", {
        onClick: f[0] || (f[0] = (k) => t.$emit("run", p.row)),
        disabled: p.running,
        class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-primary-600 dark:hover:bg-dark-700 dark:hover:text-primary-400"
      }, [
        w(ee, {
          name: "refresh",
          size: "sm",
          class: q(p.running ? "animate-spin" : "")
        }, null, 8, ["class"]),
        e("span", xr, a(n(v)("admin.channelMonitor.runNow")), 1)
      ], 8, gr),
      e("button", {
        "data-testid": "monitor-duplicate",
        title: x.value,
        disabled: p.duplicating || !!p.row.api_key_decrypt_failed,
        onClick: f[1] || (f[1] = (k) => t.$emit("duplicate", p.row)),
        class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-primary-600 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-dark-700 dark:hover:text-primary-400"
      }, [
        w(ee, {
          name: "copy",
          size: "sm"
        }),
        e("span", Mr, a(p.duplicating ? n(v)("admin.channelMonitor.duplicating") : n(v)("admin.channelMonitor.duplicate")), 1)
      ], 8, kr),
      e("button", {
        onClick: f[2] || (f[2] = (k) => t.$emit("edit", p.row)),
        class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-primary-600 dark:hover:bg-dark-700 dark:hover:text-primary-400"
      }, [
        w(ee, {
          name: "edit",
          size: "sm"
        }),
        e("span", $r, a(n(v)("common.edit")), 1)
      ]),
      e("button", {
        onClick: f[3] || (f[3] = (k) => t.$emit("delete", p.row)),
        class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400"
      }, [
        w(ee, {
          name: "trash",
          size: "sm"
        }),
        e("span", wr, a(n(v)("common.delete")), 1)
      ])
    ]));
  }
}), Er = { class: "w-full min-w-0 space-y-6 pb-8" }, Or = { class: "page-header mb-0 px-1 py-2" }, Pr = { class: "page-title flex items-center gap-2 text-xl font-black text-gray-900 dark:text-white" }, Sr = { class: "inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-700 dark:bg-dark-700 dark:text-gray-200" }, Rr = { class: "page-description mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Ar = { class: "flex items-center gap-1.5" }, Ir = { class: "font-medium text-gray-900 dark:text-white" }, Tr = { class: "text-sm text-gray-900 dark:text-gray-100" }, Dr = { class: "text-sm text-gray-900 dark:text-gray-100" }, Jr = /* @__PURE__ */ le({
  __name: "ChannelMonitorView",
  setup(p) {
    const { t: _ } = se(), v = Re(), {
      providerLabel: x,
      providerBadgeClass: t,
      formatLatency: f,
      formatAvailability: k
    } = Ee(), u = C([]), h = C(!1), M = C(null), U = C(""), B = C(""), K = C(""), S = fe({ page: 1, page_size: yt(), total: 0 }), o = C(!1), V = C(!1), d = C(null), O = C(!1), R = C(null), te = C(!1), de = C([]), j = fe(/* @__PURE__ */ new Set());
    let N = null, $ = null;
    const g = P(() => [
      { key: "name", label: _("admin.channelMonitor.columns.name"), sortable: !1 },
      { key: "provider", label: _("admin.channelMonitor.columns.provider"), sortable: !1 },
      { key: "primary_model", label: _("admin.channelMonitor.columns.primaryModel"), sortable: !1 },
      { key: "availability_7d", label: _("admin.channelMonitor.columns.availability7d"), sortable: !1 },
      { key: "latency", label: _("admin.channelMonitor.columns.latency"), sortable: !1 },
      { key: "enabled", label: _("admin.channelMonitor.columns.enabled"), sortable: !1 },
      { key: "actions", label: _("admin.channelMonitor.columns.actions"), sortable: !1 }
    ]), T = P(() => {
      var r;
      const E = ((r = R.value) == null ? void 0 : r.name) || "";
      return _("admin.channelMonitor.deleteConfirm", { name: E });
    });
    async function A() {
      N && N.abort();
      const E = new AbortController();
      N = E, h.value = !0;
      try {
        const r = {
          page: S.page,
          page_size: S.page_size
        };
        B.value && (r.provider = B.value), K.value === "true" && (r.enabled = !0), K.value === "false" && (r.enabled = !1), U.value.trim() && (r.search = U.value.trim());
        const m = await G.channelMonitor.list(r, { signal: E.signal });
        if (E.signal.aborted || N !== E) return;
        u.value = m.items || [], S.total = m.total;
      } catch (r) {
        const m = r;
        if ((m == null ? void 0 : m.name) === "AbortError" || (m == null ? void 0 : m.code) === "ERR_CANCELED") return;
        v.showError(W(r, _("admin.channelMonitor.loadError")));
      } finally {
        N === E && (h.value = !1, N = null);
      }
    }
    function F() {
      $ && clearTimeout($), $ = setTimeout(() => {
        S.page = 1, A();
      }, 300);
    }
    function ce(E) {
      S.page = E, A();
    }
    function xe(E) {
      S.page_size = E, S.page = 1, A();
    }
    function ye() {
      d.value = null, o.value = !0;
    }
    function he(E) {
      d.value = E, o.value = !0;
    }
    function ke() {
      o.value = !1, d.value = null;
    }
    async function ue(E) {
      const r = !E.enabled;
      try {
        await G.channelMonitor.update(E.id, { enabled: r }), E.enabled = r;
      } catch (m) {
        v.showError(W(m, _("common.error")));
      }
    }
    async function _e(E) {
      if (M.value == null) {
        M.value = E.id;
        try {
          const r = await G.channelMonitor.runNow(E.id);
          de.value = r.results || [], te.value = !0, v.showSuccess(_("admin.channelMonitor.runSuccess")), A();
        } catch (r) {
          v.showError(W(r, _("admin.channelMonitor.runFailed")));
        } finally {
          M.value = null;
        }
      }
    }
    async function me(E) {
      if (E.api_key_decrypt_failed) {
        v.showError(_("admin.channelMonitor.duplicateKeyUnavailable"));
        return;
      }
      if (!j.has(E.id)) {
        j.add(E.id);
        try {
          const r = await G.channelMonitor.duplicate(E.id);
          v.showSuccess(_("admin.channelMonitor.duplicateSuccess", { name: r.name })), await A();
        } catch (r) {
          v.showError(W(r, _("admin.channelMonitor.duplicateFailed")));
        } finally {
          j.delete(E.id);
        }
      }
    }
    function Me(E) {
      R.value = E, O.value = !0;
    }
    async function oe() {
      if (R.value)
        try {
          await G.channelMonitor.del(R.value.id), v.showSuccess(_("admin.channelMonitor.deleteSuccess")), O.value = !1, R.value = null, A();
        } catch (E) {
          v.showError(W(E, _("common.error")));
        }
    }
    return mt(() => {
      A();
    }), pt(() => {
      $ && clearTimeout($), N == null || N.abort();
    }), (E, r) => (c(), y(L, null, [
      e("div", Er, [
        e("header", Or, [
          e("h1", Pr, [
            e("span", Sr, [
              w(ee, {
                name: "chart",
                size: "sm"
              })
            ]),
            z(" " + a(n(_)("admin.channelMonitor.title")), 1)
          ]),
          e("p", Rr, a(n(_)("admin.channelMonitor.description")), 1)
        ]),
        w(vt, null, {
          filters: D(() => [
            w(Yt, {
              search: U.value,
              "onUpdate:search": r[0] || (r[0] = (m) => U.value = m),
              provider: B.value,
              "onUpdate:provider": r[1] || (r[1] = (m) => B.value = m),
              enabled: K.value,
              "onUpdate:enabled": r[2] || (r[2] = (m) => K.value = m),
              loading: h.value,
              onReload: A,
              onCreate: ye,
              onManageTemplates: r[3] || (r[3] = (m) => V.value = !0),
              onSearchInput: F
            }, null, 8, ["search", "provider", "enabled", "loading"])
          ]),
          table: D(() => [
            w(_t, {
              columns: g.value,
              data: u.value,
              loading: h.value
            }, {
              "cell-name": D(({ row: m, value: b }) => [
                e("div", Ar, [
                  e("span", Ir, a(b), 1),
                  m.api_key_decrypt_failed ? (c(), ge(Le, {
                    key: 0,
                    content: n(_)("admin.channelMonitor.apiKeyDecryptFailed")
                  }, {
                    default: D(() => [
                      w(ee, {
                        name: "exclamationTriangle",
                        size: "sm",
                        class: "text-red-500"
                      })
                    ]),
                    _: 1
                  }, 8, ["content"])) : I("", !0)
                ])
              ]),
              "cell-provider": D(({ row: m }) => [
                e("span", {
                  class: q(["inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium", n(t)(m.provider)])
                }, a(n(x)(m.provider)), 3)
              ]),
              "cell-primary_model": D(({ row: m }) => [
                w(fr, { row: m }, null, 8, ["row"])
              ]),
              "cell-availability_7d": D(({ row: m }) => [
                e("span", Tr, a(n(k)(m)), 1)
              ]),
              "cell-latency": D(({ row: m }) => [
                e("span", Dr, a(n(f)(m.primary_latency_ms)), 1)
              ]),
              "cell-enabled": D(({ row: m }) => [
                w(Ge, {
                  modelValue: m.enabled,
                  "onUpdate:modelValue": (b) => ue(m)
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ]),
              "cell-actions": D(({ row: m }) => [
                w(Cr, {
                  row: m,
                  running: M.value === m.id,
                  duplicating: j.has(m.id),
                  onRun: _e,
                  onDuplicate: me,
                  onEdit: he,
                  onDelete: Me
                }, null, 8, ["row", "running", "duplicating"])
              ]),
              empty: D(() => [
                w(ft, {
                  title: n(_)("admin.channelMonitor.noMonitorsYet"),
                  description: n(_)("admin.channelMonitor.createFirstMonitor"),
                  "action-text": n(_)("admin.channelMonitor.createButton"),
                  onAction: ye
                }, null, 8, ["title", "description", "action-text"])
              ]),
              _: 1
            }, 8, ["columns", "data", "loading"])
          ]),
          pagination: D(() => [
            S.total > 0 ? (c(), ge(ht, {
              key: 0,
              page: S.page,
              total: S.total,
              "page-size": S.page_size,
              "onUpdate:page": ce,
              "onUpdate:pageSize": xe
            }, null, 8, ["page", "total", "page-size"])) : I("", !0)
          ]),
          _: 1
        })
      ]),
      w(Gn, {
        show: o.value,
        monitor: d.value,
        onClose: ke,
        onSaved: A
      }, null, 8, ["show", "monitor"]),
      w(Ga, {
        show: V.value,
        onClose: r[4] || (r[4] = (m) => V.value = !1),
        onUpdated: A
      }, null, 8, ["show"]),
      w(tr, {
        show: te.value,
        results: de.value,
        onClose: r[5] || (r[5] = (m) => te.value = !1)
      }, null, 8, ["show", "results"]),
      w(Ke, {
        show: O.value,
        title: n(_)("common.delete"),
        message: T.value,
        "confirm-text": n(_)("common.delete"),
        "cancel-text": n(_)("common.cancel"),
        danger: !0,
        onConfirm: oe,
        onCancel: r[6] || (r[6] = (m) => O.value = !1)
      }, null, 8, ["show", "title", "message", "confirm-text", "cancel-text"])
    ], 64));
  }
});
export {
  Jr as default
};
