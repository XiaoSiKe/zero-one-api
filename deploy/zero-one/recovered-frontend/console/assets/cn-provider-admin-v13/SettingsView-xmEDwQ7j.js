import { d as wt, e as d, f as c, g as e, h as n, q as me, c as Ut, i as a, j as w, _ as ve, n as A, F as K, p as ee, B as rt, s as W, w as ss, I as Me, a as D, z as ma, l as q, m as g, v as k, ab as oo, O as lt, r as We, V as Hl, y as pt, u as Xs, b as wn, E as Bl, J as tt, R as wi, T as qs, K as vt, o as jl, P as Ht, Y as Ma, N as ql, H as Ci, x as Kl, A as Wl } from "./cnProviderAdminLeaf-B5ZOg-y8.js";
import { S as Ye, b as ae, C as Gl, k as Yl, n as Ss, m as As, p as Ts, e as Ql, _ as Xl, q as Jl, t as Es, v as Us, w as Bn, x as jn, y as Zl, z as er, A as tr } from "./ConfirmDialog.vue_vue_type_script_setup_true_lang-DrCv4tC5.js";
import { l as ar } from "./vue-draggable-plus-ur4MT7Su.js";
import { _ as nr } from "./BaseDialog.vue_vue_type_script_setup_true_lang-BWM-k6VN.js";
import { _ as sr } from "./HelpTooltip.vue_vue_type_script_setup_true_lang-DQ2y7IBK.js";
import { _ as Si } from "./GroupBadge.vue_vue_type_script_setup_true_lang-SwIETrlP.js";
import { G as Ai } from "./GroupOptionItem-BFqplKDw.js";
import { _ as j } from "./Toggle.vue_vue_type_script_setup_true_lang-BQTPDprL.js";
import { _ as Js, u as Zs, i as Ft, a as lo, s as ro, P as ir } from "./ProxySelector-CpElfbke.js";
import { a as st, e as $a } from "./apiError-CZ75-ey5.js";
import { u as or } from "./useClipboard-BWIS-_Ut.js";
import { u as lr } from "./adminSettings-BjTEQEwt.js";
const rr = { class: "flex flex-col items-center gap-0.5 cursor-pointer" }, dr = { class: "text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap" }, cr = ["aria-checked"], Ra = /* @__PURE__ */ wt({
  __name: "ToggleSwitch",
  props: {
    label: {},
    checked: { type: Boolean }
  },
  emits: ["toggle"],
  setup(u, { emit: t }) {
    const _ = t;
    return (h, E) => (d(), c("label", rr, [
      e("span", dr, n(u.label), 1),
      e("button", {
        type: "button",
        role: "switch",
        "aria-checked": u.checked,
        onClick: E[0] || (E[0] = (L) => _("toggle")),
        class: me([
          "relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200",
          u.checked ? "bg-primary-500" : "bg-gray-300 dark:bg-dark-600"
        ])
      }, [
        e("span", {
          class: me([
            "pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200",
            u.checked ? "translate-x-4" : "translate-x-0"
          ])
        }, null, 2)
      ], 10, cr)
    ]));
  }
}), xn = {
  easypay: ["alipay", "wxpay"],
  alipay: ["alipay"],
  wxpay: ["wxpay"],
  stripe: ["card", "alipay", "wxpay", "link"],
  airwallex: ["airwallex"]
}, fn = "qrcode", Ks = "popup", Ws = "redirect", Ti = [
  { value: "CNY", label: "CNY" },
  { value: "HKD", label: "HKD" },
  { value: "USD", label: "USD" },
  { value: "EUR", label: "EUR" },
  { value: "GBP", label: "GBP" },
  { value: "AUD", label: "AUD" },
  { value: "CAD", label: "CAD" },
  { value: "SGD", label: "SGD" },
  { value: "JPY", label: "JPY" },
  { value: "KRW", label: "KRW" },
  { value: "NZD", label: "NZD" }
], ur = "2026-03-25.dahlia", Jn = {
  easypay: "/api/v1/payment/webhook/easypay",
  alipay: "/api/v1/payment/webhook/alipay",
  wxpay: "/api/v1/payment/webhook/wxpay",
  stripe: "/api/v1/payment/webhook/stripe",
  airwallex: "/api/v1/payment/webhook/airwallex"
}, Ei = "/payment/result", Vs = {
  easypay: { notifyUrl: Jn.easypay, returnUrl: Ei },
  alipay: { notifyUrl: Jn.alipay, returnUrl: Ei },
  wxpay: { notifyUrl: Jn.wxpay }
  // stripe: 不需要回调 URL 配置，Webhook 单独配置。
  // airwallex: 不需要回调 URL 配置，Webhook 在空中云汇后台配置。
}, qn = {
  easypay: [
    { key: "pid", label: "PID", sensitive: !1 },
    { key: "pkey", label: "PKey", sensitive: !0 },
    { key: "apiBase", label: "", sensitive: !1 },
    { key: "cidAlipay", label: "", sensitive: !1, optional: !0 },
    { key: "cidWxpay", label: "", sensitive: !1, optional: !0 }
  ],
  alipay: [
    { key: "appId", label: "App ID", sensitive: !1 },
    { key: "privateKey", label: "", sensitive: !0 },
    { key: "publicKey", label: "", sensitive: !0 }
  ],
  wxpay: [
    { key: "appId", label: "App ID", sensitive: !1 },
    { key: "mchId", label: "", sensitive: !1 },
    { key: "privateKey", label: "", sensitive: !0 },
    { key: "apiV3Key", label: "", sensitive: !0 },
    { key: "certSerial", label: "", sensitive: !1 },
    { key: "publicKey", label: "", sensitive: !0 },
    { key: "publicKeyId", label: "", sensitive: !1 }
  ],
  stripe: [
    { key: "secretKey", label: "", sensitive: !0 },
    { key: "publishableKey", label: "", sensitive: !1 },
    { key: "webhookSecret", label: "", sensitive: !0 },
    { key: "currency", label: "", sensitive: !1, defaultValue: "CNY", hintKey: "admin.settings.payment.field_paymentCurrencyHint", options: Ti }
  ],
  airwallex: [
    { key: "clientId", label: "", sensitive: !1 },
    { key: "apiKey", label: "", sensitive: !0 },
    { key: "webhookSecret", label: "", sensitive: !0 },
    { key: "apiBase", label: "", sensitive: !1, defaultValue: "https://api.airwallex.com/api/v1", hintKey: "admin.settings.payment.field_airwallexApiBaseHint" },
    { key: "countryCode", label: "", sensitive: !1, defaultValue: "CN" },
    { key: "currency", label: "", sensitive: !1, defaultValue: "CNY", hintKey: "admin.settings.payment.field_paymentCurrencyHint", options: Ti },
    { key: "accountId", label: "", sensitive: !1, optional: !0, clearable: !0, hintKey: "admin.settings.payment.field_accountIdHint" }
  ]
};
function mr(u, t, _, h) {
  return _.find((E) => E.value === u) || { value: u, label: u };
}
function co(u, t, _) {
  return (xn[u] || []).map((E) => mr(E, u, t));
}
function _r(u) {
  if (!u || !u.trim()) return [];
  try {
    const t = JSON.parse(u);
    return Array.isArray(t) ? t.map((_) => ({
      type: String((_ == null ? void 0 : _.type) || "").trim(),
      upstreamType: String((_ == null ? void 0 : _.upstreamType) || "").trim(),
      displayName: String((_ == null ? void 0 : _.displayName) || "").trim()
    })).filter((_) => _.type && _.upstreamType) : [];
  } catch {
    return [];
  }
}
function pr(u) {
  const t = u.map((_) => ({
    type: _.type.trim(),
    upstreamType: _.upstreamType.trim(),
    displayName: _.displayName.trim()
  })).filter((_) => _.type && _.upstreamType);
  return t.length ? JSON.stringify(t) : "";
}
function Ui(u, t) {
  if (!u) return "";
  if (u.endsWith(t)) return u.slice(0, -t.length);
  try {
    return new URL(u).origin;
  } catch {
    return u;
  }
}
const gr = ["title"], yr = { class: "flex items-center gap-3" }, br = { class: "text-sm font-medium text-gray-900 dark:text-white" }, hr = { class: "text-xs text-gray-400 dark:text-gray-500" }, xr = {
  key: 0,
  class: "text-xs text-gray-400 dark:text-gray-500"
}, fr = {
  key: 1,
  class: "text-xs text-gray-300 dark:text-gray-600"
}, kr = {
  key: 2,
  class: "flex items-center gap-1"
}, vr = ["onClick"], wr = { class: "flex items-center gap-4" }, Cr = { class: "flex items-center gap-2 border-l border-gray-200 pl-3 dark:border-dark-600" }, Sr = { class: "text-xs" }, Ar = { class: "text-xs" }, Tr = /* @__PURE__ */ wt({
  __name: "ProviderCard",
  props: {
    provider: {},
    enabled: { type: Boolean },
    availableTypes: {}
  },
  emits: ["toggleField", "toggleType", "edit", "delete"],
  setup(u, { emit: t }) {
    const _ = {
      easypay: "admin.settings.payment.providerEasypay",
      alipay: "admin.settings.payment.providerAlipay",
      wxpay: "admin.settings.payment.providerWxpay",
      stripe: "admin.settings.payment.providerStripe",
      airwallex: "admin.settings.payment.providerAirwallex"
    }, h = u, E = t, { t: L } = Ut(), N = W(() => L(_[h.provider.provider_key] || h.provider.provider_key)), R = W(() => h.provider.payment_mode === fn ? L("admin.settings.payment.modeQRCode") : h.provider.payment_mode === Ks ? L("admin.settings.payment.modePopup") : h.provider.payment_mode === Ws ? L("admin.settings.payment.modeRedirect") : "");
    function T(C) {
      return Array.isArray(h.provider.supported_types) && h.provider.supported_types.includes(C);
    }
    return (C, M) => (d(), c("div", {
      class: me([
        "group relative rounded-lg border transition-all",
        u.enabled ? "border-gray-200 dark:border-dark-600" : "border-gray-200 bg-gray-50 opacity-50 dark:border-dark-700 dark:bg-dark-800/50"
      ]),
      title: u.enabled ? void 0 : a(L)("admin.settings.payment.typeDisabled") + " — " + a(L)("admin.settings.payment.enableTypesFirst")
    }, [
      e("div", {
        class: me([
          "flex items-center justify-between px-4 py-2.5",
          !u.enabled && "pointer-events-none"
        ])
      }, [
        e("div", yr, [
          e("div", {
            class: me([
              "rounded-md p-1.5",
              u.provider.enabled && u.enabled ? "bg-zo-signal-100 dark:bg-zo-signal-900/30" : "bg-gray-100 dark:bg-dark-700"
            ])
          }, [
            w(ve, {
              name: "server",
              size: "sm",
              class: me(u.provider.enabled && u.enabled ? "text-zo-signal-600 dark:text-zo-signal-400" : "text-gray-400")
            }, null, 8, ["class"])
          ], 2),
          e("span", br, n(u.provider.name), 1),
          e("span", hr, n(N.value), 1),
          u.provider.payment_mode ? (d(), c("span", xr, "· " + n(R.value), 1)) : A("", !0),
          u.enabled && u.availableTypes.length ? (d(), c("span", fr, "|")) : A("", !0),
          u.enabled ? (d(), c("div", kr, [
            (d(!0), c(K, null, ee(u.availableTypes, (B) => (d(), c("button", {
              key: B.value,
              type: "button",
              onClick: (Q) => E("toggleType", B.value),
              class: me([
                "rounded px-2 py-0.5 text-xs font-medium transition-all",
                T(B.value) ? "bg-primary-500 text-white" : "bg-gray-100 text-gray-400 dark:bg-dark-700 dark:text-gray-500"
              ])
            }, n(B.label), 11, vr))), 128))
          ])) : A("", !0)
        ]),
        e("div", wr, [
          w(Ra, {
            label: a(L)("common.enabled"),
            checked: u.provider.enabled,
            onToggle: M[0] || (M[0] = (B) => E("toggleField", "enabled"))
          }, null, 8, ["label", "checked"]),
          w(Ra, {
            label: a(L)("admin.settings.payment.refundEnabled"),
            checked: u.provider.refund_enabled,
            onToggle: M[1] || (M[1] = (B) => E("toggleField", "refund_enabled"))
          }, null, 8, ["label", "checked"]),
          u.provider.refund_enabled ? (d(), rt(Ra, {
            key: 0,
            label: a(L)("admin.settings.payment.allowUserRefund"),
            checked: u.provider.allow_user_refund,
            onToggle: M[2] || (M[2] = (B) => E("toggleField", "allow_user_refund"))
          }, null, 8, ["label", "checked"])) : A("", !0),
          e("div", Cr, [
            e("button", {
              type: "button",
              onClick: M[3] || (M[3] = (B) => E("edit")),
              class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-dark-700 dark:hover:text-white"
            }, [
              w(ve, {
                name: "edit",
                size: "sm"
              }),
              e("span", Sr, n(a(L)("common.edit")), 1)
            ]),
            e("button", {
              type: "button",
              onClick: M[4] || (M[4] = (B) => E("delete")),
              class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400"
            }, [
              w(ve, {
                name: "trash",
                size: "sm"
              }),
              e("span", Ar, n(a(L)("common.delete")), 1)
            ])
          ])
        ])
      ], 2)
    ], 10, gr));
  }
}), Er = { class: "card" }, Ur = { class: "border-b border-gray-100 px-4 py-3 dark:border-dark-700" }, Vr = { class: "flex items-center justify-between" }, Pr = { class: "text-base font-semibold text-gray-900 dark:text-white" }, $r = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, Rr = { class: "flex items-center gap-2" }, Lr = ["disabled", "title"], Mr = ["disabled"], Dr = { class: "p-4" }, Or = {
  key: 0,
  class: "flex items-center justify-center py-6"
}, Ir = { class: "min-w-0 flex-1" }, zr = {
  key: 2,
  class: "py-6 text-center"
}, Nr = { class: "text-sm text-gray-500 dark:text-gray-400" }, Fr = /* @__PURE__ */ wt({
  __name: "PaymentProviderList",
  props: {
    providers: {},
    loading: { type: Boolean },
    canCreate: { type: Boolean },
    enabledPaymentTypes: {},
    allPaymentTypes: {},
    redirectLabel: {}
  },
  emits: ["refresh", "create", "edit", "delete", "toggleField", "toggleType", "reorder"],
  setup(u, { emit: t }) {
    const _ = u, h = t, { t: E } = Ut(), L = D([]);
    ss(() => _.providers, (C) => {
      L.value = [...C];
    }, { immediate: !0 });
    function N() {
      const C = L.value.map((M, B) => ({
        id: M.id,
        sort_order: B
      }));
      h("reorder", C);
    }
    function R(C) {
      return _.enabledPaymentTypes.includes(C);
    }
    function T(C) {
      return co(C, _.allPaymentTypes, _.redirectLabel).map(
        (M) => M.label === M.value ? { ...M, label: E(`payment.methods.${M.value}`, M.value) } : M
      );
    }
    return (C, M) => (d(), c("div", Er, [
      e("div", Ur, [
        e("div", Vr, [
          e("div", null, [
            e("h2", Pr, n(a(E)("admin.settings.payment.providerManagement")), 1),
            e("p", $r, n(a(E)("admin.settings.payment.providerManagementDesc")), 1)
          ]),
          e("div", Rr, [
            e("button", {
              type: "button",
              onClick: M[0] || (M[0] = (B) => h("refresh")),
              disabled: u.loading,
              class: "btn btn-secondary btn-sm",
              title: a(E)("common.refresh")
            }, [
              w(ve, {
                name: "refresh",
                size: "sm",
                class: me(u.loading ? "animate-spin" : "")
              }, null, 8, ["class"])
            ], 8, Lr),
            e("button", {
              type: "button",
              onClick: M[1] || (M[1] = (B) => h("create")),
              disabled: !u.canCreate,
              class: me(u.canCreate ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm cursor-not-allowed opacity-50")
            }, n(a(E)("admin.settings.payment.createProvider")), 11, Mr)
          ])
        ])
      ]),
      e("div", Dr, [
        u.loading && !u.providers.length ? (d(), c("div", Or, [...M[4] || (M[4] = [
          e("div", { class: "h-5 w-5 animate-spin rounded-full border-2 border-primary-500 border-t-transparent" }, null, -1)
        ])])) : A("", !0),
        u.providers.length ? (d(), rt(a(ar), {
          key: 1,
          modelValue: L.value,
          "onUpdate:modelValue": M[2] || (M[2] = (B) => L.value = B),
          animation: 200,
          handle: ".drag-handle",
          class: "space-y-3",
          onEnd: N
        }, {
          default: Me(() => [
            (d(!0), c(K, null, ee(L.value, (B) => (d(), c("div", {
              key: B.id,
              class: "flex items-start gap-2"
            }, [
              M[5] || (M[5] = e("div", { class: "drag-handle mt-3 flex cursor-grab items-center text-gray-300 hover:text-gray-500 active:cursor-grabbing dark:text-dark-600 dark:hover:text-dark-400" }, [
                e("svg", {
                  class: "h-5 w-5",
                  viewBox: "0 0 20 20",
                  fill: "currentColor"
                }, [
                  e("path", { d: "M7 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM13 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM13 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM13 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" })
                ])
              ], -1)),
              e("div", Ir, [
                w(Tr, {
                  provider: B,
                  enabled: R(B.provider_key),
                  "available-types": T(B.provider_key),
                  onToggleField: (Q) => h("toggleField", B, Q),
                  onToggleType: (Q) => h("toggleType", B, Q),
                  onEdit: (Q) => h("edit", B),
                  onDelete: (Q) => h("delete", B)
                }, null, 8, ["provider", "enabled", "available-types", "onToggleField", "onToggleType", "onEdit", "onDelete"])
              ])
            ]))), 128))
          ]),
          _: 1
        }, 8, ["modelValue"])) : u.loading ? A("", !0) : (d(), c("div", zr, [
          e("p", Nr, n(u.canCreate ? a(E)("admin.settings.payment.noProviders") : a(E)("admin.settings.payment.enableTypesFirst")), 1),
          u.canCreate ? (d(), c("button", {
            key: 0,
            type: "button",
            onClick: M[3] || (M[3] = (B) => h("create")),
            class: "btn btn-primary btn-sm mt-2"
          }, n(a(E)("admin.settings.payment.createProvider")), 1)) : A("", !0)
        ]))
      ])
    ]));
  }
}), Hr = { class: "grid grid-cols-2 gap-4" }, Br = { class: "input-label" }, jr = { class: "input-label" }, qr = { class: "flex flex-wrap items-center gap-x-5 gap-y-2" }, Kr = {
  key: 1,
  class: "flex items-center gap-2"
}, Wr = { class: "text-xs font-medium text-gray-500 dark:text-gray-400" }, Gr = { class: "flex gap-1.5" }, Yr = ["onClick"], Qr = {
  key: 2,
  class: "flex items-center gap-2"
}, Xr = { class: "text-xs font-medium text-gray-500 dark:text-gray-400" }, Jr = { class: "flex flex-wrap gap-1.5" }, Zr = ["onClick"], ed = {
  key: 0,
  class: "space-y-3 rounded-lg border border-gray-100 p-3 dark:border-dark-700"
}, td = { class: "flex items-center justify-between gap-3" }, ad = { class: "text-sm font-medium text-gray-900 dark:text-white" }, nd = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, sd = {
  key: 0,
  class: "space-y-2"
}, id = { class: "text-xs text-gray-500 dark:text-gray-400" }, od = ["onUpdate:modelValue"], ld = { class: "text-xs text-gray-500 dark:text-gray-400" }, rd = ["onUpdate:modelValue"], dd = { class: "text-xs text-gray-500 dark:text-gray-400" }, cd = ["onUpdate:modelValue", "placeholder"], ud = ["onClick"], md = { class: "border-t border-gray-200 pt-4 dark:border-dark-700" }, _d = { class: "mb-3 flex items-center gap-2" }, pd = { class: "text-sm font-semibold text-gray-900 dark:text-white" }, gd = ["aria-label", "title"], yd = { class: "space-y-3" }, bd = { class: "font-medium text-white" }, hd = { class: "font-medium text-white" }, xd = { class: "text-gray-300" }, fd = { class: "text-gray-300" }, kd = { class: "text-gray-300" }, vd = {
  key: 0,
  class: "border-t border-white/10 pt-2 text-[11px] text-gray-300"
}, wd = {
  key: 0,
  class: "mb-3 text-xs text-gray-500 dark:text-gray-400"
}, Cd = { class: "space-y-3" }, Sd = { class: "input-label" }, Ad = {
  key: 0,
  class: "text-xs text-gray-400"
}, Td = {
  key: 1,
  class: "text-red-500"
}, Ed = ["onUpdate:modelValue", "placeholder"], Ud = {
  key: 1,
  class: "relative"
}, Vd = ["type", "onUpdate:modelValue", "placeholder"], Pd = ["onClick"], $d = {
  key: 0,
  class: "h-4 w-4",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
}, Rd = {
  key: 1,
  class: "h-4 w-4",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
}, Ld = ["onUpdate:modelValue", "placeholder"], Md = {
  key: 4,
  class: "mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400"
}, Dd = {
  key: 1,
  class: "mt-4 space-y-3"
}, Od = { key: 0 }, Id = { class: "input-label" }, zd = { class: "flex" }, Nd = ["placeholder"], Fd = { class: "inline-flex items-center whitespace-nowrap rounded-r-lg border border-gray-300 bg-gray-50 px-3 text-xs text-gray-500 dark:border-dark-600 dark:bg-dark-700 dark:text-gray-400" }, Hd = { key: 1 }, Bd = { class: "input-label" }, jd = { class: "flex" }, qd = ["placeholder"], Kd = { class: "inline-flex items-center whitespace-nowrap rounded-r-lg border border-gray-300 bg-gray-50 px-3 text-xs text-gray-500 dark:border-dark-600 dark:bg-dark-700 dark:text-gray-400" }, Wd = {
  key: 2,
  class: "mt-3 rounded-lg border border-blue-200 bg-blue-50 p-3 dark:border-blue-800/50 dark:bg-blue-900/20"
}, Gd = { class: "text-xs text-blue-700 dark:text-blue-300" }, Yd = { class: "mt-1 block break-all rounded bg-blue-100 px-2 py-1 text-xs text-blue-800 dark:bg-blue-900/40 dark:text-blue-200" }, Qd = {
  key: 0,
  class: "mt-2 text-xs leading-relaxed text-blue-700 dark:text-blue-300"
}, Xd = {
  key: 1,
  class: "border-t border-gray-200 pt-4 dark:border-dark-700"
}, Jd = { class: "text-sm font-semibold text-gray-900 dark:text-white" }, Zd = { class: "mt-3 space-y-3" }, ec = { class: "mb-2 text-xs font-medium text-gray-700 dark:text-gray-300" }, tc = { class: "grid grid-cols-3 gap-3" }, ac = { class: "text-xs text-gray-500 dark:text-gray-400" }, nc = ["value", "onInput", "placeholder"], sc = { class: "text-xs text-gray-500 dark:text-gray-400" }, ic = ["value", "onInput", "placeholder"], oc = { class: "text-xs text-gray-500 dark:text-gray-400" }, lc = ["value", "onInput", "placeholder"], rc = { class: "text-xs text-gray-400 dark:text-gray-500" }, dc = { class: "flex justify-end gap-3" }, cc = ["disabled"], uc = /* @__PURE__ */ wt({
  __name: "PaymentProviderDialog",
  props: {
    show: { type: Boolean },
    saving: { type: Boolean },
    editing: {},
    allKeyOptions: {},
    enabledKeyOptions: {},
    allPaymentTypes: {},
    redirectLabel: {}
  },
  emits: ["close", "save"],
  setup(u, { expose: t, emit: _ }) {
    function h(U) {
      return U === "easypay" ? fn : "";
    }
    function E(U) {
      return U === "easypay" || U === "alipay";
    }
    function L(U, V) {
      return U === "easypay" ? V === fn || V === Ks : U === "alipay" ? V === "" || V === Ws : V === "";
    }
    const N = u, R = _, { t: T } = Ut(), C = We({
      name: "",
      provider_key: "easypay",
      supported_types: [],
      enabled: !0,
      payment_mode: fn,
      refund_enabled: !1,
      allow_user_refund: !1
    }), M = We({}), B = We({}), Q = D(""), oe = D(""), be = D(!1), ce = We({}), pe = We([]), ge = typeof window < "u" ? window.location.origin : "", he = {
      stripe: "admin.settings.payment.stripeWebhookHint",
      airwallex: "admin.settings.payment.airwallexWebhookHint"
    }, te = W(() => {
      const U = Jn[C.provider_key];
      return he[C.provider_key] && U ? ge + U : "";
    }), X = W(
      () => he[C.provider_key] || "admin.settings.payment.stripeWebhookHint"
    ), J = W(() => Vs[C.provider_key] || null), Z = W(() => E(C.provider_key)), re = W(() => C.provider_key === "alipay" ? [
      { value: "", label: T("admin.settings.payment.modeQRCode") },
      { value: Ws, label: T("admin.settings.payment.modeRedirect") }
    ] : [
      { value: fn, label: T("admin.settings.payment.modeQRCode") },
      { value: Ks, label: T("admin.settings.payment.modePopup") }
    ]), se = W(() => {
      const U = co(C.provider_key, N.allPaymentTypes, N.redirectLabel);
      if (C.provider_key === "easypay")
        for (const V of De())
          U.some((p) => p.value === V.type) || U.push({
            value: V.type,
            label: V.displayName || V.type
          });
      return U.map(
        (V) => V.label === V.value ? { ...V, label: T(`payment.methods.${V.value}`, V.value) } : V
      );
    }), xe = W(() => (qn[C.provider_key] || []).map((V) => ({
      ...V,
      label: V.label || T(`admin.settings.payment.field_${V.key}`)
    }))), ye = W(() => C.provider_key === "alipay" ? {
      summary: T("admin.settings.payment.alipayGuideSummary"),
      items: [
        {
          title: T("admin.settings.payment.alipayGuideFaceToFaceTitle"),
          open: T("admin.settings.payment.alipayGuideFaceToFaceOpen"),
          call: T("admin.settings.payment.alipayGuideFaceToFaceCall"),
          fallback: T("admin.settings.payment.alipayGuideFaceToFaceFallback")
        },
        {
          title: T("admin.settings.payment.alipayGuidePagePayTitle"),
          open: T("admin.settings.payment.alipayGuidePagePayOpen"),
          call: T("admin.settings.payment.alipayGuidePagePayCall"),
          fallback: T("admin.settings.payment.alipayGuidePagePayFallback")
        },
        {
          title: T("admin.settings.payment.alipayGuideWapTitle"),
          open: T("admin.settings.payment.alipayGuideWapOpen"),
          call: T("admin.settings.payment.alipayGuideWapCall"),
          fallback: T("admin.settings.payment.alipayGuideWapFallback")
        }
      ]
    } : C.provider_key === "wxpay" ? {
      summary: T("admin.settings.payment.wxpayGuideSummary"),
      note: T("admin.settings.payment.wxpayGuideNote"),
      items: [
        {
          title: T("admin.settings.payment.wxpayGuideNativeTitle"),
          open: T("admin.settings.payment.wxpayGuideNativeOpen"),
          call: T("admin.settings.payment.wxpayGuideNativeCall"),
          fallback: T("admin.settings.payment.wxpayGuideNativeFallback")
        },
        {
          title: T("admin.settings.payment.wxpayGuideJsapiTitle"),
          open: T("admin.settings.payment.wxpayGuideJsapiOpen"),
          call: T("admin.settings.payment.wxpayGuideJsapiCall"),
          fallback: T("admin.settings.payment.wxpayGuideJsapiFallback")
        },
        {
          title: T("admin.settings.payment.wxpayGuideH5Title"),
          open: T("admin.settings.payment.wxpayGuideH5Open"),
          call: T("admin.settings.payment.wxpayGuideH5Call"),
          fallback: T("admin.settings.payment.wxpayGuideH5Fallback")
        }
      ]
    } : C.provider_key === "airwallex" ? {
      summary: T("admin.settings.payment.airwallexGuideSummary"),
      note: T("admin.settings.payment.airwallexGuideNote"),
      items: []
    } : null), we = W(() => C.provider_key === "stripe" ? [{ value: "stripe", label: "Stripe" }] : C.supported_types.filter((V) => V !== "easypay").map((V) => N.allPaymentTypes.find((x) => x.value === V) || { value: V, label: V }));
    function Fe(U) {
      return C.supported_types.includes(U);
    }
    function fe(U) {
      C.supported_types.includes(U) ? C.supported_types = C.supported_types.filter((V) => V !== U) : C.supported_types = [...C.supported_types, U];
    }
    function De() {
      return pe.map((U) => ({
        type: Oe(U.type),
        upstreamType: Oe(U.upstreamType),
        displayName: U.displayName.trim()
      })).filter((U) => U.type || U.upstreamType || U.displayName);
    }
    function Oe(U) {
      return U.trim().toLowerCase();
    }
    function at() {
      pe.push({ type: "", upstreamType: "", displayName: "" });
    }
    function Ie(U) {
      pe.splice(U, 1);
    }
    function Qe() {
      C.supported_types = [...xn[C.provider_key] || []], C.payment_mode = h(C.provider_key), Pe(), nt();
    }
    function Pe() {
      Object.keys(M).forEach((U) => delete M[U]), Object.keys(B).forEach((U) => delete B[U]), Object.keys(ce).forEach((U) => delete ce[U]), Q.value = "", oe.value = "", be.value = !1, pe.splice(0, pe.length);
    }
    function nt() {
      for (const U of qn[C.provider_key] || [])
        U.defaultValue && !M[U.key] && (M[U.key] = U.defaultValue);
    }
    function $(U, V) {
      var x;
      const p = (x = B[U]) == null ? void 0 : x[V];
      return p && p > 0 ? String(p) : "";
    }
    function Y(U) {
      const V = B[U];
      return V ? V.singleMin > 0 || V.singleMax > 0 || V.dailyLimit > 0 : !1;
    }
    function F(U) {
      return Y(U) ? T("admin.settings.payment.limitsNoLimit") : T("admin.settings.payment.limitsUseGlobal");
    }
    function ue(U, V, p) {
      B[U] || (B[U] = {});
      const x = Number(p);
      if (p === "" || isNaN(x)) {
        delete B[U][V];
        return;
      }
      x <= 0 || (B[U][V] = x);
    }
    function ie() {
      const U = {};
      for (const [V, p] of Object.entries(B)) {
        const x = {};
        for (const [v, Te] of Object.entries(p))
          Te > 0 && (x[v] = Te);
        Object.keys(x).length > 0 && (U[V] = x);
      }
      return Object.keys(U).length > 0 ? JSON.stringify(U) : "";
    }
    function Se() {
      if (!C.name.trim()) {
        z(T("admin.settings.payment.validationNameRequired"));
        return;
      }
      if (C.provider_key === "easypay") {
        const x = O();
        if (x) {
          z(x);
          return;
        }
        it();
      }
      for (const x of qn[C.provider_key] || []) {
        if (x.optional || N.editing && x.sensitive) continue;
        if (!(M[x.key] || "").trim()) {
          const Te = x.label || T(`admin.settings.payment.field_${x.key}`);
          z(T("admin.settings.payment.validationFieldRequired", { field: Te }));
          return;
        }
      }
      const U = new Set(
        (qn[C.provider_key] || []).filter((x) => x.clearable).map((x) => x.key)
      ), V = {};
      for (const [x, v] of Object.entries(M)) {
        if (!v || !v.trim()) {
          U.has(x) && (V[x] = "");
          continue;
        }
        V[x] = v;
      }
      C.provider_key === "easypay" && (V.customMethods = pr(De()));
      const p = Vs[C.provider_key];
      if (p) {
        const x = Q.value.trim() || ge, v = oe.value.trim() || ge;
        Q.value = x, oe.value = v, p.notifyUrl && (V.notifyUrl = x + p.notifyUrl), p.returnUrl && (V.returnUrl = v + p.returnUrl);
      }
      R("save", {
        provider_key: C.provider_key,
        name: C.name,
        supported_types: C.supported_types,
        enabled: C.enabled,
        payment_mode: Z.value ? C.payment_mode : "",
        refund_enabled: C.refund_enabled,
        allow_user_refund: C.refund_enabled ? C.allow_user_refund : !1,
        config: V,
        limits: ie()
      });
    }
    function it() {
      if (C.provider_key !== "easypay") return [];
      const U = new Set(xn.easypay || []), V = [], p = /* @__PURE__ */ new Set();
      for (const x of De())
        !x.type || !x.upstreamType || p.has(x.type) || (p.add(x.type), V.push(x.type));
      C.supported_types = C.supported_types.map((x) => Oe(x)).filter((x) => U.has(x) || V.includes(x));
      for (const x of V)
        C.supported_types.includes(x) || C.supported_types.push(x);
      return V;
    }
    function O() {
      const U = /* @__PURE__ */ new Set();
      for (const V of De())
        if (V.type || V.upstreamType || V.displayName) {
          if (!V.type || !V.upstreamType)
            return T("admin.settings.payment.validationEasyPayCustomMethodRequired");
          if (!/^[a-z0-9_-]+$/.test(V.type))
            return T("admin.settings.payment.validationEasyPayCustomMethodTypeInvalid");
          if (!/^[a-z0-9_.-]+$/.test(V.upstreamType))
            return T("admin.settings.payment.validationEasyPayCustomMethodUpstreamTypeInvalid");
          if ((xn.easypay || []).includes(V.type))
            return T("admin.settings.payment.validationEasyPayCustomMethodReserved");
          if (V.type.startsWith("alipay") || V.type.startsWith("wxpay"))
            return T("admin.settings.payment.validationEasyPayCustomMethodPrefixReserved");
          if (U.has(V.type))
            return T("admin.settings.payment.validationEasyPayCustomMethodDuplicate");
          U.add(V.type);
        }
      return null;
    }
    function z(U) {
      import("./index-BVqPReYo.js").then((V) => V.useAppStore().showError(U));
    }
    function _e(U) {
      C.name = "", C.provider_key = U, C.supported_types = [...xn[U] || []], C.enabled = !0, C.payment_mode = h(U), C.refund_enabled = !1, C.allow_user_refund = !1, Pe(), nt();
    }
    function Be(U) {
      if (C.name = U.name, C.provider_key = U.provider_key, C.supported_types = Array.isArray(U.supported_types) ? [...U.supported_types] : [], C.enabled = U.enabled, C.payment_mode = L(U.provider_key, U.payment_mode || "") ? U.payment_mode || "" : h(U.provider_key), C.refund_enabled = U.refund_enabled, C.allow_user_refund = U.allow_user_refund, Pe(), U.config) {
        for (const [p, x] of Object.entries(U.config))
          if (!(p === "notifyUrl" || p === "returnUrl")) {
            if (p === "customMethods" && U.provider_key === "easypay") {
              pe.push(..._r(x));
              continue;
            }
            M[p] = x;
          }
        const V = Vs[U.provider_key];
        V != null && V.notifyUrl && U.config.notifyUrl && (Q.value = Ui(U.config.notifyUrl, V.notifyUrl)), V != null && V.returnUrl && U.config.returnUrl && (oe.value = Ui(U.config.returnUrl, V.returnUrl));
      }
      if (nt(), U.limits)
        try {
          const V = JSON.parse(U.limits);
          for (const [p, x] of Object.entries(V))
            B[p] = { ...x };
          be.value = Object.keys(B).length > 0;
        } catch {
        }
    }
    return t({ reset: _e, loadProvider: Be }), (U, V) => (d(), rt(nr, {
      show: u.show,
      title: u.editing ? a(T)("admin.settings.payment.editProvider") : a(T)("admin.settings.payment.createProvider"),
      width: "wide",
      onClose: V[9] || (V[9] = (p) => R("close"))
    }, {
      footer: Me(() => [
        e("div", dc, [
          e("button", {
            type: "button",
            onClick: V[8] || (V[8] = (p) => R("close")),
            class: "btn btn-secondary"
          }, n(a(T)("common.cancel")), 1),
          e("button", {
            type: "submit",
            form: "provider-form",
            disabled: u.saving,
            class: "btn btn-primary"
          }, n(u.saving ? a(T)("common.saving") : a(T)("common.save")), 9, cc)
        ])
      ]),
      default: Me(() => [
        e("form", {
          id: "provider-form",
          onSubmit: ma(Se, ["prevent"]),
          class: "space-y-4"
        }, [
          e("div", Hr, [
            e("div", null, [
              e("label", Br, [
                q(n(a(T)("admin.settings.payment.providerName")) + " ", 1),
                V[10] || (V[10] = e("span", { class: "text-red-500" }, "*", -1))
              ]),
              g(e("input", {
                "onUpdate:modelValue": V[0] || (V[0] = (p) => C.name = p),
                type: "text",
                class: "input",
                required: ""
              }, null, 512), [
                [k, C.name]
              ])
            ]),
            e("div", null, [
              e("label", jr, [
                q(n(a(T)("admin.settings.payment.providerKey")) + " ", 1),
                V[11] || (V[11] = e("span", { class: "text-red-500" }, "*", -1))
              ]),
              w(Ye, {
                modelValue: C.provider_key,
                "onUpdate:modelValue": V[1] || (V[1] = (p) => C.provider_key = p),
                options: u.editing ? u.allKeyOptions : u.enabledKeyOptions,
                disabled: !!u.editing,
                onChange: Qe
              }, null, 8, ["modelValue", "options", "disabled"])
            ])
          ]),
          e("div", qr, [
            w(Ra, {
              label: a(T)("common.enabled"),
              checked: C.enabled,
              onToggle: V[2] || (V[2] = (p) => C.enabled = !C.enabled)
            }, null, 8, ["label", "checked"]),
            w(Ra, {
              label: a(T)("admin.settings.payment.refundEnabled"),
              checked: C.refund_enabled,
              onToggle: V[3] || (V[3] = (p) => {
                C.refund_enabled = !C.refund_enabled, C.refund_enabled || (C.allow_user_refund = !1);
              })
            }, null, 8, ["label", "checked"]),
            C.refund_enabled ? (d(), rt(Ra, {
              key: 0,
              label: a(T)("admin.settings.payment.allowUserRefund"),
              checked: C.allow_user_refund,
              onToggle: V[4] || (V[4] = (p) => C.allow_user_refund = !C.allow_user_refund)
            }, null, 8, ["label", "checked"])) : A("", !0),
            Z.value ? (d(), c("div", Kr, [
              e("span", Wr, n(a(T)("admin.settings.payment.paymentMode")), 1),
              e("div", Gr, [
                (d(!0), c(K, null, ee(re.value, (p) => (d(), c("button", {
                  key: p.value,
                  type: "button",
                  onClick: (x) => C.payment_mode = p.value,
                  class: me([
                    "rounded-lg border px-2.5 py-1 text-xs font-medium transition-all",
                    C.payment_mode === p.value ? "border-primary-500 bg-primary-500 text-white shadow-sm" : "border-gray-300 bg-white text-gray-600 hover:border-gray-400 hover:bg-gray-50 dark:border-dark-600 dark:bg-dark-800 dark:text-gray-300 dark:hover:border-dark-500"
                  ])
                }, n(p.label), 11, Yr))), 128))
              ])
            ])) : A("", !0),
            se.value.length > 1 ? (d(), c("div", Qr, [
              e("span", Xr, n(a(T)("admin.settings.payment.supportedTypes")), 1),
              e("div", Jr, [
                (d(!0), c(K, null, ee(se.value, (p) => (d(), c("button", {
                  key: p.value,
                  type: "button",
                  onClick: (x) => fe(p.value),
                  class: me([
                    "rounded-lg border px-2.5 py-1 text-xs font-medium transition-all",
                    Fe(p.value) ? "border-primary-500 bg-primary-500 text-white shadow-sm" : "border-gray-300 bg-white text-gray-600 hover:border-gray-400 hover:bg-gray-50 dark:border-dark-600 dark:bg-dark-800 dark:text-gray-300 dark:hover:border-dark-500"
                  ])
                }, n(p.label), 11, Zr))), 128))
              ])
            ])) : A("", !0)
          ]),
          C.provider_key === "easypay" ? (d(), c("div", ed, [
            e("div", td, [
              e("div", null, [
                e("h5", ad, n(a(T)("admin.settings.payment.easypayCustomMethods")), 1),
                e("p", nd, n(a(T)("admin.settings.payment.easypayCustomMethodsHint")), 1)
              ]),
              e("button", {
                type: "button",
                class: "btn btn-secondary btn-sm",
                onClick: at
              }, n(a(T)("admin.settings.payment.addCustomMethod")), 1)
            ]),
            pe.length ? (d(), c("div", sd, [
              (d(!0), c(K, null, ee(pe, (p, x) => (d(), c("div", {
                key: x,
                class: "grid grid-cols-[1fr_1fr_1fr_auto] items-end gap-2"
              }, [
                e("div", null, [
                  e("label", id, n(a(T)("admin.settings.payment.customMethodType")), 1),
                  g(e("input", {
                    "onUpdate:modelValue": (v) => p.type = v,
                    type: "text",
                    class: "input mt-0.5",
                    placeholder: "credit_card"
                  }, null, 8, od), [
                    [k, p.type]
                  ])
                ]),
                e("div", null, [
                  e("label", ld, n(a(T)("admin.settings.payment.customMethodUpstreamType")), 1),
                  g(e("input", {
                    "onUpdate:modelValue": (v) => p.upstreamType = v,
                    type: "text",
                    class: "input mt-0.5",
                    placeholder: "credit_card"
                  }, null, 8, rd), [
                    [k, p.upstreamType]
                  ])
                ]),
                e("div", null, [
                  e("label", dd, n(a(T)("admin.settings.payment.customMethodDisplayName")), 1),
                  g(e("input", {
                    "onUpdate:modelValue": (v) => p.displayName = v,
                    type: "text",
                    class: "input mt-0.5",
                    placeholder: a(T)("admin.settings.payment.customMethodDisplayNamePlaceholder")
                  }, null, 8, cd), [
                    [k, p.displayName]
                  ])
                ]),
                e("button", {
                  type: "button",
                  class: "rounded-lg border border-red-200 px-2.5 py-2 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 dark:border-red-800/60 dark:text-red-300 dark:hover:bg-red-900/20",
                  onClick: (v) => Ie(x)
                }, n(a(T)("common.delete")), 9, ud)
              ]))), 128))
            ])) : A("", !0)
          ])) : A("", !0),
          e("div", md, [
            e("div", _d, [
              e("h4", pd, n(a(T)("admin.settings.payment.providerConfig")), 1),
              ye.value ? (d(), rt(sr, {
                key: 0,
                trigger: "click",
                "width-class": "w-80"
              }, {
                trigger: Me(() => [
                  e("button", {
                    type: "button",
                    class: "inline-flex h-5 w-5 items-center justify-center rounded-full border border-gray-300 text-[11px] font-semibold text-gray-400 transition-colors hover:border-primary-500 hover:text-primary-600 dark:border-dark-500 dark:text-gray-500 dark:hover:border-primary-400 dark:hover:text-primary-400",
                    "aria-label": a(T)("admin.settings.payment.paymentGuideTrigger"),
                    title: a(T)("admin.settings.payment.paymentGuideTrigger")
                  }, " ? ", 8, gd)
                ]),
                default: Me(() => [
                  e("div", yd, [
                    e("p", bd, n(ye.value.summary), 1),
                    (d(!0), c(K, null, ee(ye.value.items, (p) => (d(), c("div", {
                      key: p.title,
                      class: "space-y-1.5 border-t border-white/10 pt-2 first:border-t-0 first:pt-0"
                    }, [
                      e("p", hd, n(p.title), 1),
                      e("p", null, [
                        e("span", xd, n(a(T)("admin.settings.payment.guideOpenLabel")), 1),
                        q(n(p.open), 1)
                      ]),
                      e("p", null, [
                        e("span", fd, n(a(T)("admin.settings.payment.guideCallLabel")), 1),
                        q(n(p.call), 1)
                      ]),
                      e("p", null, [
                        e("span", kd, n(a(T)("admin.settings.payment.guideFallbackLabel")), 1),
                        q(n(p.fallback), 1)
                      ])
                    ]))), 128)),
                    ye.value.note ? (d(), c("p", vd, n(ye.value.note), 1)) : A("", !0)
                  ])
                ]),
                _: 1
              })) : A("", !0)
            ]),
            ye.value ? (d(), c("p", wd, n(ye.value.summary), 1)) : A("", !0),
            e("div", Cd, [
              (d(!0), c(K, null, ee(xe.value, (p) => {
                var x;
                return d(), c("div", {
                  key: p.key
                }, [
                  e("label", Sd, [
                    q(n(p.label) + " ", 1),
                    p.optional ? (d(), c("span", Ad, "(" + n(a(T)("common.optional")) + ")", 1)) : (d(), c("span", Td, " *"))
                  ]),
                  p.sensitive && p.key.toLowerCase().includes("key") && p.key !== "pkey" ? g((d(), c("textarea", {
                    key: 0,
                    "onUpdate:modelValue": (v) => M[p.key] = v,
                    rows: "3",
                    class: "input font-mono text-xs",
                    autocomplete: "new-password",
                    "data-1p-ignore": "",
                    "data-lpignore": "true",
                    "data-bwignore": "true",
                    spellcheck: "false",
                    placeholder: u.editing ? a(T)("admin.accounts.leaveEmptyToKeep") : ""
                  }, null, 8, Ed)), [
                    [k, M[p.key]]
                  ]) : p.sensitive ? (d(), c("div", Ud, [
                    g(e("input", {
                      type: ce[p.key] ? "text" : "password",
                      "onUpdate:modelValue": (v) => M[p.key] = v,
                      class: "input pr-10",
                      autocomplete: "new-password",
                      "data-1p-ignore": "",
                      "data-lpignore": "true",
                      "data-bwignore": "true",
                      spellcheck: "false",
                      placeholder: u.editing ? a(T)("admin.accounts.leaveEmptyToKeep") : p.defaultValue || ""
                    }, null, 8, Vd), [
                      [oo, M[p.key]]
                    ]),
                    e("button", {
                      type: "button",
                      onClick: (v) => ce[p.key] = !ce[p.key],
                      class: "absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    }, [
                      ce[p.key] ? (d(), c("svg", $d, [...V[12] || (V[12] = [
                        e("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                        }, null, -1)
                      ])])) : (d(), c("svg", Rd, [...V[13] || (V[13] = [
                        e("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        }, null, -1),
                        e("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        }, null, -1)
                      ])]))
                    ], 8, Pd)
                  ])) : (x = p.options) != null && x.length ? (d(), rt(Ye, {
                    key: 2,
                    modelValue: M[p.key],
                    "onUpdate:modelValue": (v) => M[p.key] = v,
                    options: p.options,
                    searchable: p.options.length > 5
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "options", "searchable"])) : g((d(), c("input", {
                    key: 3,
                    type: "text",
                    "onUpdate:modelValue": (v) => M[p.key] = v,
                    class: "input",
                    placeholder: p.defaultValue || ""
                  }, null, 8, Ld)), [
                    [k, M[p.key]]
                  ]),
                  p.hintKey ? (d(), c("p", Md, n(a(T)(p.hintKey)), 1)) : A("", !0)
                ]);
              }), 128))
            ]),
            J.value ? (d(), c("div", Dd, [
              J.value.notifyUrl ? (d(), c("div", Od, [
                e("label", Id, [
                  q(n(a(T)("admin.settings.payment.field_notifyUrl")) + " ", 1),
                  V[14] || (V[14] = e("span", { class: "text-red-500" }, "*", -1))
                ]),
                e("div", zd, [
                  g(e("input", {
                    "onUpdate:modelValue": V[5] || (V[5] = (p) => Q.value = p),
                    type: "text",
                    class: "input min-w-0 flex-1 !rounded-r-none !border-r-0",
                    placeholder: a(ge)
                  }, null, 8, Nd), [
                    [k, Q.value]
                  ]),
                  e("span", Fd, n(J.value.notifyUrl), 1)
                ])
              ])) : A("", !0),
              J.value.returnUrl ? (d(), c("div", Hd, [
                e("label", Bd, [
                  q(n(a(T)("admin.settings.payment.field_returnUrl")) + " ", 1),
                  V[15] || (V[15] = e("span", { class: "text-red-500" }, "*", -1))
                ]),
                e("div", jd, [
                  g(e("input", {
                    "onUpdate:modelValue": V[6] || (V[6] = (p) => oe.value = p),
                    type: "text",
                    class: "input min-w-0 flex-1 !rounded-r-none !border-r-0",
                    placeholder: a(ge)
                  }, null, 8, qd), [
                    [k, oe.value]
                  ]),
                  e("span", Kd, n(J.value.returnUrl), 1)
                ])
              ])) : A("", !0)
            ])) : A("", !0),
            te.value ? (d(), c("div", Wd, [
              e("p", Gd, n(a(T)(X.value)), 1),
              e("code", Yd, n(te.value), 1),
              C.provider_key === "stripe" ? (d(), c("p", Qd, n(a(T)("admin.settings.payment.stripeWebhookApiVersionHint", { version: a(ur) })), 1)) : A("", !0)
            ])) : A("", !0)
          ]),
          we.value.length ? (d(), c("div", Xd, [
            e("button", {
              type: "button",
              onClick: V[7] || (V[7] = (p) => be.value = !be.value),
              class: "flex w-full items-center justify-between"
            }, [
              e("h4", Jd, n(a(T)("admin.settings.payment.limitsTitle")), 1),
              (d(), c("svg", {
                class: me(["h-4 w-4 text-gray-400 transition-transform", be.value && "rotate-180"]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...V[16] || (V[16] = [
                e("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M19 9l-7 7-7-7"
                }, null, -1)
              ])], 2))
            ]),
            g(e("div", Zd, [
              (d(!0), c(K, null, ee(we.value, (p) => (d(), c("div", {
                key: p.value,
                class: "rounded-lg border border-gray-100 p-3 dark:border-dark-700"
              }, [
                e("p", ec, n(p.label), 1),
                e("div", tc, [
                  e("div", null, [
                    e("label", ac, n(a(T)("admin.settings.payment.limitSingleMin")), 1),
                    e("input", {
                      type: "number",
                      value: $(p.value, "singleMin"),
                      onInput: (x) => ue(p.value, "singleMin", x.target.value),
                      class: "input mt-0.5",
                      min: "1",
                      step: "0.01",
                      placeholder: F(p.value)
                    }, null, 40, nc)
                  ]),
                  e("div", null, [
                    e("label", sc, n(a(T)("admin.settings.payment.limitSingleMax")), 1),
                    e("input", {
                      type: "number",
                      value: $(p.value, "singleMax"),
                      onInput: (x) => ue(p.value, "singleMax", x.target.value),
                      class: "input mt-0.5",
                      min: "1",
                      step: "0.01",
                      placeholder: F(p.value)
                    }, null, 40, ic)
                  ]),
                  e("div", null, [
                    e("label", oc, n(a(T)("admin.settings.payment.limitDaily")), 1),
                    e("input", {
                      type: "number",
                      value: $(p.value, "dailyLimit"),
                      onInput: (x) => ue(p.value, "dailyLimit", x.target.value),
                      class: "input mt-0.5",
                      min: "1",
                      step: "0.01",
                      placeholder: F(p.value)
                    }, null, 40, lc)
                  ])
                ])
              ]))), 128)),
              e("p", rc, n(a(T)("admin.settings.payment.limitsHint")), 1)
            ], 512), [
              [lt, be.value]
            ])
          ])) : A("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
});
/*! @license DOMPurify 3.5.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.0/LICENSE */
function Vi(u, t) {
  (t == null || t > u.length) && (t = u.length);
  for (var _ = 0, h = Array(t); _ < t; _++) h[_] = u[_];
  return h;
}
function mc(u) {
  if (Array.isArray(u)) return u;
}
function _c(u, t) {
  var _ = u == null ? null : typeof Symbol < "u" && u[Symbol.iterator] || u["@@iterator"];
  if (_ != null) {
    var h, E, L, N, R = [], T = !0, C = !1;
    try {
      if (L = (_ = _.call(u)).next, t !== 0) for (; !(T = (h = L.call(_)).done) && (R.push(h.value), R.length !== t); T = !0) ;
    } catch (M) {
      C = !0, E = M;
    } finally {
      try {
        if (!T && _.return != null && (N = _.return(), Object(N) !== N)) return;
      } finally {
        if (C) throw E;
      }
    }
    return R;
  }
}
function pc() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function gc(u, t) {
  return mc(u) || _c(u, t) || yc(u, t) || pc();
}
function yc(u, t) {
  if (u) {
    if (typeof u == "string") return Vi(u, t);
    var _ = {}.toString.call(u).slice(8, -1);
    return _ === "Object" && u.constructor && (_ = u.constructor.name), _ === "Map" || _ === "Set" ? Array.from(u) : _ === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(_) ? Vi(u, t) : void 0;
  }
}
const uo = Object.entries, bc = Object.keys, Pi = Object.setPrototypeOf, hc = Object.isFrozen, mo = Object.getPrototypeOf, _o = Object.getOwnPropertyDescriptor;
let je = Object.freeze, Ne = Object.seal, Xt = Object.create, po = typeof Reflect < "u" && Reflect, ts = po.apply, Gs = po.construct;
je || (je = function(t) {
  return t;
});
Ne || (Ne = function(t) {
  return t;
});
ts || (ts = function(t, _) {
  for (var h = arguments.length, E = new Array(h > 2 ? h - 2 : 0), L = 2; L < h; L++) E[L - 2] = arguments[L];
  return t.apply(_, E);
});
Gs || (Gs = function(t) {
  for (var _ = arguments.length, h = new Array(_ > 1 ? _ - 1 : 0), E = 1; E < _; E++) h[E - 1] = arguments[E];
  return new t(...h);
});
const Et = Ve(Array.prototype.forEach), xc = Ve(Array.prototype.lastIndexOf), $i = Ve(Array.prototype.pop), pn = Ve(Array.prototype.push), Ri = Ve(Array.prototype.slice), fc = Ve(Array.prototype.splice), La = Array.isArray, Ps = ei(Set), $s = Ve(Set.prototype.add), gn = Ve(Set.prototype.has), kc = Ve(Set.prototype.delete), vc = ei(Map), Li = Ve(Map.prototype.get), Mi = Ve(Map.prototype.set), Nt = Ve(String.prototype.toLowerCase), Rs = Ve(String.prototype.toString), wc = Ve(String.prototype.match), yn = Ve(String.prototype.replace), Ls = Ve(String.prototype.indexOf), Cc = Ve(String.prototype.trim), Sc = Ve(Number.prototype.toString), Ac = Ve(Boolean.prototype.toString), Di = typeof BigInt > "u" ? null : Ve(BigInt.prototype.toString), Oi = typeof Symbol > "u" ? null : Ve(Symbol.prototype.toString), et = Ve(Object.prototype.hasOwnProperty), bn = Ve(Object.prototype.toString), Tc = RegExp.prototype.test, He = function(t, _) {
  return t instanceof RegExp && (t.lastIndex = 0), ts(Tc, t, [_]);
}, $t = ei(TypeError);
function Ve(u) {
  return function(t) {
    for (var _ = arguments.length, h = new Array(_ > 1 ? _ - 1 : 0), E = 1; E < _; E++) h[E - 1] = arguments[E];
    return ts(u, t, h);
  };
}
function ei(u) {
  return function() {
    for (var t = arguments.length, _ = new Array(t), h = 0; h < t; h++) _[h] = arguments[h];
    return Gs(u, _);
  };
}
function ke(u, t) {
  let _ = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Nt;
  if (Pi && Pi(u, null), !La(t)) return u;
  let h = t.length;
  for (; h--; ) {
    let E = t[h];
    if (typeof E == "string") {
      const L = _(E);
      L !== E && (hc(t) || (t[h] = L), E = L);
    }
    u[E] = !0;
  }
  return u;
}
function Ec(u) {
  for (let t = 0; t < u.length; t++) et(u, t) || (u[t] = null);
  return u;
}
function as(u) {
  const t = Xt(null);
  for (const h of uo(u)) {
    var _ = gc(h, 2);
    const E = _[0], L = _[1];
    et(u, E) && (La(L) ? t[E] = Ec(L) : L && typeof L == "object" && L.constructor === Object ? t[E] = as(L) : t[E] = L);
  }
  return t;
}
function kn(u) {
  const t = Xt(null), _ = bc(u);
  let h = _.length;
  for (; h--; ) t[_[h]] = u[_[h]];
  return t;
}
function Uc(u) {
  switch (typeof u) {
    case "string":
      return u;
    case "number":
      return Sc(u);
    case "boolean":
      return Ac(u);
    case "bigint":
      return Di ? Di(u) : "0";
    case "symbol":
      return Oi ? Oi(u) : "Symbol()";
    case "undefined":
      return bn(u);
    case "function":
    case "object": {
      if (u === null) return bn(u);
      const t = u, _ = _t(t, "toString");
      if (typeof _ == "function") {
        const h = _(t);
        return typeof h == "string" ? h : bn(h);
      }
      return bn(u);
    }
    default:
      return bn(u);
  }
}
function _t(u, t) {
  for (; u !== null; ) {
    const h = _o(u, t);
    if (h) {
      if (h.get) return Ve(h.get);
      if (typeof h.value == "function") return Ve(h.value);
    }
    u = mo(u);
  }
  function _() {
    return null;
  }
  return _;
}
function Vc(u, t) {
  for (; u !== null; ) {
    const _ = _o(u, t);
    if (_) return _.get ? Ve(_.get) : null;
    u = mo(u);
  }
  return null;
}
function Pc(u) {
  if (!u) return !1;
  try {
    return He(u, ""), !0;
  } catch {
    return !1;
  }
}
const Ii = je([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), Ms = je([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), Ds = je([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), $c = je([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), Os = je([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), Rc = je([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none"
]), zi = je(["#text"]), Ni = je([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), Is = je([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), Fi = je([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), Kn = je([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), Lc = Ne(/{{[\w\W]*|^[\w\W]*}}/g), Mc = Ne(/<%[\w\W]*|^[\w\W]*%>/g), Dc = Ne(/\${[\w\W]*/g), Hi = Ne(/{{|}}|\${|<%|%>/), Oc = Ne(/[^\t\n\f\r ]/), Bi = Ne(/\u0000/g), Ic = Ne(/^data-[\-\w.\u00B7-\uFFFF]+$/), zc = Ne(/^aria-[\-\w]+$/), ji = Ne(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Nc = Ne(/^(?:\w+script|data):/i), Fc = Ne(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Hc = Ne(/^html$/i), Bc = Ne(/^[a-z][.\w]*(-[.\w]+)+$/i), zs = Ne(/<[/\w!]/g), jc = Ne(/<[/\w]/g), qc = Ne(/<[/\w]|^-?>|--!?>|<!-$/g), Kc = Ne(/<\/no(script|embed|frames)/i), qi = Ne(/\/>/i), Wc = Ne(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Gc = Ne(/^[\r\n\t ]+/), Le = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, Yc = je(ke({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), Qc = je(ke({}, ["textarea", "title"])), Xc = je(ke({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
])), Jc = function() {
  return typeof window > "u" ? null : window;
}, Zc = function(t, _) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let h = null;
  const E = "data-tt-policy-suffix";
  _ && _.hasAttribute(E) && (h = _.getAttribute(E));
  const L = "dompurify" + (h ? "#" + h : "");
  try {
    return t.createPolicy(L, {
      createHTML(N) {
        return N;
      },
      createScriptURL(N) {
        return N;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + L + " could not be created."), null;
  }
}, Ki = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, Qt = function(t, _, h, E) {
  return et(t, _) && La(t[_]) ? ke(E.base ? kn(E.base) : {}, t[_], E.transform) : h;
}, Ns = function(t, _, h) {
  const E = et(t, _) ? t[_] : void 0;
  return E && typeof E == "object" ? as(E) : h;
};
function go() {
  let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Jc();
  const t = (H) => go(H);
  if (t.version = "3.5.0", t.removed = [], !u || !u.document || u.document.nodeType !== Le.document || !u.Element)
    return t.isSupported = !1, t;
  let _ = u.document;
  const h = _, E = h.currentScript, L = u.HTMLTemplateElement, N = u.Node, R = u.Element, T = u.NodeFilter, C = u.DOMParser, M = u.trustedTypes, B = R.prototype, Q = _t(B, "cloneNode"), oe = _t(B, "remove"), be = _t(B, "removeChild"), ce = _t(B, "removeAttributeNode"), pe = _t(B, "nextSibling"), ge = _t(B, "childNodes"), he = _t(B, "parentNode"), te = _t(B, "shadowRoot"), X = _t(B, "attributes"), J = N && N.prototype ? _t(N.prototype, "nodeType") : null, Z = N && N.prototype ? _t(N.prototype, "nodeName") : null, re = N && N.prototype ? _t(N.prototype, "ownerDocument") : null, se = function(r) {
    return J ? J(r) : r.nodeType;
  }, xe = function(r) {
    return Z ? Z(r) : r.nodeName;
  }, ye = Vc(B, "namespaceURI"), we = function(r) {
    return ye ? ye(r) : r.namespaceURI;
  }, Fe = function(r) {
    return se(r) === Le.element ? X(r) : null;
  };
  if (typeof L == "function") {
    const H = _.createElement("template");
    H.content && H.content.ownerDocument && (_ = H.content.ownerDocument);
  }
  let fe, De = "", Oe, at = !1, Ie = 0;
  const Qe = function() {
    if (Ie > 0) throw $t('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, Pe = function(r) {
    Qe(), Ie++;
    try {
      return fe.createHTML(r);
    } finally {
      Ie--;
    }
  }, nt = function(r) {
    return fe && Ia ? Pe(r) : r;
  }, $ = function(r) {
    Qe(), Ie++;
    try {
      return fe.createScriptURL(r);
    } finally {
      Ie--;
    }
  }, Y = function() {
    return at || (Oe = Zc(M, E), at = !0), Oe;
  }, F = _, ue = F.implementation, ie = F.createNodeIterator, Se = F.createDocumentFragment, it = F.getElementsByTagName, O = h.importNode;
  let z = Ki();
  t.isSupported = typeof uo == "function" && typeof he == "function" && ue && ue.createHTMLDocument !== void 0;
  const _e = Lc, Be = Mc, U = Dc, V = Ic, p = zc, x = Nc, v = Fc, Te = Bc;
  let dt = ji, Ce = null;
  const Jt = ke({}, [
    ...Ii,
    ...Ms,
    ...Ds,
    ...Os,
    ...zi
  ]);
  let Ue = null;
  const Zt = ke({}, [
    ...Ni,
    ...Is,
    ...Fi,
    ...Kn
  ]);
  let ct = null, Bt = null, Cn = null;
  const Ct = Object.seal(Xt(null, {
    tagCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    }
  }));
  let Sn = !0, _a = !0, pa = !1, Oa = !0, Xe = !1, ot = !0, Rt = !1, ga = !1, jt = null, ea = null, Je = !1, Lt = !1, ya = !1, Ia = !1, An = !0, Vt = !1;
  const Tn = "user-content-";
  let za = !0, Na = !1, gt = null, Mt = null, qt = !1, Dt = null;
  const En = ke({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let Fa = null;
  const Ha = ke({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let s = null;
  const ba = ke({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), ta = "http://www.w3.org/1998/Math/MathML", aa = "http://www.w3.org/2000/svg", ut = "http://www.w3.org/1999/xhtml";
  let St = ut, na = !1, Un = null;
  const Vn = ke({}, [
    ta,
    aa,
    ut
  ], Rs), Pn = je(ke({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let ha = null;
  const xa = je(ke({}, ["annotation-xml"]));
  let Kt = null;
  const fa = je(Xt(null)), yt = ke({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let Ot = null;
  const Ba = ["application/xhtml+xml", "text/html"], ja = "text/html";
  let $e = null, sa = null, ka = null;
  const Ee = _.createElement("form"), qa = function(r) {
    return r instanceof RegExp || r instanceof Function;
  }, ia = function() {
    let r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!r || typeof r != "object") && (r = {}), r = as(r), Ot = Ba.indexOf(r.PARSER_MEDIA_TYPE) === -1 ? ja : r.PARSER_MEDIA_TYPE, $e = Ot === "application/xhtml+xml" ? Rs : Nt, Ce = Qt(r, "ALLOWED_TAGS", Jt, { transform: $e }), Ue = Qt(r, "ALLOWED_ATTR", Zt, { transform: $e }), Un = Qt(r, "ALLOWED_NAMESPACES", Vn, { transform: Rs }), s = Qt(r, "ADD_URI_SAFE_ATTR", ba, {
      transform: $e,
      base: ba
    }), Fa = Qt(r, "ADD_DATA_URI_TAGS", Ha, {
      transform: $e,
      base: Ha
    }), Dt = Qt(r, "FORBID_CONTENTS", En, { transform: $e }), Bt = Qt(r, "FORBID_TAGS", Xt(null), { transform: $e }), Cn = Qt(r, "FORBID_ATTR", Xt(null), { transform: $e }), qt = et(r, "USE_PROFILES") ? r.USE_PROFILES && typeof r.USE_PROFILES == "object" ? as(r.USE_PROFILES) : r.USE_PROFILES : !1, Sn = r.ALLOW_ARIA_ATTR !== !1, _a = r.ALLOW_DATA_ATTR !== !1, pa = r.ALLOW_UNKNOWN_PROTOCOLS || !1, Oa = r.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Xe = r.SAFE_FOR_TEMPLATES || !1, ot = r.SAFE_FOR_XML !== !1, Rt = r.WHOLE_DOCUMENT || !1, Lt = r.RETURN_DOM || !1, ya = r.RETURN_DOM_FRAGMENT || !1, Ia = r.RETURN_TRUSTED_TYPE || !1, Je = r.FORCE_BODY || !1, An = r.SANITIZE_DOM !== !1, Vt = r.SANITIZE_NAMED_PROPS || !1, za = r.KEEP_CONTENT !== !1, Na = r.IN_PLACE || !1, dt = Pc(r.ALLOWED_URI_REGEXP) ? r.ALLOWED_URI_REGEXP : ji, St = typeof r.NAMESPACE == "string" ? r.NAMESPACE : ut, ha = Ns(r, "MATHML_TEXT_INTEGRATION_POINTS", Pn), Kt = Ns(r, "HTML_INTEGRATION_POINTS", xa);
    const f = Ns(r, "CUSTOM_ELEMENT_HANDLING", fa);
    if (ct = Xt(null), et(f, "tagNameCheck") && qa(f.tagNameCheck) && (ct.tagNameCheck = f.tagNameCheck), et(f, "attributeNameCheck") && qa(f.attributeNameCheck) && (ct.attributeNameCheck = f.attributeNameCheck), et(f, "allowCustomizedBuiltInElements") && typeof f.allowCustomizedBuiltInElements == "boolean" && (ct.allowCustomizedBuiltInElements = f.allowCustomizedBuiltInElements), Ne(ct), Xe && (_a = !1), ya && (Lt = !0), qt && ((et(r, "ALLOWED_TAGS") || et(r, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), Ce = ke({}, zi), Ue = Xt(null), qt.html === !0 && (ke(Ce, Ii), ke(Ue, Ni)), qt.svg === !0 && (ke(Ce, Ms), ke(Ue, Is), ke(Ue, Kn)), qt.svgFilters === !0 && (ke(Ce, Ds), ke(Ue, Is), ke(Ue, Kn)), qt.mathMl === !0 && (ke(Ce, Os), ke(Ue, Fi), ke(Ue, Kn))), Ct.tagCheck = null, Ct.attributeCheck = null, et(r, "ADD_TAGS") && (typeof r.ADD_TAGS == "function" ? Ct.tagCheck = r.ADD_TAGS : La(r.ADD_TAGS) && (Ce === Jt && (Ce = kn(Ce)), ke(Ce, r.ADD_TAGS, $e))), et(r, "ADD_ATTR") && (typeof r.ADD_ATTR == "function" ? Ct.attributeCheck = r.ADD_ATTR : La(r.ADD_ATTR) && (Ue === Zt && (Ue = kn(Ue)), ke(Ue, r.ADD_ATTR, $e))), et(r, "ADD_FORBID_CONTENTS") && La(r.ADD_FORBID_CONTENTS) && (Dt === En && (Dt = kn(Dt)), ke(Dt, r.ADD_FORBID_CONTENTS, $e)), za && (Ce["#text"] = !0), Rt && ke(Ce, [
      "html",
      "head",
      "body"
    ]), Ce.table && (Ce.tbody = !0, delete Bt.tbody), r.TRUSTED_TYPES_POLICY) {
      if (typeof r.TRUSTED_TYPES_POLICY.createHTML != "function") throw $t('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof r.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw $t('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const S = fe;
      fe = r.TRUSTED_TYPES_POLICY;
      try {
        De = Pe("");
      } catch (P) {
        throw fe = S, P;
      }
    } else r.TRUSTED_TYPES_POLICY === null ? (fe = void 0, De = "") : (fe === void 0 && (fe = Y()), fe && typeof De == "string" && (De = Pe("")));
    sa = je(r);
  }, qe = ke({}, [
    ...Ms,
    ...Ds,
    ...$c
  ]), va = ke({}, [...Os, ...Rc]), bt = function(r, f, S) {
    return f === ut ? r === "svg" : f === ta ? r === "svg" && (S === "annotation-xml" || ha[S]) : !!qe[r];
  }, At = function(r, f, S) {
    return f === ut ? r === "math" : f === aa ? r === "math" && Kt[S] : !!va[r];
  }, Ka = function(r, f, S) {
    return f === aa && !Kt[S] || f === ta && !ha[S] ? !1 : !va[r] && (yt[r] || !qe[r]);
  }, wa = function(r) {
    const f = we(r), S = Nt(xe(r)), P = he(r);
    let G = St, ne = "template";
    return P && se(P) === Le.element && (G = we(P), ne = Nt(xe(P))), Un[f] ? f === aa ? bt(S, G, ne) : f === ta ? At(S, G, ne) : f === ut ? Ka(S, G, ne) : Ot === "application/xhtml+xml" : !1;
  }, Ze = function(r) {
    pn(t.removed, { element: r }), Ln(r);
    try {
      he(r).removeChild(r);
    } catch {
      if (oe(r), !he(r)) throw $t("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, oa = function(r, f, S) {
    try {
      ce(r, f);
    } catch {
      try {
        r.removeAttribute(S);
      } catch {
      }
    }
  }, is = function(r) {
    Ya(r);
    const f = ge(r);
    f && Et(Ri(f), (S) => {
      try {
        be(r, S);
      } catch {
      }
    }), se(r) === Le.element && Wa(r, !1);
  }, Wt = function(r, f, S) {
    if (!S) try {
      S = f.getAttributeNode(r);
    } catch {
      S = null;
    }
    if (pn(t.removed, {
      attribute: S || null,
      from: f
    }), S) oa(f, S, r);
    else try {
      f.removeAttribute(r);
    } catch {
    }
    if (r === "is")
      if (Lt || ya) try {
        Ze(f);
      } catch {
      }
      else try {
        f.setAttribute(r, "");
      } catch {
      }
  }, Wa = function(r, f) {
    const S = X(r);
    if (S)
      for (let P = S.length - 1; P >= 0; --P) {
        const G = S[P], ne = G && G.name;
        typeof ne == "string" && !(f && Ue[$e(ne)]) && oa(r, G, ne);
      }
  }, Ga = function(r, f) {
    let S = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const P = [r];
    for (; P.length > 0; ) {
      const G = P.pop();
      if (f(G) === !1) continue;
      if (S && se(G) === Le.element) {
        const le = te(G);
        It(le) && P.push(le);
      }
      const ne = ge(G);
      if (ne) for (let le = ne.length - 1; le >= 0; --le) P.push(ne[le]);
    }
  }, Ya = function(r) {
    Ga(r, (f) => {
      se(f) === Le.element && Wa(f, !0);
    });
  }, Qa = function(r) {
    const f = [];
    return Ga(r, (S) => {
      f.push(S);
    }, !0), f;
  }, Xa = function(r, f) {
    const S = Ps();
    Et(Qa(r), (P) => {
      se(P) === Le.element && $s(S, P);
    }), Et(f, (P) => {
      se(P) === Le.element && !gn(S, P) && Wa(P, !0);
    });
  }, $n = function(r, f) {
    let S = !1;
    return Et(t.removed, (P) => {
      P.element && (S = S || P.element === r, Ya(P.element));
    }), Xa(r, f), S;
  }, Ja = function(r, f) {
    is(r), $n(r, f);
  }, Za = 8, os = function(r, f) {
    const S = gt;
    let P = null;
    const G = () => (P || (P = Ps(), Et(f, (ne) => {
      $s(P, ne);
    })), P);
    for (let ne = 0; ; ne++) {
      const le = Qa(r), Ae = [r];
      let xt = !1;
      if (Et(le, (mt) => {
        se(mt) === Le.documentFragment ? pn(Ae, mt) : !xt && !gn(S, mt) && (xt = gn(G(), mt));
      }), !xt) return;
      if (ne >= Za) throw $t("the tree kept changing during in-place sanitization; refusing to return it");
      Et(Ae, (mt, ft) => {
        ls(mt, ft > 0, r, G());
      });
    }
  }, ls = function(r, f, S, P) {
    const G = la(r);
    let ne;
    for (; ne = G.nextNode(); )
      !gn(P, ne) || gn(gt, ne) || (f && ht(z.uponSanitizeShadowNode, ne, null), ln(ne, S));
  }, Rn = function(r) {
    if (!gt) return;
    $s(gt, r);
    const f = Li(Mt, r);
    if (f !== void 0) {
      if (f >= Za) throw $t("the tree kept changing during in-place sanitization; refusing to return it");
      Mi(Mt, r, f + 1);
    }
  }, Ln = function(r) {
    gt && (kc(gt, r), Li(Mt, r) === void 0 && Mi(Mt, r, 0));
  }, Mn = function(r, f) {
    return ot ? r === "patchsrc" ? !0 : r === "for" && f !== "label" && f !== "output" : !1;
  }, Dn = function(r) {
    ot && Ga(r, (f) => {
      const S = se(f);
      if (S === Le.processingInstruction || S === Le.comment && He(jc, f.data)) {
        try {
          oe(f);
        } catch {
        }
        return !1;
      }
      if (S === Le.element) {
        const P = f, G = $e(xe(f));
        try {
          P.hasAttribute && P.hasAttribute("patchsrc") && P.removeAttribute("patchsrc"), P.hasAttribute && P.hasAttribute("for") && Mn("for", G) && P.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, en = function(r) {
    let f = null, S = null;
    if (Je) r = "<remove></remove>" + r;
    else {
      const ne = wc(r, Gc);
      S = ne && ne[0];
    }
    Ot === "application/xhtml+xml" && St === ut && (r = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + r + "</body></html>");
    const P = fe ? Pe(r) : r;
    if (St === ut) try {
      f = new C().parseFromString(P, Ot);
    } catch {
    }
    if (!f || !f.documentElement) {
      f = ue.createDocument(St, "template", null);
      try {
        f.documentElement.innerHTML = na ? De : P;
      } catch {
      }
    }
    const G = f.body || f.documentElement;
    return r && S && G.insertBefore(_.createTextNode(S), G.childNodes[0] || null), St === ut ? it.call(f, Rt ? "html" : "body")[0] : Rt ? f.documentElement : G;
  }, la = function(r) {
    let f = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const S = re ? re(r) : r.ownerDocument;
    return ie.call(S || r, r, (f ? 0 : T.SHOW_ELEMENT) | T.SHOW_COMMENT | T.SHOW_TEXT | T.SHOW_PROCESSING_INSTRUCTION | T.SHOW_CDATA_SECTION, null);
  }, ra = function(r) {
    return r = yn(r, _e, " "), r = yn(r, Be, " "), r = yn(r, U, " "), r;
  }, tn = function(r) {
    var f;
    da(r);
    const S = (f = r.querySelectorAll) === null || f === void 0 ? void 0 : f.call(r, "template");
    S && Et(S, (P) => {
      It(P.content) && tn(P.content);
    });
  }, rs = "table,tbody,thead,tfoot,tr,colgroup", ds = ke({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]), On = function(r) {
    var f;
    if (Ot === "application/xhtml+xml") return;
    const S = (f = r.querySelectorAll) === null || f === void 0 ? void 0 : f.call(r, rs);
    !S || S.length === 0 || Et(S, (P) => {
      Et(Ri(ge(P)), (G) => {
        const ne = se(G);
        if (!(ne === Le.text ? He(Oc, G.data) : ne === Le.element && !ds[Nt(xe(G))])) return;
        let le = P;
        for (; le && Nt(xe(le)) !== "table"; ) le = le === r ? null : he(le);
        const Ae = le && le !== r ? he(le) : null;
        if (Ae) try {
          Ae.insertBefore(G, le);
        } catch {
        }
      });
    });
  }, da = function(r) {
    On(r), r.normalize();
    const f = la(r, !0);
    let S = null, P = f.nextNode();
    for (; P; ) {
      let G = P.data;
      if (He(Bi, G) && (G = yn(G, Bi, ""), P.data = G), He(Hi, G) && (G = ra(G), P.data = G), G && se(P) === Le.text) {
        if (S) {
          const ne = S.data, le = ne[ne.length - 1] + G[0];
          He(Hi, le) && (S.data = ra(ne + G[0]));
        }
        S = P;
      }
      P = f.nextNode();
    }
  }, Ca = function(r) {
    const f = Z ? Z(r) : null;
    return typeof f != "string" || $e(f) !== "form" ? !1 : typeof r.nodeName != "string" || typeof r.textContent != "string" || typeof r.removeChild != "function" || r.attributes !== X(r) || typeof r.removeAttribute != "function" || typeof r.removeAttributeNode != "function" || typeof r.getAttributeNode != "function" || typeof r.setAttribute != "function" || typeof r.namespaceURI != "string" || typeof r.insertBefore != "function" || typeof r.hasChildNodes != "function" || r.nodeType !== J(r) || r.childNodes !== ge(r);
  }, an = function(r) {
    if (!J || typeof r != "object" || r === null) return null;
    try {
      const f = J(r);
      return typeof f == "number" ? f : null;
    } catch {
      return null;
    }
  }, It = function(r) {
    return an(r) === Le.documentFragment;
  }, Gt = function(r) {
    return an(r) !== null;
  };
  function ht(H, r, f) {
    H.length !== 0 && Et(H, (S) => {
      S.call(t, r, f, sa);
    });
  }
  const cs = function(r, f) {
    const S = !!Xc[f], P = !!Yc[f];
    return !S && !P && !Qc[f] || we(r) !== ut ? !1 : S ? r.hasChildNodes() : Gt(r.firstElementChild) ? !0 : P && typeof r.textContent == "string" && He(zs, r.textContent);
  }, In = function(r, f, S) {
    return !!(ot && S === Le.element && r.hasChildNodes() && !Gt(r.firstElementChild) && He(zs, r.textContent) && He(zs, r.innerHTML) || ot && S === Le.element && cs(r, f) || S === Le.processingInstruction || ot && S === Le.comment && He(qc, r.data));
  }, Sa = function(r, f) {
    if (r instanceof RegExp) return He(r, f);
    if (r instanceof Function) {
      for (var S = arguments.length, P = new Array(S > 2 ? S - 2 : 0), G = 2; G < S; G++) P[G - 2] = arguments[G];
      return !!r(f, ...P);
    }
    return !1;
  }, us = function(r, f, S) {
    if (!Bt[f] && Ta(f) && Sa(ct.tagNameCheck, f)) return !1;
    if (za && !Dt[f] && !Dt[Nt(f)]) {
      const P = he(r), G = ge(r);
      if (G && P) {
        const ne = G.length;
        for (let le = ne - 1; le >= 0; --le) {
          const Ae = r === S ? Q(G[le], !0) : G[le];
          P.insertBefore(Ae, pe(r));
        }
      }
    }
    return Ze(r), !0;
  }, Aa = function(r, f, S, P) {
    return r.length === 0 ? f : f === S || f === P ? kn(f) : f;
  }, Tt = function(r, f) {
    return r === f || he(r) !== null ? !1 : (Na && Ya(r), Ln(r), !0);
  }, nn = function(r, f) {
    if (Rn(r), ht(z.beforeSanitizeElements, r, null), Tt(r, f)) return !0;
    if (Ca(r))
      return Ze(r), !0;
    const S = $e(xe(r)), P = se(r);
    if (Ce = Aa(z.uponSanitizeElement, Ce, Jt, jt), ht(z.uponSanitizeElement, r, {
      tagName: S,
      allowedTags: Ce
    }), Tt(r, f)) return !0;
    if (In(r, S, P))
      return Ze(r), !0;
    if ((Bt[S] || !(Ct.tagCheck instanceof Function && Ct.tagCheck(S)) && !Ce[S]) && us(r, S, f)) return !0;
    if (P === Le.element && !wa(r) || (S === "noscript" || S === "noembed" || S === "noframes") && He(Kc, r.innerHTML))
      return Ze(r), !0;
    if (Xe && P === Le.text) {
      const G = r.textContent, ne = ra(G);
      G !== ne && (pn(t.removed, { element: r.cloneNode() }), r.textContent = ne);
    }
    return ht(z.afterSanitizeElements, r, null), Tt(r, f);
  }, zn = function(r, f, S) {
    if (Cn[f] || Mn(f, r) || An && (f === "id" || f === "name") && (S in _ || S in Ee)) return !1;
    const P = Ue[f] || Ct.attributeCheck instanceof Function && Ct.attributeCheck(f, r);
    if (_a && He(V, f) || Sn && He(p, f)) return !0;
    if (!P) return Ta(r) && Sa(ct.tagNameCheck, r) && Sa(ct.attributeNameCheck, f, r) || f === "is" && ct.allowCustomizedBuiltInElements && Sa(ct.tagNameCheck, S);
    if (s[f]) return !0;
    const G = yn(S, v, "");
    return He(dt, G) || (f === "src" || f === "xlink:href" || f === "href") && r !== "script" && Ls(S, "data:") === 0 && Fa[r] || pa && !He(x, G) ? !0 : !S;
  }, sn = ke({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), Ta = function(r) {
    return !sn[Nt(r)] && He(Te, r);
  }, Nn = function(r, f, S, P) {
    if (fe && typeof M == "object" && typeof M.getAttributeType == "function" && !S) switch (M.getAttributeType(r, f)) {
      case "TrustedHTML":
        return Pe(P);
      case "TrustedScriptURL":
        return $(P);
    }
    return P;
  }, on = function(r, f, S, P) {
    try {
      return S ? r.setAttributeNS(S, f, P) : r.setAttribute(f, P), Ca(r) ? (Ze(r), !1) : !0;
    } catch {
      return Wt(f, r), !1;
    }
  }, ca = function(r, f) {
    return ot && He(Wc, f) ? !0 : Nt(r) === "attributename" && Ls(f, "href") !== -1;
  }, ms = function(r, f) {
    if (ht(z.beforeSanitizeAttributes, r, null), Tt(r, f)) return;
    const S = Fe(r);
    if (!S || Ca(r)) return;
    Ue = Aa(z.uponSanitizeAttribute, Ue, Zt, ea);
    const P = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: Ue,
      forceKeepAttr: void 0
    };
    let G = S.length;
    const ne = $e(xe(r));
    for (; G--; ) {
      const le = S[G];
      if (!le) continue;
      const Ae = le.name, xt = le.namespaceURI, mt = le.value, ft = $e(Ae), zt = mt;
      let ze = Ae === "value" ? zt : Cc(zt), ua = !1;
      if (P.attrName = ft, P.attrValue = ze, P.keepAttr = !0, P.forceKeepAttr = void 0, ht(z.uponSanitizeAttribute, r, P), ze = P.attrValue, Vt && (ft === "id" || ft === "name") && Ls(ze, Tn) !== 0 && (Wt(Ae, r, le), ze = Tn + ze, ua = !0), ca(Ae, ze)) {
        Wt(Ae, r, le);
        continue;
      }
      if (!P.forceKeepAttr) {
        if (!P.keepAttr) {
          Wt(Ae, r, le);
          continue;
        }
        if (!Oa && He(qi, ze)) {
          Wt(Ae, r, le);
          continue;
        }
        if (Xe && (ze = ra(ze)), !zn(ne, ft, ze)) {
          Wt(Ae, r, le);
          continue;
        }
        ze = Nn(ne, ft, xt, ze), ze !== zt && on(r, Ae, xt, ze) && ua && $i(t.removed);
      }
    }
    ht(z.afterSanitizeAttributes, r, null), Tt(r, f);
  }, ln = function(r, f) {
    nn(r, f), ms(r, f), It(r.content) && rn(r.content);
  }, rn = function(r) {
    let f = null;
    const S = la(r);
    for (ht(z.beforeSanitizeShadowDOM, r, null); f = S.nextNode(); )
      if (ht(z.uponSanitizeShadowNode, f, null), ln(f, r), se(f) === Le.element) {
        const P = te(f);
        It(P) && (dn(P), rn(P));
      }
    Xe && da(r), ht(z.afterSanitizeShadowDOM, r, null);
  }, dn = function(r) {
    const f = [{
      node: r,
      shadow: null
    }];
    for (; f.length > 0; ) {
      const S = f.pop();
      if (S.shadow) {
        rn(S.shadow);
        continue;
      }
      const P = S.node, G = se(P) === Le.element, ne = ge(P);
      if (ne) for (let le = ne.length - 1; le >= 0; --le) f.push({
        node: ne[le],
        shadow: null
      });
      if (G) {
        const le = Z ? Z(P) : null;
        if (typeof le == "string" && $e(le) === "template") {
          const Ae = P.content;
          It(Ae) && f.push({
            node: Ae,
            shadow: null
          });
        }
      }
      if (G) {
        const le = te(P);
        It(le) && f.push({
          node: null,
          shadow: le
        }, {
          node: le,
          shadow: null
        });
      }
    }
  }, cn = function(r) {
    let f = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, S = null, P = null, G = null, ne = null;
    if (na = !r, na && (r = "<!-->"), typeof r != "string" && !Gt(r) && (r = Uc(r), typeof r != "string"))
      throw $t("dirty is not a string, aborting");
    if (!t.isSupported) return r;
    ga ? (Ce = jt, Ue = ea) : ia(f), ka = sa, t.removed = [];
    const le = Na && typeof r != "string" && Gt(r);
    let Ae = [];
    const xt = gt, mt = Mt;
    if (le) {
      Dn(r), Ae = Qa(r);
      const ze = xe(r);
      if (typeof ze == "string") {
        const ua = $e(ze);
        if (!Ce[ua] || Bt[ua])
          throw Ja(r, Ae), $t("root node is forbidden and cannot be sanitized in-place");
      }
      if (Ca(r))
        throw Ja(r, Ae), $t("root node is clobbered and cannot be sanitized in-place");
      gt = Ps(), Mt = vc();
    } else if (Gt(r))
      S = en("<!---->"), P = S.ownerDocument.importNode(r, !0), P.nodeType === Le.element && P.nodeName === "BODY" || P.nodeName === "HTML" ? S = P : S.appendChild(P), dn(S);
    else {
      if (!Lt && !Xe && !Rt && r.indexOf("<") === -1) return nt(r);
      if (S = en(r), !S) return Lt ? null : Ia ? De : "";
    }
    S && Je && Ze(S.firstChild);
    const ft = le ? r : S;
    try {
      le && dn(r);
      const ze = la(ft);
      for (; G = ze.nextNode(); ) ln(G, ft);
      le && os(r, Ae);
    } catch (ze) {
      throw le && Ja(r, Ae), ze;
    } finally {
      gt = xt, Mt = mt;
    }
    if (le) {
      if ($n(r, Ae)) throw $t("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return Xe && tn(r), r;
    }
    if (Lt) {
      if (Xe && tn(S), ya)
        for (ne = Se.call(S.ownerDocument); S.firstChild; ) ne.appendChild(S.firstChild);
      else ne = S;
      return (Ue.shadowroot || Ue.shadowrootmode) && (ne = O.call(h, ne, !0)), ne;
    }
    Xe && da(S);
    let zt = Rt ? S.outerHTML : S.innerHTML;
    return Rt && Ce["!doctype"] && S.ownerDocument && S.ownerDocument.doctype && S.ownerDocument.doctype.name && He(Hc, S.ownerDocument.doctype.name) && (zt = "<!DOCTYPE " + S.ownerDocument.doctype.name + `>
` + zt), nt(zt);
  };
  return t.sanitize = function(H) {
    let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const f = ka, S = Ce, P = Ue, G = t.removed;
    ka = null;
    try {
      return cn(H, r);
    } finally {
      ka = f, f && (ga || ia(f), Ce = S, Ue = P, t.removed = G);
    }
  }, t.setConfig = function() {
    let H = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    ia(H), ga = !0, jt = Ce, ea = Ue;
  }, t.clearConfig = function() {
    sa = null, ga = !1, jt = null, ea = null, fe = Oe, De = "";
  }, t.isValidAttribute = function(H, r, f) {
    sa || ia({});
    const S = $e(H), P = $e(r);
    return typeof f == "string" && (ca(r, f) || !Oa && He(qi, f)) ? !1 : zn(S, P, f);
  }, t.addHook = function(H, r) {
    typeof r == "function" && et(z, H) && pn(z[H], r);
  }, t.removeHook = function(H, r) {
    if (et(z, H)) {
      if (r !== void 0) {
        const f = xc(z[H], r);
        return f === -1 ? void 0 : fc(z[H], f, 1)[0];
      }
      return $i(z[H]);
    }
  }, t.removeHooks = function(H) {
    et(z, H) && (z[H] = []);
  }, t.removeAllHooks = function() {
    z = Ki();
  }, t;
}
var eu = go();
function yo(u) {
  return u ? eu.sanitize(u, { USE_PROFILES: { svg: !0, svgFilters: !0 } }) : "";
}
const tu = { class: "flex items-start gap-4" }, au = { class: "flex-shrink-0" }, nu = ["innerHTML"], su = ["src"], iu = { class: "flex-1 space-y-2" }, ou = { class: "flex items-center gap-2" }, lu = { class: "btn btn-secondary btn-sm cursor-pointer" }, ru = ["accept"], du = {
  key: 0,
  class: "text-xs text-gray-500 dark:text-gray-400"
}, cu = {
  key: 1,
  class: "text-xs text-red-500"
}, Zn = /* @__PURE__ */ wt({
  __name: "ImageUpload",
  props: {
    modelValue: {},
    mode: { default: "image" },
    size: { default: "md" },
    uploadLabel: { default: "" },
    removeLabel: { default: "" },
    hint: { default: "" },
    maxSize: { default: 300 * 1024 },
    acceptedMimeTypes: { default: () => [] }
  },
  emits: ["update:modelValue"],
  setup(u, { emit: t }) {
    const { t: _ } = Ut(), h = u, E = t, L = D(""), N = W(() => h.uploadLabel || _("common.upload")), R = W(() => h.removeLabel || _("common.remove")), T = W(() => h.mode === "svg" ? ".svg" : h.acceptedMimeTypes.length > 0 ? h.acceptedMimeTypes.join(",") : "image/*"), C = W(
      () => h.mode === "svg" ? yo(h.modelValue ?? "") : ""
    ), M = W(() => h.size === "sm" ? "h-14 w-14" : "h-20 w-20"), B = W(() => h.size === "sm" ? "h-7 w-7" : "h-12 w-12"), Q = W(() => h.size === "sm" ? "h-5 w-5" : "h-8 w-8");
    function oe(be) {
      var he;
      const ce = be.target, pe = (he = ce.files) == null ? void 0 : he[0];
      if (L.value = "", !pe) return;
      if (h.mode === "image" && h.acceptedMimeTypes.length > 0 && !h.acceptedMimeTypes.includes(pe.type.toLowerCase())) {
        L.value = _("common.unsupportedImageType", {
          types: h.acceptedMimeTypes.map((te) => te.replace(/^image\//, "").toUpperCase()).join(", ")
        }), ce.value = "";
        return;
      }
      if (h.maxSize && pe.size > h.maxSize) {
        L.value = _("common.fileTooLargeKb", {
          size: (pe.size / 1024).toFixed(1),
          max: (h.maxSize / 1024).toFixed(0)
        }), ce.value = "";
        return;
      }
      const ge = new FileReader();
      if (h.mode === "svg")
        ge.onload = (te) => {
          var J;
          const X = (J = te.target) == null ? void 0 : J.result;
          X && E("update:modelValue", X.trim());
        }, ge.readAsText(pe);
      else {
        if (!pe.type.startsWith("image/")) {
          L.value = _("common.selectImageFile"), ce.value = "";
          return;
        }
        ge.onload = (te) => {
          var X;
          E("update:modelValue", (X = te.target) == null ? void 0 : X.result);
        }, ge.readAsDataURL(pe);
      }
      ge.onerror = () => {
        L.value = _("common.fileReadFailed");
      }, ce.value = "";
    }
    return (be, ce) => (d(), c("div", tu, [
      e("div", au, [
        e("div", {
          class: me(["flex items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 dark:border-dark-600 dark:bg-dark-800", [M.value, { "border-solid": !!u.modelValue }]])
        }, [
          u.mode === "svg" && u.modelValue ? (d(), c("span", {
            key: 0,
            class: me(["text-gray-600 dark:text-gray-300 [&>svg]:h-full [&>svg]:w-full", B.value]),
            innerHTML: C.value
          }, null, 10, nu)) : u.mode === "image" && u.modelValue ? (d(), c("img", {
            key: 1,
            src: u.modelValue,
            alt: "",
            class: "h-full w-full object-contain"
          }, null, 8, su)) : (d(), c("svg", {
            key: 2,
            class: me(["text-gray-400 dark:text-dark-500", Q.value]),
            fill: "none",
            viewBox: "0 0 24 24",
            stroke: "currentColor"
          }, [...ce[1] || (ce[1] = [
            e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "stroke-width": "1.5",
              d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            }, null, -1)
          ])], 2))
        ], 2)
      ]),
      e("div", iu, [
        e("div", ou, [
          e("label", lu, [
            e("input", {
              type: "file",
              accept: T.value,
              class: "hidden",
              onChange: oe
            }, null, 40, ru),
            w(ve, {
              name: "upload",
              size: "sm",
              class: "mr-1.5",
              "stroke-width": 2
            }),
            q(" " + n(N.value), 1)
          ]),
          u.modelValue ? (d(), c("button", {
            key: 0,
            type: "button",
            class: "btn btn-secondary btn-sm text-red-600 hover:text-red-700 dark:text-red-400",
            onClick: ce[0] || (ce[0] = (pe) => be.$emit("update:modelValue", ""))
          }, [
            w(ve, {
              name: "trash",
              size: "sm",
              class: "mr-1.5",
              "stroke-width": 2
            }),
            q(" " + n(R.value), 1)
          ])) : A("", !0)
        ]),
        u.hint ? (d(), c("p", du, n(u.hint), 1)) : A("", !0),
        L.value ? (d(), c("p", cu, n(L.value), 1)) : A("", !0)
      ])
    ]));
  }
}), ti = [
  {
    id: "link",
    labelKey: "admin.settings.customMenu.iconPresets.link",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H15a4.5 4.5 0 010 9h-1.5m-3 0H9a4.5 4.5 0 010-9h1.5m-3 6h9"/></svg>'
  },
  {
    id: "users",
    labelKey: "admin.settings.customMenu.iconPresets.users",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.1 9.1 0 00.98.06 8.96 8.96 0 003.02-.52 4.5 4.5 0 00-6.9-3.96M15 6.75a3 3 0 11-6 0 3 3 0 016 0zM4.5 20.12a7.5 7.5 0 0115 0A17.9 17.9 0 0112 21.75a17.9 17.9 0 01-7.5-1.63z"/></svg>'
  },
  {
    id: "gift",
    labelKey: "admin.settings.customMenu.iconPresets.gift",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 9.75h16.5v10.5H3.75V9.75zM2.25 6.75h19.5v3H2.25v-3zM12 6.75v13.5m0-13.5H9.75a2.25 2.25 0 110-4.5C12 2.25 12 6.75 12 6.75zm0 0h2.25a2.25 2.25 0 100-4.5C12 2.25 12 6.75 12 6.75z"/></svg>'
  },
  {
    id: "book",
    labelKey: "admin.settings.customMenu.iconPresets.book",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 4.5A2.25 2.25 0 016.75 2.25H12v18H6.75A2.25 2.25 0 004.5 22.5v-18zm15 0a2.25 2.25 0 00-2.25-2.25H12v18h5.25a2.25 2.25 0 012.25 2.25v-18z"/></svg>'
  },
  {
    id: "star",
    labelKey: "admin.settings.customMenu.iconPresets.star",
    svg: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.5a.56.56 0 011.04 0l2.12 5.1a.56.56 0 00.47.34l5.5.44a.56.56 0 01.32.98l-4.2 3.59a.56.56 0 00-.18.55l1.28 5.37a.56.56 0 01-.84.61l-4.72-2.88a.56.56 0 00-.58 0l-4.72 2.88a.56.56 0 01-.84-.61l1.28-5.37a.56.56 0 00-.18-.55l-4.2-3.59a.56.56 0 01.32-.98l5.5-.44a.56.56 0 00.47-.34l2.12-5.1z"/></svg>'
  }
], uu = ti[1].svg, Fs = ti[0].svg, mu = ["aria-label"], _u = ["aria-label", "aria-pressed", "title", "data-testid", "onClick"], pu = ["innerHTML"], gu = /* @__PURE__ */ wt({
  inheritAttrs: !1,
  __name: "NavigationIconPicker",
  props: {
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(u, { emit: t }) {
    const _ = t, { t: h } = Ut();
    return (E, L) => (d(), c("div", Hl(E.$attrs, { class: "space-y-3" }), [
      e("div", {
        class: "navigation-icon-presets grid grid-cols-5 gap-2",
        role: "group",
        "aria-label": a(h)("admin.settings.customMenu.iconChoices")
      }, [
        (d(!0), c(K, null, ee(a(ti), (N) => (d(), c("button", {
          key: N.id,
          type: "button",
          class: me([
            "flex min-h-11 items-center justify-center rounded-lg border transition-colors",
            u.modelValue === N.svg ? "border-gray-900 bg-gray-100 text-gray-900 dark:border-white dark:bg-dark-700 dark:text-white" : "border-gray-200 text-gray-500 hover:border-gray-400 hover:bg-gray-50 dark:border-dark-600 dark:text-gray-300 dark:hover:border-dark-500 dark:hover:bg-dark-700"
          ]),
          "aria-label": a(h)(N.labelKey),
          "aria-pressed": u.modelValue === N.svg,
          title: a(h)(N.labelKey),
          "data-testid": `navigation-icon-preset-${N.id}`,
          onClick: (R) => _("update:modelValue", N.svg)
        }, [
          e("span", {
            class: "h-5 w-5 [&>svg]:h-full [&>svg]:w-full",
            innerHTML: a(yo)(N.svg)
          }, null, 8, pu)
        ], 10, _u))), 128))
      ], 8, mu),
      w(Zn, {
        "model-value": u.modelValue,
        mode: "svg",
        size: "sm",
        "upload-label": a(h)("admin.settings.customMenu.uploadSvg"),
        "remove-label": a(h)("admin.settings.customMenu.removeSvg"),
        hint: a(h)("admin.settings.customMenu.iconHint"),
        "onUpdate:modelValue": L[0] || (L[0] = (N) => _("update:modelValue", N))
      }, null, 8, ["model-value", "upload-label", "remove-label", "hint"])
    ], 16));
  }
}), Wi = /* @__PURE__ */ pt(gu, [["__scopeId", "data-v-8c8cfeb5"]]), yu = { class: "space-y-6" }, bu = { class: "card p-6" }, hu = { class: "mb-4 flex flex-wrap items-center justify-between gap-3" }, xu = { class: "text-base font-semibold text-gray-900 dark:text-white" }, fu = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, ku = { class: "grid grid-cols-1 gap-3 md:grid-cols-2" }, vu = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, wu = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Cu = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Su = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Au = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Tu = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Eu = ["placeholder"], Uu = { class: "inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 md:col-span-2" }, Vu = { class: "mt-4 flex flex-wrap gap-2" }, Pu = ["disabled"], $u = ["disabled"], Ru = { class: "card p-6" }, Lu = { class: "mb-4 flex flex-wrap items-center justify-between gap-3" }, Mu = { class: "text-base font-semibold text-gray-900 dark:text-white" }, Du = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, Ou = { class: "inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300" }, Iu = { class: "inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300" }, zu = { class: "mt-3 grid grid-cols-1 gap-3 md:grid-cols-2" }, Nu = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Fu = ["placeholder"], Hu = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Bu = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, ju = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, qu = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Ku = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Wu = ["placeholder"], Gu = { class: "inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 md:col-span-2" }, Yu = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Qu = ["placeholder"], Xu = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Ju = { class: "mt-4 flex flex-wrap gap-2" }, Zu = ["disabled"], em = ["disabled"], tm = { class: "card p-6" }, am = { class: "mb-4" }, nm = { class: "text-base font-semibold text-gray-900 dark:text-white" }, sm = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, im = { class: "grid grid-cols-1 gap-3 md:grid-cols-2" }, om = { class: "inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 md:col-span-2" }, lm = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, rm = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, dm = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, cm = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, um = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, mm = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, _m = { class: "mt-4" }, pm = ["disabled"], gm = { class: "card p-6" }, ym = { class: "mb-4 flex flex-wrap items-center justify-between gap-3" }, bm = { class: "text-base font-semibold text-gray-900 dark:text-white" }, hm = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, xm = { class: "flex flex-wrap items-center gap-2" }, fm = { class: "flex items-center gap-1" }, km = { class: "text-xs text-gray-600 dark:text-gray-400" }, vm = ["disabled"], wm = ["disabled"], Cm = { class: "overflow-x-auto" }, Sm = { class: "w-full min-w-[800px] text-sm" }, Am = { class: "border-b border-gray-200 text-left text-xs uppercase tracking-wide text-gray-500 dark:border-dark-700 dark:text-gray-400" }, Tm = { class: "py-2 pr-4" }, Em = { class: "py-2 pr-4" }, Um = { class: "py-2 pr-4" }, Vm = { class: "py-2 pr-4" }, Pm = { class: "py-2 pr-4" }, $m = { class: "py-2 pr-4" }, Rm = { class: "py-2 pr-4" }, Lm = { class: "py-2" }, Mm = { class: "py-3 pr-4 font-mono text-xs" }, Dm = { class: "py-3 pr-4" }, Om = { class: "py-3 pr-4 text-xs" }, Im = { class: "py-3 pr-4 text-xs" }, zm = { class: "py-3 pr-4 text-xs" }, Nm = { class: "py-3 pr-4 text-xs" }, Fm = { class: "py-3 pr-4 text-xs" }, Hm = { class: "py-3 pr-4 text-xs" }, Bm = { class: "py-3 text-xs" }, jm = { class: "flex flex-wrap gap-1" }, qm = ["onClick"], Km = ["disabled", "onClick"], Wm = ["onClick"], Gm = { key: 0 }, Ym = {
  colspan: "9",
  class: "py-6 text-center text-sm text-gray-500 dark:text-gray-400"
}, Qm = { class: "relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl dark:bg-dark-800" }, Xm = { class: "mb-4 text-lg font-bold text-gray-900 dark:text-white" }, Jm = { class: "mb-4 text-sm text-gray-500 dark:text-gray-400" }, Zm = { class: "mb-5" }, e_ = { class: "mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white" }, t_ = { class: "ml-8 list-decimal space-y-1 text-sm text-gray-600 dark:text-gray-300" }, a_ = { class: "mb-5" }, n_ = { class: "mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white" }, s_ = { class: "ml-8 list-decimal space-y-1 text-sm text-gray-600 dark:text-gray-300" }, i_ = { class: "mt-2 rounded-lg bg-zo-alert-50 p-3 text-xs text-zo-alert-700 dark:bg-zo-alert-900/20 dark:text-zo-alert-300" }, o_ = { class: "mb-5" }, l_ = { class: "mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white" }, r_ = { class: "ml-8 text-sm text-gray-600 dark:text-gray-300" }, d_ = { class: "ml-8 mt-1 block rounded bg-gray-100 px-3 py-2 text-xs text-gray-800 dark:bg-dark-700 dark:text-gray-200" }, c_ = { class: "mb-5" }, u_ = { class: "mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white" }, m_ = { class: "ml-8 overflow-hidden rounded-lg border border-gray-200 dark:border-dark-600" }, __ = { class: "w-full text-sm" }, p_ = { class: "whitespace-nowrap bg-gray-50 px-3 py-2 font-medium text-gray-700 dark:bg-dark-700 dark:text-gray-300" }, g_ = { class: "px-3 py-2 text-gray-600 dark:text-gray-400" }, y_ = { class: "text-xs" }, b_ = { class: "rounded-lg bg-zo-signal-50 p-3 text-xs text-zo-signal-700 dark:bg-zo-signal-900/20 dark:text-zo-signal-300" }, h_ = { class: "mt-4 text-right" }, x_ = { class: "relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-2xl dark:bg-dark-800" }, f_ = ["aria-label"], k_ = { class: "mb-1 text-lg font-bold text-gray-900 dark:text-white" }, v_ = { class: "mb-4 text-sm text-gray-500 dark:text-gray-400" }, w_ = { class: "space-y-2" }, C_ = { class: "text-sm text-gray-700 dark:text-gray-300" }, S_ = { class: "ml-2 text-xs text-gray-500 dark:text-gray-400" }, A_ = ["href"], T_ = { class: "mt-4 text-right" }, Gi = 900, E_ = /* @__PURE__ */ wt({
  __name: "BackupView",
  setup(u) {
    const { t } = Ut(), _ = Xs(), h = Zs();
    function E(p) {
      return lo(p) ? (_.showError(
        ro(p) === "STEP_UP_ADMIN_API_KEY_FORBIDDEN" ? t("stepUp.adminApiKeyForbidden") : t("stepUp.notEnabled")
      ), !0) : !1;
    }
    const L = D({
      endpoint: "",
      region: "auto",
      bucket: "",
      access_key_id: "",
      secret_access_key: "",
      prefix: "backups/",
      force_path_style: !1
    }), N = D(!1), R = D(!1), T = D(!1), C = D({
      enabled: !1,
      reuse_backup_s3: !0,
      bucket: "",
      prefix: "images/",
      public_base_url: "",
      presign_expiry_hours: 24,
      max_download_bytes: 33554432,
      endpoint: "",
      region: "auto",
      access_key_id: "",
      secret_access_key: "",
      force_path_style: !1
    }), M = D(!1), B = D(!1), Q = D(!1), oe = D({
      enabled: !1,
      cron_expr: "0 2 * * *",
      retain_days: 14,
      retain_count: 10
    }), be = D(!1), ce = D([]), pe = D(!1), ge = D(!1), he = D(""), te = D(14), X = D([]), J = D(!1), Z = D(null), re = D(null);
    let se = !1;
    function xe(p) {
      const x = ce.value.findIndex((v) => v.id === p.id);
      x >= 0 && (ce.value[x] = p);
    }
    function ye(p) {
      if (se) return;
      we();
      let x = 0;
      Z.value = setInterval(async () => {
        if (x++ >= Gi) {
          we(), ge.value = !1, _.showWarning(t("admin.backup.operations.backupRunning"));
          return;
        }
        try {
          const v = await ae.backup.getBackup(p);
          xe(v), (v.status === "completed" || v.status === "failed") && (we(), ge.value = !1, v.status === "completed" ? _.showSuccess(t("admin.backup.operations.backupCreated")) : _.showError(v.error_message || t("admin.backup.operations.backupFailed")), await ie());
        } catch {
        }
      }, 2e3);
    }
    function we() {
      Z.value && (clearInterval(Z.value), Z.value = null);
    }
    function Fe(p) {
      if (se) return;
      fe();
      let x = 0;
      re.value = setInterval(async () => {
        if (x++ >= Gi) {
          fe(), he.value = "", _.showWarning(t("admin.backup.operations.restoreRunning"));
          return;
        }
        try {
          const v = await ae.backup.getBackup(p);
          xe(v), (v.restore_status === "completed" || v.restore_status === "failed") && (fe(), he.value = "", v.restore_status === "completed" ? _.showSuccess(t("admin.backup.actions.restoreSuccess")) : _.showError(v.restore_error || t("admin.backup.operations.restoreFailed")), await ie());
        } catch {
        }
      }, 2e3);
    }
    function fe() {
      re.value && (clearInterval(re.value), re.value = null);
    }
    function De() {
      document.hidden ? (we(), fe()) : ie().then(() => {
        const p = ce.value.find((v) => v.status === "running");
        p && (ge.value = !0, ye(p.id));
        const x = ce.value.find((v) => v.restore_status === "running");
        x && (he.value = x.id, Fe(x.id));
      });
    }
    const Oe = D(!1), at = W(() => [
      { field: t("admin.backup.s3.endpoint"), value: "https://<account_id>.r2.cloudflarestorage.com" },
      { field: t("admin.backup.s3.region"), value: "auto" },
      { field: t("admin.backup.s3.bucket"), value: t("admin.backup.r2Guide.step4.bucketValue") },
      { field: t("admin.backup.s3.prefix"), value: "backups/" },
      { field: "Access Key ID", value: t("admin.backup.r2Guide.step4.fromStep2") },
      { field: "Secret Access Key", value: t("admin.backup.r2Guide.step4.fromStep2") },
      { field: t("admin.backup.s3.forcePathStyle"), value: t("admin.backup.r2Guide.step4.unchecked") }
    ]);
    async function Ie() {
      try {
        const p = await ae.backup.getS3Config();
        L.value = {
          endpoint: p.endpoint || "",
          region: p.region || "auto",
          bucket: p.bucket || "",
          access_key_id: p.access_key_id || "",
          secret_access_key: "",
          prefix: p.prefix || "backups/",
          force_path_style: p.force_path_style
        }, N.value = !!p.access_key_id;
      } catch (p) {
        _.showError((p == null ? void 0 : p.message) || t("errors.networkError"));
      }
    }
    async function Qe() {
      R.value = !0;
      try {
        await h.run(() => ae.backup.updateS3Config(L.value)), _.showSuccess(t("admin.backup.s3.saved")), await Ie();
      } catch (p) {
        if (Ft(p)) {
          R.value = !1;
          return;
        }
        _.showError((p == null ? void 0 : p.message) || t("errors.networkError"));
      } finally {
        R.value = !1;
      }
    }
    async function Pe() {
      try {
        const { config: p, secret_configured: x } = await ae.backup.getImageStorageConfig();
        C.value = {
          ...p,
          prefix: p.prefix || "images/",
          region: p.region || "auto",
          secret_access_key: ""
        }, M.value = x;
      } catch (p) {
        _.showError((p == null ? void 0 : p.message) || t("errors.networkError"));
      }
    }
    async function nt() {
      B.value = !0;
      try {
        await h.run(() => ae.backup.updateImageStorageConfig(C.value)), _.showSuccess(t("admin.backup.imageStorage.saved")), await Pe();
      } catch (p) {
        if (Ft(p)) {
          B.value = !1;
          return;
        }
        _.showError((p == null ? void 0 : p.message) || t("errors.networkError"));
      } finally {
        B.value = !1;
      }
    }
    async function $() {
      Q.value = !0;
      try {
        const p = await ae.backup.testImageStorageConnection(C.value);
        p.ok ? _.showSuccess(p.message || t("admin.backup.s3.testSuccess")) : _.showError(p.message || t("admin.backup.s3.testFailed"));
      } catch (p) {
        _.showError((p == null ? void 0 : p.message) || t("errors.networkError"));
      } finally {
        Q.value = !1;
      }
    }
    async function Y() {
      T.value = !0;
      try {
        const p = await ae.backup.testS3Connection(L.value);
        p.ok ? _.showSuccess(p.message || t("admin.backup.s3.testSuccess")) : _.showError(p.message || t("admin.backup.s3.testFailed"));
      } catch (p) {
        _.showError((p == null ? void 0 : p.message) || t("errors.networkError"));
      } finally {
        T.value = !1;
      }
    }
    async function F() {
      try {
        const p = await ae.backup.getSchedule();
        oe.value = {
          enabled: p.enabled,
          cron_expr: p.cron_expr || "0 2 * * *",
          retain_days: p.retain_days || 14,
          retain_count: p.retain_count || 10
        };
      } catch (p) {
        _.showError((p == null ? void 0 : p.message) || t("errors.networkError"));
      }
    }
    async function ue() {
      be.value = !0;
      try {
        await ae.backup.updateSchedule(oe.value), _.showSuccess(t("admin.backup.schedule.saved"));
      } catch (p) {
        _.showError((p == null ? void 0 : p.message) || t("errors.networkError"));
      } finally {
        be.value = !1;
      }
    }
    async function ie() {
      pe.value = !0;
      try {
        const p = await ae.backup.listBackups();
        ce.value = p.items || [];
      } catch (p) {
        _.showError((p == null ? void 0 : p.message) || t("errors.networkError"));
      } finally {
        pe.value = !1;
      }
    }
    async function Se() {
      var p;
      ge.value = !0;
      try {
        const x = await h.run(() => ae.backup.createBackup({ expire_days: te.value }));
        ce.value.unshift(x), ye(x.id);
      } catch (x) {
        if (Ft(x)) {
          ge.value = !1;
          return;
        }
        if (E(x)) {
          ge.value = !1;
          return;
        }
        ((p = x == null ? void 0 : x.response) == null ? void 0 : p.status) === 409 ? _.showWarning(t("admin.backup.operations.alreadyInProgress")) : _.showError((x == null ? void 0 : x.message) || t("errors.networkError")), ge.value = !1;
      }
    }
    async function it(p) {
      try {
        const x = await h.run(() => ae.backup.getDownloadURL(p));
        if (x.parts && x.parts.length > 0) {
          X.value = x.parts, J.value = !0;
          return;
        }
        if (!x.url)
          throw new Error(t("admin.backup.actions.downloadFailed"));
        const v = document.createElement("a");
        v.href = x.url, v.rel = "noopener", v.click();
      } catch (x) {
        if (Ft(x) || E(x)) return;
        _.showError((x == null ? void 0 : x.message) || t("errors.networkError"));
      }
    }
    function O() {
      J.value = !1, X.value = [];
    }
    async function z(p) {
      var v;
      if (!window.confirm(t("admin.backup.actions.restoreConfirm"))) return;
      const x = window.prompt(t("admin.backup.actions.restorePasswordPrompt"));
      if (x) {
        he.value = p;
        try {
          const Te = await h.run(() => ae.backup.restoreBackup(p, x));
          xe(Te), Fe(p);
        } catch (Te) {
          if (he.value = "", Ft(Te) || E(Te)) return;
          (Te == null ? void 0 : Te.status) === 409 || ((v = Te == null ? void 0 : Te.response) == null ? void 0 : v.status) === 409 ? _.showWarning(t("admin.backup.operations.restoreRunning")) : _.showError((Te == null ? void 0 : Te.message) || t("errors.networkError"));
        }
      }
    }
    async function _e(p) {
      if (window.confirm(t("admin.backup.actions.deleteConfirm")))
        try {
          await ae.backup.deleteBackup(p), _.showSuccess(t("admin.backup.actions.deleted")), await ie();
        } catch (x) {
          _.showError((x == null ? void 0 : x.message) || t("errors.networkError"));
        }
    }
    function Be(p) {
      switch (p) {
        case "completed":
          return "bg-zo-signal-100 text-zo-signal-700 dark:bg-zo-signal-900/30 dark:text-zo-signal-300";
        case "running":
          return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
        case "failed":
          return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
        default:
          return "bg-gray-100 text-gray-700 dark:bg-dark-800 dark:text-gray-300";
      }
    }
    function U(p) {
      return !p || p <= 0 ? "-" : p < 1024 ? `${p} B` : p < 1024 * 1024 ? `${(p / 1024).toFixed(1)} KB` : `${(p / (1024 * 1024)).toFixed(1)} MB`;
    }
    function V(p) {
      if (!p) return "-";
      const x = new Date(p);
      return Number.isNaN(x.getTime()) ? p : x.toLocaleString();
    }
    return wn(async () => {
      document.addEventListener("visibilitychange", De), await Promise.all([Ie(), Pe(), F(), ie()]);
      const p = ce.value.find((v) => v.status === "running");
      p && (ge.value = !0, ye(p.id));
      const x = ce.value.find((v) => v.restore_status === "running");
      x && (he.value = x.id, Fe(x.id));
    }), Bl(() => {
      se = !0, we(), fe(), document.removeEventListener("visibilitychange", De);
    }), (p, x) => (d(), c(K, null, [
      e("div", yu, [
        e("div", bu, [
          e("div", hu, [
            e("div", null, [
              e("h3", xu, n(a(t)("admin.backup.s3.title")), 1),
              e("p", fu, [
                q(n(a(t)("admin.backup.s3.descriptionPrefix")) + " ", 1),
                e("button", {
                  type: "button",
                  class: "text-primary-600 underline hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
                  onClick: x[0] || (x[0] = (v) => Oe.value = !0)
                }, "Cloudflare R2"),
                q(" " + n(a(t)("admin.backup.s3.descriptionSuffix")), 1)
              ])
            ])
          ]),
          e("div", ku, [
            e("div", null, [
              e("label", vu, n(a(t)("admin.backup.s3.endpoint")), 1),
              g(e("input", {
                "onUpdate:modelValue": x[1] || (x[1] = (v) => L.value.endpoint = v),
                class: "input w-full",
                placeholder: "https://<account_id>.r2.cloudflarestorage.com"
              }, null, 512), [
                [k, L.value.endpoint]
              ])
            ]),
            e("div", null, [
              e("label", wu, n(a(t)("admin.backup.s3.region")), 1),
              g(e("input", {
                "onUpdate:modelValue": x[2] || (x[2] = (v) => L.value.region = v),
                class: "input w-full",
                placeholder: "auto"
              }, null, 512), [
                [k, L.value.region]
              ])
            ]),
            e("div", null, [
              e("label", Cu, n(a(t)("admin.backup.s3.bucket")), 1),
              g(e("input", {
                "onUpdate:modelValue": x[3] || (x[3] = (v) => L.value.bucket = v),
                class: "input w-full"
              }, null, 512), [
                [k, L.value.bucket]
              ])
            ]),
            e("div", null, [
              e("label", Su, n(a(t)("admin.backup.s3.prefix")), 1),
              g(e("input", {
                "onUpdate:modelValue": x[4] || (x[4] = (v) => L.value.prefix = v),
                class: "input w-full",
                placeholder: "backups/"
              }, null, 512), [
                [k, L.value.prefix]
              ])
            ]),
            e("div", null, [
              e("label", Au, n(a(t)("admin.backup.s3.accessKeyId")), 1),
              g(e("input", {
                "onUpdate:modelValue": x[5] || (x[5] = (v) => L.value.access_key_id = v),
                class: "input w-full"
              }, null, 512), [
                [k, L.value.access_key_id]
              ])
            ]),
            e("div", null, [
              e("label", Tu, n(a(t)("admin.backup.s3.secretAccessKey")), 1),
              g(e("input", {
                "onUpdate:modelValue": x[6] || (x[6] = (v) => L.value.secret_access_key = v),
                type: "password",
                class: "input w-full",
                placeholder: N.value ? a(t)("admin.backup.s3.secretConfigured") : ""
              }, null, 8, Eu), [
                [k, L.value.secret_access_key]
              ])
            ]),
            e("label", Uu, [
              g(e("input", {
                "onUpdate:modelValue": x[7] || (x[7] = (v) => L.value.force_path_style = v),
                type: "checkbox"
              }, null, 512), [
                [tt, L.value.force_path_style]
              ]),
              e("span", null, n(a(t)("admin.backup.s3.forcePathStyle")), 1)
            ])
          ]),
          e("div", Vu, [
            e("button", {
              type: "button",
              class: "btn btn-secondary btn-sm",
              disabled: T.value,
              onClick: Y
            }, n(T.value ? a(t)("common.loading") : a(t)("admin.backup.s3.testConnection")), 9, Pu),
            e("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              disabled: R.value,
              onClick: Qe
            }, n(R.value ? a(t)("common.loading") : a(t)("common.save")), 9, $u)
          ])
        ]),
        e("div", Ru, [
          e("div", Lu, [
            e("div", null, [
              e("h3", Mu, n(a(t)("admin.backup.imageStorage.title")), 1),
              e("p", Du, n(a(t)("admin.backup.imageStorage.description")), 1)
            ]),
            e("label", Ou, [
              g(e("input", {
                "onUpdate:modelValue": x[8] || (x[8] = (v) => C.value.enabled = v),
                type: "checkbox"
              }, null, 512), [
                [tt, C.value.enabled]
              ]),
              e("span", null, n(a(t)("admin.backup.imageStorage.enabled")), 1)
            ])
          ]),
          e("label", Iu, [
            g(e("input", {
              "onUpdate:modelValue": x[9] || (x[9] = (v) => C.value.reuse_backup_s3 = v),
              type: "checkbox"
            }, null, 512), [
              [tt, C.value.reuse_backup_s3]
            ]),
            e("span", null, n(a(t)("admin.backup.imageStorage.reuseBackupS3")), 1)
          ]),
          e("div", zu, [
            e("div", null, [
              e("label", Nu, n(a(t)("admin.backup.imageStorage.bucket")), 1),
              g(e("input", {
                "onUpdate:modelValue": x[10] || (x[10] = (v) => C.value.bucket = v),
                class: "input w-full",
                placeholder: C.value.reuse_backup_s3 ? a(t)("admin.backup.imageStorage.bucketInherited") : ""
              }, null, 8, Fu), [
                [k, C.value.bucket]
              ])
            ]),
            e("div", null, [
              e("label", Hu, n(a(t)("admin.backup.imageStorage.prefix")), 1),
              g(e("input", {
                "onUpdate:modelValue": x[11] || (x[11] = (v) => C.value.prefix = v),
                class: "input w-full",
                placeholder: "images/"
              }, null, 512), [
                [k, C.value.prefix]
              ])
            ]),
            C.value.reuse_backup_s3 ? A("", !0) : (d(), c(K, { key: 0 }, [
              e("div", null, [
                e("label", Bu, n(a(t)("admin.backup.s3.endpoint")), 1),
                g(e("input", {
                  "onUpdate:modelValue": x[12] || (x[12] = (v) => C.value.endpoint = v),
                  class: "input w-full",
                  placeholder: "https://<account_id>.r2.cloudflarestorage.com"
                }, null, 512), [
                  [k, C.value.endpoint]
                ])
              ]),
              e("div", null, [
                e("label", ju, n(a(t)("admin.backup.s3.region")), 1),
                g(e("input", {
                  "onUpdate:modelValue": x[13] || (x[13] = (v) => C.value.region = v),
                  class: "input w-full",
                  placeholder: "auto"
                }, null, 512), [
                  [k, C.value.region]
                ])
              ]),
              e("div", null, [
                e("label", qu, n(a(t)("admin.backup.s3.accessKeyId")), 1),
                g(e("input", {
                  "onUpdate:modelValue": x[14] || (x[14] = (v) => C.value.access_key_id = v),
                  class: "input w-full"
                }, null, 512), [
                  [k, C.value.access_key_id]
                ])
              ]),
              e("div", null, [
                e("label", Ku, n(a(t)("admin.backup.s3.secretAccessKey")), 1),
                g(e("input", {
                  "onUpdate:modelValue": x[15] || (x[15] = (v) => C.value.secret_access_key = v),
                  type: "password",
                  class: "input w-full",
                  placeholder: M.value ? a(t)("admin.backup.s3.secretConfigured") : ""
                }, null, 8, Wu), [
                  [k, C.value.secret_access_key]
                ])
              ]),
              e("label", Gu, [
                g(e("input", {
                  "onUpdate:modelValue": x[16] || (x[16] = (v) => C.value.force_path_style = v),
                  type: "checkbox"
                }, null, 512), [
                  [tt, C.value.force_path_style]
                ]),
                e("span", null, n(a(t)("admin.backup.s3.forcePathStyle")), 1)
              ])
            ], 64)),
            e("div", null, [
              e("label", Yu, n(a(t)("admin.backup.imageStorage.publicBaseUrl")), 1),
              g(e("input", {
                "onUpdate:modelValue": x[17] || (x[17] = (v) => C.value.public_base_url = v),
                class: "input w-full",
                placeholder: a(t)("admin.backup.imageStorage.publicBaseUrlPlaceholder")
              }, null, 8, Qu), [
                [k, C.value.public_base_url]
              ])
            ]),
            e("div", null, [
              e("label", Xu, n(a(t)("admin.backup.imageStorage.presignExpiryHours")), 1),
              g(e("input", {
                "onUpdate:modelValue": x[18] || (x[18] = (v) => C.value.presign_expiry_hours = v),
                type: "number",
                min: "1",
                class: "input w-full"
              }, null, 512), [
                [
                  k,
                  C.value.presign_expiry_hours,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ]),
          e("div", Ju, [
            e("button", {
              type: "button",
              class: "btn btn-secondary btn-sm",
              disabled: Q.value,
              onClick: $
            }, n(Q.value ? a(t)("common.loading") : a(t)("admin.backup.s3.testConnection")), 9, Zu),
            e("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              disabled: B.value,
              onClick: nt
            }, n(B.value ? a(t)("common.loading") : a(t)("common.save")), 9, em)
          ])
        ]),
        e("div", tm, [
          e("div", am, [
            e("h3", nm, n(a(t)("admin.backup.schedule.title")), 1),
            e("p", sm, n(a(t)("admin.backup.schedule.description")), 1)
          ]),
          e("div", im, [
            e("label", om, [
              g(e("input", {
                "onUpdate:modelValue": x[19] || (x[19] = (v) => oe.value.enabled = v),
                type: "checkbox"
              }, null, 512), [
                [tt, oe.value.enabled]
              ]),
              e("span", null, n(a(t)("admin.backup.schedule.enabled")), 1)
            ]),
            e("div", null, [
              e("label", lm, n(a(t)("admin.backup.schedule.cronExpr")), 1),
              g(e("input", {
                "onUpdate:modelValue": x[20] || (x[20] = (v) => oe.value.cron_expr = v),
                class: "input w-full",
                placeholder: "0 2 * * *"
              }, null, 512), [
                [k, oe.value.cron_expr]
              ]),
              e("p", rm, n(a(t)("admin.backup.schedule.cronHint")), 1)
            ]),
            e("div", null, [
              e("label", dm, n(a(t)("admin.backup.schedule.retainDays")), 1),
              g(e("input", {
                "onUpdate:modelValue": x[21] || (x[21] = (v) => oe.value.retain_days = v),
                type: "number",
                min: "0",
                class: "input w-full"
              }, null, 512), [
                [
                  k,
                  oe.value.retain_days,
                  void 0,
                  { number: !0 }
                ]
              ]),
              e("p", cm, n(a(t)("admin.backup.schedule.retainDaysHint")), 1)
            ]),
            e("div", null, [
              e("label", um, n(a(t)("admin.backup.schedule.retainCount")), 1),
              g(e("input", {
                "onUpdate:modelValue": x[22] || (x[22] = (v) => oe.value.retain_count = v),
                type: "number",
                min: "0",
                class: "input w-full"
              }, null, 512), [
                [
                  k,
                  oe.value.retain_count,
                  void 0,
                  { number: !0 }
                ]
              ]),
              e("p", mm, n(a(t)("admin.backup.schedule.retainCountHint")), 1)
            ])
          ]),
          e("div", _m, [
            e("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              disabled: be.value,
              onClick: ue
            }, n(be.value ? a(t)("common.loading") : a(t)("common.save")), 9, pm)
          ])
        ]),
        e("div", gm, [
          e("div", ym, [
            e("div", null, [
              e("h3", bm, n(a(t)("admin.backup.operations.title")), 1),
              e("p", hm, n(a(t)("admin.backup.operations.description")), 1)
            ]),
            e("div", xm, [
              e("div", fm, [
                e("label", km, n(a(t)("admin.backup.operations.expireDays")), 1),
                g(e("input", {
                  "onUpdate:modelValue": x[23] || (x[23] = (v) => te.value = v),
                  type: "number",
                  min: "0",
                  class: "input w-20 text-xs"
                }, null, 512), [
                  [
                    k,
                    te.value,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              e("button", {
                type: "button",
                class: "btn btn-primary btn-sm",
                disabled: ge.value,
                onClick: Se
              }, n(ge.value ? a(t)("admin.backup.operations.backing") : a(t)("admin.backup.operations.createBackup")), 9, vm),
              e("button", {
                type: "button",
                class: "btn btn-secondary btn-sm",
                disabled: pe.value,
                onClick: ie
              }, n(pe.value ? a(t)("common.loading") : a(t)("common.refresh")), 9, wm)
            ])
          ]),
          e("div", Cm, [
            e("table", Sm, [
              e("thead", null, [
                e("tr", Am, [
                  x[28] || (x[28] = e("th", { class: "py-2 pr-4" }, "ID", -1)),
                  e("th", Tm, n(a(t)("admin.backup.columns.status")), 1),
                  e("th", Em, n(a(t)("admin.backup.columns.fileName")), 1),
                  e("th", Um, n(a(t)("admin.backup.columns.size")), 1),
                  e("th", Vm, n(a(t)("admin.backup.columns.parts")), 1),
                  e("th", Pm, n(a(t)("admin.backup.columns.expiresAt")), 1),
                  e("th", $m, n(a(t)("admin.backup.columns.triggeredBy")), 1),
                  e("th", Rm, n(a(t)("admin.backup.columns.startedAt")), 1),
                  e("th", Lm, n(a(t)("admin.backup.columns.actions")), 1)
                ])
              ]),
              e("tbody", null, [
                (d(!0), c(K, null, ee(ce.value, (v) => {
                  var Te;
                  return d(), c("tr", {
                    key: v.id,
                    class: "border-b border-gray-100 align-top dark:border-dark-800"
                  }, [
                    e("td", Mm, n(v.id), 1),
                    e("td", Dm, [
                      e("span", {
                        class: me(["rounded px-2 py-0.5 text-xs", Be(v.status)])
                      }, n(v.status === "running" && v.progress ? a(t)(`admin.backup.progress.${v.progress}`) : a(t)(`admin.backup.status.${v.status}`)), 3)
                    ]),
                    e("td", Om, n(v.file_name), 1),
                    e("td", Im, n(U(v.size_bytes)), 1),
                    e("td", zm, n(((Te = v.parts) == null ? void 0 : Te.length) || (v.status === "running" ? "-" : 1)), 1),
                    e("td", Nm, n(v.expires_at ? V(v.expires_at) : a(t)("admin.backup.neverExpire")), 1),
                    e("td", Fm, n(v.triggered_by === "scheduled" ? a(t)("admin.backup.trigger.scheduled") : a(t)("admin.backup.trigger.manual")), 1),
                    e("td", Hm, n(V(v.started_at)), 1),
                    e("td", Bm, [
                      e("div", jm, [
                        v.status === "completed" ? (d(), c("button", {
                          key: 0,
                          type: "button",
                          class: "btn btn-secondary btn-xs",
                          onClick: (dt) => it(v.id)
                        }, n(a(t)("admin.backup.actions.download")), 9, qm)) : A("", !0),
                        v.status === "completed" ? (d(), c("button", {
                          key: 1,
                          type: "button",
                          class: "btn btn-secondary btn-xs",
                          disabled: he.value === v.id,
                          onClick: (dt) => z(v.id)
                        }, n(he.value === v.id ? a(t)("common.loading") : a(t)("admin.backup.actions.restore")), 9, Km)) : A("", !0),
                        v.status !== "running" ? (d(), c("button", {
                          key: 2,
                          type: "button",
                          class: "btn btn-danger btn-xs",
                          onClick: (dt) => _e(v.id)
                        }, n(a(t)("common.delete")), 9, Wm)) : A("", !0)
                      ])
                    ])
                  ]);
                }), 128)),
                ce.value.length === 0 ? (d(), c("tr", Gm, [
                  e("td", Ym, n(a(t)("admin.backup.empty")), 1)
                ])) : A("", !0)
              ])
            ])
          ])
        ])
      ]),
      (d(), rt(qs, { to: "body" }, [
        w(wi, { name: "modal" }, {
          default: Me(() => [
            Oe.value ? (d(), c("div", {
              key: 0,
              class: "fixed inset-0 z-50 flex items-center justify-center p-4",
              onMousedown: x[27] || (x[27] = ma((v) => Oe.value = !1, ["self"]))
            }, [
              e("div", {
                class: "fixed inset-0 bg-black/50",
                onClick: x[24] || (x[24] = (v) => Oe.value = !1)
              }),
              e("div", Qm, [
                e("button", {
                  type: "button",
                  class: "absolute right-4 top-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200",
                  onClick: x[25] || (x[25] = (v) => Oe.value = !1)
                }, [...x[29] || (x[29] = [
                  e("svg", {
                    class: "h-5 w-5",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    e("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      d: "M6 18L18 6M6 6l12 12"
                    })
                  ], -1)
                ])]),
                e("h2", Xm, n(a(t)("admin.backup.r2Guide.title")), 1),
                e("p", Jm, n(a(t)("admin.backup.r2Guide.intro")), 1),
                e("div", Zm, [
                  e("h3", e_, [
                    x[30] || (x[30] = e("span", { class: "flex h-6 w-6 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300" }, "1", -1)),
                    q(" " + n(a(t)("admin.backup.r2Guide.step1.title")), 1)
                  ]),
                  e("ol", t_, [
                    e("li", null, n(a(t)("admin.backup.r2Guide.step1.line1")), 1),
                    e("li", null, n(a(t)("admin.backup.r2Guide.step1.line2")), 1),
                    e("li", null, n(a(t)("admin.backup.r2Guide.step1.line3")), 1)
                  ])
                ]),
                e("div", a_, [
                  e("h3", n_, [
                    x[31] || (x[31] = e("span", { class: "flex h-6 w-6 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300" }, "2", -1)),
                    q(" " + n(a(t)("admin.backup.r2Guide.step2.title")), 1)
                  ]),
                  e("ol", s_, [
                    e("li", null, n(a(t)("admin.backup.r2Guide.step2.line1")), 1),
                    e("li", null, n(a(t)("admin.backup.r2Guide.step2.line2")), 1),
                    e("li", null, n(a(t)("admin.backup.r2Guide.step2.line3")), 1),
                    e("li", null, n(a(t)("admin.backup.r2Guide.step2.line4")), 1)
                  ]),
                  e("div", i_, n(a(t)("admin.backup.r2Guide.step2.warning")), 1)
                ]),
                e("div", o_, [
                  e("h3", l_, [
                    x[32] || (x[32] = e("span", { class: "flex h-6 w-6 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300" }, "3", -1)),
                    q(" " + n(a(t)("admin.backup.r2Guide.step3.title")), 1)
                  ]),
                  e("p", r_, n(a(t)("admin.backup.r2Guide.step3.desc")), 1),
                  e("code", d_, "https://<" + n(a(t)("admin.backup.r2Guide.step3.accountId")) + ">.r2.cloudflarestorage.com", 1)
                ]),
                e("div", c_, [
                  e("h3", u_, [
                    x[33] || (x[33] = e("span", { class: "flex h-6 w-6 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300" }, "4", -1)),
                    q(" " + n(a(t)("admin.backup.r2Guide.step4.title")), 1)
                  ]),
                  e("div", m_, [
                    e("table", __, [
                      e("tbody", null, [
                        (d(!0), c(K, null, ee(at.value, (v, Te) => (d(), c("tr", {
                          key: Te,
                          class: "border-b border-gray-100 dark:border-dark-700 last:border-0"
                        }, [
                          e("td", p_, n(v.field), 1),
                          e("td", g_, [
                            e("code", y_, n(v.value), 1)
                          ])
                        ]))), 128))
                      ])
                    ])
                  ])
                ]),
                e("div", b_, n(a(t)("admin.backup.r2Guide.freeTier")), 1),
                e("div", h_, [
                  e("button", {
                    type: "button",
                    class: "btn btn-primary btn-sm",
                    onClick: x[26] || (x[26] = (v) => Oe.value = !1)
                  }, n(a(t)("common.close")), 1)
                ])
              ])
            ], 32)) : A("", !0)
          ]),
          _: 1
        })
      ])),
      (d(), rt(qs, { to: "body" }, [
        w(wi, { name: "modal" }, {
          default: Me(() => [
            J.value ? (d(), c("div", {
              key: 0,
              class: "fixed inset-0 z-50 flex items-center justify-center p-4",
              onMousedown: ma(O, ["self"])
            }, [
              e("div", {
                class: "fixed inset-0 bg-black/50",
                onClick: O
              }),
              e("div", x_, [
                e("button", {
                  type: "button",
                  class: "absolute right-4 top-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200",
                  "aria-label": a(t)("common.close"),
                  onClick: O
                }, [...x[34] || (x[34] = [
                  e("svg", {
                    class: "h-5 w-5",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    e("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      d: "M6 18L18 6M6 6l12 12"
                    })
                  ], -1)
                ])], 8, f_),
                e("h2", k_, n(a(t)("admin.backup.actions.downloadParts")), 1),
                e("p", v_, n(a(t)("admin.backup.actions.downloadPartsHint")), 1),
                e("div", w_, [
                  (d(!0), c(K, null, ee(X.value, (v) => (d(), c("div", {
                    key: v.index,
                    class: "flex items-center justify-between gap-3 rounded-lg border border-gray-200 px-3 py-2 dark:border-dark-600"
                  }, [
                    e("span", C_, [
                      q(n(a(t)("admin.backup.actions.partLabel", { index: v.index })) + " ", 1),
                      e("span", S_, n(U(v.size_bytes)), 1)
                    ]),
                    e("a", {
                      href: v.url,
                      class: "btn btn-secondary btn-xs",
                      rel: "noopener"
                    }, n(a(t)("admin.backup.actions.download")), 9, A_)
                  ]))), 128))
                ]),
                e("div", T_, [
                  e("button", {
                    type: "button",
                    class: "btn btn-primary btn-sm",
                    onClick: O
                  }, n(a(t)("common.close")), 1)
                ])
              ])
            ], 32)) : A("", !0)
          ]),
          _: 1
        })
      ])),
      w(Js, { controller: a(h) }, null, 8, ["controller"])
    ], 64));
  }
}), U_ = /* @__PURE__ */ pt(E_, [["__scopeId", "data-v-02e35a49"]]), V_ = { class: "card" }, P_ = { class: "flex flex-col gap-3 border-b border-gray-100 px-6 py-4 dark:border-dark-700 lg:flex-row lg:items-start lg:justify-between" }, $_ = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, R_ = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, L_ = { class: "flex flex-wrap gap-2" }, M_ = ["disabled"], D_ = ["disabled"], O_ = ["disabled"], I_ = { class: "space-y-6 p-6" }, z_ = {
  key: 0,
  class: "flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400"
}, N_ = { class: "grid grid-cols-1 gap-4 md:grid-cols-2" }, F_ = {
  class: "input-label",
  for: "email-template-event"
}, H_ = ["disabled"], B_ = ["value"], j_ = {
  class: "input-label",
  for: "email-template-locale"
}, q_ = ["disabled"], K_ = ["value"], W_ = {
  key: 0,
  class: "rounded-lg border border-primary-100 bg-primary-50/70 p-4 dark:border-primary-900/50 dark:bg-primary-950/20"
}, G_ = { class: "flex flex-wrap items-center gap-2" }, Y_ = { class: "text-sm font-semibold text-gray-900 dark:text-white" }, Q_ = { class: "rounded-full bg-white px-2.5 py-1 text-xs font-medium text-gray-600 shadow-sm ring-1 ring-gray-200 dark:bg-dark-800 dark:text-gray-300 dark:ring-dark-600" }, X_ = { class: "mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300" }, J_ = {
  key: 0,
  class: "mt-1 text-xs text-gray-500 dark:text-gray-400"
}, Z_ = {
  key: 1,
  class: "rounded-lg border border-zo-alert-200 bg-zo-alert-50 p-4 text-sm text-zo-alert-700 dark:border-zo-alert-800 dark:bg-zo-alert-900/20 dark:text-zo-alert-300"
}, ep = {
  key: 2,
  class: "grid grid-cols-1 gap-6 xl:grid-cols-2"
}, tp = { class: "space-y-4" }, ap = {
  class: "input-label",
  for: "email-template-subject"
}, np = ["disabled", "placeholder"], sp = {
  class: "input-label",
  for: "email-template-html"
}, ip = ["disabled", "placeholder"], op = { class: "rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-dark-700 dark:bg-dark-800/60" }, lp = { class: "text-sm font-medium text-gray-900 dark:text-white" }, rp = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, dp = { class: "mt-3 flex flex-wrap gap-2" }, cp = ["onClick"], up = { class: "space-y-4" }, mp = { class: "rounded-lg border border-gray-200 bg-white dark:border-dark-700 dark:bg-dark-800" }, _p = { class: "flex items-center justify-between border-b border-gray-100 px-4 py-3 dark:border-dark-700" }, pp = { class: "text-sm font-medium text-gray-900 dark:text-white" }, gp = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, yp = {
  key: 0,
  class: "rounded-full bg-primary-50 px-2.5 py-1 text-xs font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
}, bp = { class: "bg-gray-100 p-3 dark:bg-dark-900" }, hp = ["srcdoc", "title"], xp = { class: "text-xs text-gray-500 dark:text-gray-400" }, fp = /* @__PURE__ */ wt({
  __name: "EmailTemplateEditor",
  setup(u) {
    const { t, locale: _ } = Ut(), h = Xs(), E = [
      "{{site_name}}",
      "{{recipient_name}}",
      "{{recipient_email}}",
      "{{verification_code}}",
      "{{expires_in_minutes}}",
      "{{reset_url}}",
      "{{subscription_group}}",
      "{{subscription_days}}",
      "{{expiry_time}}",
      "{{days_remaining}}",
      "{{current_balance}}",
      "{{threshold}}",
      "{{recharge_url}}",
      "{{recharge_amount}}",
      "{{order_id}}",
      "{{unsubscribe_url}}",
      "{{account_id}}",
      "{{account_name}}",
      "{{platform}}",
      "{{quota_dimension}}",
      "{{quota_used}}",
      "{{quota_limit}}",
      "{{quota_remaining}}",
      "{{quota_threshold}}",
      "{{triggered_at}}",
      "{{group_name}}",
      "{{moderation_category}}",
      "{{moderation_score}}",
      "{{violation_count}}",
      "{{ban_threshold}}",
      "{{rule_name}}",
      "{{severity}}",
      "{{alert_status}}",
      "{{metric_type}}",
      "{{operator}}",
      "{{metric_value}}",
      "{{threshold_value}}",
      "{{alert_description}}",
      "{{report_name}}",
      "{{report_type}}",
      "{{report_start_time}}",
      "{{report_end_time}}",
      "{{report_summary_display}}",
      "{{report_detail_display}}",
      "{{report_total_requests}}",
      "{{report_success_count}}",
      "{{report_sla_error_count}}",
      "{{report_business_limited_count}}",
      "{{report_sla}}",
      "{{report_error_rate}}",
      "{{report_upstream_error_rate}}",
      "{{report_upstream_error_count_excl_429_529}}",
      "{{report_upstream_429_count}}",
      "{{report_upstream_529_count}}",
      "{{report_latency_p50}}",
      "{{report_latency_p99}}",
      "{{report_ttft_p50}}",
      "{{report_ttft_p99}}",
      "{{report_tokens}}",
      "{{report_qps_current}}",
      "{{report_qps_peak}}",
      "{{report_qps_avg}}",
      "{{report_tps_current}}",
      "{{report_tps_peak}}",
      "{{report_tps_avg}}",
      "{{report_html}}"
    ], L = D(!0), N = D(!1), R = D(!1), T = D(!1), C = D(!1), M = D([]), B = D([]), Q = D(""), oe = D(""), be = D(""), ce = D(""), pe = D(!1), ge = D([]), he = D(""), te = D(""), X = D(!1);
    function J(O, z) {
      return _.value.toLowerCase().startsWith("zh") ? O : z;
    }
    const Z = {
      "auth.verify_code": {
        label: "邮箱验证码",
        timing: "注册、绑定邮箱、OAuth 补全邮箱或 TOTP 邮箱校验时发送。",
        categoryLabel: "认证安全"
      },
      "auth.password_reset": {
        label: "密码重置",
        timing: "用户请求密码重置链接时发送。",
        categoryLabel: "认证安全"
      },
      "notification_email.verify_code": {
        label: "通知邮箱验证码",
        timing: "用户添加并验证额外通知邮箱时发送。",
        categoryLabel: "认证安全"
      },
      "subscription.purchase_success": {
        label: "订阅开通成功",
        timing: "订阅订单完成支付并成功开通或续期后发送。",
        categoryLabel: "订阅"
      },
      "subscription.expiry_reminder": {
        label: "订阅到期提醒",
        timing: "后台任务在订阅仍有效且距离到期剩余 7 天、3 天、1 天时各发送一次，可通过邮件设置中的开关关闭。",
        categoryLabel: "订阅"
      },
      "balance.low": {
        label: "余额不足提醒",
        timing: "用户余额低于全局或个人配置的提醒阈值时发送。",
        categoryLabel: "计费"
      },
      "balance.recharge_success": {
        label: "余额充值成功",
        timing: "余额充值订单支付完成并入账后发送。",
        categoryLabel: "计费"
      },
      "account.quota_alert": {
        label: "账号限额告警",
        timing: "上游账号的用量达到配置的额度告警阈值时发送给管理员通知邮箱。",
        categoryLabel: "管理告警"
      },
      "content_moderation.violation_notice": {
        label: "内容审计违规提醒",
        timing: "用户请求命中内容审计或风控规则、但尚未被禁用时发送。",
        categoryLabel: "风控"
      },
      "content_moderation.account_disabled": {
        label: "内容审计禁用账号",
        timing: "内容审计违规次数达到封禁阈值并自动禁用用户账号时发送。",
        categoryLabel: "风控"
      },
      "ops.alert": {
        label: "运维告警",
        timing: "运维监控规则触发告警并满足邮件通知配置时发送给运维收件人。",
        categoryLabel: "运维"
      },
      "ops.scheduled_report": {
        label: "运维定时报表",
        timing: "运维日报、周报、错误摘要或账号健康报表到达配置的发送时间时发送；日报和周报的完整指标均可在模板中编辑。",
        categoryLabel: "运维"
      }
    }, re = {
      "auth.verify_code": {
        label: "Email Verification Code",
        timing: "Sent for registration, email binding, OAuth pending email completion, or TOTP email verification.",
        categoryLabel: "Auth"
      },
      "auth.password_reset": {
        label: "Password Reset",
        timing: "Sent when a user requests a password reset link.",
        categoryLabel: "Auth"
      },
      "notification_email.verify_code": {
        label: "Notification Email Verification",
        timing: "Sent when a user adds and verifies an extra notification email address.",
        categoryLabel: "Auth"
      },
      "subscription.purchase_success": {
        label: "Subscription Activated",
        timing: "Sent after a subscription order is paid and the subscription is activated or extended.",
        categoryLabel: "Subscription"
      },
      "subscription.expiry_reminder": {
        label: "Subscription Expiry Reminder",
        timing: "Sent by the background job when an active subscription has 7, 3, or 1 day remaining. It can be disabled in Email settings.",
        categoryLabel: "Subscription"
      },
      "balance.low": {
        label: "Low Balance Alert",
        timing: "Sent when a user's balance drops below the global or personal reminder threshold.",
        categoryLabel: "Billing"
      },
      "balance.recharge_success": {
        label: "Balance Recharge Success",
        timing: "Sent after a balance recharge order is paid and credited.",
        categoryLabel: "Billing"
      },
      "account.quota_alert": {
        label: "Account Quota Alert",
        timing: "Sent to admin notification emails when an upstream account reaches the configured quota alert threshold.",
        categoryLabel: "Admin"
      },
      "content_moderation.violation_notice": {
        label: "Risk Control Violation Notice",
        timing: "Sent when a user request triggers content moderation or risk-control rules but the account is not disabled yet.",
        categoryLabel: "Risk Control"
      },
      "content_moderation.account_disabled": {
        label: "Risk Control Account Disabled",
        timing: "Sent when content moderation reaches the ban threshold and automatically disables the user account.",
        categoryLabel: "Risk Control"
      },
      "ops.alert": {
        label: "Ops Alert",
        timing: "Sent to ops recipients when an ops monitoring rule fires and email notification settings allow it.",
        categoryLabel: "Ops"
      },
      "ops.scheduled_report": {
        label: "Ops Scheduled Report",
        timing: "Sent when a configured daily, weekly, error digest, or account health report reaches its scheduled send time. Every daily and weekly summary metric is editable in this template.",
        categoryLabel: "Ops"
      }
    };
    function se(O) {
      return typeof O == "string" ? { value: O } : O;
    }
    function xe(O) {
      if (!O) return null;
      const z = (_.value.toLowerCase().startsWith("zh") ? Z : re)[O.value], _e = (z == null ? void 0 : z.label) || O.label || O.value, Be = (z == null ? void 0 : z.timing) || O.description || "", U = (z == null ? void 0 : z.categoryLabel) || we(O.category || "");
      return {
        label: _e,
        timing: Be,
        categoryLabel: U,
        optional: O.optional === !0
      };
    }
    function ye(O) {
      const z = xe(O);
      return z ? z.label : O.label || O.value;
    }
    function we(O) {
      const z = O.trim().toLowerCase();
      if (!z) return J("通知", "Notification");
      const Be = {
        auth: { zh: "认证安全", en: "Auth" },
        subscription: { zh: "订阅", en: "Subscription" },
        billing: { zh: "计费", en: "Billing" },
        admin: { zh: "管理告警", en: "Admin" },
        risk_control: { zh: "风控", en: "Risk Control" },
        ops: { zh: "运维", en: "Ops" }
      }[z];
      return Be ? J(Be.zh, Be.en) : O;
    }
    const Fe = W(() => M.value.find((O) => O.value === Q.value) || null), fe = W(() => xe(Fe.value)), De = W(() => {
      var O;
      return ((O = Fe.value) == null ? void 0 : O.description) || "";
    }), Oe = W(() => {
      const O = ge.value.length ? ge.value : E;
      return Array.from(
        new Set(
          O.map((z) => at(z)).filter((z) => z.length > 0)
        )
      );
    });
    function at(O) {
      const z = O.trim();
      return z ? z.startsWith("{{") && z.endsWith("}}") ? z : `{{${z}}}` : "";
    }
    const Ie = W(
      () => !!(Q.value && oe.value) && be.value.trim().length > 0 && ce.value.trim().length > 0
    ), Qe = W(
      () => !!(Q.value && oe.value) && ce.value.trim().length > 0
    );
    function Pe(O) {
      const z = O.toLowerCase();
      return z === "zh" || z.startsWith("zh-") ? t("admin.settings.emailTemplates.localeZh") : z === "en" || z.startsWith("en-") ? t("admin.settings.emailTemplates.localeEn") : O;
    }
    function nt(O) {
      const z = _.value.toLowerCase(), _e = O.find(
        (V) => V.toLowerCase() === z
      );
      if (_e) return _e;
      const Be = z.split("-")[0], U = O.find(
        (V) => V.toLowerCase().split("-")[0] === Be
      );
      return U || O[0] || "";
    }
    function $(O) {
      be.value = O.subject, ce.value = O.html, pe.value = O.is_custom === !0, ge.value = O.placeholders || [];
    }
    async function Y() {
      if (!(!Q.value || !oe.value)) {
        N.value = !0;
        try {
          const O = await ae.settings.getEmailTemplate(
            Q.value,
            oe.value
          );
          $(O), await ie();
        } catch (O) {
          h.showError(st(O, t("common.error")));
        } finally {
          N.value = !1;
        }
      }
    }
    async function F() {
      var O;
      L.value = !0;
      try {
        const z = await ae.settings.getEmailTemplates();
        M.value = z.events.map(se), B.value = z.locales, ge.value = z.placeholders || [], X.value = !0, Q.value = ((O = M.value[0]) == null ? void 0 : O.value) || "", oe.value = nt(z.locales), await Y(), X.value = !1;
      } catch (z) {
        X.value = !1, h.showError(st(z, t("common.error")));
      } finally {
        L.value = !1;
      }
    }
    async function ue() {
      if (!Ie.value) {
        h.showError(t("admin.settings.emailTemplates.validationRequired"));
        return;
      }
      R.value = !0;
      try {
        const O = await ae.settings.updateEmailTemplate(
          Q.value,
          oe.value,
          {
            subject: be.value,
            html: ce.value
          }
        );
        $(O), await ie(), h.showSuccess(t("admin.settings.emailTemplates.saveSuccess"));
      } catch (O) {
        h.showError(st(O, t("common.error")));
      } finally {
        R.value = !1;
      }
    }
    async function ie() {
      if (!Qe.value) {
        he.value = "", te.value = "";
        return;
      }
      T.value = !0;
      try {
        const O = await ae.settings.previewEmailTemplate({
          event: Q.value,
          locale: oe.value,
          subject: be.value,
          html: ce.value
        });
        he.value = O.subject, te.value = O.html;
      } catch (O) {
        h.showError(st(O, t("common.error")));
      } finally {
        T.value = !1;
      }
    }
    async function Se() {
      if (!(!Q.value || !oe.value) && window.confirm(t("admin.settings.emailTemplates.restoreConfirm"))) {
        C.value = !0;
        try {
          const O = await ae.settings.restoreOfficialEmailTemplate(
            Q.value,
            oe.value
          );
          $(O), await ie(), h.showSuccess(t("admin.settings.emailTemplates.restoreSuccess"));
        } catch (O) {
          h.showError(st(O, t("common.error")));
        } finally {
          C.value = !1;
        }
      }
    }
    async function it(O) {
      try {
        await navigator.clipboard.writeText(O), h.showSuccess(t("admin.settings.emailTemplates.placeholderCopied"));
      } catch {
        h.showError(t("common.error"));
      }
    }
    return ss([Q, oe], ([O, z], [_e, Be]) => {
      X.value || !O || !z || O === _e && z === Be || Y();
    }), wn(() => {
      F();
    }), (O, z) => (d(), c("div", V_, [
      e("div", P_, [
        e("div", null, [
          e("h2", $_, n(a(t)("admin.settings.emailTemplates.title")), 1),
          e("p", R_, n(a(t)("admin.settings.emailTemplates.description")), 1)
        ]),
        e("div", L_, [
          e("button", {
            type: "button",
            class: "btn btn-secondary btn-sm",
            disabled: N.value || T.value || !Qe.value,
            onClick: ie
          }, n(T.value ? a(t)("admin.settings.emailTemplates.previewing") : a(t)("admin.settings.emailTemplates.preview")), 9, M_),
          e("button", {
            type: "button",
            class: "btn btn-secondary btn-sm",
            disabled: N.value || C.value || !Q.value || !oe.value,
            onClick: Se
          }, n(C.value ? a(t)("admin.settings.emailTemplates.restoring") : a(t)("admin.settings.emailTemplates.restoreOfficial")), 9, D_),
          e("button", {
            type: "button",
            class: "btn btn-primary btn-sm",
            disabled: N.value || R.value || !Ie.value,
            onClick: ue
          }, n(R.value ? a(t)("admin.settings.emailTemplates.saving") : a(t)("admin.settings.emailTemplates.save")), 9, O_)
        ])
      ]),
      e("div", I_, [
        L.value ? (d(), c("div", z_, [
          z[4] || (z[4] = e("span", { class: "h-4 w-4 animate-spin rounded-full border-b-2 border-primary-600" }, null, -1)),
          q(" " + n(a(t)("common.loading")), 1)
        ])) : (d(), c(K, { key: 1 }, [
          e("div", N_, [
            e("div", null, [
              e("label", F_, n(a(t)("admin.settings.emailTemplates.event")), 1),
              g(e("select", {
                id: "email-template-event",
                "onUpdate:modelValue": z[0] || (z[0] = (_e) => Q.value = _e),
                class: "input",
                disabled: N.value || M.value.length === 0
              }, [
                (d(!0), c(K, null, ee(M.value, (_e) => (d(), c("option", {
                  key: _e.value,
                  value: _e.value
                }, n(ye(_e)), 9, B_))), 128))
              ], 8, H_), [
                [vt, Q.value]
              ])
            ]),
            e("div", null, [
              e("label", j_, n(a(t)("admin.settings.emailTemplates.locale")), 1),
              g(e("select", {
                id: "email-template-locale",
                "onUpdate:modelValue": z[1] || (z[1] = (_e) => oe.value = _e),
                class: "input",
                disabled: N.value || B.value.length === 0
              }, [
                (d(!0), c(K, null, ee(B.value, (_e) => (d(), c("option", {
                  key: _e,
                  value: _e
                }, n(Pe(_e)), 9, K_))), 128))
              ], 8, q_), [
                [vt, oe.value]
              ])
            ])
          ]),
          fe.value ? (d(), c("div", W_, [
            e("div", G_, [
              e("div", Y_, n(fe.value.label), 1),
              e("span", Q_, n(fe.value.categoryLabel), 1),
              e("span", {
                class: me([
                  "rounded-full px-2.5 py-1 text-xs font-medium",
                  fe.value.optional ? "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900/30 dark:text-zo-alert-300" : "bg-zo-signal-100 text-zo-signal-800 dark:bg-zo-signal-900/30 dark:text-zo-signal-300"
                ])
              }, n(fe.value.optional ? J("可退订通知", "Optional") : J("事务邮件", "Transactional")), 3)
            ]),
            e("p", X_, n(fe.value.timing), 1),
            De.value ? (d(), c("p", J_, n(De.value), 1)) : A("", !0)
          ])) : A("", !0),
          !M.value.length || !B.value.length ? (d(), c("div", Z_, n(a(t)("admin.settings.emailTemplates.empty")), 1)) : (d(), c("div", ep, [
            e("div", tp, [
              e("div", null, [
                e("label", ap, n(a(t)("admin.settings.emailTemplates.subject")), 1),
                g(e("input", {
                  id: "email-template-subject",
                  "onUpdate:modelValue": z[2] || (z[2] = (_e) => be.value = _e),
                  type: "text",
                  class: "input",
                  disabled: N.value,
                  placeholder: a(t)("admin.settings.emailTemplates.subjectPlaceholder")
                }, null, 8, np), [
                  [k, be.value]
                ])
              ]),
              e("div", null, [
                e("label", sp, n(a(t)("admin.settings.emailTemplates.html")), 1),
                g(e("textarea", {
                  id: "email-template-html",
                  "onUpdate:modelValue": z[3] || (z[3] = (_e) => ce.value = _e),
                  rows: "18",
                  class: "input min-h-[28rem] resize-y font-mono text-sm leading-6",
                  disabled: N.value,
                  placeholder: a(t)("admin.settings.emailTemplates.htmlPlaceholder")
                }, null, 8, ip), [
                  [k, ce.value]
                ])
              ]),
              e("div", op, [
                e("div", lp, n(a(t)("admin.settings.emailTemplates.placeholders")), 1),
                e("p", rp, n(a(t)("admin.settings.emailTemplates.placeholdersHelp")), 1),
                e("div", dp, [
                  (d(!0), c(K, null, ee(Oe.value, (_e) => (d(), c("button", {
                    key: _e,
                    type: "button",
                    class: "rounded-full border border-gray-200 bg-white px-3 py-1 font-mono text-xs text-gray-700 transition-colors hover:border-primary-300 hover:text-primary-600 dark:border-dark-600 dark:bg-dark-700 dark:text-gray-200 dark:hover:border-primary-500 dark:hover:text-primary-300",
                    onClick: (Be) => it(_e)
                  }, n(_e), 9, cp))), 128))
                ])
              ])
            ]),
            e("div", up, [
              e("div", mp, [
                e("div", _p, [
                  e("div", null, [
                    e("div", pp, n(a(t)("admin.settings.emailTemplates.livePreview")), 1),
                    e("div", gp, n(he.value || a(t)("admin.settings.emailTemplates.noPreview")), 1)
                  ]),
                  pe.value ? (d(), c("span", yp, n(a(t)("admin.settings.emailTemplates.customized")), 1)) : A("", !0)
                ]),
                e("div", bp, [
                  e("iframe", {
                    class: "h-[36rem] w-full rounded-md border border-gray-200 bg-white dark:border-dark-700",
                    sandbox: "",
                    srcdoc: te.value,
                    title: a(t)("admin.settings.emailTemplates.livePreview")
                  }, null, 8, hp)
                ])
              ]),
              e("p", xp, n(a(t)("admin.settings.emailTemplates.previewSecurityHint")), 1)
            ])
          ]))
        ], 64))
      ])
    ]));
  }
}), Yi = 20, bo = 1e3, kp = 1e-9;
function ho(u, t = 2) {
  if (!Number.isFinite(u)) return 0;
  const _ = 10 ** t, h = Number((Number(u.toPrecision(15)) * _).toPrecision(15)), E = Math.round(Math.abs(h)) / _;
  return h < 0 ? -E : E;
}
function xo(u) {
  return Math.abs(ho(u) - u) < kp;
}
function fo(u) {
  return String(u ?? "").trim().toLowerCase() === "discount" ? "discount" : "bonus";
}
function ns(u) {
  return typeof u == "number" && Number.isFinite(u) && u >= 0 && xo(u);
}
function ko(u) {
  return typeof u == "number" && Number.isFinite(u) && u >= 0 && u <= bo && xo(u);
}
function Qi(u, t) {
  return ko(u) ? t !== "discount" || u < 100 : !1;
}
function Ys(u) {
  return ho(u).toFixed(2);
}
function vo(u) {
  const t = /* @__PURE__ */ new Set(), _ = [];
  for (const h of u) {
    const E = h.min_amount, L = h.bonus_percent;
    if (!ns(E) || !ko(L)) continue;
    const N = Ys(E);
    t.has(N) || (t.add(N), _.push({ min_amount: E, bonus_percent: L }));
  }
  return _.sort((h, E) => h.min_amount - E.min_amount), _;
}
function vp(u) {
  if (!Array.isArray(u)) return [];
  const t = [];
  for (const _ of u) {
    if (!_ || typeof _ != "object") continue;
    const h = _;
    t.push({
      min_amount: h.min_amount === null || h.min_amount === void 0 || h.min_amount === "" ? NaN : Number(h.min_amount),
      bonus_percent: h.bonus_percent === null || h.bonus_percent === void 0 || h.bonus_percent === "" ? NaN : Number(h.bonus_percent)
    });
  }
  return vo(t);
}
function wo(u) {
  return Array.isArray(u) ? vo(
    u.map((t) => ({
      min_amount: (t == null ? void 0 : t.min_amount) === null || (t == null ? void 0 : t.min_amount) === void 0 ? NaN : Number(t.min_amount),
      bonus_percent: (t == null ? void 0 : t.bonus_percent) === null || (t == null ? void 0 : t.bonus_percent) === void 0 ? NaN : Number(t.bonus_percent)
    }))
  ) : [];
}
function wp(u, t) {
  var E;
  const _ = (E = u[t]) == null ? void 0 : E.min_amount;
  if (!ns(_)) return !1;
  const h = Ys(_);
  return u.some((L, N) => N !== t && ns(L.min_amount) && Ys(L.min_amount) === h);
}
function Cp(u) {
  const t = [...u].sort((h, E) => h.min_amount - E.min_amount), _ = [];
  return t.length === 0 || (t[0].min_amount > 0 && _.push({ from: 0, to: t[0].min_amount, percent: 0 }), t.forEach((h, E) => {
    var L;
    _.push({ from: h.min_amount, to: ((L = t[E + 1]) == null ? void 0 : L.min_amount) ?? null, percent: h.bonus_percent });
  })), _;
}
function Hs(u) {
  return Number.isFinite(u) ? String(Number(u.toFixed(2))) : "0";
}
const Sp = {
  class: "card",
  "data-testid": "recharge-bonus-tier-editor"
}, Ap = { class: "border-b border-gray-100 px-4 py-3 dark:border-dark-700" }, Tp = { class: "flex items-center justify-between gap-3" }, Ep = { class: "min-w-0" }, Up = { class: "text-base font-semibold text-gray-900 dark:text-white" }, Vp = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, Pp = ["disabled"], $p = { class: "space-y-4 p-4" }, Rp = { class: "flex flex-wrap items-center gap-x-3 gap-y-2" }, Lp = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Mp = {
  class: "inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-dark-600 dark:bg-dark-800",
  role: "group"
}, Dp = ["aria-pressed", "data-testid", "onClick"], Op = { class: "text-xs text-gray-400 dark:text-gray-500" }, Ip = {
  key: 0,
  class: "rounded-xl border border-dashed border-gray-300 px-4 py-3 text-sm text-gray-500 dark:border-dark-600 dark:text-gray-400"
}, zp = {
  key: 1,
  class: "overflow-hidden rounded-xl border border-gray-200 dark:border-dark-600"
}, Np = { class: "grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_2rem] items-center gap-3 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-500 dark:bg-dark-800 dark:text-gray-400" }, Fp = { class: "divide-y divide-gray-100 dark:divide-dark-700" }, Hp = ["value", "onInput"], Bp = { class: "relative" }, jp = ["value", "max", "onInput"], qp = ["title", "onClick"], Kp = {
  key: 0,
  class: "col-span-3 -mt-1 text-xs text-red-600 dark:text-red-400",
  "data-testid": "recharge-bonus-tier-error"
}, Wp = {
  key: 1,
  class: "col-span-3 -mt-1 text-xs text-gray-400 dark:text-gray-500",
  "data-testid": "recharge-bonus-tier-incomplete"
}, Gp = {
  key: 2,
  class: "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400",
  "data-testid": "recharge-bonus-tier-preview"
}, Yp = { class: "font-medium text-gray-700 dark:text-gray-300" }, Qp = { class: "border-t border-gray-100 pt-4 dark:border-dark-700" }, Xp = { class: "input-label" }, Jp = ["value", "placeholder"], Zp = { class: "mt-1 text-xs text-gray-400" }, eg = /* @__PURE__ */ wt({
  __name: "RechargeBonusTierEditor",
  props: {
    modelValue: {},
    mode: {},
    notice: {}
  },
  emits: ["update:modelValue", "update:mode", "update:notice"],
  setup(u, { emit: t }) {
    const { t: _ } = Ut(), h = u, E = t, L = W(() => h.modelValue ?? []), N = W(() => fo(h.mode)), R = W(() => [
      { value: "bonus", label: _("admin.settings.payment.rechargeBonus.modeBonus") },
      { value: "discount", label: _("admin.settings.payment.rechargeBonus.modeDiscount") }
    ]), T = W(() => Cp(wo(L.value)));
    function C(te) {
      te !== N.value && E("update:mode", te);
    }
    function M() {
      return L.value.map((te) => ({ min_amount: te.min_amount, bonus_percent: te.bonus_percent }));
    }
    function B() {
      L.value.length >= Yi || E("update:modelValue", [...M(), { min_amount: null, bonus_percent: null }]);
    }
    function Q(te) {
      const X = M();
      X.splice(te, 1), E("update:modelValue", X);
    }
    function oe(te) {
      const X = te.target.value;
      if (X === "") return null;
      const J = Number(X);
      return Number.isFinite(J) ? J : null;
    }
    function be(te, X) {
      const J = M();
      J[te].min_amount = oe(X), E("update:modelValue", J);
    }
    function ce(te, X) {
      const J = M();
      J[te].bonus_percent = oe(X), E("update:modelValue", J);
    }
    function pe(te) {
      const X = L.value[te];
      return X ? X.min_amount !== null && !ns(X.min_amount) ? "invalidMinAmount" : X.bonus_percent !== null && !Qi(X.bonus_percent, N.value) ? N.value === "discount" && Qi(X.bonus_percent, "bonus") ? "invalidDiscountPercent" : "invalidPercent" : wp(L.value, te) ? "duplicateMinAmount" : "" : "";
    }
    function ge(te) {
      const X = L.value[te];
      return !!X && (X.min_amount === null || X.bonus_percent === null);
    }
    function he(te) {
      const X = Hs(te.from), J = Hs(te.percent), Z = N.value === "discount";
      if (te.to === null)
        return te.percent <= 0 ? _("admin.settings.payment.rechargeBonus.previewOpenNone", { from: X }) : Z ? _("admin.settings.payment.rechargeBonus.previewOpenDiscount", { from: X, percent: J }) : _("admin.settings.payment.rechargeBonus.previewOpen", { from: X, percent: J });
      const re = Hs(te.to);
      return te.percent <= 0 ? _("admin.settings.payment.rechargeBonus.previewRangeNone", { from: X, to: re }) : Z ? _("admin.settings.payment.rechargeBonus.previewRangeDiscount", { from: X, to: re, percent: J }) : _("admin.settings.payment.rechargeBonus.previewRange", { from: X, to: re, percent: J });
    }
    return (te, X) => (d(), c("div", Sp, [
      e("div", Ap, [
        e("div", Tp, [
          e("div", Ep, [
            e("h2", Up, n(a(_)("admin.settings.payment.rechargeBonus.label")), 1),
            e("p", Vp, n(a(_)("admin.settings.payment.rechargeBonus.hint")), 1)
          ]),
          e("button", {
            type: "button",
            class: "btn btn-primary btn-sm shrink-0",
            disabled: L.value.length >= a(Yi),
            "data-testid": "recharge-bonus-tier-add",
            onClick: B
          }, [
            w(ve, {
              name: "plus",
              size: "sm",
              class: "mr-1"
            }),
            q(" " + n(a(_)("admin.settings.payment.rechargeBonus.addTier")), 1)
          ], 8, Pp)
        ])
      ]),
      e("div", $p, [
        e("div", Rp, [
          e("span", Lp, n(a(_)("admin.settings.payment.rechargeBonus.modeLabel")), 1),
          e("div", Mp, [
            (d(!0), c(K, null, ee(R.value, (J) => (d(), c("button", {
              key: J.value,
              type: "button",
              class: me([
                "rounded-md px-3 py-1 text-sm font-medium transition-colors",
                N.value === J.value ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              ]),
              "aria-pressed": N.value === J.value,
              "data-testid": `recharge-bonus-mode-${J.value}`,
              onClick: (Z) => C(J.value)
            }, n(J.label), 11, Dp))), 128))
          ]),
          e("span", Op, n(N.value === "discount" ? a(_)("admin.settings.payment.rechargeBonus.modeDiscountHint") : a(_)("admin.settings.payment.rechargeBonus.modeBonusHint")), 1)
        ]),
        L.value.length === 0 ? (d(), c("div", Ip, n(a(_)("admin.settings.payment.rechargeBonus.empty")), 1)) : (d(), c("div", zp, [
          e("div", Np, [
            e("span", null, n(a(_)("admin.settings.payment.rechargeBonus.minAmountLabel")), 1),
            e("span", null, n(N.value === "discount" ? a(_)("admin.settings.payment.rechargeBonus.percentLabelDiscount") : a(_)("admin.settings.payment.rechargeBonus.percentLabel")), 1),
            X[1] || (X[1] = e("span", null, null, -1))
          ]),
          e("div", Fp, [
            (d(!0), c(K, null, ee(L.value, (J, Z) => (d(), c("div", {
              key: Z,
              class: "grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_2rem] items-center gap-3 px-3 py-2",
              "data-testid": "recharge-bonus-tier-row"
            }, [
              e("input", {
                value: J.min_amount ?? "",
                type: "number",
                step: "0.01",
                min: "0",
                class: "input py-2",
                placeholder: "100",
                "data-testid": "recharge-bonus-tier-min-input",
                onInput: (re) => be(Z, re)
              }, null, 40, Hp),
              e("div", Bp, [
                e("input", {
                  value: J.bonus_percent ?? "",
                  type: "number",
                  step: "0.01",
                  min: "0",
                  max: N.value === "discount" ? 99.99 : a(bo),
                  class: me(["input py-2", N.value === "discount" ? "pr-16" : "pr-8"]),
                  placeholder: "20",
                  "data-testid": "recharge-bonus-tier-percent-input",
                  onInput: (re) => ce(Z, re)
                }, null, 42, jp),
                e("span", {
                  class: me(["pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-xs font-medium", N.value === "discount" ? "text-red-600 dark:text-red-400" : "text-gray-400"])
                }, n(N.value === "discount" ? "% OFF" : "%"), 3)
              ]),
              e("button", {
                type: "button",
                class: "flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-dark-700 dark:hover:text-red-400",
                title: a(_)("admin.settings.payment.rechargeBonus.removeTier"),
                "data-testid": "recharge-bonus-tier-remove",
                onClick: (re) => Q(Z)
              }, [
                w(ve, {
                  name: "x",
                  size: "sm"
                })
              ], 8, qp),
              pe(Z) ? (d(), c("p", Kp, n(a(_)(`admin.settings.payment.rechargeBonus.${pe(Z)}`)), 1)) : ge(Z) ? (d(), c("p", Wp, n(a(_)("admin.settings.payment.rechargeBonus.incompleteRow")), 1)) : A("", !0)
            ]))), 128))
          ])
        ])),
        T.value.length > 0 ? (d(), c("p", Gp, [
          e("span", Yp, n(a(_)("admin.settings.payment.rechargeBonus.previewTitle")), 1),
          (d(!0), c(K, null, ee(T.value, (J, Z) => (d(), c("span", {
            key: Z,
            class: "rounded-md bg-gray-100 px-2 py-0.5 dark:bg-dark-700"
          }, n(he(J)), 1))), 128))
        ])) : A("", !0),
        e("div", Qp, [
          e("label", Xp, n(a(_)("admin.settings.payment.rechargeBonus.noticeLabel")), 1),
          e("textarea", {
            value: u.notice ?? "",
            rows: "3",
            class: "input",
            placeholder: a(_)("admin.settings.payment.rechargeBonus.noticePlaceholder"),
            "data-testid": "recharge-bonus-notice-input",
            onInput: X[0] || (X[0] = (J) => E("update:notice", J.target.value))
          }, null, 40, Jp),
          e("p", Zp, n(a(_)("admin.settings.payment.rechargeBonus.noticeHint")), 1)
        ])
      ])
    ]));
  }
}), tg = {
  key: 0,
  class: "mb-2 flex flex-wrap gap-2"
}, ag = ["title"], ng = { class: "shrink-0 text-gray-400" }, sg = {
  key: 0,
  class: "shrink-0 text-gray-400"
}, ig = ["aria-label", "title", "onClick"], og = { class: "relative" }, lg = ["placeholder"], rg = {
  key: 1,
  class: "absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-gray-200 bg-white shadow-lg dark:border-dark-600 dark:bg-dark-700"
}, dg = {
  key: 0,
  class: "px-4 py-3 text-sm text-gray-500 dark:text-gray-400"
}, cg = {
  key: 1,
  class: "px-4 py-3 text-sm text-gray-500 dark:text-gray-400"
}, ug = ["onClick"], mg = { class: "min-w-0 truncate font-medium text-gray-900 dark:text-white" }, _g = {
  key: 0,
  class: "ml-1 text-xs font-normal text-gray-400"
}, pg = { class: "shrink-0 text-xs text-gray-400" }, gg = /* @__PURE__ */ wt({
  __name: "OpenAIFastPolicyUserSelector",
  props: {
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(u, { emit: t }) {
    const _ = u, h = t, { t: E } = Ut(), L = D(null), N = D(""), R = D([]), T = D(!1), C = D(!1), M = D({});
    let B = null, Q = 0;
    const oe = W(
      () => Array.from(new Set(_.modelValue.filter((Z) => Number.isInteger(Z) && Z > 0)))
    ), be = W(() => {
      const Z = new Set(oe.value);
      return R.value.filter((re) => !Z.has(re.id)).sort((re, se) => Number(re.deleted) - Number(se.deleted));
    });
    function ce(Z) {
      var re;
      return ((re = M.value[Z]) == null ? void 0 : re.email) || E("admin.settings.openaiFastPolicy.userIdFallback", { id: Z });
    }
    function pe() {
      B && (clearTimeout(B), B = null), Q += 1;
    }
    function ge() {
      pe();
      const Z = N.value.trim();
      if (C.value = !0, !Z) {
        R.value = [], T.value = !1;
        return;
      }
      const re = Q;
      B = setTimeout(async () => {
        T.value = !0;
        try {
          const se = await ae.usage.searchUsers(Z);
          re === Q && (R.value = se);
        } catch {
          re === Q && (R.value = []);
        } finally {
          re === Q && (T.value = !1);
        }
      }, 300);
    }
    function he(Z) {
      M.value = { ...M.value, [Z.id]: Z }, h("update:modelValue", [...oe.value, Z.id]), pe(), N.value = "", R.value = [], T.value = !1, C.value = !1;
    }
    function te(Z) {
      h(
        "update:modelValue",
        oe.value.filter((re) => re !== Z)
      );
    }
    async function X(Z) {
      const re = Z.filter((ye) => !M.value[ye]);
      if (re.length === 0) return;
      const se = await Promise.all(
        re.map(async (ye) => {
          try {
            const we = await ae.users.getById(ye, !0);
            return {
              id: we.id,
              email: we.email,
              deleted: !!we.deleted_at
            };
          } catch {
            return null;
          }
        })
      ), xe = { ...M.value };
      for (const ye of se)
        ye && _.modelValue.includes(ye.id) && (xe[ye.id] = ye);
      M.value = xe;
    }
    function J(Z) {
      var se;
      const re = Z.target;
      re && !((se = L.value) != null && se.contains(re)) && (C.value = !1);
    }
    return ss(
      oe,
      (Z) => {
        X(Z);
      },
      { immediate: !0 }
    ), wn(() => {
      document.addEventListener("click", J);
    }), jl(() => {
      pe(), document.removeEventListener("click", J);
    }), (Z, re) => (d(), c("div", {
      ref_key: "containerRef",
      ref: L,
      class: "relative"
    }, [
      oe.value.length > 0 ? (d(), c("div", tg, [
        (d(!0), c(K, null, ee(oe.value, (se) => {
          var xe;
          return d(), c("span", {
            key: se,
            class: "inline-flex max-w-full items-center gap-1.5 rounded-md bg-gray-100 px-2.5 py-1.5 text-xs text-gray-700 dark:bg-dark-600 dark:text-gray-200"
          }, [
            e("span", {
              class: "max-w-64 truncate font-medium",
              title: ce(se)
            }, n(ce(se)), 9, ag),
            e("span", ng, "#" + n(se), 1),
            (xe = M.value[se]) != null && xe.deleted ? (d(), c("span", sg, n(a(E)("admin.settings.openaiFastPolicy.userDeleted")), 1)) : A("", !0),
            e("button", {
              type: "button",
              class: "shrink-0 rounded text-gray-400 hover:text-red-600 dark:hover:text-red-400",
              "aria-label": a(E)("admin.settings.openaiFastPolicy.removeUser"),
              title: a(E)("admin.settings.openaiFastPolicy.removeUser"),
              onClick: (ye) => te(se)
            }, [
              w(ve, {
                name: "x",
                size: "xs",
                "stroke-width": 2
              })
            ], 8, ig)
          ]);
        }), 128))
      ])) : A("", !0),
      e("div", og, [
        w(ve, {
          name: "search",
          size: "sm",
          class: "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        }),
        g(e("input", {
          "onUpdate:modelValue": re[0] || (re[0] = (se) => N.value = se),
          type: "text",
          autocomplete: "off",
          class: "input input-sm w-full pl-9",
          placeholder: a(E)("admin.settings.openaiFastPolicy.userSearchPlaceholder"),
          onInput: ge,
          onFocus: re[1] || (re[1] = (se) => C.value = !0)
        }, null, 40, lg), [
          [k, N.value]
        ])
      ]),
      C.value && N.value.trim() ? (d(), c("div", rg, [
        T.value ? (d(), c("div", dg, n(a(E)("common.loading")), 1)) : be.value.length === 0 ? (d(), c("div", cg, n(a(E)("admin.settings.openaiFastPolicy.userSearchEmpty")), 1)) : (d(!0), c(K, { key: 2 }, ee(be.value, (se) => (d(), c("button", {
          key: se.id,
          type: "button",
          class: "flex w-full items-center justify-between gap-3 px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-dark-600",
          onClick: (xe) => he(se)
        }, [
          e("span", mg, [
            q(n(se.email) + " ", 1),
            se.deleted ? (d(), c("span", _g, n(a(E)("admin.settings.openaiFastPolicy.userDeleted")), 1)) : A("", !0)
          ]),
          e("span", pg, "#" + n(se.id), 1)
        ], 8, ug))), 128))
      ])) : A("", !0)
    ], 512));
  }
}), yg = {}, bg = { class: "space-y-6" };
function hg(u, t) {
  return d(), c("div", bg, [
    Ht(u.$slots, "default")
  ]);
}
const Xi = /* @__PURE__ */ pt(yg, [["render", hg]]), xg = {}, fg = { class: "space-y-6" };
function kg(u, t) {
  return d(), c("div", fg, [
    Ht(u.$slots, "default")
  ]);
}
const Ji = /* @__PURE__ */ pt(xg, [["render", kg]]), vg = {}, wg = { class: "space-y-6" };
function Cg(u, t) {
  return d(), c("div", wg, [
    Ht(u.$slots, "default")
  ]);
}
const Sg = /* @__PURE__ */ pt(vg, [["render", Cg]]), Ag = {}, Tg = { class: "space-y-6" };
function Eg(u, t) {
  return d(), c("div", Tg, [
    Ht(u.$slots, "default")
  ]);
}
const Ug = /* @__PURE__ */ pt(Ag, [["render", Eg]]), Vg = {}, Pg = { class: "space-y-6" };
function $g(u, t) {
  return d(), c("div", Pg, [
    Ht(u.$slots, "default")
  ]);
}
const Rg = /* @__PURE__ */ pt(Vg, [["render", $g]]), Lg = {}, Mg = { class: "space-y-6" };
function Dg(u, t) {
  return d(), c("div", Mg, [
    Ht(u.$slots, "default")
  ]);
}
const Og = /* @__PURE__ */ pt(Lg, [["render", Dg]]), Ig = {}, zg = { class: "space-y-6" };
function Ng(u, t) {
  return d(), c("div", zg, [
    Ht(u.$slots, "default")
  ]);
}
const Fg = /* @__PURE__ */ pt(Ig, [["render", Ng]]), Hg = {}, Bg = { class: "space-y-6" };
function jg(u, t) {
  return d(), c("div", Bg, [
    Ht(u.$slots, "default")
  ]);
}
const qg = /* @__PURE__ */ pt(Hg, [["render", jg]]), Kg = {};
function Wg(u, t) {
  return d(), c("div", null, [
    Ht(u.$slots, "default")
  ]);
}
const Gg = /* @__PURE__ */ pt(Kg, [["render", Wg]]), Da = "/admin/settings/admin-api-keys";
async function Yg() {
  return (await Ma.get(Da)).data;
}
async function Qg(u) {
  return (await Ma.post(Da, u)).data;
}
async function Zi(u, t) {
  return (await Ma.put(`${Da}/${encodeURIComponent(u)}`, t)).data;
}
async function Xg(u) {
  return (await Ma.post(`${Da}/${encodeURIComponent(u)}/rotate`)).data;
}
async function Jg(u) {
  return (await Ma.delete(`${Da}/${encodeURIComponent(u)}`)).data;
}
async function Zg(u) {
  return (await Ma.delete(`${Da}/${encodeURIComponent(u)}/record`)).data;
}
const e0 = ["aria-label"], t0 = { class: "text-lg font-semibold" }, a0 = { class: "text-sm text-gray-500 dark:text-gray-400" }, n0 = { class: "rounded-lg bg-amber-50 p-3 text-sm text-amber-800 dark:bg-amber-900/20 dark:text-amber-200" }, s0 = {
  key: 0,
  role: "alert",
  class: "text-sm text-red-600 dark:text-red-400"
}, i0 = {
  key: 1,
  role: "status",
  class: "text-sm text-green-700 dark:text-green-400"
}, o0 = {
  key: 2,
  class: "space-y-2 rounded-lg border border-amber-300 p-4"
}, l0 = { class: "block select-all break-all" }, r0 = { class: "flex flex-wrap gap-2" }, d0 = ["disabled"], c0 = ["disabled"], u0 = { key: 3 }, m0 = {
  key: 4,
  class: "rounded-lg bg-gray-50 p-4 text-sm dark:bg-dark-900",
  "data-testid": "admin-access-keys-empty"
}, _0 = { class: "font-medium text-gray-900 dark:text-gray-100" }, p0 = { class: "mt-1 text-gray-600 dark:text-gray-300" }, g0 = { class: "break-all font-medium text-gray-900 dark:text-gray-100" }, y0 = { class: "text-sm text-gray-500 dark:text-gray-400" }, b0 = { class: "text-sm text-gray-500 dark:text-gray-400" }, h0 = ["aria-label"], x0 = {
  key: 0,
  class: "flex flex-wrap gap-2"
}, f0 = ["disabled", "onClick"], k0 = ["disabled", "onClick"], v0 = ["disabled", "onClick"], w0 = ["disabled", "onClick"], C0 = { key: 1 }, S0 = ["disabled", "onClick"], A0 = {
  key: 5,
  class: "space-y-4 rounded-lg border border-gray-200 p-4 dark:border-dark-700"
}, T0 = { class: "font-semibold" }, E0 = { class: "block" }, U0 = { class: "block" }, V0 = { class: "block" }, P0 = { class: "block" }, $0 = { class: "flex gap-2" }, R0 = { class: "flex gap-2" }, L0 = ["onUpdate:modelValue"], M0 = { class: "block" }, D0 = ["onUpdate:modelValue", "data-test", "disabled"], O0 = ["value"], I0 = { class: "flex gap-2" }, z0 = ["onUpdate:modelValue"], N0 = { class: "flex flex-wrap gap-4" }, F0 = ["onUpdate:modelValue", "value"], H0 = { class: "block" }, B0 = ["onUpdate:modelValue"], j0 = ["value"], q0 = { class: "grid gap-2 sm:grid-cols-2" }, K0 = ["onUpdate:modelValue", "value"], W0 = { class: "text-xs text-gray-500 dark:text-gray-400" }, G0 = {
  key: 0,
  class: "space-y-2 rounded border border-amber-300 p-3"
}, Y0 = { class: "text-sm text-amber-700 dark:text-amber-300" }, Q0 = { class: "grid gap-2 sm:grid-cols-2" }, X0 = ["onUpdate:modelValue", "value"], J0 = { class: "text-xs text-gray-500 dark:text-gray-400" }, Z0 = ["onClick"], ey = { class: "space-y-3 rounded-lg border border-amber-300 p-3" }, ty = { class: "text-sm font-medium" }, ay = ["value"], ny = { class: "text-xs text-gray-500 dark:text-gray-400" }, sy = { class: "flex gap-2" }, iy = ["disabled"], oy = ["disabled"], ly = /* @__PURE__ */ wt({
  __name: "AdminAccessKeysSettings",
  setup(u) {
    const { t } = Ut(), _ = Zs(), h = D([]), E = D([]), L = D([]), N = D(!1), R = D(!1), T = D(!1), C = D(""), M = D(""), B = D(""), Q = D(null), oe = D(""), be = D(""), ce = D(""), pe = D(""), ge = ["oauth", "setup-token", "apikey", "upstream", "bedrock", "service_account"], he = W(() => E.value.filter(($) => $.scope === "account")), te = W(() => E.value.filter(($) => $.scope === "group")), X = W(() => {
      const $ = /* @__PURE__ */ new Map();
      for (const Y of E.value.filter((F) => F.scope === "global")) {
        const F = Y.category || t("adminAccessKeys.other");
        $.set(F, [...$.get(F) || [], Y]);
      }
      return Array.from($, ([Y, F]) => ({ name: Y, permissions: F }));
    });
    function J($) {
      var Y, F;
      return { ...$, allowed_ips: $.allowed_ips ?? [], policy: {
        global_permissions: ((Y = $.policy) == null ? void 0 : Y.global_permissions) ?? [],
        rules: (((F = $.policy) == null ? void 0 : F.rules) ?? []).map((ue) => ({
          ...ue,
          permissions: ue.permissions ?? [],
          group_ids: ue.group_ids ?? [],
          account_types: ue.account_types ?? [],
          platforms: ue.platforms ?? []
        }))
      } };
    }
    function Z($) {
      const F = ($.all_groups ? t("adminAccessKeys.allGroupsSummary") : $.group_ids.map((Se) => {
        var it;
        return ((it = L.value.find((O) => O.id === Se)) == null ? void 0 : it.name) || t("adminAccessKeys.groupFallback", { id: Se });
      }).join("、") || t("adminAccessKeys.noGroups")) + ($.include_ungrouped ? t("adminAccessKeys.ungroupedSummary") : ""), ue = $.account_types.join("、") || t("adminAccessKeys.noAccountTypes"), ie = $.platforms.join("、") || t("adminAccessKeys.anyPlatform");
      return t("adminAccessKeys.ruleSummary", { groups: F, types: ue, platforms: ie, count: $.permissions.length });
    }
    function re() {
      return { permissions: [], group_ids: [], all_groups: !1, include_ungrouped: !1, account_types: [], platforms: [] };
    }
    function se($) {
      Ft($) || (C.value = ($ == null ? void 0 : $.message) || t("adminAccessKeys.operationFailed"));
    }
    async function xe() {
      N.value = !0, R.value = !1, C.value = "";
      try {
        const [$, Y] = await Promise.all([Yg(), Yl()]);
        h.value = ($.items ?? []).map(J), E.value = $.permissions ?? [], L.value = Y ?? [], R.value = !0;
      } catch ($) {
        se($);
      } finally {
        N.value = !1;
      }
    }
    function ye($) {
      C.value = "", M.value = "", B.value = "", oe.value = ($ == null ? void 0 : $.id) || "", Q.value = $ ? JSON.parse(JSON.stringify({ name: $.name, description: $.description, enabled: $.enabled, expires_at: $.expires_at, allowed_ips: $.allowed_ips, policy: $.policy })) : { name: "", description: "", enabled: !0, expires_at: null, allowed_ips: [], policy: { rules: [re()], global_permissions: [] } };
      const Y = $ != null && $.expires_at ? new Date($.expires_at) : null;
      be.value = Y ? new Date(Y.getTime() - Y.getTimezoneOffset() * 6e4).toISOString().slice(0, 16) : "", ce.value = be.value, pe.value = ($ == null ? void 0 : $.allowed_ips.join(`
`)) || "";
    }
    async function we($) {
      if (!T.value) {
        T.value = !0, C.value = "", M.value = "", B.value = "";
        try {
          await _.run($);
        } catch (Y) {
          se(Y);
        } finally {
          T.value = !1;
        }
      }
    }
    function Fe($) {
      h.value = [J($), ...h.value.filter((Y) => Y.id !== $.id)];
    }
    async function fe() {
      if (!Q.value || T.value || !R.value) return;
      if (!Q.value.name.trim()) {
        C.value = t("adminAccessKeys.nameRequired");
        return;
      }
      const $ = be.value ? new Date(be.value) : null;
      if ($ && !Number.isFinite($.getTime())) {
        C.value = t("adminAccessKeys.expirationInvalid");
        return;
      }
      const Y = JSON.parse(JSON.stringify(Q.value));
      Y.name = Y.name.trim(), be.value !== ce.value && (Y.expires_at = ($ == null ? void 0 : $.toISOString()) || null), Y.allowed_ips = pe.value.split(/[\n,]/).map((F) => F.trim()).filter(Boolean), await we(async () => {
        if (oe.value) Fe(await Zi(oe.value, Y));
        else {
          const F = await Qg(Y);
          Fe(F.item), B.value = F.key;
        }
        Q.value = null, M.value = t("adminAccessKeys.saved");
      });
    }
    async function De($) {
      await we(async () => {
        Fe(await Zi($.id, { name: $.name, description: $.description, enabled: !$.enabled, expires_at: $.expires_at, allowed_ips: $.allowed_ips, policy: $.policy })), M.value = t("adminAccessKeys.statusUpdated");
      });
    }
    async function Oe($) {
      confirm(t("adminAccessKeys.rotateConfirm", { name: $.name })) && await we(async () => {
        const Y = await Xg($.id);
        Fe(Y.item), B.value = Y.key, M.value = t("adminAccessKeys.rotated");
      });
    }
    async function at($) {
      confirm(t("adminAccessKeys.revokeConfirm", { name: $.name })) && await we(async () => {
        await Jg($.id), Fe({ ...$, enabled: !1, revoked_at: (/* @__PURE__ */ new Date()).toISOString() }), oe.value === $.id && (Q.value = null), M.value = t("adminAccessKeys.revoked");
      });
    }
    async function Ie($) {
      T.value || !$.revoked_at || confirm(t("adminAccessKeys.deleteConfirm", { name: $.name })) && await we(async () => {
        await Zg($.id), h.value = h.value.filter((Y) => Y.id !== $.id), oe.value === $.id && (Q.value = null), M.value = t("adminAccessKeys.removed");
      });
    }
    async function Qe() {
      try {
        await navigator.clipboard.writeText(B.value), M.value = t("adminAccessKeys.copied");
      } catch {
        C.value = t("adminAccessKeys.copyFailed");
      }
    }
    function Pe($) {
      return $.revoked_at ? t("adminAccessKeys.statusRevoked") : $.enabled ? $.expires_at && new Date($.expires_at).getTime() <= Date.now() ? t("adminAccessKeys.statusExpired") : t("adminAccessKeys.statusEnabled") : t("adminAccessKeys.statusDisabled");
    }
    wn(xe);
    function nt($) {
      $.key !== "Enter" || !($.target instanceof HTMLInputElement) || ($.preventDefault(), $.stopPropagation(), $.target.dataset.test === "name" && fe());
    }
    return ($, Y) => (d(), c("section", {
      class: "admin-access-keys card space-y-4 p-6",
      "aria-label": a(t)("adminAccessKeys.title"),
      onKeydown: nt
    }, [
      e("h2", t0, n(a(t)("adminAccessKeys.title")), 1),
      e("p", a0, n(a(t)("adminAccessKeys.authorizationHint")), 1),
      e("p", n0, n(a(t)("adminAccessKeys.sharedAccountWarning")), 1),
      C.value ? (d(), c("p", s0, n(C.value), 1)) : A("", !0),
      M.value ? (d(), c("p", i0, n(M.value), 1)) : A("", !0),
      B.value ? (d(), c("div", o0, [
        e("p", null, n(a(t)("adminAccessKeys.secretWarning")), 1),
        e("code", l0, n(B.value), 1),
        e("button", {
          type: "button",
          class: "btn btn-secondary btn-sm",
          onClick: Qe
        }, n(a(t)("adminAccessKeys.copySecret")), 1),
        e("button", {
          type: "button",
          "data-test": "dismiss-secret",
          class: "btn btn-secondary btn-sm",
          onClick: Y[0] || (Y[0] = (F) => B.value = "")
        }, n(a(t)("adminAccessKeys.dismissSecret")), 1)
      ])) : A("", !0),
      e("div", r0, [
        e("button", {
          type: "button",
          "data-test": "create",
          class: "btn btn-primary",
          disabled: T.value || N.value || !R.value,
          onClick: Y[1] || (Y[1] = (F) => ye())
        }, n(a(t)("adminAccessKeys.create")), 9, d0),
        e("button", {
          type: "button",
          class: "btn btn-secondary",
          disabled: T.value || N.value,
          onClick: xe
        }, n(a(t)("adminAccessKeys.refresh")), 9, c0)
      ]),
      N.value ? (d(), c("p", u0, n(a(t)("adminAccessKeys.loading")), 1)) : R.value && h.value.length === 0 ? (d(), c("div", m0, [
        e("p", _0, n(a(t)("adminAccessKeys.empty")), 1),
        e("p", p0, n(a(t)("adminAccessKeys.emptyHint")), 1)
      ])) : A("", !0),
      (d(!0), c(K, null, ee(h.value, (F) => (d(), c("div", {
        key: F.id,
        class: "min-w-0 space-y-2 border-t border-gray-200 py-4 dark:border-dark-700",
        "data-testid": "admin-access-key-row"
      }, [
        e("p", g0, [
          q(n(F.name) + " ", 1),
          e("code", null, n(F.key_prefix) + "…", 1),
          q(" · " + n(Pe(F)), 1)
        ]),
        e("p", y0, n(F.description || a(t)("adminAccessKeys.noDescription")) + " · " + n(a(t)("adminAccessKeys.expires", { value: F.expires_at || a(t)("adminAccessKeys.never") })), 1),
        e("p", b0, n(a(t)("adminAccessKeys.lastUsed", { value: F.last_used_at || a(t)("adminAccessKeys.neverUsed") })) + " " + n(F.last_used_ip), 1),
        e("div", {
          class: "space-y-1 text-sm text-gray-500 dark:text-gray-400",
          "aria-label": a(t)("adminAccessKeys.summaryLabel")
        }, [
          e("p", null, n(a(t)("adminAccessKeys.summary", { globals: F.policy.global_permissions.length, rules: F.policy.rules.length })), 1),
          (d(!0), c(K, null, ee(F.policy.rules, (ue, ie) => (d(), c("p", { key: ie }, n(a(t)("adminAccessKeys.ruleLine", { index: ie + 1, summary: Z(ue) })), 1))), 128))
        ], 8, h0),
        F.revoked_at ? (d(), c("div", C0, [
          e("button", {
            type: "button",
            class: "btn btn-secondary btn-sm text-red-600",
            disabled: T.value,
            onClick: (ue) => Ie(F)
          }, n(a(t)("adminAccessKeys.deleteRecord")), 9, S0)
        ])) : (d(), c("div", x0, [
          e("button", {
            type: "button",
            class: "btn btn-secondary btn-sm",
            disabled: T.value || !R.value,
            onClick: (ue) => ye(F)
          }, n(a(t)("adminAccessKeys.editPermissions")), 9, f0),
          e("button", {
            type: "button",
            class: "btn btn-secondary btn-sm",
            disabled: T.value,
            onClick: (ue) => De(F)
          }, n(F.enabled ? a(t)("adminAccessKeys.disable") : a(t)("adminAccessKeys.enable")), 9, k0),
          e("button", {
            type: "button",
            class: "btn btn-secondary btn-sm",
            disabled: T.value,
            onClick: (ue) => Oe(F)
          }, n(a(t)("adminAccessKeys.rotate")), 9, v0),
          e("button", {
            type: "button",
            class: "btn btn-secondary btn-sm text-red-600",
            disabled: T.value,
            onClick: (ue) => at(F)
          }, n(a(t)("adminAccessKeys.revoke")), 9, w0)
        ]))
      ]))), 128)),
      Q.value ? (d(), c("div", A0, [
        e("h3", T0, n(oe.value ? a(t)("adminAccessKeys.editTitle") : a(t)("adminAccessKeys.createTitle")), 1),
        e("label", E0, [
          q(n(a(t)("adminAccessKeys.name")), 1),
          g(e("input", {
            "onUpdate:modelValue": Y[2] || (Y[2] = (F) => Q.value.name = F),
            "data-test": "name",
            class: "input mt-1",
            maxlength: "100"
          }, null, 512), [
            [k, Q.value.name]
          ])
        ]),
        e("label", U0, [
          q(n(a(t)("adminAccessKeys.description")), 1),
          g(e("textarea", {
            "onUpdate:modelValue": Y[3] || (Y[3] = (F) => Q.value.description = F),
            class: "input mt-1",
            maxlength: "1000"
          }, null, 512), [
            [k, Q.value.description]
          ])
        ]),
        e("label", V0, [
          q(n(a(t)("adminAccessKeys.expiration")), 1),
          g(e("input", {
            "onUpdate:modelValue": Y[4] || (Y[4] = (F) => be.value = F),
            type: "datetime-local",
            class: "input mt-1"
          }, null, 512), [
            [k, be.value]
          ])
        ]),
        e("label", P0, [
          q(n(a(t)("adminAccessKeys.allowedIps")), 1),
          g(e("textarea", {
            "onUpdate:modelValue": Y[5] || (Y[5] = (F) => pe.value = F),
            class: "input mt-1",
            placeholder: `192.0.2.1
2001:db8::/32`
          }, null, 512), [
            [k, pe.value]
          ])
        ]),
        e("label", $0, [
          g(e("input", {
            "onUpdate:modelValue": Y[6] || (Y[6] = (F) => Q.value.enabled = F),
            type: "checkbox"
          }, null, 512), [
            [tt, Q.value.enabled]
          ]),
          q(n(a(t)("adminAccessKeys.enabled")), 1)
        ]),
        (d(!0), c(K, null, ee(Q.value.policy.rules, (F, ue) => (d(), c("fieldset", {
          key: ue,
          class: "space-y-3 rounded-lg border border-gray-200 p-3 dark:border-dark-700"
        }, [
          e("legend", null, n(a(t)("adminAccessKeys.ruleLegend", { index: ue + 1 })), 1),
          e("label", R0, [
            g(e("input", {
              "onUpdate:modelValue": (ie) => F.all_groups = ie,
              type: "checkbox"
            }, null, 8, L0), [
              [tt, F.all_groups]
            ]),
            q(n(a(t)("adminAccessKeys.allGroups")), 1)
          ]),
          e("label", M0, [
            q(n(a(t)("adminAccessKeys.groups")), 1),
            g(e("select", {
              "onUpdate:modelValue": (ie) => F.group_ids = ie,
              "data-test": `groups-${ue}`,
              multiple: "",
              class: "input mt-1",
              disabled: F.all_groups
            }, [
              (d(!0), c(K, null, ee(L.value, (ie) => (d(), c("option", {
                key: ie.id,
                value: ie.id
              }, n(ie.name), 9, O0))), 128))
            ], 8, D0), [
              [vt, F.group_ids]
            ])
          ]),
          e("label", I0, [
            g(e("input", {
              "onUpdate:modelValue": (ie) => F.include_ungrouped = ie,
              type: "checkbox"
            }, null, 8, z0), [
              [tt, F.include_ungrouped]
            ]),
            q(n(a(t)("adminAccessKeys.includeUngrouped")), 1)
          ]),
          e("div", null, [
            q(n(a(t)("adminAccessKeys.accountTypes")), 1),
            e("div", N0, [
              (d(), c(K, null, ee(ge, (ie) => e("label", {
                key: ie,
                class: "flex gap-2"
              }, [
                g(e("input", {
                  "onUpdate:modelValue": (Se) => F.account_types = Se,
                  type: "checkbox",
                  value: ie
                }, null, 8, F0), [
                  [tt, F.account_types]
                ]),
                q(n(ie), 1)
              ])), 64))
            ])
          ]),
          e("label", H0, [
            q(n(a(t)("adminAccessKeys.platforms")), 1),
            g(e("select", {
              "onUpdate:modelValue": (ie) => F.platforms = ie,
              multiple: "",
              class: "input mt-1"
            }, [
              (d(!0), c(K, null, ee(a(Gl), (ie) => (d(), c("option", {
                key: ie.value,
                value: ie.value
              }, n(ie.label), 9, j0))), 128))
            ], 8, B0), [
              [vt, F.platforms]
            ])
          ]),
          e("div", null, [
            q(n(a(t)("adminAccessKeys.accountOperations")), 1),
            e("div", q0, [
              (d(!0), c(K, null, ee(he.value, (ie) => (d(), c("label", {
                key: ie.id,
                class: "flex gap-2"
              }, [
                g(e("input", {
                  "onUpdate:modelValue": (Se) => F.permissions = Se,
                  type: "checkbox",
                  value: ie.id
                }, null, 8, K0), [
                  [tt, F.permissions]
                ]),
                q(n(ie.label) + " ", 1),
                e("span", W0, n(ie.id), 1)
              ]))), 128))
            ])
          ]),
          te.value.length ? (d(), c("div", G0, [
            e("p", null, n(a(t)("adminAccessKeys.groupOperations")), 1),
            e("p", Y0, n(a(t)("adminAccessKeys.modelAllowlistHint")), 1),
            e("div", Q0, [
              (d(!0), c(K, null, ee(te.value, (ie) => (d(), c("label", {
                key: ie.id,
                class: "flex gap-2"
              }, [
                g(e("input", {
                  "onUpdate:modelValue": (Se) => F.permissions = Se,
                  type: "checkbox",
                  value: ie.id
                }, null, 8, X0), [
                  [tt, F.permissions]
                ]),
                q(n(ie.label) + " ", 1),
                e("span", J0, n(ie.id), 1)
              ]))), 128))
            ])
          ])) : A("", !0),
          e("button", {
            type: "button",
            class: "btn btn-secondary btn-sm",
            onClick: (ie) => Q.value.policy.rules.splice(ue, 1)
          }, n(a(t)("adminAccessKeys.removeRule")), 9, Z0)
        ]))), 128)),
        e("button", {
          type: "button",
          "data-test": "add-rule",
          class: "btn btn-secondary btn-sm",
          onClick: Y[7] || (Y[7] = (F) => Q.value.policy.rules.push(re()))
        }, n(a(t)("adminAccessKeys.addRule")), 1),
        e("fieldset", ey, [
          e("legend", null, n(a(t)("adminAccessKeys.globalPermissions")), 1),
          (d(!0), c(K, null, ee(X.value, (F) => (d(), c("fieldset", {
            key: F.name,
            class: "space-y-2 rounded border border-gray-200 p-3 dark:border-dark-700"
          }, [
            e("legend", ty, n(F.name), 1),
            (d(!0), c(K, null, ee(F.permissions, (ue) => (d(), c("label", {
              key: ue.id,
              class: "flex gap-2"
            }, [
              g(e("input", {
                "onUpdate:modelValue": Y[8] || (Y[8] = (ie) => Q.value.policy.global_permissions = ie),
                type: "checkbox",
                value: ue.id
              }, null, 8, ay), [
                [tt, Q.value.policy.global_permissions]
              ]),
              q(n(ue.label) + " ", 1),
              e("span", ny, n(ue.id), 1)
            ]))), 128))
          ]))), 128))
        ]),
        e("div", sy, [
          e("button", {
            type: "button",
            "data-test": "save",
            class: "btn btn-primary",
            disabled: T.value,
            onClick: fe
          }, n(T.value ? a(t)("adminAccessKeys.processing") : a(t)("adminAccessKeys.save")), 9, iy),
          e("button", {
            type: "button",
            class: "btn btn-secondary",
            disabled: T.value,
            onClick: Y[9] || (Y[9] = (F) => Q.value = null)
          }, n(a(t)("adminAccessKeys.cancel")), 9, oy)
        ])
      ])) : A("", !0),
      (d(), rt(qs, { to: "body" }, [
        w(Js, { controller: a(_) }, null, 8, ["controller"])
      ]))
    ], 40, e0));
  }
}), ry = /* @__PURE__ */ pt(ly, [["__scopeId", "data-v-3b983b75"]]);
function Wn(u, t) {
  const _ = /* @__PURE__ */ new Map();
  for (const E of u)
    _.has(E.path) || _.set(E.path, E);
  const h = [];
  if (Array.isArray(t))
    for (const E of t) {
      const L = typeof E == "string" ? _.get(E) : void 0;
      L && (h.push(L), _.delete(E));
    }
  return [...h, ..._.values()];
}
const es = "image-tutorial", dy = /* @__PURE__ */ new Set([
  "生图教程",
  "image tutorial",
  "image generation tutorial"
]);
function cy(u) {
  return u.navigation_type !== "qr" && u.placement !== "header" && !!u.id.trim() && !!u.url.trim();
}
function Gn(u) {
  const t = (u == null ? void 0 : u.filter(cy)) ?? [];
  return t.find((_) => _.id === es) ?? t.find((_) => dy.has(_.label.trim().toLowerCase()));
}
const uy = {
  alipay: "alipay",
  alipay_direct: "alipay",
  wxpay: "wxpay",
  wxpay_direct: "wxpay",
  stripe: "stripe",
  airwallex: "airwallex"
};
function Bs(u) {
  return uy[u.trim()] ?? "";
}
const my = /[\s,，]+/, eo = /[^a-z0-9.-]/g, to = /[^a-z0-9.-]/, Co = /^@+/, vn = "*.", ao = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;
function Qs(u) {
  let t = String(u || "").trim().toLowerCase();
  return t ? (t = t.replace(Co, ""), So(t, !1)) : "";
}
function no(u) {
  if (!u || u.length === 0)
    return [];
  const t = /* @__PURE__ */ new Set(), _ = [];
  for (const h of u) {
    const E = Qs(h);
    !ai(E) || t.has(E) || (t.add(E), _.push(E));
  }
  return _;
}
function _y(u) {
  if (!u || !u.trim())
    return [];
  const t = /* @__PURE__ */ new Set(), _ = [];
  for (const h of u.split(my)) {
    const E = py(h);
    !ai(E) || t.has(E) || (t.add(E), _.push(E));
  }
  return _;
}
function py(u) {
  let t = String(u || "").trim().toLowerCase();
  return t ? (t = t.replace(Co, ""), So(t, !0)) : "";
}
function ai(u) {
  return u ? u.startsWith(vn) ? ao.test(u.slice(vn.length)) : !u.includes("*") && ao.test(u) : !1;
}
function So(u, t) {
  if (u.startsWith(vn)) {
    const _ = u.slice(vn.length);
    return t && (!_ || to.test(_)) ? "" : `${vn}${_.replace(eo, "")}`;
  }
  return u === "*" ? t ? "" : u : t && to.test(u) ? "" : u.replace(/[*]/g, "").replace(eo, "");
}
const gy = [
  "header_exact",
  "header_prefix",
  "body_path"
];
function yy(u) {
  if (!u || !u.trim()) return [];
  try {
    const t = JSON.parse(u);
    return Array.isArray(t) ? t.map((_) => ({
      type: gy.includes(_ == null ? void 0 : _.type) ? _.type : "header_exact",
      match: Array.isArray(_ == null ? void 0 : _.match) ? _.match.filter((h) => typeof h == "string").join(" / ") : "",
      required: (_ == null ? void 0 : _.required) === !0
    })) : [];
  } catch {
    return [];
  }
}
function by(u) {
  const t = u.map((_) => ({
    type: _.type,
    match: _.match.split("/").map((h) => h.trim()).filter((h) => h.length > 0),
    required: _.required === !0
  })).filter((_) => _.match.length > 0);
  return JSON.stringify(t);
}
function hy() {
  return [
    { type: "header_prefix", match: "x-codex-", required: !0 },
    { type: "header_exact", match: "session-id / session_id", required: !1 },
    { type: "header_exact", match: "thread-id / thread_id", required: !1 },
    {
      type: "body_path",
      match: "client_metadata.x-codex-window-id / client_metadata.x-codex-installation-id",
      required: !1
    }
  ];
}
const xy = {
  class: "mx-auto max-w-6xl space-y-6",
  "data-zero-one-native-settings": "true"
}, fy = {
  key: 0,
  class: "flex items-center justify-center py-12"
}, ky = { class: "settings-tabs-shell" }, vy = ["aria-label"], wy = { class: "settings-tabs" }, Cy = ["id", "aria-selected", "tabindex", "onClick", "onKeydown"], Sy = { class: "settings-tab-icon" }, Ay = { class: "settings-tab-label" }, Ty = {
  key: 1,
  class: "card"
}, Ey = { class: "cursor-pointer px-6 py-4 font-medium" }, Uy = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, Vy = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, Py = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, $y = { class: "space-y-4 p-6" }, Ry = { class: "rounded-lg border border-zo-alert-200 bg-zo-alert-50 p-4 dark:border-zo-alert-800 dark:bg-zo-alert-900/20" }, Ly = { class: "flex items-start" }, My = { class: "ml-3 text-sm text-zo-alert-700 dark:text-zo-alert-300" }, Dy = {
  key: 0,
  class: "flex items-center gap-2 text-gray-500"
}, Oy = {
  key: 1,
  class: "space-y-4"
}, Iy = { class: "flex items-center justify-between" }, zy = { class: "mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Ny = { class: "rounded bg-gray-100 px-2 py-1 font-mono text-sm text-gray-900 dark:bg-dark-700 dark:text-gray-100" }, Fy = { class: "flex gap-2" }, Hy = ["disabled"], By = ["disabled"], jy = {
  key: 0,
  class: "space-y-3 rounded-lg border border-zo-signal-200 bg-zo-signal-50 p-4 dark:border-zo-signal-800 dark:bg-zo-signal-900/20"
}, qy = { class: "text-sm font-medium text-zo-signal-700 dark:text-zo-signal-300" }, Ky = { class: "flex items-center gap-2" }, Wy = { class: "flex-1 select-all break-all rounded border border-zo-signal-300 bg-white px-3 py-2 font-mono text-sm dark:border-zo-signal-700 dark:bg-dark-800" }, Gy = { class: "text-xs text-zo-signal-600 dark:text-zo-signal-400" }, Yy = {
  class: "card",
  "data-testid": "overload-cooldown-settings"
}, Qy = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, Xy = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, Jy = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, Zy = { class: "space-y-5 p-6" }, eb = {
  key: 0,
  class: "flex items-center gap-2 text-gray-500"
}, tb = { class: "flex items-center justify-between" }, ab = { class: "font-medium text-gray-900 dark:text-white" }, nb = { class: "text-sm text-gray-500 dark:text-gray-400" }, sb = {
  key: 0,
  class: "space-y-4 border-t border-gray-100 pt-4 dark:border-dark-700"
}, ib = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, ob = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, lb = {
  class: "card",
  "data-testid": "rate-limit-429-cooldown-settings"
}, rb = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, db = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, cb = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, ub = { class: "space-y-5 p-6" }, mb = {
  key: 0,
  class: "flex items-center gap-2 text-gray-500"
}, _b = { class: "flex items-center justify-between" }, pb = { class: "font-medium text-gray-900 dark:text-white" }, gb = { class: "text-sm text-gray-500 dark:text-gray-400" }, yb = {
  key: 0,
  class: "space-y-4 border-t border-gray-100 pt-4 dark:border-dark-700"
}, bb = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, hb = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, xb = {
  class: "card",
  "data-testid": "stream-timeout-settings"
}, fb = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, kb = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, vb = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, wb = { class: "space-y-5 p-6" }, Cb = {
  key: 0,
  class: "flex items-center gap-2 text-gray-500"
}, Sb = { class: "flex items-center justify-between" }, Ab = { class: "font-medium text-gray-900 dark:text-white" }, Tb = { class: "text-sm text-gray-500 dark:text-gray-400" }, Eb = {
  key: 0,
  class: "space-y-4 border-t border-gray-100 pt-4 dark:border-dark-700"
}, Ub = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Vb = { value: "temp_unsched" }, Pb = { value: "error" }, $b = { value: "none" }, Rb = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Lb = { key: 0 }, Mb = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Db = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Ob = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Ib = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, zb = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Nb = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Fb = {
  class: "card",
  "data-testid": "rectifier-settings"
}, Hb = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, Bb = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, jb = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, qb = { class: "space-y-5 p-6" }, Kb = {
  key: 0,
  class: "flex items-center gap-2 text-gray-500"
}, Wb = { class: "flex items-center justify-between" }, Gb = { class: "font-medium text-gray-900 dark:text-white" }, Yb = { class: "text-sm text-gray-500 dark:text-gray-400" }, Qb = {
  key: 0,
  class: "space-y-4 border-t border-gray-100 pt-4 dark:border-dark-700"
}, Xb = { class: "flex items-center justify-between" }, Jb = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Zb = { class: "text-xs text-gray-500 dark:text-gray-400" }, eh = { class: "flex items-center justify-between" }, th = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, ah = { class: "text-xs text-gray-500 dark:text-gray-400" }, nh = { class: "flex items-center justify-between" }, sh = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, ih = { class: "text-xs text-gray-500 dark:text-gray-400" }, oh = {
  key: 0,
  class: "ml-4 space-y-3 border-l-2 border-gray-200 pl-4 dark:border-dark-600"
}, lh = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, rh = { class: "text-xs text-gray-500 dark:text-gray-400" }, dh = ["onUpdate:modelValue", "placeholder"], ch = ["onClick"], uh = {
  class: "card",
  "data-testid": "beta-policy-settings"
}, mh = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, _h = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, ph = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, gh = { class: "space-y-5 p-6" }, yh = {
  key: 0,
  class: "flex items-center gap-2 text-gray-500"
}, bh = { class: "mb-3 flex items-center gap-2" }, hh = { class: "text-sm font-medium text-gray-900 dark:text-white" }, xh = { class: "rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-500 dark:bg-dark-700 dark:text-gray-400" }, fh = { class: "grid grid-cols-1 gap-4 sm:grid-cols-2" }, kh = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, vh = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, wh = {
  key: 0,
  class: "mt-3"
}, Ch = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Sh = ["onUpdate:modelValue", "placeholder"], Ah = { class: "mt-1 text-xs text-gray-400 dark:text-gray-500" }, Th = {
  key: 1,
  class: "mt-3"
}, Eh = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Uh = { class: "flex flex-wrap gap-2" }, Vh = ["onClick", "title"], Ph = { class: "mt-3" }, $h = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Rh = { class: "mb-2 text-xs text-gray-400 dark:text-gray-500" }, Lh = ["onUpdate:modelValue", "placeholder"], Mh = ["onClick"], Dh = ["onClick"], Oh = { class: "flex flex-wrap items-center gap-1.5" }, Ih = { class: "text-xs text-gray-400 dark:text-gray-500" }, zh = ["onClick"], Nh = {
  key: 2,
  class: "mt-3"
}, Fh = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Hh = { class: "mt-1 text-xs text-gray-400 dark:text-gray-500" }, Bh = {
  key: 0,
  class: "mt-2"
}, jh = ["onUpdate:modelValue", "placeholder"], qh = { class: "mt-1 text-xs text-gray-400 dark:text-gray-500" }, Kh = { class: "card console-card-motion-static" }, Wh = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, Gh = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, Yh = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, Qh = { class: "space-y-5 p-6" }, Xh = {
  key: 0,
  class: "rounded-lg border border-dashed border-gray-200 p-6 text-center text-sm text-gray-500 dark:border-dark-600 dark:text-gray-400"
}, Jh = { class: "mb-3 flex items-center justify-between" }, Zh = { class: "text-sm font-medium text-gray-900 dark:text-white" }, ex = ["onClick", "title"], tx = ["data-testid"], ax = { class: "font-medium text-gray-700 dark:text-gray-300" }, nx = { class: "inline-flex items-center rounded bg-primary-50 px-2 py-0.5 font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300" }, sx = { class: "font-medium text-gray-700 dark:text-gray-300" }, ix = { class: "inline-flex items-center rounded bg-gray-100 px-2 py-0.5 font-medium text-gray-700 dark:bg-dark-600 dark:text-gray-300" }, ox = { class: "grid grid-cols-1 gap-4 md:grid-cols-3" }, lx = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, rx = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, dx = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, cx = { class: "mt-3" }, ux = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, mx = { class: "mb-2 text-xs text-gray-400 dark:text-gray-500" }, _x = {
  key: 0,
  class: "mt-3"
}, px = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, gx = ["onUpdate:modelValue", "placeholder"], yx = { class: "mt-1 text-xs text-gray-400 dark:text-gray-500" }, bx = ["aria-labelledby", "aria-describedby"], hx = ["id"], xx = ["id"], fx = ["onUpdate:modelValue", "placeholder"], kx = ["onClick"], vx = ["onClick"], wx = {
  key: 1,
  class: "mt-3"
}, Cx = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, Sx = { class: "mt-1 text-xs text-gray-400 dark:text-gray-500" }, Ax = {
  key: 0,
  class: "mt-2"
}, Tx = ["onUpdate:modelValue", "placeholder"], Ex = { class: "mt-2 text-xs text-gray-400 dark:text-gray-500" }, Ux = { class: "card" }, Vx = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, Px = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, $x = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, Rx = { class: "space-y-5 p-6" }, Lx = { class: "flex items-center justify-between" }, Mx = { class: "font-medium text-gray-900 dark:text-white" }, Dx = { class: "text-sm text-gray-500 dark:text-gray-400" }, Ox = { class: "flex items-center justify-between border-t border-gray-100 pt-4 dark:border-dark-700" }, Ix = { class: "font-medium text-gray-900 dark:text-white" }, zx = { class: "text-sm text-gray-500 dark:text-gray-400" }, Nx = { class: "border-t border-gray-100 pt-4 dark:border-dark-700" }, Fx = { class: "font-medium text-gray-900 dark:text-white" }, Hx = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, Bx = { class: "mt-3 rounded-lg border border-gray-300 bg-white p-2 dark:border-dark-500 dark:bg-dark-700" }, jx = { class: "flex flex-wrap items-center gap-2" }, qx = ["onClick"], Kx = { class: "flex min-w-[220px] flex-1 items-center gap-1 rounded border border-transparent px-2 py-1 focus-within:border-primary-300 dark:focus-within:border-primary-700" }, Wx = ["placeholder"], Gx = { class: "mt-2 text-xs text-gray-500 dark:text-gray-400" }, Yx = { class: "flex items-center justify-between border-t border-gray-100 pt-4 dark:border-dark-700" }, Qx = { class: "font-medium text-gray-900 dark:text-white" }, Xx = { class: "text-sm text-gray-500 dark:text-gray-400" }, Jx = { class: "flex items-center justify-between border-t border-gray-100 pt-4 dark:border-dark-700" }, Zx = { class: "font-medium text-gray-900 dark:text-white" }, ef = { class: "text-sm text-gray-500 dark:text-gray-400" }, tf = { class: "flex items-center justify-between border-t border-gray-100 pt-4 dark:border-dark-700" }, af = { class: "font-medium text-gray-900 dark:text-white" }, nf = { class: "text-sm text-gray-500 dark:text-gray-400" }, sf = {
  key: 0,
  class: "flex items-center justify-between border-t border-gray-100 pt-4 dark:border-dark-700"
}, of = { class: "font-medium text-gray-900 dark:text-white" }, lf = { class: "text-sm text-gray-500 dark:text-gray-400" }, rf = {
  key: 1,
  class: "border-t border-gray-100 pt-4 dark:border-dark-700"
}, df = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, cf = ["placeholder"], uf = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, mf = { class: "mt-4" }, _f = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, pf = ["placeholder"], gf = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, yf = { class: "flex items-center justify-between border-t border-gray-100 pt-4 dark:border-dark-700" }, bf = { class: "font-medium text-gray-900 dark:text-white" }, hf = { class: "text-sm text-gray-500 dark:text-gray-400" }, xf = {
  key: 0,
  class: "mt-2 text-sm text-zo-alert-600 dark:text-zo-alert-400"
}, ff = {
  class: "border-t border-gray-100 pt-4 dark:border-dark-700",
  "data-testid": "passkey-settings"
}, kf = { class: "flex items-start justify-between gap-4" }, vf = { class: "font-medium text-gray-900 dark:text-white" }, wf = { class: "text-sm text-gray-500 dark:text-gray-400" }, Cf = { class: "font-medium" }, Sf = { class: "mt-1 break-all" }, Af = { class: "mt-1 break-all" }, Tf = {
  key: 0,
  class: "mt-2"
}, Ef = { class: "flex items-center justify-between border-t border-gray-100 pt-4 dark:border-dark-700" }, Uf = { class: "font-medium text-gray-900 dark:text-white" }, Vf = { class: "text-sm text-gray-500 dark:text-gray-400" }, Pf = { class: "flex items-center justify-between border-t border-gray-100 pt-4 dark:border-dark-700" }, $f = { class: "font-medium text-gray-900 dark:text-white" }, Rf = { class: "text-sm text-gray-500 dark:text-gray-400" }, Lf = { class: "flex items-center justify-between border-t border-gray-100 pt-4 dark:border-dark-700" }, Mf = { class: "font-medium text-gray-900 dark:text-white" }, Df = { class: "text-sm text-gray-500 dark:text-gray-400" }, Of = { class: "card" }, If = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, zf = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, Nf = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, Ff = { class: "space-y-5 p-6" }, Hf = { class: "flex items-center justify-between gap-4" }, Bf = { class: "font-medium text-gray-900 dark:text-white" }, jf = { class: "text-sm text-gray-500 dark:text-gray-400" }, qf = {
  key: 0,
  class: "border-t border-gray-100 pt-4 dark:border-dark-700"
}, Kf = {
  for: "forwarded-client-ip-headers",
  class: "font-medium text-gray-900 dark:text-white"
}, Wf = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, Gf = { class: "mt-3 rounded-lg border border-gray-300 bg-white p-2 dark:border-dark-500 dark:bg-dark-700" }, Yf = { class: "flex flex-wrap items-center gap-2" }, Qf = ["aria-label", "onClick"], Xf = { class: "flex min-w-[220px] flex-1 items-center gap-1 rounded border border-transparent px-2 py-1 focus-within:border-primary-300 dark:focus-within:border-primary-700" }, Jf = ["placeholder"], Zf = { class: "mt-2 text-xs text-gray-500 dark:text-gray-400" }, e1 = { class: "card" }, t1 = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, a1 = { class: "flex items-center gap-2" }, n1 = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, s1 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, i1 = { class: "space-y-5 p-6" }, o1 = {
  key: 0,
  class: "flex items-center gap-2 text-gray-500"
}, l1 = { class: "rounded-lg border border-sky-200 bg-sky-50 p-4 dark:border-sky-800 dark:bg-sky-900/20" }, r1 = { class: "flex items-start" }, d1 = { class: "ml-3 text-sm text-sky-700 dark:text-sky-300" }, c1 = { class: "flex items-center justify-between" }, u1 = { class: "font-medium text-gray-900 dark:text-white" }, m1 = { class: "text-sm text-gray-500 dark:text-gray-400" }, _1 = {
  key: 0,
  class: "space-y-5 border-t border-gray-100 pt-4 dark:border-dark-700"
}, p1 = { class: "grid grid-cols-1 gap-6 sm:grid-cols-2" }, g1 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, y1 = { class: "flex items-center gap-2" }, b1 = { class: "text-sm text-gray-500 dark:text-gray-400" }, h1 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, x1 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, f1 = { class: "flex items-center gap-2" }, k1 = { class: "text-sm text-gray-500 dark:text-gray-400" }, v1 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, w1 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, C1 = { class: "flex items-center gap-2" }, S1 = { class: "text-sm text-gray-500 dark:text-gray-400" }, A1 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, T1 = { class: "flex items-center justify-between border-t border-gray-100 pt-4 dark:border-dark-700" }, E1 = { class: "font-medium text-gray-900 dark:text-white" }, U1 = { class: "text-sm text-gray-500 dark:text-gray-400" }, V1 = { class: "card" }, P1 = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, $1 = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, R1 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, L1 = { class: "space-y-5 p-6" }, M1 = { class: "flex items-center justify-between" }, D1 = { class: "font-medium text-gray-900 dark:text-white" }, O1 = { class: "text-sm text-gray-500 dark:text-gray-400" }, I1 = {
  key: 0,
  class: "border-t border-gray-100 pt-4 dark:border-dark-700"
}, z1 = { class: "mb-6" }, N1 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, F1 = { class: "grid grid-cols-3 gap-2 rounded-lg bg-gray-100 p-1 dark:bg-dark-700" }, H1 = {
  key: 0,
  class: "grid grid-cols-1 gap-6"
}, B1 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, j1 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, q1 = {
  href: "https://dash.cloudflare.com/",
  target: "_blank",
  class: "text-primary-600 hover:text-primary-500"
}, K1 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, W1 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, G1 = { key: 1 }, Y1 = { class: "mb-6 max-w-sm" }, Q1 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, X1 = { class: "grid grid-cols-2 gap-2 rounded-lg bg-gray-100 p-1 dark:bg-dark-700" }, J1 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Z1 = { class: "grid grid-cols-1 gap-6 md:grid-cols-2" }, ek = { class: "md:col-span-2" }, tk = { class: "text-sm font-semibold text-gray-900 dark:text-white" }, ak = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, nk = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, sk = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, ik = ["placeholder"], ok = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, lk = { class: "border-t border-gray-100 pt-5 md:col-span-2 dark:border-dark-700" }, rk = { class: "text-sm font-semibold text-gray-900 dark:text-white" }, dk = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, ck = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, uk = ["placeholder"], mk = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, _k = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, pk = ["placeholder"], gk = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, yk = { class: "mt-5 text-xs text-gray-500 dark:text-gray-400" }, bk = { class: "mt-2 text-xs text-gray-500 dark:text-gray-400" }, hk = { class: "mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm" }, xk = ["href"], fk = ["href"], kk = ["href"], vk = {
  key: 2,
  class: "grid grid-cols-1 gap-6"
}, wk = { class: "grid grid-cols-1 gap-6 sm:grid-cols-2" }, Ck = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Sk = { class: "grid grid-cols-2 gap-2 rounded-lg bg-gray-100 p-1 dark:bg-dark-700" }, Ak = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Tk = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Ek = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Uk = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Vk = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Pk = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, $k = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Rk = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Lk = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Mk = { class: "card" }, Dk = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, Ok = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, Ik = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, zk = { class: "space-y-5 p-6" }, Nk = { class: "flex items-center justify-between" }, Fk = { class: "font-medium text-gray-900 dark:text-white" }, Hk = { class: "text-sm text-gray-500 dark:text-gray-400" }, Bk = {
  key: 0,
  class: "border-t border-gray-100 pt-4 dark:border-dark-700"
}, jk = { class: "grid grid-cols-1 gap-6" }, qk = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Kk = ["placeholder"], Wk = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Gk = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Yk = ["placeholder"], Qk = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Xk = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Jk = ["placeholder"], Zk = { class: "mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3" }, ev = {
  key: 0,
  class: "select-all break-all rounded bg-gray-50 px-2 py-1 font-mono text-xs text-gray-600 dark:bg-dark-800 dark:text-gray-300"
}, tv = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, av = { class: "card" }, nv = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, sv = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, iv = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, ov = { class: "space-y-6 p-6" }, lv = { class: "grid grid-cols-1 gap-6 xl:grid-cols-2" }, rv = { class: "rounded-lg border border-gray-200 p-4 dark:border-dark-700" }, dv = { class: "flex items-start justify-between gap-4" }, cv = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, uv = {
  key: 0,
  class: "mt-4 space-y-4"
}, mv = { class: "rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-600 dark:bg-dark-800 dark:text-gray-300" }, _v = { class: "grid grid-cols-1 gap-4 lg:grid-cols-2" }, pv = ["placeholder"], gv = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, yv = { class: "mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3" }, bv = {
  key: 0,
  class: "select-all break-all rounded bg-gray-50 px-2 py-1 font-mono text-xs text-gray-600 dark:bg-dark-800 dark:text-gray-300"
}, hv = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, xv = { class: "rounded-lg border border-gray-200 p-4 dark:border-dark-700" }, fv = { class: "flex items-start justify-between gap-4" }, kv = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, vv = {
  key: 0,
  class: "mt-4 space-y-4"
}, wv = { class: "rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-600 dark:bg-dark-800 dark:text-gray-300" }, Cv = { class: "grid grid-cols-1 gap-4 lg:grid-cols-2" }, Sv = ["placeholder"], Av = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Tv = { class: "mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3" }, Ev = {
  key: 0,
  class: "select-all break-all rounded bg-gray-50 px-2 py-1 font-mono text-xs text-gray-600 dark:bg-dark-800 dark:text-gray-300"
}, Uv = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Vv = { class: "card" }, Pv = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, $v = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, Rv = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, Lv = { class: "space-y-5 p-6" }, Mv = { class: "flex items-center justify-between" }, Dv = { class: "font-medium text-gray-900 dark:text-white" }, Ov = { class: "text-sm text-gray-500 dark:text-gray-400" }, Iv = {
  key: 0,
  class: "space-y-6 border-t border-gray-100 pt-4 dark:border-dark-700"
}, zv = { class: "space-y-4" }, Nv = { class: "rounded-lg border border-gray-200 p-4 dark:border-dark-700" }, Fv = { class: "flex items-start justify-between gap-4" }, Hv = { class: "font-medium text-gray-900 dark:text-white" }, Bv = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, jv = {
  key: 0,
  class: "mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2"
}, qv = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Kv = ["placeholder"], Wv = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Gv = ["placeholder"], Yv = { class: "rounded-lg border border-gray-200 p-4 dark:border-dark-700" }, Qv = { class: "flex items-start justify-between gap-4" }, Xv = { class: "font-medium text-gray-900 dark:text-white" }, Jv = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, Zv = {
  key: 0,
  class: "mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2"
}, e2 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, t2 = ["placeholder"], a2 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, n2 = ["placeholder"], s2 = { class: "rounded-lg border border-gray-200 p-4 dark:border-dark-700" }, i2 = { class: "flex items-start justify-between gap-4" }, o2 = { class: "font-medium text-gray-900 dark:text-white" }, l2 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, r2 = {
  key: 0,
  class: "mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2"
}, d2 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, c2 = ["placeholder"], u2 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, m2 = ["placeholder"], _2 = {
  key: 0,
  class: "rounded-lg border border-zo-alert-200 bg-zo-alert-50 px-4 py-3 text-sm text-zo-alert-700 dark:border-zo-alert-900/40 dark:bg-zo-alert-900/10 dark:text-zo-alert-300"
}, p2 = { class: "grid grid-cols-1 gap-6 lg:grid-cols-2" }, g2 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, y2 = ["placeholder"], b2 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, h2 = { class: "mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3" }, x2 = {
  key: 0,
  class: "select-all break-all rounded bg-gray-50 px-2 py-1 font-mono text-xs text-gray-600 dark:bg-dark-800 dark:text-gray-300"
}, f2 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, k2 = ["placeholder"], v2 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, w2 = { class: "card" }, C2 = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, S2 = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, A2 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, T2 = { class: "space-y-5 p-6" }, E2 = { class: "flex items-center justify-between" }, U2 = { class: "font-medium text-gray-900 dark:text-white" }, V2 = { class: "text-sm text-gray-500 dark:text-gray-400" }, P2 = {
  key: 0,
  class: "border-t border-gray-100 pt-4 dark:border-dark-700"
}, $2 = { class: "grid grid-cols-1 gap-6" }, R2 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, L2 = ["placeholder"], M2 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, D2 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, O2 = ["placeholder"], I2 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, z2 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, N2 = ["placeholder"], F2 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, H2 = { class: "border-t border-gray-100 pt-4 dark:border-dark-700" }, B2 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, j2 = { class: "mb-3 text-xs text-gray-500 dark:text-gray-400" }, q2 = { class: "space-y-2" }, K2 = { class: "flex cursor-pointer items-center gap-3" }, W2 = { class: "text-sm text-gray-700 dark:text-gray-300" }, G2 = { class: "flex cursor-pointer items-center gap-3" }, Y2 = { class: "text-sm text-gray-700 dark:text-gray-300" }, Q2 = {
  key: 0,
  class: "flex items-center justify-between pt-4 border-t border-gray-100 dark:border-dark-700"
}, X2 = { class: "font-medium text-gray-900 dark:text-white" }, J2 = { class: "text-sm text-gray-500 dark:text-gray-400" }, Z2 = {
  key: 1,
  class: "pt-4 border-t border-gray-100 dark:border-dark-700 space-y-2"
}, ew = { class: "flex items-center justify-between" }, tw = { class: "font-medium text-gray-900 dark:text-white" }, aw = { class: "text-sm text-gray-500 dark:text-gray-400" }, nw = {
  key: 0,
  class: "space-y-2"
}, sw = { class: "flex items-center gap-2" }, iw = { class: "text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap min-w-[5rem]" }, ow = { class: "flex items-center gap-2" }, lw = { class: "text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap min-w-[5rem]" }, rw = ["placeholder"], dw = {
  key: 1,
  class: "text-xs text-gray-400 dark:text-gray-500"
}, cw = {
  key: 2,
  class: "pt-4 border-t border-gray-100 dark:border-dark-700 space-y-2"
}, uw = { class: "flex items-center justify-between" }, mw = { class: "font-medium text-gray-900 dark:text-white" }, _w = { class: "text-sm text-gray-500 dark:text-gray-400" }, pw = { class: "text-xs text-zo-alert-600 dark:text-zo-alert-400 mt-1" }, gw = {
  key: 0,
  class: "space-y-2"
}, yw = { class: "flex items-center gap-2" }, bw = { class: "text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap min-w-[5rem]" }, hw = { class: "flex items-center gap-2" }, xw = { class: "text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap min-w-[5rem]" }, fw = ["placeholder"], kw = {
  key: 1,
  class: "text-xs text-gray-400 dark:text-gray-500"
}, vw = {
  key: 3,
  class: "pt-4 border-t border-gray-100 dark:border-dark-700 space-y-2"
}, ww = { class: "flex items-center justify-between" }, Cw = { class: "font-medium text-gray-900 dark:text-white" }, Sw = { class: "text-sm text-gray-500 dark:text-gray-400" }, Aw = { class: "text-xs text-zo-alert-600 dark:text-zo-alert-400 mt-1" }, Tw = {
  key: 0,
  class: "space-y-2"
}, Ew = { class: "flex items-center gap-2" }, Uw = { class: "text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap min-w-[5rem]" }, Vw = { class: "flex items-center gap-2" }, Pw = { class: "text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap min-w-[5rem]" }, $w = ["placeholder"], Rw = {
  key: 1,
  class: "text-xs text-gray-400 dark:text-gray-500"
}, Lw = { class: "card" }, Mw = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, Dw = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, Ow = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, Iw = { class: "space-y-5 p-6" }, zw = { class: "flex items-center justify-between" }, Nw = { class: "font-medium text-gray-900 dark:text-white" }, Fw = { class: "text-sm text-gray-500 dark:text-gray-400" }, Hw = {
  key: 0,
  class: "space-y-6 border-t border-gray-100 pt-4 dark:border-dark-700"
}, Bw = { class: "grid grid-cols-1 gap-6 lg:grid-cols-3" }, jw = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, qw = ["placeholder"], Kw = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Ww = ["placeholder"], Gw = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Yw = ["placeholder"], Qw = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Xw = { class: "grid grid-cols-1 gap-6 lg:grid-cols-2" }, Jw = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Zw = ["placeholder"], e4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, t4 = ["placeholder"], a4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, n4 = ["placeholder"], s4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, i4 = ["placeholder"], o4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, l4 = ["placeholder"], r4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, d4 = ["placeholder"], c4 = { class: "grid grid-cols-1 gap-6 lg:grid-cols-2" }, u4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, m4 = ["placeholder"], _4 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, p4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, g4 = ["placeholder"], y4 = { class: "mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3" }, b4 = {
  key: 0,
  class: "select-all break-all rounded bg-gray-50 px-2 py-1 font-mono text-xs text-gray-600 dark:bg-dark-800 dark:text-gray-300"
}, h4 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, x4 = { class: "lg:col-span-2" }, f4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, k4 = ["placeholder"], v4 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, w4 = { class: "grid grid-cols-1 gap-6 lg:grid-cols-3" }, C4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, S4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, A4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, T4 = ["placeholder"], E4 = { class: "grid grid-cols-1 gap-6 lg:grid-cols-3" }, U4 = { class: "flex items-center justify-between rounded border border-gray-200 px-4 py-3 dark:border-dark-700" }, V4 = { class: "font-medium text-gray-900 dark:text-white" }, P4 = { class: "flex items-center justify-between rounded border border-gray-200 px-4 py-3 dark:border-dark-700" }, $4 = { class: "font-medium text-gray-900 dark:text-white" }, R4 = { class: "flex items-center justify-between rounded border border-gray-200 px-4 py-3 dark:border-dark-700" }, L4 = { class: "font-medium text-gray-900 dark:text-white" }, M4 = { class: "grid grid-cols-1 gap-6 lg:grid-cols-3" }, D4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, O4 = ["placeholder"], I4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, z4 = ["placeholder"], N4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, F4 = ["placeholder"], H4 = { class: "card" }, B4 = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, j4 = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, q4 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, K4 = { class: "space-y-6 p-6" }, W4 = { class: "grid grid-cols-1 gap-6 md:grid-cols-2" }, G4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Y4 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Q4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, X4 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, J4 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Z4 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, e5 = { class: "border-t border-gray-100 pt-4 dark:border-dark-700" }, t5 = { class: "mb-3 flex items-center justify-between" }, a5 = { class: "font-medium text-gray-900 dark:text-white" }, n5 = { class: "text-sm text-gray-500 dark:text-gray-400" }, s5 = ["disabled"], i5 = {
  key: 0,
  class: "rounded border border-dashed border-gray-300 px-4 py-3 text-sm text-gray-500 dark:border-dark-600 dark:text-gray-400"
}, o5 = {
  key: 1,
  class: "space-y-3"
}, l5 = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, r5 = {
  key: 1,
  class: "text-gray-400"
}, d5 = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, c5 = ["onUpdate:modelValue"], u5 = { class: "flex items-end" }, m5 = ["onClick"], _5 = { class: "border-t border-gray-100 pt-4 dark:border-dark-700" }, p5 = { class: "mb-3" }, g5 = { class: "font-medium text-gray-900 dark:text-white" }, y5 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, b5 = { class: "mt-0.5 text-xs text-zo-alert-600 dark:text-zo-alert-400" }, h5 = { class: "overflow-x-auto" }, x5 = { class: "min-w-full text-sm" }, f5 = { class: "text-left text-xs text-gray-500 dark:text-gray-400" }, k5 = { class: "pb-2 pr-4 font-medium" }, v5 = { class: "pb-2 pr-4 font-medium" }, w5 = { class: "pb-2 pr-4 font-medium" }, C5 = { class: "pb-2 font-medium" }, S5 = { class: "space-y-2" }, A5 = { class: "pr-4 py-1" }, T5 = { class: "font-mono text-xs text-gray-700 dark:text-gray-300" }, E5 = { class: "pr-4 py-1" }, U5 = ["onUpdate:modelValue", "placeholder"], V5 = { class: "pr-4 py-1" }, P5 = ["onUpdate:modelValue", "placeholder"], $5 = { class: "py-1" }, R5 = ["onUpdate:modelValue", "placeholder"], L5 = { class: "card" }, M5 = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, D5 = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, O5 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, I5 = { class: "space-y-6 p-6" }, z5 = { class: "flex items-center justify-between rounded border border-gray-200 px-4 py-3 dark:border-dark-700" }, N5 = { class: "font-medium text-gray-900 dark:text-white" }, F5 = { class: "text-sm text-gray-500 dark:text-gray-400" }, H5 = { class: "space-y-4" }, B5 = { class: "flex items-center justify-between gap-4" }, j5 = { class: "font-medium text-gray-900 dark:text-white" }, q5 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, K5 = ["data-testid"], W5 = { class: "text-sm text-gray-500 dark:text-gray-400" }, G5 = { class: "grid grid-cols-1 gap-4 md:grid-cols-2" }, Y5 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Q5 = ["onUpdate:modelValue"], X5 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, J5 = ["onUpdate:modelValue"], Z5 = { class: "flex items-center justify-between rounded border border-gray-200 px-4 py-3 dark:border-dark-700" }, e3 = { class: "font-medium text-gray-900 dark:text-white" }, t3 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, a3 = { class: "mb-3 flex items-center justify-between" }, n3 = { class: "font-medium text-gray-900 dark:text-white" }, s3 = { class: "text-sm text-gray-500 dark:text-gray-400" }, i3 = ["onClick", "disabled"], o3 = {
  key: 0,
  class: "rounded border border-dashed border-gray-300 px-4 py-3 text-sm text-gray-500 dark:border-dark-600 dark:text-gray-400"
}, l3 = {
  key: 1,
  class: "space-y-3"
}, r3 = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, d3 = {
  key: 1,
  class: "text-gray-400"
}, c3 = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, u3 = ["onUpdate:modelValue"], m3 = { class: "flex items-end" }, _3 = ["onClick"], p3 = { class: "border-t border-gray-100 pt-4 dark:border-dark-700" }, g3 = { class: "mb-3" }, y3 = { class: "font-medium text-gray-900 dark:text-white" }, b3 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, h3 = { class: "overflow-x-auto" }, x3 = { class: "min-w-full text-sm" }, f3 = { class: "text-left text-xs text-gray-500 dark:text-gray-400" }, k3 = { class: "pb-2 pr-4 font-medium" }, v3 = { class: "pb-2 pr-4 font-medium" }, w3 = { class: "pb-2 pr-4 font-medium" }, C3 = { class: "pb-2 font-medium" }, S3 = { class: "pr-4 py-1" }, A3 = { class: "font-mono text-xs text-gray-700 dark:text-gray-300" }, T3 = { class: "pr-4 py-1" }, E3 = ["onUpdate:modelValue", "placeholder"], U3 = { class: "pr-4 py-1" }, V3 = ["onUpdate:modelValue", "placeholder"], P3 = { class: "py-1" }, $3 = ["onUpdate:modelValue", "placeholder"], R3 = { class: "card" }, L3 = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, M3 = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, D3 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, O3 = { class: "p-6" }, I3 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, z3 = ["placeholder"], N3 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, F3 = { class: "mt-4" }, H3 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, B3 = ["placeholder"], j3 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, q3 = { class: "card" }, K3 = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, W3 = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, G3 = { class: "p-6 space-y-4" }, Y3 = { class: "text-base font-semibold text-gray-900 dark:text-white" }, Q3 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, X3 = { class: "grid gap-4 sm:grid-cols-2" }, J3 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, Z3 = ["placeholder"], e8 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, t8 = ["placeholder"], a8 = { class: "text-xs text-gray-500 dark:text-gray-400" }, n8 = { class: "block text-sm font-medium text-gray-700 dark:text-gray-300" }, s8 = { class: "mb-2 mt-1 text-xs text-gray-500 dark:text-gray-400" }, i8 = ["onUpdate:modelValue"], o8 = { value: "header_exact" }, l8 = { value: "header_prefix" }, r8 = { value: "body_path" }, d8 = ["onUpdate:modelValue", "placeholder"], c8 = { class: "flex shrink-0 items-center gap-1 text-xs text-gray-600 dark:text-gray-400" }, u8 = ["onUpdate:modelValue"], m8 = ["onClick"], _8 = {
  key: 0,
  class: "mt-2 text-xs text-zo-alert-600 dark:text-zo-alert-500"
}, p8 = { class: "flex items-center justify-between" }, g8 = { class: "pr-4" }, y8 = { class: "block text-sm font-medium text-gray-700 dark:text-gray-300" }, b8 = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, h8 = { class: "block text-sm font-medium text-gray-700 dark:text-gray-300" }, x8 = { class: "mb-2 mt-1 text-xs text-gray-500 dark:text-gray-400" }, f8 = ["onUpdate:modelValue", "placeholder"], k8 = ["onUpdate:modelValue", "placeholder"], v8 = ["onClick"], w8 = { class: "block text-sm font-medium text-gray-700 dark:text-gray-300" }, C8 = { class: "mb-2 mt-1 text-xs text-gray-500 dark:text-gray-400" }, S8 = ["onUpdate:modelValue", "placeholder"], A8 = ["onUpdate:modelValue", "placeholder"], T8 = ["title"], E8 = ["onUpdate:modelValue"], U8 = ["onClick"], V8 = {
  class: "card",
  "data-testid": "upstream-billing-probe-settings"
}, P8 = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, $8 = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, R8 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, L8 = { class: "space-y-5 p-6" }, M8 = {
  key: 0,
  class: "flex items-center gap-2 text-gray-500"
}, D8 = { class: "flex items-center justify-between gap-4" }, O8 = { class: "font-medium text-gray-900 dark:text-white" }, I8 = { class: "text-sm text-gray-500 dark:text-gray-400" }, z8 = {
  key: 0,
  class: "border-t border-gray-100 pt-4 dark:border-dark-700"
}, N8 = {
  class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300",
  for: "upstream-billing-probe-interval"
}, F8 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, H8 = {
  class: "card",
  "data-testid": "ollama-cloud-usage-global-settings"
}, B8 = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, j8 = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, q8 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, K8 = { class: "space-y-5 p-6" }, W8 = {
  key: 0,
  class: "flex items-center gap-2 text-gray-500"
}, G8 = { class: "flex items-center justify-between gap-4" }, Y8 = { class: "font-medium text-gray-900 dark:text-white" }, Q8 = { class: "text-sm text-gray-500 dark:text-gray-400" }, X8 = {
  key: 0,
  class: "space-y-4 border-t border-gray-100 pt-4 dark:border-dark-700"
}, J8 = {
  class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300",
  for: "ollama-cloud-usage-debounce"
}, Z8 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, e6 = {
  class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300",
  for: "ollama-cloud-usage-interval"
}, t6 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, a6 = { class: "card" }, n6 = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, s6 = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, i6 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, o6 = { class: "space-y-5 p-6" }, l6 = { class: "flex items-center justify-between" }, r6 = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, d6 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, c6 = { class: "border-t border-gray-100 pt-4 dark:border-dark-700" }, u6 = { class: "mb-3" }, m6 = { class: "font-medium text-gray-900 dark:text-white" }, _6 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, p6 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, g6 = { class: "mt-0.5 text-xs text-zo-alert-600 dark:text-zo-alert-400" }, y6 = { class: "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3" }, b6 = { class: "flex items-start justify-between gap-3" }, h6 = { class: "font-mono text-sm font-medium text-gray-900 dark:text-white" }, x6 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, f6 = ["onUpdate:modelValue", "data-testid"], k6 = {
  key: 0,
  class: "flex items-center justify-between border-t border-gray-100 pt-5 dark:border-dark-700"
}, v6 = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, w6 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, C6 = {
  key: 1,
  class: "flex flex-col items-stretch gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6 dark:border-dark-700"
}, S6 = { class: "min-w-0" }, A6 = {
  class: "text-sm font-medium text-gray-700 dark:text-gray-300",
  for: "openai-oauth-scheduling-rate-multiplier"
}, T6 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, E6 = { class: "relative w-full shrink-0 sm:w-32" }, U6 = { class: "flex items-center justify-between border-t border-gray-100 pt-5 dark:border-dark-700" }, V6 = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, P6 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, $6 = {
  key: 2,
  class: "flex items-center justify-between border-t border-gray-100 pt-5 dark:border-dark-700"
}, R6 = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, L6 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, M6 = {
  key: 3,
  class: "flex items-center justify-between border-t border-gray-100 pt-5 dark:border-dark-700"
}, D6 = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, O6 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, I6 = {
  key: 4,
  class: "flex flex-col items-stretch gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6 dark:border-dark-700"
}, z6 = { class: "min-w-0" }, N6 = {
  class: "text-sm font-medium text-gray-700 dark:text-gray-300",
  for: "openai-oauth-scheduling-rate-multiplier"
}, F6 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, H6 = { class: "relative w-full shrink-0 sm:w-32" }, B6 = {
  key: 5,
  class: "border-t border-gray-100 pt-5 dark:border-dark-700"
}, j6 = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, q6 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, K6 = { class: "mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5" }, W6 = { class: "text-xs font-medium text-gray-600 dark:text-gray-400" }, G6 = ["onUpdate:modelValue", "placeholder"], Y6 = { class: "card" }, Q6 = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, X6 = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, J6 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, Z6 = { class: "space-y-5 p-6" }, e7 = { class: "grid gap-5 border-b border-gray-100 pb-5 dark:border-dark-700 md:grid-cols-[minmax(0,1fr)_auto] md:items-end" }, t7 = {
  for: "grok-default-text-model",
  class: "text-sm font-medium text-gray-700 dark:text-gray-300"
}, a7 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, n7 = { class: "flex items-center justify-between gap-5 md:min-w-72" }, s7 = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, i7 = { class: "mt-0.5 max-w-sm text-xs text-gray-500 dark:text-gray-400" }, o7 = { class: "md:col-span-2" }, l7 = {
  for: "grok-default-base-url-mode",
  class: "text-sm font-medium text-gray-700 dark:text-gray-300"
}, r7 = { value: "cli" }, d7 = { value: "api" }, c7 = { value: "us-east-1" }, u7 = { value: "us-west-2" }, m7 = { value: "eu-west-1" }, _7 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, p7 = { class: "flex items-center justify-between" }, g7 = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, y7 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, b7 = { class: "flex items-center justify-between" }, h7 = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, x7 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, f7 = { class: "flex items-center justify-between" }, k7 = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, v7 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, w7 = { class: "flex items-center justify-between" }, C7 = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, S7 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, A7 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, T7 = { class: "space-y-3" }, E7 = { class: "min-w-0" }, U7 = { class: "text-sm font-medium text-gray-900 dark:text-white" }, V7 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, P7 = { class: "flex items-center gap-2" }, $7 = ["title", "aria-label", "onClick"], R7 = ["disabled", "onClick"], L7 = ["disabled", "onClick"], M7 = ["onClick"], D7 = { class: "grid gap-3 md:grid-cols-2" }, O7 = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-300" }, I7 = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-300" }, z7 = { class: "mt-3" }, N7 = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-300" }, F7 = ["onUpdate:modelValue", "onInput"], H7 = { class: "mt-3 grid gap-3 md:grid-cols-[minmax(0,1fr)_160px]" }, B7 = { class: "flex items-center justify-between gap-4" }, j7 = { class: "text-xs font-medium text-gray-600 dark:text-gray-300" }, q7 = { key: 0 }, K7 = { class: "mt-3 flex flex-wrap gap-2" }, W7 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, G7 = { class: "flex items-center justify-between" }, Y7 = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Q7 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, X7 = { class: "flex items-center justify-between" }, J7 = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Z7 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, eC = { class: "flex items-center justify-between" }, tC = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, aC = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, nC = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, sC = ["placeholder"], iC = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, oC = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, lC = ["placeholder"], rC = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, dC = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, cC = ["placeholder"], uC = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, mC = { class: "flex items-center justify-between" }, _C = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, pC = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, gC = {
  key: 0,
  class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400"
}, yC = { class: "card console-card-motion-static" }, bC = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, hC = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, xC = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, fC = { class: "space-y-5 p-6" }, kC = { class: "flex items-center justify-between" }, vC = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, wC = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, CC = {
  key: 0,
  class: "space-y-4"
}, SC = { class: "flex items-center justify-between" }, AC = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, TC = {
  key: 0,
  class: "rounded-lg border border-dashed border-gray-300 p-4 text-center text-sm text-gray-400 dark:border-dark-600"
}, EC = ["onClick"], UC = { class: "flex items-center gap-3" }, VC = { class: "text-xs text-gray-400" }, PC = {
  key: 0,
  class: "text-xs text-zo-signal-500"
}, $C = ["onClick"], RC = {
  key: 0,
  class: "space-y-3 border-t border-gray-100 px-4 pb-4 pt-3 dark:border-dark-700"
}, LC = { class: "text-xs text-gray-500" }, MC = { class: "relative" }, DC = ["onUpdate:modelValue", "type", "placeholder"], OC = {
  key: 0,
  class: "absolute inset-y-0 right-0 flex items-center pr-1.5"
}, IC = ["title", "onClick"], zC = {
  key: 0,
  class: "h-4 w-4",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor"
}, NC = {
  key: 1,
  class: "h-4 w-4",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor"
}, FC = ["title", "disabled", "onClick"], HC = { class: "grid grid-cols-2 gap-3" }, BC = { class: "text-xs text-gray-500" }, jC = ["onUpdate:modelValue"], qC = { class: "mt-0.5 text-xs text-gray-400" }, KC = { class: "text-xs text-gray-500" }, WC = ["value", "onInput"], GC = { class: "mt-0.5 text-xs text-gray-400" }, YC = { class: "flex items-center gap-2" }, QC = { class: "text-xs text-gray-500" }, XC = {
  key: 0,
  class: "flex-1 rounded-full bg-gray-200 dark:bg-dark-600",
  style: { height: "6px" }
}, JC = {
  key: 1,
  class: "flex-1"
}, ZC = { class: "text-xs text-gray-500" }, e9 = ["onClick"], t9 = { class: "flex items-end gap-3" }, a9 = { class: "flex-1" }, n9 = { class: "text-xs text-gray-500" }, s9 = { class: "mx-4 w-full max-w-lg rounded-xl bg-white p-6 shadow-xl dark:bg-dark-800" }, i9 = { class: "mb-4 text-lg font-semibold text-gray-900 dark:text-white" }, o9 = { class: "flex items-center gap-2" }, l9 = ["placeholder"], r9 = ["disabled"], d9 = {
  key: 0,
  class: "mt-4 max-h-80 overflow-y-auto rounded-lg bg-gray-50 p-4 dark:bg-dark-700"
}, c9 = { class: "mb-2 text-sm font-medium text-gray-700 dark:text-gray-300" }, u9 = {
  key: 0,
  class: "text-sm text-gray-400"
}, m9 = ["href"], _9 = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, p9 = { class: "mt-4 flex justify-end" }, g9 = { class: "card" }, y9 = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, b9 = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, h9 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, x9 = { class: "space-y-4 p-6" }, f9 = { class: "flex items-center justify-between" }, k9 = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, v9 = { class: "text-xs text-gray-500 dark:text-gray-400" }, w9 = { class: "toggle" }, C9 = { class: "card" }, S9 = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, A9 = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, T9 = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, E9 = { class: "space-y-6 p-6" }, U9 = { class: "flex items-center justify-between rounded-lg border border-zo-alert-200 bg-zo-alert-50 p-4 dark:border-zo-alert-800 dark:bg-zo-alert-900/20" }, V9 = { class: "text-sm font-medium text-gray-900 dark:text-white" }, P9 = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, $9 = { class: "grid grid-cols-1 gap-6 md:grid-cols-2" }, R9 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, L9 = ["placeholder"], M9 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, D9 = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, O9 = ["placeholder"], I9 = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, z9 = {
  class: "border-t border-gray-100 pt-4 dark:border-dark-700",
  "data-testid": "landing-notice-settings"
}, N9 = { class: "flex items-center justify-between gap-4" }, F9 = { class: "text-sm font-medium text-gray-900 dark:text-white" }, H9 = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, B9 = { class: "mt-2 text-xs text-gray-500 dark:text-gray-400" }, j9 = { class: "mt-4 grid grid-cols-1 gap-4 md:grid-cols-2" }, q9 = {
  for: "landing-notice-text",
  class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
}, K9 = ["placeholder"], W9 = {
  id: "landing-notice-text-help",
  class: "mt-1.5 flex items-start justify-between gap-3 text-xs text-gray-500 dark:text-gray-400"
}, G9 = { class: "shrink-0 tabular-nums" }, Y9 = {
  for: "landing-notice-url",
  class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
}, Q9 = ["placeholder", "aria-invalid"], X9 = { class: "border-t border-gray-100 pt-4 dark:border-dark-700" }, J9 = { class: "text-sm font-medium text-gray-900 dark:text-white" }, Z9 = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, eS = { class: "mt-4 divide-y divide-gray-100 dark:divide-dark-700" }, tS = { class: "flex items-center justify-between gap-4 py-3" }, aS = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, nS = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, sS = { class: "flex items-center justify-between gap-4 py-3" }, iS = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, oS = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, lS = { class: "grid grid-cols-1 gap-3 py-3 sm:grid-cols-[minmax(0,1fr)_12rem] sm:items-center" }, rS = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, dS = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, cS = { value: "header" }, uS = { value: "sidebar" }, mS = { class: "grid gap-4 py-4 lg:grid-cols-2" }, _S = {
  class: "rounded-lg border border-gray-200 p-3 dark:border-dark-600",
  "data-testid": "user-sidebar-order-section"
}, pS = { class: "cursor-pointer text-sm font-medium text-gray-700 dark:text-gray-300" }, gS = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, yS = {
  class: "mt-3 space-y-2",
  "data-testid": "user-sidebar-order-list"
}, bS = ["data-sidebar-path"], hS = { class: "w-5 shrink-0 text-center text-xs tabular-nums text-gray-400" }, xS = { class: "min-w-0 flex-1 truncate text-sm text-gray-700 dark:text-gray-300" }, fS = { class: "flex shrink-0 gap-1" }, kS = ["aria-label", "disabled", "onClick"], vS = ["aria-label", "disabled", "onClick"], wS = {
  class: "rounded-lg border border-gray-200 p-3 dark:border-dark-600",
  "data-testid": "admin-sidebar-order-section"
}, CS = { class: "cursor-pointer text-sm font-medium text-gray-700 dark:text-gray-300" }, SS = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, AS = {
  class: "mt-3 space-y-2",
  "data-testid": "admin-sidebar-order-list"
}, TS = ["data-sidebar-path"], ES = { class: "w-5 shrink-0 text-center text-xs tabular-nums text-gray-400" }, US = { class: "min-w-0 flex-1 truncate text-sm text-gray-700 dark:text-gray-300" }, VS = { class: "flex shrink-0 gap-1" }, PS = ["aria-label", "disabled", "onClick"], $S = ["aria-label", "disabled", "onClick"], RS = {
  class: "border-t border-gray-100 pt-4 dark:border-dark-700",
  "data-testid": "header-navigation-settings"
}, LS = { class: "flex items-center justify-between gap-4" }, MS = { class: "text-sm font-medium text-gray-900 dark:text-white" }, DS = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, OS = {
  key: 0,
  class: "mt-4 rounded-lg border border-dashed border-gray-300 px-4 py-5 text-center text-sm text-gray-500 dark:border-dark-600 dark:text-gray-400",
  "data-testid": "header-navigation-empty"
}, IS = {
  key: 1,
  class: "mt-4 space-y-3"
}, zS = { class: "mb-3 flex items-center justify-between gap-3" }, NS = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, FS = { class: "flex items-center gap-1" }, HS = ["title", "onClick"], BS = ["title", "onClick"], jS = ["title", "onClick"], qS = { class: "grid grid-cols-1 gap-3 sm:grid-cols-2" }, KS = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, WS = ["onUpdate:modelValue", "data-testid", "placeholder"], GS = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, YS = ["onUpdate:modelValue", "data-testid"], QS = { value: "all" }, XS = { value: "user" }, JS = { value: "admin" }, ZS = { class: "sm:col-span-2" }, eA = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, tA = ["onUpdate:modelValue", "data-testid", "placeholder"], aA = { class: "sm:col-span-2" }, nA = { class: "mb-2 block text-xs font-medium text-gray-600 dark:text-gray-400" }, sA = { class: "sm:col-span-2" }, iA = { class: "mb-2 block text-xs font-medium text-gray-600 dark:text-gray-400" }, oA = { class: "mt-4" }, lA = { class: "text-xs text-gray-500 dark:text-gray-400" }, rA = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, dA = ["placeholder"], cA = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, uA = { class: "border-t border-gray-100 pt-4 dark:border-dark-700" }, mA = { class: "text-sm font-medium text-gray-900 dark:text-white" }, _A = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, pA = { class: "mt-4 grid grid-cols-1 gap-6 md:grid-cols-2" }, gA = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, yA = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, bA = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, hA = ["placeholder"], xA = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, fA = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, kA = { class: "mb-3 text-xs text-gray-500 dark:text-gray-400" }, vA = { class: "space-y-3" }, wA = { class: "mb-3 flex items-center justify-between" }, CA = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, SA = ["onClick"], AA = { class: "grid grid-cols-1 gap-3 sm:grid-cols-2" }, TA = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, EA = ["onUpdate:modelValue", "placeholder"], UA = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, VA = ["onUpdate:modelValue", "placeholder"], PA = { class: "sm:col-span-2" }, $A = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, RA = ["onUpdate:modelValue", "placeholder"], LA = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, MA = ["placeholder"], DA = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, OA = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, IA = ["placeholder"], zA = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, NA = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, FA = ["placeholder"], HA = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, BA = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, jA = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, qA = ["placeholder"], KA = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, WA = { class: "mt-2 text-xs text-zo-alert-600 dark:text-zo-alert-400" }, GA = { class: "flex items-center justify-between border-t border-gray-100 pt-4 dark:border-dark-700" }, YA = { class: "font-medium text-gray-900 dark:text-white" }, QA = { class: "text-sm text-gray-500 dark:text-gray-400" }, XA = { class: "flex items-center justify-between border-t border-gray-100 pt-4 dark:border-dark-700" }, JA = { class: "font-medium text-gray-900 dark:text-white" }, ZA = { class: "text-sm text-gray-500 dark:text-gray-400" }, eT = { class: "card" }, tT = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, aT = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, nT = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, sT = { class: "space-y-4 p-6" }, iT = {
  class: "rounded-lg border border-primary-200 bg-primary-50/50 p-4 dark:border-primary-800 dark:bg-primary-900/10",
  "data-testid": "image-tutorial-menu-settings"
}, oT = { class: "mb-1 block text-sm font-medium text-gray-900 dark:text-white" }, lT = ["placeholder"], rT = { class: "mt-1.5 text-xs leading-5 text-gray-500 dark:text-gray-400" }, dT = { class: "mb-3 flex items-center justify-between" }, cT = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, uT = { class: "flex items-center gap-2" }, mT = ["title", "onClick"], _T = ["title", "onClick"], pT = ["title", "onClick"], gT = { class: "grid grid-cols-1 gap-3 sm:grid-cols-2" }, yT = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, bT = ["onUpdate:modelValue", "placeholder"], hT = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, xT = ["onUpdate:modelValue", "data-testid"], fT = { value: "user" }, kT = { value: "admin" }, vT = { value: "all" }, wT = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, CT = ["onUpdate:modelValue", "data-testid"], ST = { value: "sidebar" }, AT = { value: "header" }, TT = { value: "both" }, ET = { class: "sm:col-span-2" }, UT = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, VT = ["onUpdate:modelValue", "placeholder"], PT = { class: "flex items-start gap-3 sm:col-span-2" }, $T = ["onUpdate:modelValue"], RT = { class: "block text-xs font-medium text-gray-600 dark:text-gray-400" }, LT = { class: "mt-0.5 block text-xs text-gray-500 dark:text-gray-500" }, MT = { class: "sm:col-span-2" }, DT = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, OT = { class: "card" }, IT = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, zT = { class: "flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between" }, NT = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, FT = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, HT = { class: "flex items-center gap-3" }, BT = { class: "text-sm text-gray-600 dark:text-gray-300" }, jT = { class: "space-y-6 p-6" }, qT = { class: "grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_220px]" }, KT = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, WT = { class: "grid grid-cols-2 gap-2 rounded-lg bg-gray-100 p-1 dark:bg-dark-700" }, GT = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, YT = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, QT = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, XT = { class: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" }, JT = { class: "text-sm font-medium text-gray-900 dark:text-white" }, ZT = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, eE = { class: "mt-4 space-y-3" }, tE = { class: "mb-3 flex items-center justify-between gap-3" }, aE = { class: "flex min-w-0 items-center gap-3" }, nE = { class: "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-gray-100 text-gray-700 dark:bg-dark-700 dark:text-dark-200" }, sE = { class: "min-w-0" }, iE = { class: "truncate text-sm font-semibold text-gray-900 dark:text-white" }, oE = { class: "truncate text-xs text-gray-500 dark:text-gray-400" }, lE = ["disabled", "onClick"], rE = { class: "grid grid-cols-1 gap-3 lg:grid-cols-2" }, dE = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, cE = ["onUpdate:modelValue", "placeholder"], uE = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, mE = { class: "flex overflow-hidden rounded-lg border border-gray-300 bg-white focus-within:border-primary-500 focus-within:ring-1 focus-within:ring-primary-500 dark:border-dark-600 dark:bg-dark-900" }, _E = ["onUpdate:modelValue"], pE = { class: "mt-3" }, gE = { class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400" }, yE = ["onUpdate:modelValue", "placeholder"], bE = { class: "card" }, hE = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, xE = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, fE = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, kE = { class: "mt-1.5 text-xs" }, vE = { class: "space-y-5 p-6" }, wE = { class: "flex items-center justify-between" }, CE = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, SE = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, AE = { class: "flex items-start justify-between gap-4 border-t border-gray-100 pt-5 dark:border-dark-700" }, TE = { class: "min-w-0" }, EE = { class: "text-sm font-medium text-gray-900 dark:text-white" }, UE = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, VE = {
  key: 0,
  class: "space-y-5"
}, PE = { class: "input-label" }, $E = { class: "mt-1 text-xs text-gray-400" }, RE = { class: "flex items-start justify-between gap-4" }, LE = { class: "min-w-0" }, ME = { class: "text-sm font-medium text-gray-900 dark:text-white" }, DE = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, OE = { class: "card" }, IE = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, zE = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, NE = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, FE = { class: "mt-1.5 text-xs" }, HE = { class: "space-y-5 p-6" }, BE = { class: "flex items-center justify-between" }, jE = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, qE = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, KE = { class: "card" }, WE = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, GE = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, YE = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, QE = { class: "space-y-5 p-6" }, XE = { class: "flex items-center justify-between" }, JE = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, ZE = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, eU = {
  key: 0,
  class: "flex items-center justify-between"
}, tU = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, aU = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, nU = { key: 1 }, sU = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, iU = { class: "mb-2 mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, oU = { class: "card" }, lU = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, rU = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, dU = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, cU = { class: "mt-1.5 text-xs" }, uU = { class: "space-y-5 p-6" }, mU = { class: "flex items-center justify-between" }, _U = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, pU = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, gU = { class: "flex items-center justify-between" }, yU = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, bU = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, hU = { key: 0 }, xU = { class: "input-label" }, fU = { class: "card" }, kU = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, vU = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, wU = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, CU = ["href"], SU = { class: "space-y-4 p-6" }, AU = { class: "flex items-center justify-between" }, TU = { class: "font-medium text-gray-900 dark:text-white" }, EU = { class: "text-sm text-gray-500 dark:text-gray-400" }, UU = { class: "grid grid-cols-1 gap-3 sm:grid-cols-3" }, VU = { class: "input-label" }, PU = { class: "input-label" }, $U = { class: "input-label" }, RU = { class: "rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-600 dark:border-dark-600 dark:bg-dark-800 dark:text-gray-300" }, LU = { class: "grid grid-cols-2 gap-3 sm:grid-cols-5" }, MU = { class: "input-label" }, DU = ["value", "placeholder"], OU = { class: "input-label" }, IU = ["value", "placeholder"], zU = { class: "input-label" }, NU = ["value", "placeholder"], FU = { class: "input-label" }, HU = ["value"], BU = { class: "mt-0.5 text-xs text-gray-400" }, jU = { class: "mt-1 text-xs font-medium text-primary-600 dark:text-primary-400" }, qU = { class: "input-label" }, KU = ["value", "placeholder"], WU = { class: "mt-0.5 text-xs text-gray-400" }, GU = { class: "input-label" }, YU = { class: "relative" }, QU = ["value"], XU = { class: "mt-0.5 text-xs text-gray-400" }, JU = {
  key: 0,
  class: "mt-1 text-xs font-medium text-primary-600 dark:text-primary-400"
}, ZU = { class: "input-label" }, eV = { class: "mt-0.5 text-xs text-gray-400" }, tV = { class: "flex flex-wrap items-end gap-4" }, aV = { class: "w-28" }, nV = { class: "input-label" }, sV = { class: "input-label" }, iV = { class: "input-label" }, oV = { class: "flex items-center gap-2" }, lV = ["disabled"], rV = ["disabled"], dV = { class: "input-label" }, cV = { class: "flex items-center gap-2" }, uV = { class: "text-sm text-gray-500 dark:text-gray-400" }, mV = { class: "input-label" }, _V = { class: "flex items-center gap-2" }, pV = { class: "text-sm text-gray-500 dark:text-gray-400" }, gV = { class: "input-label" }, yV = { class: "mt-1.5 flex flex-wrap gap-2" }, bV = ["onClick"], hV = { class: "mt-2 text-xs text-gray-400 dark:text-gray-500" }, xV = ["href"], fV = { class: "grid grid-cols-1 gap-3 sm:grid-cols-2" }, kV = { class: "input-label" }, vV = { class: "input-label" }, wV = ["placeholder"], CV = {
  key: 0,
  class: "card"
}, SV = { class: "p-6" }, AV = { class: "flex items-start gap-3" }, TV = { class: "font-medium text-gray-900 dark:text-white" }, EV = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, UV = {
  key: 1,
  class: "card"
}, VV = { class: "flex items-center justify-between border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, PV = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, $V = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, RV = ["disabled"], LV = {
  key: 0,
  class: "h-4 w-4 animate-spin",
  fill: "none",
  viewBox: "0 0 24 24"
}, MV = { class: "space-y-6 p-6" }, DV = { class: "grid grid-cols-1 gap-6 md:grid-cols-2" }, OV = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, IV = ["placeholder"], zV = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, NV = ["placeholder"], FV = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, HV = ["placeholder"], BV = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, jV = ["placeholder"], qV = { class: "mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, KV = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, WV = ["placeholder"], GV = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, YV = ["placeholder"], QV = { class: "flex items-center justify-between border-t border-gray-100 pt-4 dark:border-dark-700" }, XV = { class: "font-medium text-gray-900 dark:text-white" }, JV = { class: "text-sm text-gray-500 dark:text-gray-400" }, ZV = {
  key: 2,
  class: "card"
}, eP = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, tP = { class: "text-lg font-semibold text-gray-900 dark:text-white" }, aP = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, nP = { class: "p-6" }, sP = { class: "flex items-end gap-4" }, iP = { class: "flex-1" }, oP = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, lP = ["placeholder"], rP = ["disabled"], dP = {
  key: 0,
  class: "h-4 w-4 animate-spin",
  fill: "none",
  viewBox: "0 0 24 24"
}, cP = { class: "card" }, uP = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, mP = { class: "text-base font-medium text-gray-900 dark:text-white" }, _P = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, pP = { class: "px-6 py-6" }, gP = { class: "flex items-center justify-between gap-4" }, yP = { class: "mb-0 block text-sm font-medium text-gray-700 dark:text-gray-300" }, bP = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, hP = { class: "card" }, xP = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, fP = { class: "text-base font-medium text-gray-900 dark:text-white" }, kP = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, vP = { class: "px-6 py-6 space-y-4" }, wP = { class: "flex items-center justify-between" }, CP = { class: "mb-0 block text-sm font-medium text-gray-700 dark:text-gray-300" }, SP = { key: 0 }, AP = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, TP = { class: "relative" }, EP = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, UP = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, VP = ["placeholder"], PP = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, $P = { class: "card" }, RP = { class: "border-b border-gray-100 px-6 py-4 dark:border-dark-700" }, LP = { class: "text-base font-medium text-gray-900 dark:text-white" }, MP = { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, DP = { class: "px-6 py-6 space-y-4" }, OP = { class: "flex items-center justify-between" }, IP = { class: "mb-0 block text-sm font-medium text-gray-700 dark:text-gray-300" }, zP = { key: 0 }, NP = { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, FP = { class: "space-y-2" }, HP = { class: "relative inline-flex items-center cursor-pointer shrink-0" }, BP = ["checked", "onChange"], jP = ["onUpdate:modelValue", "placeholder"], qP = ["onClick"], KP = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, WP = { class: "space-y-2 text-right" }, GP = {
  key: 0,
  "data-zero-one-settings-save-status": "true",
  role: "alert",
  class: "text-sm text-red-600 dark:text-red-400"
}, YP = ["disabled"], QP = {
  key: 0,
  class: "h-4 w-4 animate-spin",
  fill: "none",
  viewBox: "0 0 24 24"
}, Yn = 5, Qn = 1e3, XP = 20, so = "", io = "", Xn = "You are Claude Code, Anthropic's official CLI for Claude.", hn = `You are an interactive agent that helps users with software engineering tasks. Use the instructions below and the tools available to you to assist the user.

IMPORTANT: Assist with authorized security testing, defensive security, CTF challenges, and educational contexts. Refuse requests for destructive techniques, DoS attacks, mass targeting, supply chain compromise, or detection evasion for malicious purposes. Dual-use security tools (C2 frameworks, credential testing, exploit development) require clear authorization context: pentesting engagements, CTF competitions, security research, or defensive use cases.
IMPORTANT: You must NEVER generate or guess URLs for the user unless you are confident that the URLs are for helping the user with programming. You may use URLs provided by the user in their messages or local files.

# Tone and style
 - Only use emojis if the user explicitly requests it. Avoid using emojis in all communication unless asked.
 - Your responses should be short and concise.
 - When referencing specific functions or pieces of code include the pattern file_path:line_number to allow the user to easily navigate to the source code location.
 - When referencing GitHub issues or pull requests, use the owner/repo#123 format (e.g. anthropics/claude-code#100) so they render as clickable links.
 - Do not use a colon before tool calls. Your tool calls may not be shown directly in the output, so text like "Let me read the file:" followed by a read tool call should just be "Let me read the file." with a period.`, JP = 1e3, js = 16, ZP = /* @__PURE__ */ wt({
  __name: "SettingsView",
  setup(u) {
    const { t, locale: _ } = Ut(), h = Xs(), E = Zs(), L = lr(), N = W(() => _.value.startsWith("zh"));
    function R(l, i) {
      return N.value ? l : i;
    }
    const T = W(
      () => _.value.startsWith("zh") ? "https://github.com/Wei-Shaw/sub2api/blob/main/docs/PAYMENT_CN.md" : "https://github.com/Wei-Shaw/sub2api/blob/main/docs/PAYMENT.md"
    ), C = W(
      () => _.value.startsWith("zh") ? "https://github.com/Wei-Shaw/sub2api/blob/main/docs/PAYMENT_CN.md#支持的支付方式" : "https://github.com/Wei-Shaw/sub2api/blob/main/docs/PAYMENT.md#supported-payment-methods"
    ), M = D("general"), B = [
      { key: "general", icon: "home" },
      { key: "agreement", icon: "document" },
      { key: "features", icon: "bolt" },
      { key: "security", icon: "shield" },
      { key: "users", icon: "user" },
      { key: "gateway", icon: "server" },
      { key: "payment", icon: "creditCard" },
      { key: "email", icon: "mail" },
      { key: "backup", icon: "database" }
    ], Q = {
      ArrowLeft: -1,
      ArrowUp: -1,
      ArrowRight: 1,
      ArrowDown: 1,
      Home: "first",
      End: "last"
    };
    function oe(l) {
      M.value = l;
    }
    function be(l) {
      window.requestAnimationFrame(() => {
        var i;
        (i = document.getElementById(`settings-tab-${l}`)) == null || i.focus();
      });
    }
    function ce(l, i) {
      var I;
      const m = Q[l.key];
      if (m === void 0)
        return;
      l.preventDefault();
      const o = B.findIndex((Re) => Re.key === i);
      let y = o < 0 ? 0 : o;
      m === "first" ? y = 0 : m === "last" ? y = B.length - 1 : y = (y + m + B.length) % B.length;
      const b = (I = B[y]) == null ? void 0 : I.key;
      b && (oe(b), be(b));
    }
    const { copyToClipboard: pe } = or(), ge = D(!0), he = D(!1), te = D(!1), X = D(""), J = D(!1), Z = D(!1), re = D(!1), se = D(""), xe = D([]), ye = D(""), we = D(""), Fe = D("10, 20, 50, 100"), fe = D(""), De = D(!0), Oe = D(!1), at = D(""), Ie = D(!1), Qe = D(""), Pe = D([]), nt = /* @__PURE__ */ new Map();
    function $(l, i) {
      nt.set(l, JSON.stringify(i));
    }
    function Y(l, i) {
      const m = nt.get(l);
      return m !== void 0 && m !== JSON.stringify(i);
    }
    const F = D(!0), ue = We({
      enabled: !0,
      interval_minutes: 30
    }), ie = D(!0), Se = We({
      enabled: !1,
      interval_minutes: 60,
      debounce_minutes: 1
    }), it = D(!0), O = We({
      enabled: !0,
      cooldown_minutes: 10
    }), z = D(!0), _e = We({
      enabled: !0,
      cooldown_seconds: 5
    }), Be = D(!0), U = We({
      enabled: !0,
      user_rpm: 240,
      heavy_rpm: 60,
      exempt_admin: !0,
      public_ip_rpm: 300
    }), V = D(!0), p = We({
      enabled: !0,
      action: "temp_unsched",
      temp_unsched_minutes: 5,
      threshold_count: 3,
      threshold_window_minutes: 10
    }), x = D(!0), v = We({
      enabled: !0,
      thinking_signature_enabled: !0,
      thinking_budget_enabled: !0,
      apikey_signature_enabled: !1,
      apikey_signature_patterns: []
    }), Te = D(!0), dt = We({
      rules: []
    }), Ce = We({
      rules: []
    }), Jt = D(!1);
    function Ue(l) {
      if (!l) return !0;
      try {
        const i = new URL(l);
        return i.protocol === "http:" || i.protocol === "https:";
      } catch {
        return !1;
      }
    }
    function Zt(l) {
      return !l || l.startsWith("/") && !l.startsWith("//") && !l.includes("\\") && !Array.from(l).some((i) => {
        const m = i.charCodeAt(0);
        return m <= 31 || m === 127;
      }) ? !0 : Ue(l);
    }
    function ct() {
      return [
        {
          id: "terms",
          title: R("服务条款", "Terms of Service"),
          content_md: ""
        },
        {
          id: "usage-policy",
          title: R("使用政策", "Usage Policy"),
          content_md: ""
        },
        {
          id: "supported-regions",
          title: R("支持的国家和地区", "Supported Countries and Regions"),
          content_md: ""
        },
        {
          id: "service-specific-terms",
          title: R("服务特定条款", "Service-Specific Terms"),
          content_md: ""
        }
      ];
    }
    function Bt(l) {
      return l.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/[-_]{2,}/g, "-").replace(/^[-_]+|[-_]+$/g, "");
    }
    function Cn(l, i) {
      return `/legal/${Bt(l.id || l.title) || `doc-${i + 1}`}`;
    }
    let Ct = 0;
    function Sn() {
      return Ct += 1, `claude-oauth-system-prompt-block-${Ct}`;
    }
    function _a(l) {
      return typeof l == "string" && l.trim() ? l.trim() : "5m";
    }
    function pa(l) {
      const i = l.trim();
      return i === "{billing_header}" ? "billing" : i === "{claude_code_system_prompt}" || i === Xn ? "system" : i === "{claude_code_expansion_prompt}" || i === hn ? "expansion" : "custom";
    }
    function Oa(l, i = "") {
      const m = l.trim();
      return m === "{claude_code_system_prompt}" ? Xn : m === "{claude_code_expansion_prompt}" ? i.trim() || hn : l;
    }
    function Xe(l = {}) {
      const i = l.text ?? "";
      return {
        id: Sn(),
        enabled: l.enabled ?? !0,
        expanded: l.expanded ?? !0,
        type: "text",
        preset: l.preset ?? pa(i),
        text: i,
        cacheControlEnabled: l.cacheControlEnabled ?? !1,
        cacheControlTTL: l.cacheControlTTL ?? "5m"
      };
    }
    function ot(l = "") {
      const m = l.trim() || hn;
      return [
        Xe({
          preset: "billing",
          text: "{billing_header}"
        }),
        Xe({
          preset: "system",
          text: Xn
        }),
        Xe({
          preset: m === hn ? "expansion" : "custom",
          text: m,
          cacheControlEnabled: !0,
          cacheControlTTL: "5m"
        })
      ];
    }
    function Rt(l) {
      return l === !0 ? { enabled: !0, ttl: "5m" } : l && typeof l == "object" && !Array.isArray(l) ? {
        enabled: !0,
        ttl: _a(
          l.ttl
        )
      } : { enabled: !1, ttl: "5m" };
    }
    function ga(l, i = "") {
      const m = l.trim();
      if (!m)
        return ot(i);
      try {
        const o = JSON.parse(m), y = Array.isArray(o) ? o : Array.isArray(o.blocks) ? o.blocks : [];
        return y.length === 0 ? ot(i) : y.map((b) => {
          const I = Rt(
            b.cache_control
          ), Re = Oa(
            typeof b.text == "string" ? b.text : "",
            i
          );
          return Xe({
            enabled: b.enabled !== !1,
            type: "text",
            text: Re,
            preset: pa(Re),
            cacheControlEnabled: I.enabled,
            cacheControlTTL: I.ttl
          });
        });
      } catch {
        return ot(i);
      }
    }
    function jt(l) {
      const m = (l.length > 0 ? l : [
        Xe({
          enabled: !1,
          preset: "custom",
          text: ""
        })
      ]).map((o) => {
        const y = {
          enabled: o.enabled,
          type: o.type || "text",
          text: o.text
        };
        return o.cacheControlEnabled && (y.cache_control = {
          type: "ephemeral",
          ttl: _a(o.cacheControlTTL)
        }), y;
      });
      return JSON.stringify(m, null, 2);
    }
    const ea = jt(
      ot()
    ), Je = D(
      ot()
    ), Lt = W(() => [
      {
        value: "billing",
        label: t("admin.settings.gatewayForwarding.systemBlockPresetBilling")
      },
      {
        value: "system",
        label: t("admin.settings.gatewayForwarding.systemBlockPresetIdentity")
      },
      {
        value: "expansion",
        label: t("admin.settings.gatewayForwarding.systemBlockPresetExpansion")
      },
      {
        value: "custom",
        label: t("admin.settings.gatewayForwarding.systemBlockPresetCustom")
      }
    ]), ya = W(() => [
      {
        value: "text",
        label: t("admin.settings.gatewayForwarding.systemBlockTypeText")
      }
    ]), Ia = W(() => [
      { value: "5m", label: t("admin.settings.gatewayForwarding.cacheTTL5m") },
      { value: "1h", label: t("admin.settings.gatewayForwarding.cacheTTL1h") }
    ]);
    function An(l) {
      var i;
      return ((i = Lt.value.find(
        (m) => m.value === l
      )) == null ? void 0 : i.label) || t("admin.settings.gatewayForwarding.systemBlockPresetCustom");
    }
    function Vt() {
      s.claude_oauth_system_prompt_blocks = jt(
        Je.value
      );
    }
    function Tn() {
      Je.value.push(
        Xe({
          expanded: !0,
          preset: "custom",
          text: ""
        })
      ), Vt();
    }
    function za(l) {
      const i = Je.value[l];
      i && (i.expanded = !i.expanded);
    }
    function Na(l) {
      Je.value.splice(l, 1), Vt();
    }
    function gt(l, i) {
      const m = l + i;
      if (m < 0 || m >= Je.value.length)
        return;
      const o = Je.value, y = o[l];
      o[l] = o[m], o[m] = y, Vt();
    }
    function Mt(l, i) {
      const m = Je.value[l];
      if (!m)
        return;
      const o = String(i || "custom");
      m.preset = o, m.type = "text", o === "billing" ? (m.text = "{billing_header}", m.cacheControlEnabled = !1, m.cacheControlTTL = "5m") : o === "system" ? (m.text = Xn, m.cacheControlEnabled = !1, m.cacheControlTTL = "5m") : o === "expansion" && (m.text = s.claude_oauth_system_prompt.trim() || hn, m.cacheControlEnabled = !0, m.cacheControlTTL = "5m"), Vt();
    }
    function qt(l) {
      l.preset = pa(l.text), Vt();
    }
    function Dt() {
      Je.value = ot(
        s.claude_oauth_system_prompt
      ), Vt();
    }
    const En = Ql, Fa = /* @__PURE__ */ new Set([
      "affiliate_enabled",
      "affiliate_rebate_rate",
      "affiliate_rebate_freeze_hours",
      "affiliate_rebate_duration_days",
      "affiliate_rebate_per_invitee_cap",
      "affiliate_admin_recharge_enabled"
    ]);
    function Ha(l) {
      return Jl().filter((i) => !!(l != null && l[i]));
    }
    const s = We({
      registration_enabled: !0,
      email_verify_enabled: !1,
      registration_email_suffix_whitelist: [],
      registration_email_domain_quota_enabled: !1,
      promo_code_enabled: !0,
      invitation_code_enabled: !1,
      password_reset_enabled: !1,
      totp_enabled: !1,
      totp_encryption_key_configured: !1,
      passkey_enabled: !1,
      passkey_configured: !1,
      passkey_rp_id: "",
      passkey_rp_origins: [],
      session_binding_enabled: !1,
      step_up_enabled: !1,
      audit_log_retention_days: 180,
      login_agreement_enabled: !1,
      login_agreement_mode: "modal",
      login_agreement_updated_at: "2026-03-31",
      login_agreement_documents: ct(),
      default_balance: 0,
      default_platform_quotas: As(),
      account_scheduling_thresholds: Ss(),
      default_concurrency: 1,
      default_subscriptions: [],
      force_email_on_third_party_signup: !1,
      default_user_rpm_limit: 0,
      site_name: "Sub2API",
      site_logo: "",
      site_subtitle: "Subscription to API Conversion Platform",
      landing_notice_enabled: !1,
      landing_notice_text: so,
      landing_notice_url: io,
      community_qr_enabled: !1,
      community_qr_image: "",
      community_qr_title: "交流群",
      community_qr_description: "扫码加入交流群获取支持",
      api_base_url: "",
      contact_info: "",
      doc_url: "",
      landing_tutorial_url: "",
      home_content: "",
      compact_home_enabled: !1,
      backend_mode_enabled: !1,
      hide_ccs_import_button: !1,
      profile_navigation_enabled: !0,
      subscription_navigation_enabled: !0,
      model_plaza_placement: "header",
      user_sidebar_order: [],
      admin_sidebar_order: [],
      payment_enabled: !1,
      risk_control_enabled: !1,
      cyber_session_block_enabled: !1,
      cyber_session_block_ttl_seconds: 3600,
      payment_min_amount: 1,
      payment_max_amount: 1e4,
      payment_daily_limit: 5e4,
      payment_max_pending_orders: 3,
      payment_order_timeout_minutes: 30,
      payment_balance_disabled: !1,
      payment_balance_recharge_multiplier: 1,
      payment_subscription_usd_to_cny_rate: 0,
      payment_recharge_fee_rate: 0,
      payment_recharge_bonus_tiers: [],
      payment_recharge_bonus_mode: "bonus",
      payment_recharge_bonus_notice: "",
      payment_enabled_types: [],
      payment_help_image_url: "",
      payment_help_text: "",
      payment_product_name_prefix: "",
      payment_product_name_suffix: "",
      payment_load_balance_strategy: "round-robin",
      payment_cancel_rate_limit_enabled: !1,
      payment_cancel_rate_limit_max: 10,
      payment_cancel_rate_limit_window: 1,
      payment_cancel_rate_limit_unit: "day",
      payment_cancel_rate_limit_window_mode: "rolling",
      payment_alipay_force_qrcode: !1,
      payment_alipay_mobile_precreate_deep_link: !1,
      table_default_page_size: XP,
      table_page_size_options: [10, 20, 50, 100],
      custom_menu_items: [],
      custom_endpoints: [],
      frontend_url: "",
      frontend_url_allowlist: [],
      smtp_host: "",
      smtp_port: 587,
      smtp_username: "",
      smtp_password: "",
      smtp_password_configured: !1,
      smtp_from_email: "",
      smtp_from_name: "",
      smtp_use_tls: !0,
      // Cloudflare Turnstile
      turnstile_enabled: !1,
      turnstile_site_key: "",
      turnstile_secret_key: "",
      turnstile_secret_key_configured: !1,
      tencent_captcha_enabled: !1,
      tencent_captcha_app_id: "",
      tencent_captcha_app_secret_key: "",
      tencent_captcha_app_secret_key_configured: !1,
      tencent_captcha_cloud_secret_id: "",
      tencent_captcha_cloud_secret_id_configured: !1,
      tencent_captcha_cloud_secret_key: "",
      tencent_captcha_cloud_secret_key_configured: !1,
      tencent_captcha_region: "cn",
      aliyun_captcha_enabled: !1,
      aliyun_captcha_access_key_id: "",
      aliyun_captcha_access_key_secret: "",
      aliyun_captcha_access_key_secret_configured: !1,
      aliyun_captcha_scene_id: "",
      aliyun_captcha_prefix: "",
      aliyun_captcha_region: "cn",
      api_key_acl_trust_forwarded_ip: !0,
      forwarded_client_ip_headers: [],
      // LinuxDo Connect OAuth 登录
      linuxdo_connect_enabled: !1,
      linuxdo_connect_client_id: "",
      linuxdo_connect_client_secret: "",
      linuxdo_connect_client_secret_configured: !1,
      linuxdo_connect_redirect_url: "",
      // DingTalk Connect OAuth 登录
      dingtalk_connect_enabled: !1,
      dingtalk_connect_client_id: "",
      dingtalk_connect_client_secret: "",
      dingtalk_connect_client_secret_configured: !1,
      dingtalk_connect_redirect_url: "",
      dingtalk_connect_corp_restriction_policy: "none",
      dingtalk_connect_internal_corp_id: "",
      dingtalk_connect_bypass_registration: !1,
      dingtalk_connect_sync_corp_email: !1,
      dingtalk_connect_sync_display_name: !1,
      dingtalk_connect_sync_dept: !1,
      dingtalk_connect_sync_corp_email_attr_key: "dingtalk_email",
      dingtalk_connect_sync_display_name_attr_key: "dingtalk_name",
      dingtalk_connect_sync_dept_attr_key: "dingtalk_department",
      dingtalk_connect_sync_corp_email_attr_name: R("钉钉企业邮箱", "DingTalk Corporate Email"),
      dingtalk_connect_sync_display_name_attr_name: R("钉钉姓名", "DingTalk Name"),
      dingtalk_connect_sync_dept_attr_name: R("钉钉部门", "DingTalk Department"),
      wechat_connect_enabled: !1,
      wechat_connect_app_id: "",
      wechat_connect_app_secret: "",
      wechat_connect_app_secret_configured: !1,
      wechat_connect_open_app_id: "",
      wechat_connect_open_app_secret: "",
      wechat_connect_open_app_secret_configured: !1,
      wechat_connect_mp_app_id: "",
      wechat_connect_mp_app_secret: "",
      wechat_connect_mp_app_secret_configured: !1,
      wechat_connect_mobile_app_id: "",
      wechat_connect_mobile_app_secret: "",
      wechat_connect_mobile_app_secret_configured: !1,
      wechat_connect_open_enabled: !1,
      wechat_connect_mp_enabled: !1,
      wechat_connect_mobile_enabled: !1,
      wechat_connect_mode: "open",
      wechat_connect_scopes: "snsapi_login",
      wechat_connect_redirect_url: "",
      wechat_connect_frontend_redirect_url: "/auth/wechat/callback",
      // Generic OIDC OAuth 登录
      oidc_connect_enabled: !1,
      oidc_connect_provider_name: "OIDC",
      oidc_connect_client_id: "",
      oidc_connect_client_secret: "",
      oidc_connect_client_secret_configured: !1,
      oidc_connect_issuer_url: "",
      oidc_connect_discovery_url: "",
      oidc_connect_authorize_url: "",
      oidc_connect_token_url: "",
      oidc_connect_userinfo_url: "",
      oidc_connect_jwks_url: "",
      oidc_connect_scopes: "openid email profile",
      oidc_connect_redirect_url: "",
      oidc_connect_frontend_redirect_url: "/auth/oidc/callback",
      oidc_connect_token_auth_method: "client_secret_post",
      oidc_connect_use_pkce: !1,
      oidc_connect_validate_id_token: !1,
      oidc_connect_allowed_signing_algs: "RS256,ES256,PS256",
      oidc_connect_clock_skew_seconds: 120,
      oidc_connect_require_email_verified: !1,
      oidc_connect_userinfo_email_path: "",
      oidc_connect_userinfo_id_path: "",
      oidc_connect_userinfo_username_path: "",
      // GitHub / Google 邮箱快捷登录
      github_oauth_enabled: !1,
      github_oauth_client_id: "",
      github_oauth_client_secret: "",
      github_oauth_client_secret_configured: !1,
      github_oauth_redirect_url: "",
      github_oauth_frontend_redirect_url: "/auth/oauth/callback",
      google_oauth_enabled: !1,
      google_oauth_client_id: "",
      google_oauth_client_secret: "",
      google_oauth_client_secret_configured: !1,
      google_oauth_redirect_url: "",
      google_oauth_frontend_redirect_url: "/auth/oauth/callback",
      // Model fallback
      enable_model_fallback: !1,
      fallback_model_anthropic: "claude-3-5-sonnet-20241022",
      fallback_model_openai: "gpt-4o",
      fallback_model_gemini: "gemini-2.5-pro",
      fallback_model_antigravity: "gemini-2.5-pro",
      grok_default_text_model: "grok-4.5",
      grok_cross_client_model_map_enabled: !1,
      grok_default_base_url_mode: "cli",
      // Identity patch (Claude -> Gemini)
      enable_identity_patch: !0,
      identity_patch_prompt: "",
      // Ops monitoring (vNext)
      ops_monitoring_enabled: !0,
      ops_realtime_monitoring_enabled: !0,
      ops_query_mode_default: "auto",
      ops_metrics_interval_seconds: 60,
      // Claude Code version check
      min_claude_code_version: "",
      max_claude_code_version: "",
      // 分组隔离
      allow_ungrouped_key_scheduling: !1,
      openai_low_upstream_rate_priority_enabled: !1,
      openai_oauth_scheduling_rate_multiplier: 1,
      openai_advanced_scheduler_enabled: !1,
      openai_advanced_scheduler_sticky_weighted_enabled: !1,
      openai_advanced_scheduler_subscription_priority_enabled: !1,
      openai_advanced_scheduler_lb_top_k: "",
      openai_advanced_scheduler_weight_priority: "",
      openai_advanced_scheduler_weight_load: "",
      openai_advanced_scheduler_weight_queue: "",
      openai_advanced_scheduler_weight_error_rate: "",
      openai_advanced_scheduler_weight_ttft: "",
      openai_advanced_scheduler_weight_reset: "",
      openai_advanced_scheduler_weight_quota_headroom: "",
      openai_advanced_scheduler_weight_upstream_cost: "",
      openai_advanced_scheduler_weight_previous_response: "",
      openai_advanced_scheduler_weight_session_sticky: "",
      // Gateway forwarding behavior
      enable_fingerprint_unification: !0,
      enable_metadata_passthrough: !1,
      enable_cch_signing: !1,
      enable_claude_oauth_system_prompt_injection: !0,
      claude_oauth_system_prompt: "",
      claude_oauth_system_prompt_blocks: ea,
      enable_anthropic_cache_ttl_1h_injection: !1,
      rewrite_message_cache_control: !1,
      enable_client_dateline_normalization: !0,
      antigravity_user_agent_version: "",
      openai_codex_user_agent: "",
      openai_codex_client_version: "",
      // 只读展示：自动同步任务写入的官方最新稳定版，不参与提交（提交载荷按字段显式构造）
      openai_codex_client_version_synced: "",
      openai_codex_version_auto_sync_enabled: !0,
      // codex_cli_only 加固
      min_codex_version: "",
      max_codex_version: "",
      codex_cli_only_blacklist: "",
      codex_cli_only_whitelist: "",
      codex_cli_only_allow_app_server_clients: !1,
      codex_cli_only_engine_fingerprint_signals: "",
      // 余额、订阅到期与账号限额通知
      balance_low_notify_enabled: !1,
      balance_low_notify_threshold: 0,
      balance_low_notify_recharge_url: "",
      subscription_expiry_notify_enabled: !0,
      account_quota_notify_enabled: !1,
      account_quota_notify_emails: [],
      // Channel Monitor feature switch
      channel_monitor_enabled: !0,
      public_channel_status_enabled: !1,
      channel_monitor_default_interval_seconds: 60,
      channel_monitor_show_quota: !1,
      // Available Channels feature switch
      available_channels_enabled: !1,
      // Subscription feature switch
      subscription_enabled: !0,
      // Model Plaza feature switches + description
      model_plaza_enabled: !1,
      model_plaza_require_auth: !1,
      model_plaza_description: "",
      // Allow user view error requests
      allow_user_view_error_requests: !1
    }), ba = W(
      () => !Zt(s.landing_notice_url)
    ), ta = W(
      () => s.custom_menu_items.map((l, i) => ({ item: l, index: i }))
    ), aa = W(
      () => Gn(s.custom_menu_items)
    ), ut = W({
      get: () => {
        var l;
        return ((l = aa.value) == null ? void 0 : l.url) ?? "";
      },
      set: (l) => ne(l)
    }), St = W(
      () => ta.value.filter(({ item: l }) => l.placement === "header")
    ), na = W(
      () => ta.value.filter(
        ({ item: l }) => l.placement !== "header" && l !== aa.value
      )
    ), Un = /^[A-Za-z0-9_-]+$/;
    function Vn(l) {
      return Un.test(l.id);
    }
    const Pn = W(() => [
      { path: "/dashboard", label: t("nav.dashboard") },
      { path: "/model-plaza", label: t("nav.modelPlaza") },
      { path: "/keys", label: t("nav.apiKeys") },
      { path: "/batch-image", label: t("nav.batchImage") },
      { path: "/usage", label: t("nav.usage") },
      { path: "/available-channels", label: t("nav.availableChannels") },
      { path: "/monitor", label: t("nav.channelStatus") },
      { path: "/subscriptions", label: t("nav.mySubscriptions") },
      { path: "/purchase", label: t("nav.buySubscription") },
      { path: "/orders", label: t("nav.myOrders") },
      { path: "/redeem", label: t("nav.redeem") },
      { path: "/images", label: t("nav.onlineImageGeneration") },
      { path: "/affiliate", label: t("nav.affiliate") },
      { path: "/profile", label: t("nav.profile") },
      ...s.custom_menu_items.filter(
        (l) => Vn(l) && (l.visibility === "user" || l.visibility === "all") && l.placement !== "header"
      ).map((l) => ({ path: `/custom/${l.id}`, label: l.label }))
    ]), ha = W(() => [
      { path: "/admin/dashboard", label: t("nav.dashboard") },
      { path: "/model-plaza", label: t("nav.modelPlaza") },
      { path: "/admin/ops", label: t("nav.ops") },
      { path: "/admin/users", label: t("nav.users") },
      { path: "/admin/groups", label: t("nav.groups") },
      { path: "/admin/channels", label: t("nav.channelManagement") },
      { path: "/admin/subscriptions", label: t("nav.subscriptions") },
      { path: "/admin/accounts", label: t("nav.accounts") },
      { path: "/admin/announcements", label: t("nav.announcements") },
      { path: "/admin/proxies", label: t("nav.proxies") },
      { path: "/admin/security-audit", label: t("nav.securityAudit") },
      { path: "/admin/redeem", label: t("nav.redeemCodes") },
      { path: "/admin/promo-codes", label: t("nav.promoCodes") },
      { path: "/admin/affiliates", label: t("nav.affiliateManagement") },
      { path: "/admin/orders", label: t("nav.orderManagement") },
      { path: "/admin/usage", label: t("nav.usage") },
      { path: "/admin/audit-logs", label: t("nav.auditLogs") },
      { path: "/admin/settings", label: t("nav.settings") },
      ...s.custom_menu_items.filter(
        (l) => Vn(l) && (l.visibility === "admin" || l.visibility === "all") && l.placement !== "header"
      ).map((l) => ({ path: `/custom/${l.id}`, label: l.label }))
    ]), xa = W(
      () => Wn(Pn.value, s.user_sidebar_order)
    ), Kt = W(
      () => Wn(ha.value, s.admin_sidebar_order)
    );
    function fa(l, i, m) {
      const o = l === "user" ? xa.value : Kt.value, y = i + m;
      if (y < 0 || y >= o.length) return;
      const b = o.map((I) => I.path);
      [b[i], b[y]] = [b[y], b[i]], l === "user" ? s.user_sidebar_order = b : s.admin_sidebar_order = b;
    }
    const yt = D("turnstile");
    function Ot(l) {
      s.turnstile_enabled = l === "turnstile", s.tencent_captcha_enabled = l === "tencent", s.aliyun_captcha_enabled = l === "aliyun";
    }
    const Ba = W({
      get: () => s.turnstile_enabled || s.tencent_captcha_enabled || s.aliyun_captcha_enabled,
      set: (l) => Ot(l ? yt.value : null)
    });
    function ja(l) {
      yt.value = l, Ot(l);
    }
    const $e = W(
      () => s.tencent_captcha_region === "intl" ? {
        console: "https://console.tencentcloud.com/captcha/graphical",
        cloudKeys: "https://console.tencentcloud.com/cam/capi",
        webDocs: "https://www.tencentcloud.com/document/product/1159/49680"
      } : {
        console: "https://console.cloud.tencent.com/captcha",
        cloudKeys: "https://console.cloud.tencent.com/cam/capi",
        webDocs: "https://cloud.tencent.com/document/product/1110/36841"
      }
    );
    function sa() {
      s.tencent_captcha_enabled ? yt.value = "tencent" : s.aliyun_captcha_enabled ? yt.value = "aliyun" : s.turnstile_enabled && (yt.value = "turnstile");
    }
    const ka = W(() => {
      const l = (i, m) => {
        const o = String(
          s[i] ?? ""
        ).trim();
        return t("admin.settings.openaiExperimentalScheduler.defaultPlaceholder", {
          value: o || m
        });
      };
      return [
        {
          key: "openai_advanced_scheduler_lb_top_k",
          label: t("admin.settings.openaiExperimentalScheduler.topKLabel"),
          placeholder: l("openai_advanced_scheduler_effective_lb_top_k", "7")
        },
        {
          key: "openai_advanced_scheduler_weight_priority",
          label: t("admin.settings.openaiExperimentalScheduler.priorityWeight"),
          placeholder: l("openai_advanced_scheduler_effective_weight_priority", "1")
        },
        {
          key: "openai_advanced_scheduler_weight_load",
          label: t("admin.settings.openaiExperimentalScheduler.loadWeight"),
          placeholder: l("openai_advanced_scheduler_effective_weight_load", "1")
        },
        {
          key: "openai_advanced_scheduler_weight_queue",
          label: t("admin.settings.openaiExperimentalScheduler.queueWeight"),
          placeholder: l("openai_advanced_scheduler_effective_weight_queue", "0.7")
        },
        {
          key: "openai_advanced_scheduler_weight_error_rate",
          label: t("admin.settings.openaiExperimentalScheduler.errorRateWeight"),
          placeholder: l("openai_advanced_scheduler_effective_weight_error_rate", "0.8")
        },
        {
          key: "openai_advanced_scheduler_weight_ttft",
          label: t("admin.settings.openaiExperimentalScheduler.ttftWeight"),
          placeholder: l("openai_advanced_scheduler_effective_weight_ttft", "0.5")
        },
        {
          key: "openai_advanced_scheduler_weight_reset",
          label: t("admin.settings.openaiExperimentalScheduler.resetWeight"),
          placeholder: l("openai_advanced_scheduler_effective_weight_reset", "0")
        },
        {
          key: "openai_advanced_scheduler_weight_quota_headroom",
          label: t("admin.settings.openaiExperimentalScheduler.quotaHeadroomWeight"),
          placeholder: l("openai_advanced_scheduler_effective_weight_quota_headroom", "0")
        },
        {
          key: "openai_advanced_scheduler_weight_upstream_cost",
          label: t("admin.settings.openaiExperimentalScheduler.upstreamCostWeight"),
          placeholder: l("openai_advanced_scheduler_effective_weight_upstream_cost", "0")
        },
        {
          key: "openai_advanced_scheduler_weight_previous_response",
          label: t("admin.settings.openaiExperimentalScheduler.previousResponseWeight"),
          placeholder: l("openai_advanced_scheduler_effective_weight_previous_response", "5")
        },
        {
          key: "openai_advanced_scheduler_weight_session_sticky",
          label: t("admin.settings.openaiExperimentalScheduler.sessionStickyWeight"),
          placeholder: l("openai_advanced_scheduler_effective_weight_session_sticky", "3")
        }
      ];
    }), Ee = We(
      Ts({})
    ), qa = W(() => [
      {
        source: "email",
        title: t("admin.settings.authSourceDefaults.sources.email.title"),
        description: t("admin.settings.authSourceDefaults.sources.email.description")
      },
      {
        source: "linuxdo",
        title: t("admin.settings.authSourceDefaults.sources.linuxdo.title"),
        description: t("admin.settings.authSourceDefaults.sources.linuxdo.description")
      },
      {
        source: "oidc",
        title: t("admin.settings.authSourceDefaults.sources.oidc.title"),
        description: t("admin.settings.authSourceDefaults.sources.oidc.description")
      },
      {
        source: "wechat",
        title: t("admin.settings.authSourceDefaults.sources.wechat.title"),
        description: t("admin.settings.authSourceDefaults.sources.wechat.description")
      },
      {
        source: "github",
        title: "GitHub",
        description: R(
          "通过 GitHub 已验证邮箱首次注册或首次绑定时应用。",
          "Applied on first signup or first bind through a verified GitHub email."
        )
      },
      {
        source: "google",
        title: "Google",
        description: R(
          "通过 Google 已验证邮箱首次注册或首次绑定时应用。",
          "Applied on first signup or first bind through a verified Google email."
        )
      },
      {
        source: "dingtalk",
        title: t("auth.dingtalkProviderName"),
        description: R(
          "通过钉钉首次注册或首次绑定时应用。",
          "Applied on first signup or first bind through DingTalk."
        )
      }
    ]), ia = D([]), qe = We({
      enabled: !1,
      providers: []
    }), va = D(!1), bt = We({}), At = We({}), Ka = D(""), wa = D(!1), Ze = D(null), oa = D(!1);
    function is() {
      Ze.value = null, oa.value = !0;
    }
    function Wt(l) {
      bt[l] = !bt[l];
    }
    function Wa(l) {
      qe.providers.splice(l, 1);
      const i = {}, m = {};
      for (let o = 0; o < qe.providers.length; o++) {
        const y = o >= l ? o + 1 : o;
        i[o] = bt[y] ?? !1, m[o] = At[y] ?? !1;
      }
      Object.keys(bt).forEach(
        (o) => delete bt[Number(o)]
      ), Object.keys(At).forEach((o) => delete At[Number(o)]), Object.assign(bt, i), Object.assign(At, m);
    }
    function Ga() {
      const l = qe.providers.length;
      qe.providers.push({
        type: "brave",
        api_key: "",
        api_key_configured: !1,
        quota_limit: JP,
        subscribed_at: null,
        proxy_id: null,
        expires_at: null
      }), bt[l] = !0;
    }
    function Ya(l) {
      if (!l) return "";
      const i = new Date(l * 1e3), m = i.getUTCFullYear(), o = String(i.getUTCMonth() + 1).padStart(2, "0"), y = String(i.getUTCDate()).padStart(2, "0");
      return `${m}-${o}-${y}`;
    }
    function Qa(l) {
      return l ? Math.floor((/* @__PURE__ */ new Date(l + "T00:00:00Z")).getTime() / 1e3) : null;
    }
    function Xa(l) {
      return !l.quota_limit || l.quota_limit <= 0 ? 0 : (l.quota_used ?? 0) / l.quota_limit * 100;
    }
    async function $n(l) {
      const i = qe.providers[l];
      if (i && confirm(t("admin.settings.webSearchEmulation.resetUsageConfirm")))
        try {
          await ae.settings.resetWebSearchUsage({
            provider_type: i.type
          }), i.quota_used = 0, h.showSuccess(
            t("admin.settings.webSearchEmulation.resetUsageSuccess")
          );
        } catch (m) {
          h.showError(st(m, t("common.error")));
        }
    }
    async function Ja(l) {
      var m;
      const i = (m = qe.providers[l]) == null ? void 0 : m.api_key;
      if (!i) {
        h.showError(
          t("admin.settings.webSearchEmulation.apiKeyPlaceholder")
        );
        return;
      }
      try {
        await navigator.clipboard.writeText(i), h.showSuccess(t("admin.settings.webSearchEmulation.copied"));
      } catch {
        h.showError(t("common.error"));
      }
    }
    async function Za() {
      wa.value = !0, Ze.value = null;
      try {
        const l = Ka.value.trim() || t("admin.settings.webSearchEmulation.testDefaultQuery");
        Ze.value = await ae.settings.testWebSearchEmulation(l);
      } catch (l) {
        h.showError(st(l, t("common.error")));
      } finally {
        wa.value = !1;
      }
    }
    async function os() {
      try {
        const [l, i] = await Promise.all([
          ae.settings.getWebSearchEmulationConfig(),
          ae.proxies.list().catch(() => ({ items: [] }))
        ]);
        l && (qe.enabled = l.enabled || !1, qe.providers = l.providers || []), va.value = !0, ia.value = i.items || [];
      } catch (l) {
        const i = l == null ? void 0 : l.status;
        va.value = i === 404, i !== 404 && i !== void 0 && h.showError(st(l, t("common.error")));
      }
    }
    async function ls() {
      if (!va.value) return !0;
      try {
        for (const i of qe.providers) {
          const m = i.quota_limit;
          if (m != null && Number(m) !== 0 && Number(m) < 1)
            return h.showError(
              t("admin.settings.webSearchEmulation.quotaLimitMustBePositive")
            ), !1;
        }
        const l = qe.providers.map(
          (i) => ({
            ...i,
            quota_limit: Number(i.quota_limit) > 0 ? Number(i.quota_limit) : null
          })
        );
        return await ae.settings.updateWebSearchEmulationConfig({
          enabled: qe.enabled,
          providers: l
        }), !0;
      } catch (l) {
        return h.showError(st(l, t("common.error"))), !1;
      }
    }
    const Rn = W(
      () => Pe.value.map((l) => ({
        value: l.id,
        label: l.name,
        description: l.description,
        platform: l.platform,
        subscriptionType: l.subscription_type,
        rate: l.rate_multiplier
      }))
    ), Ln = /* @__PURE__ */ new Set([
      " ",
      ",",
      "，",
      "Enter",
      "Tab"
    ]);
    function Mn(l) {
      xe.value = xe.value.filter(
        (i) => i !== l
      );
    }
    function Dn(l) {
      const i = Qs(l);
      !ai(i) || xe.value.includes(i) || (xe.value = [
        ...xe.value,
        i
      ]);
    }
    function en() {
      ye.value && (Dn(
        ye.value
      ), ye.value = "");
    }
    function la() {
      ye.value = Qs(
        ye.value
      );
    }
    function ra(l) {
      if (!l.isComposing) {
        if (Ln.has(l.key)) {
          l.preventDefault(), en();
          return;
        }
        l.key === "Backspace" && !ye.value && xe.value.length > 0 && xe.value.pop();
      }
    }
    function tn(l) {
      var o;
      const i = ((o = l.clipboardData) == null ? void 0 : o.getData("text")) || "";
      if (!i.trim())
        return;
      l.preventDefault();
      const m = _y(i);
      for (const y of m)
        Dn(y);
    }
    const rs = /* @__PURE__ */ new Set([
      " ",
      ",",
      "，",
      "Enter",
      "Tab"
    ]), ds = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
    function On(l) {
      const i = l.trim();
      return ds.test(i) ? i.toLowerCase().split("-").map((m) => `${m.charAt(0).toUpperCase()}${m.slice(1)}`).join("-") : "";
    }
    function da(l) {
      if (!Array.isArray(l))
        return [];
      const i = [], m = /* @__PURE__ */ new Set();
      for (const o of l) {
        if (typeof o != "string")
          continue;
        const y = On(o), b = y.toLowerCase();
        !y || m.has(b) || i.length >= js || (m.add(b), i.push(y));
      }
      return i;
    }
    function Ca(l) {
      s.forwarded_client_ip_headers = s.forwarded_client_ip_headers.filter(
        (i) => i !== l
      );
    }
    function an(l) {
      const i = On(l);
      return i ? s.forwarded_client_ip_headers.some(
        (m) => m.toLowerCase() === i.toLowerCase()
      ) ? "duplicate" : s.forwarded_client_ip_headers.length >= js ? "full" : (s.forwarded_client_ip_headers = [
        ...s.forwarded_client_ip_headers,
        i
      ], "added") : "invalid";
    }
    function It(l) {
      l === "invalid" ? h.showError(t("admin.settings.apiKeyAcl.forwardedClientIpHeaderInvalid")) : l === "full" && h.showError(
        t("admin.settings.apiKeyAcl.forwardedClientIpHeadersLimit", {
          max: js
        })
      );
    }
    function Gt() {
      const l = we.value;
      if (!l)
        return;
      const i = an(l);
      It(i), we.value = "";
    }
    function ht(l) {
      if (!l.isComposing) {
        if (rs.has(l.key)) {
          l.preventDefault(), Gt();
          return;
        }
        l.key === "Backspace" && !we.value && s.forwarded_client_ip_headers.length > 0 && s.forwarded_client_ip_headers.pop();
      }
    }
    function cs(l) {
      var o;
      const i = ((o = l.clipboardData) == null ? void 0 : o.getData("text")) || "";
      if (!i.trim())
        return;
      l.preventDefault();
      let m;
      for (const y of i.split(/[,，;\r\n]+/)) {
        if (!y.trim())
          continue;
        const b = an(y);
        (b === "invalid" || b === "full") && (m = b);
      }
      m && It(m);
    }
    function In(l) {
      return Array.isArray(l) ? l.map((i) => String(i || "").trim()).filter((i) => i.length > 0).join(`
`) : "";
    }
    function Sa(l) {
      const i = [], m = /* @__PURE__ */ new Set();
      for (const o of l.split(/\r?\n/)) {
        const y = o.trim();
        if (!y)
          continue;
        if (y.includes("#") || y.includes("?") || /\s/.test(y))
          return { urls: [], invalidEntry: y };
        let b;
        try {
          b = new URL(y);
        } catch {
          return { urls: [], invalidEntry: y };
        }
        if (b.protocol !== "http:" && b.protocol !== "https:" || !b.hostname)
          return { urls: [], invalidEntry: y };
        const I = y.indexOf("://"), kt = (I >= 0 ? y.slice(I + 3) : "").split(/[/?#]/)[0] || "";
        if (!kt || kt.includes("@") || kt.includes("*") || kt.includes("%") || kt.endsWith(":") || b.username !== "" || b.password !== "" || b.search !== "" || b.hash !== "")
          return { urls: [], invalidEntry: y };
        const Ua = y.replace(/\/+$/, "");
        m.has(Ua) || (m.add(Ua), i.push(Ua));
      }
      return { urls: i, invalidEntry: null };
    }
    const us = () => {
      s.account_quota_notify_emails || (s.account_quota_notify_emails = []), s.account_quota_notify_emails.push({
        email: "",
        disabled: !1,
        verified: !0
      });
    }, Aa = typeof window < "u" ? window.location.origin : "";
    function Tt(l) {
      const i = (s.api_base_url || Aa).replace(/\/+$/, "");
      return `${i.endsWith("/api/v1") ? i : `${i}/api/v1`}${l.startsWith("/") ? l : `/${l}`}`;
    }
    const nn = W(() => Tt("/auth/oauth/linuxdo/callback"));
    async function zn() {
      const l = nn.value;
      l && (s.linuxdo_connect_redirect_url = l, await pe(
        l,
        t("admin.settings.linuxdo.redirectUrlSetAndCopied")
      ));
    }
    const sn = W(() => Tt("/auth/oauth/github/callback")), Ta = W(() => Tt("/auth/oauth/google/callback"));
    async function Nn(l) {
      const i = l === "github" ? sn.value : Ta.value;
      i && (l === "github" ? s.github_oauth_redirect_url = i : s.google_oauth_redirect_url = i, await pe(
        i,
        R("回调地址已写入并复制。", "Callback URL set and copied.")
      ));
    }
    const on = W(() => Tt("/auth/oauth/wechat/callback"));
    function ca(l) {
      s.wechat_connect_mp_enabled && s.wechat_connect_mobile_enabled && (l === "mobile" ? s.wechat_connect_mp_enabled = !1 : s.wechat_connect_mobile_enabled = !1);
      const i = Us(
        s.wechat_connect_open_enabled,
        s.wechat_connect_mp_enabled,
        s.wechat_connect_mobile_enabled,
        s.wechat_connect_mode
      );
      s.wechat_connect_open_enabled = i.openEnabled, s.wechat_connect_mp_enabled = i.mpEnabled, s.wechat_connect_mobile_enabled = i.mobileEnabled, s.wechat_connect_mode = Bn(
        i.openEnabled,
        i.mpEnabled,
        i.mobileEnabled,
        s.wechat_connect_mode
      ), s.wechat_connect_scopes = jn(
        s.wechat_connect_mode
      );
    }
    function ms(l) {
      s.wechat_connect_open_enabled = l, ca(l ? "open" : void 0);
    }
    function ln(l) {
      s.wechat_connect_mp_enabled = l, l && (s.wechat_connect_mobile_enabled = !1), ca(l ? "mp" : void 0);
    }
    function rn(l) {
      s.wechat_connect_mobile_enabled = l, l && (s.wechat_connect_mp_enabled = !1), ca(l ? "mobile" : void 0);
    }
    async function dn() {
      const l = on.value;
      l && (s.wechat_connect_redirect_url = l, await pe(
        l,
        t("admin.settings.wechatConnect.redirectUrlSetAndCopied")
      ));
    }
    const cn = W(() => Tt("/auth/oauth/oidc/callback"));
    async function H() {
      const l = cn.value;
      l && (s.oidc_connect_redirect_url = l, await pe(l, t("admin.settings.oidc.redirectUrlSetAndCopied")));
    }
    function r() {
      s.custom_menu_items.push({
        id: "",
        label: "",
        icon_svg: uu,
        url: "",
        visibility: "all",
        placement: "header",
        navigation_type: "qr",
        qr_description: "",
        qr_image: "",
        sort_order: s.custom_menu_items.length
      });
    }
    function f(l, i) {
      const m = s.custom_menu_items[l];
      m && (m.qr_image = i, i.trim() && (m.navigation_type = "qr", m.url = ""));
    }
    function S() {
      s.custom_menu_items.push({
        id: "",
        label: "",
        icon_svg: Fs,
        url: "",
        hide_open_button: !1,
        visibility: "user",
        placement: "sidebar",
        sort_order: s.custom_menu_items.length
      });
    }
    function P(l, i, m) {
      return [...new Set(l.map((o) => o === i ? m : o))];
    }
    function G() {
      const l = Gn(s.custom_menu_items);
      if (!l) return;
      const i = `/custom/${l.id}`;
      l.id = es, l.label = "生图教程", l.icon_svg = l.icon_svg || Fs, l.visibility = "all", l.placement = "sidebar", delete l.navigation_type, delete l.qr_description, delete l.qr_image;
      const m = `/custom/${es}`;
      s.user_sidebar_order = P(
        s.user_sidebar_order,
        i,
        m
      ), s.admin_sidebar_order = P(
        s.admin_sidebar_order,
        i,
        m
      );
    }
    function ne(l) {
      const i = Gn(s.custom_menu_items);
      if (!l.trim()) {
        if (!i) return;
        const m = `/custom/${i.id}`;
        s.custom_menu_items.splice(s.custom_menu_items.indexOf(i), 1), s.user_sidebar_order = s.user_sidebar_order.filter(
          (o) => o !== m
        ), s.admin_sidebar_order = s.admin_sidebar_order.filter(
          (o) => o !== m
        );
        return;
      }
      i ? i.url = l : s.custom_menu_items.push({
        id: es,
        label: "生图教程",
        icon_svg: Fs,
        url: l,
        visibility: "all",
        placement: "sidebar",
        sort_order: s.custom_menu_items.length
      }), G();
    }
    function le(l) {
      s.custom_menu_items.splice(l, 1), s.custom_menu_items.forEach((i, m) => {
        i.sort_order = m;
      });
    }
    function Ae(l, i, m) {
      const o = i + m;
      if (o < 0 || o >= l.length) return;
      const y = l[i].index, b = l[o].index, I = s.custom_menu_items, Re = I[y];
      I[y] = I[b], I[b] = Re, I.forEach((kt, Ua) => {
        kt.sort_order = Ua;
      });
    }
    function xt(l, i) {
      Ae(St.value, l, i);
    }
    function mt(l, i) {
      Ae(na.value, l, i);
    }
    function ft() {
      s.custom_endpoints.push({ name: "", endpoint: "", description: "" });
    }
    function zt(l) {
      s.custom_endpoints.splice(l, 1);
    }
    function ze() {
      s.login_agreement_documents.push({
        id: `custom-${Date.now().toString(36)}`,
        title: "",
        content_md: ""
      });
    }
    function ua(l) {
      s.login_agreement_documents.splice(l, 1);
    }
    function Ao() {
      return s.login_agreement_documents.map((l, i) => ({
        id: Bt(l.id || l.title) || `doc-${i + 1}`,
        title: l.title.trim(),
        content_md: l.content_md.trim()
      })).filter((l) => l.title || l.content_md);
    }
    function To(l) {
      const i = /* @__PURE__ */ new Set();
      for (const m of l) {
        if (i.has(m.id))
          return m.id;
        i.add(m.id);
      }
      return null;
    }
    function ni(l) {
      return l.join(", ");
    }
    function Eo(l) {
      const i = l.split(",").map((y) => y.trim()).filter((y) => y.length > 0);
      if (i.length === 0)
        return null;
      const m = i.map((y) => Number(y));
      if (m.some((y) => !Number.isInteger(y)))
        return null;
      const o = Array.from(new Set(m)).sort((y, b) => y - b);
      return o.some(
        (y) => y < Yn || y > Qn
      ) ? null : o;
    }
    const un = D([]), mn = D([]), Ea = D([]), Uo = W(
      () => !Ea.value.some((l) => l.required)
    );
    function Vo() {
      Ea.value.push({ type: "header_exact", match: "", required: !1 });
    }
    function Po(l) {
      Ea.value.splice(l, 1);
    }
    function si(l) {
      if (!l || !l.trim()) return [];
      try {
        const i = JSON.parse(l);
        return Array.isArray(i) ? i.map((m) => ({
          originator: typeof (m == null ? void 0 : m.originator) == "string" ? m.originator : "",
          uaContains: Array.isArray(m == null ? void 0 : m.ua_contains) ? m.ua_contains.filter((o) => typeof o == "string").join(", ") : "",
          skipEngineFingerprint: (m == null ? void 0 : m.skip_engine_fingerprint) === !0
        })) : [];
      } catch {
        return [];
      }
    }
    function ii(l) {
      const i = l.map((m) => {
        const o = {
          originator: m.originator.trim(),
          ua_contains: m.uaContains.split(",").map((y) => y.trim()).filter((y) => y.length > 0)
        };
        return m.skipEngineFingerprint && (o.skip_engine_fingerprint = !0), o;
      }).filter((m) => m.originator !== "" || m.ua_contains.length > 0);
      return i.length > 0 ? JSON.stringify(i) : "";
    }
    function $o() {
      un.value.push({ originator: "", uaContains: "" });
    }
    function Ro(l) {
      un.value.splice(l, 1);
    }
    function Lo() {
      mn.value.push({
        originator: "",
        uaContains: "",
        skipEngineFingerprint: !1
      });
    }
    function Mo(l) {
      mn.value.splice(l, 1);
    }
    const oi = W(() => {
      var i;
      const l = (i = s.openai_codex_client_version_synced) == null ? void 0 : i.trim();
      return l ? t("admin.settings.gatewayForwarding.openaiCodexVersionSyncedValue", {
        version: l
      }) : "";
    }), Do = [
      "totp_enabled",
      "passkey_enabled",
      "session_binding_enabled",
      "step_up_enabled"
    ], li = /* @__PURE__ */ new Map();
    function ri() {
      for (const l of Do)
        li.set(l, s[l]);
    }
    async function Oo() {
      var l, i;
      ge.value = !0, he.value = !1;
      try {
        const m = await ae.settings.getSettings();
        m.payment_load_balance_strategy = m.payment_load_balance_strategy || "round-robin";
        for (const [I, Re] of Object.entries(m))
          !Fa.has(I) && Re !== null && Re !== void 0 && (s[I] = Re);
        s.landing_notice_enabled = typeof m.landing_notice_enabled == "boolean" ? m.landing_notice_enabled : !1, s.landing_notice_text = typeof m.landing_notice_text == "string" ? m.landing_notice_text : so, s.landing_notice_url = typeof m.landing_notice_url == "string" ? m.landing_notice_url : io, s.community_qr_image = typeof m.community_qr_image == "string" ? m.community_qr_image.trim() : "", s.community_qr_enabled = m.community_qr_enabled === !0 && s.community_qr_image.length > 0, s.community_qr_title = typeof m.community_qr_title == "string" && m.community_qr_title.trim() ? m.community_qr_title.trim() : "交流群", s.community_qr_description = typeof m.community_qr_description == "string" ? m.community_qr_description.trim() : "扫码加入交流群获取支持", s.custom_menu_items = s.custom_menu_items.map((I) => ({
          ...I,
          hide_open_button: I.hide_open_button === !0,
          placement: I.placement === "header" || I.placement === "both" ? I.placement : "sidebar"
        })), !Gn(s.custom_menu_items) && ((l = m.legacy_image_tutorial_url) != null && l.trim()) && ne(m.legacy_image_tutorial_url), s.profile_navigation_enabled = m.profile_navigation_enabled !== !1, s.subscription_navigation_enabled = m.subscription_navigation_enabled !== !1, s.model_plaza_placement = m.model_plaza_placement === "sidebar" ? "sidebar" : "header", s.user_sidebar_order = Wn(
          Pn.value,
          Array.isArray(m.user_sidebar_order) ? m.user_sidebar_order : []
        ).map((I) => I.path), s.admin_sidebar_order = Wn(
          ha.value,
          Array.isArray(m.admin_sidebar_order) ? m.admin_sidebar_order : []
        ).map((I) => I.path), G(), sa(), (i = s.claude_oauth_system_prompt_blocks) != null && i.trim() || (s.claude_oauth_system_prompt_blocks = ea), Je.value = ga(
          s.claude_oauth_system_prompt_blocks,
          s.claude_oauth_system_prompt
        ), Vt(), un.value = si(
          s.codex_cli_only_blacklist
        ), mn.value = si(
          s.codex_cli_only_whitelist
        ), Ea.value = s.codex_cli_only_engine_fingerprint_signals ? yy(s.codex_cli_only_engine_fingerprint_signals) : hy(), s.login_agreement_mode = m.login_agreement_mode === "checkbox" ? "checkbox" : "modal", s.public_channel_status_enabled = m.public_channel_status_enabled === !0, s.channel_monitor_show_quota = !!m.channel_monitor_show_quota, s.login_agreement_updated_at = m.login_agreement_updated_at || "2026-03-31", s.login_agreement_documents = Array.isArray(m.login_agreement_documents) && m.login_agreement_documents.length > 0 ? m.login_agreement_documents.map((I) => ({
          id: I.id || "",
          title: I.title || "",
          content_md: I.content_md || ""
        })) : ct(), Object.assign(Ee, Ts(m)), s.payment_recharge_bonus_tiers = vp(
          m.payment_recharge_bonus_tiers
        ), s.payment_recharge_bonus_mode = fo(
          m.payment_recharge_bonus_mode
        ), s.payment_recharge_bonus_notice = m.payment_recharge_bonus_notice || "", s.default_platform_quotas = As(m.default_platform_quotas), s.account_scheduling_thresholds = Ss(
          m.account_scheduling_thresholds
        ), s.backend_mode_enabled = m.backend_mode_enabled, s.default_subscriptions = Es(
          m.default_subscriptions
        ), xe.value = no(
          m.registration_email_suffix_whitelist
        ), s.forwarded_client_ip_headers = da(
          m.forwarded_client_ip_headers
        ), we.value = "", s.frontend_url_allowlist = Array.isArray(m.frontend_url_allowlist) ? [...m.frontend_url_allowlist] : [], fe.value = In(
          s.frontend_url_allowlist
        ), Fe.value = ni(
          Array.isArray(m.table_page_size_options) ? m.table_page_size_options : [10, 20, 50, 100]
        ), ye.value = "", s.smtp_password = "", re.value = !1, s.turnstile_secret_key = "", s.tencent_captcha_app_secret_key = "", s.tencent_captcha_cloud_secret_id = "", s.tencent_captcha_cloud_secret_key = "", s.aliyun_captcha_access_key_secret = "", s.linuxdo_connect_client_secret = "", s.dingtalk_connect_client_secret = "", s.github_oauth_client_secret = "", s.google_oauth_client_secret = "", s.wechat_connect_app_secret = "", s.wechat_connect_open_app_secret = "", s.wechat_connect_mp_app_secret = "", s.wechat_connect_mobile_app_secret = "";
        const o = Us(
          m.wechat_connect_open_enabled,
          m.wechat_connect_mp_enabled,
          m.wechat_connect_mobile_enabled,
          m.wechat_connect_mode
        );
        s.wechat_connect_open_enabled = o.openEnabled, s.wechat_connect_mp_enabled = o.mpEnabled, s.wechat_connect_mobile_enabled = o.mobileEnabled, s.wechat_connect_mode = Bn(
          o.openEnabled,
          o.mpEnabled,
          o.mobileEnabled,
          m.wechat_connect_mode
        );
        const y = String(m.wechat_connect_app_id || "").trim(), b = !!m.wechat_connect_app_secret_configured;
        !s.wechat_connect_open_app_id && o.openEnabled && (s.wechat_connect_open_app_id = y), !s.wechat_connect_mp_app_id && o.mpEnabled && (s.wechat_connect_mp_app_id = y), !s.wechat_connect_mobile_app_id && o.mobileEnabled && (s.wechat_connect_mobile_app_id = y), !s.wechat_connect_open_app_secret_configured && o.openEnabled && (s.wechat_connect_open_app_secret_configured = b), !s.wechat_connect_mp_app_secret_configured && o.mpEnabled && (s.wechat_connect_mp_app_secret_configured = b), !s.wechat_connect_mobile_app_secret_configured && o.mobileEnabled && (s.wechat_connect_mobile_app_secret_configured = b), s.wechat_connect_scopes = jn(
          s.wechat_connect_mode
        ), s.oidc_connect_client_secret = "", m.openai_fast_policy_settings && Array.isArray(m.openai_fast_policy_settings.rules) && (Ce.rules = m.openai_fast_policy_settings.rules.map((I) => ({
          ...I,
          user_ids: I.user_ids ? [...I.user_ids] : [],
          model_whitelist: I.model_whitelist ? [...I.model_whitelist] : []
        })), Jt.value = !0), ri(), await os();
      } catch (m) {
        he.value = !0, h.showError(
          st(m, t("admin.settings.failedToLoad"))
        );
      } finally {
        ge.value = !1;
      }
    }
    async function Io() {
      try {
        const l = await ae.groups.getAll();
        Pe.value = l.filter(
          (i) => i.subscription_type === "subscription" && i.status === "active"
        );
      } catch {
        Pe.value = [];
      }
    }
    function di(l) {
      const i = new Set(l);
      return Pe.value.find((m) => !i.has(m.id));
    }
    function zo() {
      if (Pe.value.length === 0) return;
      const l = di(
        s.default_subscriptions.map((i) => i.group_id)
      );
      l && s.default_subscriptions.push({
        group_id: l.id,
        validity_days: 30
      });
    }
    function No(l) {
      s.default_subscriptions.splice(l, 1);
    }
    function Fo(l) {
      if (Pe.value.length === 0) return;
      const i = di(
        Ee[l].subscriptions.map((m) => m.group_id)
      );
      i && Ee[l].subscriptions.push({
        group_id: i.id,
        validity_days: 30
      });
    }
    function Ho(l, i) {
      Ee[l].subscriptions.splice(i, 1);
    }
    function ci(l) {
      const i = /* @__PURE__ */ new Set();
      return l.find((m) => i.has(m.group_id) ? !0 : (i.add(m.group_id), !1));
    }
    async function Bo() {
      var l, i, m, o, y, b;
      if (!te.value) {
        te.value = !0, X.value = "";
        try {
          const I = Math.floor(
            Number(s.table_default_page_size)
          );
          if (!Number.isInteger(I) || I < Yn || I > Qn) {
            h.showError(
              t("admin.settings.site.tableDefaultPageSizeRangeError", {
                min: Yn,
                max: Qn
              })
            );
            return;
          }
          const Re = Eo(
            Fe.value
          );
          if (!Re) {
            h.showError(
              t("admin.settings.site.tablePageSizeOptionsFormatError", {
                min: Yn,
                max: Qn
              })
            );
            return;
          }
          s.table_default_page_size = I, s.table_page_size_options = Re;
          const kt = Ao();
          if (s.login_agreement_enabled && kt.length === 0) {
            h.showError(
              R(
                "启用登录条款确认时，至少需要保留一份文档。",
                "At least one document is required when login agreement is enabled."
              )
            );
            return;
          }
          if (kt.find(
            (de) => !de.title
          )) {
            h.showError(
              R(
                "登录条款文档名称不能为空。",
                "Login agreement document title cannot be empty."
              )
            );
            return;
          }
          const ks = To(kt);
          if (ks) {
            h.showError(
              R(
                `登录条款文档路由不能重复：/legal/${ks}`,
                `Login agreement document routes cannot be duplicated: /legal/${ks}`
              )
            );
            return;
          }
          s.login_agreement_mode = s.login_agreement_mode === "checkbox" ? "checkbox" : "modal", s.login_agreement_documents = kt, s.forwarded_client_ip_headers = da(
            s.forwarded_client_ip_headers
          );
          const hi = Es(
            s.default_subscriptions
          ), xi = ci(
            hi
          );
          if (xi) {
            h.showError(
              t("admin.settings.defaults.defaultSubscriptionsDuplicate", {
                groupId: xi.group_id
              })
            );
            return;
          }
          for (const de of qa.value) {
            Ee[de.source].subscriptions = Es(
              Ee[de.source].subscriptions
            );
            const Ke = ci(
              Ee[de.source].subscriptions
            );
            if (Ke) {
              h.showError(
                `${de.title}: ${t(
                  "admin.settings.defaults.defaultSubscriptionsDuplicate",
                  {
                    groupId: Ke.group_id
                  }
                )}`
              );
              return;
            }
          }
          if (s.wechat_connect_mp_enabled && s.wechat_connect_mobile_enabled) {
            h.showError(
              R(
                "公众号和移动应用不能同时启用。",
                "Official Account and Mobile App cannot be enabled at the same time."
              )
            );
            return;
          }
          if (s.custom_menu_items.find(
            (de) => {
              var Ke;
              return de.placement === "header" && de.navigation_type === "qr" && !((Ke = de.qr_image) != null && Ke.trim());
            }
          )) {
            h.showError(t("admin.settings.site.headerNavigation.qrRequired"));
            return;
          }
          Ue(s.frontend_url) || (s.frontend_url = ""), Ue(s.doc_url) || (s.doc_url = ""), Zt(s.landing_tutorial_url || "") || (s.landing_tutorial_url = ""), Zt(s.landing_notice_url) || (s.landing_notice_url = "");
          const vs = Sa(
            fe.value
          );
          if (vs.invalidEntry) {
            h.showError(
              t("admin.settings.registration.frontendUrlAllowlistInvalid", {
                url: vs.invalidEntry
              })
            );
            return;
          }
          s.frontend_url_allowlist = vs.urls, ca();
          const fi = Bn(
            s.wechat_connect_open_enabled,
            s.wechat_connect_mp_enabled,
            s.wechat_connect_mobile_enabled,
            s.wechat_connect_mode
          ), ki = jt(
            Je.value
          );
          s.claude_oauth_system_prompt_blocks = ki;
          const Va = {
            registration_enabled: s.registration_enabled,
            email_verify_enabled: s.email_verify_enabled,
            registration_email_suffix_whitelist: xe.value.map(
              (de) => de.startsWith("*.") ? de : `@${de}`
            ),
            registration_email_domain_quota_enabled: s.registration_email_domain_quota_enabled,
            promo_code_enabled: s.promo_code_enabled,
            invitation_code_enabled: s.invitation_code_enabled,
            password_reset_enabled: s.password_reset_enabled,
            // 清空数字框时 v-model.number 会得到空串，后端 int 字段解析空串会 400 拒绝整次保存；
            // 空/非法值回退默认 180（与后端 parseAuditLogRetentionDays("") 语义一致，0 仍表示永久保留）。
            audit_log_retention_days: Number.isFinite(s.audit_log_retention_days) ? s.audit_log_retention_days : 180,
            login_agreement_enabled: s.login_agreement_enabled,
            login_agreement_mode: s.login_agreement_mode,
            login_agreement_updated_at: s.login_agreement_updated_at,
            login_agreement_documents: s.login_agreement_documents,
            default_balance: s.default_balance,
            default_concurrency: s.default_concurrency,
            default_subscriptions: hi,
            force_email_on_third_party_signup: s.force_email_on_third_party_signup,
            default_user_rpm_limit: s.default_user_rpm_limit,
            site_name: s.site_name,
            site_logo: s.site_logo,
            site_subtitle: s.site_subtitle,
            landing_notice_enabled: s.landing_notice_enabled,
            landing_notice_text: s.landing_notice_text,
            landing_notice_url: s.landing_notice_url,
            community_qr_enabled: !1,
            community_qr_image: s.community_qr_image.trim(),
            community_qr_title: s.community_qr_title.trim() || "交流群",
            community_qr_description: s.community_qr_description.trim(),
            api_base_url: s.api_base_url,
            contact_info: s.contact_info,
            doc_url: s.doc_url,
            landing_tutorial_url: s.landing_tutorial_url,
            home_content: s.home_content,
            compact_home_enabled: s.compact_home_enabled,
            backend_mode_enabled: s.backend_mode_enabled,
            hide_ccs_import_button: s.hide_ccs_import_button,
            profile_navigation_enabled: s.profile_navigation_enabled,
            subscription_navigation_enabled: s.subscription_navigation_enabled,
            model_plaza_placement: s.model_plaza_placement,
            user_sidebar_order: xa.value.map((de) => de.path),
            admin_sidebar_order: Kt.value.map((de) => de.path),
            table_default_page_size: s.table_default_page_size,
            table_page_size_options: s.table_page_size_options,
            custom_menu_items: s.custom_menu_items,
            custom_endpoints: s.custom_endpoints,
            frontend_url: s.frontend_url,
            frontend_url_allowlist: s.frontend_url_allowlist,
            smtp_host: s.smtp_host,
            smtp_port: s.smtp_port,
            smtp_username: s.smtp_username,
            smtp_password: s.smtp_password || void 0,
            smtp_from_email: s.smtp_from_email,
            smtp_from_name: s.smtp_from_name,
            smtp_use_tls: s.smtp_use_tls,
            turnstile_enabled: s.turnstile_enabled,
            turnstile_site_key: s.turnstile_site_key,
            turnstile_secret_key: s.turnstile_secret_key || void 0,
            tencent_captcha_enabled: s.tencent_captcha_enabled,
            tencent_captcha_app_id: s.tencent_captcha_app_id,
            tencent_captcha_app_secret_key: s.tencent_captcha_app_secret_key || void 0,
            tencent_captcha_cloud_secret_id: s.tencent_captcha_cloud_secret_id || void 0,
            tencent_captcha_cloud_secret_key: s.tencent_captcha_cloud_secret_key || void 0,
            tencent_captcha_region: s.tencent_captcha_region,
            aliyun_captcha_enabled: s.aliyun_captcha_enabled,
            aliyun_captcha_access_key_id: s.aliyun_captcha_access_key_id,
            aliyun_captcha_access_key_secret: s.aliyun_captcha_access_key_secret || void 0,
            aliyun_captcha_scene_id: s.aliyun_captcha_scene_id,
            aliyun_captcha_prefix: s.aliyun_captcha_prefix,
            aliyun_captcha_region: s.aliyun_captcha_region,
            api_key_acl_trust_forwarded_ip: s.api_key_acl_trust_forwarded_ip,
            forwarded_client_ip_headers: s.forwarded_client_ip_headers,
            linuxdo_connect_enabled: s.linuxdo_connect_enabled,
            linuxdo_connect_client_id: s.linuxdo_connect_client_id,
            linuxdo_connect_client_secret: s.linuxdo_connect_client_secret || void 0,
            linuxdo_connect_redirect_url: s.linuxdo_connect_redirect_url,
            dingtalk_connect_enabled: s.dingtalk_connect_enabled,
            dingtalk_connect_client_id: s.dingtalk_connect_client_id,
            dingtalk_connect_client_secret: s.dingtalk_connect_client_secret || void 0,
            dingtalk_connect_redirect_url: s.dingtalk_connect_redirect_url,
            dingtalk_connect_corp_restriction_policy: s.dingtalk_connect_corp_restriction_policy,
            dingtalk_connect_internal_corp_id: s.dingtalk_connect_internal_corp_id,
            dingtalk_connect_bypass_registration: s.dingtalk_connect_bypass_registration,
            dingtalk_connect_sync_corp_email: s.dingtalk_connect_sync_corp_email,
            dingtalk_connect_sync_display_name: s.dingtalk_connect_sync_display_name,
            dingtalk_connect_sync_dept: s.dingtalk_connect_sync_dept,
            dingtalk_connect_sync_corp_email_attr_key: s.dingtalk_connect_sync_corp_email_attr_key,
            dingtalk_connect_sync_display_name_attr_key: s.dingtalk_connect_sync_display_name_attr_key,
            dingtalk_connect_sync_dept_attr_key: s.dingtalk_connect_sync_dept_attr_key,
            dingtalk_connect_sync_corp_email_attr_name: s.dingtalk_connect_sync_corp_email_attr_name,
            dingtalk_connect_sync_display_name_attr_name: s.dingtalk_connect_sync_display_name_attr_name,
            dingtalk_connect_sync_dept_attr_name: s.dingtalk_connect_sync_dept_attr_name,
            wechat_connect_enabled: s.wechat_connect_enabled,
            wechat_connect_app_id: s.wechat_connect_open_app_id || s.wechat_connect_mp_app_id || s.wechat_connect_mobile_app_id || s.wechat_connect_app_id,
            wechat_connect_app_secret: s.wechat_connect_app_secret || void 0,
            wechat_connect_open_app_id: s.wechat_connect_open_app_id,
            wechat_connect_open_app_secret: s.wechat_connect_open_app_secret || void 0,
            wechat_connect_mp_app_id: s.wechat_connect_mp_app_id,
            wechat_connect_mp_app_secret: s.wechat_connect_mp_app_secret || void 0,
            wechat_connect_mobile_app_id: s.wechat_connect_mobile_app_id,
            wechat_connect_mobile_app_secret: s.wechat_connect_mobile_app_secret || void 0,
            wechat_connect_open_enabled: s.wechat_connect_open_enabled,
            wechat_connect_mp_enabled: s.wechat_connect_mp_enabled,
            wechat_connect_mobile_enabled: s.wechat_connect_mobile_enabled,
            wechat_connect_mode: fi,
            wechat_connect_scopes: jn(fi),
            wechat_connect_redirect_url: s.wechat_connect_redirect_url,
            wechat_connect_frontend_redirect_url: s.wechat_connect_frontend_redirect_url,
            oidc_connect_enabled: s.oidc_connect_enabled,
            oidc_connect_provider_name: s.oidc_connect_provider_name,
            oidc_connect_client_id: s.oidc_connect_client_id,
            oidc_connect_client_secret: s.oidc_connect_client_secret || void 0,
            oidc_connect_issuer_url: s.oidc_connect_issuer_url,
            oidc_connect_discovery_url: s.oidc_connect_discovery_url,
            oidc_connect_authorize_url: s.oidc_connect_authorize_url,
            oidc_connect_token_url: s.oidc_connect_token_url,
            oidc_connect_userinfo_url: s.oidc_connect_userinfo_url,
            oidc_connect_jwks_url: s.oidc_connect_jwks_url,
            oidc_connect_scopes: s.oidc_connect_scopes,
            oidc_connect_redirect_url: s.oidc_connect_redirect_url,
            oidc_connect_frontend_redirect_url: s.oidc_connect_frontend_redirect_url,
            oidc_connect_token_auth_method: s.oidc_connect_token_auth_method,
            oidc_connect_use_pkce: s.oidc_connect_use_pkce,
            oidc_connect_validate_id_token: s.oidc_connect_validate_id_token,
            oidc_connect_allowed_signing_algs: s.oidc_connect_allowed_signing_algs,
            oidc_connect_clock_skew_seconds: s.oidc_connect_clock_skew_seconds,
            oidc_connect_require_email_verified: s.oidc_connect_require_email_verified,
            oidc_connect_userinfo_email_path: s.oidc_connect_userinfo_email_path,
            oidc_connect_userinfo_id_path: s.oidc_connect_userinfo_id_path,
            oidc_connect_userinfo_username_path: s.oidc_connect_userinfo_username_path,
            github_oauth_enabled: s.github_oauth_enabled,
            github_oauth_client_id: s.github_oauth_client_id,
            github_oauth_client_secret: s.github_oauth_client_secret || void 0,
            github_oauth_redirect_url: s.github_oauth_redirect_url,
            github_oauth_frontend_redirect_url: s.github_oauth_frontend_redirect_url,
            google_oauth_enabled: s.google_oauth_enabled,
            google_oauth_client_id: s.google_oauth_client_id,
            google_oauth_client_secret: s.google_oauth_client_secret || void 0,
            google_oauth_redirect_url: s.google_oauth_redirect_url,
            google_oauth_frontend_redirect_url: s.google_oauth_frontend_redirect_url,
            enable_model_fallback: s.enable_model_fallback,
            fallback_model_anthropic: s.fallback_model_anthropic,
            fallback_model_openai: s.fallback_model_openai,
            fallback_model_gemini: s.fallback_model_gemini,
            fallback_model_antigravity: s.fallback_model_antigravity,
            grok_default_text_model: s.grok_default_text_model.trim() || "grok-4.5",
            grok_cross_client_model_map_enabled: s.grok_cross_client_model_map_enabled,
            grok_default_base_url_mode: s.grok_default_base_url_mode,
            enable_identity_patch: s.enable_identity_patch,
            identity_patch_prompt: s.identity_patch_prompt,
            min_claude_code_version: s.min_claude_code_version,
            max_claude_code_version: s.max_claude_code_version,
            allow_ungrouped_key_scheduling: s.allow_ungrouped_key_scheduling,
            enable_fingerprint_unification: s.enable_fingerprint_unification,
            enable_metadata_passthrough: s.enable_metadata_passthrough,
            enable_cch_signing: s.enable_cch_signing,
            enable_claude_oauth_system_prompt_injection: s.enable_claude_oauth_system_prompt_injection,
            claude_oauth_system_prompt: (l = s.claude_oauth_system_prompt) != null && l.trim() ? s.claude_oauth_system_prompt : "",
            claude_oauth_system_prompt_blocks: ki,
            enable_anthropic_cache_ttl_1h_injection: s.enable_anthropic_cache_ttl_1h_injection,
            rewrite_message_cache_control: s.rewrite_message_cache_control,
            enable_client_dateline_normalization: s.enable_client_dateline_normalization,
            antigravity_user_agent_version: ((i = s.antigravity_user_agent_version) == null ? void 0 : i.trim()) || "",
            openai_codex_user_agent: ((m = s.openai_codex_user_agent) == null ? void 0 : m.trim()) || "",
            openai_codex_client_version: ((o = s.openai_codex_client_version) == null ? void 0 : o.trim()) || "",
            openai_codex_version_auto_sync_enabled: s.openai_codex_version_auto_sync_enabled,
            min_codex_version: ((y = s.min_codex_version) == null ? void 0 : y.trim()) || "",
            max_codex_version: ((b = s.max_codex_version) == null ? void 0 : b.trim()) || "",
            codex_cli_only_allow_app_server_clients: s.codex_cli_only_allow_app_server_clients,
            codex_cli_only_engine_fingerprint_signals: by(
              Ea.value
            ),
            codex_cli_only_blacklist: ii(
              un.value
            ),
            codex_cli_only_whitelist: ii(
              mn.value
            ),
            // Payment configuration
            payment_enabled: s.payment_enabled,
            risk_control_enabled: s.risk_control_enabled,
            cyber_session_block_enabled: s.cyber_session_block_enabled,
            cyber_session_block_ttl_seconds: Number(s.cyber_session_block_ttl_seconds) || 3600,
            payment_min_amount: Number(s.payment_min_amount) || 0,
            payment_max_amount: Number(s.payment_max_amount) || 0,
            payment_daily_limit: Number(s.payment_daily_limit) || 0,
            payment_max_pending_orders: Number(s.payment_max_pending_orders) || 0,
            payment_order_timeout_minutes: Number(s.payment_order_timeout_minutes) || 0,
            payment_balance_disabled: s.payment_balance_disabled,
            payment_balance_recharge_multiplier: Number(s.payment_balance_recharge_multiplier) || 1,
            payment_subscription_usd_to_cny_rate: Number(s.payment_subscription_usd_to_cny_rate) || 0,
            payment_recharge_fee_rate: Number(s.payment_recharge_fee_rate) || 0,
            payment_recharge_bonus_tiers: wo(
              s.payment_recharge_bonus_tiers
            ),
            payment_recharge_bonus_mode: s.payment_recharge_bonus_mode,
            payment_recharge_bonus_notice: s.payment_recharge_bonus_notice,
            payment_enabled_types: s.payment_enabled_types,
            payment_load_balance_strategy: s.payment_load_balance_strategy,
            payment_product_name_prefix: s.payment_product_name_prefix,
            payment_product_name_suffix: s.payment_product_name_suffix,
            payment_help_image_url: s.payment_help_image_url,
            payment_help_text: s.payment_help_text,
            payment_cancel_rate_limit_enabled: s.payment_cancel_rate_limit_enabled,
            payment_cancel_rate_limit_max: Number(s.payment_cancel_rate_limit_max) || 10,
            payment_cancel_rate_limit_window: Number(s.payment_cancel_rate_limit_window) || 1,
            payment_cancel_rate_limit_unit: s.payment_cancel_rate_limit_unit,
            payment_cancel_rate_limit_window_mode: s.payment_cancel_rate_limit_window_mode,
            payment_alipay_force_qrcode: s.payment_alipay_force_qrcode,
            payment_alipay_mobile_precreate_deep_link: s.payment_alipay_mobile_precreate_deep_link,
            openai_low_upstream_rate_priority_enabled: s.openai_low_upstream_rate_priority_enabled,
            openai_oauth_scheduling_rate_multiplier: s.openai_oauth_scheduling_rate_multiplier,
            openai_advanced_scheduler_enabled: s.openai_advanced_scheduler_enabled,
            openai_advanced_scheduler_sticky_weighted_enabled: s.openai_advanced_scheduler_sticky_weighted_enabled,
            openai_advanced_scheduler_subscription_priority_enabled: s.openai_advanced_scheduler_subscription_priority_enabled,
            openai_advanced_scheduler_lb_top_k: s.openai_advanced_scheduler_lb_top_k.trim(),
            openai_advanced_scheduler_weight_priority: s.openai_advanced_scheduler_weight_priority.trim(),
            openai_advanced_scheduler_weight_load: s.openai_advanced_scheduler_weight_load.trim(),
            openai_advanced_scheduler_weight_queue: s.openai_advanced_scheduler_weight_queue.trim(),
            openai_advanced_scheduler_weight_error_rate: s.openai_advanced_scheduler_weight_error_rate.trim(),
            openai_advanced_scheduler_weight_ttft: s.openai_advanced_scheduler_weight_ttft.trim(),
            openai_advanced_scheduler_weight_reset: s.openai_advanced_scheduler_weight_reset.trim(),
            openai_advanced_scheduler_weight_quota_headroom: s.openai_advanced_scheduler_weight_quota_headroom.trim(),
            openai_advanced_scheduler_weight_upstream_cost: s.openai_advanced_scheduler_weight_upstream_cost.trim(),
            openai_advanced_scheduler_weight_previous_response: s.openai_advanced_scheduler_weight_previous_response.trim(),
            openai_advanced_scheduler_weight_session_sticky: s.openai_advanced_scheduler_weight_session_sticky.trim(),
            // 余额、订阅到期与账号限额通知
            balance_low_notify_enabled: s.balance_low_notify_enabled,
            balance_low_notify_threshold: Number(s.balance_low_notify_threshold) || 0,
            balance_low_notify_recharge_url: s.balance_low_notify_recharge_url = s.balance_low_notify_recharge_url || Aa,
            subscription_expiry_notify_enabled: s.subscription_expiry_notify_enabled,
            account_quota_notify_enabled: s.account_quota_notify_enabled,
            account_quota_notify_emails: (s.account_quota_notify_emails || []).filter((de) => de.email.trim() !== ""),
            // Channel Monitor feature switch
            channel_monitor_enabled: s.channel_monitor_enabled,
            public_channel_status_enabled: s.public_channel_status_enabled,
            channel_monitor_default_interval_seconds: Number(s.channel_monitor_default_interval_seconds) || 60,
            channel_monitor_show_quota: !!s.channel_monitor_show_quota,
            // Available Channels feature switch
            available_channels_enabled: s.available_channels_enabled,
            // Subscription feature switch
            subscription_enabled: s.subscription_enabled,
            // Model Plaza feature switches + description
            model_plaza_enabled: s.model_plaza_enabled,
            model_plaza_require_auth: s.model_plaza_require_auth,
            model_plaza_description: s.model_plaza_description,
            allow_user_view_error_requests: s.allow_user_view_error_requests
          };
          Jt.value && (Va.openai_fast_policy_settings = {
            rules: Ce.rules.map((de) => {
              const Ke = (de.model_whitelist || []).map((Cs) => Cs.trim()).filter((Cs) => Cs !== ""), ws = Ke.length > 0;
              return {
                service_tier: de.service_tier,
                action: de.action,
                scope: de.scope,
                user_ids: de.user_ids && de.user_ids.length > 0 ? [...de.user_ids] : void 0,
                error_message: de.action === "block" ? de.error_message : void 0,
                model_whitelist: ws ? Ke : void 0,
                fallback_action: ws ? de.fallback_action || "pass" : void 0,
                fallback_error_message: ws && de.fallback_action === "block" ? de.fallback_error_message : void 0
              };
            })
          }), Va.default_platform_quotas = Zl(s.default_platform_quotas), Va.account_scheduling_thresholds = er(
            s.account_scheduling_thresholds
          ), tr(Va, Ee);
          for (const [de, Ke] of li)
            s[de] !== Ke && (Va[de] = s[de]);
          const Ge = await E.run(
            () => ae.settings.updateSettings(Va)
          );
          for (const [de, Ke] of Object.entries(Ge))
            de === "openai_fast_policy_settings" || Fa.has(de) || Ke != null && (s[de] = Ke);
          ri(), Object.assign(Ee, Ts(Ge)), s.default_platform_quotas = As(Ge.default_platform_quotas), s.account_scheduling_thresholds = Ss(
            Ge.account_scheduling_thresholds
          ), xe.value = no(
            Ge.registration_email_suffix_whitelist
          ), s.forwarded_client_ip_headers = da(
            Ge.forwarded_client_ip_headers
          ), we.value = "", s.frontend_url_allowlist = Array.isArray(Ge.frontend_url_allowlist) ? [...Ge.frontend_url_allowlist] : [], fe.value = In(
            s.frontend_url_allowlist
          ), Fe.value = ni(
            Array.isArray(Ge.table_page_size_options) ? Ge.table_page_size_options : [10, 20, 50, 100]
          ), ye.value = "", s.smtp_password = "", re.value = !1, s.turnstile_secret_key = "", s.aliyun_captcha_access_key_secret = "", s.linuxdo_connect_client_secret = "", s.dingtalk_connect_client_secret = "", s.github_oauth_client_secret = "", s.google_oauth_client_secret = "", s.wechat_connect_app_secret = "", s.wechat_connect_open_app_secret = "", s.wechat_connect_mp_app_secret = "", s.wechat_connect_mobile_app_secret = "";
          const Pa = Us(
            Ge.wechat_connect_open_enabled,
            Ge.wechat_connect_mp_enabled,
            Ge.wechat_connect_mobile_enabled,
            Ge.wechat_connect_mode
          );
          s.wechat_connect_open_enabled = Pa.openEnabled, s.wechat_connect_mp_enabled = Pa.mpEnabled, s.wechat_connect_mobile_enabled = Pa.mobileEnabled, s.wechat_connect_mode = Bn(
            Pa.openEnabled,
            Pa.mpEnabled,
            Pa.mobileEnabled,
            Ge.wechat_connect_mode
          ), s.wechat_connect_scopes = jn(
            s.wechat_connect_mode
          ), s.oidc_connect_client_secret = "", Ge.openai_fast_policy_settings && Array.isArray(Ge.openai_fast_policy_settings.rules) && (Ce.rules = Ge.openai_fast_policy_settings.rules.map((de) => ({
            ...de,
            user_ids: de.user_ids ? [...de.user_ids] : [],
            model_whitelist: de.model_whitelist ? [...de.model_whitelist] : []
          })), Jt.value = !0);
          let vi = !1;
          try {
            const [de, Ke] = await Promise.allSettled([
              Sl(),
              // Save web search emulation config separately (errors handled internally).
              ls()
            ]);
            if (vi = Ke.status === "fulfilled" && Ke.value, de.status === "rejected")
              throw new Error(t("admin.settings.auxiliarySaveFailed"));
            if (Ke.status === "rejected")
              throw Ke.reason;
          } finally {
            await h.fetchPublicSettings(!0), await L.fetch(!0);
          }
          vi && h.showSuccess(t("admin.settings.settingsSaved"));
        } catch (I) {
          if (Ft(I))
            return;
          if (lo(I)) {
            h.showError(
              ro(I) === "STEP_UP_ADMIN_API_KEY_FORBIDDEN" ? t("stepUp.adminApiKeyForbidden") : t("stepUp.notEnabled")
            );
            return;
          }
          if ((I == null ? void 0 : I.reason) === "STEP_UP_ENABLE_REQUIRES_TOTP") {
            h.showError(t("admin.settings.security.stepUpEnableRequiresTotp"));
            return;
          }
          X.value = st(I, t("admin.settings.failedToSave")), h.showError(X.value);
        } finally {
          te.value = !1;
        }
      }
    }
    async function jo() {
      J.value = !0;
      try {
        const l = re.value ? s.smtp_password : "", i = await ae.settings.testSmtpConnection({
          smtp_host: s.smtp_host,
          smtp_port: s.smtp_port,
          smtp_username: s.smtp_username,
          smtp_password: l,
          smtp_use_tls: s.smtp_use_tls
        });
        h.showSuccess(
          i.message || t("admin.settings.smtpConnectionSuccess")
        );
      } catch (l) {
        h.showError(
          st(l, t("admin.settings.failedToTestSmtp"))
        );
      } finally {
        J.value = !1;
      }
    }
    async function qo() {
      if (!se.value) {
        h.showError(t("admin.settings.testEmail.enterRecipientHint"));
        return;
      }
      Z.value = !0;
      try {
        const l = re.value ? s.smtp_password : "", i = await ae.settings.sendTestEmail({
          email: se.value,
          smtp_host: s.smtp_host,
          smtp_port: s.smtp_port,
          smtp_username: s.smtp_username,
          smtp_password: l,
          smtp_from_email: s.smtp_from_email,
          smtp_from_name: s.smtp_from_name,
          smtp_use_tls: s.smtp_use_tls
        });
        h.showSuccess(i.message || t("admin.settings.testEmailSent"));
      } catch (l) {
        h.showError(
          st(l, t("admin.settings.failedToSendTestEmail"))
        );
      } finally {
        Z.value = !1;
      }
    }
    async function Ko() {
      De.value = !0;
      try {
        const l = await ae.settings.getAdminApiKey();
        Oe.value = l.exists, at.value = l.masked_key;
      } catch {
      } finally {
        De.value = !1;
      }
    }
    async function Wo() {
      if (Oe.value) {
        Ie.value = !0;
        try {
          const l = await E.run(() => ae.settings.regenerateAdminApiKey());
          Qe.value = l.key, Oe.value = !0, at.value = l.key.substring(0, 10) + "..." + l.key.slice(-4), h.showSuccess(t("admin.settings.adminApiKey.keyGenerated"));
        } catch (l) {
          if (Ft(l)) return;
          h.showError(st(l, t("common.error")));
        } finally {
          Ie.value = !1;
        }
      }
    }
    async function Go() {
      confirm(t("admin.settings.adminApiKey.regenerateConfirm")) && await Wo();
    }
    async function Yo() {
      if (confirm(t("admin.settings.adminApiKey.deleteConfirm"))) {
        Ie.value = !0;
        try {
          await E.run(() => ae.settings.deleteAdminApiKey()), Oe.value = !1, at.value = "", Qe.value = "", h.showSuccess(t("admin.settings.adminApiKey.keyDeleted"));
        } catch (l) {
          if (Ft(l)) return;
          h.showError(st(l, t("common.error")));
        } finally {
          Ie.value = !1;
        }
      }
    }
    function Qo() {
      navigator.clipboard.writeText(Qe.value).then(() => {
        h.showSuccess(t("admin.settings.adminApiKey.keyCopied"));
      }).catch(() => {
        h.showError(t("common.copyFailed"));
      });
    }
    async function Xo() {
      F.value = !0;
      try {
        Object.assign(
          ue,
          await ae.accounts.getUpstreamBillingProbeSettings()
        ), $("upstreamBillingProbe", ue);
      } catch {
      } finally {
        F.value = !1;
      }
    }
    async function Jo() {
      const l = await ae.accounts.updateUpstreamBillingProbeSettings({
        ...ue
      });
      Object.assign(ue, l), $("upstreamBillingProbe", ue);
    }
    async function Zo() {
      ie.value = !0;
      try {
        Object.assign(
          Se,
          await ae.accounts.getOllamaCloudUsageSettings()
        ), $("ollamaCloudUsage", Se);
      } catch {
      } finally {
        ie.value = !1;
      }
    }
    async function el() {
      const l = await ae.accounts.updateOllamaCloudUsageSettings({
        ...Se
      });
      Object.assign(Se, l), $("ollamaCloudUsage", Se);
    }
    async function tl() {
      it.value = !0;
      try {
        const l = await ae.settings.getOverloadCooldownSettings();
        Object.assign(O, l), $("overloadCooldown", O);
      } catch {
      } finally {
        it.value = !1;
      }
    }
    async function al() {
      const l = await ae.settings.updateOverloadCooldownSettings({
        enabled: O.enabled,
        cooldown_minutes: O.cooldown_minutes
      });
      Object.assign(O, l), $("overloadCooldown", O);
    }
    async function nl() {
      Be.value = !0;
      try {
        const l = await ae.settings.getPanelRateLimitSettings();
        Object.assign(U, l), $("panelRateLimit", U);
      } catch {
      } finally {
        Be.value = !1;
      }
    }
    async function sl() {
      const l = await ae.settings.updatePanelRateLimitSettings({
        enabled: U.enabled,
        user_rpm: U.user_rpm,
        heavy_rpm: U.heavy_rpm,
        exempt_admin: U.exempt_admin,
        public_ip_rpm: U.public_ip_rpm
      });
      Object.assign(U, l), $("panelRateLimit", U);
    }
    async function il() {
      z.value = !0;
      try {
        const l = await ae.settings.getRateLimit429CooldownSettings();
        Object.assign(_e, l), $("rateLimit429Cooldown", _e);
      } catch {
      } finally {
        z.value = !1;
      }
    }
    async function ol() {
      const l = await ae.settings.updateRateLimit429CooldownSettings({
        enabled: _e.enabled,
        cooldown_seconds: _e.cooldown_seconds
      });
      Object.assign(_e, l), $("rateLimit429Cooldown", _e);
    }
    async function ll() {
      V.value = !0;
      try {
        const l = await ae.settings.getStreamTimeoutSettings();
        Object.assign(p, l), $("streamTimeout", p);
      } catch {
      } finally {
        V.value = !1;
      }
    }
    async function rl() {
      const l = await ae.settings.updateStreamTimeoutSettings({
        enabled: p.enabled,
        action: p.action,
        temp_unsched_minutes: p.temp_unsched_minutes,
        threshold_count: p.threshold_count,
        threshold_window_minutes: p.threshold_window_minutes
      });
      Object.assign(p, l), $("streamTimeout", p);
    }
    async function dl() {
      x.value = !0;
      try {
        const l = await ae.settings.getRectifierSettings();
        Object.assign(v, l), Array.isArray(v.apikey_signature_patterns) || (v.apikey_signature_patterns = []), $("rectifier", v);
      } catch {
      } finally {
        x.value = !1;
      }
    }
    async function cl() {
      const l = await ae.settings.updateRectifierSettings({
        enabled: v.enabled,
        thinking_signature_enabled: v.thinking_signature_enabled,
        thinking_budget_enabled: v.thinking_budget_enabled,
        apikey_signature_enabled: v.apikey_signature_enabled,
        apikey_signature_patterns: v.apikey_signature_patterns.filter(
          (i) => i.trim() !== ""
        )
      });
      Object.assign(v, l), Array.isArray(v.apikey_signature_patterns) || (v.apikey_signature_patterns = []), $("rectifier", v);
    }
    const ui = W(() => [
      { value: "pass", label: t("admin.settings.betaPolicy.actionPass") },
      { value: "filter", label: t("admin.settings.betaPolicy.actionFilter") },
      { value: "block", label: t("admin.settings.betaPolicy.actionBlock") }
    ]), ul = W(() => [
      { value: "all", label: t("admin.settings.betaPolicy.scopeAll") },
      { value: "oauth", label: t("admin.settings.betaPolicy.scopeOAuth") },
      { value: "apikey", label: t("admin.settings.betaPolicy.scopeAPIKey") },
      { value: "bedrock", label: t("admin.settings.betaPolicy.scopeBedrock") }
    ]), ml = {
      "fast-mode-2026-02-01": "Fast Mode",
      "context-1m-2025-08-07": "Context 1M"
    }, mi = {
      "context-1m-2025-08-07": [
        {
          label: t("admin.settings.betaPolicy.presetOpusOnly"),
          description: t("admin.settings.betaPolicy.presetOpusOnlyDesc"),
          action: "pass",
          model_whitelist: ["claude-opus-4-6"],
          fallback_action: "filter"
        }
      ]
    }, _l = [
      "claude-opus-4-6",
      "claude-sonnet-4-6",
      "claude-opus-*",
      "claude-sonnet-*"
    ];
    function pl(l) {
      return ml[l] || l;
    }
    function gl(l, i) {
      l.action = i.action, l.model_whitelist = [...i.model_whitelist], l.fallback_action = i.fallback_action;
    }
    function yl(l, i) {
      l.model_whitelist || (l.model_whitelist = []), l.model_whitelist.includes(i) || l.model_whitelist.push(i);
    }
    async function bl() {
      Te.value = !0;
      try {
        const l = await ae.settings.getBetaPolicySettings();
        dt.rules = l.rules, $("betaPolicy", dt);
      } catch {
      } finally {
        Te.value = !1;
      }
    }
    const hl = W(() => [
      { value: "all", label: t("admin.settings.openaiFastPolicy.tierAll") },
      {
        value: "priority",
        label: t("admin.settings.openaiFastPolicy.tierPriority")
      },
      { value: "flex", label: t("admin.settings.openaiFastPolicy.tierFlex") }
    ]), _i = W(() => [
      { value: "pass", label: t("admin.settings.openaiFastPolicy.actionPass") },
      { value: "filter", label: t("admin.settings.openaiFastPolicy.actionFilter") },
      {
        value: "force_priority",
        label: t("admin.settings.openaiFastPolicy.actionForcePriority")
      },
      { value: "block", label: t("admin.settings.openaiFastPolicy.actionBlock") }
    ]);
    function pi(l) {
      return t(`admin.settings.openaiFastPolicy.summaryAction.${l}`);
    }
    function _s(l) {
      var i;
      return !!((i = l.model_whitelist) != null && i.some((m) => m.trim() !== ""));
    }
    const xl = W(() => [
      { value: "all", label: t("admin.settings.openaiFastPolicy.scopeAll") },
      { value: "oauth", label: t("admin.settings.openaiFastPolicy.scopeOAuth") },
      { value: "apikey", label: t("admin.settings.openaiFastPolicy.scopeAPIKey") },
      {
        value: "bedrock",
        label: t("admin.settings.openaiFastPolicy.scopeBedrock")
      }
    ]);
    function fl() {
      Ce.rules.push({
        service_tier: "priority",
        action: "filter",
        scope: "all",
        user_ids: [],
        error_message: "",
        model_whitelist: [],
        fallback_action: "pass",
        fallback_error_message: ""
      });
    }
    function kl(l) {
      Ce.rules.splice(l, 1);
    }
    function vl(l) {
      l.model_whitelist || (l.model_whitelist = []), l.model_whitelist.push("");
    }
    function wl(l, i) {
      var m;
      (m = l.model_whitelist) == null || m.splice(i, 1);
    }
    async function Cl() {
      const l = dt.rules.map((m) => {
        var b;
        const o = (b = m.model_whitelist) == null ? void 0 : b.filter((I) => I.trim() !== ""), y = o && o.length > 0;
        return {
          beta_token: m.beta_token,
          action: m.action,
          scope: m.scope,
          error_message: m.error_message,
          model_whitelist: y ? o : void 0,
          fallback_action: y ? m.fallback_action || "pass" : void 0,
          fallback_error_message: y && m.fallback_action === "block" ? m.fallback_error_message : void 0
        };
      }), i = await ae.settings.updateBetaPolicySettings({ rules: l });
      dt.rules = i.rules, $("betaPolicy", dt);
    }
    async function Sl() {
      const l = [];
      Y("upstreamBillingProbe", ue) && l.push(Jo()), Y("ollamaCloudUsage", Se) && l.push(el()), Y("overloadCooldown", O) && l.push(al()), Y("rateLimit429Cooldown", _e) && l.push(ol()), Y("panelRateLimit", U) && l.push(sl()), Y("streamTimeout", p) && l.push(rl()), Y("rectifier", v) && l.push(cl()), Y("betaPolicy", dt) && l.push(Cl());
      const m = (await Promise.allSettled(l)).find(
        (o) => o.status === "rejected"
      );
      if (m)
        throw m.reason;
    }
    const ps = W(() => [
      { value: "easypay", label: t("payment.methods.easypay") },
      { value: "alipay", label: t("payment.methods.alipay") },
      { value: "wxpay", label: t("payment.methods.wxpay") },
      { value: "stripe", label: t("payment.methods.stripe") },
      { value: "airwallex", label: t("payment.methods.airwallex") }
    ]);
    function Al(l) {
      return s.payment_enabled_types.includes(l);
    }
    const Tl = W(
      () => s.payment_enabled_types.length > 0
    );
    function El(l) {
      s.payment_enabled_types.includes(l) ? (s.payment_enabled_types = s.payment_enabled_types.filter(
        (i) => i !== l
      ), Ul(l)) : s.payment_enabled_types = [...s.payment_enabled_types, l];
    }
    async function Ul(l) {
      const i = Fn.value.filter(
        (m) => m.provider_key === l && m.enabled
      );
      for (const m of i)
        try {
          await ae.payment.updateProvider(m.id, { enabled: !1 }), m.enabled = !1;
        } catch (o) {
          Vl("disable provider failed", m.id, o);
        }
    }
    function Vl(...l) {
      console.warn("[payment]", ...l);
    }
    const gs = D(!1), ys = D(!1), Fn = D([]), _n = D(!1), Hn = D(!1), Pt = D(null), bs = D(null), hs = D(null), gi = W(() => [
      { value: "easypay", label: t("admin.settings.payment.providerEasypay") },
      { value: "alipay", label: t("admin.settings.payment.providerAlipay") },
      { value: "wxpay", label: t("admin.settings.payment.providerWxpay") },
      { value: "stripe", label: t("admin.settings.payment.providerStripe") },
      { value: "airwallex", label: t("admin.settings.payment.providerAirwallex") }
    ]), yi = W(() => {
      const l = s.payment_enabled_types;
      return gi.value.filter((i) => l.includes(i.value));
    }), Pl = W(() => [
      {
        value: "round-robin",
        label: t("admin.settings.payment.strategyRoundRobin")
      },
      {
        value: "least-amount",
        label: t("admin.settings.payment.strategyLeastAmount")
      }
    ]), $l = W(() => [
      {
        value: "minute",
        label: t("admin.settings.payment.cancelRateLimitUnitMinute")
      },
      { value: "hour", label: t("admin.settings.payment.cancelRateLimitUnitHour") },
      { value: "day", label: t("admin.settings.payment.cancelRateLimitUnitDay") }
    ]), Rl = W(() => [
      {
        value: "rolling",
        label: t("admin.settings.payment.cancelRateLimitWindowModeRolling")
      },
      {
        value: "fixed",
        label: t("admin.settings.payment.cancelRateLimitWindowModeFixed")
      }
    ]);
    function bi(l) {
      if (!l.enabled)
        return [];
      const i = Array.isArray(l.supported_types) ? l.supported_types : [], m = /* @__PURE__ */ new Set(), o = (y) => {
        const b = Bs(y);
        (b === "alipay" || b === "wxpay") && m.add(b);
      };
      return l.provider_key === "alipay" ? i.length === 0 ? m.add("alipay") : i.forEach((y) => {
        Bs(y) === "alipay" && m.add("alipay");
      }) : l.provider_key === "wxpay" ? i.length === 0 ? m.add("wxpay") : i.forEach((y) => {
        Bs(y) === "wxpay" && m.add("wxpay");
      }) : l.provider_key === "easypay" && i.forEach(o), Array.from(m);
    }
    function xs(l) {
      const i = bi(l);
      if (i.length === 0)
        return null;
      for (const m of Fn.value) {
        if (m.id === l.id || !m.enabled)
          continue;
        const o = bi(m), y = i.find(
          (b) => o.includes(b)
        );
        if (y)
          return {
            method: y,
            conflicting: m
          };
      }
      return null;
    }
    function fs(l) {
      h.showError(
        t("admin.settings.payment.enableConflict", {
          method: t(`payment.methods.${l.method}`),
          provider: l.conflicting.name
        })
      );
    }
    async function Yt() {
      gs.value = !0;
      try {
        const l = await ae.payment.getProviders();
        Fn.value = (l.data || []).map((i) => ({
          ...i,
          supported_types: Array.isArray(i.supported_types) ? i.supported_types : []
        }));
      } catch (l) {
        h.showError($a(l, t, "payment.errors", t("common.error")));
      } finally {
        gs.value = !1;
      }
    }
    function Ll() {
      var l, i;
      Pt.value = null, (i = hs.value) == null || i.reset(
        ((l = yi.value[0]) == null ? void 0 : l.value) || "easypay"
      ), _n.value = !0;
    }
    function Ml(l) {
      var i;
      Pt.value = l, (i = hs.value) == null || i.loadProvider(l), _n.value = !0;
    }
    async function Dl(l) {
      var i, m, o, y, b;
      ys.value = !0;
      try {
        const I = {
          id: ((i = Pt.value) == null ? void 0 : i.id) ?? 0,
          provider_key: l.provider_key ?? ((m = Pt.value) == null ? void 0 : m.provider_key) ?? "",
          supported_types: l.supported_types ?? ((o = Pt.value) == null ? void 0 : o.supported_types) ?? [],
          enabled: l.enabled ?? ((y = Pt.value) == null ? void 0 : y.enabled) ?? !1,
          name: l.name ?? ((b = Pt.value) == null ? void 0 : b.name) ?? ""
        }, Re = xs(I);
        if (Re) {
          fs(Re);
          return;
        }
        Pt.value ? await ae.payment.updateProvider(Pt.value.id, l) : await ae.payment.createProvider(l), _n.value = !1, await Yt();
      } catch (I) {
        h.showError($a(I, t, "payment.errors", t("common.error")));
      } finally {
        ys.value = !1;
      }
    }
    async function Ol(l, i) {
      let m;
      if (i === "enabled" ? m = !l.enabled : i === "refund_enabled" ? m = !l.refund_enabled : m = !l.allow_user_refund, i === "enabled" && m) {
        const y = xs({
          id: l.id,
          provider_key: l.provider_key,
          supported_types: l.supported_types,
          enabled: !0,
          name: l.name
        });
        if (y) {
          fs(y);
          return;
        }
      }
      const o = { [i]: m };
      i === "refund_enabled" && !m && (o.allow_user_refund = !1);
      try {
        await ae.payment.updateProvider(l.id, o), await Yt();
      } catch (y) {
        h.showError($a(y, t, "payment.errors", t("common.error")));
      }
    }
    async function Il(l, i) {
      const m = Array.isArray(l.supported_types) ? l.supported_types : [], o = m.includes(i) ? m.filter((b) => b !== i) : [...m, i], y = xs({
        id: l.id,
        provider_key: l.provider_key,
        supported_types: o,
        enabled: l.enabled,
        name: l.name
      });
      if (y) {
        fs(y);
        return;
      }
      try {
        await ae.payment.updateProvider(l.id, {
          supported_types: o
        }), await Yt();
      } catch (b) {
        h.showError($a(b, t, "payment.errors", t("common.error")));
      }
    }
    function zl(l) {
      bs.value = l.id, Hn.value = !0;
    }
    async function Nl(l) {
      try {
        await Promise.all(
          l.map(
            (i) => ae.payment.updateProvider(i.id, {
              sort_order: i.sort_order
            })
          )
        ), await Yt();
      } catch (i) {
        h.showError($a(i, t, "payment.errors", t("common.error"))), Yt();
      }
    }
    async function Fl() {
      if (bs.value)
        try {
          await ae.payment.deleteProvider(bs.value), h.showSuccess(t("common.deleted")), Hn.value = !1, Yt();
        } catch (l) {
          h.showError($a(l, t, "payment.errors", t("common.error")));
        }
    }
    return wn(() => {
      Oo(), Io(), Ko(), Xo(), Zo(), tl(), il(), nl(), ll(), dl(), bl(), Yt();
    }), ss(
      () => s.dingtalk_connect_corp_restriction_policy,
      (l) => {
        l !== "internal_only" && (s.dingtalk_connect_bypass_registration && (s.dingtalk_connect_bypass_registration = !1), s.dingtalk_connect_sync_corp_email && (s.dingtalk_connect_sync_corp_email = !1), s.dingtalk_connect_sync_display_name && (s.dingtalk_connect_sync_display_name = !1), s.dingtalk_connect_sync_dept && (s.dingtalk_connect_sync_dept = !1));
      }
    ), (l, i) => {
      const m = ql("router-link");
      return d(), c("div", xy, [
        ge.value ? (d(), c("div", fy, [...i[238] || (i[238] = [
          e("div", { class: "h-8 w-8 animate-spin rounded-full border-b-2 border-primary-600" }, null, -1)
        ])])) : (d(), c("form", {
          key: 1,
          onSubmit: ma(Bo, ["prevent"]),
          class: "space-y-6",
          novalidate: ""
        }, [
          e("div", ky, [
            e("nav", {
              class: "settings-tabs-scroll",
              role: "tablist",
              "aria-label": a(t)("admin.settings.title")
            }, [
              e("div", wy, [
                (d(), c(K, null, ee(B, (o) => e("button", {
                  key: o.key,
                  id: `settings-tab-${o.key}`,
                  type: "button",
                  role: "tab",
                  "aria-selected": M.value === o.key,
                  tabindex: M.value === o.key ? 0 : -1,
                  class: me([
                    "settings-tab",
                    M.value === o.key && "settings-tab-active"
                  ]),
                  onClick: (y) => oe(o.key),
                  onKeydown: (y) => ce(y, o.key)
                }, [
                  e("span", Sy, [
                    w(ve, {
                      name: o.icon,
                      size: "sm"
                    }, null, 8, ["name"])
                  ]),
                  e("span", Ay, n(a(t)(`admin.settings.tabs.${o.key}`)), 1)
                ], 42, Cy)), 64))
              ])
            ], 8, vy)
          ]),
          g(w(Xi, null, {
            default: Me(() => [
              M.value === "security" ? (d(), rt(ry, { key: 0 })) : A("", !0),
              Oe.value ? (d(), c("details", Ty, [
                e("summary", Ey, n(a(t)("adminAccessKeys.legacy")), 1),
                e("div", Uy, [
                  e("h2", Vy, n(a(t)("admin.settings.adminApiKey.title")), 1),
                  e("p", Py, n(a(t)("admin.settings.adminApiKey.description")), 1)
                ]),
                e("div", $y, [
                  e("div", Ry, [
                    e("div", Ly, [
                      w(ve, {
                        name: "exclamationTriangle",
                        size: "md",
                        class: "mt-0.5 flex-shrink-0 text-zo-alert-500"
                      }),
                      e("p", My, n(a(t)("admin.settings.adminApiKey.securityWarning")), 1)
                    ])
                  ]),
                  De.value ? (d(), c("div", Dy, [
                    i[239] || (i[239] = e("div", { class: "h-4 w-4 animate-spin rounded-full border-b-2 border-primary-600" }, null, -1)),
                    q(" " + n(a(t)("common.loading")), 1)
                  ])) : (d(), c("div", Oy, [
                    e("div", Iy, [
                      e("div", null, [
                        e("label", zy, n(a(t)("admin.settings.adminApiKey.currentKey")), 1),
                        e("code", Ny, n(at.value), 1)
                      ]),
                      e("div", Fy, [
                        e("button", {
                          type: "button",
                          onClick: Go,
                          disabled: Ie.value,
                          class: "btn btn-secondary btn-sm"
                        }, n(Ie.value ? a(t)("admin.settings.adminApiKey.regenerating") : a(t)("admin.settings.adminApiKey.regenerate")), 9, Hy),
                        e("button", {
                          type: "button",
                          onClick: Yo,
                          disabled: Ie.value,
                          class: "btn btn-secondary btn-sm text-red-600 hover:text-red-700 dark:text-red-400"
                        }, n(a(t)("admin.settings.adminApiKey.delete")), 9, By)
                      ])
                    ]),
                    Qe.value ? (d(), c("div", jy, [
                      e("p", qy, n(a(t)("admin.settings.adminApiKey.keyWarning")), 1),
                      e("div", Ky, [
                        e("code", Wy, n(Qe.value), 1),
                        e("button", {
                          type: "button",
                          onClick: Qo,
                          class: "btn btn-primary btn-sm flex-shrink-0"
                        }, n(a(t)("admin.settings.adminApiKey.copyKey")), 1)
                      ]),
                      e("p", Gy, n(a(t)("admin.settings.adminApiKey.usage")), 1)
                    ])) : A("", !0)
                  ]))
                ])
              ])) : A("", !0)
            ]),
            _: 1
          }, 512), [
            [lt, M.value === "security"]
          ]),
          g(w(Ji, null, {
            default: Me(() => [
              e("div", Yy, [
                e("div", Qy, [
                  e("h2", Xy, n(a(t)("admin.settings.overloadCooldown.title")), 1),
                  e("p", Jy, n(a(t)("admin.settings.overloadCooldown.description")), 1)
                ]),
                e("div", Zy, [
                  it.value ? (d(), c("div", eb, [
                    i[240] || (i[240] = e("div", { class: "h-4 w-4 animate-spin rounded-full border-b-2 border-primary-600" }, null, -1)),
                    q(" " + n(a(t)("common.loading")), 1)
                  ])) : (d(), c(K, { key: 1 }, [
                    e("div", tb, [
                      e("div", null, [
                        e("label", ab, n(a(t)("admin.settings.overloadCooldown.enabled")), 1),
                        e("p", nb, n(a(t)("admin.settings.overloadCooldown.enabledHint")), 1)
                      ]),
                      w(j, {
                        modelValue: O.enabled,
                        "onUpdate:modelValue": i[0] || (i[0] = (o) => O.enabled = o),
                        "data-testid": "overload-cooldown-enabled"
                      }, null, 8, ["modelValue"])
                    ]),
                    O.enabled ? (d(), c("div", sb, [
                      e("div", null, [
                        e("label", ib, n(a(t)("admin.settings.overloadCooldown.cooldownMinutes")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[1] || (i[1] = (o) => O.cooldown_minutes = o),
                          "data-testid": "overload-cooldown-minutes",
                          type: "number",
                          min: "1",
                          max: "120",
                          class: "input w-32"
                        }, null, 512), [
                          [
                            k,
                            O.cooldown_minutes,
                            void 0,
                            { number: !0 }
                          ]
                        ]),
                        e("p", ob, n(a(t)("admin.settings.overloadCooldown.cooldownMinutesHint")), 1)
                      ])
                    ])) : A("", !0)
                  ], 64))
                ])
              ]),
              e("div", lb, [
                e("div", rb, [
                  e("h2", db, n(a(t)("admin.settings.rateLimit429Cooldown.title")), 1),
                  e("p", cb, n(a(t)("admin.settings.rateLimit429Cooldown.description")), 1)
                ]),
                e("div", ub, [
                  z.value ? (d(), c("div", mb, [
                    i[241] || (i[241] = e("div", { class: "h-4 w-4 animate-spin rounded-full border-b-2 border-primary-600" }, null, -1)),
                    q(" " + n(a(t)("common.loading")), 1)
                  ])) : (d(), c(K, { key: 1 }, [
                    e("div", _b, [
                      e("div", null, [
                        e("label", pb, n(a(t)("admin.settings.rateLimit429Cooldown.enabled")), 1),
                        e("p", gb, n(a(t)("admin.settings.rateLimit429Cooldown.enabledHint")), 1)
                      ]),
                      w(j, {
                        modelValue: _e.enabled,
                        "onUpdate:modelValue": i[2] || (i[2] = (o) => _e.enabled = o),
                        "data-testid": "rate-limit-429-cooldown-enabled"
                      }, null, 8, ["modelValue"])
                    ]),
                    _e.enabled ? (d(), c("div", yb, [
                      e("div", null, [
                        e("label", bb, n(a(t)(
                          "admin.settings.rateLimit429Cooldown.cooldownSeconds"
                        )), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[3] || (i[3] = (o) => _e.cooldown_seconds = o),
                          "data-testid": "rate-limit-429-cooldown-seconds",
                          type: "number",
                          min: "1",
                          max: "7200",
                          class: "input w-32"
                        }, null, 512), [
                          [
                            k,
                            _e.cooldown_seconds,
                            void 0,
                            { number: !0 }
                          ]
                        ]),
                        e("p", hb, n(a(t)(
                          "admin.settings.rateLimit429Cooldown.cooldownSecondsHint"
                        )), 1)
                      ])
                    ])) : A("", !0)
                  ], 64))
                ])
              ]),
              e("div", xb, [
                e("div", fb, [
                  e("h2", kb, n(a(t)("admin.settings.streamTimeout.title")), 1),
                  e("p", vb, n(a(t)("admin.settings.streamTimeout.description")), 1)
                ]),
                e("div", wb, [
                  V.value ? (d(), c("div", Cb, [
                    i[242] || (i[242] = e("div", { class: "h-4 w-4 animate-spin rounded-full border-b-2 border-primary-600" }, null, -1)),
                    q(" " + n(a(t)("common.loading")), 1)
                  ])) : (d(), c(K, { key: 1 }, [
                    e("div", Sb, [
                      e("div", null, [
                        e("label", Ab, n(a(t)("admin.settings.streamTimeout.enabled")), 1),
                        e("p", Tb, n(a(t)("admin.settings.streamTimeout.enabledHint")), 1)
                      ]),
                      w(j, {
                        modelValue: p.enabled,
                        "onUpdate:modelValue": i[4] || (i[4] = (o) => p.enabled = o)
                      }, null, 8, ["modelValue"])
                    ]),
                    p.enabled ? (d(), c("div", Eb, [
                      e("div", null, [
                        e("label", Ub, n(a(t)("admin.settings.streamTimeout.action")), 1),
                        g(e("select", {
                          "onUpdate:modelValue": i[5] || (i[5] = (o) => p.action = o),
                          class: "input w-64"
                        }, [
                          e("option", Vb, n(a(t)("admin.settings.streamTimeout.actionTempUnsched")), 1),
                          e("option", Pb, n(a(t)("admin.settings.streamTimeout.actionError")), 1),
                          e("option", $b, n(a(t)("admin.settings.streamTimeout.actionNone")), 1)
                        ], 512), [
                          [vt, p.action]
                        ]),
                        e("p", Rb, n(a(t)("admin.settings.streamTimeout.actionHint")), 1)
                      ]),
                      p.action === "temp_unsched" ? (d(), c("div", Lb, [
                        e("label", Mb, n(a(t)("admin.settings.streamTimeout.tempUnschedMinutes")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[6] || (i[6] = (o) => p.temp_unsched_minutes = o),
                          type: "number",
                          min: "1",
                          max: "60",
                          class: "input w-32"
                        }, null, 512), [
                          [
                            k,
                            p.temp_unsched_minutes,
                            void 0,
                            { number: !0 }
                          ]
                        ]),
                        e("p", Db, n(a(t)("admin.settings.streamTimeout.tempUnschedMinutesHint")), 1)
                      ])) : A("", !0),
                      e("div", null, [
                        e("label", Ob, n(a(t)("admin.settings.streamTimeout.thresholdCount")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[7] || (i[7] = (o) => p.threshold_count = o),
                          "data-testid": "stream-timeout-threshold-count",
                          type: "number",
                          min: "1",
                          max: "10",
                          class: "input w-32"
                        }, null, 512), [
                          [
                            k,
                            p.threshold_count,
                            void 0,
                            { number: !0 }
                          ]
                        ]),
                        e("p", Ib, n(a(t)("admin.settings.streamTimeout.thresholdCountHint")), 1)
                      ]),
                      e("div", null, [
                        e("label", zb, n(a(t)("admin.settings.streamTimeout.thresholdWindowMinutes")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[8] || (i[8] = (o) => p.threshold_window_minutes = o),
                          type: "number",
                          min: "1",
                          max: "60",
                          class: "input w-32"
                        }, null, 512), [
                          [
                            k,
                            p.threshold_window_minutes,
                            void 0,
                            { number: !0 }
                          ]
                        ]),
                        e("p", Nb, n(a(t)(
                          "admin.settings.streamTimeout.thresholdWindowMinutesHint"
                        )), 1)
                      ])
                    ])) : A("", !0)
                  ], 64))
                ])
              ]),
              e("div", Fb, [
                e("div", Hb, [
                  e("h2", Bb, n(a(t)("admin.settings.rectifier.title")), 1),
                  e("p", jb, n(a(t)("admin.settings.rectifier.description")), 1)
                ]),
                e("div", qb, [
                  x.value ? (d(), c("div", Kb, [
                    i[243] || (i[243] = e("div", { class: "h-4 w-4 animate-spin rounded-full border-b-2 border-primary-600" }, null, -1)),
                    q(" " + n(a(t)("common.loading")), 1)
                  ])) : (d(), c(K, { key: 1 }, [
                    e("div", Wb, [
                      e("div", null, [
                        e("label", Gb, n(a(t)("admin.settings.rectifier.enabled")), 1),
                        e("p", Yb, n(a(t)("admin.settings.rectifier.enabledHint")), 1)
                      ]),
                      w(j, {
                        modelValue: v.enabled,
                        "onUpdate:modelValue": i[9] || (i[9] = (o) => v.enabled = o),
                        "data-testid": "rectifier-enabled"
                      }, null, 8, ["modelValue"])
                    ]),
                    v.enabled ? (d(), c("div", Qb, [
                      e("div", Xb, [
                        e("div", null, [
                          e("label", Jb, n(a(t)("admin.settings.rectifier.thinkingSignature")), 1),
                          e("p", Zb, n(a(t)("admin.settings.rectifier.thinkingSignatureHint")), 1)
                        ]),
                        w(j, {
                          modelValue: v.thinking_signature_enabled,
                          "onUpdate:modelValue": i[10] || (i[10] = (o) => v.thinking_signature_enabled = o)
                        }, null, 8, ["modelValue"])
                      ]),
                      e("div", eh, [
                        e("div", null, [
                          e("label", th, n(a(t)("admin.settings.rectifier.thinkingBudget")), 1),
                          e("p", ah, n(a(t)("admin.settings.rectifier.thinkingBudgetHint")), 1)
                        ]),
                        w(j, {
                          modelValue: v.thinking_budget_enabled,
                          "onUpdate:modelValue": i[11] || (i[11] = (o) => v.thinking_budget_enabled = o)
                        }, null, 8, ["modelValue"])
                      ]),
                      e("div", nh, [
                        e("div", null, [
                          e("label", sh, n(a(t)("admin.settings.rectifier.apikeySignature")), 1),
                          e("p", ih, n(a(t)("admin.settings.rectifier.apikeySignatureHint")), 1)
                        ]),
                        w(j, {
                          modelValue: v.apikey_signature_enabled,
                          "onUpdate:modelValue": i[12] || (i[12] = (o) => v.apikey_signature_enabled = o)
                        }, null, 8, ["modelValue"])
                      ]),
                      v.apikey_signature_enabled ? (d(), c("div", oh, [
                        e("div", null, [
                          e("label", lh, n(a(t)("admin.settings.rectifier.apikeyPatterns")), 1),
                          e("p", rh, n(a(t)("admin.settings.rectifier.apikeyPatternsHint")), 1)
                        ]),
                        (d(!0), c(K, null, ee(v.apikey_signature_patterns, (o, y) => (d(), c("div", {
                          key: y,
                          class: "flex items-center gap-2"
                        }, [
                          g(e("input", {
                            "onUpdate:modelValue": (b) => v.apikey_signature_patterns[y] = b,
                            type: "text",
                            class: "input input-sm flex-1",
                            placeholder: a(t)("admin.settings.rectifier.apikeyPatternPlaceholder")
                          }, null, 8, dh), [
                            [k, v.apikey_signature_patterns[y]]
                          ]),
                          e("button", {
                            type: "button",
                            onClick: (b) => v.apikey_signature_patterns.splice(
                              y,
                              1
                            ),
                            class: "btn btn-ghost btn-xs text-red-500 hover:text-red-700"
                          }, [...i[244] || (i[244] = [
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
                          ])], 8, ch)
                        ]))), 128)),
                        e("button", {
                          type: "button",
                          onClick: i[13] || (i[13] = (o) => v.apikey_signature_patterns.push("")),
                          class: "btn btn-ghost btn-xs text-primary-600 dark:text-primary-400"
                        }, " + " + n(a(t)("admin.settings.rectifier.addPattern")), 1)
                      ])) : A("", !0)
                    ])) : A("", !0)
                  ], 64))
                ])
              ]),
              e("div", uh, [
                e("div", mh, [
                  e("h2", _h, n(a(t)("admin.settings.betaPolicy.title")), 1),
                  e("p", ph, n(a(t)("admin.settings.betaPolicy.description")), 1)
                ]),
                e("div", gh, [
                  Te.value ? (d(), c("div", yh, [
                    i[245] || (i[245] = e("div", { class: "h-4 w-4 animate-spin rounded-full border-b-2 border-primary-600" }, null, -1)),
                    q(" " + n(a(t)("common.loading")), 1)
                  ])) : (d(!0), c(K, { key: 1 }, ee(dt.rules, (o) => {
                    var y;
                    return d(), c("div", {
                      key: o.beta_token,
                      class: "rounded-lg border border-gray-200 p-4 dark:border-dark-600"
                    }, [
                      e("div", bh, [
                        e("span", hh, n(pl(o.beta_token)), 1),
                        e("span", xh, n(o.beta_token), 1)
                      ]),
                      e("div", fh, [
                        e("div", null, [
                          e("label", kh, n(a(t)("admin.settings.betaPolicy.action")), 1),
                          w(Ye, {
                            "data-testid": "beta-policy-action",
                            modelValue: o.action,
                            "onUpdate:modelValue": (b) => o.action = b,
                            options: ui.value
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                        ]),
                        e("div", null, [
                          e("label", vh, n(a(t)("admin.settings.betaPolicy.scope")), 1),
                          w(Ye, {
                            modelValue: o.scope,
                            "onUpdate:modelValue": (b) => o.scope = b,
                            options: ul.value
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                        ])
                      ]),
                      o.action === "block" ? (d(), c("div", wh, [
                        e("label", Ch, n(a(t)("admin.settings.betaPolicy.errorMessage")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": (b) => o.error_message = b,
                          type: "text",
                          class: "input",
                          placeholder: a(t)("admin.settings.betaPolicy.errorMessagePlaceholder")
                        }, null, 8, Sh), [
                          [k, o.error_message]
                        ]),
                        e("p", Ah, n(a(t)("admin.settings.betaPolicy.errorMessageHint")), 1)
                      ])) : A("", !0),
                      (y = mi[o.beta_token]) != null && y.length ? (d(), c("div", Th, [
                        e("label", Eh, n(a(t)("admin.settings.betaPolicy.quickPresets")), 1),
                        e("div", Uh, [
                          (d(!0), c(K, null, ee(mi[o.beta_token], (b) => (d(), c("button", {
                            key: b.label,
                            type: "button",
                            class: "inline-flex items-center gap-1 rounded-md border border-primary-200 bg-primary-50 px-2.5 py-1 text-xs font-medium text-primary-700 transition-colors hover:bg-primary-100 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-300 dark:hover:bg-primary-900/50",
                            onClick: (I) => gl(o, b),
                            title: b.description
                          }, n(b.label), 9, Vh))), 128))
                        ])
                      ])) : A("", !0),
                      e("div", Ph, [
                        e("label", $h, n(a(t)("admin.settings.betaPolicy.modelWhitelist")), 1),
                        e("p", Rh, n(a(t)("admin.settings.betaPolicy.modelWhitelistHint")), 1),
                        (d(!0), c(K, null, ee(o.model_whitelist || [], (b, I) => (d(), c("div", {
                          key: I,
                          class: "mb-1.5 flex items-center gap-2"
                        }, [
                          g(e("input", {
                            "onUpdate:modelValue": (Re) => o.model_whitelist[I] = Re,
                            type: "text",
                            class: "input input-sm flex-1",
                            placeholder: a(t)("admin.settings.betaPolicy.modelPatternPlaceholder")
                          }, null, 8, Lh), [
                            [k, o.model_whitelist[I]]
                          ]),
                          e("button", {
                            type: "button",
                            onClick: (Re) => o.model_whitelist.splice(I, 1),
                            class: "shrink-0 rounded p-1 text-red-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20"
                          }, [...i[246] || (i[246] = [
                            e("svg", {
                              class: "h-4 w-4",
                              fill: "none",
                              viewBox: "0 0 24 24",
                              stroke: "currentColor",
                              "stroke-width": "2"
                            }, [
                              e("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                d: "M6 18L18 6M6 6l12 12"
                              })
                            ], -1)
                          ])], 8, Mh)
                        ]))), 128)),
                        e("button", {
                          type: "button",
                          onClick: (b) => {
                            o.model_whitelist || (o.model_whitelist = []), o.model_whitelist.push("");
                          },
                          class: "mb-2 inline-flex items-center gap-1 text-xs text-primary-600 transition-colors hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                        }, [
                          i[247] || (i[247] = e("svg", {
                            class: "h-3.5 w-3.5",
                            fill: "none",
                            viewBox: "0 0 24 24",
                            stroke: "currentColor",
                            "stroke-width": "2"
                          }, [
                            e("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              d: "M12 4v16m8-8H4"
                            })
                          ], -1)),
                          q(" " + n(a(t)("admin.settings.betaPolicy.addModelPattern")), 1)
                        ], 8, Dh),
                        e("div", Oh, [
                          e("span", Ih, n(a(t)("admin.settings.betaPolicy.commonPatterns")) + ":", 1),
                          (d(), c(K, null, ee(_l, (b) => e("button", {
                            key: b,
                            type: "button",
                            class: "rounded border border-gray-200 px-2 py-0.5 text-xs text-gray-600 transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 dark:border-dark-600 dark:text-gray-400 dark:hover:border-primary-700 dark:hover:bg-primary-900/30 dark:hover:text-primary-300",
                            onClick: (I) => yl(o, b)
                          }, n(b), 9, zh)), 64))
                        ])
                      ]),
                      o.model_whitelist && o.model_whitelist.length > 0 ? (d(), c("div", Nh, [
                        e("label", Fh, n(a(t)("admin.settings.betaPolicy.fallbackAction")), 1),
                        w(Ye, {
                          modelValue: o.fallback_action || "pass",
                          "onUpdate:modelValue": (b) => o.fallback_action = b,
                          options: ui.value
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "options"]),
                        e("p", Hh, n(a(t)("admin.settings.betaPolicy.fallbackActionHint")), 1),
                        o.fallback_action === "block" ? (d(), c("div", Bh, [
                          g(e("input", {
                            "onUpdate:modelValue": (b) => o.fallback_error_message = b,
                            type: "text",
                            class: "input",
                            placeholder: a(t)(
                              "admin.settings.betaPolicy.fallbackErrorMessagePlaceholder"
                            )
                          }, null, 8, jh), [
                            [k, o.fallback_error_message]
                          ]),
                          e("p", qh, n(a(t)("admin.settings.betaPolicy.errorMessageHint")), 1)
                        ])) : A("", !0)
                      ])) : A("", !0)
                    ]);
                  }), 128))
                ])
              ]),
              e("div", Kh, [
                e("div", Wh, [
                  e("h2", Gh, n(a(t)("admin.settings.openaiFastPolicy.title")), 1),
                  e("p", Yh, n(a(t)("admin.settings.openaiFastPolicy.description")), 1)
                ]),
                e("div", Qh, [
                  Ce.rules.length === 0 ? (d(), c("div", Xh, n(a(t)("admin.settings.openaiFastPolicy.empty")), 1)) : A("", !0),
                  (d(!0), c(K, null, ee(Ce.rules, (o, y) => (d(), c("div", {
                    key: y,
                    class: "rounded-lg border border-gray-200 p-4 dark:border-dark-600"
                  }, [
                    e("div", Jh, [
                      e("span", Zh, n(a(t)("admin.settings.openaiFastPolicy.ruleHeader", {
                        index: y + 1
                      })), 1),
                      e("button", {
                        type: "button",
                        onClick: (b) => kl(y),
                        class: "rounded p-1 text-red-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20",
                        title: a(t)("admin.settings.openaiFastPolicy.removeRule")
                      }, [...i[248] || (i[248] = [
                        e("svg", {
                          class: "h-4 w-4",
                          fill: "none",
                          viewBox: "0 0 24 24",
                          stroke: "currentColor",
                          "stroke-width": "2"
                        }, [
                          e("path", {
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round",
                            d: "M6 18L18 6M6 6l12 12"
                          })
                        ], -1)
                      ])], 8, ex)
                    ]),
                    e("div", {
                      class: "mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500 dark:text-gray-400",
                      "data-testid": `openai-fast-policy-summary-${y}`
                    }, [
                      e("span", ax, n(a(t)(
                        _s(o) ? "admin.settings.openaiFastPolicy.summaryTargetModels" : "admin.settings.openaiFastPolicy.summaryAllModels"
                      )), 1),
                      i[251] || (i[251] = e("span", { "aria-hidden": "true" }, "→", -1)),
                      e("span", nx, n(pi(o.action)), 1),
                      _s(o) ? (d(), c(K, { key: 0 }, [
                        i[249] || (i[249] = e("span", { "aria-hidden": "true" }, "·", -1)),
                        e("span", sx, n(a(t)(
                          "admin.settings.openaiFastPolicy.summaryOtherModels"
                        )), 1),
                        i[250] || (i[250] = e("span", { "aria-hidden": "true" }, "→", -1)),
                        e("span", ix, n(pi(
                          o.fallback_action || "pass"
                        )), 1)
                      ], 64)) : A("", !0)
                    ], 8, tx),
                    e("div", ox, [
                      e("div", null, [
                        e("label", lx, n(a(t)("admin.settings.openaiFastPolicy.serviceTier")), 1),
                        w(Ye, {
                          modelValue: o.service_tier,
                          "onUpdate:modelValue": (b) => o.service_tier = b,
                          options: hl.value
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                      ]),
                      e("div", null, [
                        e("label", rx, n(a(t)("admin.settings.openaiFastPolicy.action")), 1),
                        w(Ye, {
                          modelValue: o.action,
                          "onUpdate:modelValue": (b) => o.action = b,
                          options: _i.value
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                      ]),
                      e("div", null, [
                        e("label", dx, n(a(t)("admin.settings.openaiFastPolicy.scope")), 1),
                        w(Ye, {
                          modelValue: o.scope,
                          "onUpdate:modelValue": (b) => o.scope = b,
                          options: xl.value
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                      ])
                    ]),
                    e("div", cx, [
                      e("label", ux, n(a(t)("admin.settings.openaiFastPolicy.userIds")), 1),
                      e("p", mx, n(a(t)("admin.settings.openaiFastPolicy.userIdsHint")), 1),
                      w(gg, {
                        "model-value": o.user_ids || [],
                        "onUpdate:modelValue": (b) => o.user_ids = b
                      }, null, 8, ["model-value", "onUpdate:modelValue"])
                    ]),
                    o.action === "block" ? (d(), c("div", _x, [
                      e("label", px, n(a(t)("admin.settings.openaiFastPolicy.errorMessage")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": (b) => o.error_message = b,
                        type: "text",
                        class: "input",
                        placeholder: a(t)(
                          "admin.settings.openaiFastPolicy.errorMessagePlaceholder"
                        )
                      }, null, 8, gx), [
                        [k, o.error_message]
                      ]),
                      e("p", yx, n(a(t)("admin.settings.openaiFastPolicy.errorMessageHint")), 1)
                    ])) : A("", !0),
                    e("div", {
                      class: "mt-3",
                      role: "group",
                      "aria-labelledby": `openai-fast-policy-models-label-${y}`,
                      "aria-describedby": `openai-fast-policy-models-hint-${y}`
                    }, [
                      e("label", {
                        id: `openai-fast-policy-models-label-${y}`,
                        class: "mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400"
                      }, n(a(t)("admin.settings.openaiFastPolicy.modelWhitelist")), 9, hx),
                      e("p", {
                        id: `openai-fast-policy-models-hint-${y}`,
                        class: "mb-2 text-xs text-gray-400 dark:text-gray-500"
                      }, n(a(t)("admin.settings.openaiFastPolicy.modelWhitelistHint")), 9, xx),
                      (d(!0), c(K, null, ee(o.model_whitelist || [], (b, I) => (d(), c("div", {
                        key: I,
                        class: "mb-1.5 flex items-center gap-2"
                      }, [
                        g(e("input", {
                          "onUpdate:modelValue": (Re) => o.model_whitelist[I] = Re,
                          type: "text",
                          class: "input input-sm flex-1",
                          placeholder: a(t)(
                            "admin.settings.openaiFastPolicy.modelPatternPlaceholder"
                          )
                        }, null, 8, fx), [
                          [k, o.model_whitelist[I]]
                        ]),
                        e("button", {
                          type: "button",
                          onClick: (Re) => wl(o, I),
                          class: "shrink-0 rounded p-1 text-red-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20"
                        }, [...i[252] || (i[252] = [
                          e("svg", {
                            class: "h-4 w-4",
                            fill: "none",
                            viewBox: "0 0 24 24",
                            stroke: "currentColor",
                            "stroke-width": "2"
                          }, [
                            e("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              d: "M6 18L18 6M6 6l12 12"
                            })
                          ], -1)
                        ])], 8, kx)
                      ]))), 128)),
                      e("button", {
                        type: "button",
                        onClick: (b) => vl(o),
                        class: "mb-2 inline-flex items-center gap-1 text-xs text-primary-600 transition-colors hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                      }, [
                        i[253] || (i[253] = e("svg", {
                          class: "h-3.5 w-3.5",
                          fill: "none",
                          viewBox: "0 0 24 24",
                          stroke: "currentColor",
                          "stroke-width": "2"
                        }, [
                          e("path", {
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round",
                            d: "M12 4v16m8-8H4"
                          })
                        ], -1)),
                        q(" " + n(a(t)("admin.settings.openaiFastPolicy.addModelPattern")), 1)
                      ], 8, vx)
                    ], 8, bx),
                    _s(o) ? (d(), c("div", wx, [
                      e("label", Cx, n(a(t)("admin.settings.openaiFastPolicy.fallbackAction")), 1),
                      w(Ye, {
                        modelValue: o.fallback_action || "pass",
                        "onUpdate:modelValue": (b) => o.fallback_action = b,
                        options: _i.value
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "options"]),
                      e("p", Sx, n(a(t)("admin.settings.openaiFastPolicy.fallbackActionHint")), 1),
                      o.fallback_action === "block" ? (d(), c("div", Ax, [
                        g(e("input", {
                          "onUpdate:modelValue": (b) => o.fallback_error_message = b,
                          type: "text",
                          class: "input",
                          placeholder: a(t)(
                            "admin.settings.openaiFastPolicy.fallbackErrorMessagePlaceholder"
                          )
                        }, null, 8, Tx), [
                          [k, o.fallback_error_message]
                        ])
                      ])) : A("", !0)
                    ])) : A("", !0)
                  ]))), 128)),
                  e("div", null, [
                    e("button", {
                      type: "button",
                      onClick: fl,
                      class: "btn btn-secondary btn-sm inline-flex items-center gap-1"
                    }, [
                      i[254] || (i[254] = e("svg", {
                        class: "h-4 w-4",
                        fill: "none",
                        viewBox: "0 0 24 24",
                        stroke: "currentColor",
                        "stroke-width": "2"
                      }, [
                        e("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          d: "M12 4v16m8-8H4"
                        })
                      ], -1)),
                      q(" " + n(a(t)("admin.settings.openaiFastPolicy.addRule")), 1)
                    ]),
                    e("p", Ex, n(a(t)("admin.settings.openaiFastPolicy.saveHint")), 1)
                  ])
                ])
              ])
            ]),
            _: 1
          }, 512), [
            [lt, M.value === "gateway"]
          ]),
          g(w(Xi, null, {
            default: Me(() => [
              e("div", Ux, [
                e("div", Vx, [
                  e("h2", Px, n(a(t)("admin.settings.registration.title")), 1),
                  e("p", $x, n(a(t)("admin.settings.registration.description")), 1)
                ]),
                e("div", Rx, [
                  e("div", Lx, [
                    e("div", null, [
                      e("label", Mx, n(a(t)("admin.settings.registration.enableRegistration")), 1),
                      e("p", Dx, n(a(t)("admin.settings.registration.enableRegistrationHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.registration_enabled,
                      "onUpdate:modelValue": i[14] || (i[14] = (o) => s.registration_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", Ox, [
                    e("div", null, [
                      e("label", Ix, n(a(t)("admin.settings.registration.emailVerification")), 1),
                      e("p", zx, n(a(t)("admin.settings.registration.emailVerificationHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.email_verify_enabled,
                      "onUpdate:modelValue": i[15] || (i[15] = (o) => s.email_verify_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", Nx, [
                    e("label", Fx, n(a(t)("admin.settings.registration.emailSuffixWhitelist")), 1),
                    e("p", Hx, n(a(t)("admin.settings.registration.emailSuffixWhitelistHint")), 1),
                    e("div", Bx, [
                      e("div", jx, [
                        (d(!0), c(K, null, ee(xe.value, (o) => (d(), c("span", {
                          key: o,
                          class: "inline-flex items-center gap-1 rounded bg-gray-100 px-2 py-1 text-xs font-mono text-gray-700 dark:bg-dark-600 dark:text-gray-200"
                        }, [
                          e("span", null, n(o), 1),
                          e("button", {
                            type: "button",
                            class: "rounded-full text-gray-500 hover:bg-gray-200 hover:text-gray-700 dark:text-gray-300 dark:hover:bg-dark-500 dark:hover:text-white",
                            onClick: (y) => Mn(o)
                          }, [
                            w(ve, {
                              name: "x",
                              size: "xs",
                              class: "h-3.5 w-3.5",
                              "stroke-width": 2
                            })
                          ], 8, qx)
                        ]))), 128)),
                        e("div", Kx, [
                          g(e("input", {
                            "onUpdate:modelValue": i[16] || (i[16] = (o) => ye.value = o),
                            type: "text",
                            class: "w-full bg-transparent text-sm font-mono text-gray-900 outline-none placeholder:text-gray-400 dark:text-white dark:placeholder:text-gray-500",
                            placeholder: a(t)(
                              "admin.settings.registration.emailSuffixWhitelistPlaceholder"
                            ),
                            onInput: i[17] || (i[17] = //@ts-ignore
                            (...o) => la && la(...o)),
                            onKeydown: i[18] || (i[18] = //@ts-ignore
                            (...o) => ra && ra(...o)),
                            onBlur: en,
                            onPaste: tn
                          }, null, 40, Wx), [
                            [k, ye.value]
                          ])
                        ])
                      ])
                    ]),
                    e("p", Gx, n(a(t)(
                      "admin.settings.registration.emailSuffixWhitelistInputHint"
                    )), 1)
                  ]),
                  e("div", Yx, [
                    e("div", null, [
                      e("label", Qx, n(a(t)("admin.settings.registration.emailDomainQuota")), 1),
                      e("p", Xx, n(a(t)("admin.settings.registration.emailDomainQuotaHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.registration_email_domain_quota_enabled,
                      "onUpdate:modelValue": i[19] || (i[19] = (o) => s.registration_email_domain_quota_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", Jx, [
                    e("div", null, [
                      e("label", Zx, n(a(t)("admin.settings.registration.promoCode")), 1),
                      e("p", ef, n(a(t)("admin.settings.registration.promoCodeHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.promo_code_enabled,
                      "onUpdate:modelValue": i[20] || (i[20] = (o) => s.promo_code_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", tf, [
                    e("div", null, [
                      e("label", af, n(a(t)("admin.settings.registration.invitationCode")), 1),
                      e("p", nf, n(a(t)("admin.settings.registration.invitationCodeHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.invitation_code_enabled,
                      "onUpdate:modelValue": i[21] || (i[21] = (o) => s.invitation_code_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  s.email_verify_enabled ? (d(), c("div", sf, [
                    e("div", null, [
                      e("label", of, n(a(t)("admin.settings.registration.passwordReset")), 1),
                      e("p", lf, n(a(t)("admin.settings.registration.passwordResetHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.password_reset_enabled,
                      "onUpdate:modelValue": i[22] || (i[22] = (o) => s.password_reset_enabled = o)
                    }, null, 8, ["modelValue"])
                  ])) : A("", !0),
                  s.email_verify_enabled && s.password_reset_enabled ? (d(), c("div", rf, [
                    e("label", df, n(a(t)("admin.settings.registration.frontendUrl")), 1),
                    g(e("input", {
                      "onUpdate:modelValue": i[23] || (i[23] = (o) => s.frontend_url = o),
                      type: "url",
                      class: "input",
                      placeholder: a(t)("admin.settings.registration.frontendUrlPlaceholder")
                    }, null, 8, cf), [
                      [k, s.frontend_url]
                    ]),
                    e("p", uf, n(a(t)("admin.settings.registration.frontendUrlHint")), 1),
                    e("div", mf, [
                      e("label", _f, n(a(t)("admin.settings.registration.frontendUrlAllowlist")), 1),
                      g(e("textarea", {
                        "onUpdate:modelValue": i[24] || (i[24] = (o) => fe.value = o),
                        rows: "3",
                        class: "input font-mono text-sm",
                        "data-testid": "frontend-url-allowlist-input",
                        placeholder: a(t)(
                          "admin.settings.registration.frontendUrlAllowlistPlaceholder"
                        )
                      }, null, 8, pf), [
                        [k, fe.value]
                      ]),
                      e("p", gf, n(a(t)("admin.settings.registration.frontendUrlAllowlistHint")), 1)
                    ])
                  ])) : A("", !0),
                  e("div", yf, [
                    e("div", null, [
                      e("label", bf, n(a(t)("admin.settings.registration.totp")), 1),
                      e("p", hf, n(a(t)("admin.settings.registration.totpHint")), 1),
                      s.totp_encryption_key_configured ? A("", !0) : (d(), c("p", xf, n(a(t)("admin.settings.registration.totpKeyNotConfigured")), 1))
                    ]),
                    w(j, {
                      modelValue: s.totp_enabled,
                      "onUpdate:modelValue": i[25] || (i[25] = (o) => s.totp_enabled = o),
                      "data-testid": "totp-toggle",
                      disabled: !s.totp_encryption_key_configured
                    }, null, 8, ["modelValue", "disabled"])
                  ]),
                  e("div", ff, [
                    e("div", kf, [
                      e("div", null, [
                        e("label", vf, n(a(t)("admin.settings.security.passkey")), 1),
                        e("p", wf, n(a(t)("admin.settings.security.passkeyHint")), 1)
                      ]),
                      w(j, {
                        modelValue: s.passkey_enabled,
                        "onUpdate:modelValue": i[26] || (i[26] = (o) => s.passkey_enabled = o),
                        "data-testid": "passkey-toggle",
                        disabled: !s.passkey_configured
                      }, null, 8, ["modelValue", "disabled"])
                    ]),
                    e("div", {
                      class: me([
                        "mt-3 rounded-lg border px-3 py-2 text-sm",
                        s.passkey_configured ? "border-zo-signal-200 bg-zo-signal-50 text-zo-signal-800 dark:border-zo-signal-900 dark:bg-zo-signal-950/40 dark:text-zo-signal-300" : "border-zo-alert-200 bg-zo-alert-50 text-zo-alert-800 dark:border-zo-alert-900 dark:bg-zo-alert-950/40 dark:text-zo-alert-300"
                      ]),
                      "data-testid": "passkey-config-status"
                    }, [
                      e("p", Cf, n(s.passkey_configured ? a(t)("admin.settings.security.passkeyConfigured") : a(t)("admin.settings.security.passkeyNotConfigured")), 1),
                      e("p", Sf, n(a(t)("admin.settings.security.passkeyRPID")) + ": " + n(s.passkey_rp_id || a(t)("admin.settings.security.passkeyValueNotConfigured")), 1),
                      e("p", Af, n(a(t)("admin.settings.security.passkeyOrigins")) + ": " + n(s.passkey_rp_origins.length > 0 ? s.passkey_rp_origins.join(", ") : a(t)(
                        "admin.settings.security.passkeyValueNotConfigured"
                      )), 1),
                      s.passkey_configured ? A("", !0) : (d(), c("p", Tf, n(a(t)("admin.settings.security.passkeyDeploymentHint")), 1))
                    ], 2)
                  ]),
                  e("div", Ef, [
                    e("div", null, [
                      e("label", Uf, n(a(t)("admin.settings.security.stepUp")), 1),
                      e("p", Vf, n(a(t)("admin.settings.security.stepUpHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.step_up_enabled,
                      "onUpdate:modelValue": i[27] || (i[27] = (o) => s.step_up_enabled = o),
                      "data-testid": "step-up-toggle"
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", Pf, [
                    e("div", null, [
                      e("label", $f, n(a(t)("admin.settings.security.sessionBinding")), 1),
                      e("p", Rf, n(a(t)("admin.settings.security.sessionBindingHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.session_binding_enabled,
                      "onUpdate:modelValue": i[28] || (i[28] = (o) => s.session_binding_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", Lf, [
                    e("div", null, [
                      e("label", Mf, n(a(t)("admin.settings.security.auditRetention")), 1),
                      e("p", Df, n(a(t)("admin.settings.security.auditRetentionHint")), 1)
                    ]),
                    g(e("input", {
                      "onUpdate:modelValue": i[29] || (i[29] = (o) => s.audit_log_retention_days = o),
                      type: "number",
                      min: "0",
                      class: "input w-28 text-right"
                    }, null, 512), [
                      [
                        k,
                        s.audit_log_retention_days,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])
                ])
              ]),
              e("div", Of, [
                e("div", If, [
                  e("h2", zf, n(a(t)("admin.settings.apiKeyAcl.title")), 1),
                  e("p", Nf, n(a(t)("admin.settings.apiKeyAcl.description")), 1)
                ]),
                e("div", Ff, [
                  e("div", Hf, [
                    e("div", null, [
                      e("label", Bf, n(a(t)("admin.settings.apiKeyAcl.trustForwardedIp")), 1),
                      e("p", jf, n(a(t)("admin.settings.apiKeyAcl.trustForwardedIpHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.api_key_acl_trust_forwarded_ip,
                      "onUpdate:modelValue": i[30] || (i[30] = (o) => s.api_key_acl_trust_forwarded_ip = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  s.api_key_acl_trust_forwarded_ip ? (d(), c("div", qf, [
                    e("label", Kf, n(a(t)("admin.settings.apiKeyAcl.forwardedClientIpHeaders")), 1),
                    e("p", Wf, n(a(t)("admin.settings.apiKeyAcl.forwardedClientIpHeadersHint")), 1),
                    e("div", Gf, [
                      e("div", Yf, [
                        (d(!0), c(K, null, ee(s.forwarded_client_ip_headers, (o) => (d(), c("span", {
                          key: o,
                          "data-testid": "forwarded-client-ip-header-tag",
                          class: "inline-flex items-center gap-1 rounded bg-gray-100 px-2 py-1 text-xs font-mono text-gray-700 dark:bg-dark-600 dark:text-gray-200"
                        }, [
                          e("span", null, n(o), 1),
                          e("button", {
                            type: "button",
                            class: "rounded-full text-gray-500 hover:bg-gray-200 hover:text-gray-700 dark:text-gray-300 dark:hover:bg-dark-500 dark:hover:text-white",
                            "aria-label": a(t)("admin.settings.apiKeyAcl.removeForwardedClientIpHeader", { header: o }),
                            onClick: (y) => Ca(o)
                          }, [
                            w(ve, {
                              name: "x",
                              size: "xs",
                              class: "h-3.5 w-3.5",
                              "stroke-width": 2
                            })
                          ], 8, Qf)
                        ]))), 128)),
                        e("div", Xf, [
                          g(e("input", {
                            id: "forwarded-client-ip-headers",
                            "onUpdate:modelValue": i[31] || (i[31] = (o) => we.value = o),
                            "data-testid": "forwarded-client-ip-headers-input",
                            type: "text",
                            class: "w-full bg-transparent text-sm font-mono text-gray-900 outline-none placeholder:text-gray-400 dark:text-white dark:placeholder:text-gray-500",
                            placeholder: a(t)("admin.settings.apiKeyAcl.forwardedClientIpHeadersPlaceholder"),
                            onKeydown: ht,
                            onBlur: Gt,
                            onPaste: cs
                          }, null, 40, Jf), [
                            [k, we.value]
                          ])
                        ])
                      ])
                    ]),
                    e("p", Zf, n(a(t)("admin.settings.apiKeyAcl.forwardedClientIpHeadersRiskHint")), 1)
                  ])) : A("", !0)
                ])
              ]),
              e("div", e1, [
                e("div", t1, [
                  e("div", a1, [
                    w(ve, {
                      name: "shield",
                      size: "md",
                      class: "text-primary-500"
                    }),
                    e("h2", n1, n(a(t)("admin.settings.panelRateLimit.title")), 1)
                  ]),
                  e("p", s1, n(a(t)("admin.settings.panelRateLimit.description")), 1)
                ]),
                e("div", i1, [
                  Be.value ? (d(), c("div", o1, [
                    i[255] || (i[255] = e("div", { class: "h-4 w-4 animate-spin rounded-full border-b-2 border-primary-600" }, null, -1)),
                    q(" " + n(a(t)("common.loading")), 1)
                  ])) : (d(), c(K, { key: 1 }, [
                    e("div", l1, [
                      e("div", r1, [
                        w(ve, {
                          name: "infoCircle",
                          size: "md",
                          class: "mt-0.5 flex-shrink-0 text-sky-500"
                        }),
                        e("p", d1, n(a(t)("admin.settings.panelRateLimit.proxySafeNote")), 1)
                      ])
                    ]),
                    e("div", c1, [
                      e("div", null, [
                        e("label", u1, n(a(t)("admin.settings.panelRateLimit.enabled")), 1),
                        e("p", m1, n(a(t)("admin.settings.panelRateLimit.enabledHint")), 1)
                      ]),
                      w(j, {
                        modelValue: U.enabled,
                        "onUpdate:modelValue": i[32] || (i[32] = (o) => U.enabled = o)
                      }, null, 8, ["modelValue"])
                    ]),
                    U.enabled ? (d(), c("div", _1, [
                      e("div", p1, [
                        e("div", null, [
                          e("label", g1, n(a(t)("admin.settings.panelRateLimit.userRpm")), 1),
                          e("div", y1, [
                            g(e("input", {
                              "onUpdate:modelValue": i[33] || (i[33] = (o) => U.user_rpm = o),
                              "data-testid": "panel-rate-limit-user-rpm",
                              type: "number",
                              min: "0",
                              max: "100000",
                              class: "input w-32"
                            }, null, 512), [
                              [
                                k,
                                U.user_rpm,
                                void 0,
                                { number: !0 }
                              ]
                            ]),
                            e("span", b1, n(a(t)("admin.settings.panelRateLimit.perMinute")), 1)
                          ]),
                          e("p", h1, n(a(t)("admin.settings.panelRateLimit.userRpmHint")), 1)
                        ]),
                        e("div", null, [
                          e("label", x1, n(a(t)("admin.settings.panelRateLimit.heavyRpm")), 1),
                          e("div", f1, [
                            g(e("input", {
                              "onUpdate:modelValue": i[34] || (i[34] = (o) => U.heavy_rpm = o),
                              type: "number",
                              min: "0",
                              max: "100000",
                              class: "input w-32"
                            }, null, 512), [
                              [
                                k,
                                U.heavy_rpm,
                                void 0,
                                { number: !0 }
                              ]
                            ]),
                            e("span", k1, n(a(t)("admin.settings.panelRateLimit.perMinute")), 1)
                          ]),
                          e("p", v1, n(a(t)("admin.settings.panelRateLimit.heavyRpmHint")), 1)
                        ]),
                        e("div", null, [
                          e("label", w1, n(a(t)("admin.settings.panelRateLimit.publicIpRpm")), 1),
                          e("div", C1, [
                            g(e("input", {
                              "onUpdate:modelValue": i[35] || (i[35] = (o) => U.public_ip_rpm = o),
                              type: "number",
                              min: "0",
                              max: "100000",
                              class: "input w-32"
                            }, null, 512), [
                              [
                                k,
                                U.public_ip_rpm,
                                void 0,
                                { number: !0 }
                              ]
                            ]),
                            e("span", S1, n(a(t)("admin.settings.panelRateLimit.perMinute")), 1)
                          ]),
                          e("p", A1, n(a(t)("admin.settings.panelRateLimit.publicIpRpmHint")), 1)
                        ])
                      ]),
                      e("div", T1, [
                        e("div", null, [
                          e("label", E1, n(a(t)("admin.settings.panelRateLimit.exemptAdmin")), 1),
                          e("p", U1, n(a(t)("admin.settings.panelRateLimit.exemptAdminHint")), 1)
                        ]),
                        w(j, {
                          modelValue: U.exempt_admin,
                          "onUpdate:modelValue": i[36] || (i[36] = (o) => U.exempt_admin = o)
                        }, null, 8, ["modelValue"])
                      ])
                    ])) : A("", !0)
                  ], 64))
                ])
              ]),
              e("div", V1, [
                e("div", P1, [
                  e("h2", $1, n(a(t)("admin.settings.captcha.title")), 1),
                  e("p", R1, n(a(t)("admin.settings.captcha.description")), 1)
                ]),
                e("div", L1, [
                  e("div", M1, [
                    e("div", null, [
                      e("label", D1, n(a(t)("admin.settings.captcha.enable")), 1),
                      e("p", O1, n(a(t)("admin.settings.captcha.enableHint")), 1)
                    ]),
                    w(j, {
                      modelValue: Ba.value,
                      "onUpdate:modelValue": i[37] || (i[37] = (o) => Ba.value = o),
                      "data-testid": "captcha-enabled-toggle"
                    }, null, 8, ["modelValue"])
                  ]),
                  Ba.value ? (d(), c("div", I1, [
                    e("div", z1, [
                      e("label", N1, n(a(t)("admin.settings.captcha.provider")), 1),
                      e("div", F1, [
                        e("button", {
                          type: "button",
                          "data-testid": "captcha-provider-turnstile",
                          class: me([
                            "inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition",
                            yt.value === "turnstile" ? "bg-white text-primary-700 shadow-sm dark:bg-dark-800 dark:text-primary-300" : "text-gray-600 hover:text-gray-900 dark:text-dark-300 dark:hover:text-white"
                          ]),
                          onClick: i[38] || (i[38] = (o) => ja("turnstile"))
                        }, n(a(t)("admin.settings.captcha.providerTurnstile")), 3),
                        e("button", {
                          type: "button",
                          "data-testid": "captcha-provider-tencent",
                          class: me([
                            "inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition",
                            yt.value === "tencent" ? "bg-white text-primary-700 shadow-sm dark:bg-dark-800 dark:text-primary-300" : "text-gray-600 hover:text-gray-900 dark:text-dark-300 dark:hover:text-white"
                          ]),
                          onClick: i[39] || (i[39] = (o) => ja("tencent"))
                        }, n(a(t)("admin.settings.captcha.providerTencent")), 3),
                        e("button", {
                          type: "button",
                          "data-testid": "captcha-provider-aliyun",
                          class: me([
                            "inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition",
                            yt.value === "aliyun" ? "bg-white text-primary-700 shadow-sm dark:bg-dark-800 dark:text-primary-300" : "text-gray-600 hover:text-gray-900 dark:text-dark-300 dark:hover:text-white"
                          ]),
                          onClick: i[40] || (i[40] = (o) => ja("aliyun"))
                        }, n(a(t)("admin.settings.captcha.providerAliyun")), 3)
                      ])
                    ]),
                    yt.value === "turnstile" ? (d(), c("div", H1, [
                      e("div", null, [
                        e("label", B1, n(a(t)("admin.settings.turnstile.siteKey")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[41] || (i[41] = (o) => s.turnstile_site_key = o),
                          type: "text",
                          class: "input font-mono text-sm",
                          placeholder: "0x4AAAAAAA..."
                        }, null, 512), [
                          [k, s.turnstile_site_key]
                        ]),
                        e("p", j1, [
                          q(n(a(t)("admin.settings.turnstile.siteKeyHint")) + " ", 1),
                          e("a", q1, n(a(t)("admin.settings.turnstile.cloudflareDashboard")), 1)
                        ])
                      ]),
                      e("div", null, [
                        e("label", K1, n(a(t)("admin.settings.turnstile.secretKey")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[42] || (i[42] = (o) => s.turnstile_secret_key = o),
                          type: "password",
                          class: "input font-mono text-sm",
                          placeholder: "0x4AAAAAAA..."
                        }, null, 512), [
                          [k, s.turnstile_secret_key]
                        ]),
                        e("p", W1, n(s.turnstile_secret_key_configured ? a(t)(
                          "admin.settings.turnstile.secretKeyConfiguredHint"
                        ) : a(t)("admin.settings.turnstile.secretKeyHint")), 1)
                      ])
                    ])) : yt.value === "tencent" ? (d(), c("div", G1, [
                      e("div", Y1, [
                        e("label", Q1, n(a(t)("admin.settings.tencentCaptcha.region")), 1),
                        e("div", X1, [
                          e("button", {
                            type: "button",
                            "data-testid": "tencent-captcha-region-cn",
                            class: me([
                              "inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium transition",
                              s.tencent_captcha_region !== "intl" ? "bg-white text-primary-700 shadow-sm dark:bg-dark-800 dark:text-primary-300" : "text-gray-600 hover:text-gray-900 dark:text-dark-300 dark:hover:text-white"
                            ]),
                            onClick: i[43] || (i[43] = (o) => s.tencent_captcha_region = "cn")
                          }, n(a(t)("admin.settings.tencentCaptcha.regionCn")), 3),
                          e("button", {
                            type: "button",
                            "data-testid": "tencent-captcha-region-intl",
                            class: me([
                              "inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium transition",
                              s.tencent_captcha_region === "intl" ? "bg-white text-primary-700 shadow-sm dark:bg-dark-800 dark:text-primary-300" : "text-gray-600 hover:text-gray-900 dark:text-dark-300 dark:hover:text-white"
                            ]),
                            onClick: i[44] || (i[44] = (o) => s.tencent_captcha_region = "intl")
                          }, n(a(t)("admin.settings.tencentCaptcha.regionIntl")), 3)
                        ]),
                        e("p", J1, n(a(t)("admin.settings.tencentCaptcha.regionHint")), 1)
                      ]),
                      e("div", Z1, [
                        e("div", ek, [
                          e("h3", tk, n(a(t)("admin.settings.tencentCaptcha.appCredentialsTitle")), 1),
                          e("p", ak, n(a(t)("admin.settings.tencentCaptcha.appCredentialsHint")), 1)
                        ]),
                        e("div", null, [
                          e("label", nk, n(a(t)("admin.settings.tencentCaptcha.appId")), 1),
                          g(e("input", {
                            "onUpdate:modelValue": i[45] || (i[45] = (o) => s.tencent_captcha_app_id = o),
                            type: "text",
                            inputmode: "numeric",
                            class: "input font-mono text-sm",
                            placeholder: "123456789"
                          }, null, 512), [
                            [k, s.tencent_captcha_app_id]
                          ])
                        ]),
                        e("div", null, [
                          e("label", sk, n(a(t)("admin.settings.tencentCaptcha.appSecretKey")), 1),
                          g(e("input", {
                            "onUpdate:modelValue": i[46] || (i[46] = (o) => s.tencent_captcha_app_secret_key = o),
                            type: "password",
                            autocomplete: "new-password",
                            class: "input font-mono text-sm",
                            placeholder: a(t)("admin.settings.tencentCaptcha.keepExisting")
                          }, null, 8, ik), [
                            [k, s.tencent_captcha_app_secret_key]
                          ]),
                          e("p", ok, n(s.tencent_captcha_app_secret_key_configured ? a(t)("admin.settings.tencentCaptcha.configured") : a(t)("admin.settings.tencentCaptcha.required")), 1)
                        ]),
                        e("div", lk, [
                          e("h3", rk, n(a(t)("admin.settings.tencentCaptcha.cloudCredentialsTitle")), 1),
                          e("p", dk, n(a(t)("admin.settings.tencentCaptcha.cloudCredentialsHint")), 1)
                        ]),
                        e("div", null, [
                          e("label", ck, n(a(t)("admin.settings.tencentCaptcha.cloudSecretId")), 1),
                          g(e("input", {
                            "onUpdate:modelValue": i[47] || (i[47] = (o) => s.tencent_captcha_cloud_secret_id = o),
                            type: "password",
                            autocomplete: "new-password",
                            class: "input font-mono text-sm",
                            placeholder: a(t)("admin.settings.tencentCaptcha.keepExisting")
                          }, null, 8, uk), [
                            [k, s.tencent_captcha_cloud_secret_id]
                          ]),
                          e("p", mk, n(s.tencent_captcha_cloud_secret_id_configured ? a(t)("admin.settings.tencentCaptcha.configured") : a(t)("admin.settings.tencentCaptcha.required")), 1)
                        ]),
                        e("div", null, [
                          e("label", _k, n(a(t)("admin.settings.tencentCaptcha.cloudSecretKey")), 1),
                          g(e("input", {
                            "onUpdate:modelValue": i[48] || (i[48] = (o) => s.tencent_captcha_cloud_secret_key = o),
                            type: "password",
                            autocomplete: "new-password",
                            class: "input font-mono text-sm",
                            placeholder: a(t)("admin.settings.tencentCaptcha.keepExisting")
                          }, null, 8, pk), [
                            [k, s.tencent_captcha_cloud_secret_key]
                          ]),
                          e("p", gk, n(s.tencent_captcha_cloud_secret_key_configured ? a(t)("admin.settings.tencentCaptcha.configured") : a(t)("admin.settings.tencentCaptcha.required")), 1)
                        ])
                      ]),
                      e("p", yk, n(a(t)("admin.settings.tencentCaptcha.camPermissionHint")), 1),
                      e("p", bk, n(a(t)("admin.settings.tencentCaptcha.aidEncryptedHint")), 1),
                      e("div", hk, [
                        e("a", {
                          href: $e.value.console,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          class: "text-primary-600 hover:text-primary-500"
                        }, n(a(t)("admin.settings.tencentCaptcha.openCaptchaConsole")), 9, xk),
                        e("a", {
                          href: $e.value.cloudKeys,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          class: "text-primary-600 hover:text-primary-500"
                        }, n(a(t)("admin.settings.tencentCaptcha.createCloudKeys")), 9, fk),
                        e("a", {
                          href: $e.value.webDocs,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          class: "text-primary-600 hover:text-primary-500"
                        }, n(a(t)("admin.settings.tencentCaptcha.openWebDocs")), 9, kk)
                      ])
                    ])) : (d(), c("div", vk, [
                      e("div", wk, [
                        e("div", null, [
                          e("label", Ck, n(a(t)("admin.settings.aliyunCaptcha.region")), 1),
                          e("div", Sk, [
                            e("button", {
                              type: "button",
                              class: me([
                                "inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium transition",
                                s.aliyun_captcha_region !== "sgp" ? "bg-white text-primary-700 shadow-sm dark:bg-dark-800 dark:text-primary-300" : "text-gray-600 hover:text-gray-900 dark:text-dark-300 dark:hover:text-white"
                              ]),
                              onClick: i[49] || (i[49] = (o) => s.aliyun_captcha_region = "cn")
                            }, n(a(t)("admin.settings.aliyunCaptcha.regionCn")), 3),
                            e("button", {
                              type: "button",
                              class: me([
                                "inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium transition",
                                s.aliyun_captcha_region === "sgp" ? "bg-white text-primary-700 shadow-sm dark:bg-dark-800 dark:text-primary-300" : "text-gray-600 hover:text-gray-900 dark:text-dark-300 dark:hover:text-white"
                              ]),
                              onClick: i[50] || (i[50] = (o) => s.aliyun_captcha_region = "sgp")
                            }, n(a(t)("admin.settings.aliyunCaptcha.regionSgp")), 3)
                          ]),
                          e("p", Ak, n(a(t)("admin.settings.aliyunCaptcha.regionHint")), 1)
                        ]),
                        e("div", null, [
                          e("label", Tk, n(a(t)("admin.settings.aliyunCaptcha.prefix")), 1),
                          g(e("input", {
                            "onUpdate:modelValue": i[51] || (i[51] = (o) => s.aliyun_captcha_prefix = o),
                            type: "text",
                            class: "input font-mono text-sm",
                            placeholder: "14xxxxx"
                          }, null, 512), [
                            [k, s.aliyun_captcha_prefix]
                          ]),
                          e("p", Ek, n(a(t)("admin.settings.aliyunCaptcha.prefixHint")), 1)
                        ])
                      ]),
                      e("div", null, [
                        e("label", Uk, n(a(t)("admin.settings.aliyunCaptcha.sceneId")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[52] || (i[52] = (o) => s.aliyun_captcha_scene_id = o),
                          type: "text",
                          class: "input font-mono text-sm",
                          placeholder: "1cxxxxxx"
                        }, null, 512), [
                          [k, s.aliyun_captcha_scene_id]
                        ]),
                        e("p", Vk, n(a(t)("admin.settings.aliyunCaptcha.sceneIdHint")), 1)
                      ]),
                      e("div", null, [
                        e("label", Pk, n(a(t)("admin.settings.aliyunCaptcha.accessKeyId")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[53] || (i[53] = (o) => s.aliyun_captcha_access_key_id = o),
                          type: "text",
                          class: "input font-mono text-sm",
                          placeholder: "LTAI..."
                        }, null, 512), [
                          [k, s.aliyun_captcha_access_key_id]
                        ]),
                        e("p", $k, n(a(t)("admin.settings.aliyunCaptcha.accessKeyIdHint")), 1)
                      ]),
                      e("div", null, [
                        e("label", Rk, n(a(t)("admin.settings.aliyunCaptcha.accessKeySecret")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[54] || (i[54] = (o) => s.aliyun_captcha_access_key_secret = o),
                          type: "password",
                          autocomplete: "new-password",
                          class: "input font-mono text-sm",
                          placeholder: "••••••••"
                        }, null, 512), [
                          [k, s.aliyun_captcha_access_key_secret]
                        ]),
                        e("p", Lk, n(s.aliyun_captcha_access_key_secret_configured ? a(t)(
                          "admin.settings.aliyunCaptcha.accessKeySecretConfiguredHint"
                        ) : a(t)("admin.settings.aliyunCaptcha.accessKeySecretHint")), 1)
                      ])
                    ]))
                  ])) : A("", !0)
                ])
              ]),
              e("div", Mk, [
                e("div", Dk, [
                  e("h2", Ok, n(a(t)("admin.settings.linuxdo.title")), 1),
                  e("p", Ik, n(a(t)("admin.settings.linuxdo.description")), 1)
                ]),
                e("div", zk, [
                  e("div", Nk, [
                    e("div", null, [
                      e("label", Fk, n(a(t)("admin.settings.linuxdo.enable")), 1),
                      e("p", Hk, n(a(t)("admin.settings.linuxdo.enableHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.linuxdo_connect_enabled,
                      "onUpdate:modelValue": i[55] || (i[55] = (o) => s.linuxdo_connect_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  s.linuxdo_connect_enabled ? (d(), c("div", Bk, [
                    e("div", jk, [
                      e("div", null, [
                        e("label", qk, n(a(t)("admin.settings.linuxdo.clientId")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[56] || (i[56] = (o) => s.linuxdo_connect_client_id = o),
                          type: "text",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.linuxdo.clientIdPlaceholder")
                        }, null, 8, Kk), [
                          [k, s.linuxdo_connect_client_id]
                        ]),
                        e("p", Wk, n(a(t)("admin.settings.linuxdo.clientIdHint")), 1)
                      ]),
                      e("div", null, [
                        e("label", Gk, n(a(t)("admin.settings.linuxdo.clientSecret")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[57] || (i[57] = (o) => s.linuxdo_connect_client_secret = o),
                          type: "password",
                          class: "input font-mono text-sm",
                          placeholder: s.linuxdo_connect_client_secret_configured ? a(t)(
                            "admin.settings.linuxdo.clientSecretConfiguredPlaceholder"
                          ) : a(t)("admin.settings.linuxdo.clientSecretPlaceholder")
                        }, null, 8, Yk), [
                          [k, s.linuxdo_connect_client_secret]
                        ]),
                        e("p", Qk, n(s.linuxdo_connect_client_secret_configured ? a(t)(
                          "admin.settings.linuxdo.clientSecretConfiguredHint"
                        ) : a(t)("admin.settings.linuxdo.clientSecretHint")), 1)
                      ]),
                      e("div", null, [
                        e("label", Xk, n(a(t)("admin.settings.linuxdo.redirectUrl")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[58] || (i[58] = (o) => s.linuxdo_connect_redirect_url = o),
                          type: "url",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.linuxdo.redirectUrlPlaceholder")
                        }, null, 8, Jk), [
                          [k, s.linuxdo_connect_redirect_url]
                        ]),
                        e("div", Zk, [
                          e("button", {
                            type: "button",
                            class: "btn btn-secondary btn-sm w-fit",
                            onClick: zn
                          }, n(a(t)("admin.settings.linuxdo.quickSetCopy")), 1),
                          nn.value ? (d(), c("code", ev, n(nn.value), 1)) : A("", !0)
                        ]),
                        e("p", tv, n(a(t)("admin.settings.linuxdo.redirectUrlHint")), 1)
                      ])
                    ])
                  ])) : A("", !0)
                ])
              ]),
              e("div", av, [
                e("div", nv, [
                  e("h2", sv, n(R("邮箱快捷登录", "Email OAuth Sign-in")), 1),
                  e("p", iv, n(R(
                    "开启 GitHub 或 Google 邮箱授权登录后，系统会读取已验证邮箱，存在则直接登录，不存在则自动注册。",
                    "After GitHub or Google email OAuth is enabled, the system reads a verified email, signs in matching users, and auto-registers missing users."
                  )), 1)
                ]),
                e("div", ov, [
                  e("div", lv, [
                    e("div", rv, [
                      e("div", dv, [
                        e("div", null, [
                          i[256] || (i[256] = e("h3", { class: "font-medium text-gray-900 dark:text-white" }, " GitHub ", -1)),
                          e("p", cv, n(R(
                            "GitHub OAuth App 需要 read:user user:email 权限，回调地址填写下方后端地址。",
                            "GitHub OAuth App needs read:user user:email scopes. Use the backend callback URL below."
                          )), 1)
                        ]),
                        w(j, {
                          modelValue: s.github_oauth_enabled,
                          "onUpdate:modelValue": i[59] || (i[59] = (o) => s.github_oauth_enabled = o)
                        }, null, 8, ["modelValue"])
                      ]),
                      s.github_oauth_enabled ? (d(), c("div", uv, [
                        e("div", mv, [
                          N.value ? (d(), c(K, { key: 0 }, [
                            i[257] || (i[257] = q(" 开通引导：GitHub Settings → Developer settings → ", -1)),
                            i[258] || (i[258] = e("a", {
                              "data-testid": "github-oauth-apps-guide-link",
                              href: "https://github.com/settings/developers",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              class: "font-medium text-primary-600 hover:underline dark:text-primary-400"
                            }, "OAuth Apps", -1)),
                            i[259] || (i[259] = q(" → New OAuth App；Homepage URL 填站点域名，Authorization callback URL 填下面的后端回调地址。 ", -1))
                          ], 64)) : (d(), c(K, { key: 1 }, [
                            i[260] || (i[260] = q(" Setup guide: GitHub Settings → Developer settings → ", -1)),
                            i[261] || (i[261] = e("a", {
                              "data-testid": "github-oauth-apps-guide-link",
                              href: "https://github.com/settings/developers",
                              target: "_blank",
                              rel: "noopener noreferrer",
                              class: "font-medium text-primary-600 hover:underline dark:text-primary-400"
                            }, "OAuth Apps", -1)),
                            i[262] || (i[262] = q(" → New OAuth App. Use your site origin as Homepage URL and the backend callback URL below as Authorization callback URL. ", -1))
                          ], 64))
                        ]),
                        e("div", _v, [
                          e("div", null, [
                            i[263] || (i[263] = e("label", { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, "Client ID", -1)),
                            g(e("input", {
                              "onUpdate:modelValue": i[60] || (i[60] = (o) => s.github_oauth_client_id = o),
                              type: "text",
                              class: "input font-mono text-sm",
                              placeholder: "GitHub OAuth Client ID"
                            }, null, 512), [
                              [k, s.github_oauth_client_id]
                            ])
                          ]),
                          e("div", null, [
                            i[264] || (i[264] = e("label", { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, "Client Secret", -1)),
                            g(e("input", {
                              "onUpdate:modelValue": i[61] || (i[61] = (o) => s.github_oauth_client_secret = o),
                              type: "password",
                              class: "input font-mono text-sm",
                              placeholder: s.github_oauth_client_secret_configured ? R("密钥已配置，留空以保留当前值。", "Secret configured. Leave empty to keep the current value.") : "GitHub OAuth Client Secret"
                            }, null, 8, pv), [
                              [k, s.github_oauth_client_secret]
                            ])
                          ])
                        ]),
                        e("div", null, [
                          e("label", gv, n(R("后端回调地址", "Backend Callback URL")), 1),
                          g(e("input", {
                            "onUpdate:modelValue": i[62] || (i[62] = (o) => s.github_oauth_redirect_url = o),
                            type: "url",
                            class: "input font-mono text-sm",
                            placeholder: "https://your-domain.com/api/v1/auth/oauth/github/callback"
                          }, null, 512), [
                            [k, s.github_oauth_redirect_url]
                          ]),
                          e("div", yv, [
                            e("button", {
                              type: "button",
                              class: "btn btn-secondary btn-sm w-fit",
                              onClick: i[63] || (i[63] = (o) => Nn("github"))
                            }, n(R("生成并复制", "Generate and copy")), 1),
                            sn.value ? (d(), c("code", bv, n(sn.value), 1)) : A("", !0)
                          ])
                        ]),
                        e("div", null, [
                          e("label", hv, n(R("前端回跳地址", "Frontend Callback URL")), 1),
                          g(e("input", {
                            "onUpdate:modelValue": i[64] || (i[64] = (o) => s.github_oauth_frontend_redirect_url = o),
                            type: "text",
                            class: "input font-mono text-sm",
                            placeholder: "/auth/oauth/callback"
                          }, null, 512), [
                            [k, s.github_oauth_frontend_redirect_url]
                          ])
                        ])
                      ])) : A("", !0)
                    ]),
                    e("div", xv, [
                      e("div", fv, [
                        e("div", null, [
                          i[265] || (i[265] = e("h3", { class: "font-medium text-gray-900 dark:text-white" }, " Google ", -1)),
                          e("p", kv, n(R(
                            "Google OAuth 客户端需要 openid email profile 范围，并在凭据里登记后端回调地址。",
                            "Google OAuth client needs openid email profile scopes and the backend callback URL registered in credentials."
                          )), 1)
                        ]),
                        w(j, {
                          modelValue: s.google_oauth_enabled,
                          "onUpdate:modelValue": i[65] || (i[65] = (o) => s.google_oauth_enabled = o)
                        }, null, 8, ["modelValue"])
                      ]),
                      s.google_oauth_enabled ? (d(), c("div", vv, [
                        e("div", wv, n(R(
                          "开通引导：Google Cloud Console → APIs & Services → OAuth consent screen 完成同意屏幕；Credentials → Create Credentials → OAuth client ID，类型选择 Web application，并把下面地址加入 Authorized redirect URIs。",
                          "Setup guide: Google Cloud Console → APIs & Services → OAuth consent screen, then Credentials → Create Credentials → OAuth client ID, choose Web application, and add the URL below to Authorized redirect URIs."
                        )), 1),
                        e("div", Cv, [
                          e("div", null, [
                            i[266] || (i[266] = e("label", { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, "Client ID", -1)),
                            g(e("input", {
                              "onUpdate:modelValue": i[66] || (i[66] = (o) => s.google_oauth_client_id = o),
                              type: "text",
                              class: "input font-mono text-sm",
                              placeholder: "Google OAuth Client ID"
                            }, null, 512), [
                              [k, s.google_oauth_client_id]
                            ])
                          ]),
                          e("div", null, [
                            i[267] || (i[267] = e("label", { class: "mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300" }, "Client Secret", -1)),
                            g(e("input", {
                              "onUpdate:modelValue": i[67] || (i[67] = (o) => s.google_oauth_client_secret = o),
                              type: "password",
                              class: "input font-mono text-sm",
                              placeholder: s.google_oauth_client_secret_configured ? R("密钥已配置，留空以保留当前值。", "Secret configured. Leave empty to keep the current value.") : "Google OAuth Client Secret"
                            }, null, 8, Sv), [
                              [k, s.google_oauth_client_secret]
                            ])
                          ])
                        ]),
                        e("div", null, [
                          e("label", Av, n(R("后端回调地址", "Backend Callback URL")), 1),
                          g(e("input", {
                            "onUpdate:modelValue": i[68] || (i[68] = (o) => s.google_oauth_redirect_url = o),
                            type: "url",
                            class: "input font-mono text-sm",
                            placeholder: "https://your-domain.com/api/v1/auth/oauth/google/callback"
                          }, null, 512), [
                            [k, s.google_oauth_redirect_url]
                          ]),
                          e("div", Tv, [
                            e("button", {
                              type: "button",
                              class: "btn btn-secondary btn-sm w-fit",
                              onClick: i[69] || (i[69] = (o) => Nn("google"))
                            }, n(R("生成并复制", "Generate and copy")), 1),
                            Ta.value ? (d(), c("code", Ev, n(Ta.value), 1)) : A("", !0)
                          ])
                        ]),
                        e("div", null, [
                          e("label", Uv, n(R("前端回跳地址", "Frontend Callback URL")), 1),
                          g(e("input", {
                            "onUpdate:modelValue": i[70] || (i[70] = (o) => s.google_oauth_frontend_redirect_url = o),
                            type: "text",
                            class: "input font-mono text-sm",
                            placeholder: "/auth/oauth/callback"
                          }, null, 512), [
                            [k, s.google_oauth_frontend_redirect_url]
                          ])
                        ])
                      ])) : A("", !0)
                    ])
                  ])
                ])
              ]),
              e("div", Vv, [
                e("div", Pv, [
                  e("h2", $v, n(a(t)("admin.settings.wechatConnect.title")), 1),
                  e("p", Rv, n(a(t)("admin.settings.wechatConnect.description")), 1)
                ]),
                e("div", Lv, [
                  e("div", Mv, [
                    e("div", null, [
                      e("label", Dv, n(a(t)("admin.settings.wechatConnect.enabledLabel")), 1),
                      e("p", Ov, n(a(t)("admin.settings.wechatConnect.enabledHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.wechat_connect_enabled,
                      "onUpdate:modelValue": i[71] || (i[71] = (o) => s.wechat_connect_enabled = o),
                      "data-testid": "wechat-connect-enabled"
                    }, null, 8, ["modelValue"])
                  ]),
                  s.wechat_connect_enabled ? (d(), c("div", Iv, [
                    e("div", zv, [
                      e("div", Nv, [
                        e("div", Fv, [
                          e("div", null, [
                            e("h3", Hv, n(R("PC 应用", "PC App")), 1),
                            e("p", Bv, n(R(
                              "桌面浏览器通过微信开放平台扫码登录。可与公众号或移动应用同时存在。",
                              "Desktop browsers sign in through WeChat Open Platform QR login. This can coexist with Official Account or Mobile App."
                            )), 1)
                          ]),
                          w(j, {
                            "model-value": s.wechat_connect_open_enabled,
                            "data-testid": "wechat-connect-open-enabled",
                            "onUpdate:modelValue": ms
                          }, null, 8, ["model-value"])
                        ]),
                        s.wechat_connect_open_enabled ? (d(), c("div", jv, [
                          e("div", null, [
                            e("label", qv, n(R("PC AppID", "PC App ID")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": i[72] || (i[72] = (o) => s.wechat_connect_open_app_id = o),
                              "data-testid": "wechat-connect-open-app-id",
                              type: "text",
                              class: "input font-mono text-sm",
                              placeholder: R(
                                "微信开放平台 PC 应用 AppID",
                                "WeChat Open Platform PC App ID"
                              )
                            }, null, 8, Kv), [
                              [k, s.wechat_connect_open_app_id]
                            ])
                          ]),
                          e("div", null, [
                            e("label", Wv, n(R("PC AppSecret", "PC App Secret")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": i[73] || (i[73] = (o) => s.wechat_connect_open_app_secret = o),
                              "data-testid": "wechat-connect-open-app-secret",
                              type: "password",
                              class: "input font-mono text-sm",
                              placeholder: s.wechat_connect_open_app_secret_configured ? R(
                                "密钥已配置，留空以保留当前值。",
                                "Secret configured. Leave empty to keep the current value."
                              ) : R(
                                "微信开放平台 PC 应用 AppSecret",
                                "WeChat Open Platform PC App Secret"
                              )
                            }, null, 8, Gv), [
                              [k, s.wechat_connect_open_app_secret]
                            ])
                          ])
                        ])) : A("", !0)
                      ]),
                      e("div", Yv, [
                        e("div", Qv, [
                          e("div", null, [
                            e("h3", Xv, n(R("公众号", "Official Account")), 1),
                            e("p", Jv, n(R(
                              "仅在微信内浏览器可用；非微信环境下会显示不可用。",
                              "Only available inside the WeChat browser. It is shown as unavailable outside WeChat."
                            )), 1)
                          ]),
                          w(j, {
                            "model-value": s.wechat_connect_mp_enabled,
                            "data-testid": "wechat-connect-mp-enabled",
                            "onUpdate:modelValue": ln
                          }, null, 8, ["model-value"])
                        ]),
                        s.wechat_connect_mp_enabled ? (d(), c("div", Zv, [
                          e("div", null, [
                            e("label", e2, n(R("公众号 AppID", "Official Account App ID")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": i[74] || (i[74] = (o) => s.wechat_connect_mp_app_id = o),
                              "data-testid": "wechat-connect-mp-app-id",
                              type: "text",
                              class: "input font-mono text-sm",
                              placeholder: R(
                                "公众号 AppID",
                                "Official Account App ID"
                              )
                            }, null, 8, t2), [
                              [k, s.wechat_connect_mp_app_id]
                            ])
                          ]),
                          e("div", null, [
                            e("label", a2, n(R(
                              "公众号 AppSecret",
                              "Official Account App Secret"
                            )), 1),
                            g(e("input", {
                              "onUpdate:modelValue": i[75] || (i[75] = (o) => s.wechat_connect_mp_app_secret = o),
                              "data-testid": "wechat-connect-mp-app-secret",
                              type: "password",
                              class: "input font-mono text-sm",
                              placeholder: s.wechat_connect_mp_app_secret_configured ? R(
                                "密钥已配置，留空以保留当前值。",
                                "Secret configured. Leave empty to keep the current value."
                              ) : R(
                                "公众号 AppSecret",
                                "Official Account App Secret"
                              )
                            }, null, 8, n2), [
                              [k, s.wechat_connect_mp_app_secret]
                            ])
                          ])
                        ])) : A("", !0)
                      ]),
                      e("div", s2, [
                        e("div", i2, [
                          e("div", null, [
                            e("h3", o2, n(R("移动应用", "Mobile App")), 1),
                            e("p", l2, n(R(
                              "原生移动端通过微信 SDK 唤起授权，网页端不会直接发起该流程。",
                              "Native mobile clients start authorization through the WeChat SDK. The web UI does not launch this flow directly."
                            )), 1)
                          ]),
                          w(j, {
                            "model-value": s.wechat_connect_mobile_enabled,
                            "data-testid": "wechat-connect-mobile-enabled",
                            "onUpdate:modelValue": rn
                          }, null, 8, ["model-value"])
                        ]),
                        s.wechat_connect_mobile_enabled ? (d(), c("div", r2, [
                          e("div", null, [
                            e("label", d2, n(R("移动应用 AppID", "Mobile App ID")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": i[76] || (i[76] = (o) => s.wechat_connect_mobile_app_id = o),
                              "data-testid": "wechat-connect-mobile-app-id",
                              type: "text",
                              class: "input font-mono text-sm",
                              placeholder: R(
                                "移动应用 AppID",
                                "Mobile App ID"
                              )
                            }, null, 8, c2), [
                              [k, s.wechat_connect_mobile_app_id]
                            ])
                          ]),
                          e("div", null, [
                            e("label", u2, n(R("移动应用 AppSecret", "Mobile App Secret")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": i[77] || (i[77] = (o) => s.wechat_connect_mobile_app_secret = o),
                              "data-testid": "wechat-connect-mobile-app-secret",
                              type: "password",
                              class: "input font-mono text-sm",
                              placeholder: s.wechat_connect_mobile_app_secret_configured ? R(
                                "密钥已配置，留空以保留当前值。",
                                "Secret configured. Leave empty to keep the current value."
                              ) : R(
                                "移动应用 AppSecret",
                                "Mobile App Secret"
                              )
                            }, null, 8, m2), [
                              [k, s.wechat_connect_mobile_app_secret]
                            ])
                          ])
                        ])) : A("", !0)
                      ])
                    ]),
                    s.wechat_connect_open_enabled && (s.wechat_connect_mp_enabled || s.wechat_connect_mobile_enabled) ? (d(), c("div", _2, n(R(
                      "如果同时启用 PC 应用和公众号/移动应用，这些应用需要挂在同一个微信开放平台主体下，否则 UnionID 无法稳定归并账号。",
                      "When PC App is enabled together with Official Account or Mobile App, they should belong to the same WeChat Open Platform account so UnionID can merge identities reliably."
                    )), 1)) : A("", !0),
                    e("div", p2, [
                      e("div", null, [
                        e("label", g2, n(R(
                          "浏览器回调地址",
                          "Browser Redirect URL"
                        )), 1),
                        g(e("input", {
                          "data-testid": "wechat-connect-redirect-url",
                          "onUpdate:modelValue": i[78] || (i[78] = (o) => s.wechat_connect_redirect_url = o),
                          type: "url",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.wechatConnect.redirectUrlPlaceholder")
                        }, null, 8, y2), [
                          [k, s.wechat_connect_redirect_url]
                        ]),
                        e("p", b2, n(R(
                          "用于 PC 应用和公众号的网页回调。移动应用走原生 SDK 时不直接使用这个浏览器回调。",
                          "Used by PC App and Official Account browser callbacks. Native mobile SDK flows do not start from this browser callback directly."
                        )), 1),
                        e("div", h2, [
                          e("button", {
                            type: "button",
                            class: "btn btn-secondary btn-sm w-fit",
                            onClick: dn
                          }, n(a(t)("admin.settings.wechatConnect.generateAndCopy")), 1),
                          on.value ? (d(), c("code", x2, n(on.value), 1)) : A("", !0)
                        ])
                      ])
                    ]),
                    e("div", null, [
                      e("label", f2, n(a(t)("admin.settings.wechatConnect.frontendRedirectUrlLabel")), 1),
                      g(e("input", {
                        "data-testid": "wechat-connect-frontend-redirect-url",
                        "onUpdate:modelValue": i[79] || (i[79] = (o) => s.wechat_connect_frontend_redirect_url = o),
                        type: "text",
                        class: "input font-mono text-sm",
                        placeholder: a(t)("admin.settings.wechatConnect.frontendRedirectUrlPlaceholder")
                      }, null, 8, k2), [
                        [k, s.wechat_connect_frontend_redirect_url]
                      ]),
                      e("p", v2, n(a(t)("admin.settings.wechatConnect.frontendRedirectUrlHint")), 1)
                    ])
                  ])) : A("", !0)
                ])
              ]),
              e("div", w2, [
                e("div", C2, [
                  e("h2", S2, n(a(t)("admin.settings.dingtalk.title")), 1),
                  e("p", A2, n(a(t)("admin.settings.dingtalk.description")), 1)
                ]),
                e("div", T2, [
                  e("div", E2, [
                    e("div", null, [
                      e("label", U2, n(a(t)("admin.settings.dingtalk.enable")), 1),
                      e("p", V2, n(a(t)("admin.settings.dingtalk.enableHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.dingtalk_connect_enabled,
                      "onUpdate:modelValue": i[80] || (i[80] = (o) => s.dingtalk_connect_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  s.dingtalk_connect_enabled ? (d(), c("div", P2, [
                    e("div", $2, [
                      e("div", null, [
                        e("label", R2, n(a(t)("admin.settings.dingtalk.clientId")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[81] || (i[81] = (o) => s.dingtalk_connect_client_id = o),
                          type: "text",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.dingtalk.clientIdPlaceholder")
                        }, null, 8, L2), [
                          [k, s.dingtalk_connect_client_id]
                        ]),
                        e("p", M2, n(a(t)("admin.settings.dingtalk.clientIdHint")), 1)
                      ]),
                      e("div", null, [
                        e("label", D2, n(a(t)("admin.settings.dingtalk.clientSecret")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[82] || (i[82] = (o) => s.dingtalk_connect_client_secret = o),
                          type: "password",
                          class: "input font-mono text-sm",
                          placeholder: s.dingtalk_connect_client_secret_configured ? a(t)(
                            "admin.settings.dingtalk.clientSecretConfiguredPlaceholder"
                          ) : a(t)("admin.settings.dingtalk.clientSecretPlaceholder")
                        }, null, 8, O2), [
                          [k, s.dingtalk_connect_client_secret]
                        ]),
                        e("p", I2, n(s.dingtalk_connect_client_secret_configured ? a(t)(
                          "admin.settings.dingtalk.clientSecretConfiguredHint"
                        ) : a(t)("admin.settings.dingtalk.clientSecretHint")), 1)
                      ]),
                      e("div", null, [
                        e("label", z2, n(a(t)("admin.settings.dingtalk.redirectUrl")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[83] || (i[83] = (o) => s.dingtalk_connect_redirect_url = o),
                          type: "url",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.dingtalk.redirectUrlPlaceholder")
                        }, null, 8, N2), [
                          [k, s.dingtalk_connect_redirect_url]
                        ]),
                        e("p", F2, n(a(t)("admin.settings.dingtalk.redirectUrlHint")), 1)
                      ]),
                      e("div", H2, [
                        e("label", B2, n(a(t)("admin.settings.dingtalk.corpPolicy.label")), 1),
                        e("p", j2, n(a(t)("admin.settings.dingtalk.corpPolicy.hint")), 1),
                        e("div", q2, [
                          e("label", K2, [
                            g(e("input", {
                              "onUpdate:modelValue": i[84] || (i[84] = (o) => s.dingtalk_connect_corp_restriction_policy = o),
                              type: "radio",
                              value: "none",
                              class: "h-4 w-4 text-primary-600"
                            }, null, 512), [
                              [Ci, s.dingtalk_connect_corp_restriction_policy]
                            ]),
                            e("span", W2, n(a(t)("admin.settings.dingtalk.corpPolicy.none")), 1)
                          ]),
                          e("label", G2, [
                            g(e("input", {
                              "onUpdate:modelValue": i[85] || (i[85] = (o) => s.dingtalk_connect_corp_restriction_policy = o),
                              type: "radio",
                              value: "internal_only",
                              class: "h-4 w-4 text-primary-600"
                            }, null, 512), [
                              [Ci, s.dingtalk_connect_corp_restriction_policy]
                            ]),
                            e("span", Y2, n(a(t)("admin.settings.dingtalk.corpPolicy.internalOnly")), 1)
                          ])
                        ])
                      ]),
                      s.dingtalk_connect_corp_restriction_policy === "internal_only" ? (d(), c("div", Q2, [
                        e("div", null, [
                          e("label", X2, n(a(t)("admin.settings.dingtalk.bypassRegistration")), 1),
                          e("p", J2, n(a(t)("admin.settings.dingtalk.bypassRegistrationHint")), 1)
                        ]),
                        w(j, {
                          modelValue: s.dingtalk_connect_bypass_registration,
                          "onUpdate:modelValue": i[86] || (i[86] = (o) => s.dingtalk_connect_bypass_registration = o)
                        }, null, 8, ["modelValue"])
                      ])) : A("", !0),
                      s.dingtalk_connect_corp_restriction_policy === "internal_only" ? (d(), c("div", Z2, [
                        e("div", ew, [
                          e("div", null, [
                            e("label", tw, n(a(t)("admin.settings.dingtalk.syncDisplayName")), 1),
                            e("p", aw, n(a(t)("admin.settings.dingtalk.syncDisplayNameHint")), 1)
                          ]),
                          w(j, {
                            modelValue: s.dingtalk_connect_sync_display_name,
                            "onUpdate:modelValue": i[87] || (i[87] = (o) => s.dingtalk_connect_sync_display_name = o)
                          }, null, 8, ["modelValue"])
                        ]),
                        s.dingtalk_connect_sync_display_name ? (d(), c("div", nw, [
                          e("div", sw, [
                            e("label", iw, n(a(t)("admin.settings.dingtalk.syncDisplayNameTarget")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": i[88] || (i[88] = (o) => s.dingtalk_connect_sync_display_name_attr_key = o),
                              type: "text",
                              placeholder: "dingtalk_name",
                              class: "input text-sm flex-1 max-w-xs"
                            }, null, 512), [
                              [k, s.dingtalk_connect_sync_display_name_attr_key]
                            ])
                          ]),
                          e("div", ow, [
                            e("label", lw, n(a(t)("admin.settings.dingtalk.syncAttrDisplayName")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": i[89] || (i[89] = (o) => s.dingtalk_connect_sync_display_name_attr_name = o),
                              type: "text",
                              placeholder: R("钉钉姓名", "DingTalk Name"),
                              class: "input text-sm flex-1 max-w-xs"
                            }, null, 8, rw), [
                              [k, s.dingtalk_connect_sync_display_name_attr_name]
                            ])
                          ])
                        ])) : A("", !0),
                        s.dingtalk_connect_sync_display_name ? (d(), c("p", dw, n(a(t)("admin.settings.dingtalk.syncDisplayNameTargetHint")), 1)) : A("", !0)
                      ])) : A("", !0),
                      s.dingtalk_connect_corp_restriction_policy === "internal_only" ? (d(), c("div", cw, [
                        e("div", uw, [
                          e("div", null, [
                            e("label", mw, n(a(t)("admin.settings.dingtalk.syncCorpEmail")), 1),
                            e("p", _w, n(a(t)("admin.settings.dingtalk.syncCorpEmailHint")), 1),
                            e("p", pw, n(a(t)("admin.settings.dingtalk.syncCorpEmailPermissionHint")), 1)
                          ]),
                          w(j, {
                            modelValue: s.dingtalk_connect_sync_corp_email,
                            "onUpdate:modelValue": i[90] || (i[90] = (o) => s.dingtalk_connect_sync_corp_email = o)
                          }, null, 8, ["modelValue"])
                        ]),
                        s.dingtalk_connect_sync_corp_email ? (d(), c("div", gw, [
                          e("div", yw, [
                            e("label", bw, n(a(t)("admin.settings.dingtalk.syncCorpEmailTarget")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": i[91] || (i[91] = (o) => s.dingtalk_connect_sync_corp_email_attr_key = o),
                              type: "text",
                              placeholder: "dingtalk_email",
                              class: "input text-sm flex-1 max-w-xs"
                            }, null, 512), [
                              [k, s.dingtalk_connect_sync_corp_email_attr_key]
                            ])
                          ]),
                          e("div", hw, [
                            e("label", xw, n(a(t)("admin.settings.dingtalk.syncAttrDisplayName")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": i[92] || (i[92] = (o) => s.dingtalk_connect_sync_corp_email_attr_name = o),
                              type: "text",
                              placeholder: R("钉钉企业邮箱", "DingTalk Corporate Email"),
                              class: "input text-sm flex-1 max-w-xs"
                            }, null, 8, fw), [
                              [k, s.dingtalk_connect_sync_corp_email_attr_name]
                            ])
                          ])
                        ])) : A("", !0),
                        s.dingtalk_connect_sync_corp_email ? (d(), c("p", kw, n(a(t)("admin.settings.dingtalk.syncCorpEmailTargetHint")), 1)) : A("", !0)
                      ])) : A("", !0),
                      s.dingtalk_connect_corp_restriction_policy === "internal_only" ? (d(), c("div", vw, [
                        e("div", ww, [
                          e("div", null, [
                            e("label", Cw, n(a(t)("admin.settings.dingtalk.syncDept")), 1),
                            e("p", Sw, n(a(t)("admin.settings.dingtalk.syncDeptHint")), 1),
                            e("p", Aw, n(a(t)("admin.settings.dingtalk.syncDeptPermissionHint")), 1)
                          ]),
                          w(j, {
                            modelValue: s.dingtalk_connect_sync_dept,
                            "onUpdate:modelValue": i[93] || (i[93] = (o) => s.dingtalk_connect_sync_dept = o)
                          }, null, 8, ["modelValue"])
                        ]),
                        s.dingtalk_connect_sync_dept ? (d(), c("div", Tw, [
                          e("div", Ew, [
                            e("label", Uw, n(a(t)("admin.settings.dingtalk.syncDeptTarget")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": i[94] || (i[94] = (o) => s.dingtalk_connect_sync_dept_attr_key = o),
                              type: "text",
                              placeholder: "dingtalk_department",
                              class: "input text-sm flex-1 max-w-xs"
                            }, null, 512), [
                              [k, s.dingtalk_connect_sync_dept_attr_key]
                            ])
                          ]),
                          e("div", Vw, [
                            e("label", Pw, n(a(t)("admin.settings.dingtalk.syncAttrDisplayName")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": i[95] || (i[95] = (o) => s.dingtalk_connect_sync_dept_attr_name = o),
                              type: "text",
                              placeholder: R("钉钉部门", "DingTalk Department"),
                              class: "input text-sm flex-1 max-w-xs"
                            }, null, 8, $w), [
                              [k, s.dingtalk_connect_sync_dept_attr_name]
                            ])
                          ])
                        ])) : A("", !0),
                        s.dingtalk_connect_sync_dept ? (d(), c("p", Rw, n(a(t)("admin.settings.dingtalk.syncDeptTargetHint")), 1)) : A("", !0)
                      ])) : A("", !0)
                    ])
                  ])) : A("", !0)
                ])
              ]),
              e("div", Lw, [
                e("div", Mw, [
                  e("h2", Dw, n(a(t)("admin.settings.oidc.title")), 1),
                  e("p", Ow, n(a(t)("admin.settings.oidc.description")), 1)
                ]),
                e("div", Iw, [
                  e("div", zw, [
                    e("div", null, [
                      e("label", Nw, n(a(t)("admin.settings.oidc.enable")), 1),
                      e("p", Fw, n(a(t)("admin.settings.oidc.enableHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.oidc_connect_enabled,
                      "onUpdate:modelValue": i[96] || (i[96] = (o) => s.oidc_connect_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  s.oidc_connect_enabled ? (d(), c("div", Hw, [
                    e("div", Bw, [
                      e("div", null, [
                        e("label", jw, n(a(t)("admin.settings.oidc.providerName")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[97] || (i[97] = (o) => s.oidc_connect_provider_name = o),
                          type: "text",
                          class: "input",
                          placeholder: a(t)("admin.settings.oidc.providerNamePlaceholder")
                        }, null, 8, qw), [
                          [k, s.oidc_connect_provider_name]
                        ])
                      ]),
                      e("div", null, [
                        e("label", Kw, n(a(t)("admin.settings.oidc.clientId")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[98] || (i[98] = (o) => s.oidc_connect_client_id = o),
                          type: "text",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.oidc.clientIdPlaceholder")
                        }, null, 8, Ww), [
                          [k, s.oidc_connect_client_id]
                        ])
                      ]),
                      e("div", null, [
                        e("label", Gw, n(a(t)("admin.settings.oidc.clientSecret")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[99] || (i[99] = (o) => s.oidc_connect_client_secret = o),
                          type: "password",
                          class: "input font-mono text-sm",
                          placeholder: s.oidc_connect_client_secret_configured ? a(t)(
                            "admin.settings.oidc.clientSecretConfiguredPlaceholder"
                          ) : a(t)("admin.settings.oidc.clientSecretPlaceholder")
                        }, null, 8, Yw), [
                          [k, s.oidc_connect_client_secret]
                        ]),
                        e("p", Qw, n(s.oidc_connect_client_secret_configured ? a(t)("admin.settings.oidc.clientSecretConfiguredHint") : a(t)("admin.settings.oidc.clientSecretHint")), 1)
                      ])
                    ]),
                    e("div", Xw, [
                      e("div", null, [
                        e("label", Jw, n(a(t)("admin.settings.oidc.issuerUrl")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[100] || (i[100] = (o) => s.oidc_connect_issuer_url = o),
                          type: "url",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.oidc.issuerUrlPlaceholder")
                        }, null, 8, Zw), [
                          [k, s.oidc_connect_issuer_url]
                        ])
                      ]),
                      e("div", null, [
                        e("label", e4, n(a(t)("admin.settings.oidc.discoveryUrl")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[101] || (i[101] = (o) => s.oidc_connect_discovery_url = o),
                          type: "url",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.oidc.discoveryUrlPlaceholder")
                        }, null, 8, t4), [
                          [k, s.oidc_connect_discovery_url]
                        ])
                      ]),
                      e("div", null, [
                        e("label", a4, n(a(t)("admin.settings.oidc.authorizeUrl")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[102] || (i[102] = (o) => s.oidc_connect_authorize_url = o),
                          type: "url",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.oidc.authorizeUrlPlaceholder")
                        }, null, 8, n4), [
                          [k, s.oidc_connect_authorize_url]
                        ])
                      ]),
                      e("div", null, [
                        e("label", s4, n(a(t)("admin.settings.oidc.tokenUrl")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[103] || (i[103] = (o) => s.oidc_connect_token_url = o),
                          type: "url",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.oidc.tokenUrlPlaceholder")
                        }, null, 8, i4), [
                          [k, s.oidc_connect_token_url]
                        ])
                      ]),
                      e("div", null, [
                        e("label", o4, n(a(t)("admin.settings.oidc.userinfoUrl")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[104] || (i[104] = (o) => s.oidc_connect_userinfo_url = o),
                          type: "url",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.oidc.userinfoUrlPlaceholder")
                        }, null, 8, l4), [
                          [k, s.oidc_connect_userinfo_url]
                        ])
                      ]),
                      e("div", null, [
                        e("label", r4, n(a(t)("admin.settings.oidc.jwksUrl")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[105] || (i[105] = (o) => s.oidc_connect_jwks_url = o),
                          type: "url",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.oidc.jwksUrlPlaceholder")
                        }, null, 8, d4), [
                          [k, s.oidc_connect_jwks_url]
                        ])
                      ])
                    ]),
                    e("div", c4, [
                      e("div", null, [
                        e("label", u4, n(a(t)("admin.settings.oidc.scopes")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[106] || (i[106] = (o) => s.oidc_connect_scopes = o),
                          type: "text",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.oidc.scopesPlaceholder")
                        }, null, 8, m4), [
                          [k, s.oidc_connect_scopes]
                        ]),
                        e("p", _4, n(a(t)("admin.settings.oidc.scopesHint")), 1)
                      ]),
                      e("div", null, [
                        e("label", p4, n(a(t)("admin.settings.oidc.redirectUrl")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[107] || (i[107] = (o) => s.oidc_connect_redirect_url = o),
                          type: "url",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.oidc.redirectUrlPlaceholder")
                        }, null, 8, g4), [
                          [k, s.oidc_connect_redirect_url]
                        ]),
                        e("div", y4, [
                          e("button", {
                            type: "button",
                            class: "btn btn-secondary btn-sm w-fit",
                            onClick: H
                          }, n(a(t)("admin.settings.oidc.quickSetCopy")), 1),
                          cn.value ? (d(), c("code", b4, n(cn.value), 1)) : A("", !0)
                        ]),
                        e("p", h4, n(a(t)("admin.settings.oidc.redirectUrlHint")), 1)
                      ]),
                      e("div", x4, [
                        e("label", f4, n(a(t)("admin.settings.oidc.frontendRedirectUrl")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[108] || (i[108] = (o) => s.oidc_connect_frontend_redirect_url = o),
                          type: "text",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.oidc.frontendRedirectUrlPlaceholder")
                        }, null, 8, k4), [
                          [k, s.oidc_connect_frontend_redirect_url]
                        ]),
                        e("p", v4, n(a(t)("admin.settings.oidc.frontendRedirectUrlHint")), 1)
                      ])
                    ]),
                    e("div", w4, [
                      e("div", null, [
                        e("label", C4, n(a(t)("admin.settings.oidc.tokenAuthMethod")), 1),
                        g(e("select", {
                          "onUpdate:modelValue": i[109] || (i[109] = (o) => s.oidc_connect_token_auth_method = o),
                          class: "input font-mono text-sm"
                        }, [...i[268] || (i[268] = [
                          e("option", { value: "client_secret_post" }, " client_secret_post ", -1),
                          e("option", { value: "client_secret_basic" }, " client_secret_basic ", -1),
                          e("option", { value: "none" }, "none", -1)
                        ])], 512), [
                          [vt, s.oidc_connect_token_auth_method]
                        ])
                      ]),
                      e("div", null, [
                        e("label", S4, n(a(t)("admin.settings.oidc.clockSkewSeconds")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[110] || (i[110] = (o) => s.oidc_connect_clock_skew_seconds = o),
                          type: "number",
                          min: "0",
                          max: "600",
                          class: "input"
                        }, null, 512), [
                          [
                            k,
                            s.oidc_connect_clock_skew_seconds,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      e("div", null, [
                        e("label", A4, n(a(t)("admin.settings.oidc.allowedSigningAlgs")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[111] || (i[111] = (o) => s.oidc_connect_allowed_signing_algs = o),
                          type: "text",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.oidc.allowedSigningAlgsPlaceholder")
                        }, null, 8, T4), [
                          [k, s.oidc_connect_allowed_signing_algs]
                        ])
                      ])
                    ]),
                    e("div", E4, [
                      e("div", U4, [
                        e("div", null, [
                          e("label", V4, n(a(t)("admin.settings.oidc.usePkce")), 1)
                        ]),
                        w(j, {
                          modelValue: s.oidc_connect_use_pkce,
                          "onUpdate:modelValue": i[112] || (i[112] = (o) => s.oidc_connect_use_pkce = o),
                          "data-testid": "oidc-connect-use-pkce"
                        }, null, 8, ["modelValue"])
                      ]),
                      e("div", P4, [
                        e("div", null, [
                          e("label", $4, n(a(t)("admin.settings.oidc.validateIdToken")), 1)
                        ]),
                        w(j, {
                          modelValue: s.oidc_connect_validate_id_token,
                          "onUpdate:modelValue": i[113] || (i[113] = (o) => s.oidc_connect_validate_id_token = o),
                          "data-testid": "oidc-connect-validate-id-token"
                        }, null, 8, ["modelValue"])
                      ]),
                      e("div", R4, [
                        e("div", null, [
                          e("label", L4, n(a(t)("admin.settings.oidc.requireEmailVerified")), 1)
                        ]),
                        w(j, {
                          modelValue: s.oidc_connect_require_email_verified,
                          "onUpdate:modelValue": i[114] || (i[114] = (o) => s.oidc_connect_require_email_verified = o)
                        }, null, 8, ["modelValue"])
                      ])
                    ]),
                    e("div", M4, [
                      e("div", null, [
                        e("label", D4, n(a(t)("admin.settings.oidc.userinfoEmailPath")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[115] || (i[115] = (o) => s.oidc_connect_userinfo_email_path = o),
                          type: "text",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.oidc.userinfoEmailPathPlaceholder")
                        }, null, 8, O4), [
                          [k, s.oidc_connect_userinfo_email_path]
                        ])
                      ]),
                      e("div", null, [
                        e("label", I4, n(a(t)("admin.settings.oidc.userinfoIdPath")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[116] || (i[116] = (o) => s.oidc_connect_userinfo_id_path = o),
                          type: "text",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.oidc.userinfoIdPathPlaceholder")
                        }, null, 8, z4), [
                          [k, s.oidc_connect_userinfo_id_path]
                        ])
                      ]),
                      e("div", null, [
                        e("label", N4, n(a(t)("admin.settings.oidc.userinfoUsernamePath")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[117] || (i[117] = (o) => s.oidc_connect_userinfo_username_path = o),
                          type: "text",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.oidc.userinfoUsernamePathPlaceholder")
                        }, null, 8, F4), [
                          [k, s.oidc_connect_userinfo_username_path]
                        ])
                      ])
                    ])
                  ])) : A("", !0)
                ])
              ])
            ]),
            _: 1
          }, 512), [
            [lt, M.value === "security"]
          ]),
          g(w(Sg, null, {
            default: Me(() => [
              e("div", H4, [
                e("div", B4, [
                  e("h2", j4, n(a(t)("admin.settings.defaults.title")), 1),
                  e("p", q4, n(a(t)("admin.settings.defaults.description")), 1)
                ]),
                e("div", K4, [
                  e("div", W4, [
                    e("div", null, [
                      e("label", G4, n(a(t)("admin.settings.defaults.defaultBalance")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[118] || (i[118] = (o) => s.default_balance = o),
                        type: "number",
                        step: "0.01",
                        min: "0",
                        class: "input",
                        placeholder: "0.00"
                      }, null, 512), [
                        [
                          k,
                          s.default_balance,
                          void 0,
                          { number: !0 }
                        ]
                      ]),
                      e("p", Y4, n(a(t)("admin.settings.defaults.defaultBalanceHint")), 1)
                    ]),
                    e("div", null, [
                      e("label", Q4, n(a(t)("admin.settings.defaults.defaultConcurrency")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[119] || (i[119] = (o) => s.default_concurrency = o),
                        type: "number",
                        min: "1",
                        class: "input",
                        placeholder: "1"
                      }, null, 512), [
                        [
                          k,
                          s.default_concurrency,
                          void 0,
                          { number: !0 }
                        ]
                      ]),
                      e("p", X4, n(a(t)("admin.settings.defaults.defaultConcurrencyHint")), 1)
                    ]),
                    e("div", null, [
                      e("label", J4, n(a(t)("admin.settings.defaults.defaultUserRpmLimit")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[120] || (i[120] = (o) => s.default_user_rpm_limit = o),
                        type: "number",
                        min: "0",
                        step: "1",
                        class: "input",
                        placeholder: "0"
                      }, null, 512), [
                        [
                          k,
                          s.default_user_rpm_limit,
                          void 0,
                          { number: !0 }
                        ]
                      ]),
                      e("p", Z4, n(a(t)("admin.settings.defaults.defaultUserRpmLimitHint")), 1)
                    ])
                  ]),
                  e("div", e5, [
                    e("div", t5, [
                      e("div", null, [
                        e("label", a5, n(a(t)("admin.settings.defaults.defaultSubscriptions")), 1),
                        e("p", n5, n(a(t)("admin.settings.defaults.defaultSubscriptionsHint")), 1)
                      ]),
                      e("button", {
                        type: "button",
                        class: "btn btn-secondary btn-sm",
                        onClick: zo,
                        disabled: Pe.value.length === 0
                      }, n(a(t)("admin.settings.defaults.addDefaultSubscription")), 9, s5)
                    ]),
                    s.default_subscriptions.length === 0 ? (d(), c("div", i5, n(a(t)("admin.settings.defaults.defaultSubscriptionsEmpty")), 1)) : (d(), c("div", o5, [
                      (d(!0), c(K, null, ee(s.default_subscriptions, (o, y) => (d(), c("div", {
                        key: `default-sub-${y}`,
                        class: "grid grid-cols-1 gap-3 rounded border border-gray-200 p-3 md:grid-cols-[1fr_160px_auto] dark:border-dark-600"
                      }, [
                        e("div", null, [
                          e("label", l5, n(a(t)("admin.settings.defaults.subscriptionGroup")), 1),
                          w(Ye, {
                            modelValue: o.group_id,
                            "onUpdate:modelValue": (b) => o.group_id = b,
                            class: "default-sub-group-select",
                            options: Rn.value,
                            placeholder: a(t)("admin.settings.defaults.subscriptionGroup")
                          }, {
                            selected: Me(({ option: b }) => [
                              b ? (d(), rt(Si, {
                                key: 0,
                                name: b.label,
                                platform: b.platform,
                                "subscription-type": b.subscriptionType,
                                "rate-multiplier": b.rate
                              }, null, 8, ["name", "platform", "subscription-type", "rate-multiplier"])) : (d(), c("span", r5, n(a(t)("admin.settings.defaults.subscriptionGroup")), 1))
                            ]),
                            option: Me(({ option: b, selected: I }) => [
                              w(Ai, {
                                name: b.label,
                                platform: b.platform,
                                "subscription-type": b.subscriptionType,
                                "rate-multiplier": b.rate,
                                description: b.description,
                                selected: I
                              }, null, 8, ["name", "platform", "subscription-type", "rate-multiplier", "description", "selected"])
                            ]),
                            _: 1
                          }, 8, ["modelValue", "onUpdate:modelValue", "options", "placeholder"])
                        ]),
                        e("div", null, [
                          e("label", d5, n(a(t)("admin.settings.defaults.subscriptionValidityDays")), 1),
                          g(e("input", {
                            "onUpdate:modelValue": (b) => o.validity_days = b,
                            type: "number",
                            min: "1",
                            max: "36500",
                            class: "input h-[42px]"
                          }, null, 8, c5), [
                            [
                              k,
                              o.validity_days,
                              void 0,
                              { number: !0 }
                            ]
                          ])
                        ]),
                        e("div", u5, [
                          e("button", {
                            type: "button",
                            class: "btn btn-secondary default-sub-delete-btn w-full text-red-600 hover:text-red-700 dark:text-red-400",
                            onClick: (b) => No(y)
                          }, n(a(t)("common.delete")), 9, m5)
                        ])
                      ]))), 128))
                    ]))
                  ]),
                  e("div", _5, [
                    e("div", p5, [
                      e("label", g5, n(a(t)("admin.settings.defaults.defaultPlatformQuotas")), 1),
                      e("p", y5, n(a(t)("admin.settings.defaults.defaultPlatformQuotasHint")), 1),
                      e("p", b5, n(a(t)("admin.settings.defaults.platformQuotaNotice")), 1)
                    ]),
                    e("div", h5, [
                      e("table", x5, [
                        e("thead", null, [
                          e("tr", f5, [
                            e("th", k5, n(a(t)("admin.settings.platformQuota.platform")), 1),
                            e("th", v5, n(a(t)("admin.settings.platformQuota.daily")), 1),
                            e("th", w5, n(a(t)("admin.settings.platformQuota.weekly")), 1),
                            e("th", C5, n(a(t)("admin.settings.platformQuota.monthly")), 1)
                          ])
                        ]),
                        e("tbody", S5, [
                          (d(!0), c(K, null, ee(Ha(s.default_platform_quotas), (o) => (d(), c("tr", {
                            key: o,
                            class: "align-top"
                          }, [
                            e("td", A5, [
                              e("span", T5, n(o), 1)
                            ]),
                            e("td", E5, [
                              g(e("input", {
                                "onUpdate:modelValue": (y) => s.default_platform_quotas[o].daily = y,
                                type: "number",
                                step: "0.01",
                                min: "0",
                                class: "input h-8 w-28 text-sm",
                                placeholder: a(t)("admin.settings.platformQuota.placeholder")
                              }, null, 8, U5), [
                                [
                                  k,
                                  s.default_platform_quotas[o].daily,
                                  void 0,
                                  { number: !0 }
                                ]
                              ])
                            ]),
                            e("td", V5, [
                              g(e("input", {
                                "onUpdate:modelValue": (y) => s.default_platform_quotas[o].weekly = y,
                                type: "number",
                                step: "0.01",
                                min: "0",
                                class: "input h-8 w-28 text-sm",
                                placeholder: a(t)("admin.settings.platformQuota.placeholder")
                              }, null, 8, P5), [
                                [
                                  k,
                                  s.default_platform_quotas[o].weekly,
                                  void 0,
                                  { number: !0 }
                                ]
                              ])
                            ]),
                            e("td", $5, [
                              g(e("input", {
                                "onUpdate:modelValue": (y) => s.default_platform_quotas[o].monthly = y,
                                type: "number",
                                step: "0.01",
                                min: "0",
                                class: "input h-8 w-28 text-sm",
                                placeholder: a(t)("admin.settings.platformQuota.placeholder")
                              }, null, 8, R5), [
                                [
                                  k,
                                  s.default_platform_quotas[o].monthly,
                                  void 0,
                                  { number: !0 }
                                ]
                              ])
                            ])
                          ]))), 128))
                        ])
                      ])
                    ])
                  ])
                ])
              ]),
              e("div", L5, [
                e("div", M5, [
                  e("h2", D5, n(a(t)("admin.settings.authSourceDefaults.title")), 1),
                  e("p", O5, n(a(t)("admin.settings.authSourceDefaults.description")), 1)
                ]),
                e("div", I5, [
                  e("div", z5, [
                    e("div", null, [
                      e("label", N5, n(a(t)("admin.settings.authSourceDefaults.requireEmailLabel")), 1),
                      e("p", F5, n(a(t)("admin.settings.authSourceDefaults.requireEmailHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.force_email_on_third_party_signup,
                      "onUpdate:modelValue": i[121] || (i[121] = (o) => s.force_email_on_third_party_signup = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", H5, [
                    (d(!0), c(K, null, ee(qa.value, (o) => (d(), c("div", {
                      key: o.source,
                      class: "rounded-xl border border-gray-200 p-4 dark:border-dark-700"
                    }, [
                      e("div", B5, [
                        e("div", null, [
                          e("div", j5, n(o.title), 1),
                          e("p", q5, n(o.description), 1)
                        ]),
                        w(j, {
                          modelValue: Ee[o.source].grant_on_signup,
                          "onUpdate:modelValue": (y) => Ee[o.source].grant_on_signup = y,
                          "data-testid": `auth-source-${o.source}-enabled`
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "data-testid"])
                      ]),
                      Ee[o.source].grant_on_signup ? (d(), c("div", {
                        key: 0,
                        "data-testid": `auth-source-${o.source}-panel`,
                        class: "mt-4 space-y-4 border-t border-gray-100 pt-4 dark:border-dark-700"
                      }, [
                        e("p", W5, n(a(t)("admin.settings.authSourceDefaults.enabledHint")), 1),
                        e("div", G5, [
                          e("div", null, [
                            e("label", Y5, n(a(t)("admin.settings.defaults.defaultBalance")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": (y) => Ee[o.source].balance = y,
                              type: "number",
                              step: "0.01",
                              min: "0",
                              class: "input",
                              placeholder: "0.00"
                            }, null, 8, Q5), [
                              [
                                k,
                                Ee[o.source].balance,
                                void 0,
                                { number: !0 }
                              ]
                            ])
                          ]),
                          e("div", null, [
                            e("label", X5, n(a(t)("admin.settings.defaults.defaultConcurrency")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": (y) => Ee[o.source].concurrency = y,
                              type: "number",
                              min: "1",
                              class: "input",
                              placeholder: "5"
                            }, null, 8, J5), [
                              [
                                k,
                                Ee[o.source].concurrency,
                                void 0,
                                { number: !0 }
                              ]
                            ])
                          ])
                        ]),
                        e("div", Z5, [
                          e("div", null, [
                            e("label", e3, n(a(t)("admin.settings.authSourceDefaults.grantOnFirstBindLabel")), 1),
                            e("p", t3, n(a(t)("admin.settings.authSourceDefaults.grantOnFirstBindHint")), 1)
                          ]),
                          w(j, {
                            modelValue: Ee[o.source].grant_on_first_bind,
                            "onUpdate:modelValue": (y) => Ee[o.source].grant_on_first_bind = y
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        e("div", a3, [
                          e("div", null, [
                            e("label", n3, n(a(t)("admin.settings.authSourceDefaults.defaultSubscriptionsLabel")), 1),
                            e("p", s3, n(a(t)("admin.settings.authSourceDefaults.defaultSubscriptionsHint")), 1)
                          ]),
                          e("button", {
                            type: "button",
                            class: "btn btn-secondary btn-sm",
                            onClick: (y) => Fo(o.source),
                            disabled: Pe.value.length === 0
                          }, n(a(t)("admin.settings.defaults.addDefaultSubscription")), 9, i3)
                        ]),
                        Ee[o.source].subscriptions.length === 0 ? (d(), c("div", o3, n(a(t)("admin.settings.authSourceDefaults.noSourceSubscriptions")), 1)) : (d(), c("div", l3, [
                          (d(!0), c(K, null, ee(Ee[o.source].subscriptions, (y, b) => (d(), c("div", {
                            key: `${o.source}-sub-${b}`,
                            class: "grid grid-cols-1 gap-3 rounded border border-gray-200 p-3 md:grid-cols-[1fr_160px_auto] dark:border-dark-600"
                          }, [
                            e("div", null, [
                              e("label", r3, n(a(t)("admin.settings.defaults.subscriptionGroup")), 1),
                              w(Ye, {
                                modelValue: y.group_id,
                                "onUpdate:modelValue": (I) => y.group_id = I,
                                class: "default-sub-group-select",
                                options: Rn.value,
                                placeholder: a(t)("admin.settings.defaults.subscriptionGroup")
                              }, {
                                selected: Me(({ option: I }) => [
                                  I ? (d(), rt(Si, {
                                    key: 0,
                                    name: I.label,
                                    platform: I.platform,
                                    "subscription-type": I.subscriptionType,
                                    "rate-multiplier": I.rate
                                  }, null, 8, ["name", "platform", "subscription-type", "rate-multiplier"])) : (d(), c("span", d3, n(a(t)("admin.settings.defaults.subscriptionGroup")), 1))
                                ]),
                                option: Me(({ option: I, selected: Re }) => [
                                  w(Ai, {
                                    name: I.label,
                                    platform: I.platform,
                                    "subscription-type": I.subscriptionType,
                                    "rate-multiplier": I.rate,
                                    description: I.description,
                                    selected: Re
                                  }, null, 8, ["name", "platform", "subscription-type", "rate-multiplier", "description", "selected"])
                                ]),
                                _: 1
                              }, 8, ["modelValue", "onUpdate:modelValue", "options", "placeholder"])
                            ]),
                            e("div", null, [
                              e("label", c3, n(a(t)(
                                "admin.settings.defaults.subscriptionValidityDays"
                              )), 1),
                              g(e("input", {
                                "onUpdate:modelValue": (I) => y.validity_days = I,
                                type: "number",
                                min: "1",
                                max: "36500",
                                class: "input h-[42px]"
                              }, null, 8, u3), [
                                [
                                  k,
                                  y.validity_days,
                                  void 0,
                                  { number: !0 }
                                ]
                              ])
                            ]),
                            e("div", m3, [
                              e("button", {
                                type: "button",
                                class: "btn btn-secondary w-full text-red-600 hover:text-red-700 dark:text-red-400",
                                onClick: (I) => Ho(
                                  o.source,
                                  b
                                )
                              }, n(a(t)("common.delete")), 9, _3)
                            ])
                          ]))), 128))
                        ])),
                        e("div", p3, [
                          e("div", g3, [
                            e("label", y3, n(a(t)("admin.settings.authSourceDefaults.platformQuotasOverride")), 1),
                            e("p", b3, n(a(t)("admin.settings.authSourceDefaults.platformQuotasOverrideHint")), 1)
                          ]),
                          e("div", h3, [
                            e("table", x3, [
                              e("thead", null, [
                                e("tr", f3, [
                                  e("th", k3, n(a(t)("admin.settings.platformQuota.platform")), 1),
                                  e("th", v3, n(a(t)("admin.settings.platformQuota.daily")), 1),
                                  e("th", w3, n(a(t)("admin.settings.platformQuota.weekly")), 1),
                                  e("th", C3, n(a(t)("admin.settings.platformQuota.monthly")), 1)
                                ])
                              ]),
                              e("tbody", null, [
                                (d(!0), c(K, null, ee(Ha(Ee[o.source].platform_quotas), (y) => (d(), c("tr", {
                                  key: `${o.source}-pq-${y}`,
                                  class: "align-top"
                                }, [
                                  e("td", S3, [
                                    e("span", A3, n(y), 1)
                                  ]),
                                  e("td", T3, [
                                    g(e("input", {
                                      "onUpdate:modelValue": (b) => Ee[o.source].platform_quotas[y].daily = b,
                                      type: "number",
                                      step: "0.01",
                                      min: "0",
                                      class: "input h-8 w-28 text-sm",
                                      placeholder: a(t)("admin.settings.platformQuota.placeholder")
                                    }, null, 8, E3), [
                                      [
                                        k,
                                        Ee[o.source].platform_quotas[y].daily,
                                        void 0,
                                        { number: !0 }
                                      ]
                                    ])
                                  ]),
                                  e("td", U3, [
                                    g(e("input", {
                                      "onUpdate:modelValue": (b) => Ee[o.source].platform_quotas[y].weekly = b,
                                      type: "number",
                                      step: "0.01",
                                      min: "0",
                                      class: "input h-8 w-28 text-sm",
                                      placeholder: a(t)("admin.settings.platformQuota.placeholder")
                                    }, null, 8, V3), [
                                      [
                                        k,
                                        Ee[o.source].platform_quotas[y].weekly,
                                        void 0,
                                        { number: !0 }
                                      ]
                                    ])
                                  ]),
                                  e("td", P3, [
                                    g(e("input", {
                                      "onUpdate:modelValue": (b) => Ee[o.source].platform_quotas[y].monthly = b,
                                      type: "number",
                                      step: "0.01",
                                      min: "0",
                                      class: "input h-8 w-28 text-sm",
                                      placeholder: a(t)("admin.settings.platformQuota.placeholder")
                                    }, null, 8, $3), [
                                      [
                                        k,
                                        Ee[o.source].platform_quotas[y].monthly,
                                        void 0,
                                        { number: !0 }
                                      ]
                                    ])
                                  ])
                                ]))), 128))
                              ])
                            ])
                          ])
                        ])
                      ], 8, K5)) : A("", !0)
                    ]))), 128))
                  ])
                ])
              ])
            ]),
            _: 1
          }, 512), [
            [lt, M.value === "users"]
          ]),
          g(w(Ji, null, {
            default: Me(() => [
              e("div", R3, [
                e("div", L3, [
                  e("h2", M3, n(a(t)("admin.settings.claudeCode.title")), 1),
                  e("p", D3, n(a(t)("admin.settings.claudeCode.description")), 1)
                ]),
                e("div", O3, [
                  e("div", null, [
                    e("label", I3, n(a(t)("admin.settings.claudeCode.minVersion")), 1),
                    g(e("input", {
                      "onUpdate:modelValue": i[122] || (i[122] = (o) => s.min_claude_code_version = o),
                      type: "text",
                      class: "input max-w-xs font-mono text-sm",
                      placeholder: a(t)("admin.settings.claudeCode.minVersionPlaceholder")
                    }, null, 8, z3), [
                      [k, s.min_claude_code_version]
                    ]),
                    e("p", N3, n(a(t)("admin.settings.claudeCode.minVersionHint")), 1)
                  ]),
                  e("div", F3, [
                    e("label", H3, n(a(t)("admin.settings.claudeCode.maxVersion")), 1),
                    g(e("input", {
                      "onUpdate:modelValue": i[123] || (i[123] = (o) => s.max_claude_code_version = o),
                      type: "text",
                      class: "input max-w-xs font-mono text-sm",
                      placeholder: a(t)("admin.settings.claudeCode.maxVersionPlaceholder")
                    }, null, 8, B3), [
                      [k, s.max_claude_code_version]
                    ]),
                    e("p", j3, n(a(t)("admin.settings.claudeCode.maxVersionHint")), 1)
                  ])
                ])
              ]),
              e("div", q3, [
                e("div", K3, [
                  e("h2", W3, n(a(t)("admin.settings.gatewayForwarding.codexHardeningTitle")), 1)
                ]),
                e("div", G3, [
                  e("div", null, [
                    e("h3", Y3, n(a(t)("admin.settings.gatewayForwarding.codexClientRestrictionTitle")), 1),
                    e("p", Q3, n(a(t)("admin.settings.gatewayForwarding.codexHardeningDesc")), 1)
                  ]),
                  e("div", X3, [
                    e("div", null, [
                      e("label", J3, n(a(t)("admin.settings.gatewayForwarding.minCodexVersion")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[124] || (i[124] = (o) => s.min_codex_version = o),
                        type: "text",
                        class: "input w-full font-mono text-sm",
                        placeholder: a(t)(
                          "admin.settings.gatewayForwarding.minCodexVersionPlaceholder"
                        )
                      }, null, 8, Z3), [
                        [k, s.min_codex_version]
                      ])
                    ]),
                    e("div", null, [
                      e("label", e8, n(a(t)("admin.settings.gatewayForwarding.maxCodexVersion")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[125] || (i[125] = (o) => s.max_codex_version = o),
                        type: "text",
                        class: "input w-full font-mono text-sm",
                        placeholder: a(t)(
                          "admin.settings.gatewayForwarding.maxCodexVersionPlaceholder"
                        )
                      }, null, 8, t8), [
                        [k, s.max_codex_version]
                      ])
                    ])
                  ]),
                  e("p", a8, n(a(t)("admin.settings.gatewayForwarding.codexVersionHint")), 1),
                  e("div", null, [
                    e("label", n8, n(a(t)("admin.settings.gatewayForwarding.codexFingerprintSignals")), 1),
                    e("p", s8, n(a(t)("admin.settings.gatewayForwarding.codexFingerprintSignalsDesc")), 1),
                    (d(!0), c(K, null, ee(Ea.value, (o, y) => (d(), c("div", {
                      key: `codex-fp-${y}`,
                      class: "mb-2 flex items-center gap-2"
                    }, [
                      g(e("select", {
                        "onUpdate:modelValue": (b) => o.type = b,
                        class: "input w-32 text-sm"
                      }, [
                        e("option", o8, n(a(t)("admin.settings.gatewayForwarding.codexFpTypeHeaderExact")), 1),
                        e("option", l8, n(a(t)("admin.settings.gatewayForwarding.codexFpTypeHeaderPrefix")), 1),
                        e("option", r8, n(a(t)("admin.settings.gatewayForwarding.codexFpTypeBodyPath")), 1)
                      ], 8, i8), [
                        [vt, o.type]
                      ]),
                      g(e("input", {
                        "onUpdate:modelValue": (b) => o.match = b,
                        type: "text",
                        class: "input flex-1 font-mono text-sm",
                        placeholder: a(t)("admin.settings.gatewayForwarding.codexFpMatchPlaceholder")
                      }, null, 8, d8), [
                        [k, o.match]
                      ]),
                      e("label", c8, [
                        g(e("input", {
                          "onUpdate:modelValue": (b) => o.required = b,
                          type: "checkbox"
                        }, null, 8, u8), [
                          [tt, o.required]
                        ]),
                        q(" " + n(a(t)("admin.settings.gatewayForwarding.codexFpRequired")), 1)
                      ]),
                      e("button", {
                        type: "button",
                        class: "btn btn-secondary btn-sm shrink-0 text-red-600 hover:text-red-700 dark:text-red-400",
                        onClick: (b) => Po(y)
                      }, n(a(t)("admin.settings.gatewayForwarding.codexRemoveRow")), 9, m8)
                    ]))), 128)),
                    e("button", {
                      type: "button",
                      class: "btn btn-secondary btn-sm",
                      onClick: Vo
                    }, n(a(t)("admin.settings.gatewayForwarding.codexAddRow")), 1),
                    Uo.value ? (d(), c("p", _8, n(a(t)("admin.settings.gatewayForwarding.codexFingerprintNoRequiredWarn")), 1)) : A("", !0)
                  ]),
                  e("div", p8, [
                    e("div", g8, [
                      e("label", y8, n(a(t)("admin.settings.gatewayForwarding.codexAllowAppServer")), 1),
                      e("p", b8, n(a(t)(
                        "admin.settings.gatewayForwarding.codexAllowAppServerDesc"
                      )), 1)
                    ]),
                    w(j, {
                      modelValue: s.codex_cli_only_allow_app_server_clients,
                      "onUpdate:modelValue": i[126] || (i[126] = (o) => s.codex_cli_only_allow_app_server_clients = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", null, [
                    e("label", h8, n(a(t)("admin.settings.gatewayForwarding.codexBlacklist")), 1),
                    e("p", x8, n(a(t)("admin.settings.gatewayForwarding.codexBlacklistDesc")), 1),
                    (d(!0), c(K, null, ee(un.value, (o, y) => (d(), c("div", {
                      key: `codex-bl-${y}`,
                      class: "mb-2 flex gap-2"
                    }, [
                      g(e("input", {
                        "onUpdate:modelValue": (b) => o.originator = b,
                        type: "text",
                        class: "input w-1/3 font-mono text-sm",
                        placeholder: a(t)(
                          "admin.settings.gatewayForwarding.codexOriginatorPlaceholder"
                        )
                      }, null, 8, f8), [
                        [k, o.originator]
                      ]),
                      g(e("input", {
                        "onUpdate:modelValue": (b) => o.uaContains = b,
                        type: "text",
                        class: "input flex-1 font-mono text-sm",
                        placeholder: a(t)(
                          "admin.settings.gatewayForwarding.codexUaContainsPlaceholder"
                        )
                      }, null, 8, k8), [
                        [k, o.uaContains]
                      ]),
                      e("button", {
                        type: "button",
                        class: "btn btn-secondary btn-sm shrink-0 text-red-600 hover:text-red-700 dark:text-red-400",
                        onClick: (b) => Ro(y)
                      }, n(a(t)("admin.settings.gatewayForwarding.codexRemoveRow")), 9, v8)
                    ]))), 128)),
                    e("button", {
                      type: "button",
                      class: "btn btn-secondary btn-sm",
                      onClick: $o
                    }, n(a(t)("admin.settings.gatewayForwarding.codexAddRow")), 1)
                  ]),
                  e("div", null, [
                    e("label", w8, n(a(t)("admin.settings.gatewayForwarding.codexWhitelist")), 1),
                    e("p", C8, n(a(t)("admin.settings.gatewayForwarding.codexWhitelistDesc")), 1),
                    (d(!0), c(K, null, ee(mn.value, (o, y) => (d(), c("div", {
                      key: `codex-wl-${y}`,
                      class: "mb-2 flex gap-2"
                    }, [
                      g(e("input", {
                        "onUpdate:modelValue": (b) => o.originator = b,
                        type: "text",
                        class: "input w-1/3 font-mono text-sm",
                        placeholder: a(t)(
                          "admin.settings.gatewayForwarding.codexOriginatorPlaceholder"
                        )
                      }, null, 8, S8), [
                        [k, o.originator]
                      ]),
                      g(e("input", {
                        "onUpdate:modelValue": (b) => o.uaContains = b,
                        type: "text",
                        class: "input flex-1 font-mono text-sm",
                        placeholder: a(t)(
                          "admin.settings.gatewayForwarding.codexUaContainsPlaceholder"
                        )
                      }, null, 8, A8), [
                        [k, o.uaContains]
                      ]),
                      e("label", {
                        class: "flex shrink-0 items-center gap-1 text-xs text-gray-600 dark:text-gray-400",
                        title: a(t)(
                          "admin.settings.gatewayForwarding.codexWhitelistSkipFingerprintTooltip"
                        )
                      }, [
                        g(e("input", {
                          "onUpdate:modelValue": (b) => o.skipEngineFingerprint = b,
                          type: "checkbox"
                        }, null, 8, E8), [
                          [tt, o.skipEngineFingerprint]
                        ]),
                        q(" " + n(a(t)(
                          "admin.settings.gatewayForwarding.codexWhitelistSkipFingerprint"
                        )), 1)
                      ], 8, T8),
                      e("button", {
                        type: "button",
                        class: "btn btn-secondary btn-sm shrink-0 text-red-600 hover:text-red-700 dark:text-red-400",
                        onClick: (b) => Mo(y)
                      }, n(a(t)("admin.settings.gatewayForwarding.codexRemoveRow")), 9, U8)
                    ]))), 128)),
                    e("button", {
                      type: "button",
                      class: "btn btn-secondary btn-sm",
                      onClick: Lo
                    }, n(a(t)("admin.settings.gatewayForwarding.codexAddRow")), 1)
                  ])
                ])
              ]),
              e("div", V8, [
                e("div", P8, [
                  e("h2", $8, n(a(t)("admin.settings.upstreamBillingProbe.title")), 1),
                  e("p", R8, n(a(t)("admin.settings.upstreamBillingProbe.description")), 1)
                ]),
                e("div", L8, [
                  F.value ? (d(), c("div", M8, [
                    i[269] || (i[269] = e("div", { class: "h-4 w-4 animate-spin rounded-full border-b-2 border-primary-600" }, null, -1)),
                    q(" " + n(a(t)("common.loading")), 1)
                  ])) : (d(), c(K, { key: 1 }, [
                    e("div", D8, [
                      e("div", null, [
                        e("label", O8, n(a(t)("admin.settings.upstreamBillingProbe.enabled")), 1),
                        e("p", I8, n(a(t)("admin.settings.upstreamBillingProbe.enabledHint")), 1)
                      ]),
                      w(j, {
                        modelValue: ue.enabled,
                        "onUpdate:modelValue": i[127] || (i[127] = (o) => ue.enabled = o),
                        "aria-label": a(t)("admin.settings.upstreamBillingProbe.enabled"),
                        "data-testid": "upstream-billing-probe-enabled"
                      }, null, 8, ["modelValue", "aria-label"])
                    ]),
                    ue.enabled ? (d(), c("div", z8, [
                      e("label", N8, n(a(t)("admin.settings.upstreamBillingProbe.intervalMinutes")), 1),
                      g(e("input", {
                        id: "upstream-billing-probe-interval",
                        "onUpdate:modelValue": i[128] || (i[128] = (o) => ue.interval_minutes = o),
                        type: "number",
                        min: "5",
                        max: "1440",
                        class: "input w-32",
                        "data-testid": "upstream-billing-probe-interval"
                      }, null, 512), [
                        [
                          k,
                          ue.interval_minutes,
                          void 0,
                          { number: !0 }
                        ]
                      ]),
                      e("p", F8, n(a(t)("admin.settings.upstreamBillingProbe.intervalHint")), 1)
                    ])) : A("", !0)
                  ], 64))
                ])
              ]),
              e("div", H8, [
                e("div", B8, [
                  e("h2", j8, n(a(t)("admin.settings.ollamaCloudUsage.title")), 1),
                  e("p", q8, n(a(t)("admin.settings.ollamaCloudUsage.description")), 1)
                ]),
                e("div", K8, [
                  ie.value ? (d(), c("div", W8, [
                    i[270] || (i[270] = e("div", { class: "h-4 w-4 animate-spin rounded-full border-b-2 border-primary-600" }, null, -1)),
                    q(" " + n(a(t)("common.loading")), 1)
                  ])) : (d(), c(K, { key: 1 }, [
                    e("div", G8, [
                      e("div", null, [
                        e("label", Y8, n(a(t)("admin.settings.ollamaCloudUsage.enabled")), 1),
                        e("p", Q8, n(a(t)("admin.settings.ollamaCloudUsage.enabledHint")), 1)
                      ]),
                      w(j, {
                        modelValue: Se.enabled,
                        "onUpdate:modelValue": i[129] || (i[129] = (o) => Se.enabled = o),
                        "aria-label": a(t)("admin.settings.ollamaCloudUsage.enabled"),
                        "data-testid": "ollama-cloud-usage-global-enabled"
                      }, null, 8, ["modelValue", "aria-label"])
                    ]),
                    Se.enabled ? (d(), c("div", X8, [
                      e("div", null, [
                        e("label", J8, n(a(t)("admin.settings.ollamaCloudUsage.debounceMinutes")), 1),
                        g(e("input", {
                          id: "ollama-cloud-usage-debounce",
                          "onUpdate:modelValue": i[130] || (i[130] = (o) => Se.debounce_minutes = o),
                          type: "number",
                          min: "1",
                          max: "60",
                          class: "input w-32",
                          "data-testid": "ollama-cloud-usage-global-debounce"
                        }, null, 512), [
                          [
                            k,
                            Se.debounce_minutes,
                            void 0,
                            { number: !0 }
                          ]
                        ]),
                        e("p", Z8, n(a(t)("admin.settings.ollamaCloudUsage.debounceHint")), 1)
                      ]),
                      e("div", null, [
                        e("label", e6, n(a(t)("admin.settings.ollamaCloudUsage.intervalMinutes")), 1),
                        g(e("input", {
                          id: "ollama-cloud-usage-interval",
                          "onUpdate:modelValue": i[131] || (i[131] = (o) => Se.interval_minutes = o),
                          type: "number",
                          min: "15",
                          max: "1440",
                          class: "input w-32",
                          "data-testid": "ollama-cloud-usage-global-interval"
                        }, null, 512), [
                          [
                            k,
                            Se.interval_minutes,
                            void 0,
                            { number: !0 }
                          ]
                        ]),
                        e("p", t6, n(a(t)("admin.settings.ollamaCloudUsage.intervalHint")), 1)
                      ])
                    ])) : A("", !0)
                  ], 64))
                ])
              ]),
              e("div", a6, [
                e("div", n6, [
                  e("h2", s6, n(a(t)("admin.settings.scheduling.title")), 1),
                  e("p", i6, n(a(t)("admin.settings.scheduling.description")), 1)
                ]),
                e("div", o6, [
                  e("div", l6, [
                    e("div", null, [
                      e("label", r6, n(a(t)("admin.settings.scheduling.allowUngroupedKey")), 1),
                      e("p", d6, n(a(t)("admin.settings.scheduling.allowUngroupedKeyHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.allow_ungrouped_key_scheduling,
                      "onUpdate:modelValue": i[132] || (i[132] = (o) => s.allow_ungrouped_key_scheduling = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", c6, [
                    e("div", u6, [
                      e("label", m6, n(a(t)(
                        "admin.settings.scheduling.accountSchedulingThresholdsTitle"
                      )), 1),
                      e("p", _6, n(a(t)(
                        "admin.settings.scheduling.accountSchedulingThresholdsDescription"
                      )), 1),
                      e("p", p6, n(a(t)(
                        "admin.settings.scheduling.accountSchedulingThresholdsGlobalHint"
                      )), 1),
                      e("p", g6, n(a(t)(
                        "admin.settings.scheduling.accountSchedulingThresholdsDisabledHint"
                      )), 1)
                    ]),
                    e("div", y6, [
                      (d(!0), c(K, null, ee(a(En), (o) => (d(), c("div", {
                        key: o,
                        class: "rounded-lg border border-gray-200 p-4 dark:border-dark-700"
                      }, [
                        e("div", b6, [
                          e("div", null, [
                            e("label", h6, n(o), 1),
                            e("p", x6, n(a(t)(
                              "admin.settings.scheduling.accountSchedulingThresholdsRangeHint"
                            )), 1)
                          ]),
                          i[271] || (i[271] = e("span", { class: "rounded bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600 dark:bg-dark-700 dark:text-gray-300" }, " % ", -1))
                        ]),
                        g(e("input", {
                          "onUpdate:modelValue": (y) => s.account_scheduling_thresholds[o] = y,
                          type: "number",
                          min: "1",
                          max: "100",
                          step: "1",
                          class: "input mt-3",
                          "data-testid": `account-scheduling-threshold-${o}`,
                          placeholder: "100"
                        }, null, 8, f6), [
                          [
                            k,
                            s.account_scheduling_thresholds[o],
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]))), 128))
                    ])
                  ]),
                  s.openai_advanced_scheduler_enabled ? A("", !0) : (d(), c("div", k6, [
                    e("div", null, [
                      e("label", v6, n(a(t)("admin.settings.openaiExperimentalScheduler.lowRatePriorityTitle")), 1),
                      e("p", w6, n(a(t)("admin.settings.openaiExperimentalScheduler.lowRatePriorityDescription")), 1)
                    ]),
                    w(j, {
                      modelValue: s.openai_low_upstream_rate_priority_enabled,
                      "onUpdate:modelValue": i[133] || (i[133] = (o) => s.openai_low_upstream_rate_priority_enabled = o),
                      "data-testid": "openai-low-rate-priority-toggle"
                    }, null, 8, ["modelValue"])
                  ])),
                  !s.openai_advanced_scheduler_enabled && s.openai_low_upstream_rate_priority_enabled ? (d(), c("div", C6, [
                    e("div", S6, [
                      e("label", A6, n(a(t)("admin.settings.openaiExperimentalScheduler.oauthRateTitle")), 1),
                      e("p", T6, n(a(t)("admin.settings.openaiExperimentalScheduler.oauthRatePriorityDescription")), 1)
                    ]),
                    e("div", E6, [
                      g(e("input", {
                        id: "openai-oauth-scheduling-rate-multiplier",
                        "onUpdate:modelValue": i[134] || (i[134] = (o) => s.openai_oauth_scheduling_rate_multiplier = o),
                        class: "input pr-8",
                        "data-testid": "openai-oauth-scheduling-rate-multiplier",
                        min: "0",
                        required: "",
                        step: "0.01",
                        type: "number"
                      }, null, 512), [
                        [
                          k,
                          s.openai_oauth_scheduling_rate_multiplier,
                          void 0,
                          { number: !0 }
                        ]
                      ]),
                      i[272] || (i[272] = e("span", { class: "pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400" }, "x", -1))
                    ])
                  ])) : A("", !0),
                  e("div", U6, [
                    e("div", null, [
                      e("label", V6, n(a(t)("admin.settings.openaiExperimentalScheduler.title")), 1),
                      e("p", P6, n(a(t)("admin.settings.openaiExperimentalScheduler.description")), 1)
                    ]),
                    w(j, {
                      modelValue: s.openai_advanced_scheduler_enabled,
                      "onUpdate:modelValue": i[135] || (i[135] = (o) => s.openai_advanced_scheduler_enabled = o),
                      "data-testid": "openai-advanced-scheduler-toggle"
                    }, null, 8, ["modelValue"])
                  ]),
                  s.openai_advanced_scheduler_enabled ? (d(), c("div", $6, [
                    e("div", null, [
                      e("label", R6, n(a(t)("admin.settings.openaiExperimentalScheduler.stickyWeightedTitle")), 1),
                      e("p", L6, n(a(t)("admin.settings.openaiExperimentalScheduler.stickyWeightedDescription")), 1)
                    ]),
                    w(j, {
                      modelValue: s.openai_advanced_scheduler_sticky_weighted_enabled,
                      "onUpdate:modelValue": i[136] || (i[136] = (o) => s.openai_advanced_scheduler_sticky_weighted_enabled = o)
                    }, null, 8, ["modelValue"])
                  ])) : A("", !0),
                  s.openai_advanced_scheduler_enabled ? (d(), c("div", M6, [
                    e("div", null, [
                      e("label", D6, n(a(t)("admin.settings.openaiExperimentalScheduler.subscriptionPriorityTitle")), 1),
                      e("p", O6, n(a(t)("admin.settings.openaiExperimentalScheduler.subscriptionPriorityDescription")), 1)
                    ]),
                    w(j, {
                      modelValue: s.openai_advanced_scheduler_subscription_priority_enabled,
                      "onUpdate:modelValue": i[137] || (i[137] = (o) => s.openai_advanced_scheduler_subscription_priority_enabled = o)
                    }, null, 8, ["modelValue"])
                  ])) : A("", !0),
                  s.openai_advanced_scheduler_enabled ? (d(), c("div", I6, [
                    e("div", z6, [
                      e("label", N6, n(a(t)("admin.settings.openaiExperimentalScheduler.oauthRateTitle")), 1),
                      e("p", F6, n(a(t)("admin.settings.openaiExperimentalScheduler.oauthRateWeightedDescription")), 1)
                    ]),
                    e("div", H6, [
                      g(e("input", {
                        id: "openai-oauth-scheduling-rate-multiplier",
                        "onUpdate:modelValue": i[138] || (i[138] = (o) => s.openai_oauth_scheduling_rate_multiplier = o),
                        class: "input pr-8",
                        "data-testid": "openai-oauth-scheduling-rate-multiplier",
                        min: "0",
                        required: "",
                        step: "0.01",
                        type: "number"
                      }, null, 512), [
                        [
                          k,
                          s.openai_oauth_scheduling_rate_multiplier,
                          void 0,
                          { number: !0 }
                        ]
                      ]),
                      i[273] || (i[273] = e("span", { class: "pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400" }, "x", -1))
                    ])
                  ])) : A("", !0),
                  s.openai_advanced_scheduler_enabled ? (d(), c("div", B6, [
                    e("div", null, [
                      e("label", j6, n(a(t)("admin.settings.openaiExperimentalScheduler.weightsTitle")), 1),
                      e("p", q6, n(a(t)("admin.settings.openaiExperimentalScheduler.weightsDescription")), 1)
                    ]),
                    e("div", K6, [
                      (d(!0), c(K, null, ee(ka.value, (o) => (d(), c("label", {
                        key: o.key,
                        class: "block"
                      }, [
                        e("span", W6, n(o.label), 1),
                        g(e("input", {
                          "onUpdate:modelValue": (y) => s[o.key] = y,
                          class: "input mt-1",
                          inputmode: "decimal",
                          placeholder: o.placeholder,
                          type: "text"
                        }, null, 8, G6), [
                          [k, s[o.key]]
                        ])
                      ]))), 128))
                    ])
                  ])) : A("", !0)
                ])
              ]),
              e("div", Y6, [
                e("div", Q6, [
                  e("h2", X6, n(a(t)("admin.settings.gatewayForwarding.title")), 1),
                  e("p", J6, n(a(t)("admin.settings.gatewayForwarding.description")), 1)
                ]),
                e("div", Z6, [
                  e("div", e7, [
                    e("div", null, [
                      e("label", t7, n(a(t)("admin.settings.gatewayForwarding.grokDefaultTextModel")), 1),
                      g(e("input", {
                        id: "grok-default-text-model",
                        "onUpdate:modelValue": i[139] || (i[139] = (o) => s.grok_default_text_model = o),
                        type: "text",
                        class: "input mt-2 w-full",
                        list: "grok-default-text-model-options",
                        "data-testid": "grok-default-text-model",
                        placeholder: "grok-4.5"
                      }, null, 512), [
                        [
                          k,
                          s.grok_default_text_model,
                          void 0,
                          { trim: !0 }
                        ]
                      ]),
                      i[274] || (i[274] = e("datalist", { id: "grok-default-text-model-options" }, [
                        e("option", { value: "grok-4.5" }),
                        e("option", { value: "grok-4.1-fast" }),
                        e("option", { value: "grok-4" })
                      ], -1)),
                      e("p", a7, n(a(t)("admin.settings.gatewayForwarding.grokDefaultTextModelHint")), 1)
                    ]),
                    e("div", n7, [
                      e("div", null, [
                        e("label", s7, n(a(t)("admin.settings.gatewayForwarding.grokCrossClientMap")), 1),
                        e("p", i7, n(a(t)("admin.settings.gatewayForwarding.grokCrossClientMapHint")), 1)
                      ]),
                      w(j, {
                        modelValue: s.grok_cross_client_model_map_enabled,
                        "onUpdate:modelValue": i[140] || (i[140] = (o) => s.grok_cross_client_model_map_enabled = o),
                        "data-testid": "grok-cross-client-model-map-toggle"
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  e("div", o7, [
                    e("label", l7, n(a(t)("admin.settings.gatewayForwarding.grokDefaultBaseURLMode")), 1),
                    g(e("select", {
                      id: "grok-default-base-url-mode",
                      "onUpdate:modelValue": i[141] || (i[141] = (o) => s.grok_default_base_url_mode = o),
                      class: "input mt-2 w-full",
                      "data-testid": "grok-default-base-url-mode"
                    }, [
                      e("option", r7, n(a(t)("admin.settings.gatewayForwarding.grokBaseURLModeCLI")), 1),
                      e("option", d7, n(a(t)("admin.settings.gatewayForwarding.grokBaseURLModeAPI")), 1),
                      e("option", c7, n(a(t)("admin.settings.gatewayForwarding.grokBaseURLModeUSEast1")), 1),
                      e("option", u7, n(a(t)("admin.settings.gatewayForwarding.grokBaseURLModeUSWest2")), 1),
                      e("option", m7, n(a(t)("admin.settings.gatewayForwarding.grokBaseURLModeEUWest1")), 1)
                    ], 512), [
                      [vt, s.grok_default_base_url_mode]
                    ]),
                    e("p", _7, n(a(t)("admin.settings.gatewayForwarding.grokDefaultBaseURLModeHint")), 1)
                  ]),
                  e("div", p7, [
                    e("div", null, [
                      e("label", g7, n(a(t)(
                        "admin.settings.gatewayForwarding.fingerprintUnification"
                      )), 1),
                      e("p", y7, n(a(t)(
                        "admin.settings.gatewayForwarding.fingerprintUnificationHint"
                      )), 1)
                    ]),
                    w(j, {
                      modelValue: s.enable_fingerprint_unification,
                      "onUpdate:modelValue": i[142] || (i[142] = (o) => s.enable_fingerprint_unification = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", b7, [
                    e("div", null, [
                      e("label", h7, n(a(t)("admin.settings.gatewayForwarding.metadataPassthrough")), 1),
                      e("p", x7, n(a(t)(
                        "admin.settings.gatewayForwarding.metadataPassthroughHint"
                      )), 1)
                    ]),
                    w(j, {
                      modelValue: s.enable_metadata_passthrough,
                      "onUpdate:modelValue": i[143] || (i[143] = (o) => s.enable_metadata_passthrough = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", f7, [
                    e("div", null, [
                      e("label", k7, n(a(t)("admin.settings.gatewayForwarding.cchSigning")), 1),
                      e("p", v7, n(a(t)("admin.settings.gatewayForwarding.cchSigningHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.enable_cch_signing,
                      "onUpdate:modelValue": i[144] || (i[144] = (o) => s.enable_cch_signing = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", w7, [
                    e("div", null, [
                      e("label", C7, n(a(t)(
                        "admin.settings.gatewayForwarding.claudeOAuthSystemPromptInjection"
                      )), 1),
                      e("p", S7, n(a(t)(
                        "admin.settings.gatewayForwarding.claudeOAuthSystemPromptInjectionHint"
                      )), 1)
                    ]),
                    w(j, {
                      modelValue: s.enable_claude_oauth_system_prompt_injection,
                      "onUpdate:modelValue": i[145] || (i[145] = (o) => s.enable_claude_oauth_system_prompt_injection = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", null, [
                    e("label", A7, n(a(t)(
                      "admin.settings.gatewayForwarding.claudeOAuthSystemPromptBlocks"
                    )), 1),
                    e("div", T7, [
                      (d(!0), c(K, null, ee(Je.value, (o, y) => (d(), c("div", {
                        key: o.id,
                        class: "rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-dark-700 dark:bg-dark-800/60"
                      }, [
                        e("div", {
                          class: me([
                            "flex flex-wrap items-center justify-between gap-3",
                            o.expanded && "mb-3"
                          ])
                        }, [
                          e("div", E7, [
                            e("div", U7, n(a(t)(
                              "admin.settings.gatewayForwarding.systemBlockTitle",
                              { index: y + 1 }
                            )), 1),
                            e("div", V7, n(An(o.preset)), 1)
                          ]),
                          e("div", P7, [
                            e("button", {
                              type: "button",
                              class: "btn btn-secondary btn-sm px-2",
                              title: o.expanded ? a(t)(
                                "admin.settings.gatewayForwarding.systemBlockHide"
                              ) : a(t)(
                                "admin.settings.gatewayForwarding.systemBlockShow"
                              ),
                              "aria-label": o.expanded ? a(t)(
                                "admin.settings.gatewayForwarding.systemBlockHide"
                              ) : a(t)(
                                "admin.settings.gatewayForwarding.systemBlockShow"
                              ),
                              onClick: (b) => za(y)
                            }, [
                              w(ve, {
                                name: o.expanded ? "eyeOff" : "eye",
                                size: "xs"
                              }, null, 8, ["name"])
                            ], 8, $7),
                            e("button", {
                              type: "button",
                              class: "btn btn-secondary btn-sm px-2",
                              disabled: y === 0,
                              onClick: (b) => gt(y, -1)
                            }, [
                              w(ve, {
                                name: "arrowUp",
                                size: "xs"
                              })
                            ], 8, R7),
                            e("button", {
                              type: "button",
                              class: "btn btn-secondary btn-sm px-2",
                              disabled: y === Je.value.length - 1,
                              onClick: (b) => gt(y, 1)
                            }, [
                              w(ve, {
                                name: "arrowDown",
                                size: "xs"
                              })
                            ], 8, L7),
                            w(j, {
                              modelValue: o.enabled,
                              "onUpdate:modelValue": (b) => o.enabled = b
                            }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                            e("button", {
                              type: "button",
                              class: "btn btn-secondary btn-sm px-2 text-red-600 hover:text-red-700 dark:text-red-400",
                              onClick: (b) => Na(y)
                            }, [
                              w(ve, {
                                name: "trash",
                                size: "xs"
                              })
                            ], 8, M7)
                          ])
                        ], 2),
                        g(e("div", null, [
                          e("div", D7, [
                            e("div", null, [
                              e("label", O7, n(a(t)(
                                "admin.settings.gatewayForwarding.systemBlockPreset"
                              )), 1),
                              w(Ye, {
                                modelValue: o.preset,
                                "onUpdate:modelValue": (b) => o.preset = b,
                                options: Lt.value,
                                onChange: (b) => Mt(y, b)
                              }, null, 8, ["modelValue", "onUpdate:modelValue", "options", "onChange"])
                            ]),
                            e("div", null, [
                              e("label", I7, n(a(t)(
                                "admin.settings.gatewayForwarding.systemBlockType"
                              )), 1),
                              w(Ye, {
                                modelValue: o.type,
                                "onUpdate:modelValue": (b) => o.type = b,
                                options: ya.value
                              }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                            ])
                          ]),
                          e("div", z7, [
                            e("label", N7, n(a(t)("admin.settings.gatewayForwarding.systemBlockText")), 1),
                            g(e("textarea", {
                              "onUpdate:modelValue": (b) => o.text = b,
                              rows: "6",
                              class: "input w-full resize-y font-mono text-xs leading-5",
                              onInput: (b) => qt(o)
                            }, null, 40, F7), [
                              [k, o.text]
                            ])
                          ]),
                          e("div", H7, [
                            e("div", B7, [
                              e("div", null, [
                                e("label", j7, n(a(t)(
                                  "admin.settings.gatewayForwarding.systemBlockCacheControl"
                                )), 1)
                              ]),
                              w(j, {
                                modelValue: o.cacheControlEnabled,
                                "onUpdate:modelValue": (b) => o.cacheControlEnabled = b
                              }, null, 8, ["modelValue", "onUpdate:modelValue"])
                            ]),
                            o.cacheControlEnabled ? (d(), c("div", q7, [
                              w(Ye, {
                                modelValue: o.cacheControlTTL,
                                "onUpdate:modelValue": (b) => o.cacheControlTTL = b,
                                options: Ia.value
                              }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                            ])) : A("", !0)
                          ])
                        ], 512), [
                          [lt, o.expanded]
                        ])
                      ]))), 128))
                    ]),
                    e("div", K7, [
                      e("button", {
                        type: "button",
                        class: "btn btn-secondary btn-sm",
                        onClick: Tn
                      }, [
                        w(ve, {
                          name: "plus",
                          size: "xs"
                        }),
                        q(" " + n(a(t)("admin.settings.gatewayForwarding.addSystemBlock")), 1)
                      ]),
                      e("button", {
                        type: "button",
                        class: "btn btn-secondary btn-sm",
                        onClick: Dt
                      }, [
                        w(ve, {
                          name: "refresh",
                          size: "xs"
                        }),
                        q(" " + n(a(t)("admin.settings.gatewayForwarding.resetSystemBlocks")), 1)
                      ])
                    ]),
                    e("p", W7, n(a(t)(
                      "admin.settings.gatewayForwarding.claudeOAuthSystemPromptBlocksHint"
                    )), 1)
                  ]),
                  e("div", G7, [
                    e("div", null, [
                      e("label", Y7, n(a(t)(
                        "admin.settings.gatewayForwarding.anthropicCacheTTL1hInjection"
                      )), 1),
                      e("p", Q7, n(a(t)(
                        "admin.settings.gatewayForwarding.anthropicCacheTTL1hInjectionHint"
                      )), 1)
                    ]),
                    w(j, {
                      modelValue: s.enable_anthropic_cache_ttl_1h_injection,
                      "onUpdate:modelValue": i[146] || (i[146] = (o) => s.enable_anthropic_cache_ttl_1h_injection = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", X7, [
                    e("div", null, [
                      e("label", J7, n(a(t)(
                        "admin.settings.gatewayForwarding.rewriteMessageCacheControl"
                      )), 1),
                      e("p", Z7, n(a(t)(
                        "admin.settings.gatewayForwarding.rewriteMessageCacheControlHint"
                      )), 1)
                    ]),
                    w(j, {
                      modelValue: s.rewrite_message_cache_control,
                      "onUpdate:modelValue": i[147] || (i[147] = (o) => s.rewrite_message_cache_control = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", eC, [
                    e("div", null, [
                      e("label", tC, n(a(t)(
                        "admin.settings.gatewayForwarding.clientDatelineNormalization"
                      )), 1),
                      e("p", aC, n(a(t)(
                        "admin.settings.gatewayForwarding.clientDatelineNormalizationHint"
                      )), 1)
                    ]),
                    w(j, {
                      modelValue: s.enable_client_dateline_normalization,
                      "onUpdate:modelValue": i[148] || (i[148] = (o) => s.enable_client_dateline_normalization = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", null, [
                    e("label", nC, n(a(t)(
                      "admin.settings.gatewayForwarding.antigravityUserAgentVersion"
                    )), 1),
                    g(e("input", {
                      "onUpdate:modelValue": i[149] || (i[149] = (o) => s.antigravity_user_agent_version = o),
                      type: "text",
                      class: "input max-w-xs font-mono text-sm",
                      placeholder: a(t)(
                        "admin.settings.gatewayForwarding.antigravityUserAgentVersionPlaceholder"
                      )
                    }, null, 8, sC), [
                      [k, s.antigravity_user_agent_version]
                    ]),
                    e("p", iC, n(a(t)(
                      "admin.settings.gatewayForwarding.antigravityUserAgentVersionHint"
                    )), 1)
                  ]),
                  e("div", null, [
                    e("label", oC, n(a(t)(
                      "admin.settings.gatewayForwarding.openaiCodexUserAgent"
                    )), 1),
                    g(e("input", {
                      "onUpdate:modelValue": i[150] || (i[150] = (o) => s.openai_codex_user_agent = o),
                      type: "text",
                      class: "input w-full font-mono text-sm",
                      placeholder: a(t)(
                        "admin.settings.gatewayForwarding.openaiCodexUserAgentPlaceholder"
                      )
                    }, null, 8, lC), [
                      [k, s.openai_codex_user_agent]
                    ]),
                    e("p", rC, n(a(t)(
                      "admin.settings.gatewayForwarding.openaiCodexUserAgentHint"
                    )), 1)
                  ]),
                  e("div", null, [
                    e("label", dC, n(a(t)(
                      "admin.settings.gatewayForwarding.openaiCodexClientVersion"
                    )), 1),
                    g(e("input", {
                      "onUpdate:modelValue": i[151] || (i[151] = (o) => s.openai_codex_client_version = o),
                      type: "text",
                      class: "input w-full font-mono text-sm",
                      placeholder: a(t)(
                        "admin.settings.gatewayForwarding.openaiCodexClientVersionPlaceholder"
                      )
                    }, null, 8, cC), [
                      [k, s.openai_codex_client_version]
                    ]),
                    e("p", uC, n(a(t)(
                      "admin.settings.gatewayForwarding.openaiCodexClientVersionHint"
                    )), 1)
                  ]),
                  e("div", mC, [
                    e("div", null, [
                      e("label", _C, n(a(t)(
                        "admin.settings.gatewayForwarding.openaiCodexVersionAutoSync"
                      )), 1),
                      e("p", pC, n(a(t)(
                        "admin.settings.gatewayForwarding.openaiCodexVersionAutoSyncHint"
                      )), 1),
                      oi.value ? (d(), c("p", gC, n(oi.value), 1)) : A("", !0)
                    ]),
                    w(j, {
                      modelValue: s.openai_codex_version_auto_sync_enabled,
                      "onUpdate:modelValue": i[152] || (i[152] = (o) => s.openai_codex_version_auto_sync_enabled = o)
                    }, null, 8, ["modelValue"])
                  ])
                ])
              ]),
              e("div", yC, [
                e("div", bC, [
                  e("h2", hC, n(a(t)("admin.settings.webSearchEmulation.title")), 1),
                  e("p", xC, n(a(t)("admin.settings.webSearchEmulation.description")), 1)
                ]),
                e("div", fC, [
                  e("div", kC, [
                    e("div", null, [
                      e("label", vC, n(a(t)("admin.settings.webSearchEmulation.enabled")), 1),
                      e("p", wC, n(a(t)("admin.settings.webSearchEmulation.enabledHint")), 1)
                    ]),
                    w(j, {
                      modelValue: qe.enabled,
                      "onUpdate:modelValue": i[153] || (i[153] = (o) => qe.enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  qe.enabled ? (d(), c("div", CC, [
                    e("div", SC, [
                      e("label", AC, n(a(t)("admin.settings.webSearchEmulation.providers")), 1),
                      e("button", {
                        type: "button",
                        class: "btn btn-secondary btn-sm",
                        onClick: Ga
                      }, n(a(t)("admin.settings.webSearchEmulation.addProvider")), 1)
                    ]),
                    qe.providers.length === 0 ? (d(), c("div", TC, n(a(t)("admin.settings.webSearchEmulation.noProviders")), 1)) : A("", !0),
                    (d(!0), c(K, null, ee(qe.providers, (o, y) => (d(), c("div", {
                      key: y,
                      class: "rounded-lg border border-gray-200 dark:border-dark-600"
                    }, [
                      e("div", {
                        class: "flex cursor-pointer items-center justify-between px-4 py-3",
                        onClick: (b) => Wt(y)
                      }, [
                        e("div", UC, [
                          (d(), c("svg", {
                            class: me(["h-4 w-4 text-gray-400 transition-transform", { "rotate-90": bt[y] }]),
                            fill: "none",
                            viewBox: "0 0 24 24",
                            stroke: "currentColor"
                          }, [...i[275] || (i[275] = [
                            e("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M9 5l7 7-7 7"
                            }, null, -1)
                          ])], 2)),
                          w(Ye, {
                            modelValue: o.type,
                            "onUpdate:modelValue": (b) => o.type = b,
                            options: [
                              { value: "brave", label: "Brave Search" },
                              { value: "tavily", label: "Tavily" },
                              { value: "exa", label: "Exa" },
                              { value: "searchapi", label: "SearchApi" }
                            ],
                            class: "w-36",
                            onClick: i[154] || (i[154] = ma(() => {
                            }, ["stop"]))
                          }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                          e("span", VC, n(o.quota_used ?? 0) + " / " + n(o.quota_limit != null && o.quota_limit > 0 ? o.quota_limit : "∞"), 1),
                          !bt[y] && o.api_key_configured ? (d(), c("span", PC, n(a(t)(
                            "admin.settings.webSearchEmulation.apiKeyConfigured"
                          )), 1)) : A("", !0)
                        ]),
                        e("button", {
                          type: "button",
                          class: "text-red-500 hover:text-red-700 text-xs",
                          onClick: ma((b) => Wa(y), ["stop"])
                        }, n(a(t)("admin.settings.webSearchEmulation.removeProvider")), 9, $C)
                      ], 8, EC),
                      bt[y] ? (d(), c("div", RC, [
                        e("div", null, [
                          e("label", LC, n(a(t)("admin.settings.webSearchEmulation.apiKey")), 1),
                          e("div", MC, [
                            g(e("input", {
                              "onUpdate:modelValue": (b) => o.api_key = b,
                              type: At[y] ? "text" : "password",
                              class: me([
                                "input w-full text-sm",
                                o.api_key || o.api_key_configured ? "pr-16" : ""
                              ]),
                              placeholder: o.api_key_configured ? "••••••••" : a(t)(
                                "admin.settings.webSearchEmulation.apiKeyPlaceholder"
                              )
                            }, null, 10, DC), [
                              [oo, o.api_key]
                            ]),
                            o.api_key || o.api_key_configured ? (d(), c("div", OC, [
                              e("button", {
                                type: "button",
                                class: "rounded p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300",
                                title: At[y] ? a(t)(
                                  "admin.settings.webSearchEmulation.hideApiKey"
                                ) : a(t)(
                                  "admin.settings.webSearchEmulation.showApiKey"
                                ),
                                onClick: (b) => At[y] = !At[y]
                              }, [
                                At[y] ? (d(), c("svg", NC, [...i[277] || (i[277] = [
                                  e("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                                  }, null, -1)
                                ])])) : (d(), c("svg", zC, [...i[276] || (i[276] = [
                                  e("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                  }, null, -1),
                                  e("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                  }, null, -1)
                                ])]))
                              ], 8, IC),
                              e("button", {
                                type: "button",
                                class: me(["rounded p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300", {
                                  "opacity-30 cursor-not-allowed": !o.api_key
                                }]),
                                title: a(t)("admin.settings.webSearchEmulation.copyApiKey"),
                                disabled: !o.api_key,
                                onClick: (b) => Ja(y)
                              }, [...i[278] || (i[278] = [
                                e("svg", {
                                  class: "h-4 w-4",
                                  fill: "none",
                                  viewBox: "0 0 24 24",
                                  stroke: "currentColor"
                                }, [
                                  e("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                                  })
                                ], -1)
                              ])], 10, FC)
                            ])) : A("", !0)
                          ])
                        ]),
                        e("div", HC, [
                          e("div", null, [
                            e("label", BC, n(a(t)("admin.settings.webSearchEmulation.quotaLimit")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": (b) => o.quota_limit = b,
                              type: "number",
                              min: "1",
                              class: "input text-sm",
                              placeholder: "∞"
                            }, null, 8, jC), [
                              [k, o.quota_limit]
                            ]),
                            e("p", qC, n(a(t)(
                              "admin.settings.webSearchEmulation.quotaLimitHint"
                            )), 1)
                          ]),
                          e("div", null, [
                            e("label", KC, n(a(t)("admin.settings.webSearchEmulation.subscribedAt")), 1),
                            e("input", {
                              value: Ya(o.subscribed_at),
                              type: "date",
                              class: "input text-sm",
                              onInput: (b) => o.subscribed_at = Qa(
                                b.target.value
                              )
                            }, null, 40, WC),
                            e("p", GC, n(a(t)(
                              "admin.settings.webSearchEmulation.subscribedAtHint"
                            )), 1)
                          ])
                        ]),
                        e("div", YC, [
                          e("span", QC, n(a(t)("admin.settings.webSearchEmulation.quotaUsage")) + ":", 1),
                          o.quota_limit != null && o.quota_limit > 0 ? (d(), c("div", XC, [
                            e("div", {
                              class: me([
                                "h-full rounded-full transition-all",
                                Xa(o) > 90 ? "bg-red-500" : Xa(o) > 70 ? "bg-zo-alert-500" : "bg-zo-signal-500"
                              ]),
                              style: Kl({
                                width: Math.min(Xa(o), 100) + "%"
                              })
                            }, null, 6)
                          ])) : (d(), c("div", JC)),
                          e("span", ZC, n(o.quota_used ?? 0) + " / " + n(o.quota_limit != null && o.quota_limit > 0 ? o.quota_limit : "∞"), 1),
                          (o.quota_used ?? 0) > 0 ? (d(), c("button", {
                            key: 2,
                            type: "button",
                            class: "text-xs text-primary-600 hover:text-primary-700",
                            onClick: (b) => $n(y)
                          }, n(a(t)("admin.settings.webSearchEmulation.resetUsage")), 9, e9)) : A("", !0)
                        ]),
                        e("div", t9, [
                          e("div", a9, [
                            e("label", n9, n(a(t)("admin.settings.webSearchEmulation.proxy")), 1),
                            w(ir, {
                              modelValue: o.proxy_id,
                              "onUpdate:modelValue": (b) => o.proxy_id = b,
                              proxies: ia.value
                            }, null, 8, ["modelValue", "onUpdate:modelValue", "proxies"])
                          ]),
                          e("button", {
                            type: "button",
                            class: "btn btn-secondary btn-sm whitespace-nowrap",
                            onClick: i[155] || (i[155] = (b) => is())
                          }, n(a(t)("admin.settings.webSearchEmulation.test")), 1)
                        ])
                      ])) : A("", !0)
                    ]))), 128))
                  ])) : A("", !0)
                ])
              ]),
              oa.value ? (d(), c("div", {
                key: 0,
                class: "fixed inset-0 z-50 flex items-center justify-center bg-black/50",
                onClick: i[160] || (i[160] = ma((o) => oa.value = !1, ["self"]))
              }, [
                e("div", s9, [
                  e("h3", i9, n(a(t)("admin.settings.webSearchEmulation.testResultTitle")), 1),
                  e("div", o9, [
                    g(e("input", {
                      "onUpdate:modelValue": i[156] || (i[156] = (o) => Ka.value = o),
                      type: "text",
                      class: "input flex-1 text-sm",
                      placeholder: a(t)("admin.settings.webSearchEmulation.testDefaultQuery"),
                      onKeyup: i[157] || (i[157] = Wl((o) => Za(), ["enter"]))
                    }, null, 40, l9), [
                      [k, Ka.value]
                    ]),
                    e("button", {
                      type: "button",
                      class: "btn btn-primary btn-sm",
                      disabled: wa.value,
                      onClick: i[158] || (i[158] = (o) => Za())
                    }, n(wa.value ? a(t)("admin.settings.webSearchEmulation.testing") : a(t)("admin.settings.webSearchEmulation.test")), 9, r9)
                  ]),
                  Ze.value ? (d(), c("div", d9, [
                    e("p", c9, n(a(t)("admin.settings.webSearchEmulation.testResultProvider")) + ": " + n(Ze.value.provider), 1),
                    Ze.value.results.length === 0 ? (d(), c("div", u9, n(a(t)("admin.settings.webSearchEmulation.testNoResults")), 1)) : A("", !0),
                    (d(!0), c(K, null, ee(Ze.value.results, (o, y) => (d(), c("div", {
                      key: y,
                      class: "mt-2 border-t border-gray-200 pt-2 first:mt-0 first:border-0 first:pt-0 dark:border-dark-600"
                    }, [
                      e("a", {
                        href: o.url,
                        target: "_blank",
                        class: "text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                      }, n(o.title), 9, m9),
                      e("p", _9, n(o.snippet), 1)
                    ]))), 128))
                  ])) : A("", !0),
                  e("div", p9, [
                    e("button", {
                      type: "button",
                      class: "btn btn-secondary btn-sm",
                      onClick: i[159] || (i[159] = (o) => oa.value = !1)
                    }, n(a(t)("common.close")), 1)
                  ])
                ])
              ])) : A("", !0),
              e("div", g9, [
                e("div", y9, [
                  e("h2", b9, n(a(t)("admin.settings.usageRecords.title")), 1),
                  e("p", h9, n(a(t)("admin.settings.usageRecords.description")), 1)
                ]),
                e("div", x9, [
                  e("div", f9, [
                    e("div", null, [
                      e("label", k9, n(a(t)("admin.settings.user_error_view.label")), 1),
                      e("p", v9, n(a(t)("admin.settings.user_error_view.description")), 1)
                    ]),
                    e("label", w9, [
                      g(e("input", {
                        "onUpdate:modelValue": i[161] || (i[161] = (o) => s.allow_user_view_error_requests = o),
                        type: "checkbox"
                      }, null, 512), [
                        [tt, s.allow_user_view_error_requests]
                      ]),
                      i[279] || (i[279] = e("span", { class: "toggle-slider" }, null, -1))
                    ])
                  ])
                ])
              ])
            ]),
            _: 1
          }, 512), [
            [lt, M.value === "gateway"]
          ]),
          g(w(Ug, null, {
            default: Me(() => [
              e("div", C9, [
                e("div", S9, [
                  e("h2", A9, n(a(t)("admin.settings.site.title")), 1),
                  e("p", T9, n(a(t)("admin.settings.site.description")), 1)
                ]),
                e("div", E9, [
                  e("div", U9, [
                    e("div", null, [
                      e("h3", V9, n(a(t)("admin.settings.site.backendMode")), 1),
                      e("p", P9, n(a(t)("admin.settings.site.backendModeDescription")), 1)
                    ]),
                    w(j, {
                      modelValue: s.backend_mode_enabled,
                      "onUpdate:modelValue": i[162] || (i[162] = (o) => s.backend_mode_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", $9, [
                    e("div", null, [
                      e("label", R9, n(a(t)("admin.settings.site.siteName")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[163] || (i[163] = (o) => s.site_name = o),
                        type: "text",
                        class: "input",
                        placeholder: a(t)("admin.settings.site.siteNamePlaceholder")
                      }, null, 8, L9), [
                        [k, s.site_name]
                      ]),
                      e("p", M9, n(a(t)("admin.settings.site.siteNameHint")), 1)
                    ]),
                    e("div", null, [
                      e("label", D9, n(a(t)("admin.settings.site.siteSubtitle")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[164] || (i[164] = (o) => s.site_subtitle = o),
                        type: "text",
                        class: "input",
                        placeholder: a(t)("admin.settings.site.siteSubtitlePlaceholder")
                      }, null, 8, O9), [
                        [k, s.site_subtitle]
                      ]),
                      e("p", I9, n(a(t)("admin.settings.site.siteSubtitleHint")), 1)
                    ])
                  ]),
                  e("div", z9, [
                    e("div", N9, [
                      e("div", null, [
                        e("h3", F9, n(a(t)("admin.settings.site.landingNotice.title")), 1),
                        e("p", H9, n(a(t)("admin.settings.site.landingNotice.description")), 1)
                      ]),
                      w(j, {
                        modelValue: s.landing_notice_enabled,
                        "onUpdate:modelValue": i[165] || (i[165] = (o) => s.landing_notice_enabled = o),
                        "data-testid": "landing-notice-toggle",
                        "aria-label": a(t)("admin.settings.site.landingNotice.enabled")
                      }, null, 8, ["modelValue", "aria-label"])
                    ]),
                    e("p", B9, n(a(t)("admin.settings.site.landingNotice.enabledHint")), 1),
                    e("div", j9, [
                      e("div", null, [
                        e("label", q9, n(a(t)("admin.settings.site.landingNotice.text")), 1),
                        g(e("input", {
                          id: "landing-notice-text",
                          "onUpdate:modelValue": i[166] || (i[166] = (o) => s.landing_notice_text = o),
                          type: "text",
                          maxlength: "160",
                          class: "input text-sm",
                          "data-testid": "landing-notice-text",
                          placeholder: a(t)("admin.settings.site.landingNotice.textPlaceholder"),
                          "aria-describedby": "landing-notice-text-help"
                        }, null, 8, K9), [
                          [k, s.landing_notice_text]
                        ]),
                        e("div", W9, [
                          e("span", null, n(a(t)("admin.settings.site.landingNotice.textHint")), 1),
                          e("span", G9, n(s.landing_notice_text.length) + "/160", 1)
                        ])
                      ]),
                      e("div", null, [
                        e("label", Y9, n(a(t)("admin.settings.site.landingNotice.url")), 1),
                        g(e("input", {
                          id: "landing-notice-url",
                          "onUpdate:modelValue": i[167] || (i[167] = (o) => s.landing_notice_url = o),
                          type: "text",
                          inputmode: "url",
                          class: "input font-mono text-sm",
                          "data-testid": "landing-notice-url",
                          placeholder: a(t)("admin.settings.site.landingNotice.urlPlaceholder"),
                          "aria-describedby": "landing-notice-url-help",
                          "aria-invalid": ba.value
                        }, null, 8, Q9), [
                          [k, s.landing_notice_url]
                        ]),
                        e("p", {
                          id: "landing-notice-url-help",
                          class: me([
                            "mt-1.5 text-xs",
                            ba.value ? "text-red-600 dark:text-red-400" : "text-gray-500 dark:text-gray-400"
                          ])
                        }, n(a(t)(
                          ba.value ? "admin.settings.site.landingNotice.urlInvalid" : "admin.settings.site.landingNotice.urlHint"
                        )), 3)
                      ])
                    ])
                  ]),
                  e("div", X9, [
                    e("div", null, [
                      e("h3", J9, n(a(t)("admin.settings.site.navigation.title")), 1),
                      e("p", Z9, n(a(t)("admin.settings.site.navigation.description")), 1)
                    ]),
                    e("div", eS, [
                      e("div", tS, [
                        e("div", null, [
                          e("p", aS, n(a(t)("admin.settings.site.navigation.profile")), 1),
                          e("p", nS, n(a(t)("admin.settings.site.navigation.profileHint")), 1)
                        ]),
                        w(j, {
                          modelValue: s.profile_navigation_enabled,
                          "onUpdate:modelValue": i[168] || (i[168] = (o) => s.profile_navigation_enabled = o),
                          "data-testid": "profile-navigation-toggle"
                        }, null, 8, ["modelValue"])
                      ]),
                      e("div", sS, [
                        e("div", null, [
                          e("p", iS, n(a(t)("admin.settings.site.navigation.subscriptions")), 1),
                          e("p", oS, n(a(t)("admin.settings.site.navigation.subscriptionsHint")), 1)
                        ]),
                        w(j, {
                          modelValue: s.subscription_navigation_enabled,
                          "onUpdate:modelValue": i[169] || (i[169] = (o) => s.subscription_navigation_enabled = o),
                          "data-testid": "subscription-navigation-toggle"
                        }, null, 8, ["modelValue"])
                      ]),
                      e("div", lS, [
                        e("div", null, [
                          e("p", rS, n(a(t)("admin.settings.site.navigation.modelPlaza")), 1),
                          e("p", dS, n(a(t)("admin.settings.site.navigation.modelPlazaHint")), 1)
                        ]),
                        g(e("select", {
                          "onUpdate:modelValue": i[170] || (i[170] = (o) => s.model_plaza_placement = o),
                          class: "input text-sm",
                          "data-testid": "model-plaza-placement"
                        }, [
                          e("option", cS, n(a(t)("admin.settings.site.navigation.header")), 1),
                          e("option", uS, n(a(t)("admin.settings.site.navigation.sidebar")), 1)
                        ], 512), [
                          [vt, s.model_plaza_placement]
                        ])
                      ]),
                      e("div", mS, [
                        e("details", _S, [
                          e("summary", pS, n(a(t)("admin.settings.site.navigation.userOrder")), 1),
                          e("p", gS, n(a(t)("admin.settings.site.navigation.userOrderHint")), 1),
                          e("div", yS, [
                            (d(!0), c(K, null, ee(xa.value, (o, y) => (d(), c("div", {
                              key: o.path,
                              "data-sidebar-path": o.path,
                              class: "flex min-h-10 items-center gap-3 rounded-lg bg-gray-50 px-3 py-2 dark:bg-dark-800"
                            }, [
                              e("span", hS, n(y + 1), 1),
                              e("span", xS, n(o.label), 1),
                              e("div", fS, [
                                e("button", {
                                  type: "button",
                                  class: "btn-ghost btn-icon h-8 w-8",
                                  "data-direction": "up",
                                  "aria-label": a(t)("admin.settings.site.navigation.moveUp"),
                                  disabled: y === 0,
                                  onClick: (b) => fa("user", y, -1)
                                }, "↑", 8, kS),
                                e("button", {
                                  type: "button",
                                  class: "btn-ghost btn-icon h-8 w-8",
                                  "data-direction": "down",
                                  "aria-label": a(t)("admin.settings.site.navigation.moveDown"),
                                  disabled: y === xa.value.length - 1,
                                  onClick: (b) => fa("user", y, 1)
                                }, "↓", 8, vS)
                              ])
                            ], 8, bS))), 128))
                          ])
                        ]),
                        e("details", wS, [
                          e("summary", CS, n(a(t)("admin.settings.site.navigation.adminOrder")), 1),
                          e("p", SS, n(a(t)("admin.settings.site.navigation.adminOrderHint")), 1),
                          e("div", AS, [
                            (d(!0), c(K, null, ee(Kt.value, (o, y) => (d(), c("div", {
                              key: o.path,
                              "data-sidebar-path": o.path,
                              class: "flex min-h-10 items-center gap-3 rounded-lg bg-gray-50 px-3 py-2 dark:bg-dark-800"
                            }, [
                              e("span", ES, n(y + 1), 1),
                              e("span", US, n(o.label), 1),
                              e("div", VS, [
                                e("button", {
                                  type: "button",
                                  class: "btn-ghost btn-icon h-8 w-8",
                                  "data-direction": "up",
                                  "aria-label": a(t)("admin.settings.site.navigation.moveUp"),
                                  disabled: y === 0,
                                  onClick: (b) => fa("admin", y, -1)
                                }, "↑", 8, PS),
                                e("button", {
                                  type: "button",
                                  class: "btn-ghost btn-icon h-8 w-8",
                                  "data-direction": "down",
                                  "aria-label": a(t)("admin.settings.site.navigation.moveDown"),
                                  disabled: y === Kt.value.length - 1,
                                  onClick: (b) => fa("admin", y, 1)
                                }, "↓", 8, $S)
                              ])
                            ], 8, TS))), 128))
                          ])
                        ])
                      ])
                    ])
                  ]),
                  e("div", RS, [
                    e("div", LS, [
                      e("div", null, [
                        e("h3", MS, n(a(t)("admin.settings.site.headerNavigation.title")), 1),
                        e("p", DS, n(a(t)("admin.settings.site.headerNavigation.description")), 1)
                      ]),
                      e("button", {
                        type: "button",
                        class: "btn btn-secondary btn-sm shrink-0",
                        "data-testid": "header-navigation-add",
                        onClick: r
                      }, [
                        w(ve, {
                          name: "plus",
                          size: "sm",
                          class: "mr-1.5"
                        }),
                        q(" " + n(a(t)("admin.settings.site.headerNavigation.add")), 1)
                      ])
                    ]),
                    St.value.length === 0 ? (d(), c("div", OS, n(a(t)("admin.settings.site.headerNavigation.empty")), 1)) : (d(), c("div", IS, [
                      (d(!0), c(K, null, ee(St.value, (o, y) => (d(), c("div", {
                        key: o.item.id || o.index,
                        class: "rounded-lg border border-gray-200 p-4 dark:border-dark-600"
                      }, [
                        e("div", zS, [
                          e("span", NS, n(a(t)("admin.settings.site.headerNavigation.itemLabel", {
                            n: y + 1
                          })), 1),
                          e("div", FS, [
                            y > 0 ? (d(), c("button", {
                              key: 0,
                              type: "button",
                              class: "rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-dark-700",
                              title: a(t)("admin.settings.customMenu.moveUp"),
                              onClick: (b) => xt(y, -1)
                            }, [
                              w(ve, {
                                name: "chevronUp",
                                size: "sm"
                              })
                            ], 8, HS)) : A("", !0),
                            y < St.value.length - 1 ? (d(), c("button", {
                              key: 1,
                              type: "button",
                              class: "rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-dark-700",
                              title: a(t)("admin.settings.customMenu.moveDown"),
                              onClick: (b) => xt(y, 1)
                            }, [
                              w(ve, {
                                name: "chevronDown",
                                size: "sm"
                              })
                            ], 8, BS)) : A("", !0),
                            e("button", {
                              type: "button",
                              class: "rounded p-1 text-red-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20",
                              title: a(t)("admin.settings.site.headerNavigation.remove"),
                              onClick: (b) => le(o.index)
                            }, [
                              w(ve, {
                                name: "trash",
                                size: "sm"
                              })
                            ], 8, jS)
                          ])
                        ]),
                        e("div", qS, [
                          e("div", null, [
                            e("label", KS, n(a(t)("admin.settings.site.headerNavigation.name")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": (b) => o.item.label = b,
                              type: "text",
                              maxlength: "50",
                              class: "input text-sm",
                              "data-testid": `header-navigation-name-${y}`,
                              placeholder: a(t)("admin.settings.site.headerNavigation.namePlaceholder")
                            }, null, 8, WS), [
                              [k, o.item.label]
                            ])
                          ]),
                          e("div", null, [
                            e("label", GS, n(a(t)("admin.settings.site.headerNavigation.visibility")), 1),
                            g(e("select", {
                              "onUpdate:modelValue": (b) => o.item.visibility = b,
                              class: "input text-sm",
                              "data-testid": `header-navigation-visibility-${y}`
                            }, [
                              e("option", QS, n(a(t)("admin.settings.customMenu.visibilityAll")), 1),
                              e("option", XS, n(a(t)("admin.settings.customMenu.visibilityUser")), 1),
                              e("option", JS, n(a(t)("admin.settings.customMenu.visibilityAdmin")), 1)
                            ], 8, YS), [
                              [vt, o.item.visibility]
                            ])
                          ]),
                          e("div", ZS, [
                            e("label", eA, n(a(t)("admin.settings.site.headerNavigation.dialogDescription")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": (b) => o.item.qr_description = b,
                              type: "text",
                              maxlength: "240",
                              class: "input text-sm",
                              "data-testid": `header-navigation-description-${y}`,
                              placeholder: a(t)("admin.settings.site.headerNavigation.dialogDescriptionPlaceholder")
                            }, null, 8, tA), [
                              [k, o.item.qr_description]
                            ])
                          ]),
                          e("div", aA, [
                            e("label", nA, n(a(t)("admin.settings.site.headerNavigation.qrImage")), 1),
                            w(Zn, {
                              "model-value": o.item.qr_image || "",
                              mode: "image",
                              "data-testid": `header-navigation-qr-upload-${y}`,
                              "accepted-mime-types": ["image/png", "image/jpeg", "image/webp"],
                              "upload-label": a(t)("admin.settings.site.headerNavigation.selectQr"),
                              "remove-label": a(t)("admin.settings.site.headerNavigation.removeQr"),
                              hint: a(t)("admin.settings.site.headerNavigation.qrHint"),
                              "max-size": 300 * 1024,
                              "onUpdate:modelValue": (b) => f(o.index, b)
                            }, null, 8, ["model-value", "data-testid", "upload-label", "remove-label", "hint", "onUpdate:modelValue"])
                          ]),
                          e("div", sA, [
                            e("label", iA, n(a(t)("admin.settings.customMenu.iconSvg")), 1),
                            w(Wi, {
                              modelValue: o.item.icon_svg,
                              "onUpdate:modelValue": (b) => o.item.icon_svg = b,
                              "data-testid": `header-navigation-icon-${y}`
                            }, null, 8, ["modelValue", "onUpdate:modelValue", "data-testid"])
                          ])
                        ])
                      ]))), 128))
                    ])),
                    e("div", oA, [
                      e("p", lA, n(a(t)("admin.settings.site.headerNavigation.hint")), 1)
                    ])
                  ]),
                  e("div", null, [
                    e("label", rA, n(a(t)("admin.settings.site.apiBaseUrl")), 1),
                    g(e("input", {
                      "onUpdate:modelValue": i[171] || (i[171] = (o) => s.api_base_url = o),
                      type: "text",
                      class: "input font-mono text-sm",
                      placeholder: a(t)("admin.settings.site.apiBaseUrlPlaceholder")
                    }, null, 8, dA), [
                      [k, s.api_base_url]
                    ]),
                    e("p", cA, n(a(t)("admin.settings.site.apiBaseUrlHint")), 1)
                  ]),
                  e("div", uA, [
                    e("h3", mA, n(a(t)("admin.settings.site.tablePreferencesTitle")), 1),
                    e("p", _A, n(a(t)("admin.settings.site.tablePreferencesDescription")), 1),
                    e("div", pA, [
                      e("div", null, [
                        e("label", gA, n(a(t)("admin.settings.site.tableDefaultPageSize")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[172] || (i[172] = (o) => s.table_default_page_size = o),
                          type: "number",
                          min: "5",
                          max: "1000",
                          step: "1",
                          class: "input w-40"
                        }, null, 512), [
                          [
                            k,
                            s.table_default_page_size,
                            void 0,
                            { number: !0 }
                          ]
                        ]),
                        e("p", yA, n(a(t)("admin.settings.site.tableDefaultPageSizeHint")), 1)
                      ]),
                      e("div", null, [
                        e("label", bA, n(a(t)("admin.settings.site.tablePageSizeOptions")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[173] || (i[173] = (o) => Fe.value = o),
                          type: "text",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.site.tablePageSizeOptionsPlaceholder")
                        }, null, 8, hA), [
                          [k, Fe.value]
                        ]),
                        e("p", xA, n(a(t)("admin.settings.site.tablePageSizeOptionsHint")), 1)
                      ])
                    ])
                  ]),
                  e("div", null, [
                    e("label", fA, n(a(t)("admin.settings.site.customEndpoints.title")), 1),
                    e("p", kA, n(a(t)("admin.settings.site.customEndpoints.description")), 1),
                    e("div", vA, [
                      (d(!0), c(K, null, ee(s.custom_endpoints, (o, y) => (d(), c("div", {
                        key: y,
                        class: "rounded-lg border border-gray-200 p-4 dark:border-dark-600"
                      }, [
                        e("div", wA, [
                          e("span", CA, n(a(t)("admin.settings.site.customEndpoints.itemLabel", {
                            n: y + 1
                          })), 1),
                          e("button", {
                            type: "button",
                            class: "rounded p-1 text-red-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20",
                            onClick: (b) => zt(y)
                          }, [...i[280] || (i[280] = [
                            e("svg", {
                              class: "h-4 w-4",
                              fill: "none",
                              viewBox: "0 0 24 24",
                              stroke: "currentColor",
                              "stroke-width": "2"
                            }, [
                              e("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              })
                            ], -1)
                          ])], 8, SA)
                        ]),
                        e("div", AA, [
                          e("div", null, [
                            e("label", TA, n(a(t)("admin.settings.site.customEndpoints.name")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": (b) => o.name = b,
                              type: "text",
                              class: "input text-sm",
                              placeholder: a(t)(
                                "admin.settings.site.customEndpoints.namePlaceholder"
                              )
                            }, null, 8, EA), [
                              [k, o.name]
                            ])
                          ]),
                          e("div", null, [
                            e("label", UA, n(a(t)("admin.settings.site.customEndpoints.endpointUrl")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": (b) => o.endpoint = b,
                              type: "url",
                              class: "input font-mono text-sm",
                              placeholder: a(t)(
                                "admin.settings.site.customEndpoints.endpointUrlPlaceholder"
                              )
                            }, null, 8, VA), [
                              [k, o.endpoint]
                            ])
                          ]),
                          e("div", PA, [
                            e("label", $A, n(a(t)(
                              "admin.settings.site.customEndpoints.descriptionLabel"
                            )), 1),
                            g(e("input", {
                              "onUpdate:modelValue": (b) => o.description = b,
                              type: "text",
                              class: "input text-sm",
                              placeholder: a(t)(
                                "admin.settings.site.customEndpoints.descriptionPlaceholder"
                              )
                            }, null, 8, RA), [
                              [k, o.description]
                            ])
                          ])
                        ])
                      ]))), 128))
                    ]),
                    e("button", {
                      type: "button",
                      class: "mt-3 flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 px-4 py-2.5 text-sm text-gray-500 transition-colors hover:border-primary-400 hover:text-primary-600 dark:border-dark-600 dark:text-gray-400 dark:hover:border-primary-500 dark:hover:text-primary-400",
                      onClick: ft
                    }, [
                      i[281] || (i[281] = e("svg", {
                        class: "h-4 w-4",
                        fill: "none",
                        viewBox: "0 0 24 24",
                        stroke: "currentColor",
                        "stroke-width": "2"
                      }, [
                        e("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          d: "M12 4v16m8-8H4"
                        })
                      ], -1)),
                      q(" " + n(a(t)("admin.settings.site.customEndpoints.add")), 1)
                    ])
                  ]),
                  e("div", null, [
                    e("label", LA, n(a(t)("admin.settings.site.contactInfo")), 1),
                    g(e("input", {
                      "onUpdate:modelValue": i[174] || (i[174] = (o) => s.contact_info = o),
                      type: "text",
                      class: "input",
                      placeholder: a(t)("admin.settings.site.contactInfoPlaceholder")
                    }, null, 8, MA), [
                      [k, s.contact_info]
                    ]),
                    e("p", DA, n(a(t)("admin.settings.site.contactInfoHint")), 1)
                  ]),
                  e("div", null, [
                    e("label", OA, n(a(t)("admin.settings.site.docUrl")), 1),
                    g(e("input", {
                      "onUpdate:modelValue": i[175] || (i[175] = (o) => s.doc_url = o),
                      type: "url",
                      class: "input font-mono text-sm",
                      placeholder: a(t)("admin.settings.site.docUrlPlaceholder")
                    }, null, 8, IA), [
                      [k, s.doc_url]
                    ]),
                    e("p", zA, n(a(t)("admin.settings.site.docUrlHint")), 1)
                  ]),
                  e("div", null, [
                    e("label", NA, n(a(t)("admin.settings.site.landingTutorialUrl")), 1),
                    g(e("input", {
                      "onUpdate:modelValue": i[176] || (i[176] = (o) => s.landing_tutorial_url = o),
                      type: "text",
                      class: "input",
                      "data-testid": "landing-tutorial-url",
                      placeholder: a(t)("admin.settings.site.landingTutorialUrlPlaceholder")
                    }, null, 8, FA), [
                      [k, s.landing_tutorial_url]
                    ]),
                    e("p", HA, n(a(t)("admin.settings.site.landingTutorialUrlHint")), 1)
                  ]),
                  e("div", null, [
                    e("label", BA, n(a(t)("admin.settings.site.siteLogo")), 1),
                    w(Zn, {
                      modelValue: s.site_logo,
                      "onUpdate:modelValue": i[177] || (i[177] = (o) => s.site_logo = o),
                      mode: "image",
                      "upload-label": a(t)("admin.settings.site.uploadImage"),
                      "remove-label": a(t)("admin.settings.site.remove"),
                      hint: a(t)("admin.settings.site.logoHint"),
                      "max-size": 300 * 1024
                    }, null, 8, ["modelValue", "upload-label", "remove-label", "hint"])
                  ]),
                  e("div", null, [
                    e("label", jA, n(a(t)("admin.settings.site.homeContent")), 1),
                    g(e("textarea", {
                      "onUpdate:modelValue": i[178] || (i[178] = (o) => s.home_content = o),
                      rows: "6",
                      class: "input font-mono text-sm",
                      placeholder: a(t)("admin.settings.site.homeContentPlaceholder")
                    }, null, 8, qA), [
                      [k, s.home_content]
                    ]),
                    e("p", KA, n(a(t)("admin.settings.site.homeContentHint")), 1),
                    e("p", WA, n(a(t)("admin.settings.site.homeContentIframeWarning")), 1)
                  ]),
                  e("div", GA, [
                    e("div", null, [
                      e("label", YA, n(a(t)("admin.settings.site.compactHome")), 1),
                      e("p", QA, n(a(t)("admin.settings.site.compactHomeHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.compact_home_enabled,
                      "onUpdate:modelValue": i[179] || (i[179] = (o) => s.compact_home_enabled = o),
                      "data-testid": "compact-home-toggle"
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", XA, [
                    e("div", null, [
                      e("label", JA, n(a(t)("admin.settings.site.hideCcsImportButton")), 1),
                      e("p", ZA, n(a(t)("admin.settings.site.hideCcsImportButtonHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.hide_ccs_import_button,
                      "onUpdate:modelValue": i[180] || (i[180] = (o) => s.hide_ccs_import_button = o)
                    }, null, 8, ["modelValue"])
                  ])
                ])
              ]),
              e("div", eT, [
                e("div", tT, [
                  e("h2", aT, n(a(t)("admin.settings.customMenu.title")), 1),
                  e("p", nT, n(a(t)("admin.settings.customMenu.description")), 1)
                ]),
                e("div", sT, [
                  e("div", iT, [
                    e("label", oT, n(a(t)("admin.settings.site.imageTutorialMenu")), 1),
                    g(e("input", {
                      "onUpdate:modelValue": i[181] || (i[181] = (o) => ut.value = o),
                      type: "url",
                      class: "input font-mono text-sm",
                      "data-testid": "image-tutorial-menu-url",
                      placeholder: a(t)("admin.settings.site.imageTutorialMenuPlaceholder")
                    }, null, 8, lT), [
                      [k, ut.value]
                    ]),
                    e("p", rT, n(a(t)("admin.settings.site.imageTutorialMenuHint")), 1)
                  ]),
                  (d(!0), c(K, null, ee(na.value, (o, y) => (d(), c("div", {
                    key: o.item.id || o.index,
                    class: "rounded-lg border border-gray-200 p-4 dark:border-dark-600"
                  }, [
                    e("div", dT, [
                      e("span", cT, n(a(t)("admin.settings.customMenu.itemLabel", { n: y + 1 })), 1),
                      e("div", uT, [
                        y > 0 ? (d(), c("button", {
                          key: 0,
                          type: "button",
                          class: "rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-dark-700",
                          title: a(t)("admin.settings.customMenu.moveUp"),
                          onClick: (b) => mt(y, -1)
                        }, [...i[282] || (i[282] = [
                          e("svg", {
                            class: "h-4 w-4",
                            fill: "none",
                            viewBox: "0 0 24 24",
                            stroke: "currentColor",
                            "stroke-width": "2"
                          }, [
                            e("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              d: "M5 15l7-7 7 7"
                            })
                          ], -1)
                        ])], 8, mT)) : A("", !0),
                        y < na.value.length - 1 ? (d(), c("button", {
                          key: 1,
                          type: "button",
                          class: "rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-dark-700",
                          title: a(t)("admin.settings.customMenu.moveDown"),
                          onClick: (b) => mt(y, 1)
                        }, [...i[283] || (i[283] = [
                          e("svg", {
                            class: "h-4 w-4",
                            fill: "none",
                            viewBox: "0 0 24 24",
                            stroke: "currentColor",
                            "stroke-width": "2"
                          }, [
                            e("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              d: "M19 9l-7 7-7-7"
                            })
                          ], -1)
                        ])], 8, _T)) : A("", !0),
                        e("button", {
                          type: "button",
                          class: "rounded p-1 text-red-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20",
                          title: a(t)("admin.settings.customMenu.remove"),
                          onClick: (b) => le(o.index)
                        }, [...i[284] || (i[284] = [
                          e("svg", {
                            class: "h-4 w-4",
                            fill: "none",
                            viewBox: "0 0 24 24",
                            stroke: "currentColor",
                            "stroke-width": "2"
                          }, [
                            e("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            })
                          ], -1)
                        ])], 8, pT)
                      ])
                    ]),
                    e("div", gT, [
                      e("div", null, [
                        e("label", yT, n(a(t)("admin.settings.customMenu.name")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": (b) => o.item.label = b,
                          type: "text",
                          class: "input text-sm",
                          placeholder: a(t)("admin.settings.customMenu.namePlaceholder")
                        }, null, 8, bT), [
                          [k, o.item.label]
                        ])
                      ]),
                      e("div", null, [
                        e("label", hT, n(a(t)("admin.settings.customMenu.visibility")), 1),
                        g(e("select", {
                          "onUpdate:modelValue": (b) => o.item.visibility = b,
                          class: "input text-sm",
                          "data-testid": `custom-menu-visibility-${o.index}`
                        }, [
                          e("option", fT, n(a(t)("admin.settings.customMenu.visibilityUser")), 1),
                          e("option", kT, n(a(t)("admin.settings.customMenu.visibilityAdmin")), 1),
                          e("option", vT, n(a(t)("admin.settings.customMenu.visibilityAll")), 1)
                        ], 8, xT), [
                          [vt, o.item.visibility]
                        ])
                      ]),
                      e("div", null, [
                        e("label", wT, n(a(t)("admin.settings.customMenu.placement")), 1),
                        g(e("select", {
                          "onUpdate:modelValue": (b) => o.item.placement = b,
                          class: "input text-sm",
                          "data-testid": `custom-menu-placement-${o.index}`
                        }, [
                          e("option", ST, n(a(t)("admin.settings.customMenu.placementSidebar")), 1),
                          e("option", AT, n(a(t)("admin.settings.customMenu.placementHeader")), 1),
                          e("option", TT, n(a(t)("admin.settings.customMenu.placementBoth")), 1)
                        ], 8, CT), [
                          [vt, o.item.placement]
                        ])
                      ]),
                      e("div", ET, [
                        e("label", UT, n(a(t)("admin.settings.customMenu.url")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": (b) => o.item.url = b,
                          type: "url",
                          class: "input font-mono text-sm",
                          placeholder: a(t)("admin.settings.customMenu.urlPlaceholder")
                        }, null, 8, VT), [
                          [k, o.item.url]
                        ])
                      ]),
                      e("label", PT, [
                        g(e("input", {
                          "onUpdate:modelValue": (b) => o.item.hide_open_button = b,
                          type: "checkbox",
                          class: "mt-1 h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500",
                          "data-testid": "custom-menu-hide-open-button"
                        }, null, 8, $T), [
                          [tt, o.item.hide_open_button]
                        ]),
                        e("span", null, [
                          e("span", RT, n(a(t)("admin.settings.customMenu.hideOpenButton")), 1),
                          e("span", LT, n(a(t)("admin.settings.customMenu.hideOpenButtonHint")), 1)
                        ])
                      ]),
                      e("div", MT, [
                        e("label", DT, n(a(t)("admin.settings.customMenu.iconSvg")), 1),
                        w(Wi, {
                          modelValue: o.item.icon_svg,
                          "onUpdate:modelValue": (b) => o.item.icon_svg = b
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ])
                    ])
                  ]))), 128)),
                  e("button", {
                    type: "button",
                    class: "flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 py-3 text-sm text-gray-500 transition-colors hover:border-primary-400 hover:text-primary-600 dark:border-dark-600 dark:text-gray-400 dark:hover:border-primary-500 dark:hover:text-primary-400",
                    onClick: S
                  }, [
                    i[285] || (i[285] = e("svg", {
                      class: "h-4 w-4",
                      fill: "none",
                      viewBox: "0 0 24 24",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      e("path", {
                        "stroke-linecap": "round",
                        "stroke-linejoin": "round",
                        d: "M12 4v16m8-8H4"
                      })
                    ], -1)),
                    q(" " + n(a(t)("admin.settings.customMenu.add")), 1)
                  ])
                ])
              ])
            ]),
            _: 1
          }, 512), [
            [lt, M.value === "general"]
          ]),
          g(w(Rg, null, {
            default: Me(() => [
              e("div", OT, [
                e("div", IT, [
                  e("div", zT, [
                    e("div", null, [
                      e("h2", NT, n(R("登录条款确认", "Login agreement")), 1),
                      e("p", FT, n(R(
                        "控制登录页是否要求用户先阅读并同意服务条款、隐私政策或其他 Markdown 文档。",
                        "Control whether the login page requires users to accept Markdown policy documents first."
                      )), 1)
                    ]),
                    e("div", HT, [
                      e("span", BT, n(s.login_agreement_enabled ? R("已启用", "Enabled") : R("未启用", "Disabled")), 1),
                      w(j, {
                        modelValue: s.login_agreement_enabled,
                        "onUpdate:modelValue": i[182] || (i[182] = (o) => s.login_agreement_enabled = o)
                      }, null, 8, ["modelValue"])
                    ])
                  ])
                ]),
                e("div", jT, [
                  e("div", qT, [
                    e("div", null, [
                      e("label", KT, n(R("展示形式", "Display mode")), 1),
                      e("div", WT, [
                        e("button", {
                          type: "button",
                          class: me([
                            "inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition",
                            s.login_agreement_mode === "modal" ? "bg-white text-primary-700 shadow-sm dark:bg-dark-800 dark:text-primary-300" : "text-gray-600 hover:text-gray-900 dark:text-dark-300 dark:hover:text-white"
                          ]),
                          onClick: i[183] || (i[183] = (o) => s.login_agreement_mode = "modal")
                        }, [
                          w(ve, {
                            name: "shield",
                            size: "sm"
                          }),
                          q(" " + n(R("弹窗", "Modal")), 1)
                        ], 2),
                        e("button", {
                          type: "button",
                          class: me([
                            "inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition",
                            s.login_agreement_mode === "checkbox" ? "bg-white text-primary-700 shadow-sm dark:bg-dark-800 dark:text-primary-300" : "text-gray-600 hover:text-gray-900 dark:text-dark-300 dark:hover:text-white"
                          ]),
                          onClick: i[184] || (i[184] = (o) => s.login_agreement_mode = "checkbox")
                        }, [
                          w(ve, {
                            name: "checkCircle",
                            size: "sm"
                          }),
                          q(" " + n(R("复选框", "Checkbox")), 1)
                        ], 2)
                      ]),
                      e("p", GT, n(s.login_agreement_mode === "checkbox" ? R("复选框会显示在登录按钮下方，未勾选前所有登录入口禁用。", "The checkbox appears below the login button and gates all login actions.") : R("弹窗会在登录页打开，用户拒绝后所有登录入口保持禁用。", "The modal opens on the login page and gates all login actions until accepted.")), 1)
                    ]),
                    e("div", null, [
                      e("label", YT, n(R("条款更新日期", "Updated date")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[185] || (i[185] = (o) => s.login_agreement_updated_at = o),
                        type: "date",
                        class: "input"
                      }, null, 512), [
                        [k, s.login_agreement_updated_at]
                      ]),
                      e("p", QT, n(R("日期或文档内容变化后，用户需要重新同意。", "Changing the date or content requires fresh consent.")), 1)
                    ])
                  ]),
                  e("div", null, [
                    e("div", XT, [
                      e("div", null, [
                        e("h3", JT, n(R("协议文档", "Agreement documents")), 1),
                        e("p", ZT, n(R(
                          "文档名称可自定义，内容按 Markdown 保存。可参考：服务条款、使用政策、支持的国家和地区、服务特定条款。",
                          "Document titles are customizable and content is saved as Markdown."
                        )), 1)
                      ]),
                      e("button", {
                        type: "button",
                        class: "btn btn-primary btn-sm inline-flex items-center gap-1.5",
                        onClick: ze
                      }, [
                        w(ve, {
                          name: "plus",
                          size: "sm"
                        }),
                        q(" " + n(R("添加文档", "Add document")), 1)
                      ])
                    ]),
                    e("div", eE, [
                      (d(!0), c(K, null, ee(s.login_agreement_documents, (o, y) => (d(), c("div", {
                        key: o.id || y,
                        class: "rounded-lg border border-gray-200 bg-white p-4 dark:border-dark-700 dark:bg-dark-800/60"
                      }, [
                        e("div", tE, [
                          e("div", aE, [
                            e("span", nE, [
                              w(ve, {
                                name: y === 1 ? "shield" : y === 2 ? "globe" : y === 3 ? "cog" : "document",
                                size: "sm"
                              }, null, 8, ["name"])
                            ]),
                            e("div", sE, [
                              e("p", iE, n(o.title || R("未命名文档", "Untitled document")), 1),
                              e("p", oE, n(Cn(o, y)), 1)
                            ])
                          ]),
                          e("button", {
                            type: "button",
                            class: "rounded-md p-2 text-red-400 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-red-900/20",
                            disabled: s.login_agreement_enabled && s.login_agreement_documents.length <= 1,
                            onClick: (b) => ua(y)
                          }, [
                            w(ve, {
                              name: "trash",
                              size: "sm"
                            })
                          ], 8, lE)
                        ]),
                        e("div", rE, [
                          e("div", null, [
                            e("label", dE, n(R("文档名称", "Document title")), 1),
                            g(e("input", {
                              "onUpdate:modelValue": (b) => o.title = b,
                              type: "text",
                              class: "input text-sm",
                              placeholder: R("例如：服务条款", "Example: Terms of Service")
                            }, null, 8, cE), [
                              [k, o.title]
                            ])
                          ]),
                          e("div", null, [
                            e("label", uE, n(R("路由标识", "Route slug")), 1),
                            e("div", mE, [
                              i[286] || (i[286] = e("span", { class: "inline-flex flex-shrink-0 items-center border-r border-gray-200 bg-gray-50 px-3 text-sm text-gray-500 dark:border-dark-700 dark:bg-dark-800 dark:text-dark-400" }, " /legal/ ", -1)),
                              g(e("input", {
                                "onUpdate:modelValue": (b) => o.id = b,
                                type: "text",
                                class: "min-w-0 flex-1 border-0 bg-transparent px-3 py-2 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:ring-0 dark:text-white dark:placeholder:text-dark-500",
                                placeholder: "usage-policy"
                              }, null, 8, _E), [
                                [k, o.id]
                              ])
                            ])
                          ])
                        ]),
                        e("div", pE, [
                          e("label", gE, n(R("Markdown 内容", "Markdown content")), 1),
                          g(e("textarea", {
                            "onUpdate:modelValue": (b) => o.content_md = b,
                            rows: "8",
                            class: "input font-mono text-sm",
                            placeholder: R("在这里填写正式 Markdown 内容。", "Write the final Markdown content here.")
                          }, null, 8, yE), [
                            [k, o.content_md]
                          ])
                        ])
                      ]))), 128))
                    ])
                  ])
                ])
              ])
            ]),
            _: 1
          }, 512), [
            [lt, M.value === "agreement"]
          ]),
          g(w(Og, null, {
            default: Me(() => [
              e("div", bE, [
                e("div", hE, [
                  e("h2", xE, n(a(t)("admin.settings.features.channelMonitor.title")), 1),
                  e("p", fE, n(a(t)("admin.settings.features.channelMonitor.description")), 1),
                  e("p", kE, [
                    w(m, {
                      to: "/admin/channels/monitor",
                      class: "inline-flex items-center gap-1 text-primary-600 hover:underline dark:text-primary-400"
                    }, {
                      default: Me(() => [
                        q(n(a(t)("admin.settings.features.channelMonitor.configureLink")) + " ", 1),
                        i[287] || (i[287] = e("span", { "aria-hidden": "true" }, "→", -1))
                      ]),
                      _: 1
                    })
                  ])
                ]),
                e("div", vE, [
                  e("div", wE, [
                    e("div", null, [
                      e("label", CE, n(a(t)("admin.settings.features.channelMonitor.enabled")), 1),
                      e("p", SE, n(a(t)("admin.settings.features.channelMonitor.enabledHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.channel_monitor_enabled,
                      "onUpdate:modelValue": i[186] || (i[186] = (o) => s.channel_monitor_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", AE, [
                    e("div", TE, [
                      e("p", EE, n(a(t)("admin.settings.features.channelMonitor.publicStatusEnabled")), 1),
                      e("p", UE, n(a(t)("admin.settings.features.channelMonitor.publicStatusEnabledHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.public_channel_status_enabled,
                      "onUpdate:modelValue": i[187] || (i[187] = (o) => s.public_channel_status_enabled = o),
                      "data-testid": "public-channel-status-toggle"
                    }, null, 8, ["modelValue"])
                  ]),
                  s.channel_monitor_enabled ? (d(), c("div", VE, [
                    e("div", null, [
                      e("label", PE, [
                        q(n(a(t)("admin.settings.features.channelMonitor.defaultInterval")) + " ", 1),
                        i[288] || (i[288] = e("span", { class: "text-red-500" }, "*", -1))
                      ]),
                      g(e("input", {
                        "onUpdate:modelValue": i[188] || (i[188] = (o) => s.channel_monitor_default_interval_seconds = o),
                        type: "number",
                        min: "15",
                        max: "3600",
                        class: "input"
                      }, null, 512), [
                        [
                          k,
                          s.channel_monitor_default_interval_seconds,
                          void 0,
                          { number: !0 }
                        ]
                      ]),
                      e("p", $E, n(a(t)("admin.settings.features.channelMonitor.defaultIntervalHint")), 1)
                    ]),
                    e("div", RE, [
                      e("div", LE, [
                        e("p", ME, n(a(t)("admin.settings.features.channelMonitor.showQuota")), 1),
                        e("p", DE, n(a(t)("admin.settings.features.channelMonitor.showQuotaHint")), 1)
                      ]),
                      w(j, {
                        modelValue: s.channel_monitor_show_quota,
                        "onUpdate:modelValue": i[189] || (i[189] = (o) => s.channel_monitor_show_quota = o)
                      }, null, 8, ["modelValue"])
                    ])
                  ])) : A("", !0)
                ])
              ]),
              e("div", OE, [
                e("div", IE, [
                  e("h2", zE, n(a(t)("admin.settings.features.availableChannels.title")), 1),
                  e("p", NE, n(a(t)("admin.settings.features.availableChannels.description")), 1),
                  e("p", FE, [
                    w(m, {
                      to: "/admin/channels/pricing",
                      class: "inline-flex items-center gap-1 text-primary-600 hover:underline dark:text-primary-400"
                    }, {
                      default: Me(() => [
                        q(n(a(t)("admin.settings.features.availableChannels.configureLink")) + " ", 1),
                        i[289] || (i[289] = e("span", { "aria-hidden": "true" }, "→", -1))
                      ]),
                      _: 1
                    })
                  ])
                ]),
                e("div", HE, [
                  e("div", BE, [
                    e("div", null, [
                      e("label", jE, n(a(t)("admin.settings.features.availableChannels.enabled")), 1),
                      e("p", qE, n(a(t)("admin.settings.features.availableChannels.enabledHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.available_channels_enabled,
                      "onUpdate:modelValue": i[190] || (i[190] = (o) => s.available_channels_enabled = o)
                    }, null, 8, ["modelValue"])
                  ])
                ])
              ]),
              e("div", KE, [
                e("div", WE, [
                  e("h2", GE, n(a(t)("admin.settings.features.modelPlaza.title")), 1),
                  e("p", YE, n(a(t)("admin.settings.features.modelPlaza.description")), 1)
                ]),
                e("div", QE, [
                  e("div", XE, [
                    e("div", null, [
                      e("label", JE, n(a(t)("admin.settings.features.modelPlaza.enabled")), 1),
                      e("p", ZE, n(a(t)("admin.settings.features.modelPlaza.enabledHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.model_plaza_enabled,
                      "onUpdate:modelValue": i[191] || (i[191] = (o) => s.model_plaza_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  s.model_plaza_enabled ? (d(), c("div", eU, [
                    e("div", null, [
                      e("label", tU, n(a(t)("admin.settings.features.modelPlaza.requireAuth")), 1),
                      e("p", aU, n(a(t)("admin.settings.features.modelPlaza.requireAuthHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.model_plaza_require_auth,
                      "onUpdate:modelValue": i[192] || (i[192] = (o) => s.model_plaza_require_auth = o)
                    }, null, 8, ["modelValue"])
                  ])) : A("", !0),
                  s.model_plaza_enabled ? (d(), c("div", nU, [
                    e("label", sU, n(a(t)("admin.settings.features.modelPlaza.priceDescription")), 1),
                    e("p", iU, n(a(t)("admin.settings.features.modelPlaza.priceDescriptionHint")), 1),
                    g(e("textarea", {
                      "onUpdate:modelValue": i[193] || (i[193] = (o) => s.model_plaza_description = o),
                      rows: "6",
                      class: "input font-mono text-sm"
                    }, null, 512), [
                      [k, s.model_plaza_description]
                    ])
                  ])) : A("", !0)
                ])
              ]),
              e("div", oU, [
                e("div", lU, [
                  e("h2", rU, n(a(t)("admin.settings.features.riskControl.title")), 1),
                  e("p", dU, n(a(t)("admin.settings.features.riskControl.description")), 1),
                  e("p", cU, [
                    w(m, {
                      to: "/admin/risk-control",
                      class: "inline-flex items-center gap-1 text-primary-600 hover:underline dark:text-primary-400"
                    }, {
                      default: Me(() => [
                        q(n(a(t)("admin.settings.features.riskControl.configureLink")) + " ", 1),
                        i[290] || (i[290] = e("span", { "aria-hidden": "true" }, "→", -1))
                      ]),
                      _: 1
                    })
                  ])
                ]),
                e("div", uU, [
                  e("div", mU, [
                    e("div", null, [
                      e("label", _U, n(a(t)("admin.settings.features.riskControl.enabled")), 1),
                      e("p", pU, n(a(t)("admin.settings.features.riskControl.enabledHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.risk_control_enabled,
                      "onUpdate:modelValue": i[194] || (i[194] = (o) => s.risk_control_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  e("div", gU, [
                    e("div", null, [
                      e("label", yU, n(a(t)("admin.settings.features.riskControl.cyberSessionBlock")), 1),
                      e("p", bU, n(a(t)("admin.settings.features.riskControl.cyberSessionBlockHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.cyber_session_block_enabled,
                      "onUpdate:modelValue": i[195] || (i[195] = (o) => s.cyber_session_block_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  s.cyber_session_block_enabled ? (d(), c("div", hU, [
                    e("label", xU, [
                      q(n(a(t)("admin.settings.features.riskControl.cyberSessionBlockTTL")) + " ", 1),
                      i[291] || (i[291] = e("span", { class: "text-red-500" }, "*", -1))
                    ]),
                    g(e("input", {
                      "onUpdate:modelValue": i[196] || (i[196] = (o) => s.cyber_session_block_ttl_seconds = o),
                      type: "number",
                      min: "1",
                      class: "input"
                    }, null, 512), [
                      [
                        k,
                        s.cyber_session_block_ttl_seconds,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])) : A("", !0)
                ])
              ])
            ]),
            _: 1
          }, 512), [
            [lt, M.value === "features"]
          ]),
          g(w(Fg, null, {
            default: Me(() => [
              e("div", fU, [
                e("div", kU, [
                  e("h2", vU, n(a(t)("admin.settings.payment.title")), 1),
                  e("p", wU, [
                    q(n(a(t)("admin.settings.payment.description")) + " ", 1),
                    e("a", {
                      href: T.value,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      class: "ml-2 inline-flex items-center text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                    }, [
                      i[292] || (i[292] = e("svg", {
                        class: "mr-0.5 h-3.5 w-3.5",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24"
                      }, [
                        e("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        })
                      ], -1)),
                      q(" " + n(a(t)("admin.settings.payment.configGuide")), 1)
                    ], 8, CU)
                  ])
                ]),
                e("div", SU, [
                  e("div", AU, [
                    e("div", null, [
                      e("label", TU, n(a(t)("admin.settings.payment.enabled")), 1),
                      e("p", EU, n(a(t)("admin.settings.payment.enabledHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.payment_enabled,
                      "onUpdate:modelValue": i[197] || (i[197] = (o) => s.payment_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  s.payment_enabled ? (d(), c(K, { key: 0 }, [
                    e("div", UU, [
                      e("div", null, [
                        e("label", VU, n(a(t)("admin.settings.payment.productNamePrefix")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[198] || (i[198] = (o) => s.payment_product_name_prefix = o),
                          type: "text",
                          class: "input",
                          placeholder: "Sub2API"
                        }, null, 512), [
                          [k, s.payment_product_name_prefix]
                        ])
                      ]),
                      e("div", null, [
                        e("label", PU, n(a(t)("admin.settings.payment.productNameSuffix")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[199] || (i[199] = (o) => s.payment_product_name_suffix = o),
                          type: "text",
                          class: "input",
                          placeholder: "CNY"
                        }, null, 512), [
                          [k, s.payment_product_name_suffix]
                        ])
                      ]),
                      e("div", null, [
                        e("label", $U, n(a(t)("admin.settings.payment.preview")), 1),
                        e("div", RU, n((s.payment_product_name_prefix || "Sub2API") + " 100 " + (s.payment_product_name_suffix || "CNY")), 1)
                      ])
                    ]),
                    e("div", LU, [
                      e("div", null, [
                        e("label", MU, n(a(t)("admin.settings.payment.minAmount")), 1),
                        e("input", {
                          value: s.payment_min_amount || "",
                          onInput: i[200] || (i[200] = (o) => s.payment_min_amount = parseFloat(
                            o.target.value
                          ) || 0),
                          type: "number",
                          step: "0.01",
                          min: "0",
                          class: "input",
                          placeholder: a(t)("admin.settings.payment.noLimit")
                        }, null, 40, DU)
                      ]),
                      e("div", null, [
                        e("label", OU, n(a(t)("admin.settings.payment.maxAmount")), 1),
                        e("input", {
                          value: s.payment_max_amount || "",
                          onInput: i[201] || (i[201] = (o) => s.payment_max_amount = parseFloat(
                            o.target.value
                          ) || 0),
                          type: "number",
                          step: "0.01",
                          min: "0",
                          class: "input",
                          placeholder: a(t)("admin.settings.payment.noLimit")
                        }, null, 40, IU)
                      ]),
                      e("div", null, [
                        e("label", zU, n(a(t)("admin.settings.payment.dailyLimit")), 1),
                        e("input", {
                          value: s.payment_daily_limit || "",
                          onInput: i[202] || (i[202] = (o) => s.payment_daily_limit = parseFloat(
                            o.target.value
                          ) || 0),
                          type: "number",
                          step: "0.01",
                          min: "0",
                          class: "input",
                          placeholder: a(t)("admin.settings.payment.noLimit")
                        }, null, 40, NU)
                      ]),
                      e("div", null, [
                        e("label", FU, n(a(t)("admin.settings.payment.balanceRechargeMultiplier")), 1),
                        e("input", {
                          value: s.payment_balance_recharge_multiplier || "",
                          onInput: i[203] || (i[203] = (o) => s.payment_balance_recharge_multiplier = parseFloat(
                            o.target.value
                          ) || 1),
                          type: "number",
                          step: "0.01",
                          min: "0.01",
                          class: "input"
                        }, null, 40, HU),
                        e("p", BU, n(a(t)(
                          "admin.settings.payment.balanceRechargeMultiplierHint"
                        )), 1),
                        e("p", jU, n(a(t)("admin.settings.payment.balanceRechargePreview", {
                          usd: (Number(s.payment_balance_recharge_multiplier) || 1).toFixed(2)
                        })), 1)
                      ]),
                      e("div", null, [
                        e("label", qU, n(a(t)("admin.settings.payment.subscriptionUsdToCnyRate")), 1),
                        e("input", {
                          value: s.payment_subscription_usd_to_cny_rate || "",
                          onInput: i[204] || (i[204] = (o) => s.payment_subscription_usd_to_cny_rate = parseFloat(
                            o.target.value
                          ) || 0),
                          type: "number",
                          step: "0.01",
                          min: "0",
                          class: "input",
                          placeholder: a(t)(
                            "admin.settings.payment.subscriptionUsdToCnyRateDisabled"
                          )
                        }, null, 40, KU),
                        e("p", WU, n(a(t)("admin.settings.payment.subscriptionUsdToCnyRateHint")), 1)
                      ]),
                      e("div", null, [
                        e("label", GU, n(a(t)("admin.settings.payment.rechargeFeeRate")), 1),
                        e("div", YU, [
                          e("input", {
                            value: s.payment_recharge_fee_rate ?? "",
                            onInput: i[205] || (i[205] = (o) => s.payment_recharge_fee_rate = Math.min(
                              100,
                              Math.max(
                                0,
                                Math.round(
                                  parseFloat(
                                    o.target.value || "0"
                                  ) * 100
                                ) / 100
                              )
                            )),
                            type: "number",
                            step: "0.01",
                            min: "0",
                            max: "100",
                            class: "input pr-8"
                          }, null, 40, QU),
                          i[293] || (i[293] = e("span", { class: "pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400" }, "%", -1))
                        ]),
                        e("p", XU, n(a(t)("admin.settings.payment.rechargeFeeRateHint")), 1),
                        (Number(s.payment_recharge_fee_rate) || 0) > 0 ? (d(), c("p", JU, n(a(t)("admin.settings.payment.rechargeFeePreview", {
                          fee: (Number(s.payment_recharge_fee_rate) || 0).toFixed(2)
                        })), 1)) : A("", !0)
                      ]),
                      e("div", null, [
                        e("label", ZU, [
                          q(n(a(t)("admin.settings.payment.orderTimeout")) + " ", 1),
                          i[294] || (i[294] = e("span", { class: "text-red-500" }, "*", -1))
                        ]),
                        g(e("input", {
                          "onUpdate:modelValue": i[206] || (i[206] = (o) => s.payment_order_timeout_minutes = o),
                          type: "number",
                          min: "1",
                          class: "input",
                          required: ""
                        }, null, 512), [
                          [
                            k,
                            s.payment_order_timeout_minutes,
                            void 0,
                            { number: !0 }
                          ]
                        ]),
                        e("p", eV, n(a(t)("admin.settings.payment.orderTimeoutHint")), 1)
                      ])
                    ]),
                    e("div", tV, [
                      e("div", aV, [
                        e("label", nV, n(a(t)("admin.settings.payment.maxPendingOrders")), 1),
                        g(e("input", {
                          "onUpdate:modelValue": i[207] || (i[207] = (o) => s.payment_max_pending_orders = o),
                          type: "number",
                          min: "1",
                          class: "input"
                        }, null, 512), [
                          [
                            k,
                            s.payment_max_pending_orders,
                            void 0,
                            { number: !0 }
                          ]
                        ])
                      ]),
                      e("div", null, [
                        e("label", sV, n(a(t)("admin.settings.payment.loadBalanceStrategy")), 1),
                        w(Ye, {
                          modelValue: s.payment_load_balance_strategy,
                          "onUpdate:modelValue": i[208] || (i[208] = (o) => s.payment_load_balance_strategy = o),
                          options: Pl.value,
                          class: "w-40"
                        }, null, 8, ["modelValue", "options"])
                      ]),
                      e("div", null, [
                        e("label", iV, n(a(t)("admin.settings.payment.cancelRateLimit")), 1),
                        e("div", oV, [
                          e("button", {
                            type: "button",
                            class: me([
                              "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
                              s.payment_cancel_rate_limit_enabled ? "bg-primary-500" : "bg-gray-300 dark:bg-dark-600"
                            ]),
                            onClick: i[209] || (i[209] = (o) => s.payment_cancel_rate_limit_enabled = !s.payment_cancel_rate_limit_enabled)
                          }, [
                            e("span", {
                              class: me([
                                "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                                s.payment_cancel_rate_limit_enabled ? "translate-x-5" : "translate-x-0"
                              ])
                            }, null, 2)
                          ], 2),
                          w(Ye, {
                            modelValue: s.payment_cancel_rate_limit_window_mode,
                            "onUpdate:modelValue": i[210] || (i[210] = (o) => s.payment_cancel_rate_limit_window_mode = o),
                            options: Rl.value,
                            class: "w-24",
                            disabled: !s.payment_cancel_rate_limit_enabled
                          }, null, 8, ["modelValue", "options", "disabled"]),
                          e("span", {
                            class: me([
                              "text-sm whitespace-nowrap",
                              s.payment_cancel_rate_limit_enabled ? "text-gray-700 dark:text-gray-300" : "text-gray-400 dark:text-gray-600"
                            ])
                          }, n(a(t)("admin.settings.payment.cancelRateLimitEvery")), 3),
                          g(e("input", {
                            "onUpdate:modelValue": i[211] || (i[211] = (o) => s.payment_cancel_rate_limit_window = o),
                            type: "number",
                            min: "1",
                            required: "",
                            class: "input w-14 text-center",
                            disabled: !s.payment_cancel_rate_limit_enabled
                          }, null, 8, lV), [
                            [
                              k,
                              s.payment_cancel_rate_limit_window,
                              void 0,
                              { number: !0 }
                            ]
                          ]),
                          w(Ye, {
                            modelValue: s.payment_cancel_rate_limit_unit,
                            "onUpdate:modelValue": i[212] || (i[212] = (o) => s.payment_cancel_rate_limit_unit = o),
                            options: $l.value,
                            class: "w-28",
                            disabled: !s.payment_cancel_rate_limit_enabled
                          }, null, 8, ["modelValue", "options", "disabled"]),
                          e("span", {
                            class: me([
                              "text-sm whitespace-nowrap",
                              s.payment_cancel_rate_limit_enabled ? "text-gray-700 dark:text-gray-300" : "text-gray-400 dark:text-gray-600"
                            ])
                          }, n(a(t)("admin.settings.payment.cancelRateLimitAllowMax")), 3),
                          g(e("input", {
                            "onUpdate:modelValue": i[213] || (i[213] = (o) => s.payment_cancel_rate_limit_max = o),
                            type: "number",
                            min: "1",
                            required: "",
                            class: "input w-14 text-center",
                            disabled: !s.payment_cancel_rate_limit_enabled
                          }, null, 8, rV), [
                            [
                              k,
                              s.payment_cancel_rate_limit_max,
                              void 0,
                              { number: !0 }
                            ]
                          ]),
                          e("span", {
                            class: me([
                              "text-sm whitespace-nowrap",
                              s.payment_cancel_rate_limit_enabled ? "text-gray-700 dark:text-gray-300" : "text-gray-400 dark:text-gray-600"
                            ])
                          }, n(a(t)("admin.settings.payment.cancelRateLimitTimes")), 3)
                        ])
                      ]),
                      e("div", null, [
                        e("label", dV, n(a(t)("admin.settings.payment.alipayForceQRCode")), 1),
                        e("div", cV, [
                          e("button", {
                            type: "button",
                            class: me([
                              "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
                              s.payment_alipay_force_qrcode ? "bg-primary-500" : "bg-gray-300 dark:bg-dark-600"
                            ]),
                            onClick: i[214] || (i[214] = (o) => s.payment_alipay_force_qrcode = !s.payment_alipay_force_qrcode)
                          }, [
                            e("span", {
                              class: me([
                                "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                                s.payment_alipay_force_qrcode ? "translate-x-5" : "translate-x-0"
                              ])
                            }, null, 2)
                          ], 2),
                          e("span", uV, n(a(t)("admin.settings.payment.alipayForceQRCodeHint")), 1)
                        ])
                      ]),
                      e("div", null, [
                        e("label", mV, n(a(t)("admin.settings.payment.alipayMobilePrecreateDeepLink")), 1),
                        e("div", _V, [
                          e("button", {
                            type: "button",
                            class: me([
                              "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
                              s.payment_alipay_mobile_precreate_deep_link ? "bg-primary-500" : "bg-gray-300 dark:bg-dark-600"
                            ]),
                            onClick: i[215] || (i[215] = (o) => s.payment_alipay_mobile_precreate_deep_link = !s.payment_alipay_mobile_precreate_deep_link)
                          }, [
                            e("span", {
                              class: me([
                                "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                                s.payment_alipay_mobile_precreate_deep_link ? "translate-x-5" : "translate-x-0"
                              ])
                            }, null, 2)
                          ], 2),
                          e("span", pV, n(a(t)("admin.settings.payment.alipayMobilePrecreateDeepLinkHint")), 1)
                        ])
                      ])
                    ]),
                    e("div", null, [
                      e("label", gV, n(a(t)("admin.settings.payment.enabledPaymentTypes")), 1),
                      e("div", yV, [
                        (d(!0), c(K, null, ee(ps.value, (o) => (d(), c("button", {
                          key: o.value,
                          type: "button",
                          onClick: (y) => El(o.value),
                          class: me([
                            "rounded-lg border px-3 py-1.5 text-sm font-medium transition-all",
                            Al(o.value) ? "border-primary-500 bg-primary-500 text-white shadow-sm" : "border-gray-300 bg-white text-gray-600 hover:border-gray-400 hover:bg-gray-50 dark:border-dark-600 dark:bg-dark-800 dark:text-gray-300 dark:hover:border-dark-500"
                          ])
                        }, n(o.label), 11, bV))), 128))
                      ]),
                      e("p", hV, [
                        q(n(a(t)("admin.settings.payment.enabledPaymentTypesHint")) + " ", 1),
                        e("a", {
                          href: C.value,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          class: "ml-1 text-primary-500 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300"
                        }, [
                          q(n(a(t)("admin.settings.payment.findProvider")) + " ", 1),
                          i[295] || (i[295] = e("svg", {
                            class: "mb-0.5 ml-0.5 inline h-3 w-3",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24"
                          }, [
                            e("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            })
                          ], -1))
                        ], 8, xV)
                      ])
                    ]),
                    e("div", fV, [
                      e("div", null, [
                        e("label", kV, n(a(t)("admin.settings.payment.helpImage")), 1),
                        w(Zn, {
                          modelValue: s.payment_help_image_url,
                          "onUpdate:modelValue": i[216] || (i[216] = (o) => s.payment_help_image_url = o),
                          "upload-label": a(t)("admin.settings.site.uploadImage"),
                          "remove-label": a(t)("admin.settings.site.remove"),
                          placeholder: a(t)("admin.settings.payment.helpImagePlaceholder")
                        }, null, 8, ["modelValue", "upload-label", "remove-label", "placeholder"])
                      ]),
                      e("div", null, [
                        e("label", vV, n(a(t)("admin.settings.payment.helpText")), 1),
                        g(e("textarea", {
                          "onUpdate:modelValue": i[217] || (i[217] = (o) => s.payment_help_text = o),
                          rows: "3",
                          class: "input",
                          placeholder: a(t)("admin.settings.payment.helpTextPlaceholder")
                        }, null, 8, wV), [
                          [k, s.payment_help_text]
                        ])
                      ])
                    ])
                  ], 64)) : A("", !0)
                ])
              ]),
              s.payment_enabled ? (d(), rt(eg, {
                key: 0,
                modelValue: s.payment_recharge_bonus_tiers,
                "onUpdate:modelValue": i[218] || (i[218] = (o) => s.payment_recharge_bonus_tiers = o),
                mode: s.payment_recharge_bonus_mode,
                "onUpdate:mode": i[219] || (i[219] = (o) => s.payment_recharge_bonus_mode = o),
                notice: s.payment_recharge_bonus_notice,
                "onUpdate:notice": i[220] || (i[220] = (o) => s.payment_recharge_bonus_notice = o)
              }, null, 8, ["modelValue", "mode", "notice"])) : A("", !0),
              s.payment_enabled ? (d(), rt(Fr, {
                key: 1,
                providers: Fn.value,
                loading: gs.value,
                "can-create": Tl.value,
                "enabled-payment-types": s.payment_enabled_types,
                "all-payment-types": ps.value,
                "redirect-label": a(t)("admin.settings.payment.easypayRedirect"),
                onRefresh: Yt,
                onCreate: Ll,
                onEdit: Ml,
                onDelete: zl,
                onToggleField: Ol,
                onToggleType: Il,
                onReorder: Nl
              }, null, 8, ["providers", "loading", "can-create", "enabled-payment-types", "all-payment-types", "redirect-label"])) : A("", !0)
            ]),
            _: 1
          }, 512), [
            [lt, M.value === "payment"]
          ]),
          g(w(qg, null, {
            default: Me(() => [
              s.email_verify_enabled ? A("", !0) : (d(), c("div", CV, [
                e("div", SV, [
                  e("div", AV, [
                    w(ve, {
                      name: "mail",
                      size: "md",
                      class: "mt-0.5 flex-shrink-0 text-gray-400 dark:text-gray-500"
                    }),
                    e("div", null, [
                      e("h3", TV, n(a(t)("admin.settings.emailTabDisabledTitle")), 1),
                      e("p", EV, n(a(t)("admin.settings.emailTabDisabledHint")), 1)
                    ])
                  ])
                ])
              ])),
              s.email_verify_enabled ? (d(), c("div", UV, [
                e("div", VV, [
                  e("div", null, [
                    e("h2", PV, n(a(t)("admin.settings.smtp.title")), 1),
                    e("p", $V, n(a(t)("admin.settings.smtp.description")), 1)
                  ]),
                  e("button", {
                    type: "button",
                    onClick: jo,
                    disabled: J.value || he.value,
                    class: "btn btn-secondary btn-sm"
                  }, [
                    J.value ? (d(), c("svg", LV, [...i[296] || (i[296] = [
                      e("circle", {
                        class: "opacity-25",
                        cx: "12",
                        cy: "12",
                        r: "10",
                        stroke: "currentColor",
                        "stroke-width": "4"
                      }, null, -1),
                      e("path", {
                        class: "opacity-75",
                        fill: "currentColor",
                        d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      }, null, -1)
                    ])])) : A("", !0),
                    q(" " + n(J.value ? a(t)("admin.settings.smtp.testing") : a(t)("admin.settings.smtp.testConnection")), 1)
                  ], 8, RV)
                ]),
                e("div", MV, [
                  e("div", DV, [
                    e("div", null, [
                      e("label", OV, n(a(t)("admin.settings.smtp.host")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[221] || (i[221] = (o) => s.smtp_host = o),
                        type: "text",
                        class: "input",
                        placeholder: a(t)("admin.settings.smtp.hostPlaceholder")
                      }, null, 8, IV), [
                        [k, s.smtp_host]
                      ])
                    ]),
                    e("div", null, [
                      e("label", zV, n(a(t)("admin.settings.smtp.port")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[222] || (i[222] = (o) => s.smtp_port = o),
                        type: "number",
                        min: "1",
                        max: "65535",
                        class: "input",
                        placeholder: a(t)("admin.settings.smtp.portPlaceholder")
                      }, null, 8, NV), [
                        [
                          k,
                          s.smtp_port,
                          void 0,
                          { number: !0 }
                        ]
                      ])
                    ]),
                    e("div", null, [
                      e("label", FV, n(a(t)("admin.settings.smtp.username")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[223] || (i[223] = (o) => s.smtp_username = o),
                        type: "text",
                        class: "input",
                        placeholder: a(t)("admin.settings.smtp.usernamePlaceholder")
                      }, null, 8, HV), [
                        [k, s.smtp_username]
                      ])
                    ]),
                    e("div", null, [
                      e("label", BV, n(a(t)("admin.settings.smtp.password")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[224] || (i[224] = (o) => s.smtp_password = o),
                        type: "password",
                        class: "input",
                        autocomplete: "new-password",
                        autocapitalize: "off",
                        spellcheck: "false",
                        onKeydown: i[225] || (i[225] = (o) => re.value = !0),
                        onPaste: i[226] || (i[226] = (o) => re.value = !0),
                        placeholder: s.smtp_password_configured ? a(t)("admin.settings.smtp.passwordConfiguredPlaceholder") : a(t)("admin.settings.smtp.passwordPlaceholder")
                      }, null, 40, jV), [
                        [k, s.smtp_password]
                      ]),
                      e("p", qV, n(s.smtp_password_configured ? a(t)("admin.settings.smtp.passwordConfiguredHint") : a(t)("admin.settings.smtp.passwordHint")), 1)
                    ]),
                    e("div", null, [
                      e("label", KV, n(a(t)("admin.settings.smtp.fromEmail")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[227] || (i[227] = (o) => s.smtp_from_email = o),
                        type: "email",
                        class: "input",
                        placeholder: a(t)("admin.settings.smtp.fromEmailPlaceholder")
                      }, null, 8, WV), [
                        [k, s.smtp_from_email]
                      ])
                    ]),
                    e("div", null, [
                      e("label", GV, n(a(t)("admin.settings.smtp.fromName")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[228] || (i[228] = (o) => s.smtp_from_name = o),
                        type: "text",
                        class: "input",
                        placeholder: a(t)("admin.settings.smtp.fromNamePlaceholder")
                      }, null, 8, YV), [
                        [k, s.smtp_from_name]
                      ])
                    ])
                  ]),
                  e("div", QV, [
                    e("div", null, [
                      e("label", XV, n(a(t)("admin.settings.smtp.useTls")), 1),
                      e("p", JV, n(a(t)("admin.settings.smtp.useTlsHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.smtp_use_tls,
                      "onUpdate:modelValue": i[229] || (i[229] = (o) => s.smtp_use_tls = o)
                    }, null, 8, ["modelValue"])
                  ])
                ])
              ])) : A("", !0),
              s.email_verify_enabled ? (d(), c("div", ZV, [
                e("div", eP, [
                  e("h2", tP, n(a(t)("admin.settings.testEmail.title")), 1),
                  e("p", aP, n(a(t)("admin.settings.testEmail.description")), 1)
                ]),
                e("div", nP, [
                  e("div", sP, [
                    e("div", iP, [
                      e("label", oP, n(a(t)("admin.settings.testEmail.recipientEmail")), 1),
                      g(e("input", {
                        "onUpdate:modelValue": i[230] || (i[230] = (o) => se.value = o),
                        type: "email",
                        class: "input",
                        placeholder: a(t)("admin.settings.testEmail.recipientEmailPlaceholder")
                      }, null, 8, lP), [
                        [k, se.value]
                      ])
                    ]),
                    e("button", {
                      type: "button",
                      onClick: qo,
                      disabled: Z.value || !se.value || he.value,
                      class: "btn btn-secondary"
                    }, [
                      Z.value ? (d(), c("svg", dP, [...i[297] || (i[297] = [
                        e("circle", {
                          class: "opacity-25",
                          cx: "12",
                          cy: "12",
                          r: "10",
                          stroke: "currentColor",
                          "stroke-width": "4"
                        }, null, -1),
                        e("path", {
                          class: "opacity-75",
                          fill: "currentColor",
                          d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        }, null, -1)
                      ])])) : A("", !0),
                      q(" " + n(Z.value ? a(t)("admin.settings.testEmail.sending") : a(t)("admin.settings.testEmail.sendTestEmail")), 1)
                    ], 8, rP)
                  ])
                ])
              ])) : A("", !0),
              e("div", cP, [
                e("div", uP, [
                  e("h3", mP, n(a(t)("admin.settings.subscriptionExpiryNotify.title")), 1),
                  e("p", _P, n(a(t)("admin.settings.subscriptionExpiryNotify.description")), 1)
                ]),
                e("div", pP, [
                  e("div", gP, [
                    e("div", null, [
                      e("label", yP, n(a(t)("admin.settings.subscriptionExpiryNotify.enabled")), 1),
                      e("p", bP, n(a(t)("admin.settings.subscriptionExpiryNotify.enabledHint")), 1)
                    ]),
                    w(j, {
                      modelValue: s.subscription_expiry_notify_enabled,
                      "onUpdate:modelValue": i[231] || (i[231] = (o) => s.subscription_expiry_notify_enabled = o)
                    }, null, 8, ["modelValue"])
                  ])
                ])
              ]),
              w(fp),
              e("div", hP, [
                e("div", xP, [
                  e("h3", fP, n(a(t)("admin.settings.balanceNotify.title")), 1),
                  e("p", kP, n(a(t)("admin.settings.balanceNotify.description")), 1)
                ]),
                e("div", vP, [
                  e("div", wP, [
                    e("label", CP, n(a(t)("admin.settings.balanceNotify.enabled")), 1),
                    w(j, {
                      modelValue: s.balance_low_notify_enabled,
                      "onUpdate:modelValue": i[232] || (i[232] = (o) => s.balance_low_notify_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  s.balance_low_notify_enabled ? (d(), c("div", SP, [
                    e("label", AP, n(a(t)("admin.settings.balanceNotify.threshold")), 1),
                    e("div", TP, [
                      i[298] || (i[298] = e("span", { class: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" }, "$", -1)),
                      g(e("input", {
                        "onUpdate:modelValue": i[233] || (i[233] = (o) => s.balance_low_notify_threshold = o),
                        type: "number",
                        min: "0",
                        step: "0.01",
                        class: "input pl-7"
                      }, null, 512), [
                        [
                          k,
                          s.balance_low_notify_threshold,
                          void 0,
                          { number: !0 }
                        ]
                      ])
                    ]),
                    e("p", EP, n(a(t)("admin.settings.balanceNotify.thresholdHint")), 1)
                  ])) : A("", !0),
                  e("div", null, [
                    e("label", UP, n(a(t)("admin.settings.balanceNotify.rechargeUrl")), 1),
                    g(e("input", {
                      "onUpdate:modelValue": i[234] || (i[234] = (o) => s.balance_low_notify_recharge_url = o),
                      type: "url",
                      class: "input",
                      placeholder: a(Aa)
                    }, null, 8, VP), [
                      [k, s.balance_low_notify_recharge_url]
                    ]),
                    e("p", PP, n(a(t)("admin.settings.balanceNotify.rechargeUrlHint")), 1)
                  ])
                ])
              ]),
              e("div", $P, [
                e("div", RP, [
                  e("h3", LP, n(a(t)("admin.settings.quotaNotify.title")), 1),
                  e("p", MP, n(a(t)("admin.settings.quotaNotify.description")), 1)
                ]),
                e("div", DP, [
                  e("div", OP, [
                    e("label", IP, n(a(t)("admin.settings.quotaNotify.enabled")), 1),
                    w(j, {
                      modelValue: s.account_quota_notify_enabled,
                      "onUpdate:modelValue": i[235] || (i[235] = (o) => s.account_quota_notify_enabled = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  s.account_quota_notify_enabled ? (d(), c("div", zP, [
                    e("label", NP, n(a(t)("admin.settings.quotaNotify.emails")), 1),
                    e("div", FP, [
                      (d(!0), c(K, null, ee(s.account_quota_notify_emails || [], (o, y) => (d(), c("div", {
                        key: y,
                        class: "flex items-center gap-2"
                      }, [
                        e("label", HP, [
                          e("input", {
                            type: "checkbox",
                            checked: !o.disabled,
                            onChange: (b) => o.disabled = !o.disabled,
                            class: "sr-only peer"
                          }, null, 40, BP),
                          i[299] || (i[299] = e("div", { class: "w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:after:border-gray-500 peer-checked:bg-primary-600" }, null, -1))
                        ]),
                        g(e("input", {
                          "onUpdate:modelValue": (b) => o.email = b,
                          type: "email",
                          class: "input flex-1",
                          placeholder: a(t)("admin.settings.quotaNotify.emailPlaceholder")
                        }, null, 8, jP), [
                          [k, o.email]
                        ]),
                        e("button", {
                          onClick: (b) => s.account_quota_notify_emails.splice(y, 1),
                          class: "btn btn-secondary px-2",
                          type: "button"
                        }, [
                          w(ve, {
                            name: "x",
                            size: "xs",
                            class: "h-4 w-4"
                          })
                        ], 8, qP)
                      ]))), 128)),
                      e("button", {
                        onClick: us,
                        class: "btn btn-secondary btn-sm",
                        type: "button"
                      }, " + " + n(a(t)("admin.settings.quotaNotify.addEmail")), 1)
                    ]),
                    e("p", KP, n(a(t)("admin.settings.quotaNotify.emailsHint")), 1)
                  ])) : A("", !0)
                ])
              ])
            ]),
            _: 1
          }, 512), [
            [lt, M.value === "email"]
          ]),
          g(w(Gg, null, {
            default: Me(() => [
              w(U_)
            ]),
            _: 1
          }, 512), [
            [lt, M.value === "backup"]
          ]),
          g(e("div", WP, [
            X.value ? (d(), c("p", GP, n(X.value), 1)) : A("", !0),
            e("button", {
              type: "submit",
              "data-zero-one-settings-save": "true",
              disabled: te.value || he.value,
              class: "btn btn-primary"
            }, [
              te.value ? (d(), c("svg", QP, [...i[300] || (i[300] = [
                e("circle", {
                  class: "opacity-25",
                  cx: "12",
                  cy: "12",
                  r: "10",
                  stroke: "currentColor",
                  "stroke-width": "4"
                }, null, -1),
                e("path", {
                  class: "opacity-75",
                  fill: "currentColor",
                  d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                }, null, -1)
              ])])) : A("", !0),
              q(" " + n(te.value ? a(t)("admin.settings.saving") : a(t)("admin.settings.saveSettings")), 1)
            ], 8, YP)
          ], 512), [
            [lt, M.value !== "backup"]
          ])
        ], 32)),
        w(uc, {
          ref_key: "providerDialogRef",
          ref: hs,
          show: _n.value,
          saving: ys.value,
          editing: Pt.value,
          "all-key-options": gi.value,
          "enabled-key-options": yi.value,
          "all-payment-types": ps.value,
          "redirect-label": a(t)("admin.settings.payment.easypayRedirect"),
          onClose: i[236] || (i[236] = (o) => _n.value = !1),
          onSave: Dl
        }, null, 8, ["show", "saving", "editing", "all-key-options", "enabled-key-options", "all-payment-types", "redirect-label"]),
        w(Xl, {
          show: Hn.value,
          title: a(t)("admin.settings.payment.deleteProvider"),
          message: a(t)("admin.settings.payment.deleteProviderConfirm"),
          "confirm-text": a(t)("common.delete"),
          danger: "",
          onConfirm: Fl,
          onCancel: i[237] || (i[237] = (o) => Hn.value = !1)
        }, null, 8, ["show", "title", "message", "confirm-text"]),
        w(Js, { controller: a(E) }, null, 8, ["controller"])
      ]);
    };
  }
}), _$ = /* @__PURE__ */ pt(ZP, [["__scopeId", "data-v-f291033e"]]);
export {
  _$ as default
};
