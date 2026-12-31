import { d as ge, u as _e, r as y, w as me, o as Wt, a as vt, c as i, n as re, b as e, t as a, e as d, f as Ae, v as ut, g as U, F as X, h as de, i as M, j as Yt, k as Ta, l as j, m as n, p as ie, q as ve, s as J, x as Da, y as _t, _ as Me, z as ct, A as Re, B as pt, C as qa } from "./consolePage-BtOkTFO0.js";
import { SHOW_ACCOUNT_COST_KEY as jt } from "./usage-preference.js";
import { a as le, b as tt, u as La, o as mt, l as Ea } from "./useClipboard-Br5jNf0p.js";
import { S as ne, _ as Fe, g as Ua, f as za, a as Ra, P as ft, b as yt, c as Aa, d as Ma } from "./BaseDialog.vue_vue_type_script_setup_true_lang-CbSvju__.js";
import { C as Ia, L as Ba, r as Be, _ as Fa, D as Va, m as Oa, a as Na, b as Pa, s as ja, c as Ka, d as Ha, e as Ga, f as Ja, g as Wa, h as Ya, i as Xa, j as Qa } from "./EndpointDistributionChart.vue_vue_type_script_setup_true_lang-ZGVDPC_2.js";
var Qe = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, at = { exports: {} }, Za = at.exports, Kt;
function es() {
  return Kt || (Kt = 1, (function(g, z) {
    (function(t, w) {
      w();
    })(Za, function() {
      function t($, f) {
        return typeof f > "u" ? f = { autoBom: !1 } : typeof f != "object" && (console.warn("Deprecated: Expected third argument to be a object"), f = { autoBom: !f }), f.autoBom && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test($.type) ? new Blob(["\uFEFF", $], { type: $.type }) : $;
      }
      function w($, f, T) {
        var q = new XMLHttpRequest();
        q.open("GET", $), q.responseType = "blob", q.onload = function() {
          F(q.response, f, T);
        }, q.onerror = function() {
          console.error("could not download file");
        }, q.send();
      }
      function o($) {
        var f = new XMLHttpRequest();
        f.open("HEAD", $, !1);
        try {
          f.send();
        } catch {
        }
        return 200 <= f.status && 299 >= f.status;
      }
      function p($) {
        try {
          $.dispatchEvent(new MouseEvent("click"));
        } catch {
          var f = document.createEvent("MouseEvents");
          f.initMouseEvent("click", !0, !0, window, 0, 0, 0, 80, 20, !1, !1, !1, !1, 0, null), $.dispatchEvent(f);
        }
      }
      var c = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof Qe == "object" && Qe.global === Qe ? Qe : void 0, v = c.navigator && /Macintosh/.test(navigator.userAgent) && /AppleWebKit/.test(navigator.userAgent) && !/Safari/.test(navigator.userAgent), F = c.saveAs || (typeof window != "object" || window !== c ? function() {
      } : "download" in HTMLAnchorElement.prototype && !v ? function($, f, T) {
        var q = c.URL || c.webkitURL, V = document.createElement("a");
        f = f || $.name || "download", V.download = f, V.rel = "noopener", typeof $ == "string" ? (V.href = $, V.origin === location.origin ? p(V) : o(V.href) ? w($, f, T) : p(V, V.target = "_blank")) : (V.href = q.createObjectURL($), setTimeout(function() {
          q.revokeObjectURL(V.href);
        }, 4e4), setTimeout(function() {
          p(V);
        }, 0));
      } : "msSaveOrOpenBlob" in navigator ? function($, f, T) {
        if (f = f || $.name || "download", typeof $ != "string") navigator.msSaveOrOpenBlob(t($, T), f);
        else if (o($)) w($, f, T);
        else {
          var q = document.createElement("a");
          q.href = $, q.target = "_blank", setTimeout(function() {
            p(q);
          });
        }
      } : function($, f, T, q) {
        if (q = q || open("", "_blank"), q && (q.document.title = q.document.body.innerText = "downloading..."), typeof $ == "string") return w($, f, T);
        var V = $.type === "application/octet-stream", K = /constructor/i.test(c.HTMLElement) || c.safari, x = /CriOS\/[\d]+/.test(navigator.userAgent);
        if ((x || V && K || v) && typeof FileReader < "u") {
          var m = new FileReader();
          m.onloadend = function() {
            var I = m.result;
            I = x ? I : I.replace(/^data:[^;]*;/, "data:attachment/file;"), q ? q.location.href = I : location = I, q = null;
          }, m.readAsDataURL($);
        } else {
          var r = c.URL || c.webkitURL, L = r.createObjectURL($);
          q ? q.location = L : location.href = L, q = null, setTimeout(function() {
            r.revokeObjectURL(L);
          }, 4e4);
        }
      });
      c.saveAs = F.saveAs = F, g.exports = F;
    });
  })(at)), at.exports;
}
var ts = es();
const as = { class: "flex flex-wrap items-end justify-between gap-4" }, ss = { class: "flex flex-1 flex-wrap items-end gap-4" }, rs = { class: "input-label" }, os = ["placeholder"], ns = {
  key: 1,
  class: "absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-lg border bg-white shadow-lg dark:bg-dark-800"
}, ls = ["onClick"], is = {
  key: 0,
  class: "ml-1 text-xs text-gray-400"
}, ds = { class: "ml-2 text-xs text-gray-400" }, us = { class: "input-label" }, cs = ["placeholder"], ps = {
  key: 1,
  class: "absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-lg border bg-white shadow-lg dark:bg-dark-800"
}, ms = ["onClick"], gs = { class: "truncate" }, ys = { class: "ml-2 text-xs text-gray-400" }, vs = { class: "w-full sm:w-auto sm:min-w-[220px]" }, _s = { class: "input-label" }, fs = { class: "input-label" }, xs = ["placeholder"], ks = {
  key: 1,
  class: "absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-lg border bg-white shadow-lg dark:bg-dark-800"
}, bs = ["onClick"], hs = { class: "truncate" }, ws = { class: "ml-2 text-xs text-gray-400" }, $s = {
  key: 0,
  class: "w-full sm:w-auto sm:min-w-[180px]"
}, Ss = { class: "input-label" }, Cs = {
  key: 1,
  class: "w-full sm:w-auto sm:min-w-[200px]"
}, Ts = { class: "input-label" }, Ds = {
  key: 2,
  class: "w-full sm:w-auto sm:min-w-[200px]"
}, qs = { class: "input-label" }, Ls = {
  key: 3,
  class: "w-full sm:w-auto sm:min-w-[220px]"
}, Es = { class: "input-label" }, Us = {
  key: 4,
  class: "w-full sm:w-auto sm:min-w-[180px]"
}, zs = { class: "input-label" }, Rs = {
  key: 5,
  class: "w-full sm:w-auto sm:min-w-[180px]"
}, As = { class: "input-label" }, Ms = {
  key: 6,
  class: "w-full sm:w-auto sm:min-w-[180px]"
}, Is = { class: "input-label" }, Bs = { class: "w-full sm:w-auto sm:min-w-[200px]" }, Fs = { class: "input-label" }, Vs = {
  key: 0,
  class: "flex w-full flex-wrap items-center justify-end gap-3 sm:w-auto"
}, Os = ["disabled"], Xt = /* @__PURE__ */ ge({
  __name: "UsageFilters",
  props: {
    modelValue: {},
    exporting: { type: Boolean },
    startDate: {},
    endDate: {},
    showActions: { type: Boolean, default: !0 },
    modelOptions: {},
    mode: { default: "usage" },
    flat: { type: Boolean, default: !1 }
  },
  emits: [
    "update:modelValue",
    "change",
    "refresh",
    "reset",
    "export",
    "cleanup"
  ],
  setup(g, { expose: z, emit: t }) {
    const w = g, o = t, { t: p } = _e(), c = Ta(w, "modelValue"), v = y(null), F = y(null), $ = y(null), f = y(""), T = y([]), q = y(!1);
    let V = null, K = 0;
    const x = y(""), m = y([]), r = y(!1);
    let L = null;
    const I = y(""), H = y([]), Z = y(!1);
    let oe = null;
    const h = j(() => [
      { value: null, label: p("admin.usage.allModels") },
      ...(w.modelOptions ?? []).map((b) => ({ value: b, label: b }))
    ]), A = y([{ value: null, label: p("admin.usage.allGroups") }]), ee = y([
      { value: null, label: p("admin.usage.allTypes") },
      { value: "ws_v2", label: p("usage.ws") },
      { value: "live", label: p("usage.live") },
      { value: "stream", label: p("usage.stream") },
      { value: "sync", label: p("usage.sync") },
      { value: "cyber", label: p("usage.cyber") }
    ]), O = y([
      { value: null, label: p("admin.usage.allBillingTypes") },
      { value: 0, label: p("admin.usage.billingTypeBalance") },
      { value: 1, label: p("admin.usage.billingTypeSubscription") }
    ]), te = j(() => [
      { value: null, label: p("admin.usage.allTypes") },
      { value: "upstream", label: p("admin.ops.errorLog.typeUpstream") },
      { value: "account_auth", label: p("admin.ops.errorLog.typeAccountAuth") },
      { value: "request", label: p("admin.ops.errorLog.typeRequest") },
      { value: "auth", label: p("admin.ops.errorLog.typeAuth") },
      { value: "routing", label: p("admin.ops.errorLog.typeRouting") },
      { value: "internal", label: p("admin.ops.errorLog.typeInternal") }
    ]), Q = ["auth", "rate_limit", "quota", "invalid_request", "service_unavailable", "upstream", "internal", "cyber"], ye = j(() => [
      { value: null, label: p("usage.errors.allCategories") },
      ...Q.map((b) => ({ value: b, label: p("usage.errors.categories." + b) }))
    ]), pe = j(() => [
      { value: null, label: p("usage.errors.allStatuses") },
      ...Ia.map((b) => ({ value: b, label: String(b) }))
    ]), S = y([
      { value: null, label: p("admin.usage.allBillingModes") },
      { value: "token", label: p("admin.usage.billingModeToken") },
      { value: "token_search", label: p("admin.usage.billingModeTokenSearch") },
      { value: "per_request", label: p("admin.usage.billingModePerRequest") },
      { value: "image", label: p("admin.usage.billingModeImage") },
      { value: "video", label: p("admin.usage.billingModeVideo") }
    ]), D = y([
      { value: null, label: p("admin.usage.allUpstreamModelAudit") },
      { value: !0, label: p("admin.usage.upstreamModelMismatchOnly") },
      { value: !1, label: p("admin.usage.upstreamModelMatchedOnly") }
    ]), C = () => o("change"), P = () => {
      V && (clearTimeout(V), V = null), K += 1;
    }, he = () => {
      P();
      const b = f.value.trim();
      if (!b) {
        T.value = [];
        return;
      }
      const l = K;
      V = setTimeout(async () => {
        V = null;
        try {
          const k = await le.usage.searchUsers(b);
          l === K && (T.value = k.sort((ue, Se) => Number(ue.deleted) - Number(Se.deleted)));
        } catch {
          l === K && (T.value = []);
        }
      }, 300);
    }, Te = () => {
      L && clearTimeout(L), L = setTimeout(async () => {
        try {
          m.value = await le.usage.searchApiKeys(
            c.value.user_id,
            x.value || ""
          );
        } catch {
          m.value = [];
        }
      }, 300);
    }, we = async (b) => {
      P(), f.value = b.email, q.value = !1, c.value.user_id = b.id, E();
      try {
        m.value = await le.usage.searchApiKeys(b.id, "");
      } catch {
        m.value = [];
      }
      C();
    }, $e = () => {
      P(), f.value = "", T.value = [], q.value = !1, c.value.user_id = void 0, E(), C();
    }, fe = (b) => {
      x.value = b.name || String(b.id), r.value = !1, c.value.api_key_id = b.id, C();
    }, E = () => {
      x.value = "", m.value = [], r.value = !1, c.value.api_key_id = void 0;
    }, B = () => {
      E(), C();
    }, G = () => {
      oe && clearTimeout(oe), oe = setTimeout(async () => {
        if (!I.value) {
          H.value = [];
          return;
        }
        try {
          const b = await le.accounts.list(1, 20, { search: I.value });
          H.value = b.items.map((l) => ({ id: l.id, name: l.name }));
        } catch {
          H.value = [];
        }
      }, 300);
    }, Ve = (b) => {
      I.value = b.name, Z.value = !1, c.value.account_id = b.id, C();
    }, Oe = () => {
      I.value = "", H.value = [], Z.value = !1, c.value.account_id = void 0, C();
    }, Ne = () => {
      r.value = !0, m.value.length === 0 && Te();
    }, De = (b) => {
      var Pe, je, Ke;
      const l = b.target;
      if (!l) return;
      const k = ((Pe = v.value) == null ? void 0 : Pe.contains(l)) ?? !1, ue = ((je = F.value) == null ? void 0 : je.contains(l)) ?? !1, Se = ((Ke = $.value) == null ? void 0 : Ke.contains(l)) ?? !1;
      k || (q.value = !1), ue || (r.value = !1), Se || (Z.value = !1);
    };
    return me(
      () => w.startDate,
      (b) => {
        c.value.start_date = b;
      },
      { immediate: !0 }
    ), me(
      () => w.endDate,
      (b) => {
        c.value.end_date = b;
      },
      { immediate: !0 }
    ), me(
      () => c.value.user_id,
      (b) => {
        b || (P(), f.value = "", T.value = []);
      }
    ), me(
      () => c.value.api_key_id,
      (b) => {
        b || (x.value = "", m.value = []);
      }
    ), me(
      () => c.value.account_id,
      (b) => {
        b || (I.value = "", H.value = []);
      }
    ), Wt(async () => {
      document.addEventListener("click", De);
      try {
        const b = await le.groups.list(1, 1e3);
        A.value.push(...b.items.map((l) => ({ value: l.id, label: l.name })));
      } catch {
      }
    }), vt(() => {
      P(), document.removeEventListener("click", De);
    }), z({ getUserSearchRevision: () => K, setUserKeyword: (b) => {
      P(), f.value = b, T.value = [], q.value = !1;
    } }), (b, l) => (n(), i("div", {
      class: re(g.flat ? "p-4 sm:p-6" : "card p-6")
    }, [
      e("div", as, [
        e("div", ss, [
          e("div", {
            ref_key: "userSearchRef",
            ref: v,
            class: "usage-filter-dropdown relative w-full sm:w-auto sm:min-w-[240px]"
          }, [
            e("label", rs, a(d(p)("admin.usage.userFilter")), 1),
            Ae(e("input", {
              "onUpdate:modelValue": l[0] || (l[0] = (k) => f.value = k),
              type: "text",
              class: "input pr-8",
              placeholder: d(p)("admin.usage.searchUserPlaceholder"),
              onInput: he,
              onFocus: l[1] || (l[1] = (k) => q.value = !0)
            }, null, 40, os), [
              [ut, f.value]
            ]),
            c.value.user_id ? (n(), i("button", {
              key: 0,
              type: "button",
              onClick: $e,
              class: "absolute right-2 top-9 text-gray-400",
              "aria-label": "Clear user filter"
            }, " ✕ ")) : U("", !0),
            q.value && (T.value.length > 0 || f.value) ? (n(), i("div", ns, [
              (n(!0), i(X, null, de(T.value, (k) => (n(), i("button", {
                key: k.id,
                type: "button",
                onClick: (ue) => we(k),
                class: "w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-dark-700"
              }, [
                e("span", null, [
                  ie(a(k.email), 1),
                  k.deleted ? (n(), i("span", is, "（" + a(d(p)("admin.usage.userDeletedBadge")) + "）", 1)) : U("", !0)
                ]),
                e("span", ds, "#" + a(k.id), 1)
              ], 8, ls))), 128))
            ])) : U("", !0)
          ], 512),
          e("div", {
            ref_key: "apiKeySearchRef",
            ref: F,
            class: "usage-filter-dropdown relative w-full sm:w-auto sm:min-w-[240px]"
          }, [
            e("label", us, a(d(p)("usage.apiKeyFilter")), 1),
            Ae(e("input", {
              "onUpdate:modelValue": l[2] || (l[2] = (k) => x.value = k),
              type: "text",
              class: "input pr-8",
              placeholder: d(p)("admin.usage.searchApiKeyPlaceholder"),
              onInput: Te,
              onFocus: Ne
            }, null, 40, cs), [
              [ut, x.value]
            ]),
            c.value.api_key_id ? (n(), i("button", {
              key: 0,
              type: "button",
              onClick: B,
              class: "absolute right-2 top-9 text-gray-400",
              "aria-label": "Clear API key filter"
            }, " ✕ ")) : U("", !0),
            r.value && m.value.length > 0 ? (n(), i("div", ps, [
              (n(!0), i(X, null, de(m.value, (k) => (n(), i("button", {
                key: k.id,
                type: "button",
                onClick: (ue) => fe(k),
                class: "w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-dark-700"
              }, [
                e("span", gs, a(k.name || `#${k.id}`), 1),
                e("span", ys, "#" + a(k.id), 1)
              ], 8, ms))), 128))
            ])) : U("", !0)
          ], 512),
          e("div", vs, [
            e("label", _s, a(d(p)("usage.model")), 1),
            M(ne, {
              modelValue: c.value.model,
              "onUpdate:modelValue": l[3] || (l[3] = (k) => c.value.model = k),
              options: h.value,
              searchable: "",
              onChange: C
            }, null, 8, ["modelValue", "options"])
          ]),
          e("div", {
            ref_key: "accountSearchRef",
            ref: $,
            class: "usage-filter-dropdown relative w-full sm:w-auto sm:min-w-[220px]"
          }, [
            e("label", fs, a(d(p)("admin.usage.account")), 1),
            Ae(e("input", {
              "onUpdate:modelValue": l[4] || (l[4] = (k) => I.value = k),
              type: "text",
              class: "input pr-8",
              placeholder: d(p)("admin.usage.searchAccountPlaceholder"),
              onInput: G,
              onFocus: l[5] || (l[5] = (k) => Z.value = !0)
            }, null, 40, xs), [
              [ut, I.value]
            ]),
            c.value.account_id ? (n(), i("button", {
              key: 0,
              type: "button",
              onClick: Oe,
              class: "absolute right-2 top-9 text-gray-400",
              "aria-label": "Clear account filter"
            }, " ✕ ")) : U("", !0),
            Z.value && (H.value.length > 0 || I.value) ? (n(), i("div", ks, [
              (n(!0), i(X, null, de(H.value, (k) => (n(), i("button", {
                key: k.id,
                type: "button",
                onClick: (ue) => Ve(k),
                class: "w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-dark-700"
              }, [
                e("span", hs, a(k.name), 1),
                e("span", ws, "#" + a(k.id), 1)
              ], 8, bs))), 128))
            ])) : U("", !0)
          ], 512),
          g.mode !== "errors" ? (n(), i("div", $s, [
            e("label", Ss, a(d(p)("usage.type")), 1),
            M(ne, {
              modelValue: c.value.request_type,
              "onUpdate:modelValue": l[6] || (l[6] = (k) => c.value.request_type = k),
              options: ee.value,
              onChange: C
            }, null, 8, ["modelValue", "options"])
          ])) : U("", !0),
          g.mode !== "errors" ? (n(), i("div", Cs, [
            e("label", Ts, a(d(p)("admin.usage.billingType")), 1),
            M(ne, {
              modelValue: c.value.billing_type,
              "onUpdate:modelValue": l[7] || (l[7] = (k) => c.value.billing_type = k),
              options: O.value,
              onChange: C
            }, null, 8, ["modelValue", "options"])
          ])) : U("", !0),
          g.mode === "usage" ? (n(), i("div", Ds, [
            e("label", qs, a(d(p)("admin.usage.billingMode")), 1),
            M(ne, {
              modelValue: c.value.billing_mode,
              "onUpdate:modelValue": l[8] || (l[8] = (k) => c.value.billing_mode = k),
              options: S.value,
              onChange: C
            }, null, 8, ["modelValue", "options"])
          ])) : U("", !0),
          g.mode === "usage" ? (n(), i("div", Ls, [
            e("label", Es, a(d(p)("admin.usage.upstreamModelAudit")), 1),
            M(ne, {
              modelValue: c.value.upstream_model_mismatch,
              "onUpdate:modelValue": l[9] || (l[9] = (k) => c.value.upstream_model_mismatch = k),
              options: D.value,
              onChange: C
            }, null, 8, ["modelValue", "options"])
          ])) : U("", !0),
          g.mode === "errors" ? (n(), i("div", Us, [
            e("label", zs, a(d(p)("admin.ops.errorLog.type")), 1),
            M(ne, {
              modelValue: c.value.error_phase,
              "onUpdate:modelValue": l[10] || (l[10] = (k) => c.value.error_phase = k),
              options: te.value,
              onChange: C
            }, null, 8, ["modelValue", "options"])
          ])) : U("", !0),
          g.mode === "errors" ? (n(), i("div", Rs, [
            e("label", As, a(d(p)("usage.errors.category")), 1),
            M(ne, {
              modelValue: c.value.error_category,
              "onUpdate:modelValue": l[11] || (l[11] = (k) => c.value.error_category = k),
              options: ye.value,
              onChange: C
            }, null, 8, ["modelValue", "options"])
          ])) : U("", !0),
          g.mode === "errors" ? (n(), i("div", Ms, [
            e("label", Is, a(d(p)("admin.ops.errorLog.status")), 1),
            M(ne, {
              modelValue: c.value.status_code,
              "onUpdate:modelValue": l[12] || (l[12] = (k) => c.value.status_code = k),
              options: pe.value,
              onChange: C
            }, null, 8, ["modelValue", "options"])
          ])) : U("", !0),
          e("div", Bs, [
            e("label", Fs, a(d(p)("admin.usage.group")), 1),
            M(ne, {
              modelValue: c.value.group_id,
              "onUpdate:modelValue": l[13] || (l[13] = (k) => c.value.group_id = k),
              options: A.value,
              searchable: "",
              onChange: C
            }, null, 8, ["modelValue", "options"])
          ])
        ]),
        g.showActions ? (n(), i("div", Vs, [
          e("button", {
            type: "button",
            onClick: l[14] || (l[14] = (k) => b.$emit("refresh")),
            class: "btn btn-secondary"
          }, a(d(p)("common.refresh")), 1),
          e("button", {
            type: "button",
            onClick: l[15] || (l[15] = (k) => b.$emit("reset")),
            class: "btn btn-secondary"
          }, a(d(p)("common.reset")), 1),
          Yt(b.$slots, "after-reset"),
          g.mode === "usage" ? (n(), i(X, { key: 0 }, [
            e("button", {
              type: "button",
              onClick: l[16] || (l[16] = (k) => b.$emit("cleanup")),
              class: "btn btn-danger"
            }, a(d(p)("admin.usage.cleanup.button")), 1),
            e("button", {
              type: "button",
              onClick: l[17] || (l[17] = (k) => b.$emit("export")),
              disabled: g.exporting,
              class: "btn btn-primary"
            }, a(d(p)("usage.exportExcel")), 9, Os)
          ], 64)) : U("", !0)
        ])) : U("", !0)
      ])
    ], 2));
  }
}), Ns = { class: "space-y-4" }, Ps = { class: "text-sm text-gray-600 dark:text-gray-400" }, js = { class: "flex items-center justify-between text-sm text-gray-700 dark:text-gray-300" }, Ks = { class: "font-medium text-gray-900 dark:text-white" }, Hs = { class: "h-2 w-full rounded-full bg-gray-200 dark:bg-dark-700" }, Gs = ["aria-valuenow", "aria-label"], Js = {
  key: 0,
  class: "text-xs text-gray-500 dark:text-gray-400",
  "aria-live": "polite",
  "aria-atomic": "true"
}, Ws = /* @__PURE__ */ ge({
  __name: "ExportProgressDialog",
  props: {
    show: { type: Boolean },
    progress: {},
    current: {},
    total: {},
    estimatedTime: {}
  },
  emits: ["cancel"],
  setup(g, { emit: z }) {
    const t = g, w = z, { t: o } = _e(), p = j(() => {
      const v = Number.isFinite(t.progress) ? t.progress : 0;
      return Math.min(100, Math.max(0, Math.round(v)));
    }), c = () => {
      w("cancel");
    };
    return (v, F) => (n(), ve(Fe, {
      show: g.show,
      title: d(o)("usage.exporting"),
      width: "narrow",
      onClose: c
    }, {
      footer: J(() => [
        e("button", {
          onClick: c,
          type: "button",
          class: "rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:border-dark-600 dark:bg-dark-700 dark:text-gray-200 dark:hover:bg-dark-600 dark:focus:ring-offset-dark-800"
        }, a(d(o)("usage.cancelExport")), 1)
      ]),
      default: J(() => [
        e("div", Ns, [
          e("div", Ps, a(d(o)("usage.exportingProgress")), 1),
          e("div", js, [
            e("span", null, a(d(o)("usage.exportedCount", { current: g.current, total: g.total })), 1),
            e("span", Ks, a(p.value) + "%", 1)
          ]),
          e("div", Hs, [
            e("div", {
              role: "progressbar",
              "aria-valuenow": p.value,
              "aria-valuemin": "0",
              "aria-valuemax": "100",
              "aria-label": `${d(o)("usage.exportingProgress")}: ${p.value}%`,
              class: "h-2 rounded-full bg-primary-600 transition-all",
              style: Da({ width: `${p.value}%` })
            }, null, 12, Gs)
          ]),
          g.estimatedTime ? (n(), i("div", Js, a(d(o)("usage.estimatedTime", { time: g.estimatedTime })), 1)) : U("", !0)
        ])
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), Ys = /* @__PURE__ */ ge({
  __name: "UsageExportProgress",
  props: {
    show: { type: Boolean },
    progress: {},
    current: {},
    total: {},
    estimatedTime: {}
  },
  emits: ["cancel"],
  setup(g) {
    return (z, t) => (n(), ve(Ws, {
      show: g.show,
      progress: g.progress,
      current: g.current,
      total: g.total,
      "estimated-time": g.estimatedTime,
      onCancel: t[0] || (t[0] = (w) => z.$emit("cancel"))
    }, null, 8, ["show", "progress", "current", "total", "estimated-time"]));
  }
}), Xs = { class: "flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-4 py-3 dark:border-dark-700/50 sm:px-6" }, Qs = { class: "text-xs text-gray-400 dark:text-gray-500" }, Zs = { class: "flex items-center gap-3" }, er = {
  key: 0,
  class: "text-xs text-gray-400 dark:text-gray-500"
}, tr = { class: "w-28" }, ar = { class: "overflow-x-auto" }, sr = { class: "w-full min-w-max divide-y divide-gray-200 dark:divide-dark-700" }, rr = { class: "bg-gray-50 dark:bg-dark-800" }, or = { class: "px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-dark-400" }, nr = ["onClick"], lr = {
  key: 0,
  "aria-hidden": "true"
}, ir = { class: "divide-y divide-gray-200 bg-white dark:divide-dark-700 dark:bg-dark-900" }, dr = { key: 0 }, ur = ["colspan"], cr = { key: 1 }, pr = ["colspan"], mr = ["title", "onClick"], gr = { class: "px-4 py-3 sm:px-6" }, yr = {
  key: 1,
  class: "inline-block w-6 text-center text-sm tabular-nums text-gray-400"
}, vr = ["title"], _r = { class: "ml-1 font-normal text-gray-400 dark:text-gray-500" }, fr = { class: "whitespace-nowrap px-4 py-3 text-right text-sm tabular-nums text-gray-500 dark:text-gray-400" }, xr = { class: "whitespace-nowrap px-4 py-3 text-right text-sm tabular-nums text-gray-500 dark:text-gray-400" }, kr = { class: "whitespace-nowrap px-4 py-3 text-right text-sm tabular-nums text-gray-500 dark:text-gray-400" }, br = { class: "whitespace-nowrap px-4 py-3 text-right text-sm tabular-nums text-gray-500 dark:text-gray-400" }, hr = { class: "whitespace-nowrap px-4 py-3 text-right text-sm font-medium tabular-nums text-gray-900 dark:text-gray-100" }, wr = { class: "whitespace-nowrap px-4 py-3 text-right text-sm font-medium tabular-nums text-zo-signal-600 dark:text-zo-signal-400" }, $r = /* @__PURE__ */ ge({
  __name: "UserTokenRanking",
  props: {
    startDate: {},
    endDate: {},
    filters: {},
    model: {}
  },
  emits: ["select-user"],
  setup(g, { expose: z }) {
    const t = g, { t: w } = _e(), o = [
      { key: "requests", label: "admin.usage.tokenRanking.columns.requests" },
      { key: "input_tokens", label: "admin.usage.tokenRanking.columns.inputTokens" },
      { key: "output_tokens", label: "admin.usage.tokenRanking.columns.outputTokens" },
      { key: "cache_tokens", label: "admin.usage.tokenRanking.columns.cacheTokens" },
      { key: "total_tokens", label: "admin.usage.tokenRanking.columns.totalTokens" },
      { key: "actual_cost", label: "admin.usage.tokenRanking.columns.cost" }
    ], p = [
      { value: 20, label: "Top 20" },
      { value: 50, label: "Top 50" },
      { value: 100, label: "Top 100" },
      { value: 200, label: "Top 200" }
    ], c = [
      "bg-zo-alert-100 text-zo-alert-700 dark:bg-zo-alert-500/20 dark:text-zo-alert-400",
      "bg-gray-200 text-gray-600 dark:bg-gray-500/20 dark:text-gray-300",
      "bg-zo-alert-100 text-zo-alert-700 dark:bg-zo-alert-500/20 dark:text-zo-alert-400"
    ], v = y([]), F = y(!1), $ = y("total_tokens"), f = y(50);
    let T = 0;
    const q = (m) => za(m), V = (m) => Ra(m, 4), K = (m) => {
      $.value !== m && ($.value = m, x());
    }, x = async () => {
      const m = ++T;
      F.value = !0;
      try {
        const r = {
          ...t.filters,
          start_date: t.startDate,
          end_date: t.endDate,
          sort_by: $.value,
          limit: f.value
        };
        t.model && (r.model = t.model);
        const L = await Ua(r);
        if (m !== T) return;
        v.value = L.users || [];
      } catch {
        if (m !== T) return;
        v.value = [];
      } finally {
        m === T && (F.value = !1);
      }
    };
    return me(
      () => [t.startDate, t.endDate, t.model, JSON.stringify(t.filters)],
      () => x(),
      { immediate: !0 }
    ), z({ reload: x }), (m, r) => (n(), i("div", null, [
      e("div", Xs, [
        e("p", Qs, a(d(w)("admin.usage.tokenRanking.subtitle")), 1),
        e("div", Zs, [
          !F.value && v.value.length > 0 ? (n(), i("span", er, a(d(w)("admin.usage.tokenRanking.userCount", { count: v.value.length })), 1)) : U("", !0),
          e("div", tr, [
            M(ne, {
              modelValue: f.value,
              "onUpdate:modelValue": r[0] || (r[0] = (L) => f.value = L),
              options: p,
              onChange: x
            }, null, 8, ["modelValue"])
          ])
        ])
      ]),
      e("div", ar, [
        e("table", sr, [
          e("thead", rr, [
            e("tr", null, [
              r[1] || (r[1] = e("th", { class: "w-16 px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-dark-400 sm:px-6" }, "#", -1)),
              e("th", or, a(d(w)("admin.usage.tokenRanking.columns.user")), 1),
              (n(), i(X, null, de(o, (L) => e("th", {
                key: L.key,
                class: re(["cursor-pointer select-none whitespace-nowrap px-4 py-3 text-right text-xs font-medium uppercase tracking-wider transition-colors hover:bg-gray-100 dark:hover:bg-dark-700", $.value === L.key ? "text-primary-600 dark:text-primary-400" : "text-gray-500 dark:text-dark-400"]),
                onClick: (I) => K(L.key)
              }, [
                ie(a(d(w)(L.label)) + " ", 1),
                $.value === L.key ? (n(), i("span", lr, "↓")) : U("", !0)
              ], 10, nr)), 64))
            ])
          ]),
          e("tbody", ir, [
            F.value ? (n(), i("tr", dr, [
              e("td", {
                colspan: o.length + 2,
                class: "py-12 text-center"
              }, [
                M(Ba)
              ], 8, ur)
            ])) : v.value.length === 0 ? (n(), i("tr", cr, [
              e("td", {
                colspan: o.length + 2,
                class: "py-12 text-center text-sm text-gray-400"
              }, a(d(w)("admin.dashboard.noDataAvailable")), 9, pr)
            ])) : (n(!0), i(X, { key: 2 }, de(v.value, (L, I) => (n(), i("tr", {
              key: L.user_id,
              class: "cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-dark-700/40",
              title: d(w)("admin.usage.tokenRanking.rowHint"),
              onClick: (H) => m.$emit("select-user", L.user_id, L.email)
            }, [
              e("td", gr, [
                I < 3 ? (n(), i("span", {
                  key: 0,
                  class: re(["inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold", c[I]])
                }, a(I + 1), 3)) : (n(), i("span", yr, a(I + 1), 1))
              ]),
              e("td", {
                class: "max-w-[260px] truncate px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200",
                title: L.email
              }, [
                ie(a(L.email || `User #${L.user_id}`) + " ", 1),
                e("span", _r, "#" + a(L.user_id), 1)
              ], 8, vr),
              e("td", fr, a(L.requests.toLocaleString()), 1),
              e("td", xr, a(q(L.input_tokens)), 1),
              e("td", kr, a(q(L.output_tokens)), 1),
              e("td", br, a(q(L.cache_tokens)), 1),
              e("td", hr, a(q(L.total_tokens)), 1),
              e("td", wr, "$" + a(V(L.actual_cost)), 1)
            ], 8, mr))), 128))
          ])
        ])
      ])
    ]));
  }
}), Sr = { class: "space-y-4" }, Cr = { class: "text-sm text-gray-600 dark:text-gray-400" }, Tr = { class: "flex justify-end space-x-3" }, Ht = /* @__PURE__ */ ge({
  __name: "ConfirmDialog",
  props: {
    show: { type: Boolean },
    title: {},
    message: {},
    confirmText: {},
    cancelText: {},
    danger: { type: Boolean, default: !1 }
  },
  emits: ["confirm", "cancel"],
  setup(g, { emit: z }) {
    const { t } = _e(), w = g, o = j(() => w.confirmText || t("common.confirm")), p = j(() => w.cancelText || t("common.cancel")), c = z, v = () => {
      c("confirm");
    }, F = () => {
      c("cancel");
    };
    return ($, f) => (n(), ve(Fe, {
      show: g.show,
      title: g.title,
      width: "narrow",
      onClose: F
    }, {
      footer: J(() => [
        e("div", Tr, [
          e("button", {
            onClick: F,
            type: "button",
            class: "rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:border-dark-600 dark:bg-dark-700 dark:text-gray-200 dark:hover:bg-dark-600 dark:focus:ring-offset-dark-800"
          }, a(p.value), 1),
          e("button", {
            onClick: v,
            type: "button",
            class: re([
              "rounded-md px-4 py-2 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-dark-800",
              g.danger ? "bg-red-600 hover:bg-red-700 focus:ring-red-500" : "bg-primary-600 hover:bg-primary-700 focus:ring-primary-500"
            ])
          }, a(o.value), 3)
        ])
      ]),
      default: J(() => [
        e("div", Sr, [
          e("p", Cr, a(g.message), 1),
          Yt($.$slots, "default")
        ])
      ]),
      _: 3
    }, 8, ["show", "title"]));
  }
}), Dr = { class: "space-y-4" }, qr = { class: "rounded-xl border border-zo-alert-200 bg-zo-alert-50 px-4 py-3 text-sm text-zo-alert-700 dark:border-zo-alert-500/30 dark:bg-zo-alert-500/10 dark:text-zo-alert-200" }, Lr = { class: "rounded-xl border border-gray-200 p-4 dark:border-dark-700" }, Er = { class: "flex items-center justify-between" }, Ur = { class: "text-sm font-semibold text-gray-700 dark:text-gray-200" }, zr = { class: "mt-3 space-y-2" }, Rr = {
  key: 0,
  class: "text-sm text-gray-500 dark:text-gray-400"
}, Ar = {
  key: 1,
  class: "text-sm text-gray-500 dark:text-gray-400"
}, Mr = {
  key: 2,
  class: "space-y-2"
}, Ir = { class: "flex flex-wrap items-center justify-between gap-2" }, Br = { class: "flex items-center gap-2" }, Fr = { class: "text-xs text-gray-400" }, Vr = ["onClick"], Or = { class: "text-xs text-gray-400" }, Nr = { class: "flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400" }, Pr = {
  key: 0,
  class: "text-xs text-rose-500"
}, jr = { class: "flex justify-end gap-3" }, Kr = ["disabled"], Hr = /* @__PURE__ */ ge({
  __name: "UsageCleanupDialog",
  props: {
    show: { type: Boolean },
    filters: {},
    startDate: {},
    endDate: {}
  },
  emits: ["close"],
  setup(g, { emit: z }) {
    const t = g, w = z, { t: o } = _e(), p = _t(), c = y({}), v = y(""), F = y(""), $ = y([]), f = y(!1), T = y(1), q = y(5), V = y(0), K = y(!1), x = y(!1), m = y(!1), r = y(!1), L = y(null);
    let I = null, H = 0;
    const Z = () => {
    }, oe = () => {
      c.value = { ...t.filters }, v.value = t.startDate, F.value = t.endDate, c.value.start_date = v.value, c.value.end_date = F.value, T.value = 1, V.value = 0;
    }, h = () => {
      A(), I = window.setInterval(() => {
        S();
      }, 1e4);
    }, A = () => {
      I !== null && (window.clearInterval(I), I = null);
    }, ee = () => {
      H++, A(), x.value = !1, m.value = !1, r.value = !1, L.value = null, K.value = !1, w("close");
    }, O = (E) => ({
      pending: o("admin.usage.cleanup.status.pending"),
      running: o("admin.usage.cleanup.status.running"),
      succeeded: o("admin.usage.cleanup.status.succeeded"),
      failed: o("admin.usage.cleanup.status.failed"),
      canceled: o("admin.usage.cleanup.status.canceled")
    })[E] || E, te = (E) => ({
      pending: "bg-zo-alert-100 text-zo-alert-700 dark:bg-zo-alert-500/20 dark:text-zo-alert-200",
      running: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200",
      succeeded: "bg-zo-signal-100 text-zo-signal-700 dark:bg-zo-signal-500/20 dark:text-zo-signal-200",
      failed: "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200",
      canceled: "bg-gray-200 text-gray-600 dark:bg-dark-600 dark:text-gray-300"
    })[E] || "bg-gray-100 text-gray-600", Q = (E) => {
      if (!E) return "--";
      const B = new Date(E);
      return Number.isNaN(B.getTime()) ? E : B.toLocaleString();
    }, ye = (E) => {
      const B = Q(E.filters.start_time), G = Q(E.filters.end_time);
      return `${B} ~ ${G}`;
    }, pe = () => {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone;
      } catch {
        return "UTC";
      }
    }, S = async () => {
      if (!t.show) return;
      const E = ++H;
      f.value = !0;
      try {
        const B = await tt.listCleanupTasks({
          page: T.value,
          page_size: q.value
        });
        if (E !== H) return;
        $.value = B.items || [], V.value = B.total || 0, B.page && (T.value = B.page), B.page_size && (q.value = B.page_size);
      } catch (B) {
        if (E !== H) return;
        console.error("Failed to load cleanup tasks:", B), p.showError(o("admin.usage.cleanup.loadFailed"));
      } finally {
        E === H && (f.value = !1);
      }
    }, D = (E) => {
      T.value = E, S();
    }, C = (E) => {
      !Number.isFinite(E) || E <= 0 || (q.value = E, T.value = 1, S());
    }, P = () => {
      x.value = !0;
    }, he = (E) => E.status === "pending" || E.status === "running", Te = (E) => {
      L.value = E, m.value = !0;
    }, we = () => {
      if (!v.value || !F.value)
        return p.showError(o("admin.usage.cleanup.missingRange")), null;
      const E = {
        start_date: v.value,
        end_date: F.value,
        timezone: pe()
      };
      if (c.value.user_id && c.value.user_id > 0 && (E.user_id = c.value.user_id), c.value.api_key_id && c.value.api_key_id > 0 && (E.api_key_id = c.value.api_key_id), c.value.account_id && c.value.account_id > 0 && (E.account_id = c.value.account_id), c.value.group_id && c.value.group_id > 0 && (E.group_id = c.value.group_id), c.value.model && (E.model = c.value.model), c.value.request_type) {
        E.request_type = c.value.request_type;
        const B = Be(c.value.request_type);
        B != null && (E.stream = B);
      } else c.value.stream !== null && c.value.stream !== void 0 && (E.stream = c.value.stream);
      return c.value.billing_type !== null && c.value.billing_type !== void 0 && (E.billing_type = c.value.billing_type), E;
    }, $e = async () => {
      const E = we();
      if (!E) {
        x.value = !1;
        return;
      }
      K.value = !0, x.value = !1;
      try {
        await tt.createCleanupTask(E), p.showSuccess(o("admin.usage.cleanup.submitSuccess")), S();
      } catch (B) {
        console.error("Failed to create cleanup task:", B), p.showError(o("admin.usage.cleanup.submitFailed"));
      } finally {
        K.value = !1;
      }
    }, fe = async () => {
      const E = L.value;
      if (!E) {
        m.value = !1;
        return;
      }
      r.value = !0, m.value = !1;
      try {
        await tt.cancelCleanupTask(E.id), p.showSuccess(o("admin.usage.cleanup.cancelSuccess")), S();
      } catch (B) {
        console.error("Failed to cancel cleanup task:", B), p.showError(o("admin.usage.cleanup.cancelFailed"));
      } finally {
        r.value = !1, L.value = null;
      }
    };
    return me(
      () => t.show,
      (E) => {
        E ? (oe(), S(), h()) : (H++, A());
      }
    ), vt(() => {
      H++, A();
    }), (E, B) => (n(), i(X, null, [
      M(Fe, {
        show: g.show,
        title: d(o)("admin.usage.cleanup.title"),
        width: "wide",
        onClose: ee
      }, {
        footer: J(() => [
          e("div", jr, [
            e("button", {
              type: "button",
              class: "btn btn-secondary",
              onClick: ee
            }, a(d(o)("common.cancel")), 1),
            e("button", {
              type: "button",
              class: "btn btn-danger",
              disabled: K.value,
              onClick: P
            }, a(K.value ? d(o)("admin.usage.cleanup.submitting") : d(o)("admin.usage.cleanup.submit")), 9, Kr)
          ])
        ]),
        default: J(() => [
          e("div", Dr, [
            M(Xt, {
              modelValue: c.value,
              "onUpdate:modelValue": B[0] || (B[0] = (G) => c.value = G),
              startDate: v.value,
              "onUpdate:startDate": B[1] || (B[1] = (G) => v.value = G),
              endDate: F.value,
              "onUpdate:endDate": B[2] || (B[2] = (G) => F.value = G),
              exporting: !1,
              "show-actions": !1,
              onChange: Z
            }, null, 8, ["modelValue", "startDate", "endDate"]),
            e("div", qr, a(d(o)("admin.usage.cleanup.warning")), 1),
            e("div", Lr, [
              e("div", Er, [
                e("h4", Ur, a(d(o)("admin.usage.cleanup.recentTasks")), 1),
                e("button", {
                  type: "button",
                  class: "btn btn-ghost btn-sm",
                  onClick: S
                }, a(d(o)("common.refresh")), 1)
              ]),
              e("div", zr, [
                f.value ? (n(), i("div", Rr, a(d(o)("admin.usage.cleanup.loadingTasks")), 1)) : $.value.length === 0 ? (n(), i("div", Ar, a(d(o)("admin.usage.cleanup.noTasks")), 1)) : (n(), i("div", Mr, [
                  (n(!0), i(X, null, de($.value, (G) => (n(), i("div", {
                    key: G.id,
                    class: "flex flex-col gap-2 rounded-lg border border-gray-100 px-3 py-2 text-sm text-gray-600 dark:border-dark-700 dark:text-gray-300"
                  }, [
                    e("div", Ir, [
                      e("div", Br, [
                        e("span", {
                          class: re([te(G.status), "rounded-full px-2 py-0.5 text-xs font-semibold"])
                        }, a(O(G.status)), 3),
                        e("span", Fr, "#" + a(G.id), 1),
                        he(G) ? (n(), i("button", {
                          key: 0,
                          type: "button",
                          class: "btn btn-ghost btn-xs text-rose-600 hover:text-rose-700 dark:text-rose-300",
                          onClick: (Ve) => Te(G)
                        }, a(d(o)("admin.usage.cleanup.cancel")), 9, Vr)) : U("", !0)
                      ]),
                      e("div", Or, a(Q(G.created_at)), 1)
                    ]),
                    e("div", Nr, [
                      e("span", null, a(d(o)("admin.usage.cleanup.range")) + ": " + a(ye(G)), 1),
                      e("span", null, a(d(o)("admin.usage.cleanup.deletedRows")) + ": " + a(G.deleted_rows.toLocaleString()), 1)
                    ]),
                    G.error_message ? (n(), i("div", Pr, a(G.error_message), 1)) : U("", !0)
                  ]))), 128))
                ]))
              ]),
              V.value > q.value ? (n(), ve(ft, {
                key: 0,
                class: "mt-4",
                total: V.value,
                page: T.value,
                "page-size": q.value,
                "page-size-options": [5],
                "show-page-size-selector": !1,
                "show-jump": !0,
                "onUpdate:page": D,
                "onUpdate:pageSize": C
              }, null, 8, ["total", "page", "page-size"])) : U("", !0)
            ])
          ])
        ]),
        _: 1
      }, 8, ["show", "title"]),
      M(Ht, {
        show: x.value,
        title: d(o)("admin.usage.cleanup.confirmTitle"),
        message: d(o)("admin.usage.cleanup.confirmMessage"),
        "confirm-text": d(o)("admin.usage.cleanup.confirmSubmit"),
        danger: "",
        onConfirm: $e,
        onCancel: B[3] || (B[3] = (G) => x.value = !1)
      }, null, 8, ["show", "title", "message", "confirm-text"]),
      M(Ht, {
        show: m.value,
        title: d(o)("admin.usage.cleanup.cancelConfirmTitle"),
        message: d(o)("admin.usage.cleanup.cancelConfirmMessage"),
        "confirm-text": d(o)("admin.usage.cleanup.cancelConfirm"),
        danger: "",
        onConfirm: fe,
        onCancel: B[4] || (B[4] = (G) => m.value = !1)
      }, null, 8, ["show", "title", "message", "confirm-text"])
    ], 64));
  }
}), Gr = {
  key: 0,
  class: "space-y-4"
}, Jr = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-700" }, Wr = { class: "flex items-center gap-3" }, Yr = { class: "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30" }, Xr = { class: "text-lg font-medium text-primary-700 dark:text-primary-300" }, Qr = { class: "min-w-0 flex-1" }, Zr = { class: "flex items-center gap-2" }, eo = { class: "truncate font-medium text-gray-900 dark:text-white" }, to = {
  key: 0,
  class: "flex-shrink-0 inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-rose-100 text-rose-600 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/20 dark:text-rose-400 dark:ring-rose-500/30"
}, ao = {
  key: 1,
  class: "flex-shrink-0 rounded bg-primary-50 px-1.5 py-0.5 text-xs text-primary-600 dark:bg-primary-900/20 dark:text-primary-400"
}, so = { class: "text-xs text-gray-400 dark:text-dark-500" }, ro = { class: "flex-shrink-0 text-right" }, oo = { class: "text-xs text-gray-500 dark:text-dark-400" }, no = { class: "text-xl font-bold text-gray-900 dark:text-white" }, lo = { class: "mt-2.5 flex items-center justify-between border-t border-gray-200/60 pt-2.5 dark:border-dark-600/60" }, io = ["title"], uo = { class: "ml-4 flex-shrink-0 text-xs text-gray-500 dark:text-dark-400" }, co = { class: "font-semibold text-zo-signal-600 dark:text-zo-signal-400" }, po = { class: "flex items-center gap-3" }, mo = {
  key: 0,
  class: "flex justify-center py-8"
}, go = {
  key: 1,
  class: "py-8 text-center"
}, yo = { class: "text-sm text-gray-500" }, vo = {
  key: 2,
  class: "max-h-[28rem] space-y-3 overflow-y-auto"
}, _o = { class: "flex items-start justify-between" }, fo = { class: "flex items-start gap-3" }, xo = { class: "text-sm font-medium text-gray-900 dark:text-white" }, ko = ["title"], bo = { class: "mt-0.5 text-xs text-gray-400 dark:text-dark-500" }, ho = { class: "text-right" }, wo = {
  key: 0,
  class: "text-xs text-gray-400 dark:text-dark-500"
}, $o = {
  key: 1,
  class: "font-mono text-xs text-gray-400 dark:text-dark-500"
}, So = {
  key: 3,
  class: "flex items-center justify-center gap-2 pt-2"
}, Co = ["disabled"], To = { class: "text-sm text-gray-500 dark:text-dark-400" }, Do = ["disabled"], Gt = 15, qo = /* @__PURE__ */ ge({
  __name: "UserBalanceHistoryModal",
  props: {
    show: { type: Boolean },
    user: {},
    hideActions: { type: Boolean }
  },
  emits: ["close", "deposit", "withdraw"],
  setup(g, { emit: z }) {
    const t = g, w = z, { t: o } = _e(), p = y([]), c = y(!1), v = y(1), F = y(0), $ = y(0), f = y(""), T = j(() => Math.ceil(F.value / Gt) || 1), q = j(() => [
      { value: "", label: o("admin.users.allTypes") },
      { value: "balance", label: o("admin.users.typeBalance") },
      { value: "affiliate_balance", label: o("admin.users.typeAffiliateBalance") },
      { value: "admin_balance", label: o("admin.users.typeAdminBalance") },
      { value: "concurrency", label: o("admin.users.typeConcurrency") },
      { value: "admin_concurrency", label: o("admin.users.typeAdminConcurrency") },
      { value: "subscription", label: o("admin.users.typeSubscription") }
    ]);
    me(() => t.show, (h) => {
      h && t.user && (f.value = "", V(1));
    });
    const V = async (h) => {
      if (t.user) {
        c.value = !0, v.value = h;
        try {
          const A = await le.users.getUserBalanceHistory(
            t.user.id,
            h,
            Gt,
            f.value || void 0
          );
          p.value = A.items || [], F.value = A.total || 0, $.value = A.total_recharged || 0;
        } catch (A) {
          console.error("Failed to load balance history:", A);
        } finally {
          c.value = !1;
        }
      }
    }, K = (h) => h === "admin_balance" || h === "admin_concurrency", x = (h) => h === "balance" || h === "admin_balance" || h === "affiliate_balance", m = (h) => h === "subscription", r = (h) => x(h.type) ? "dollar" : m(h.type) ? "badge" : "bolt", L = (h) => x(h.type) ? h.value >= 0 ? "bg-zo-signal-100 dark:bg-zo-signal-900/30" : "bg-red-100 dark:bg-red-900/30" : m(h.type) ? "bg-purple-100 dark:bg-purple-900/30" : h.value >= 0 ? "bg-blue-100 dark:bg-blue-900/30" : "bg-zo-alert-100 dark:bg-zo-alert-900/30", I = (h) => x(h.type) ? h.value >= 0 ? "text-zo-signal-600 dark:text-zo-signal-400" : "text-red-600 dark:text-red-400" : m(h.type) ? "text-purple-600 dark:text-purple-400" : h.value >= 0 ? "text-blue-600 dark:text-blue-400" : "text-zo-alert-600 dark:text-zo-alert-400", H = (h) => x(h.type) ? h.value >= 0 ? "text-zo-signal-600 dark:text-zo-signal-400" : "text-red-600 dark:text-red-400" : m(h.type) ? "text-purple-600 dark:text-purple-400" : h.value >= 0 ? "text-blue-600 dark:text-blue-400" : "text-zo-alert-600 dark:text-zo-alert-400", Z = (h) => {
      switch (h.type) {
        case "balance":
          return o("redeem.balanceAddedRedeem");
        case "affiliate_balance":
          return o("redeem.balanceAddedAffiliate");
        case "admin_balance":
          return h.value >= 0 ? o("redeem.balanceAddedAdmin") : o("redeem.balanceDeductedAdmin");
        case "concurrency":
          return o("redeem.concurrencyAddedRedeem");
        case "admin_concurrency":
          return h.value >= 0 ? o("redeem.concurrencyAddedAdmin") : o("redeem.concurrencyReducedAdmin");
        case "subscription":
          return o("redeem.subscriptionAssigned");
        default:
          return o("common.unknown");
      }
    }, oe = (h) => {
      var ee;
      if (x(h.type))
        return `${h.value >= 0 ? "+" : ""}$${h.value.toFixed(2)}`;
      if (m(h.type)) {
        const O = h.validity_days || Math.round(h.value), te = ((ee = h.group) == null ? void 0 : ee.name) || "";
        return te ? `${O}d - ${te}` : `${O}d`;
      }
      return `${h.value >= 0 ? "+" : ""}${h.value}`;
    };
    return (h, A) => (n(), ve(Fe, {
      show: g.show,
      title: d(o)("admin.users.balanceHistoryTitle"),
      width: "wide",
      "close-on-click-outside": !0,
      "z-index": 40,
      onClose: A[6] || (A[6] = (ee) => h.$emit("close"))
    }, {
      default: J(() => {
        var ee;
        return [
          g.user ? (n(), i("div", Gr, [
            e("div", Jr, [
              e("div", Wr, [
                e("div", Yr, [
                  e("span", Xr, a(g.user.email.charAt(0).toUpperCase()), 1)
                ]),
                e("div", Qr, [
                  e("div", Zr, [
                    e("p", eo, a(g.user.email), 1),
                    g.user.deleted_at ? (n(), i("span", to, a(d(o)("admin.usage.userDeletedBadge")), 1)) : U("", !0),
                    g.user.username ? (n(), i("span", ao, a(g.user.username), 1)) : U("", !0)
                  ]),
                  e("p", so, a(d(o)("admin.users.createdAt")) + ": " + a(d(yt)(g.user.created_at)), 1)
                ]),
                e("div", ro, [
                  e("p", oo, a(d(o)("admin.users.currentBalance")), 1),
                  e("p", no, " $" + a(((ee = g.user.balance) == null ? void 0 : ee.toFixed(2)) || "0.00"), 1)
                ])
              ]),
              e("div", lo, [
                e("p", {
                  class: "min-w-0 flex-1 truncate text-xs text-gray-500 dark:text-dark-400",
                  title: g.user.notes || ""
                }, [
                  g.user.notes ? (n(), i(X, { key: 0 }, [
                    ie(a(d(o)("admin.users.notes")) + ": " + a(g.user.notes), 1)
                  ], 64)) : (n(), i(X, { key: 1 }, [
                    ie(" ")
                  ], 64))
                ], 8, io),
                e("p", uo, [
                  ie(a(d(o)("admin.users.totalRecharged")) + ": ", 1),
                  e("span", co, "$" + a($.value.toFixed(2)), 1)
                ])
              ])
            ]),
            e("div", po, [
              M(ne, {
                modelValue: f.value,
                "onUpdate:modelValue": A[0] || (A[0] = (O) => f.value = O),
                options: q.value,
                class: "w-56",
                onChange: A[1] || (A[1] = (O) => V(1))
              }, null, 8, ["modelValue", "options"]),
              g.hideActions ? U("", !0) : (n(), i("button", {
                key: 0,
                onClick: A[2] || (A[2] = (O) => w("deposit")),
                class: "flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:border-dark-600 dark:bg-dark-800 dark:text-gray-300 dark:hover:bg-dark-700"
              }, [
                M(Me, {
                  name: "plus",
                  size: "sm",
                  class: "text-zo-signal-500",
                  "stroke-width": 2
                }),
                ie(" " + a(d(o)("admin.users.deposit")), 1)
              ])),
              g.hideActions ? U("", !0) : (n(), i("button", {
                key: 1,
                onClick: A[3] || (A[3] = (O) => w("withdraw")),
                class: "flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:border-dark-600 dark:bg-dark-800 dark:text-gray-300 dark:hover:bg-dark-700"
              }, [
                A[7] || (A[7] = e("svg", {
                  class: "h-4 w-4 text-zo-alert-500",
                  fill: "none",
                  viewBox: "0 0 24 24",
                  stroke: "currentColor"
                }, [
                  e("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M20 12H4"
                  })
                ], -1)),
                ie(" " + a(d(o)("admin.users.withdraw")), 1)
              ]))
            ]),
            c.value ? (n(), i("div", mo, [...A[8] || (A[8] = [
              e("svg", {
                class: "h-8 w-8 animate-spin text-primary-500",
                fill: "none",
                viewBox: "0 0 24 24"
              }, [
                e("circle", {
                  class: "opacity-25",
                  cx: "12",
                  cy: "12",
                  r: "10",
                  stroke: "currentColor",
                  "stroke-width": "4"
                }),
                e("path", {
                  class: "opacity-75",
                  fill: "currentColor",
                  d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                })
              ], -1)
            ])])) : p.value.length === 0 ? (n(), i("div", go, [
              e("p", yo, a(d(o)("admin.users.noBalanceHistory")), 1)
            ])) : (n(), i("div", vo, [
              (n(!0), i(X, null, de(p.value, (O) => (n(), i("div", {
                key: O.id,
                class: "rounded-xl border border-gray-200 bg-white p-4 dark:border-dark-600 dark:bg-dark-800"
              }, [
                e("div", _o, [
                  e("div", fo, [
                    e("div", {
                      class: re([
                        "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg",
                        L(O)
                      ])
                    }, [
                      M(Me, {
                        name: r(O),
                        size: "sm",
                        class: re(I(O))
                      }, null, 8, ["name", "class"])
                    ], 2),
                    e("div", null, [
                      e("p", xo, a(Z(O)), 1),
                      O.notes ? (n(), i("p", {
                        key: 0,
                        class: "mt-0.5 text-xs text-gray-500 dark:text-dark-400",
                        title: O.notes
                      }, a(O.notes.length > 60 ? O.notes.substring(0, 55) + "..." : O.notes), 9, ko)) : U("", !0),
                      e("p", bo, a(d(yt)(O.used_at || O.created_at)), 1)
                    ])
                  ]),
                  e("div", ho, [
                    e("p", {
                      class: re(["text-sm font-semibold", H(O)])
                    }, a(oe(O)), 3),
                    K(O.type) ? (n(), i("p", wo, a(d(o)("redeem.adminAdjustment")), 1)) : (n(), i("p", $o, a(O.code.slice(0, 8)) + "... ", 1))
                  ])
                ])
              ]))), 128))
            ])),
            T.value > 1 ? (n(), i("div", So, [
              e("button", {
                disabled: v.value <= 1,
                class: "btn btn-secondary px-3 py-1 text-sm",
                onClick: A[4] || (A[4] = (O) => V(v.value - 1))
              }, a(d(o)("pagination.previous")), 9, Co),
              e("span", To, a(v.value) + " / " + a(T.value), 1),
              e("button", {
                disabled: v.value >= T.value,
                class: "btn btn-secondary px-3 py-1 text-sm",
                onClick: A[5] || (A[5] = (O) => V(v.value + 1))
              }, a(d(o)("pagination.next")), 9, Do)
            ])) : U("", !0)
          ])) : U("", !0)
        ];
      }),
      _: 1
    }, 8, ["show", "title"]));
  }
});
function Lo(g) {
  const z = {
    P0: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    P1: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900/30 dark:text-zo-alert-400",
    P2: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900/30 dark:text-zo-alert-400",
    P3: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
  };
  return z[String(g || "")] || z.P3;
}
function Eo(g) {
  const z = new Date(g);
  return Number.isNaN(z.getTime()) ? "" : `${String(z.getMonth() + 1).padStart(2, "0")}-${String(z.getDate()).padStart(2, "0")} ${String(z.getHours()).padStart(2, "0")}:${String(z.getMinutes()).padStart(2, "0")}:${String(z.getSeconds()).padStart(2, "0")}`;
}
function Uo(g, z) {
  switch ((g || "").toLowerCase()) {
    case "auth":
      return "auth";
    case "routing":
      return "service_unavailable";
    case "account_auth":
    case "upstream":
    case "network":
      return "upstream";
    case "internal":
      return "internal";
    case "request":
      switch ((z || "").toLowerCase()) {
        case "rate_limit_error":
          return "rate_limit";
        case "billing_error":
        case "subscription_error":
          return "quota";
        case "invalid_request_error":
          return "invalid_request";
        case "cyber_policy":
        case "claude_safeguard":
          return "cyber";
      }
  }
  return "other";
}
const zo = { class: "flex h-full min-h-0 flex-col" }, Ro = ["title"], Ao = { class: "max-w-[320px] space-y-1 text-xs" }, Mo = { class: "break-all text-gray-700 dark:text-gray-300" }, Io = { class: "font-medium text-gray-500 dark:text-gray-400" }, Bo = { class: "ml-1" }, Fo = {
  key: 0,
  class: "break-all text-gray-700 dark:text-gray-300"
}, Vo = { class: "font-medium text-gray-500 dark:text-gray-400" }, Oo = { class: "ml-1" }, No = { class: "text-sm text-gray-900 dark:text-white" }, Po = {
  key: 0,
  class: "space-y-0.5 text-xs"
}, jo = { class: "break-all font-medium text-gray-900 dark:text-white" }, Ko = { class: "break-all text-gray-500 dark:text-gray-400" }, Ho = {
  key: 1,
  class: "text-sm font-medium text-gray-900 dark:text-white"
}, Go = {
  key: 2,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Jo = ["title"], Wo = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Yo = {
  key: 0,
  class: "text-sm"
}, Xo = ["title", "onClick"], Qo = {
  key: 1,
  class: "font-medium text-gray-900 dark:text-white"
}, Zo = { class: "ml-1 text-gray-500 dark:text-gray-400" }, en = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, tn = {
  key: 0,
  class: "text-sm"
}, an = { class: "text-gray-900 dark:text-white" }, sn = {
  key: 0,
  class: "ml-1 inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-rose-100 text-rose-600 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/20 dark:text-rose-400 dark:ring-rose-500/30"
}, rn = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, on = ["title"], nn = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, ln = { class: "text-sm text-gray-900 dark:text-white" }, dn = { class: "flex items-center gap-1.5" }, un = {
  key: 1,
  class: "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-800 dark:bg-dark-700 dark:text-gray-200"
}, cn = ["title"], pn = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, mn = ["title"], gn = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, yn = { key: 0 }, vn = { class: "text-sm font-mono text-gray-600 dark:text-gray-400" }, _n = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, fn = ["title", "onClick"], xn = { class: "flex-shrink-0" }, kn = /* @__PURE__ */ ge({
  __name: "OpsErrorLogTable",
  props: {
    rows: {},
    total: {},
    loading: { type: Boolean },
    page: {},
    pageSize: {},
    userClickable: { type: Boolean },
    visibleColumnKeys: {},
    summaryFirst: { type: Boolean },
    flat: { type: Boolean }
  },
  emits: ["openErrorDetail", "update:page", "update:pageSize", "ipGeoBatchFailed", "sort", "userClick"],
  setup(g, { emit: z }) {
    const { t } = _e(), w = j(() => [
      { key: "user", label: t("admin.ops.errorLog.user") },
      { key: "api_key", label: t("admin.ops.errorLog.apiKey") },
      { key: "account", label: t("admin.ops.errorLog.account") },
      { key: "platform", label: t("admin.ops.errorLog.platform") },
      { key: "model", label: t("admin.ops.errorLog.model"), sortable: !0 },
      { key: "endpoint", label: t("admin.ops.errorLog.endpoint") },
      { key: "group", label: t("admin.ops.errorLog.group") },
      { key: "type", label: t("admin.ops.errorLog.type") },
      { key: "category", label: t("usage.errors.category") },
      { key: "status", label: t("admin.ops.errorLog.status"), sortable: !0 },
      { key: "message", label: t("admin.ops.errorLog.message") },
      { key: "created_at", label: t("admin.ops.errorLog.time"), sortable: !0 },
      { key: "user_agent", label: t("usage.userAgent") },
      { key: "client_ip", label: t("admin.ops.errorLog.ip") },
      { key: "actions", label: t("admin.ops.errorLog.action") }
    ]), o = j(() => {
      const x = f.visibleColumnKeys ? w.value.filter((m) => f.visibleColumnKeys.includes(m.key)) : w.value;
      return f.summaryFirst ? [
        ...x.filter((m) => m.key === "created_at"),
        ...x.filter((m) => m.key === "message"),
        ...x.filter((m) => m.key !== "created_at" && m.key !== "message")
      ] : x;
    });
    function p(x) {
      const m = String(x.phase || "").toLowerCase(), r = String(x.error_owner || "").toLowerCase();
      return m === "upstream" && r === "provider";
    }
    function c(x) {
      const m = String(x.requested_model || "").trim(), r = String(x.upstream_model || "").trim();
      return !!m && !!r && m !== r;
    }
    function v(x) {
      const m = String(x.upstream_model || "").trim();
      if (m) return m;
      const r = String(x.requested_model || "").trim();
      return r || String(x.model || "").trim();
    }
    function F(x) {
      switch (x) {
        case 1:
          return t("admin.ops.errorLog.requestTypeSync");
        case 2:
          return t("admin.ops.errorLog.requestTypeStream");
        case 3:
          return t("admin.ops.errorLog.requestTypeWs");
        default:
          return "";
      }
    }
    function $(x) {
      const m = String(x.phase || "").toLowerCase(), r = String(x.error_owner || "").toLowerCase();
      return p(x) ? { label: t("admin.ops.errorLog.typeUpstream"), className: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" } : m === "request" && r === "client" ? { label: t("admin.ops.errorLog.typeRequest"), className: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900 dark:text-zo-alert-200" } : m === "auth" && r === "client" ? { label: t("admin.ops.errorLog.typeAuth"), className: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" } : m === "account_auth" ? { label: t("admin.ops.errorLog.typeAccountAuth"), className: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900 dark:text-zo-alert-200" } : m === "routing" && r === "platform" ? { label: t("admin.ops.errorLog.typeRouting"), className: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200" } : m === "internal" && r === "platform" ? { label: t("admin.ops.errorLog.typeInternal"), className: "bg-gray-100 text-gray-800 dark:bg-dark-700 dark:text-gray-200" } : { label: m || r || t("common.unknown"), className: "bg-gray-100 text-gray-800 dark:bg-dark-700 dark:text-gray-200" };
    }
    const f = g, T = z;
    function q(x, m) {
      T("sort", Oa(x), m);
    }
    const V = ja;
    function K(x) {
      var m;
      if (!x) return "";
      if (x.startsWith("{") || x.startsWith("["))
        try {
          const r = JSON.parse(x);
          if ((m = r == null ? void 0 : r.error) != null && m.message) return String(r.error.message);
          if (r != null && r.message) return String(r.message);
          if (r != null && r.detail) return String(r.detail);
          if (typeof r == "object") return JSON.stringify(r).substring(0, 150);
        } catch {
        }
      return x.includes("context deadline exceeded") ? t("admin.ops.errorLog.commonErrors.contextDeadlineExceeded") : x.includes("connection refused") ? t("admin.ops.errorLog.commonErrors.connectionRefused") : x.toLowerCase().includes("rate limit") ? t("admin.ops.errorLog.commonErrors.rateLimit") : x.length > 200 ? x.substring(0, 200) + "..." : x;
    }
    return (x, m) => (n(), i("div", zo, [
      e("div", {
        class: re(["flex min-h-0 flex-1 flex-col overflow-hidden", g.flat ? "" : "card"])
      }, [
        M(Fa, {
          ips: g.rows.map((r) => r.client_ip),
          onFailed: m[0] || (m[0] = (r) => T("ipGeoBatchFailed"))
        }, null, 8, ["ips"]),
        M(Va, {
          columns: o.value,
          data: g.rows,
          loading: g.loading,
          "clickable-rows": "",
          "server-side-sort": "",
          "default-sort-key": "created_at",
          "default-sort-order": "desc",
          onSort: q,
          onRowClick: m[2] || (m[2] = (r) => T("openErrorDetail", r.id))
        }, {
          "cell-created_at": J(({ row: r }) => [
            e("span", {
              class: "text-sm text-gray-600 dark:text-gray-400",
              title: r.request_id || r.client_request_id
            }, a(d(Eo)(r.created_at)), 9, Ro)
          ]),
          "cell-type": J(({ row: r }) => [
            e("span", {
              class: re(["inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", $(r).className])
            }, a($(r).label), 3)
          ]),
          "cell-endpoint": J(({ row: r }) => {
            var L, I;
            return [
              e("div", Ao, [
                e("div", Mo, [
                  e("span", Io, a(d(t)("usage.inbound")) + ":", 1),
                  e("span", Bo, a(((L = r.inbound_endpoint) == null ? void 0 : L.trim()) || "-"), 1)
                ]),
                r.upstream_endpoint ? (n(), i("div", Fo, [
                  e("span", Vo, a(d(t)("usage.upstream")) + ":", 1),
                  e("span", Oo, a(((I = r.upstream_endpoint) == null ? void 0 : I.trim()) || "-"), 1)
                ])) : U("", !0)
              ])
            ];
          }),
          "cell-platform": J(({ row: r }) => [
            e("span", No, a(r.platform || "-"), 1)
          ]),
          "cell-model": J(({ row: r }) => [
            c(r) ? (n(), i("div", Po, [
              e("div", jo, a(r.requested_model), 1),
              e("div", Ko, [
                m[5] || (m[5] = e("span", { class: "mr-0.5" }, "↳", -1)),
                ie(a(r.upstream_model), 1)
              ])
            ])) : v(r) ? (n(), i("span", Ho, a(v(r)), 1)) : (n(), i("span", Go, "-"))
          ]),
          "cell-group": J(({ row: r }) => [
            r.group_id ? (n(), i("span", {
              key: 0,
              class: "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
              title: d(t)("admin.ops.errorLog.id") + " " + r.group_id
            }, a(r.group_name || "#" + r.group_id), 9, Jo)) : (n(), i("span", Wo, "-"))
          ]),
          "cell-user": J(({ row: r }) => [
            r.user_id ? (n(), i("div", Yo, [
              g.userClickable && r.user_email ? (n(), i("button", {
                key: 0,
                class: "font-medium text-primary-600 underline decoration-dashed underline-offset-2 transition-colors hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
                title: d(t)("admin.usage.clickToViewBalance"),
                onClick: ct((L) => T("userClick", r.user_id, r.user_email), ["stop"])
              }, a(r.user_email), 9, Xo)) : (n(), i("span", Qo, a(r.user_email || "-"), 1)),
              e("span", Zo, "#" + a(r.user_id), 1)
            ])) : (n(), i("span", en, "-"))
          ]),
          "cell-api_key": J(({ row: r }) => [
            r.api_key_id || r.api_key_name ? (n(), i("div", tn, [
              e("span", an, a(r.api_key_name || "#" + r.api_key_id), 1),
              r.api_key_deleted ? (n(), i("span", sn, a(d(t)("admin.ops.errorLog.keyDeletedBadge")), 1)) : U("", !0)
            ])) : (n(), i("span", rn, "-"))
          ]),
          "cell-account": J(({ row: r }) => [
            r.account_id ? (n(), i("span", {
              key: 0,
              class: "text-sm text-gray-900 dark:text-white",
              title: d(t)("admin.ops.errorLog.accountId") + " " + r.account_id
            }, a(r.account_name || "#" + r.account_id), 9, on)) : (n(), i("span", nn, "-"))
          ]),
          "cell-category": J(({ row: r }) => [
            e("span", ln, a(d(t)("usage.errors.categories." + d(Uo)(r.phase, r.type))), 1)
          ]),
          "cell-status": J(({ row: r }) => [
            e("div", dn, [
              e("span", {
                class: re(["inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", d(V)(r.status_code)])
              }, a(r.status_code), 3),
              r.severity ? (n(), i("span", {
                key: 0,
                class: re(["rounded px-1.5 py-0.5 text-[10px] font-medium", d(Lo)(r.severity)])
              }, a(r.severity), 3)) : U("", !0),
              r.request_type != null && r.request_type > 0 ? (n(), i("span", un, a(F(r.request_type)), 1)) : U("", !0)
            ])
          ]),
          "cell-message": J(({ row: r }) => [
            r.message ? (n(), i("span", {
              key: 0,
              class: "block max-w-[280px] truncate text-sm text-gray-600 dark:text-gray-400",
              title: r.message
            }, a(K(r.message) || "-"), 9, cn)) : (n(), i("span", pn, "-"))
          ]),
          "cell-user_agent": J(({ row: r }) => [
            r.user_agent ? (n(), i("span", {
              key: 0,
              class: "block max-w-[320px] truncate text-sm text-gray-600 dark:text-gray-400",
              title: r.user_agent
            }, a(r.user_agent), 9, mn)) : (n(), i("span", gn, "-"))
          ]),
          "cell-client_ip": J(({ row: r }) => [
            e("div", {
              onClick: m[1] || (m[1] = ct(() => {
              }, ["stop"]))
            }, [
              r.client_ip ? (n(), i("div", yn, [
                e("span", vn, a(r.client_ip), 1),
                M(Pa, {
                  ip: r.client_ip
                }, null, 8, ["ip"])
              ])) : (n(), i("span", _n, "-"))
            ])
          ]),
          "cell-actions": J(({ row: r }) => [
            e("button", {
              type: "button",
              class: "rounded p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-primary-600 dark:hover:bg-dark-600 dark:hover:text-primary-400",
              title: d(t)("admin.ops.errorLog.details"),
              onClick: ct((L) => T("openErrorDetail", r.id), ["stop"])
            }, [...m[6] || (m[6] = [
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
                  d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                })
              ], -1)
            ])], 8, fn)
          ]),
          empty: J(() => [
            M(Na, {
              message: d(t)("admin.ops.errorLog.noErrors")
            }, null, 8, ["message"])
          ]),
          _: 1
        }, 8, ["columns", "data", "loading"])
      ], 2),
      e("div", xn, [
        g.total > 0 ? (n(), ve(ft, {
          key: 0,
          total: g.total,
          page: g.page,
          "page-size": g.pageSize,
          "onUpdate:page": m[3] || (m[3] = (r) => T("update:page", r)),
          "onUpdate:pageSize": m[4] || (m[4] = (r) => T("update:pageSize", r))
        }, null, 8, ["total", "page", "page-size"])) : U("", !0)
      ])
    ]));
  }
}), bn = /* @__PURE__ */ new Set([
  "upstream request failed",
  "upstream request failed after retries",
  "upstream gateway error",
  "upstream service temporarily unavailable"
]);
function hn(g) {
  const z = String(g || "").trim();
  if (!z) return null;
  try {
    const t = JSON.parse(z), w = t == null ? void 0 : t.error;
    if (!w || typeof w != "object") return null;
    const o = typeof w.type == "string" ? w.type.trim() : "", p = typeof w.message == "string" ? w.message.trim() : "";
    return !o && !p ? null : { type: o, message: p };
  } catch {
    return null;
  }
}
function wn(g) {
  const z = hn(g);
  return !z || z.type !== "upstream_error" ? !1 : bn.has(z.message.toLowerCase());
}
function Qt(g) {
  if (!g) return "";
  const z = [
    g.upstream_error_detail,
    g.upstream_errors,
    g.upstream_error_message
  ];
  for (const t of z) {
    const w = String(t || "").trim();
    if (w && !(w === "[]" || w === "{}" || w.toLowerCase() === "null"))
      return w;
  }
  return "";
}
function $n(g, z) {
  if (!g) return "";
  const t = Qt(g), w = String(g.error_body || "").trim();
  return z === "upstream" ? t || w : !w || t && wn(w) ? t : w;
}
function Sn(g) {
  const z = String(g || "").trim();
  if (!z) return [];
  let t;
  try {
    t = JSON.parse(z);
  } catch {
    return [];
  }
  if (!Array.isArray(t)) return [];
  const w = [], o = /* @__PURE__ */ new Set();
  for (const p of t) {
    const c = p == null ? void 0 : p.reported_headers;
    if (!p || !c || typeof c != "object" || Array.isArray(c)) continue;
    const v = Object.entries(c).filter(([f, T]) => !!f && typeof T == "string" && T !== "").map(([f, T]) => ({ name: f, value: T })).sort((f, T) => f.name.localeCompare(T.name));
    if (!v.length) continue;
    const F = typeof p.account_id == "number" && p.account_id > 0 ? p.account_id : null, $ = JSON.stringify([F, v]);
    o.has($) || (o.add($), w.push({ key: $, accountId: F, accountName: String(p.account_name || "").trim(), headers: v }));
  }
  return w;
}
const Cn = {
  key: 0,
  class: "flex items-center justify-center py-16"
}, Tn = { class: "flex flex-col items-center gap-3" }, Dn = { class: "text-sm font-medium text-gray-500 dark:text-gray-400" }, qn = {
  key: 1,
  class: "py-10 text-center text-sm text-gray-500 dark:text-gray-400"
}, Ln = {
  key: 2,
  class: "space-y-6 p-6"
}, En = { class: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" }, Un = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, zn = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Rn = { class: "mt-1 break-all font-mono text-sm font-medium text-gray-900 dark:text-white" }, An = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, Mn = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, In = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, Bn = {
  key: 0,
  class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900"
}, Fn = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Vn = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, On = {
  key: 1,
  class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900"
}, Nn = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Pn = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, jn = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, Kn = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Hn = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, Gn = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, Jn = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Wn = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, Yn = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, Xn = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Qn = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, Zn = { class: "font-mono" }, el = { class: "font-mono text-primary-600 dark:text-primary-400" }, tl = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, al = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, sl = { class: "mt-1 break-all font-mono text-sm font-medium text-gray-900 dark:text-white" }, rl = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, ol = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, nl = { class: "mt-1 break-all font-mono text-sm font-medium text-gray-900 dark:text-white" }, ll = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, il = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, dl = { class: "mt-1" }, ul = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, cl = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, pl = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, ml = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, gl = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, yl = ["title"], vl = {
  key: 2,
  class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900"
}, _l = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, fl = { class: "mt-1 font-mono text-sm font-medium text-gray-900 dark:text-white" }, xl = {
  key: 0,
  class: "rounded-xl bg-gray-50 p-6 dark:bg-dark-900",
  "data-testid": "error-detail-reported-headers"
}, kl = { class: "text-sm font-black uppercase tracking-wider text-gray-900 dark:text-white" }, bl = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, hl = { class: "mt-4 space-y-3" }, wl = {
  key: 0,
  class: "flex items-center gap-2 border-b border-gray-100 px-4 py-2 text-xs dark:border-dark-700"
}, $l = { class: "text-gray-400" }, Sl = { class: "font-medium text-gray-900 dark:text-white" }, Cl = {
  key: 0,
  class: "font-mono text-gray-400"
}, Tl = { class: "divide-y divide-gray-100 dark:divide-dark-700" }, Dl = { class: "w-2/5 min-w-0 flex-shrink-0 break-all font-mono text-xs text-gray-500 dark:text-gray-400 sm:w-1/3" }, ql = { class: "min-w-0 flex-1 break-all font-mono text-sm font-medium text-gray-900 dark:text-white" }, Ll = ["onClick"], El = { class: "rounded-xl bg-gray-50 p-6 dark:bg-dark-900" }, Ul = { class: "text-sm font-black uppercase tracking-wider text-gray-900 dark:text-white" }, zl = { class: "mt-4 max-h-[520px] overflow-auto rounded-xl border border-gray-200 bg-white p-4 text-xs text-gray-800 dark:border-dark-700 dark:bg-dark-800 dark:text-gray-100" }, Rl = {
  key: 1,
  class: "rounded-xl bg-gray-50 p-6 dark:bg-dark-900"
}, Al = { class: "flex flex-wrap items-center justify-between gap-2" }, Ml = { class: "text-sm font-black uppercase tracking-wider text-gray-900 dark:text-white" }, Il = {
  key: 0,
  class: "text-xs text-gray-500 dark:text-gray-400"
}, Bl = {
  key: 0,
  class: "mt-3 text-sm text-gray-500 dark:text-gray-400"
}, Fl = {
  key: 1,
  class: "mt-4 space-y-3"
}, Vl = { class: "flex flex-wrap items-center justify-between gap-2" }, Ol = { class: "text-xs font-black text-gray-900 dark:text-white" }, Nl = {
  key: 0,
  class: "ml-2 rounded-md bg-gray-100 px-2 py-0.5 font-mono text-[10px] font-bold text-gray-700 dark:bg-dark-700 dark:text-gray-200"
}, Pl = { class: "flex items-center gap-2" }, jl = { class: "font-mono text-xs text-gray-500 dark:text-gray-400" }, Kl = ["disabled", "title", "onClick"], Hl = { class: "mt-3 grid grid-cols-1 gap-2 text-xs text-gray-600 dark:text-gray-300 sm:grid-cols-2" }, Gl = { class: "text-gray-400" }, Jl = { class: "ml-1 font-mono" }, Wl = { class: "text-gray-400" }, Yl = { class: "ml-1 font-mono" }, Xl = {
  key: 0,
  class: "mt-3 break-words text-sm font-medium text-gray-900 dark:text-white"
}, Ql = {
  key: 1,
  class: "mt-3 max-h-[240px] overflow-auto rounded-xl border border-gray-200 bg-gray-50 p-3 text-xs text-gray-800 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-100"
}, Zl = /* @__PURE__ */ ge({
  __name: "OpsErrorDetailModal",
  props: {
    show: { type: Boolean },
    errorId: {},
    errorType: {}
  },
  emits: ["update:show"],
  setup(g, { emit: z }) {
    const t = g, w = z, { t: o } = _e(), p = _t(), c = y(!1), v = y(null), F = j(() => t.errorType === "request"), $ = j(() => {
      var S, D;
      return ((S = v.value) == null ? void 0 : S.request_id) || ((D = v.value) == null ? void 0 : D.client_request_id) || "";
    }), f = j(() => $n(v.value, t.errorType)), { copyToClipboard: T } = La(), q = j(() => {
      var S;
      return Sn((S = v.value) == null ? void 0 : S.upstream_errors);
    });
    function V(S, D) {
      T(`${S}: ${D}`, o("admin.ops.errorDetail.reportedHeaders.copied"));
    }
    const K = j(() => t.errorId ? o("admin.ops.errorDetail.titleWithId", { id: String(t.errorId) }) : o("admin.ops.errorDetail.title")), x = j(() => o("admin.ops.errorDetail.noErrorSelected"));
    function m(S) {
      if (!S) return !1;
      const D = String(S.phase || "").toLowerCase(), C = String(S.error_owner || "").toLowerCase();
      return D === "upstream" && C === "provider";
    }
    function r(S) {
      switch (S) {
        case 1:
          return o("admin.ops.errorDetail.requestTypeSync");
        case 2:
          return o("admin.ops.errorDetail.requestTypeStream");
        case 3:
          return o("admin.ops.errorDetail.requestTypeWs");
        default:
          return o("admin.ops.errorDetail.requestTypeUnknown");
      }
    }
    function L(S) {
      if (!S) return !1;
      const D = String(S.requested_model || "").trim(), C = String(S.upstream_model || "").trim();
      return !!D && !!C && D !== C;
    }
    function I(S) {
      if (!S) return "";
      const D = String(S.upstream_model || "").trim();
      if (D) return D;
      const C = String(S.requested_model || "").trim();
      return C || String(S.model || "").trim();
    }
    const H = y([]), Z = y(!1), oe = j(() => H.value), h = y(/* @__PURE__ */ new Set());
    function A(S) {
      const D = Qt(S);
      return D || String(S.error_body || "").trim();
    }
    function ee(S) {
      const D = new Set(h.value);
      D.has(S) ? D.delete(S) : D.add(S), h.value = D;
    }
    async function O(S) {
      Z.value = !0;
      try {
        const D = await mt.listRequestErrorUpstreamErrors(
          S,
          { page: 1, page_size: 100, view: "all" },
          { include_detail: !0 }
        );
        H.value = D.items || [];
      } catch (D) {
        console.error("[OpsErrorDetailModal] Failed to load correlated upstream errors", D), H.value = [];
      } finally {
        Z.value = !1;
      }
    }
    function te() {
      w("update:show", !1);
    }
    function Q(S) {
      if (!S) return "N/A";
      try {
        return JSON.stringify(JSON.parse(S), null, 2);
      } catch {
        return S;
      }
    }
    async function ye(S) {
      var D;
      c.value = !0;
      try {
        const P = (t.errorType || (((D = v.value) == null ? void 0 : D.phase) === "upstream" ? "upstream" : "request")) === "upstream" ? await mt.getUpstreamErrorDetail(S) : await mt.getRequestErrorDetail(S);
        v.value = P;
      } catch (C) {
        v.value = null, p.showError((C == null ? void 0 : C.message) || o("admin.ops.failedToLoadErrorDetail"));
      } finally {
        c.value = !1;
      }
    }
    me(
      () => [t.show, t.errorId],
      ([S, D]) => {
        if (!S) {
          v.value = null;
          return;
        }
        typeof D == "number" && D > 0 && (h.value = /* @__PURE__ */ new Set(), ye(D), t.errorType === "request" ? O(D) : H.value = []);
      },
      { immediate: !0 }
    );
    const pe = j(() => {
      var D;
      const S = ((D = v.value) == null ? void 0 : D.status_code) ?? 0;
      return S >= 500 ? "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-900/30 dark:text-red-400 dark:ring-red-500/30" : S === 429 ? "bg-purple-50 text-purple-700 ring-purple-600/20 dark:bg-purple-900/30 dark:text-purple-400 dark:ring-purple-500/30" : S >= 400 ? "bg-zo-alert-50 text-zo-alert-700 ring-zo-alert-600/20 dark:bg-zo-alert-900/30 dark:text-zo-alert-400 dark:ring-zo-alert-500/30" : "bg-gray-50 text-gray-700 ring-gray-600/20 dark:bg-gray-900/30 dark:text-gray-400 dark:ring-gray-500/30";
    });
    return (S, D) => (n(), ve(Fe, {
      show: g.show,
      title: K.value,
      width: "full",
      "close-on-click-outside": !0,
      onClose: te
    }, {
      default: J(() => [
        c.value ? (n(), i("div", Cn, [
          e("div", Tn, [
            D[0] || (D[0] = e("div", { class: "h-8 w-8 animate-spin rounded-full border-b-2 border-primary-600" }, null, -1)),
            e("div", Dn, a(d(o)("admin.ops.errorDetail.loading")), 1)
          ])
        ])) : v.value ? (n(), i("div", Ln, [
          e("div", En, [
            e("div", Un, [
              e("div", zn, a(d(o)("admin.ops.errorDetail.requestId")), 1),
              e("div", Rn, a($.value || "—"), 1)
            ]),
            e("div", An, [
              e("div", Mn, a(d(o)("admin.ops.errorDetail.time")), 1),
              e("div", In, a(d(yt)(v.value.created_at)), 1)
            ]),
            !m(v.value) || g.errorType !== "upstream" && (v.value.user_email || v.value.user_id != null) ? (n(), i("div", Bn, [
              e("div", Fn, a(d(o)("admin.ops.errorDetail.user")), 1),
              e("div", Vn, a(v.value.user_email || (v.value.user_id != null ? String(v.value.user_id) : "—")), 1)
            ])) : U("", !0),
            m(v.value) ? (n(), i("div", On, [
              e("div", Nn, a(d(o)("admin.ops.errorDetail.account")), 1),
              e("div", Pn, a(v.value.account_name || (v.value.account_id != null ? String(v.value.account_id) : "—")), 1)
            ])) : U("", !0),
            e("div", jn, [
              e("div", Kn, a(d(o)("admin.ops.errorDetail.platform")), 1),
              e("div", Hn, a(v.value.platform || "—"), 1)
            ]),
            e("div", Gn, [
              e("div", Jn, a(d(o)("admin.ops.errorDetail.group")), 1),
              e("div", Wn, a(v.value.group_name || (v.value.group_id != null ? String(v.value.group_id) : "—")), 1)
            ]),
            e("div", Yn, [
              e("div", Xn, a(d(o)("admin.ops.errorDetail.model")), 1),
              e("div", Qn, [
                L(v.value) ? (n(), i(X, { key: 0 }, [
                  e("span", Zn, a(v.value.requested_model), 1),
                  D[1] || (D[1] = e("span", { class: "mx-1 text-gray-400" }, "→", -1)),
                  e("span", el, a(v.value.upstream_model), 1)
                ], 64)) : (n(), i(X, { key: 1 }, [
                  ie(a(I(v.value) || "—"), 1)
                ], 64))
              ])
            ]),
            e("div", tl, [
              e("div", al, a(d(o)("admin.ops.errorDetail.inboundEndpoint")), 1),
              e("div", sl, a(v.value.inbound_endpoint || "—"), 1)
            ]),
            e("div", rl, [
              e("div", ol, a(d(o)("admin.ops.errorDetail.upstreamEndpoint")), 1),
              e("div", nl, a(v.value.upstream_endpoint || "—"), 1)
            ]),
            e("div", ll, [
              e("div", il, a(d(o)("admin.ops.errorDetail.status")), 1),
              e("div", dl, [
                e("span", {
                  class: re(["inline-flex items-center rounded-lg px-2 py-1 text-xs font-black ring-1 ring-inset shadow-sm", pe.value])
                }, a(v.value.status_code), 3)
              ])
            ]),
            e("div", ul, [
              e("div", cl, a(d(o)("admin.ops.errorDetail.requestType")), 1),
              e("div", pl, a(r(v.value.request_type)), 1)
            ]),
            e("div", ml, [
              e("div", gl, a(d(o)("admin.ops.errorDetail.message")), 1),
              e("div", {
                class: "mt-1 truncate text-sm font-medium text-gray-900 dark:text-white",
                title: v.value.message
              }, a(v.value.message || "—"), 9, yl)
            ]),
            v.value.api_key_prefix ? (n(), i("div", vl, [
              e("div", _l, a(d(o)("admin.ops.errorDetail.apiKeyPrefix")), 1),
              e("div", fl, a(v.value.api_key_prefix), 1)
            ])) : U("", !0)
          ]),
          q.value.length ? (n(), i("div", xl, [
            e("h3", kl, a(d(o)("admin.ops.errorDetail.reportedHeaders.title")), 1),
            e("p", bl, a(d(o)("admin.ops.errorDetail.reportedHeaders.hint")), 1),
            e("div", hl, [
              (n(!0), i(X, null, de(q.value, (C) => (n(), i("div", {
                key: C.key,
                class: "overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-dark-700 dark:bg-dark-800"
              }, [
                C.accountName || C.accountId != null ? (n(), i("div", wl, [
                  e("span", $l, a(d(o)("admin.ops.errorDetail.account")), 1),
                  e("span", Sl, a(C.accountName || "—"), 1),
                  C.accountId != null ? (n(), i("span", Cl, "#" + a(C.accountId), 1)) : U("", !0)
                ])) : U("", !0),
                e("div", Tl, [
                  (n(!0), i(X, null, de(C.headers, (P) => (n(), i("div", {
                    key: P.name,
                    class: "flex items-center gap-3 px-4 py-2"
                  }, [
                    e("span", Dl, a(P.name), 1),
                    e("span", ql, a(P.value), 1),
                    e("button", {
                      type: "button",
                      class: "flex-shrink-0 rounded-md px-2 py-1 text-[10px] font-bold text-primary-700 transition-colors hover:bg-primary-50 dark:text-primary-200 dark:hover:bg-dark-700",
                      onClick: (he) => V(P.name, P.value)
                    }, a(d(o)("admin.ops.errorDetail.reportedHeaders.copy")), 9, Ll)
                  ]))), 128))
                ])
              ]))), 128))
            ])
          ])) : U("", !0),
          e("div", El, [
            e("h3", Ul, a(d(o)("admin.ops.errorDetail.responseBody")), 1),
            e("pre", zl, [
              e("code", null, a(Q(f.value || "")), 1)
            ])
          ]),
          F.value ? (n(), i("div", Rl, [
            e("div", Al, [
              e("h3", Ml, a(d(o)("admin.ops.errorDetails.upstreamErrors")), 1),
              Z.value ? (n(), i("div", Il, a(d(o)("common.loading")), 1)) : U("", !0)
            ]),
            !Z.value && !oe.value.length ? (n(), i("div", Bl, a(d(o)("common.noData")), 1)) : (n(), i("div", Fl, [
              (n(!0), i(X, null, de(oe.value, (C, P) => (n(), i("div", {
                key: C.id,
                class: "rounded-xl border border-gray-200 bg-white p-4 dark:border-dark-700 dark:bg-dark-800"
              }, [
                e("div", Vl, [
                  e("div", Ol, [
                    ie(" #" + a(P + 1) + " ", 1),
                    C.type ? (n(), i("span", Nl, a(C.type), 1)) : U("", !0)
                  ]),
                  e("div", Pl, [
                    e("div", jl, a(C.status_code ?? "—"), 1),
                    e("button", {
                      type: "button",
                      class: "inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[10px] font-bold text-primary-700 hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-60 dark:text-primary-200 dark:hover:bg-dark-700",
                      disabled: !A(C),
                      title: A(C) ? "" : d(o)("common.noData"),
                      onClick: (he) => ee(C.id)
                    }, [
                      M(Me, {
                        name: h.value.has(C.id) ? "chevronDown" : "chevronRight",
                        size: "xs",
                        "stroke-width": 2
                      }, null, 8, ["name"]),
                      e("span", null, a(h.value.has(C.id) ? d(o)("admin.ops.errorDetail.responsePreview.collapse") : d(o)("admin.ops.errorDetail.responsePreview.expand")), 1)
                    ], 8, Kl)
                  ])
                ]),
                e("div", Hl, [
                  e("div", null, [
                    e("span", Gl, a(d(o)("admin.ops.errorDetail.upstreamEvent.status")) + ":", 1),
                    e("span", Jl, a(C.status_code ?? "—"), 1)
                  ]),
                  e("div", null, [
                    e("span", Wl, a(d(o)("admin.ops.errorDetail.upstreamEvent.requestId")) + ":", 1),
                    e("span", Yl, a(C.request_id || C.client_request_id || "—"), 1)
                  ])
                ]),
                C.message ? (n(), i("div", Xl, a(C.message), 1)) : U("", !0),
                h.value.has(C.id) ? (n(), i("pre", Ql, [
                  e("code", null, a(Q(A(C))), 1)
                ])) : U("", !0)
              ]))), 128))
            ]))
          ])) : U("", !0)
        ])) : (n(), i("div", qn, a(x.value), 1))
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), ei = { class: "space-y-6" }, ti = { class: "space-y-4" }, ai = { class: "card console-card-motion-glow-only p-4" }, si = { class: "flex flex-wrap items-center gap-4" }, ri = { class: "flex items-center gap-2" }, oi = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, ni = { class: "ml-auto flex items-center gap-2" }, li = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, ii = { class: "w-28" }, di = { class: "grid grid-cols-1 gap-6 lg:grid-cols-2" }, ui = { class: "grid grid-cols-1 gap-6 lg:grid-cols-2" }, ci = { class: "card console-card-motion-glow-only" }, pi = { class: "flex flex-wrap items-center border-b border-gray-200 px-2 dark:border-dark-700 sm:px-4" }, mi = ["onClick"], gi = ["aria-pressed"], yi = { class: "hidden md:inline" }, vi = ["title"], _i = { class: "hidden md:inline" }, fi = {
  key: 0,
  class: "absolute right-0 top-full z-50 mt-1 max-h-80 w-48 overflow-y-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-dark-600 dark:bg-dark-800"
}, xi = ["onClick"], ki = { class: "overflow-hidden rounded-b-2xl" }, bi = { class: "overflow-hidden rounded-b-2xl" }, hi = {
  key: 0,
  class: "overflow-hidden rounded-b-2xl"
}, gt = "usage-hidden-columns", Ze = "usage-hidden-columns-version", et = "request-id-hidden-by-default", Jt = "usage-error-hidden-columns", Di = /* @__PURE__ */ ge({
  __name: "UsageView",
  setup(g, { expose: z }) {
    const { t } = _e(), w = _t(), o = qa(), p = y(null), c = y([]), v = y(!1), F = y(!1), $ = y([]), f = y([]), T = y([]), q = y([]), V = y([]), K = y(!1), x = y(!1), m = y("hour"), r = y("tokens"), L = y("requested"), I = Re({
      requested: !1,
      upstream: !1,
      mapping: !1
    }), H = y("tokens"), Z = y("tokens"), oe = y("inbound"), h = y([]), A = y([]), ee = y([]), O = y(!1);
    let te = null, Q = null, ye = 0, pe = 0, S = 0;
    const D = Re({ show: !1, progress: 0, current: 0, total: 0, estimatedTime: "" }), C = y(!1), P = y(!0), he = () => {
      try {
        P.value = localStorage.getItem(jt) !== "false";
      } catch {
        P.value = !0;
      }
    }, Te = () => {
      P.value = !P.value;
      try {
        localStorage.setItem(jt, String(P.value));
      } catch (s) {
        console.error("Failed to save account cost visibility:", s);
      }
    }, we = y(!1), $e = y(null), fe = j(() => {
      const s = {};
      return l.value.user_id && (s.user_id = l.value.user_id), l.value.api_key_id && (s.api_key_id = l.value.api_key_id), l.value.account_id && (s.account_id = l.value.account_id), l.value.group_id && (s.group_id = l.value.group_id), l.value.request_type != null && (s.request_type = l.value.request_type), l.value.billing_type != null && (s.billing_type = l.value.billing_type), s;
    }), E = j(
      () => Array.from(new Set(f.value.map((s) => s.model).filter(Boolean))).sort()
    ), B = async (s) => {
      try {
        const u = await le.users.getById(s, !0);
        $e.value = u, we.value = !0;
      } catch {
        w.showError(t("admin.usage.failedToLoadUser"));
      }
    }, G = (s, u) => {
      var _, N;
      l.value = { ...l.value, user_id: s }, (N = (_ = Le.value) == null ? void 0 : _.setUserKeyword) == null || N.call(_, u || ""), se.value = "usage", Je();
    }, Ve = j(() => [{ value: "day", label: t("admin.dashboard.day") }, { value: "hour", label: t("admin.dashboard.hour") }]), Oe = (s) => {
      const u = s.getFullYear(), _ = String(s.getMonth() + 1).padStart(2, "0"), N = String(s.getDate()).padStart(2, "0");
      return `${u}-${_}-${N}`;
    }, Ne = () => {
      const s = /* @__PURE__ */ new Date(), u = new Date(s.getTime() - 1440 * 60 * 1e3);
      return {
        start: Oe(u),
        end: Oe(s)
      };
    }, De = (s, u) => {
      const _ = (/* @__PURE__ */ new Date(`${s}T00:00:00`)).getTime(), N = (/* @__PURE__ */ new Date(`${u}T00:00:00`)).getTime();
      return Math.ceil((N - _) / (1e3 * 60 * 60 * 24)) <= 1 ? "hour" : "day";
    }, st = Ne(), Y = y(st.start), b = y(st.end), l = y({ user_id: void 0, model: void 0, group_id: void 0, request_type: void 0, billing_type: null, start_date: Y.value, end_date: b.value }), k = Re({ page: 1, page_size: Aa(), total: 0, totalIsLowerBound: !1 }), ue = Re({
      sort_by: "created_at",
      sort_order: "desc"
    }), Se = (s) => Array.isArray(s) ? s.find((u) => typeof u == "string" && u.length > 0) : typeof s == "string" && s.length > 0 ? s : void 0, Pe = (s) => {
      const u = Se(s);
      if (!u) return;
      const _ = Number(u);
      return Number.isFinite(_) ? _ : void 0;
    }, je = () => {
      const s = Se(o.query.start_date), u = Se(o.query.end_date), _ = Pe(o.query.user_id);
      s && (Y.value = s), u && (b.value = u), l.value = {
        ...l.value,
        user_id: _,
        start_date: Y.value,
        end_date: b.value
      }, m.value = De(Y.value, b.value);
    }, Ke = async () => {
      var N, W, ke, Ce, ae, be;
      const s = l.value.user_id;
      if (!s) return;
      const u = (W = (N = Le.value) == null ? void 0 : N.getUserSearchRevision) == null ? void 0 : W.call(N), _ = () => {
        var R, Ie;
        return l.value.user_id === s && ((Ie = (R = Le.value) == null ? void 0 : R.getUserSearchRevision) == null ? void 0 : Ie.call(R)) === u;
      };
      try {
        const R = await le.users.getById(s, !0);
        if (!_()) return;
        (Ce = (ke = Le.value) == null ? void 0 : ke.setUserKeyword) == null || Ce.call(ke, R.email || String(s));
      } catch {
        if (!_()) return;
        (be = (ae = Le.value) == null ? void 0 : ae.setUserKeyword) == null || be.call(ae, String(s));
      }
    }, Zt = (s) => {
      Y.value = s.startDate, b.value = s.endDate, l.value = {
        ...l.value,
        start_date: s.startDate,
        end_date: s.endDate
      }, m.value = De(s.startDate, s.endDate), Je();
    }, xt = (s, u, _) => {
      const N = l.value.request_type, W = N ? Be(N) : l.value.stream;
      return {
        page: s,
        page_size: u,
        exact_total: _,
        ...l.value,
        stream: W === null ? void 0 : W,
        sort_by: ue.sort_by,
        sort_order: ue.sort_order
      };
    }, qe = async () => {
      te == null || te.abort();
      const s = new AbortController();
      te = s, v.value = !0;
      try {
        const u = await le.usage.list(
          xt(k.page, k.page_size, !1),
          { signal: s.signal }
        );
        s.signal.aborted || (c.value = u.items, k.total = u.total, k.totalIsLowerBound = u.total_is_lower_bound === !0);
      } catch (u) {
        (u == null ? void 0 : u.name) !== "AbortError" && console.error("Failed to load usage logs:", u);
      } finally {
        te === s && (v.value = !1);
      }
    }, rt = async (s = !1) => {
      const u = ++pe;
      O.value = !0;
      try {
        const _ = l.value.request_type, N = _ ? Be(_) : l.value.stream, W = await le.usage.getStats({
          ...l.value,
          stream: N === null ? void 0 : N,
          ...s ? { nocache: 1 } : {}
        });
        if (u !== pe) return;
        p.value = W, h.value = W.endpoints || [], A.value = W.upstream_endpoints || [], ee.value = W.endpoint_paths || [];
      } catch (_) {
        if (u !== pe) return;
        console.error("Failed to load usage stats:", _), h.value = [], A.value = [], ee.value = [];
      } finally {
        u === pe && (O.value = !1);
      }
    }, kt = () => {
      I.requested = !1, I.upstream = !1, I.mapping = !1;
    }, He = async (s, u = !1) => {
      if (!u && I[s])
        return;
      const _ = ++S;
      x.value = !0;
      try {
        const N = l.value.request_type, W = N ? Be(N) : l.value.stream, ke = {
          start_date: l.value.start_date || Y.value,
          end_date: l.value.end_date || b.value,
          user_id: l.value.user_id,
          model: l.value.model,
          api_key_id: l.value.api_key_id,
          account_id: l.value.account_id,
          group_id: l.value.group_id,
          request_type: N,
          stream: W === null ? void 0 : W,
          billing_type: l.value.billing_type,
          upstream_model_mismatch: l.value.upstream_model_mismatch
        }, Ce = await le.dashboard.getModelStats({ ...ke, model_source: s });
        if (_ !== S) return;
        const ae = Ce.models || [];
        s === "requested" ? f.value = ae : s === "upstream" ? T.value = ae : q.value = ae, I[s] = !0;
      } catch (N) {
        if (_ !== S) return;
        console.error("Failed to load model stats:", N), s === "requested" ? f.value = [] : s === "upstream" ? T.value = [] : q.value = [], I[s] = !1;
      } finally {
        _ === S && (x.value = !1);
      }
    }, Ge = async () => {
      const s = ++ye;
      K.value = !0;
      try {
        const u = l.value.request_type, _ = u ? Be(u) : l.value.stream, N = await le.dashboard.getSnapshotV2({
          start_date: l.value.start_date || Y.value,
          end_date: l.value.end_date || b.value,
          granularity: m.value,
          user_id: l.value.user_id,
          model: l.value.model,
          api_key_id: l.value.api_key_id,
          account_id: l.value.account_id,
          group_id: l.value.group_id,
          request_type: u,
          stream: _ === null ? void 0 : _,
          billing_type: l.value.billing_type,
          upstream_model_mismatch: l.value.upstream_model_mismatch,
          include_stats: !1,
          include_trend: !0,
          include_model_stats: !1,
          include_group_stats: !0,
          include_users_trend: !1
        });
        if (s !== ye) return;
        $.value = N.trend || [], V.value = N.groups || [];
      } catch (u) {
        console.error("Failed to load chart data:", u);
      } finally {
        s === ye && (K.value = !1);
      }
    }, Je = () => {
      k.page = 1, kt(), qe(), rt(), He(L.value, !0), Ge(), Ue.value = 1, se.value === "errors" ? ze() : (Ee++, Ye.value = !1, We.value = [], lt.value = 0);
    }, bt = () => {
      var s;
      kt(), qe(), rt(!0), He(L.value, !0), Ge(), se.value === "errors" && ze(), ot.value && ((s = qt.value) == null || s.reload());
    }, ea = () => {
      const s = Ne();
      Y.value = s.start, b.value = s.end, l.value = { start_date: Y.value, end_date: b.value, request_type: void 0, billing_type: null, billing_mode: void 0 }, m.value = De(Y.value, b.value), Je();
    }, ta = (s) => {
      k.page = s, qe();
    }, aa = (s) => {
      k.page_size = s, k.page = 1, qe();
    }, sa = (s, u) => {
      ue.sort_by = s, ue.sort_order = u, k.page = 1, qe();
    }, ht = () => {
      w.showError(t("usage.ipGeo.batchFailed"));
    }, ra = () => Q == null ? void 0 : Q.abort(), oa = () => {
      C.value = !0;
    }, na = (s) => {
      const u = Qa(s);
      return t(u === "cyber" ? "usage.cyber" : u === "live" ? "usage.live" : u === "ws_v2" ? "usage.ws" : u === "stream" ? "usage.stream" : u === "sync" ? "usage.sync" : "usage.unknown");
    }, la = (s) => s.account_cost_status === "confirmed" ? t("usage.accountCostConfirmed") : s.account_cost_status === "unsupported_billing_scope" ? t("usage.accountCostUnsupportedScope") : t("usage.accountCostMissingEvidence"), ia = async () => {
      if (F.value) return;
      F.value = !0, Object.assign(D, { show: !0, progress: 0, current: 0, total: 0, estimatedTime: "" });
      const s = new AbortController();
      Q = s;
      try {
        let u = 1, _ = k.total, N = 0;
        const W = await import("./xlsx-CtXfvR08.js");
        if (s.signal.aborted) return;
        const ke = [
          t("usage.time"),
          t("admin.usage.user"),
          t("admin.usage.username"),
          t("usage.apiKeyFilter"),
          t("admin.usage.account"),
          t("usage.requestedModel"),
          t("usage.sentUpstreamModel"),
          t("usage.upstreamResponseModel"),
          t("usage.upstreamModelMismatch"),
          t("usage.reasoningEffort"),
          t("admin.usage.group"),
          t("usage.inboundEndpoint"),
          t("usage.upstreamEndpoint"),
          t("usage.type"),
          t("admin.usage.inputTokens"),
          t("admin.usage.outputTokens"),
          t("admin.usage.cacheReadTokens"),
          t("admin.usage.cacheCreationTokens"),
          t("admin.usage.inputCost"),
          t("admin.usage.outputCost"),
          t("usage.imageInputCost"),
          t("usage.imageOutputCost"),
          t("admin.usage.cacheReadCost"),
          t("admin.usage.cacheCreationCost"),
          t("usage.userRateMultiplier"),
          t("usage.accountMultiplier"),
          t("usage.original"),
          t("usage.userBilled"),
          t("usage.accountBilled"),
          t("usage.accountCostStatus"),
          t("usage.firstToken"),
          t("usage.duration"),
          t("admin.usage.requestId"),
          t("usage.userAgent"),
          t("admin.usage.ipAddress")
        ], Ce = W.utils.aoa_to_sheet([ke]);
        for (; ; ) {
          const ae = await tt.list(
            xt(u, 100, !0),
            { signal: s.signal }
          );
          if (s.signal.aborted) break;
          u === 1 && (_ = ae.total, D.total = _);
          const be = (ae.items || []).map((R) => {
            var Ie, At, Mt, It, Bt, Ft, Vt, Ot, Nt, Pt;
            return [
              R.created_at,
              ((Ie = R.user) == null ? void 0 : Ie.email) || "",
              ((Mt = (At = R.user) == null ? void 0 : At.username) == null ? void 0 : Mt.trim()) || "",
              ((It = R.api_key) == null ? void 0 : It.name) || "",
              ((Bt = R.account) == null ? void 0 : Bt.name) || "",
              R.model,
              R.upstream_model || R.model,
              R.upstream_response_model || "",
              R.upstream_model_mismatch == null ? "" : t(R.upstream_model_mismatch ? "common.yes" : "common.no"),
              Ma(R.reasoning_effort),
              ((Ft = R.group) == null ? void 0 : Ft.name) || "",
              R.inbound_endpoint || "",
              R.upstream_endpoint || "",
              na(R),
              R.input_tokens,
              R.output_tokens,
              R.cache_read_tokens,
              R.cache_creation_tokens,
              R.input_cost ?? 0,
              R.output_cost ?? 0,
              R.image_input_cost ?? 0,
              R.image_output_cost ?? 0,
              R.cache_read_cost ?? 0,
              R.cache_creation_cost ?? 0,
              ((Vt = R.rate_multiplier) == null ? void 0 : Vt.toPrecision(4)) || "1.00",
              ((Ot = R.upstream_rate_multiplier) == null ? void 0 : Ot.toPrecision(4)) ?? "",
              ((Nt = R.total_cost) == null ? void 0 : Nt.toFixed(6)) || "0.000000",
              ((Pt = R.actual_cost) == null ? void 0 : Pt.toFixed(6)) || "0.000000",
              R.account_cost == null ? "" : R.account_cost.toFixed(6),
              la(R),
              R.first_token_ms ?? "",
              R.duration_ms,
              R.request_id || "",
              R.user_agent || "",
              R.ip_address || ""
            ];
          });
          if (be.length && W.utils.sheet_add_aoa(Ce, be, { origin: -1 }), N += be.length, D.current = N, D.progress = _ > 0 ? Math.min(100, Math.round(N / _ * 100)) : 0, N >= _ || ae.items.length < 100) break;
          u++;
        }
        if (!s.signal.aborted) {
          const ae = W.utils.book_new();
          W.utils.book_append_sheet(ae, Ce, "Usage");
          const be = W.write(ae, {
            bookType: "xlsx",
            type: "buffer",
            compression: !0
          });
          ts.saveAs(
            new Blob([be], {
              type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            }),
            `usage_${l.value.start_date}_to_${l.value.end_date}.xlsx`
          ), w.showSuccess(t("usage.exportSuccess"));
        }
      } catch (u) {
        if (s.signal.aborted) return;
        console.error("Failed to export:", u), w.showError("Export Failed");
      } finally {
        Q === s && (Q = null, F.value = !1, D.show = !1);
      }
    }, wt = ["user", "created_at"], $t = ["reasoning_effort", "request_id", "user_agent"], St = j(() => [
      { key: "user", label: t("admin.usage.user"), sortable: !1 },
      { key: "username", label: t("admin.usage.username"), sortable: !1 },
      { key: "api_key", label: t("usage.apiKeyFilter"), sortable: !1 },
      { key: "account", label: t("admin.usage.account"), sortable: !1 },
      { key: "model", label: t("usage.model"), sortable: !0 },
      { key: "reasoning_effort", label: t("usage.reasoningEffort"), sortable: !1 },
      { key: "endpoint", label: t("usage.endpoint"), sortable: !1 },
      { key: "group", label: t("admin.usage.group"), sortable: !1 },
      { key: "stream", label: t("usage.type"), sortable: !1 },
      { key: "billing_mode", label: t("admin.usage.billingMode"), sortable: !1 },
      { key: "tokens", label: t("usage.tokens"), sortable: !1 },
      { key: "cost", label: t("usage.cost"), sortable: !1 },
      { key: "latency", label: t("usage.latency"), sortable: !1 },
      { key: "created_at", label: t("usage.time"), sortable: !0 },
      { key: "request_id", label: t("admin.usage.requestId"), sortable: !1 },
      { key: "user_agent", label: t("usage.userAgent"), sortable: !1 },
      { key: "ip_address", label: t("admin.usage.ipAddress"), sortable: !1 }
    ]), ce = Re(/* @__PURE__ */ new Set()), da = j(
      () => St.value.filter((s) => !wt.includes(s.key))
    ), ua = j(
      () => St.value.filter(
        (s) => wt.includes(s.key) || !ce.has(s.key)
      )
    ), ca = (s) => !ce.has(s), pa = (s) => {
      ce.has(s) ? ce.delete(s) : ce.add(s);
      try {
        localStorage.setItem(gt, JSON.stringify([...ce])), localStorage.setItem(Ze, et);
      } catch (u) {
        console.error("Failed to save columns:", u);
      }
    }, Ct = ["user", "status", "created_at", "actions"], Tt = ["user_agent"], Dt = j(() => [
      { key: "user", label: t("admin.ops.errorLog.user") },
      { key: "api_key", label: t("admin.ops.errorLog.apiKey") },
      { key: "account", label: t("admin.ops.errorLog.account") },
      { key: "platform", label: t("admin.ops.errorLog.platform") },
      { key: "model", label: t("admin.ops.errorLog.model") },
      { key: "endpoint", label: t("admin.ops.errorLog.endpoint") },
      { key: "group", label: t("admin.ops.errorLog.group") },
      { key: "type", label: t("admin.ops.errorLog.type") },
      { key: "category", label: t("usage.errors.category") },
      { key: "status", label: t("admin.ops.errorLog.status") },
      { key: "message", label: t("admin.ops.errorLog.message") },
      { key: "created_at", label: t("admin.ops.errorLog.time") },
      { key: "user_agent", label: t("usage.userAgent") },
      { key: "client_ip", label: t("admin.ops.errorLog.ip") },
      { key: "actions", label: t("admin.ops.errorLog.action") }
    ]), xe = Re(/* @__PURE__ */ new Set()), ma = j(
      () => Dt.value.filter((s) => !Ct.includes(s.key))
    ), ga = j(
      () => Dt.value.filter((s) => Ct.includes(s.key) || !xe.has(s.key)).map((s) => s.key)
    ), ya = (s) => {
      xe.has(s) ? xe.delete(s) : xe.add(s);
      try {
        localStorage.setItem(Jt, JSON.stringify([...xe]));
      } catch (u) {
        console.error("Failed to save error columns:", u);
      }
    }, va = () => {
      try {
        const s = localStorage.getItem(Jt);
        (s ? JSON.parse(s) : Tt).forEach((_) => xe.add(_));
      } catch {
        Tt.forEach((s) => xe.add(s));
      }
    }, _a = j(
      () => se.value === "errors" ? ma.value : da.value
    ), fa = (s) => se.value === "errors" ? !xe.has(s) : ca(s), xa = (s) => se.value === "errors" ? ya(s) : pa(s), ka = () => {
      try {
        const s = localStorage.getItem(gt);
        s ? (JSON.parse(s).forEach((u) => {
          ce.add(u);
        }), localStorage.getItem(Ze) !== et && (ce.add("request_id"), localStorage.setItem(gt, JSON.stringify([...ce])), localStorage.setItem(Ze, et))) : ($t.forEach((u) => {
          ce.add(u);
        }), localStorage.setItem(Ze, et));
      } catch {
        $t.forEach((s) => {
          ce.add(s);
        });
      }
    }, se = y("usage"), ba = j(() => [
      { key: "usage", label: t("usage.tabs.usage"), icon: "document" },
      { key: "errors", label: t("usage.tabs.errors"), icon: "exclamationTriangle" },
      { key: "ranking", label: t("usage.tabs.ranking"), icon: "chart" }
    ]), Le = y(null), ot = y(!1), qt = y(null), ha = (s) => {
      se.value = s, s === "errors" && We.value.length === 0 && ze(), s === "ranking" && (ot.value = !0);
    };
    let Ee = 0;
    const We = y([]), Ye = y(!1), Ue = y(1), nt = y(20), lt = y(0), Lt = y("created_at"), Et = y("desc"), it = y(!1), Ut = y(null), zt = (s, u = !1) => s ? (/* @__PURE__ */ new Date(s + (u ? "T23:59:59.999" : "T00:00:00"))).toISOString() : void 0, ze = async () => {
      const s = ++Ee;
      Ye.value = !0;
      try {
        const u = await Ea({
          page: Ue.value,
          page_size: nt.value,
          view: "all",
          start_time: zt(l.value.start_date),
          end_time: zt(l.value.end_date, !0),
          user_id: l.value.user_id ?? void 0,
          api_key_id: l.value.api_key_id ?? void 0,
          account_id: l.value.account_id ?? void 0,
          group_id: l.value.group_id ?? void 0,
          model: l.value.model || void 0,
          phase: l.value.error_phase || void 0,
          category: l.value.error_category || void 0,
          status_codes: l.value.status_code != null ? String(l.value.status_code) : void 0,
          sort_by: Lt.value,
          sort_order: Et.value
        });
        if (s !== Ee) return;
        We.value = u.items, lt.value = u.total;
      } catch (u) {
        if (s !== Ee) return;
        console.error("Failed to load admin errors:", u), w.showError(t("usage.errors.failedToLoad"));
      } finally {
        s === Ee && (Ye.value = !1);
      }
    }, wa = (s, u) => {
      Lt.value = s, Et.value = u, Ue.value = 1, ze();
    }, $a = (s) => {
      Ue.value = s, ze();
    }, Sa = (s) => {
      nt.value = s, Ue.value = 1, ze();
    }, Ca = (s) => {
      Ut.value = s, it.value = !0;
    }, Xe = y(!1), dt = y(null), Rt = (s) => {
      dt.value && !dt.value.contains(s.target) && (Xe.value = !1);
    };
    return Wt(() => {
      he(), je(), Ke(), qe(), rt(), He(L.value, !0), window.setTimeout(() => {
        Ge();
      }, 120), ka(), va(), document.addEventListener("click", Rt);
    }), vt(() => {
      Ee++, te == null || te.abort(), Q == null || Q.abort(), document.removeEventListener("click", Rt);
    }), me(L, (s) => {
      He(s);
    }), z({ requestedModelStats: f, refreshData: bt }), (s, u) => (n(), i(X, null, [
      e("div", ei, [
        M(Ka, {
          stats: p.value,
          "show-account-cost": P.value
        }, null, 8, ["stats", "show-account-cost"]),
        e("div", ti, [
          e("div", ai, [
            e("div", si, [
              e("div", ri, [
                e("span", oi, a(d(t)("admin.dashboard.timeRange")) + ":", 1),
                M(Ha, {
                  "start-date": Y.value,
                  "onUpdate:startDate": u[0] || (u[0] = (_) => Y.value = _),
                  "end-date": b.value,
                  "onUpdate:endDate": u[1] || (u[1] = (_) => b.value = _),
                  onChange: Zt
                }, null, 8, ["start-date", "end-date"])
              ]),
              e("div", ni, [
                e("span", li, a(d(t)("admin.dashboard.granularity")) + ":", 1),
                e("div", ii, [
                  M(ne, {
                    modelValue: m.value,
                    "onUpdate:modelValue": u[2] || (u[2] = (_) => m.value = _),
                    options: Ve.value,
                    onChange: Ge
                  }, null, 8, ["modelValue", "options"])
                ])
              ])
            ])
          ]),
          e("div", di, [
            M(Ga, {
              source: L.value,
              "onUpdate:source": u[3] || (u[3] = (_) => L.value = _),
              metric: r.value,
              "onUpdate:metric": u[4] || (u[4] = (_) => r.value = _),
              "model-stats": f.value,
              "upstream-model-stats": T.value,
              "mapping-model-stats": q.value,
              loading: x.value,
              "show-source-toggle": !0,
              "show-metric-toggle": !0,
              "start-date": Y.value,
              "end-date": b.value,
              filters: fe.value,
              "show-account-cost": P.value
            }, null, 8, ["source", "metric", "model-stats", "upstream-model-stats", "mapping-model-stats", "loading", "start-date", "end-date", "filters", "show-account-cost"]),
            M(Ja, {
              metric: H.value,
              "onUpdate:metric": u[5] || (u[5] = (_) => H.value = _),
              "group-stats": V.value,
              loading: K.value,
              "show-metric-toggle": !0,
              "start-date": Y.value,
              "end-date": b.value,
              filters: fe.value,
              "show-account-cost": P.value
            }, null, 8, ["metric", "group-stats", "loading", "start-date", "end-date", "filters", "show-account-cost"])
          ]),
          e("div", ui, [
            M(Wa, {
              source: oe.value,
              "onUpdate:source": u[6] || (u[6] = (_) => oe.value = _),
              metric: Z.value,
              "onUpdate:metric": u[7] || (u[7] = (_) => Z.value = _),
              "endpoint-stats": h.value,
              "upstream-endpoint-stats": A.value,
              "endpoint-path-stats": ee.value,
              loading: O.value,
              "show-source-toggle": !0,
              "show-metric-toggle": !0,
              title: d(t)("usage.endpointDistribution"),
              "start-date": Y.value,
              "end-date": b.value,
              filters: fe.value,
              "show-account-cost": P.value
            }, null, 8, ["source", "metric", "endpoint-stats", "upstream-endpoint-stats", "endpoint-path-stats", "loading", "title", "start-date", "end-date", "filters", "show-account-cost"]),
            M(Ya, {
              "trend-data": $.value,
              loading: K.value
            }, null, 8, ["trend-data", "loading"])
          ])
        ]),
        e("div", ci, [
          e("div", pi, [
            (n(!0), i(X, null, de(ba.value, (_) => (n(), i("button", {
              key: _.key,
              type: "button",
              "data-testid": "usage-detail-tab",
              class: re(["-mb-px inline-flex items-center gap-1.5 border-b-2 px-3 py-3 text-sm font-medium transition-colors sm:px-4", se.value === _.key ? "border-primary-500 text-primary-600 dark:text-primary-400" : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:border-dark-500 dark:hover:text-gray-200"]),
              onClick: (N) => ha(_.key)
            }, [
              M(Me, {
                name: _.icon,
                size: "sm"
              }, null, 8, ["name"]),
              ie(" " + a(_.label), 1)
            ], 10, mi))), 128))
          ]),
          M(Xt, {
            modelValue: l.value,
            "onUpdate:modelValue": u[9] || (u[9] = (_) => l.value = _),
            ref_key: "usageFiltersRef",
            ref: Le,
            flat: "",
            mode: se.value,
            class: "border-b border-gray-100 dark:border-dark-700/50",
            "start-date": Y.value,
            "end-date": b.value,
            exporting: F.value,
            "model-options": E.value,
            onChange: Je,
            onRefresh: bt,
            onReset: ea,
            onCleanup: oa,
            onExport: ia
          }, {
            "after-reset": J(() => [
              se.value === "usage" ? (n(), i("button", {
                key: 0,
                type: "button",
                "data-testid": "toggle-account-cost",
                class: "btn btn-secondary px-2 md:px-3",
                "aria-pressed": !P.value,
                onClick: Te
              }, [
                M(Me, {
                  name: P.value ? "eyeOff" : "eye",
                  size: "sm",
                  class: "md:mr-1.5"
                }, null, 8, ["name"]),
                e("span", yi, a(d(t)(P.value ? "usage.hideAccountCost" : "usage.showAccountCost")), 1)
              ], 8, gi)) : U("", !0),
              se.value !== "ranking" ? (n(), i("div", {
                key: 1,
                class: "relative",
                ref_key: "columnDropdownRef",
                ref: dt
              }, [
                e("button", {
                  onClick: u[8] || (u[8] = (_) => Xe.value = !Xe.value),
                  class: "btn btn-secondary px-2 md:px-3",
                  title: d(t)("admin.users.columnSettings")
                }, [
                  u[13] || (u[13] = e("svg", {
                    class: "h-4 w-4 md:mr-1.5",
                    fill: "none",
                    stroke: "currentColor",
                    viewBox: "0 0 24 24",
                    "stroke-width": "1.5"
                  }, [
                    e("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      d: "M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125z"
                    })
                  ], -1)),
                  e("span", _i, a(d(t)("admin.users.columnSettings")), 1)
                ], 8, vi),
                Xe.value ? (n(), i("div", fi, [
                  (n(!0), i(X, null, de(_a.value, (_) => (n(), i("button", {
                    key: _.key,
                    onClick: (N) => xa(_.key),
                    class: "flex w-full items-center justify-between px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700"
                  }, [
                    e("span", null, a(_.label), 1),
                    fa(_.key) ? (n(), ve(Me, {
                      key: 0,
                      name: "check",
                      size: "sm",
                      class: "text-primary-500",
                      "stroke-width": 2
                    })) : U("", !0)
                  ], 8, xi))), 128))
                ])) : U("", !0)
              ], 512)) : U("", !0)
            ]),
            _: 1
          }, 8, ["modelValue", "mode", "start-date", "end-date", "exporting", "model-options"]),
          Ae(e("div", ki, [
            M(Xa, {
              flat: "",
              data: c.value,
              loading: v.value,
              columns: ua.value,
              "server-side-sort": !0,
              "default-sort-key": "created_at",
              "default-sort-order": "desc",
              "show-account-billing": P.value,
              onSort: sa,
              onUserClick: B,
              onIpGeoBatchFailed: ht
            }, null, 8, ["data", "loading", "columns", "show-account-billing"]),
            k.total > 0 ? (n(), ve(ft, {
              key: 0,
              page: k.page,
              total: k.total,
              "total-is-lower-bound": k.totalIsLowerBound,
              "page-size": k.page_size,
              "onUpdate:page": ta,
              "onUpdate:pageSize": aa
            }, null, 8, ["page", "total", "total-is-lower-bound", "page-size"])) : U("", !0)
          ], 512), [
            [pt, se.value === "usage"]
          ]),
          Ae(e("div", bi, [
            M(kn, {
              flat: "",
              rows: We.value,
              total: lt.value,
              loading: Ye.value,
              page: Ue.value,
              "page-size": nt.value,
              "visible-column-keys": ga.value,
              "user-clickable": "",
              onUserClick: B,
              onOpenErrorDetail: Ca,
              onSort: wa,
              "onUpdate:page": $a,
              "onUpdate:pageSize": Sa,
              onIpGeoBatchFailed: ht
            }, null, 8, ["rows", "total", "loading", "page", "page-size", "visible-column-keys"])
          ], 512), [
            [pt, se.value === "errors"]
          ]),
          ot.value ? Ae((n(), i("div", hi, [
            M($r, {
              ref_key: "rankingRef",
              ref: qt,
              "start-date": Y.value,
              "end-date": b.value,
              filters: fe.value,
              model: l.value.model,
              onSelectUser: G
            }, null, 8, ["start-date", "end-date", "filters", "model"])
          ], 512)), [
            [pt, se.value === "ranking"]
          ]) : U("", !0)
        ]),
        M(Zl, {
          show: it.value,
          "onUpdate:show": u[10] || (u[10] = (_) => it.value = _),
          "error-id": Ut.value,
          "error-type": "request"
        }, null, 8, ["show", "error-id"])
      ]),
      M(Ys, {
        show: D.show,
        progress: D.progress,
        current: D.current,
        total: D.total,
        "estimated-time": D.estimatedTime,
        onCancel: ra
      }, null, 8, ["show", "progress", "current", "total", "estimated-time"]),
      M(Hr, {
        show: C.value,
        filters: l.value,
        "start-date": Y.value,
        "end-date": b.value,
        onClose: u[11] || (u[11] = (_) => C.value = !1)
      }, null, 8, ["show", "filters", "start-date", "end-date"]),
      M(qo, {
        show: we.value,
        user: $e.value,
        "hide-actions": !0,
        onClose: u[12] || (u[12] = (_) => {
          we.value = !1, $e.value = null;
        })
      }, null, 8, ["show", "user"])
    ], 64));
  }
});
export {
  Di as default
};
