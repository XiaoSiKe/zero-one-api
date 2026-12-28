var Ja = Object.defineProperty;
var Za = (s, t, e) => t in s ? Ja(s, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : s[t] = e;
var N = (s, t, e) => Za(s, typeof t != "symbol" ? t + "" : t, e);
import { d as Mt, u as $t, r as q, w as Et, o as Is, a as $n, c as S, b as u, n as V, i as tt, _ as vt, t as p, T as Qa, s as ft, l as H, m as v, F as it, h as _t, e as _, f as ai, v as ri, g as I, E as zn, p as kt, G as tr, H as An, I as li, j as Qt, x as Qe, z as ci, J as Me, q as Ce, K as di, A as er, y as sr, L as ui, M as mn, N as nr, O as bn, P as Vo } from "./consolePage-BOXbRPue.js";
import { b as ir, d as or, e as Ht, g as Rn, t as At } from "./BaseDialog.vue_vue_type_script_setup_true_lang-DLRymFAH.js";
const ar = /* @__PURE__ */ new Set(["unknown", "sync", "stream", "ws_v2", "cyber", "live"]), rr = (s) => typeof s == "string" && ar.has(s), hi = (s) => rr(s.request_type) ? s.request_type : s.openai_ws_mode ? "ws_v2" : s.stream ? "stream" : "sync", Ex = (s) => !s || s === "unknown" || s === "cyber" || s === "live" ? null : s !== "sync", lr = { class: "date-picker-icon" }, cr = { class: "date-picker-value" }, dr = { class: "date-picker-chevron" }, ur = {
  key: 0,
  class: "date-picker-dropdown"
}, hr = { class: "date-picker-presets" }, fr = ["onClick"], gr = { class: "date-picker-custom" }, pr = { class: "date-picker-field" }, mr = { class: "date-picker-label" }, br = ["max"], _r = { class: "date-picker-separator" }, xr = { class: "date-picker-field" }, yr = { class: "date-picker-label" }, kr = ["min", "max"], vr = { class: "date-picker-actions" }, wr = /* @__PURE__ */ Mt({
  __name: "DateRangePicker",
  props: {
    startDate: {},
    endDate: {}
  },
  emits: ["update:startDate", "update:endDate", "change"],
  setup(s, { emit: t }) {
    const e = s, n = t, { t: i, locale: o } = $t(), a = q(!1), r = q(null), l = q(e.startDate), c = q(e.endDate), d = q("last24Hours"), h = H(() => {
      const T = /* @__PURE__ */ new Date(), k = T.getFullYear(), z = String(T.getMonth() + 1).padStart(2, "0"), P = String(T.getDate()).padStart(2, "0");
      return `${k}-${z}-${P}`;
    }), f = H(() => {
      const T = /* @__PURE__ */ new Date();
      return T.setDate(T.getDate() + 1), g(T);
    }), g = (T) => {
      const k = T.getFullYear(), z = String(T.getMonth() + 1).padStart(2, "0"), P = String(T.getDate()).padStart(2, "0");
      return `${k}-${z}-${P}`;
    }, x = [
      {
        labelKey: "dates.today",
        value: "today",
        getRange: () => {
          const T = h.value;
          return { start: T, end: T };
        }
      },
      {
        labelKey: "dates.yesterday",
        value: "yesterday",
        getRange: () => {
          const T = /* @__PURE__ */ new Date();
          T.setDate(T.getDate() - 1);
          const k = g(T);
          return { start: k, end: k };
        }
      },
      {
        labelKey: "dates.last24Hours",
        value: "last24Hours",
        getRange: () => {
          const T = /* @__PURE__ */ new Date(), k = new Date(T.getTime() - 1440 * 60 * 1e3);
          return {
            start: g(k),
            end: g(T)
          };
        }
      },
      {
        labelKey: "dates.last7Days",
        value: "7days",
        getRange: () => {
          const T = h.value, k = /* @__PURE__ */ new Date();
          return k.setDate(k.getDate() - 6), { start: g(k), end: T };
        }
      },
      {
        labelKey: "dates.last14Days",
        value: "14days",
        getRange: () => {
          const T = h.value, k = /* @__PURE__ */ new Date();
          return k.setDate(k.getDate() - 13), { start: g(k), end: T };
        }
      },
      {
        labelKey: "dates.last30Days",
        value: "30days",
        getRange: () => {
          const T = h.value, k = /* @__PURE__ */ new Date();
          return k.setDate(k.getDate() - 29), { start: g(k), end: T };
        }
      },
      {
        labelKey: "dates.thisMonth",
        value: "thisMonth",
        getRange: () => {
          const T = /* @__PURE__ */ new Date();
          return { start: g(new Date(T.getFullYear(), T.getMonth(), 1)), end: h.value };
        }
      },
      {
        labelKey: "dates.lastMonth",
        value: "lastMonth",
        getRange: () => {
          const T = /* @__PURE__ */ new Date(), k = g(new Date(T.getFullYear(), T.getMonth() - 1, 1)), z = g(new Date(T.getFullYear(), T.getMonth(), 0));
          return { start: k, end: z };
        }
      }
    ], m = H(() => {
      if (d.value) {
        const T = x.find((k) => k.value === d.value);
        if (T) return i(T.labelKey);
      }
      return l.value && c.value ? l.value === c.value ? b(l.value) : `${b(l.value)} - ${b(c.value)}` : i("dates.selectDateRange");
    }), b = (T) => {
      const k = /* @__PURE__ */ new Date(T + "T00:00:00"), z = o.value === "zh" ? "zh-CN" : "en-US";
      return k.toLocaleDateString(z, { month: "short", day: "numeric" });
    }, y = (T) => d.value === T.value, M = (T) => {
      const k = T.getRange();
      l.value = k.start, c.value = k.end, d.value = T.value;
    }, w = () => {
      d.value = null;
      for (const T of x) {
        const k = T.getRange();
        if (k.start === l.value && k.end === c.value) {
          d.value = T.value;
          break;
        }
      }
    }, O = () => {
      a.value = !a.value;
    }, D = () => {
      n("update:startDate", l.value), n("update:endDate", c.value), n("change", {
        startDate: l.value,
        endDate: c.value,
        preset: d.value
      }), a.value = !1;
    }, L = (T) => {
      r.value && !r.value.contains(T.target) && (a.value = !1);
    }, E = (T) => {
      T.key === "Escape" && a.value && (a.value = !1);
    };
    return Et(
      () => e.startDate,
      (T) => {
        l.value = T, w();
      }
    ), Et(
      () => e.endDate,
      (T) => {
        c.value = T, w();
      }
    ), Is(() => {
      document.addEventListener("click", L), document.addEventListener("keydown", E), w();
    }), $n(() => {
      document.removeEventListener("click", L), document.removeEventListener("keydown", E);
    }), (T, k) => (v(), S("div", {
      class: "relative",
      ref_key: "containerRef",
      ref: r
    }, [
      u("button", {
        type: "button",
        onClick: O,
        class: V(["date-picker-trigger", a.value && "date-picker-trigger-open"])
      }, [
        u("span", lr, [
          tt(vt, {
            name: "calendar",
            size: "sm"
          })
        ]),
        u("span", cr, p(m.value), 1),
        u("span", dr, [
          tt(vt, {
            name: "chevronDown",
            size: "sm",
            class: V(["transition-transform duration-200", a.value && "rotate-180"])
          }, null, 8, ["class"])
        ])
      ], 2),
      tt(Qa, { name: "date-picker-dropdown" }, {
        default: ft(() => [
          a.value ? (v(), S("div", ur, [
            u("div", hr, [
              (v(), S(it, null, _t(x, (z) => u("button", {
                key: z.value,
                onClick: (P) => M(z),
                class: V(["date-picker-preset", y(z) && "date-picker-preset-active"])
              }, p(_(i)(z.labelKey)), 11, fr)), 64))
            ]),
            k[2] || (k[2] = u("div", { class: "date-picker-divider" }, null, -1)),
            u("div", gr, [
              u("div", pr, [
                u("label", mr, p(_(i)("dates.startDate")), 1),
                ai(u("input", {
                  type: "date",
                  "onUpdate:modelValue": k[0] || (k[0] = (z) => l.value = z),
                  max: c.value || f.value,
                  class: "date-picker-input",
                  onChange: w
                }, null, 40, br), [
                  [ri, l.value]
                ])
              ]),
              u("div", _r, [
                tt(vt, {
                  name: "arrowRight",
                  size: "sm",
                  class: "text-gray-400"
                })
              ]),
              u("div", xr, [
                u("label", yr, p(_(i)("dates.endDate")), 1),
                ai(u("input", {
                  type: "date",
                  "onUpdate:modelValue": k[1] || (k[1] = (z) => c.value = z),
                  min: l.value,
                  max: f.value,
                  class: "date-picker-input",
                  onChange: w
                }, null, 40, kr), [
                  [ri, c.value]
                ])
              ])
            ]),
            u("div", vr, [
              u("button", {
                onClick: D,
                class: "date-picker-apply"
              }, p(_(i)("dates.apply")), 1)
            ])
          ])) : I("", !0)
        ]),
        _: 1
      })
    ], 512));
  }
}), Fx = /* @__PURE__ */ zn(wr, [["__scopeId", "data-v-a8d28721"]]), Sr = { class: "grid grid-cols-2 gap-4 lg:grid-cols-4" }, Mr = { class: "card p-4 flex items-center gap-3" }, Cr = { class: "rounded-lg bg-blue-100 p-2 dark:bg-blue-900/30 text-blue-600" }, Tr = { class: "text-xs font-medium text-gray-500" }, Dr = { class: "text-xl font-bold" }, Or = { class: "text-xs text-gray-400" }, $r = { class: "card console-card-motion-glow-only p-4 flex items-center gap-3" }, zr = { class: "text-xs font-medium text-gray-500" }, Ar = { class: "text-xl font-bold" }, Rr = { class: "flex flex-wrap items-center gap-x-1 text-xs text-gray-500" }, Pr = {
  class: "group relative inline-flex cursor-help items-center gap-0.5",
  tabindex: "0"
}, Lr = { class: "pointer-events-none absolute left-1/2 top-full z-30 mt-2 w-56 -translate-x-1/2 rounded-lg border border-gray-200 bg-white p-3 text-left text-xs text-gray-700 opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus:opacity-100 dark:border-dark-600 dark:bg-dark-800 dark:text-dark-200" }, Ir = { class: "mb-2 block font-medium text-gray-900 dark:text-white" }, Er = { class: "flex items-center justify-between gap-3" }, Fr = { class: "tabular-nums" }, Br = { class: "mt-1 flex items-center justify-between gap-3" }, jr = { class: "tabular-nums" }, Hr = { class: "card p-4 flex items-center gap-3" }, Wr = { class: "rounded-lg bg-zo-signal-100 p-2 dark:bg-zo-signal-900/30 text-zo-signal-600" }, Nr = { class: "min-w-0 flex-1" }, Vr = { class: "text-xs font-medium text-gray-500" }, Kr = { class: "text-xl font-bold text-zo-signal-600" }, Ur = { class: "text-xs text-gray-400" }, Yr = { class: "text-zo-alert-500" }, qr = ["title"], Xr = { class: "card p-4 flex items-center gap-3" }, Gr = { class: "rounded-lg bg-purple-100 p-2 dark:bg-purple-900/30 text-purple-600" }, Jr = { class: "text-xs font-medium text-gray-500" }, Zr = { class: "text-xl font-bold" }, Bx = /* @__PURE__ */ Mt({
  __name: "UsageStatsCards",
  props: {
    stats: {},
    showAccountCost: { type: Boolean, default: !0 },
    strikeStandardCost: { type: Boolean, default: !1 }
  },
  setup(s) {
    const t = s, { t: e } = $t(), n = H(() => {
      const f = t.stats;
      return (f == null ? void 0 : f.total_account_cost) ?? null;
    }), i = H(() => n.value == null ? "—" : `$${n.value.toFixed(4)}`), o = H(() => {
      var m;
      const f = (m = t.stats) == null ? void 0 : m.finance;
      if (!f) return "";
      const g = f.unsupported_scope_requests ?? 0, x = f.missing_evidence_requests ?? f.unconfirmed_requests ?? 0;
      return g === 0 && x === 0 ? "" : e("usage.accountCostUnknownSummary", { unsupported: g, missing: x });
    }), a = H(() => t.showAccountCost), r = H(() => t.strikeStandardCost), l = (f) => f < 1e3 ? `${f.toFixed(0)}ms` : `${(f / 1e3).toFixed(2)}s`, c = (f) => f >= 1e9 ? (f / 1e9).toFixed(2) + "B" : f >= 1e6 ? (f / 1e6).toFixed(2) + "M" : f >= 1e3 ? (f / 1e3).toFixed(2) + "K" : f.toLocaleString(), d = () => e("usage.cacheTotal"), h = () => e("usage.cacheBreakdown");
    return (f, g) => {
      var x, m, b, y, M, w, O, D, L, E, T;
      return v(), S("div", Sr, [
        u("div", Mr, [
          u("div", Cr, [
            tt(vt, {
              name: "document",
              size: "md"
            })
          ]),
          u("div", null, [
            u("p", Tr, p(_(e)("usage.totalRequests")), 1),
            u("p", Dr, p(((m = (x = s.stats) == null ? void 0 : x.total_requests) == null ? void 0 : m.toLocaleString()) || "0"), 1),
            u("p", Or, p(_(e)("usage.inSelectedRange")), 1)
          ])
        ]),
        u("div", $r, [
          g[3] || (g[3] = u("div", { class: "rounded-lg bg-zo-alert-100 p-2 dark:bg-zo-alert-900/30 text-zo-alert-600" }, [
            u("svg", {
              class: "h-5 w-5",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [
              u("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
              })
            ])
          ], -1)),
          u("div", null, [
            u("p", zr, p(_(e)("usage.totalTokens")), 1),
            u("p", Ar, p(c(((b = s.stats) == null ? void 0 : b.total_tokens) || 0)), 1),
            u("p", Rr, [
              u("span", null, p(_(e)("usage.in")) + ": " + p(c(((y = s.stats) == null ? void 0 : y.total_input_tokens) || 0)), 1),
              g[1] || (g[1] = u("span", null, "/", -1)),
              u("span", null, p(_(e)("usage.out")) + ": " + p(c(((M = s.stats) == null ? void 0 : M.total_output_tokens) || 0)), 1),
              g[2] || (g[2] = u("span", null, "/", -1)),
              u("span", Pr, [
                u("span", null, p(d()) + ": " + p(c(((w = s.stats) == null ? void 0 : w.total_cache_tokens) || 0)), 1),
                g[0] || (g[0] = u("svg", {
                  class: "h-3.5 w-3.5 text-gray-400",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  u("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  })
                ], -1)),
                u("span", Lr, [
                  u("span", Ir, p(h()), 1),
                  u("span", Er, [
                    u("span", null, p(_(e)("usage.cacheCreationTokensLabel")), 1),
                    u("span", Fr, p(c(((O = s.stats) == null ? void 0 : O.total_cache_creation_tokens) || 0)), 1)
                  ]),
                  u("span", Br, [
                    u("span", null, p(_(e)("usage.cacheReadTokensLabel")), 1),
                    u("span", jr, p(c(((D = s.stats) == null ? void 0 : D.total_cache_read_tokens) || 0)), 1)
                  ])
                ])
              ])
            ])
          ])
        ]),
        u("div", Hr, [
          u("div", Wr, [
            tt(vt, {
              name: "dollar",
              size: "md"
            })
          ]),
          u("div", Nr, [
            u("p", Vr, p(_(e)("usage.totalCost")), 1),
            u("p", Kr, " $" + p((((L = s.stats) == null ? void 0 : L.total_actual_cost) || 0).toFixed(4)), 1),
            u("p", Ur, [
              a.value ? (v(), S(it, { key: 0 }, [
                u("span", Yr, p(_(e)("usage.accountCost")) + " " + p(i.value), 1),
                o.value ? (v(), S("span", {
                  key: 0,
                  class: "text-gray-400",
                  title: o.value
                }, " *", 8, qr)) : I("", !0),
                g[4] || (g[4] = u("span", null, " · ", -1))
              ], 64)) : I("", !0),
              u("span", null, [
                kt(p(_(e)("usage.standardCost")) + " ", 1),
                u("span", {
                  class: V({ "line-through": r.value })
                }, "$" + p((((E = s.stats) == null ? void 0 : E.total_cost) || 0).toFixed(4)), 3)
              ])
            ])
          ])
        ]),
        u("div", Xr, [
          u("div", Gr, [
            tt(vt, {
              name: "clock",
              size: "md"
            })
          ]),
          u("div", null, [
            u("p", Jr, p(_(e)("usage.avgDuration")), 1),
            u("p", Zr, p(l(((T = s.stats) == null ? void 0 : T.average_duration_ms) || 0)), 1)
          ])
        ])
      ]);
    };
  }
});
function jx(s) {
  return s >= 500 ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" : s === 429 ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200" : s >= 400 ? "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900 dark:text-zo-alert-200" : "bg-gray-100 text-gray-800 dark:bg-dark-700 dark:text-gray-200";
}
function Hx(s) {
  return s === "cyber" ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" : s === "live" ? "bg-zo-signal-100 text-zo-signal-800 dark:bg-zo-signal-900 dark:text-zo-signal-200" : s === "ws_v2" ? "bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-200" : s === "stream" ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" : s === "sync" ? "bg-gray-100 text-gray-800 dark:bg-dark-700 dark:text-gray-200" : "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900 dark:text-zo-alert-200";
}
function Wx(s) {
  return s === "cyber" ? "usage.cyber" : s === "live" ? "usage.live" : s === "ws_v2" ? "usage.ws" : s === "stream" ? "usage.stream" : s === "sync" ? "usage.sync" : "usage.unknown";
}
function Nx(s, t) {
  const e = s ?? (t == null ? 0 : t ? 2 : 1);
  return e === 3 ? "ws_v2" : e === 5 ? "live" : e === 2 ? "stream" : e === 1 ? "sync" : null;
}
function Vx(s) {
  return s === "status" ? "status_code" : s;
}
const Kx = [400, 401, 403, 404, 408, 413, 429, 499, 500, 502, 503, 504, 529], Qr = (s, t, e, n, i = "top", o = 8) => {
  const a = (c, d, h) => Math.max(o, Math.min(c, h - o - d)), r = (c, d, h) => c >= o && c + d <= h - o, l = (c, d, h, f) => r(c, h, f) ? c : r(d, h, f) ? d : a(c, h, f);
  return i === "right" ? {
    left: l(s.right + o, s.left - o - t.width, t.width, e),
    top: a((s.top + s.bottom - t.height) / 2, t.height, n)
  } : {
    left: a((s.left + s.right - t.width) / 2, t.width, e),
    top: l(s.top - o - t.height, s.bottom + o, t.height, n)
  };
};
function fi(s) {
  return s >= 1e6 ? `${(s / 1e6).toFixed(1)}M` : s >= 1e3 ? `${(s / 1e3).toFixed(1)}K` : s.toLocaleString();
}
function gi(s) {
  return s === 0 ? "0.00" : s < 1e-4 ? s.toPrecision(2) : s.toFixed(4).replace(/(\.\d{2}\d*?)0+$/, "$1");
}
const tl = 1e6;
function pi(s) {
  return typeof s == "number" && Number.isFinite(s);
}
function el(s, t) {
  return !pi(s) || !pi(t) || t <= 0 ? null : s / t;
}
function sl(s, t) {
  const e = el(s, t);
  return e == null ? null : e * tl;
}
function ms(s, t, e = {}) {
  const n = sl(s, t);
  if (n == null)
    return e.emptyValue ?? "-";
  const i = e.fractionDigits ?? 4, o = n.toFixed(i);
  return e.withCurrencySymbol == !1 ? o : `$${o}`;
}
function nl(s) {
  const t = s == null ? void 0 : s.trim().toLowerCase();
  return t ? t === "fast" ? "priority" : t === "default" || t === "standard" ? "standard" : t : null;
}
function il(s) {
  const t = nl(s);
  return t || "standard";
}
function ol(s, t) {
  const e = il(s);
  return e === "priority" ? t("usage.serviceTierPriority") : e === "flex" ? t("usage.serviceTierFlex") : e === "standard" ? t("usage.serviceTierStandard") : e;
}
const al = {
  warn: 1e4,
  slow: 3e4,
  critical: 6e4
}, rl = {
  warn: 6e4,
  slow: 18e4,
  critical: 3e5
}, Ko = (s, t) => s >= t.critical ? "critical" : s >= t.slow ? "slow" : s >= t.warn ? "warn" : "good", mi = (s) => Ko(s, al), sn = (s) => Ko(s, rl), bi = {
  good: "text-zo-signal-600 dark:text-zo-signal-400",
  warn: "text-zo-alert-600 dark:text-zo-alert-400",
  slow: "text-zo-alert-600 dark:text-zo-alert-400",
  critical: "text-red-600 dark:text-red-400"
}, ll = {
  good: "bg-zo-signal-500",
  warn: "bg-zo-alert-400",
  slow: "bg-zo-alert-500",
  critical: "bg-red-500"
}, cl = {
  good: "from-zo-signal-500",
  warn: "from-zo-alert-400",
  slow: "from-zo-alert-500",
  critical: "from-red-500"
}, dl = {
  good: "to-zo-signal-500",
  warn: "to-zo-alert-400",
  slow: "to-zo-alert-500",
  critical: "to-red-500"
}, ul = (s) => {
  const { output_tokens: t, duration_ms: e } = s;
  return s.image_count > 0 || s.image_output_tokens > 0 || s.billing_mode === "image" || s.request_type && !["sync", "stream", "ws_v2", "cyber"].includes(s.request_type) || !Number.isFinite(t) || t <= 0 || e == null || !Number.isFinite(e) || e <= 0 ? "—" : `${(t * 1e3 / e).toFixed(1)} tok/s`;
}, Pn = "token", Ln = "token_search", Uo = "per_request", In = "image", Us = "video", hl = "cache_storage";
function fl(s, t) {
  switch (s) {
    case Ln:
      return t("admin.usage.billingModeTokenSearch");
    case hl:
      return t("admin.usage.billingModeCacheStorage");
    case Uo:
      return t("admin.usage.billingModePerRequest");
    case In:
      return t("admin.usage.billingModeImage");
    case Us:
      return t("admin.usage.billingModeVideo");
    default:
      return t("admin.usage.billingModeToken");
  }
}
function gl(s) {
  switch (s) {
    case Uo:
      return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300";
    case In:
      return "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300";
    case Us:
      return "bg-zo-alert-100 text-zo-alert-700 dark:bg-zo-alert-900/30 dark:text-zo-alert-300";
    default:
      return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
  }
}
function nn(s) {
  return ((s == null ? void 0 : s.image_count) ?? 0) > 0 && (s == null ? void 0 : s.billing_mode) !== Pn && (s == null ? void 0 : s.billing_mode) !== Ln && (s == null ? void 0 : s.billing_mode) !== Us;
}
function _i(s) {
  return (s == null ? void 0 : s.billing_mode) === Us || (s == null ? void 0 : s.billing_mode) === Pn ? s.billing_mode : ((s == null ? void 0 : s.image_count) ?? 0) > 0 && !(s != null && s.billing_mode) ? In : s == null ? void 0 : s.billing_mode;
}
function pl(s) {
  if (!s || s.image_count <= 0) return 0;
  const e = (s.total_cost ?? 0) / s.image_count;
  return Number.isFinite(e) ? e : 0;
}
const He = (s) => ((s == null ? void 0 : s.image_output_tokens) ?? 0) > 0, bs = (s) => Math.max(0, ((s == null ? void 0 : s.output_tokens) ?? 0) - ((s == null ? void 0 : s.image_output_tokens) ?? 0)), ml = (s) => ((s == null ? void 0 : s.image_output_cost) ?? 0) > 0, We = (s) => ((s == null ? void 0 : s.image_input_tokens) ?? 0) > 0, _s = (s) => Math.max(0, ((s == null ? void 0 : s.input_tokens) ?? 0) - ((s == null ? void 0 : s.image_input_tokens) ?? 0)), bl = (s) => ((s == null ? void 0 : s.image_input_cost) ?? 0) > 0, _l = /* @__PURE__ */ new Set(["output", "input", "default", "legacy"]), xl = /* @__PURE__ */ new Set(["1K", "2K", "4K", "8K", "mixed"]), os = (s) => (s == null ? void 0 : s.trim()) ?? "", xi = (s, t) => {
  const e = os(s == null ? void 0 : s.image_size);
  return e ? xl.has(e) ? e : `${t("usage.imageSizeLegacyUnstandardized")}: ${e}` : t("usage.imageSizeNotRecorded");
}, yl = (s, t) => os(s == null ? void 0 : s.image_input_size) || t("usage.imageSizeUnknown"), kl = (s, t) => os(s == null ? void 0 : s.image_output_size) || t("usage.imageSizeUnknown"), vl = (s, t) => {
  const e = os(s == null ? void 0 : s.image_size_source).toLowerCase();
  return _l.has(e) ? t(`usage.imageSizeSource${e.charAt(0).toUpperCase()}${e.slice(1)}`) : os(s == null ? void 0 : s.image_size) ? t("usage.imageSizeSourceLegacy") : t("usage.imageSizeSourceMissing");
}, yi = (s) => {
  const t = s == null ? void 0 : s.image_size_breakdown;
  return !t || Object.keys(t).length === 0 ? "" : ["1K", "2K", "4K", "8K"].filter((e) => (t[e] ?? 0) > 0).map((e) => `${e} x ${t[e]}`).join(", ");
};
function ke(s, t, e) {
  let n = e.initialDeps ?? [], i, o = !0;
  function a() {
    var r, l, c;
    let d;
    e.key && ((r = e.debug) != null && r.call(e)) && (d = Date.now());
    const h = s();
    if (!(h.length !== n.length || h.some((x, m) => n[m] !== x)))
      return i;
    n = h;
    let g;
    if (e.key && ((l = e.debug) != null && l.call(e)) && (g = Date.now()), i = t(...h), e.key && ((c = e.debug) != null && c.call(e))) {
      const x = Math.round((Date.now() - d) * 100) / 100, m = Math.round((Date.now() - g) * 100) / 100, b = m / 16, y = (M, w) => {
        for (M = String(M); M.length < w; )
          M = " " + M;
        return M;
      };
      console.info(
        `%c⏱ ${y(m, 5)} /${y(x, 5)} ms`,
        `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(
          0,
          Math.min(120 - 120 * b, 120)
        )}deg 100% 31%);`,
        e == null ? void 0 : e.key
      );
    }
    return e != null && e.onChange && !(o && e.skipInitialOnChange) && e.onChange(i), o = !1, i;
  }
  return a.updateDeps = (r) => {
    n = r;
  }, a;
}
function ki(s, t) {
  if (s === void 0)
    throw new Error("Unexpected undefined");
  return s;
}
const wl = (s, t) => Math.abs(s - t) < 1.01, Sl = (s, t, e) => {
  let n;
  return function(...i) {
    s.clearTimeout(n), n = s.setTimeout(() => t.apply(this, i), e);
  };
}, vi = (s) => {
  const { offsetWidth: t, offsetHeight: e } = s;
  return { width: t, height: e };
}, Ml = (s) => s, Cl = (s) => {
  const t = Math.max(s.startIndex - s.overscan, 0), e = Math.min(s.endIndex + s.overscan, s.count - 1), n = [];
  for (let i = t; i <= e; i++)
    n.push(i);
  return n;
}, Yo = (s, t) => {
  const e = s.scrollElement;
  if (!e)
    return;
  const n = s.targetWindow;
  if (!n)
    return;
  const i = (a) => {
    const { width: r, height: l } = a;
    t({ width: Math.round(r), height: Math.round(l) });
  };
  if (i(vi(e)), !n.ResizeObserver)
    return () => {
    };
  const o = new n.ResizeObserver((a) => {
    const r = () => {
      const l = a[0];
      if (l != null && l.borderBoxSize) {
        const c = l.borderBoxSize[0];
        if (c) {
          i({ width: c.inlineSize, height: c.blockSize });
          return;
        }
      }
      i(vi(e));
    };
    s.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(r) : r();
  });
  return o.observe(e, { box: "border-box" }), () => {
    o.unobserve(e);
  };
}, wi = {
  passive: !0
}, Si = typeof window > "u" ? !0 : "onscrollend" in window, Tl = (s, t) => {
  const e = s.scrollElement;
  if (!e)
    return;
  const n = s.targetWindow;
  if (!n)
    return;
  let i = 0;
  const o = s.options.useScrollendEvent && Si ? () => {
  } : Sl(
    n,
    () => {
      t(i, !1);
    },
    s.options.isScrollingResetDelay
  ), a = (d) => () => {
    const { horizontal: h, isRtl: f } = s.options;
    i = h ? e.scrollLeft * (f && -1 || 1) : e.scrollTop, o(), t(i, d);
  }, r = a(!0), l = a(!1);
  e.addEventListener("scroll", r, wi);
  const c = s.options.useScrollendEvent && Si;
  return c && e.addEventListener("scrollend", l, wi), () => {
    e.removeEventListener("scroll", r), c && e.removeEventListener("scrollend", l);
  };
}, Dl = (s, t, e) => {
  if (t != null && t.borderBoxSize) {
    const n = t.borderBoxSize[0];
    if (n)
      return Math.round(
        n[e.options.horizontal ? "inlineSize" : "blockSize"]
      );
  }
  return s[e.options.horizontal ? "offsetWidth" : "offsetHeight"];
}, Ol = (s, {
  adjustments: t = 0,
  behavior: e
}, n) => {
  var i, o;
  const a = s + t;
  (o = (i = n.scrollElement) == null ? void 0 : i.scrollTo) == null || o.call(i, {
    [n.options.horizontal ? "left" : "top"]: a,
    behavior: e
  });
};
class $l {
  constructor(t) {
    this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollState = null, this.measurementsCache = [], this.itemSizeCache = /* @__PURE__ */ new Map(), this.laneAssignments = /* @__PURE__ */ new Map(), this.pendingMeasuredCacheIndexes = [], this.prevLanes = void 0, this.lanesChangedFlag = !1, this.lanesSettling = !1, this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this.scrollAdjustments = 0, this.elementsCache = /* @__PURE__ */ new Map(), this.now = () => {
      var e, n, i;
      return ((i = (n = (e = this.targetWindow) == null ? void 0 : e.performance) == null ? void 0 : n.now) == null ? void 0 : i.call(n)) ?? Date.now();
    }, this.observer = /* @__PURE__ */ (() => {
      let e = null;
      const n = () => e || (!this.targetWindow || !this.targetWindow.ResizeObserver ? null : e = new this.targetWindow.ResizeObserver((i) => {
        i.forEach((o) => {
          const a = () => {
            const r = o.target, l = this.indexFromElement(r);
            if (!r.isConnected) {
              this.observer.unobserve(r);
              return;
            }
            this.shouldMeasureDuringScroll(l) && this.resizeItem(
              l,
              this.options.measureElement(r, o, this)
            );
          };
          this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(a) : a();
        });
      }));
      return {
        disconnect: () => {
          var i;
          (i = n()) == null || i.disconnect(), e = null;
        },
        observe: (i) => {
          var o;
          return (o = n()) == null ? void 0 : o.observe(i, { box: "border-box" });
        },
        unobserve: (i) => {
          var o;
          return (o = n()) == null ? void 0 : o.unobserve(i);
        }
      };
    })(), this.range = null, this.setOptions = (e) => {
      Object.entries(e).forEach(([n, i]) => {
        typeof i > "u" && delete e[n];
      }), this.options = {
        debug: !1,
        initialOffset: 0,
        overscan: 1,
        paddingStart: 0,
        paddingEnd: 0,
        scrollPaddingStart: 0,
        scrollPaddingEnd: 0,
        horizontal: !1,
        getItemKey: Ml,
        rangeExtractor: Cl,
        onChange: () => {
        },
        measureElement: Dl,
        initialRect: { width: 0, height: 0 },
        scrollMargin: 0,
        gap: 0,
        indexAttribute: "data-index",
        initialMeasurementsCache: [],
        lanes: 1,
        isScrollingResetDelay: 150,
        enabled: !0,
        isRtl: !1,
        useScrollendEvent: !1,
        useAnimationFrameWithResizeObserver: !1,
        ...e
      };
    }, this.notify = (e) => {
      var n, i;
      (i = (n = this.options).onChange) == null || i.call(n, this, e);
    }, this.maybeNotify = ke(
      () => (this.calculateRange(), [
        this.isScrolling,
        this.range ? this.range.startIndex : null,
        this.range ? this.range.endIndex : null
      ]),
      (e) => {
        this.notify(e);
      },
      {
        key: !1,
        debug: () => this.options.debug,
        initialDeps: [
          this.isScrolling,
          this.range ? this.range.startIndex : null,
          this.range ? this.range.endIndex : null
        ]
      }
    ), this.cleanup = () => {
      this.unsubs.filter(Boolean).forEach((e) => e()), this.unsubs = [], this.observer.disconnect(), this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null, this.scrollElement = null, this.targetWindow = null;
    }, this._didMount = () => () => {
      this.cleanup();
    }, this._willUpdate = () => {
      var e;
      const n = this.options.enabled ? this.options.getScrollElement() : null;
      if (this.scrollElement !== n) {
        if (this.cleanup(), !n) {
          this.maybeNotify();
          return;
        }
        this.scrollElement = n, this.scrollElement && "ownerDocument" in this.scrollElement ? this.targetWindow = this.scrollElement.ownerDocument.defaultView : this.targetWindow = ((e = this.scrollElement) == null ? void 0 : e.window) ?? null, this.elementsCache.forEach((i) => {
          this.observer.observe(i);
        }), this.unsubs.push(
          this.options.observeElementRect(this, (i) => {
            this.scrollRect = i, this.maybeNotify();
          })
        ), this.unsubs.push(
          this.options.observeElementOffset(this, (i, o) => {
            this.scrollAdjustments = 0, this.scrollDirection = o ? this.getScrollOffset() < i ? "forward" : "backward" : null, this.scrollOffset = i, this.isScrolling = o, this.scrollState && this.scheduleScrollReconcile(), this.maybeNotify();
          })
        ), this._scrollToOffset(this.getScrollOffset(), {
          adjustments: void 0,
          behavior: void 0
        });
      }
    }, this.rafId = null, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ?? this.options.initialRect, this.scrollRect[this.options.horizontal ? "width" : "height"]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ?? (typeof this.options.initialOffset == "function" ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getFurthestMeasurement = (e, n) => {
      const i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
      for (let a = n - 1; a >= 0; a--) {
        const r = e[a];
        if (i.has(r.lane))
          continue;
        const l = o.get(
          r.lane
        );
        if (l == null || r.end > l.end ? o.set(r.lane, r) : r.end < l.end && i.set(r.lane, !0), i.size === this.options.lanes)
          break;
      }
      return o.size === this.options.lanes ? Array.from(o.values()).sort((a, r) => a.end === r.end ? a.index - r.index : a.end - r.end)[0] : void 0;
    }, this.getMeasurementOptions = ke(
      () => [
        this.options.count,
        this.options.paddingStart,
        this.options.scrollMargin,
        this.options.getItemKey,
        this.options.enabled,
        this.options.lanes
      ],
      (e, n, i, o, a, r) => (this.prevLanes !== void 0 && this.prevLanes !== r && (this.lanesChangedFlag = !0), this.prevLanes = r, this.pendingMeasuredCacheIndexes = [], {
        count: e,
        paddingStart: n,
        scrollMargin: i,
        getItemKey: o,
        enabled: a,
        lanes: r
      }),
      {
        key: !1
      }
    ), this.getMeasurements = ke(
      () => [this.getMeasurementOptions(), this.itemSizeCache],
      ({ count: e, paddingStart: n, scrollMargin: i, getItemKey: o, enabled: a, lanes: r }, l) => {
        if (!a)
          return this.measurementsCache = [], this.itemSizeCache.clear(), this.laneAssignments.clear(), [];
        if (this.laneAssignments.size > e)
          for (const f of this.laneAssignments.keys())
            f >= e && this.laneAssignments.delete(f);
        this.lanesChangedFlag && (this.lanesChangedFlag = !1, this.lanesSettling = !0, this.measurementsCache = [], this.itemSizeCache.clear(), this.laneAssignments.clear(), this.pendingMeasuredCacheIndexes = []), this.measurementsCache.length === 0 && !this.lanesSettling && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach((f) => {
          this.itemSizeCache.set(f.key, f.size);
        }));
        const c = this.lanesSettling ? 0 : this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
        this.pendingMeasuredCacheIndexes = [], this.lanesSettling && this.measurementsCache.length === e && (this.lanesSettling = !1);
        const d = this.measurementsCache.slice(0, c), h = new Array(r).fill(
          void 0
        );
        for (let f = 0; f < c; f++) {
          const g = d[f];
          g && (h[g.lane] = f);
        }
        for (let f = c; f < e; f++) {
          const g = o(f), x = this.laneAssignments.get(f);
          let m, b;
          if (x !== void 0 && this.options.lanes > 1) {
            m = x;
            const O = h[m], D = O !== void 0 ? d[O] : void 0;
            b = D ? D.end + this.options.gap : n + i;
          } else {
            const O = this.options.lanes === 1 ? d[f - 1] : this.getFurthestMeasurement(d, f);
            b = O ? O.end + this.options.gap : n + i, m = O ? O.lane : f % this.options.lanes, this.options.lanes > 1 && this.laneAssignments.set(f, m);
          }
          const y = l.get(g), M = typeof y == "number" ? y : this.options.estimateSize(f), w = b + M;
          d[f] = {
            index: f,
            start: b,
            size: M,
            end: w,
            key: g,
            lane: m
          }, h[m] = f;
        }
        return this.measurementsCache = d, d;
      },
      {
        key: !1,
        debug: () => this.options.debug
      }
    ), this.calculateRange = ke(
      () => [
        this.getMeasurements(),
        this.getSize(),
        this.getScrollOffset(),
        this.options.lanes
      ],
      (e, n, i, o) => this.range = e.length > 0 && n > 0 ? zl({
        measurements: e,
        outerSize: n,
        scrollOffset: i,
        lanes: o
      }) : null,
      {
        key: !1,
        debug: () => this.options.debug
      }
    ), this.getVirtualIndexes = ke(
      () => {
        let e = null, n = null;
        const i = this.calculateRange();
        return i && (e = i.startIndex, n = i.endIndex), this.maybeNotify.updateDeps([this.isScrolling, e, n]), [
          this.options.rangeExtractor,
          this.options.overscan,
          this.options.count,
          e,
          n
        ];
      },
      (e, n, i, o, a) => o === null || a === null ? [] : e({
        startIndex: o,
        endIndex: a,
        overscan: n,
        count: i
      }),
      {
        key: !1,
        debug: () => this.options.debug
      }
    ), this.indexFromElement = (e) => {
      const n = this.options.indexAttribute, i = e.getAttribute(n);
      return i ? parseInt(i, 10) : (console.warn(
        `Missing attribute name '${n}={index}' on measured element.`
      ), -1);
    }, this.shouldMeasureDuringScroll = (e) => {
      var n;
      if (!this.scrollState || this.scrollState.behavior !== "smooth")
        return !0;
      const i = this.scrollState.index ?? ((n = this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)) == null ? void 0 : n.index);
      if (i !== void 0 && this.range) {
        const o = Math.max(
          this.options.overscan,
          Math.ceil((this.range.endIndex - this.range.startIndex) / 2)
        ), a = Math.max(0, i - o), r = Math.min(
          this.options.count - 1,
          i + o
        );
        return e >= a && e <= r;
      }
      return !0;
    }, this.measureElement = (e) => {
      if (!e) {
        this.elementsCache.forEach((a, r) => {
          a.isConnected || (this.observer.unobserve(a), this.elementsCache.delete(r));
        });
        return;
      }
      const n = this.indexFromElement(e), i = this.options.getItemKey(n), o = this.elementsCache.get(i);
      o !== e && (o && this.observer.unobserve(o), this.observer.observe(e), this.elementsCache.set(i, e)), (!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(n) && this.resizeItem(n, this.options.measureElement(e, void 0, this));
    }, this.resizeItem = (e, n) => {
      var i;
      const o = this.measurementsCache[e];
      if (!o) return;
      const a = this.itemSizeCache.get(o.key) ?? o.size, r = n - a;
      r !== 0 && (((i = this.scrollState) == null ? void 0 : i.behavior) !== "smooth" && (this.shouldAdjustScrollPositionOnItemSizeChange !== void 0 ? this.shouldAdjustScrollPositionOnItemSizeChange(o, r, this) : o.start < this.getScrollOffset() + this.scrollAdjustments) && this._scrollToOffset(this.getScrollOffset(), {
        adjustments: this.scrollAdjustments += r,
        behavior: void 0
      }), this.pendingMeasuredCacheIndexes.push(o.index), this.itemSizeCache = new Map(this.itemSizeCache.set(o.key, n)), this.notify(!1));
    }, this.getVirtualItems = ke(
      () => [this.getVirtualIndexes(), this.getMeasurements()],
      (e, n) => {
        const i = [];
        for (let o = 0, a = e.length; o < a; o++) {
          const r = e[o], l = n[r];
          i.push(l);
        }
        return i;
      },
      {
        key: !1,
        debug: () => this.options.debug
      }
    ), this.getVirtualItemForOffset = (e) => {
      const n = this.getMeasurements();
      if (n.length !== 0)
        return ki(
          n[qo(
            0,
            n.length - 1,
            (i) => ki(n[i]).start,
            e
          )]
        );
    }, this.getMaxScrollOffset = () => {
      if (!this.scrollElement) return 0;
      if ("scrollHeight" in this.scrollElement)
        return this.options.horizontal ? this.scrollElement.scrollWidth - this.scrollElement.clientWidth : this.scrollElement.scrollHeight - this.scrollElement.clientHeight;
      {
        const e = this.scrollElement.document.documentElement;
        return this.options.horizontal ? e.scrollWidth - this.scrollElement.innerWidth : e.scrollHeight - this.scrollElement.innerHeight;
      }
    }, this.getOffsetForAlignment = (e, n, i = 0) => {
      if (!this.scrollElement) return 0;
      const o = this.getSize(), a = this.getScrollOffset();
      n === "auto" && (n = e >= a + o ? "end" : "start"), n === "center" ? e += (i - o) / 2 : n === "end" && (e -= o);
      const r = this.getMaxScrollOffset();
      return Math.max(Math.min(r, e), 0);
    }, this.getOffsetForIndex = (e, n = "auto") => {
      e = Math.max(0, Math.min(e, this.options.count - 1));
      const i = this.getSize(), o = this.getScrollOffset(), a = this.measurementsCache[e];
      if (!a) return;
      if (n === "auto")
        if (a.end >= o + i - this.options.scrollPaddingEnd)
          n = "end";
        else if (a.start <= o + this.options.scrollPaddingStart)
          n = "start";
        else
          return [o, n];
      if (n === "end" && e === this.options.count - 1)
        return [this.getMaxScrollOffset(), n];
      const r = n === "end" ? a.end + this.options.scrollPaddingEnd : a.start - this.options.scrollPaddingStart;
      return [
        this.getOffsetForAlignment(r, n, a.size),
        n
      ];
    }, this.scrollToOffset = (e, { align: n = "start", behavior: i = "auto" } = {}) => {
      const o = this.getOffsetForAlignment(e, n), a = this.now();
      this.scrollState = {
        index: null,
        align: n,
        behavior: i,
        startedAt: a,
        lastTargetOffset: o,
        stableFrames: 0
      }, this._scrollToOffset(o, { adjustments: void 0, behavior: i }), this.scheduleScrollReconcile();
    }, this.scrollToIndex = (e, {
      align: n = "auto",
      behavior: i = "auto"
    } = {}) => {
      e = Math.max(0, Math.min(e, this.options.count - 1));
      const o = this.getOffsetForIndex(e, n);
      if (!o)
        return;
      const [a, r] = o, l = this.now();
      this.scrollState = {
        index: e,
        align: r,
        behavior: i,
        startedAt: l,
        lastTargetOffset: a,
        stableFrames: 0
      }, this._scrollToOffset(a, { adjustments: void 0, behavior: i }), this.scheduleScrollReconcile();
    }, this.scrollBy = (e, { behavior: n = "auto" } = {}) => {
      const i = this.getScrollOffset() + e, o = this.now();
      this.scrollState = {
        index: null,
        align: "start",
        behavior: n,
        startedAt: o,
        lastTargetOffset: i,
        stableFrames: 0
      }, this._scrollToOffset(i, { adjustments: void 0, behavior: n }), this.scheduleScrollReconcile();
    }, this.getTotalSize = () => {
      var e;
      const n = this.getMeasurements();
      let i;
      if (n.length === 0)
        i = this.options.paddingStart;
      else if (this.options.lanes === 1)
        i = ((e = n[n.length - 1]) == null ? void 0 : e.end) ?? 0;
      else {
        const o = Array(this.options.lanes).fill(null);
        let a = n.length - 1;
        for (; a >= 0 && o.some((r) => r === null); ) {
          const r = n[a];
          o[r.lane] === null && (o[r.lane] = r.end), a--;
        }
        i = Math.max(...o.filter((r) => r !== null));
      }
      return Math.max(
        i - this.options.scrollMargin + this.options.paddingEnd,
        0
      );
    }, this._scrollToOffset = (e, {
      adjustments: n,
      behavior: i
    }) => {
      this.options.scrollToFn(e, { behavior: i, adjustments: n }, this);
    }, this.measure = () => {
      this.itemSizeCache = /* @__PURE__ */ new Map(), this.laneAssignments = /* @__PURE__ */ new Map(), this.notify(!1);
    }, this.setOptions(t);
  }
  scheduleScrollReconcile() {
    if (!this.targetWindow) {
      this.scrollState = null;
      return;
    }
    this.rafId == null && (this.rafId = this.targetWindow.requestAnimationFrame(() => {
      this.rafId = null, this.reconcileScroll();
    }));
  }
  reconcileScroll() {
    if (!this.scrollState || !this.scrollElement) return;
    if (this.now() - this.scrollState.startedAt > 5e3) {
      this.scrollState = null;
      return;
    }
    const n = this.scrollState.index != null ? this.getOffsetForIndex(this.scrollState.index, this.scrollState.align) : void 0, i = n ? n[0] : this.scrollState.lastTargetOffset, o = 1, a = i !== this.scrollState.lastTargetOffset;
    if (!a && wl(i, this.getScrollOffset())) {
      if (this.scrollState.stableFrames++, this.scrollState.stableFrames >= o) {
        this.scrollState = null;
        return;
      }
    } else
      this.scrollState.stableFrames = 0, a && (this.scrollState.lastTargetOffset = i, this.scrollState.behavior = "auto", this._scrollToOffset(i, {
        adjustments: void 0,
        behavior: "auto"
      }));
    this.scheduleScrollReconcile();
  }
}
const qo = (s, t, e, n) => {
  for (; s <= t; ) {
    const i = (s + t) / 2 | 0, o = e(i);
    if (o < n)
      s = i + 1;
    else if (o > n)
      t = i - 1;
    else
      return i;
  }
  return s > 0 ? s - 1 : 0;
};
function zl({
  measurements: s,
  outerSize: t,
  scrollOffset: e,
  lanes: n
}) {
  const i = s.length - 1, o = (l) => s[l].start;
  if (s.length <= n)
    return {
      startIndex: 0,
      endIndex: i
    };
  let a = qo(
    0,
    i,
    o,
    e
  ), r = a;
  if (n === 1)
    for (; r < i && s[r].end < e + t; )
      r++;
  else if (n > 1) {
    const l = Array(n).fill(0);
    for (; r < i && l.some((d) => d < e + t); ) {
      const d = s[r];
      l[d.lane] = d.end, r++;
    }
    const c = Array(n).fill(e + t);
    for (; a >= 0 && c.some((d) => d >= e); ) {
      const d = s[a];
      c[d.lane] = d.start, a--;
    }
    a = Math.max(0, a - a % n), r = Math.min(i, r + (n - 1 - r % n));
  }
  return { startIndex: a, endIndex: r };
}
function Al(s) {
  const t = new $l(_(s)), e = An(t), n = t._didMount();
  return Et(
    () => _(s).getScrollElement(),
    (i) => {
      i && t._willUpdate();
    },
    {
      immediate: !0
    }
  ), Et(
    () => _(s),
    (i) => {
      t.setOptions({
        ...i,
        onChange: (o, a) => {
          var r;
          li(e), (r = i.onChange) == null || r.call(i, o, a);
        }
      }), t._willUpdate(), li(e);
    },
    {
      immediate: !0
    }
  ), tr(n), e;
}
function Rl(s) {
  return Al(
    H(() => ({
      observeElementRect: Yo,
      observeElementOffset: Tl,
      scrollToFn: Ol,
      ..._(s)
    }))
  );
}
const Pl = {
  key: 0,
  class: "space-y-3"
}, Ll = { class: "space-y-3" }, Il = {
  key: 0,
  class: "border-t border-gray-200 pt-3 dark:border-dark-700"
}, El = {
  key: 1,
  class: "rounded-lg border border-gray-200 bg-white p-12 text-center dark:border-dark-700 dark:bg-dark-900"
}, Fl = { class: "flex flex-col items-center" }, Bl = { class: "text-lg font-medium text-gray-900 dark:text-gray-100" }, jl = {
  key: 0,
  class: "flex items-center justify-end gap-2 px-1"
}, Hl = { class: "flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300" }, Wl = ["checked", "indeterminate"], Nl = ["onClick"], Vl = { class: "space-y-3" }, Kl = {
  key: 0,
  class: "flex justify-end"
}, Ul = ["checked", "aria-label", "onChange"], Yl = ["data-field"], ql = { class: "text-xs font-medium text-gray-500 dark:text-dark-400" }, Xl = { class: "min-w-0 max-w-full [overflow-wrap:anywhere] text-right text-sm text-gray-900 dark:text-gray-100" }, Gl = {
  key: 1,
  class: "border-t border-gray-200 pt-3 dark:border-dark-700"
}, Jl = { class: "w-full min-w-max divide-y divide-gray-200 dark:divide-dark-700" }, Zl = { class: "table-header bg-gray-50 dark:bg-dark-800" }, Ql = {
  key: 0,
  scope: "col",
  class: "sticky-header-cell w-11 min-w-11 px-3 py-3 text-center"
}, tc = ["checked", "indeterminate", "aria-label"], ec = ["aria-sort", "onClick"], sc = {
  key: 0,
  class: "inline-flex h-5 w-4 flex-col items-center justify-center",
  "aria-hidden": "true"
}, nc = { class: "table-body divide-y divide-gray-200 bg-white dark:divide-dark-700 dark:bg-dark-900" }, ic = {
  key: 0,
  class: "w-11 min-w-11 px-3 py-4"
}, oc = { key: 1 }, ac = ["colspan"], rc = { class: "flex flex-col items-center" }, lc = { class: "text-lg font-medium text-gray-900 dark:text-gray-100" }, cc = {
  key: 0,
  "aria-hidden": "true"
}, dc = ["colspan"], uc = ["data-row-id", "data-index", "onClick"], hc = {
  key: 0,
  class: "w-11 min-w-11 px-3 py-4 text-center"
}, fc = ["checked", "aria-label", "onChange"], gc = {
  key: 1,
  "aria-hidden": "true"
}, pc = ["colspan"], Mi = "(min-width: 768px)", mc = /* @__PURE__ */ Mt({
  __name: "DataTable",
  props: {
    columns: {},
    data: {},
    loading: { type: Boolean, default: !1 },
    stickyFirstColumn: { type: Boolean, default: !0 },
    stickyActionsColumn: { type: Boolean, default: !0 },
    expandableActions: { type: Boolean, default: !0 },
    actionsCount: {},
    rowKey: {},
    defaultSortKey: {},
    defaultSortOrder: { default: "asc" },
    sortStorageKey: {},
    serverSideSort: { type: Boolean, default: !1 },
    clickableRows: { type: Boolean },
    estimateRowHeight: {},
    overscan: {},
    virtualizeThreshold: {},
    selectable: { type: Boolean, default: !1 },
    selectedKeys: { default: () => [] },
    selectionLabel: {}
  },
  emits: ["sort", "rowClick", "update:selectedKeys", "selectionChange"],
  setup(s, { expose: t, emit: e }) {
    const { t: n } = $t(), i = q(
      typeof window > "u" ? !0 : window.matchMedia(Mi).matches
    ), o = e, a = q(null), r = q(!1), l = q(!1), c = () => typeof window > "u" ? 600 : Math.max(window.innerHeight - 320, 400), d = (C, A) => Yo(C, (R) => {
      R.height > 0 && A(R);
    }), h = () => {
      a.value && (r.value = a.value.scrollWidth > a.value.clientWidth);
    }, f = () => {
      if (!w.expandableActions) {
        l.value = !1, L.value = !1;
        return;
      }
      if (!a.value) return;
      const C = a.value.querySelector("tbody tr:first-child td:last-child");
      if (!C) return;
      const A = C.querySelector("div");
      if (!A) return;
      const R = L.value;
      L.value = !0, Me(() => {
        const K = A.querySelectorAll('button, a, [role="button"]');
        if (K.length <= 2) {
          l.value = !1, L.value = R;
          return;
        }
        let Q = 0;
        K.forEach((ye, en) => {
          Q += ye.offsetWidth, en < K.length - 1 && (Q += 4);
        });
        const Jt = C.clientWidth - 32;
        l.value = Q > Jt, L.value = R;
      });
    };
    let g = null, x = null, m = null, b = null;
    const y = () => {
      g == null || g.disconnect(), g = null, x && (window.removeEventListener("resize", x), x = null);
    }, M = () => {
      h(), f(), a.value && typeof ResizeObserver < "u" ? (g = new ResizeObserver(() => {
        h(), f();
      }), g.observe(a.value)) : (x = () => {
        h(), f();
      }, window.addEventListener("resize", x));
    };
    Is(() => {
      typeof window < "u" && (m = window.matchMedia(Mi), i.value = m.matches, b = (C) => {
        i.value = C.matches;
      }, typeof m.addEventListener == "function" ? m.addEventListener("change", b) : m.addListener(b));
    }), $n(() => {
      y(), m && b && (typeof m.removeEventListener == "function" ? m.removeEventListener("change", b) : m.removeListener(b), b = null), m = null;
    });
    const w = s, O = q(""), D = q("asc"), L = q(!1), E = new Intl.Collator(void 0, {
      numeric: !0,
      sensitivity: "base"
    }), T = () => {
      const C = /* @__PURE__ */ new Set();
      for (const A of w.columns)
        A.sortable && C.add(A.key);
      return C;
    }, k = (C) => C && T().has(C) ? C : "", z = (C) => C === "desc" ? "desc" : "asc", P = () => {
      if (!w.sortStorageKey) return null;
      try {
        const C = localStorage.getItem(w.sortStorageKey);
        if (!C) return null;
        const A = JSON.parse(C), R = k(typeof A.key == "string" ? A.key : "");
        return R ? { key: R, order: z(A.order) } : null;
      } catch (C) {
        return console.error("[DataTable] Failed to read persisted sort state:", C), null;
      }
    }, W = (C) => {
      if (w.sortStorageKey)
        try {
          localStorage.setItem(w.sortStorageKey, JSON.stringify(C));
        } catch (A) {
          console.error("[DataTable] Failed to persist sort state:", A);
        }
    }, F = () => {
      const C = P();
      if (C) return C;
      const A = k(w.defaultSortKey || "");
      return A ? { key: A, order: z(w.defaultSortOrder) } : null;
    }, nt = (C) => {
      C && (O.value = C.key, D.value = C.order);
    }, U = (C, A) => O.value === C && D.value === A ? "text-primary-600 dark:text-primary-400" : "text-gray-300 transition-colors dark:text-dark-500", G = (C) => O.value !== C ? "none" : D.value === "asc" ? "ascending" : "descending", J = (C) => {
      const A = C.class || "";
      return A.includes("text-center") ? "justify-center" : A.includes("text-right") ? "justify-end" : "justify-start";
    }, mt = (C) => C == null || C === "", dt = (C) => {
      if (typeof C == "number") return Number.isFinite(C) ? C : null;
      if (typeof C == "boolean") return C ? 1 : 0;
      if (typeof C == "string") {
        const A = C.trim();
        if (!A) return null;
        const R = Number(A);
        return Number.isFinite(R) ? R : null;
      }
      return null;
    }, Lt = (C) => {
      if (C == null) return "";
      if (typeof C == "string") return C;
      if (typeof C == "number" || typeof C == "boolean") return String(C);
      if (C instanceof Date) return C.toISOString();
      try {
        return JSON.stringify(C);
      } catch {
        return String(C);
      }
    }, qt = (C, A) => {
      const R = mt(C), K = mt(A);
      if (R && K) return 0;
      if (R) return 1;
      if (K) return -1;
      const Q = dt(C), Jt = dt(A);
      if (Q !== null && Jt !== null)
        return Q === Jt ? 0 : Q < Jt ? -1 : 1;
      const ye = Lt(C), en = Lt(A), oi = E.compare(ye, en);
      return oi === 0 ? 0 : oi < 0 ? -1 : 1;
    }, It = (C) => typeof w.rowKey == "function" ? w.rowKey(C) ?? void 0 : typeof w.rowKey == "string" && w.rowKey ? (C == null ? void 0 : C[w.rowKey]) ?? void 0 : (C == null ? void 0 : C.id) ?? void 0, B = (C, A) => It(C) ?? A, j = H(() => w.columns.filter((C) => C.key !== "actions")), ct = H(
      () => w.columns.map((C) => `${C.key}:${C.sortable ? "1" : "0"}`).join("|")
    );
    Et(
      i,
      async (C) => {
        y(), C && (await Me(), M());
      },
      { immediate: !0, flush: "post" }
    ), Et(
      [() => w.data.length, ct],
      async () => {
        await Me(), h(), f();
      },
      { flush: "post" }
    ), Et(L, async () => {
      await Me(), h();
    });
    const ut = (C) => {
      let A = "asc";
      O.value === C && (A = D.value === "asc" ? "desc" : "asc"), w.serverSideSort ? (O.value = C, D.value = A, o("sort", C, A)) : (O.value = C, D.value = A);
    }, Dt = H(() => {
      if (w.serverSideSort || !O.value || !w.data) return w.data;
      const C = O.value, A = D.value;
      return w.data.map((R, K) => ({ row: R, index: K })).sort((R, K) => {
        var Jt, ye;
        const Q = qt((Jt = R.row) == null ? void 0 : Jt[C], (ye = K.row) == null ? void 0 : ye[C]);
        return Q !== 0 ? A === "asc" ? Q : -Q : R.index - K.index;
      }).map((R) => R.row);
    }), Xt = H(() => w.columns.length + (w.selectable ? 1 : 0)), Gt = H(() => new Set(w.selectedKeys)), oe = H(
      () => (Dt.value ?? []).map((C, A) => B(C, A))
    ), xe = H(
      () => oe.value.length > 0 && oe.value.every((C) => Gt.value.has(C))
    ), Pe = H(() => xe.value ? !1 : oe.value.some((C) => Gt.value.has(C))), Le = (C) => {
      const A = Array.from(C);
      o("update:selectedKeys", A), o("selectionChange", A);
    }, ae = (C, A) => Gt.value.has(B(C, A)), Ie = (C, A) => typeof w.selectionLabel == "function" ? w.selectionLabel(C) : w.selectionLabel ? w.selectionLabel : `${n("common.selectOption")} ${B(C, A)}`, Ee = (C, A, R) => {
      const K = new Set(w.selectedKeys), Q = B(C, A);
      R ? K.add(Q) : K.delete(Q), Le(K);
    }, Fe = (C) => {
      const A = new Set(w.selectedKeys);
      for (const R of oe.value)
        C ? A.add(R) : A.delete(R);
      Le(A);
    }, $ = H(
      () => {
        var C;
        return i.value && (((C = Dt.value) == null ? void 0 : C.length) ?? 0) > (w.virtualizeThreshold ?? 100);
      }
    ), Z = Rl(H(() => {
      var C;
      return {
        count: $.value ? ((C = Dt.value) == null ? void 0 : C.length) ?? 0 : 0,
        getScrollElement: () => a.value,
        // 用行主键(与模板 :key 一致)而非默认的 index 作为 itemSizeCache 键,
        // 这样排序/筛选/跨阈值来回都能复用正确的已测行高,而不是残留的按 index 缓存 → 消除高度校正抖动。
        getItemKey: (A) => {
          var K;
          const R = (K = Dt.value) == null ? void 0 : K[A];
          return R != null ? B(R, A) : A;
        },
        estimateSize: () => w.estimateRowHeight ?? 56,
        overscan: w.overscan ?? 5,
        // 兜底高度:首个有效高度读数到来前,先按一屏渲染,避免空白帧
        initialRect: { width: 0, height: c() },
        // 关键:过滤 0 高度读数,杜绝 scrollRect 被钉成 0 → calculateRange 返回 null → 整表空白
        observeElementRect: d,
        // 把测量类 ResizeObserver 回调批到 rAF,避免滚动中同步 reflow 风暴导致的校正抖动/空白
        useAnimationFrameWithResizeObserver: !0
      };
    })), rt = H(() => Z.value.getVirtualItems()), Be = H(() => {
      const C = rt.value;
      return C.length > 0 ? C[0].start : 0;
    }), je = H(() => {
      const C = rt.value;
      return C.length === 0 ? 0 : Z.value.getTotalSize() - C[C.length - 1].end;
    }), Ua = (C) => {
      C && Z.value.measureElement(C);
    }, Ya = H(
      () => (Dt.value ?? []).map((C) => {
        const A = It(C);
        return A !== void 0 ? A : C !== null && typeof C == "object" ? C : Symbol("unstable-row");
      })
    ), qa = (C, A) => {
      if (C.length !== A.length) return !1;
      const R = new Set(C), K = new Set(A);
      return R.size !== C.length || K.size !== A.length ? !1 : [...R].every((Q) => K.has(Q));
    };
    Et(
      Ya,
      (C, A) => {
        qa(C, A) || (Z.value.measureElement(null), Z.value.measure());
      },
      { flush: "post" }
    );
    const Xa = H(() => {
      const C = Dt.value ?? [];
      return $.value ? rt.value.map((A) => ({ index: A.index, row: C[A.index], measure: !0 })) : C.map((A, R) => ({ index: R, row: A, measure: !1 }));
    }), si = H(() => w.columns.some((C) => C.key === "actions")), Ga = H(() => w.columns.length > 0 && w.columns[0].key === "select"), ni = (C, A) => {
      const R = [];
      return w.stickyFirstColumn && (Ga.value ? A === 0 ? R.push("sticky-col sticky-col-left-first") : A === 1 && R.push("sticky-col sticky-col-left-second") : A === 0 && R.push("sticky-col sticky-col-left")), w.stickyActionsColumn && C.key === "actions" && R.push("sticky-col sticky-col-right"), R.join(" ");
    }, ps = () => {
      const C = w.columns.length;
      return C >= 10 ? "px-2" : C >= 7 ? "px-3" : C >= 5 ? "px-4" : "px-6";
    }, ii = q(!1);
    return Is(() => {
      const C = F();
      nt(C), ii.value = !0;
    }), Et(
      ct,
      () => {
        const C = k(O.value);
        if (!O.value) {
          const A = F();
          nt(A);
          return;
        }
        if (!C) {
          const A = F();
          A ? nt(A) : (O.value = "", D.value = "asc");
        }
      },
      { flush: "post" }
    ), Et(
      [O, D],
      ([C, A]) => {
        if (!ii.value || !w.sortStorageKey) return;
        const R = k(C);
        R && W({ key: R, order: z(A) });
      },
      { flush: "post" }
    ), t({
      virtualizer: Z,
      shouldVirtualize: $,
      sortedData: Dt,
      resolveRowKey: B,
      tableWrapperEl: a
    }), (C, A) => i.value ? (v(), S("div", {
      key: 1,
      ref_key: "tableWrapperRef",
      ref: a,
      class: V(["table-wrapper", {
        "actions-expanded": L.value,
        "is-scrollable": r.value
      }])
    }, [
      u("table", Jl, [
        u("thead", Zl, [
          u("tr", null, [
            s.selectable ? (v(), S("th", Ql, [
              u("input", {
                type: "checkbox",
                class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-800",
                checked: xe.value,
                indeterminate: Pe.value,
                "aria-label": _(n)("common.selectAll"),
                "data-test": "select-all",
                onChange: A[2] || (A[2] = (R) => Fe(R.target.checked))
              }, null, 40, tc)
            ])) : I("", !0),
            (v(!0), S(it, null, _t(s.columns, (R, K) => (v(), S("th", {
              key: R.key,
              scope: "col",
              "aria-sort": R.sortable ? G(R.key) : void 0,
              class: V([
                "sticky-header-cell py-3 text-left text-xs font-medium text-gray-500 dark:text-dark-400",
                ps(),
                { "cursor-pointer hover:bg-gray-100 dark:hover:bg-dark-700": R.sortable },
                ni(R, K),
                R.class
              ]),
              onClick: (Q) => R.sortable && ut(R.key)
            }, [
              u("div", {
                class: V(["flex items-center space-x-1", J(R)])
              }, [
                Qt(C.$slots, `header-${R.key}`, {
                  column: R,
                  sortKey: O.value,
                  sortOrder: D.value
                }, () => [
                  u("span", null, p(R.label), 1)
                ], !0),
                R.sortable ? (v(), S("span", sc, [
                  (v(), S("svg", {
                    class: V(["h-2.5 w-2.5", U(R.key, "asc")]),
                    fill: "currentColor",
                    viewBox: "0 0 10 10"
                  }, [...A[6] || (A[6] = [
                    u("path", { d: "M5 2L1.5 6.5h7L5 2z" }, null, -1)
                  ])], 2)),
                  (v(), S("svg", {
                    class: V(["-mt-0.5 h-2.5 w-2.5", U(R.key, "desc")]),
                    fill: "currentColor",
                    viewBox: "0 0 10 10"
                  }, [...A[7] || (A[7] = [
                    u("path", { d: "M5 8L1.5 3.5h7L5 8z" }, null, -1)
                  ])], 2))
                ])) : I("", !0)
              ], 2)
            ], 10, ec))), 128))
          ])
        ]),
        u("tbody", nc, [
          s.loading ? (v(), S(it, { key: 0 }, _t(5, (R) => u("tr", { key: R }, [
            s.selectable ? (v(), S("td", ic, [...A[8] || (A[8] = [
              u("div", { class: "mx-auto h-4 w-4 animate-pulse rounded bg-gray-200 dark:bg-dark-700" }, null, -1)
            ])])) : I("", !0),
            (v(!0), S(it, null, _t(s.columns, (K) => (v(), S("td", {
              key: K.key,
              class: V(["whitespace-nowrap py-4", ps()])
            }, [...A[9] || (A[9] = [
              u("div", { class: "animate-pulse" }, [
                u("div", { class: "h-4 w-3/4 rounded bg-gray-200 dark:bg-dark-700" })
              ], -1)
            ])], 2))), 128))
          ])), 64)) : !s.data || s.data.length === 0 ? (v(), S("tr", oc, [
            u("td", {
              colspan: Xt.value,
              class: V(["py-12 text-center text-gray-500 dark:text-dark-400", ps()])
            }, [
              Qt(C.$slots, "empty", {}, () => [
                u("div", rc, [
                  tt(vt, {
                    name: "inbox",
                    size: "xl",
                    class: "mb-4 h-12 w-12 text-gray-400 dark:text-dark-500"
                  }),
                  u("p", lc, p(_(n)("empty.noData")), 1)
                ])
              ], !0)
            ], 10, ac)
          ])) : (v(), S(it, { key: 2 }, [
            Be.value > 0 ? (v(), S("tr", cc, [
              u("td", {
                colspan: Xt.value,
                style: Qe({ height: Be.value + "px", padding: 0, border: "none" })
              }, null, 12, dc)
            ])) : I("", !0),
            (v(!0), S(it, null, _t(Xa.value, (R) => (v(), S("tr", {
              key: B(R.row, R.index),
              "data-row-id": B(R.row, R.index),
              "data-index": R.index,
              ref_for: !0,
              ref: R.measure ? Ua : void 0,
              class: V(["hover:bg-gray-50 dark:hover:bg-dark-800", {
                "cursor-pointer": s.clickableRows,
                "bg-primary-50/40 dark:bg-primary-900/10": s.selectable && ae(R.row, R.index)
              }]),
              onClick: (K) => s.clickableRows && o("rowClick", R.row)
            }, [
              s.selectable ? (v(), S("td", hc, [
                u("input", {
                  type: "checkbox",
                  class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-800",
                  checked: ae(R.row, R.index),
                  "aria-label": Ie(R.row, R.index),
                  "data-test": "select-row",
                  onClick: A[3] || (A[3] = ci(() => {
                  }, ["stop"])),
                  onChange: (K) => Ee(R.row, R.index, K.target.checked)
                }, null, 40, fc)
              ])) : I("", !0),
              (v(!0), S(it, null, _t(s.columns, (K, Q) => (v(), S("td", {
                key: K.key,
                class: V([
                  "whitespace-nowrap py-4 text-sm text-gray-900 dark:text-gray-100",
                  ps(),
                  ni(K, Q),
                  K.class
                ])
              }, [
                Qt(C.$slots, `cell-${K.key}`, {
                  row: R.row,
                  value: R.row[K.key],
                  expanded: L.value
                }, () => [
                  kt(p(K.formatter ? K.formatter(R.row[K.key], R.row) : R.row[K.key]), 1)
                ], !0)
              ], 2))), 128))
            ], 10, uc))), 128)),
            je.value > 0 ? (v(), S("tr", gc, [
              u("td", {
                colspan: Xt.value,
                style: Qe({ height: je.value + "px", padding: 0, border: "none" })
              }, null, 12, pc)
            ])) : I("", !0)
          ], 64))
        ])
      ])
    ], 2)) : (v(), S("div", Pl, [
      s.loading ? (v(), S(it, { key: 0 }, _t(5, (R) => u("div", {
        key: R,
        class: "rounded-lg border border-gray-200 bg-white p-4 dark:border-dark-700 dark:bg-dark-900"
      }, [
        u("div", Ll, [
          (v(!0), S(it, null, _t(j.value, (K) => (v(), S("div", {
            key: K.key,
            class: "flex justify-between"
          }, [...A[4] || (A[4] = [
            u("div", { class: "h-4 w-20 animate-pulse rounded bg-gray-200 dark:bg-dark-700" }, null, -1),
            u("div", { class: "h-4 w-32 animate-pulse rounded bg-gray-200 dark:bg-dark-700" }, null, -1)
          ])]))), 128)),
          si.value ? (v(), S("div", Il, [...A[5] || (A[5] = [
            u("div", { class: "h-8 w-full animate-pulse rounded bg-gray-200 dark:bg-dark-700" }, null, -1)
          ])])) : I("", !0)
        ])
      ])), 64)) : !s.data || s.data.length === 0 ? (v(), S("div", El, [
        Qt(C.$slots, "empty", {}, () => [
          u("div", Fl, [
            tt(vt, {
              name: "inbox",
              size: "xl",
              class: "mb-4 h-12 w-12 text-gray-400 dark:text-dark-500"
            }),
            u("p", Bl, p(_(n)("empty.noData")), 1)
          ])
        ], !0)
      ])) : (v(), S(it, { key: 2 }, [
        s.selectable ? (v(), S("div", jl, [
          u("label", Hl, [
            u("input", {
              type: "checkbox",
              class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-800",
              checked: xe.value,
              indeterminate: Pe.value,
              "data-test": "select-all-mobile",
              onChange: A[0] || (A[0] = (R) => Fe(R.target.checked))
            }, null, 40, Wl),
            u("span", null, p(_(n)("common.selectAll")), 1)
          ])
        ])) : I("", !0),
        (v(!0), S(it, null, _t(Dt.value, (R, K) => (v(), S("div", {
          key: B(R, K),
          class: V(["rounded-lg border border-gray-200 bg-white p-4 dark:border-dark-700 dark:bg-dark-900", {
            "cursor-pointer": s.clickableRows,
            "border-primary-300 bg-primary-50/40 dark:border-primary-700 dark:bg-primary-900/10": s.selectable && ae(R, K)
          }]),
          onClick: (Q) => s.clickableRows && o("rowClick", R)
        }, [
          u("div", Vl, [
            s.selectable ? (v(), S("div", Kl, [
              u("input", {
                type: "checkbox",
                class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-800",
                checked: ae(R, K),
                "aria-label": Ie(R, K),
                "data-test": "select-row",
                onClick: A[1] || (A[1] = ci(() => {
                }, ["stop"])),
                onChange: (Q) => Ee(R, K, Q.target.checked)
              }, null, 40, Ul)
            ])) : I("", !0),
            (v(!0), S(it, null, _t(j.value, (Q) => (v(), S("div", {
              key: Q.key,
              "data-field": Q.key,
              class: "flex min-w-0 items-start justify-between gap-4"
            }, [
              u("span", ql, p(Q.label), 1),
              u("div", Xl, [
                Qt(C.$slots, `cell-${Q.key}`, {
                  row: R,
                  value: R[Q.key],
                  expanded: L.value
                }, () => [
                  kt(p(Q.formatter ? Q.formatter(R[Q.key], R) : R[Q.key]), 1)
                ], !0)
              ])
            ], 8, Yl))), 128)),
            si.value ? (v(), S("div", Gl, [
              Qt(C.$slots, "cell-actions", {
                row: R,
                value: R.actions,
                expanded: L.value
              }, void 0, !0)
            ])) : I("", !0)
          ])
        ], 10, Nl))), 128))
      ], 64))
    ]));
  }
}), bc = /* @__PURE__ */ zn(mc, [["__scopeId", "data-v-646c0c30"]]), _c = { class: "empty-state" }, xc = { class: "mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-100 dark:bg-dark-800" }, yc = {
  key: 1,
  class: "empty-state-icon h-10 w-10",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24",
  "stroke-width": "1.5"
}, kc = { class: "empty-state-title" }, vc = { class: "empty-state-description" }, wc = {
  key: 0,
  class: "mt-6"
}, Sc = /* @__PURE__ */ Mt({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    description: { default: "" },
    actionText: {},
    actionTo: {},
    actionIcon: { type: Boolean, default: !0 },
    message: {}
  },
  emits: ["action"],
  setup(s) {
    const { t } = $t(), e = s, n = H(() => e.title || t("common.noData"));
    return (i, o) => (v(), S("div", _c, [
      u("div", xc, [
        Qt(i.$slots, "icon", {}, () => [
          s.icon ? (v(), Ce(di(s.icon), {
            key: 0,
            class: "empty-state-icon h-10 w-10",
            "aria-hidden": "true"
          })) : (v(), S("svg", yc, [...o[1] || (o[1] = [
            u("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              d: "M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            }, null, -1)
          ])]))
        ])
      ]),
      u("h3", kc, p(n.value), 1),
      u("p", vc, p(s.description), 1),
      s.actionText || i.$slots.action ? (v(), S("div", wc, [
        Qt(i.$slots, "action", {}, () => [
          s.actionText ? (v(), Ce(di(s.actionTo ? "RouterLink" : "button"), {
            key: 0,
            to: s.actionTo,
            onClick: o[0] || (o[0] = (a) => !s.actionTo && i.$emit("action")),
            class: "btn btn-primary"
          }, {
            default: ft(() => [
              s.actionIcon ? (v(), Ce(vt, {
                key: 0,
                name: "plus",
                size: "md",
                class: "mr-2"
              })) : I("", !0),
              kt(" " + p(s.actionText), 1)
            ]),
            _: 1
          }, 8, ["to"])) : I("", !0)
        ])
      ])) : I("", !0)
    ]));
  }
}), Mc = { status: "idle" }, Xo = "sub2api:ip-geo-cache:v1", Go = 1440 * 60 * 1e3, Ci = 50, Cc = "https://get.geojs.io/v1/ip/geo", Tc = "https://get.geojs.io/v1/ip/geo.json", wt = er(/* @__PURE__ */ new Map());
function En(s) {
  return (s == null ? void 0 : s.status) === "success" && typeof s.fetchedAt == "number" && Date.now() - s.fetchedAt <= Go;
}
function Jo(s) {
  const t = wt.get(s);
  if ((t == null ? void 0 : t.status) === "success" && !En(t)) {
    wt.delete(s), Fn();
    return;
  }
  return t;
}
function Zo(s) {
  const t = s.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (t) {
    const i = Number(t[1]), o = Number(t[2]);
    return i === 10 || i === 127 || i === 169 && o === 254 || i === 172 && o >= 16 && o <= 31 || i === 192 && o === 168;
  }
  const e = s.toLowerCase();
  if (e === "::1") return !0;
  const n = e.split(":", 1)[0];
  return !!(/^fe[89ab][0-9a-f]$/.test(n) || /^f[cd][0-9a-f]{2}$/.test(n));
}
function Dc() {
  try {
    const s = localStorage.getItem(Xo);
    if (!s) return;
    const t = JSON.parse(s), e = Date.now();
    for (const [n, i] of Object.entries(t))
      !i || typeof i.fetchedAt != "number" || e - i.fetchedAt > Go || wt.set(n, { status: "success", label: i.label, detail: i.detail, fetchedAt: i.fetchedAt });
  } catch {
  }
}
function Fn() {
  try {
    const s = {};
    for (const [t, e] of wt.entries())
      e.status === "success" && e.label && e.fetchedAt && (s[t] = { label: e.label, detail: e.detail, fetchedAt: e.fetchedAt });
    localStorage.setItem(Xo, JSON.stringify(s));
  } catch {
  }
}
Dc();
function Bn(s) {
  return Jo(s) ?? Mc;
}
function Oc(s) {
  return [s.countryCode, s.region, s.city].filter(
    (e) => !!(e && e.trim())
  ).join(" · ");
}
function $c(s) {
  return {
    countryCode: s.country_code,
    region: s.region,
    city: s.city,
    organization: s.organization,
    timezone: s.timezone,
    accuracy: s.accuracy,
    latitude: s.latitude,
    longitude: s.longitude
  };
}
function Qo(s, t) {
  if (!t || !t.country_code) {
    wt.set(s, { status: "error" });
    return;
  }
  const e = $c(t);
  wt.set(s, {
    status: "success",
    label: Oc(e),
    detail: e,
    fetchedAt: Date.now()
  });
}
async function Ti(s, t = !1) {
  if (Zo(s)) {
    wt.set(s, { status: "private" });
    return;
  }
  const e = Jo(s);
  if (!(!t && (En(e) || (e == null ? void 0 : e.status) === "loading"))) {
    wt.set(s, { status: "loading" });
    try {
      const n = await fetch(`${Cc}/${encodeURIComponent(s)}.json`);
      if (!n.ok) {
        wt.set(s, { status: "error" });
        return;
      }
      const i = await n.json();
      Qo(s, i), Fn();
    } catch {
      wt.set(s, { status: "error" });
    }
  }
}
async function ta(s) {
  const t = Array.from(new Set(s)), e = [];
  for (const i of t) {
    if (Zo(i)) {
      wt.set(i, { status: "private" });
      continue;
    }
    const o = wt.get(i);
    En(o) || (o == null ? void 0 : o.status) === "loading" || e.push(i);
  }
  if (e.length === 0) return !0;
  e.forEach((i) => wt.set(i, { status: "loading" }));
  let n = !0;
  for (let i = 0; i < e.length; i += Ci) {
    const o = e.slice(i, i + Ci);
    try {
      const a = await fetch(`${Tc}?ip=${o.map(encodeURIComponent).join(",")}`);
      if (!a.ok) {
        o.forEach((c) => wt.set(c, { status: "error" })), n = !1;
        continue;
      }
      const r = await a.json(), l = new Map(r.map((c) => [c.ip, c]));
      o.forEach((c) => Qo(c, l.get(c))), Fn();
    } catch {
      o.forEach((a) => wt.set(a, { status: "error" })), n = !1;
    }
  }
  return n;
}
const zc = {
  key: 0,
  class: "mt-0.5 text-xs"
}, Ac = {
  key: 1,
  class: "mt-0.5 flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500"
}, Rc = {
  key: 2,
  class: "mt-0.5 flex items-center gap-1 text-xs"
}, Pc = ["title"], Lc = ["title"], Ic = {
  key: 3,
  class: "mt-0.5 text-xs"
}, Ec = {
  key: 4,
  class: "mt-0.5 text-xs text-gray-400 dark:text-gray-500"
}, Fc = /* @__PURE__ */ Mt({
  __name: "IpGeoCell",
  props: {
    ip: {}
  },
  setup(s) {
    const t = s, { t: e } = $t(), n = H(() => Bn(t.ip)), i = H(() => {
      const l = n.value.detail;
      return l ? [
        l.organization ? `${e("usage.ipGeo.detailOrg")}: ${l.organization}` : "",
        l.timezone ? `${e("usage.ipGeo.detailTimezone")}: ${l.timezone}` : "",
        l.accuracy != null ? `${e("usage.ipGeo.detailAccuracy")}: ${l.accuracy}km` : "",
        l.latitude && l.longitude ? `${e("usage.ipGeo.detailCoordinates")}: ${l.latitude}, ${l.longitude}` : ""
      ].filter(Boolean).join(`
`) : "";
    }), o = () => {
      Ti(t.ip);
    }, a = () => {
      Ti(t.ip, !0);
    }, r = () => {
      window.open(
        `https://www.iplocation.net/ip-lookup?query=${encodeURIComponent(t.ip)}`,
        "_blank",
        "noopener,noreferrer"
      );
    };
    return (l, c) => n.value.status === "idle" ? (v(), S("div", zc, [
      u("button", {
        type: "button",
        class: "text-primary-600 underline decoration-dashed underline-offset-2 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
        onClick: o
      }, p(_(e)("usage.ipGeo.fetch")), 1)
    ])) : n.value.status === "loading" ? (v(), S("div", Ac, [
      c[0] || (c[0] = u("svg", {
        class: "h-3 w-3 animate-spin",
        fill: "none",
        stroke: "currentColor",
        viewBox: "0 0 24 24"
      }, [
        u("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "stroke-width": "2",
          d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
        })
      ], -1)),
      kt(" " + p(_(e)("usage.ipGeo.fetching")), 1)
    ])) : n.value.status === "success" ? (v(), S("div", Rc, [
      u("button", {
        type: "button",
        class: "truncate text-gray-500 underline decoration-dotted underline-offset-2 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400",
        title: i.value,
        onClick: r
      }, p(n.value.label), 9, Pc),
      u("button", {
        type: "button",
        class: "text-gray-400 hover:text-primary-600 dark:hover:text-primary-400",
        title: _(e)("usage.ipGeo.refreshTitle"),
        onClick: a
      }, [
        tt(vt, {
          name: "refresh",
          size: "xs"
        })
      ], 8, Lc)
    ])) : n.value.status === "error" ? (v(), S("div", Ic, [
      u("button", {
        type: "button",
        class: "text-red-600 underline decoration-dashed underline-offset-2 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300",
        onClick: o
      }, p(_(e)("usage.ipGeo.failed")), 1)
    ])) : (v(), S("div", Ec, p(_(e)("usage.ipGeo.private")), 1));
  }
}), Bc = {
  key: 0,
  class: "flex items-center justify-end gap-2 border-b border-gray-200 px-4 py-2 dark:border-dark-700"
}, jc = {
  key: 0,
  class: "text-xs text-gray-500 dark:text-gray-400"
}, Hc = ["disabled"], Wc = { class: "overflow-auto" }, Nc = { class: "text-sm" }, Vc = ["onClick", "title"], Kc = {
  key: 1,
  class: "font-medium text-gray-900 dark:text-white"
}, Uc = {
  key: 2,
  class: "ml-1 inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-rose-100 text-rose-600 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/20 dark:text-rose-400 dark:ring-rose-500/30"
}, Yc = { class: "ml-1 text-gray-500 dark:text-gray-400" }, qc = {
  key: 0,
  class: "text-sm text-gray-900 dark:text-white"
}, Xc = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Gc = { class: "text-sm text-gray-900 dark:text-white" }, Jc = {
  "data-testid": "usage-account-identity",
  class: "flex items-baseline gap-1 text-sm"
}, Zc = { class: "text-gray-900 dark:text-white" }, Qc = { class: "font-mono text-xs text-gray-500 dark:text-gray-400" }, td = { class: "space-y-0.5 text-xs" }, ed = {
  key: 0,
  class: "space-y-0.5"
}, sd = {
  key: 0,
  class: "mr-0.5"
}, nd = {
  key: 1,
  class: "space-y-0.5"
}, id = { class: "break-all font-medium text-gray-900 dark:text-white" }, od = { class: "break-all text-gray-500 dark:text-gray-400" }, ad = {
  key: 2,
  class: "space-y-0.5"
}, rd = { class: "break-all font-medium text-gray-900 dark:text-white" }, ld = ["title"], cd = {
  key: 3,
  class: "font-medium text-gray-900 dark:text-white"
}, dd = ["title"], ud = { class: "mr-1" }, hd = { class: "text-sm text-gray-900 dark:text-white" }, fd = { class: "max-w-[320px] space-y-1 text-xs" }, gd = { class: "break-all text-gray-700 dark:text-gray-300" }, pd = { class: "font-medium text-gray-500 dark:text-gray-400" }, md = { class: "ml-1" }, bd = {
  key: 0,
  class: "break-all text-gray-700 dark:text-gray-300"
}, _d = { class: "font-medium text-gray-500 dark:text-gray-400" }, xd = { class: "ml-1" }, yd = {
  key: 0,
  class: "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200"
}, kd = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, vd = { class: "flex flex-wrap items-center gap-1" }, wd = {
  key: 0,
  "data-testid": "native-compaction-badge",
  class: "inline-flex items-center rounded bg-teal-100 px-2 py-0.5 text-xs font-medium text-teal-800 dark:bg-teal-900 dark:text-teal-200"
}, Sd = {
  key: 0,
  class: "flex items-center gap-1.5"
}, Md = { class: "font-medium text-gray-900 dark:text-white" }, Cd = { class: "text-gray-400" }, Td = {
  key: 1,
  class: "flex items-center gap-1.5"
}, Dd = { class: "space-y-1 text-sm" }, Od = { class: "flex items-center gap-2" }, $d = { class: "inline-flex items-center gap-1" }, zd = { class: "font-medium text-gray-900 dark:text-white" }, Ad = { class: "inline-flex items-center gap-1" }, Rd = { class: "font-medium text-gray-900 dark:text-white" }, Pd = {
  key: 0,
  class: "flex items-center gap-2"
}, Ld = {
  key: 0,
  class: "inline-flex items-center gap-1"
}, Id = { class: "font-medium text-sky-600 dark:text-sky-400" }, Ed = {
  key: 1,
  class: "inline-flex items-center gap-1"
}, Fd = { class: "font-medium text-zo-alert-600 dark:text-zo-alert-400" }, Bd = {
  key: 0,
  class: "inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-zo-alert-100 text-zo-alert-600 ring-1 ring-inset ring-zo-alert-200 dark:bg-zo-alert-500/20 dark:text-zo-alert-400 dark:ring-zo-alert-500/30"
}, jd = ["title"], Hd = {
  key: 1,
  class: "flex items-center gap-2"
}, Wd = { class: "inline-flex items-center gap-1" }, Nd = { class: "font-medium text-fuchsia-600 dark:text-fuchsia-400" }, Vd = {
  key: 2,
  class: "flex items-center gap-2"
}, Kd = { class: "inline-flex items-center gap-1" }, Ud = { class: "font-medium text-pink-600 dark:text-pink-400" }, Yd = ["onMouseenter"], qd = { class: "flex h-4 w-4 cursor-help items-center justify-center rounded-full bg-gray-100 transition-colors group-hover:bg-blue-100 dark:bg-gray-700 dark:group-hover:bg-blue-900/50" }, Xd = { class: "text-sm" }, Gd = { class: "flex items-center gap-1.5" }, Jd = { class: "font-medium text-zo-signal-600 dark:text-zo-signal-400" }, Zd = ["title"], Qd = ["onMouseenter"], tu = { class: "flex h-4 w-4 cursor-help items-center justify-center rounded-full bg-gray-100 transition-colors group-hover:bg-blue-100 dark:bg-gray-700 dark:group-hover:bg-blue-900/50" }, eu = {
  key: 0,
  "data-testid": "usage-account-cost",
  class: "mt-0.5 text-[11px] text-zo-alert-500 dark:text-zo-alert-400"
}, su = { class: "flex items-stretch gap-2" }, nu = { class: "grid grid-cols-[max-content_max-content] items-baseline gap-x-2 gap-y-0.5 text-xs" }, iu = { class: "text-gray-400 dark:text-gray-500" }, ou = {
  key: 1,
  class: "text-gray-400 dark:text-gray-500"
}, au = { class: "text-gray-400 dark:text-gray-500" }, ru = ["title"], lu = {
  "data-testid": "output-tps",
  class: "font-medium tabular-nums text-gray-700 dark:text-gray-300"
}, cu = { class: "text-sm text-gray-600 dark:text-gray-400" }, du = {
  key: 0,
  class: "flex max-w-[160px] items-center gap-1.5"
}, uu = ["title"], hu = ["title", "onClick"], fu = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, gu = ["title"], pu = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, mu = { key: 0 }, bu = { class: "text-sm font-mono text-gray-600 dark:text-gray-400" }, _u = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, xu = { class: "whitespace-nowrap rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-xs text-white shadow-xl dark:border-gray-600 dark:bg-gray-800" }, yu = { class: "space-y-1.5" }, ku = { class: "text-xs font-semibold text-gray-300 mb-1" }, vu = {
  key: 0,
  class: "flex items-center justify-between gap-4"
}, wu = { class: "text-gray-400" }, Su = { class: "font-medium text-white" }, Mu = {
  key: 1,
  class: "flex items-center justify-between gap-4"
}, Cu = { class: "text-gray-400" }, Tu = { class: "font-medium text-white" }, Du = {
  key: 2,
  class: "flex items-center justify-between gap-4"
}, Ou = { class: "text-gray-400" }, $u = { class: "font-medium text-fuchsia-300" }, zu = {
  key: 3,
  class: "flex items-center justify-between gap-4"
}, Au = { class: "text-gray-400" }, Ru = { class: "font-medium text-white" }, Pu = {
  key: 4,
  class: "flex items-center justify-between gap-4"
}, Lu = { class: "text-gray-400" }, Iu = { class: "font-medium text-white" }, Eu = {
  key: 5,
  class: "flex items-center justify-between gap-4"
}, Fu = { class: "text-gray-400" }, Bu = { class: "font-medium text-pink-300" }, ju = { key: 6 }, Hu = {
  key: 0,
  class: "flex items-center justify-between gap-4"
}, Wu = { class: "text-gray-400 flex items-center gap-1.5" }, Nu = { class: "font-medium text-white" }, Vu = {
  key: 1,
  class: "flex items-center justify-between gap-4"
}, Ku = { class: "text-gray-400 flex items-center gap-1.5" }, Uu = { class: "font-medium text-white" }, Yu = {
  key: 1,
  class: "flex items-center justify-between gap-4"
}, qu = { class: "text-gray-400" }, Xu = { class: "font-medium text-white" }, Gu = {
  key: 7,
  class: "flex items-center justify-between gap-4"
}, Ju = { class: "text-gray-400 flex items-center gap-1.5" }, Zu = { class: "inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-rose-500/20 text-rose-400 ring-1 ring-inset ring-rose-500/30" }, Qu = { class: "font-medium text-rose-400" }, th = {
  key: 8,
  class: "flex items-center justify-between gap-4"
}, eh = { class: "text-gray-400" }, sh = { class: "font-medium text-white" }, nh = { class: "flex items-center justify-between gap-6 border-t border-gray-700 pt-1.5" }, ih = { class: "text-gray-400" }, oh = { class: "font-semibold text-blue-400" }, ah = { class: "whitespace-nowrap rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-xs text-white shadow-xl dark:border-gray-600 dark:bg-gray-800" }, rh = { class: "space-y-1.5" }, lh = { class: "mb-2 border-b border-gray-700 pb-1.5" }, ch = { class: "text-xs font-semibold text-gray-300 mb-1" }, dh = {
  key: 0,
  class: "flex items-center justify-between gap-4"
}, uh = { class: "text-gray-400" }, hh = { class: "font-medium text-white" }, fh = {
  key: 1,
  class: "flex items-center justify-between gap-4"
}, gh = { class: "text-gray-400" }, ph = { class: "font-medium text-fuchsia-300" }, mh = {
  key: 2,
  class: "flex items-center justify-between gap-4"
}, bh = { class: "text-gray-400" }, _h = { class: "font-medium text-white" }, xh = {
  key: 3,
  class: "flex items-center justify-between gap-4"
}, yh = { class: "text-gray-400" }, kh = { class: "font-medium text-pink-300" }, vh = {
  key: 0,
  class: "flex items-center justify-between gap-4"
}, wh = { class: "text-gray-400" }, Sh = { class: "font-medium text-sky-300" }, Mh = {
  key: 1,
  class: "flex items-center justify-between gap-4"
}, Ch = { class: "text-gray-400" }, Th = { class: "font-medium text-fuchsia-300" }, Dh = {
  key: 2,
  class: "flex items-center justify-between gap-4"
}, Oh = { class: "text-gray-400" }, $h = { class: "font-medium text-violet-300" }, zh = {
  key: 3,
  class: "flex items-center justify-between gap-4"
}, Ah = { class: "text-gray-400" }, Rh = { class: "font-medium text-pink-300" }, Ph = { class: "flex items-center justify-between gap-4" }, Lh = { class: "text-gray-400" }, Ih = { class: "font-medium text-white" }, Eh = { class: "flex items-center justify-between gap-4" }, Fh = { class: "text-gray-400" }, Bh = { class: "font-medium text-white" }, jh = { class: "flex items-center justify-between gap-4" }, Hh = { class: "text-gray-400" }, Wh = { class: "font-medium text-white" }, Nh = { class: "flex items-center justify-between gap-4" }, Vh = { class: "text-gray-400" }, Kh = { class: "font-medium text-white" }, Uh = { class: "flex items-center justify-between gap-4" }, Yh = { class: "text-gray-400" }, qh = { class: "font-medium text-white" }, Xh = {
  key: 0,
  class: "flex items-center justify-between gap-4"
}, Gh = { class: "text-gray-400" }, Jh = { class: "font-medium text-white" }, Zh = { class: "flex items-center justify-between gap-4" }, Qh = { class: "text-gray-400" }, tf = { class: "font-medium text-sky-300" }, ef = { class: "flex items-center justify-between gap-4" }, sf = { class: "text-gray-400" }, nf = { class: "font-medium text-white" }, of = {
  key: 6,
  class: "flex items-center justify-between gap-4"
}, af = { class: "text-gray-400" }, rf = { class: "font-medium text-sky-300" }, lf = {
  key: 7,
  class: "flex items-center justify-between gap-4"
}, cf = { class: "text-gray-400" }, df = { class: "font-medium text-white" }, uf = {
  key: 8,
  class: "flex items-center justify-between gap-4"
}, hf = { class: "text-gray-400" }, ff = { class: "font-medium text-white" }, gf = { class: "flex items-center justify-between gap-6" }, pf = { class: "text-gray-400" }, mf = { class: "font-semibold text-cyan-300" }, bf = { class: "flex items-center justify-between gap-6" }, _f = { class: "text-gray-400" }, xf = { class: "font-semibold text-blue-400" }, yf = { class: "flex items-center justify-between gap-6" }, kf = { class: "text-gray-400" }, vf = { class: "font-medium text-white" }, wf = { class: "flex items-center justify-between gap-6" }, Sf = { class: "text-gray-400" }, Mf = { class: "font-semibold text-zo-signal-400" }, Cf = { class: "flex items-center justify-between gap-6 border-t border-gray-700 pt-1.5" }, Tf = ["title"], Df = { class: "font-semibold text-blue-400" }, Of = { class: "flex items-center justify-between gap-6" }, $f = { class: "text-gray-400" }, zf = { class: "font-semibold text-zo-signal-400" }, Af = {
  "data-testid": "usage-account-identity-detail",
  class: "flex items-center justify-between gap-6"
}, Rf = { class: "text-gray-400" }, Pf = { class: "font-medium text-white" }, Ux = /* @__PURE__ */ Mt({
  __name: "UsageTable",
  props: {
    data: {},
    loading: { type: Boolean, default: !1 },
    columns: {},
    serverSideSort: { type: Boolean, default: !1 },
    defaultSortKey: { default: "" },
    defaultSortOrder: { default: "asc" },
    showAccountBilling: { type: Boolean, default: !0 },
    showUpstreamEndpoint: { type: Boolean, default: !0 },
    flat: { type: Boolean, default: !1 }
  },
  emits: ["userClick", "sort", "ipGeoBatchFailed"],
  setup(s, { emit: t }) {
    function e(B) {
      return (B == null ? void 0 : B.account_cost_status) === "unsupported_billing_scope" ? r("usage.accountCostUnsupportedScope") : (B == null ? void 0 : B.account_cost_status) === "missing_upstream_evidence" ? r("usage.accountCostMissingEvidence") : r("usage.accountCostPending");
    }
    function n(B) {
      return `$${(B ?? 0).toFixed(8)}`;
    }
    function i(B) {
      return B.account_cost == null ? `— (${e(B)})` : n(B.account_cost);
    }
    const o = s, a = t, { t: r } = $t(), l = sr(), c = q(null), d = H(() => o.showAccountBilling), h = H(() => o.showUpstreamEndpoint), f = q(!1), g = H(() => o.columns.some((B) => B.key === "ip_address")), x = (B) => {
      var j, ct;
      return ((j = B.upstream_model) == null ? void 0 : j.trim()) || ((ct = B.model) == null ? void 0 : ct.trim()) || "";
    }, m = (B) => B.trim().toLowerCase().replace(/-latest$/, "").replace(/-\d{4}-\d{2}-\d{2}$/, "").replace(/-\d{8}$/, ""), b = (B) => {
      var ut;
      const j = x(B), ct = ((ut = B.upstream_response_model) == null ? void 0 : ut.trim()) || "";
      return j !== "" && ct !== "" && m(j) === m(ct);
    }, y = (B) => [
      `${r("usage.requestedModel")}: ${B.model || "-"}`,
      `${r("usage.sentUpstreamModel")}: ${x(B) || "-"}`,
      `${r("usage.upstreamResponseModel")}: ${B.upstream_response_model || "-"}`
    ].join(`
`), M = H(
      () => Array.from(new Set(o.data.map((B) => B.ip_address).filter((B) => !!B)))
    ), w = H(() => g.value ? M.value.filter((B) => {
      const j = Bn(B).status;
      return j === "idle" || j === "error";
    }).length : 0), O = async () => {
      f.value = !0;
      try {
        await ta(M.value) || a("ipGeoBatchFailed");
      } finally {
        f.value = !1;
      }
    }, D = async (B) => {
      try {
        await navigator.clipboard.writeText(B), c.value = B, l.showSuccess(r("admin.usage.requestIdCopied")), window.setTimeout(() => {
          c.value === B && (c.value = null);
        }, 2e3);
      } catch {
        l.showError(r("common.copyFailed"));
      }
    }, L = q(!1), E = q({ x: 0, y: 0 }), T = q(null), k = q(null), z = q(!1), P = q({ x: 0, y: 0 }), W = q(null), F = q(null), nt = (B) => {
      const j = hi(B);
      return r(j === "cyber" ? "usage.cyber" : j === "live" ? "usage.live" : j === "ws_v2" ? "usage.ws" : j === "stream" ? "usage.stream" : j === "sync" ? "usage.sync" : "usage.unknown");
    }, U = (B) => {
      const j = hi(B);
      return j === "cyber" ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" : j === "live" ? "bg-zo-signal-100 text-zo-signal-800 dark:bg-zo-signal-900 dark:text-zo-signal-200" : j === "ws_v2" ? "bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-200" : j === "stream" ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" : j === "sync" ? "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200" : "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900 dark:text-zo-alert-200";
    }, G = (B) => B, J = (B) => {
      if (B == null) return "-";
      if (B < 1e3) return `${B}ms`;
      if (B < 6e4) return `${(B / 1e3).toFixed(2)}s`;
      const j = Math.round(B / 1e3);
      return j < 3600 ? `${Math.floor(j / 60)}m ${j % 60}s` : `${Math.floor(j / 3600)}h ${Math.floor(j % 3600 / 60)}m`;
    }, mt = async (B, j, ct) => {
      if (ct.value = { x: 0, y: 0 }, await Me(), !j.value) return;
      const { width: ut, height: Dt } = j.value.getBoundingClientRect(), { left: Xt, top: Gt } = Qr(
        B,
        { width: ut, height: Dt },
        document.documentElement.clientWidth || window.innerWidth,
        window.innerHeight,
        "right"
      );
      ct.value = { x: Xt, y: Gt };
    }, dt = (B, j) => {
      const ut = B.currentTarget.getBoundingClientRect();
      k.value = j, L.value = !0, mt(ut, T, E);
    }, Lt = () => {
      L.value = !1, k.value = null;
    }, qt = (B, j) => {
      const ut = B.currentTarget.getBoundingClientRect();
      F.value = j, z.value = !0, mt(ut, W, P);
    }, It = () => {
      z.value = !1, F.value = null;
    };
    return (B, j) => {
      var ct, ut, Dt, Xt, Gt, oe, xe, Pe, Le, ae, Ie, Ee, Fe;
      return v(), S(it, null, [
        u("div", {
          class: V(s.flat ? "" : "card overflow-hidden")
        }, [
          g.value ? (v(), S("div", Bc, [
            w.value > 0 ? (v(), S("span", jc, p(_(r)("usage.ipGeo.pending", { count: w.value })), 1)) : I("", !0),
            u("button", {
              type: "button",
              class: "inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-50 dark:text-primary-400 dark:hover:bg-primary-900/30",
              disabled: f.value || w.value === 0,
              onClick: O
            }, p(f.value ? _(r)("usage.ipGeo.batchFetching") : _(r)("usage.ipGeo.batchFetch")), 9, Hc)
          ])) : I("", !0),
          u("div", Wc, [
            tt(bc, {
              columns: s.columns,
              data: s.data,
              loading: s.loading,
              "server-side-sort": s.serverSideSort,
              "default-sort-key": s.defaultSortKey,
              "default-sort-order": s.defaultSortOrder,
              onSort: j[0] || (j[0] = ($, Z) => B.$emit("sort", $, Z))
            }, {
              "cell-user": ft(({ row: $ }) => {
                var Z, rt;
                return [
                  u("div", Nc, [
                    (Z = $.user) != null && Z.email ? (v(), S("button", {
                      key: 0,
                      class: "font-medium text-primary-600 underline decoration-dashed underline-offset-2 transition-colors hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
                      onClick: (Be) => {
                        var je;
                        return B.$emit("userClick", $.user_id, (je = $.user) == null ? void 0 : je.email);
                      },
                      title: _(r)("admin.usage.clickToViewBalance")
                    }, p($.user.email), 9, Vc)) : (v(), S("span", Kc, "-")),
                    (rt = $.user) != null && rt.deleted_at ? (v(), S("span", Uc, p(_(r)("admin.usage.userDeletedBadge")), 1)) : I("", !0),
                    u("span", Yc, "#" + p($.user_id), 1)
                  ])
                ];
              }),
              "cell-username": ft(({ row: $ }) => {
                var Z, rt;
                return [
                  (rt = (Z = $.user) == null ? void 0 : Z.username) != null && rt.trim() ? (v(), S("span", qc, p($.user.username.trim()), 1)) : (v(), S("span", Xc, "-"))
                ];
              }),
              "cell-api_key": ft(({ row: $ }) => {
                var Z;
                return [
                  u("span", Gc, p(((Z = $.api_key) == null ? void 0 : Z.name) || "-"), 1)
                ];
              }),
              "cell-account": ft(({ row: $ }) => {
                var Z;
                return [
                  u("div", Jc, [
                    u("span", Zc, p(((Z = $.account) == null ? void 0 : Z.name) || "-"), 1),
                    u("span", Qc, "#" + p($.account_id), 1)
                  ])
                ];
              }),
              "cell-model": ft(({ row: $ }) => [
                u("div", td, [
                  $.model_mapping_chain && $.model_mapping_chain.includes("→") ? (v(), S("div", ed, [
                    (v(!0), S(it, null, _t($.model_mapping_chain.split("→"), (Z, rt) => (v(), S("div", {
                      key: rt,
                      class: V(["break-all", rt === 0 ? "font-medium text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"]),
                      style: Qe(rt > 0 ? `padding-left: ${rt * 0.75}rem` : "")
                    }, [
                      rt > 0 ? (v(), S("span", sd, "↳")) : I("", !0),
                      kt(p(Z), 1)
                    ], 6))), 128))
                  ])) : $.upstream_model && $.upstream_model !== $.model ? (v(), S("div", nd, [
                    u("div", id, p($.model), 1),
                    u("div", od, [
                      j[1] || (j[1] = u("span", { class: "mr-0.5" }, "↳", -1)),
                      kt(p($.upstream_model), 1)
                    ])
                  ])) : $.response_model && $.response_model !== $.model ? (v(), S("div", ad, [
                    u("div", rd, p($.model), 1),
                    u("div", {
                      class: "break-all text-gray-500 dark:text-gray-400",
                      title: _(r)("usage.responseModel")
                    }, [
                      j[2] || (j[2] = u("span", { class: "mr-0.5" }, "↳", -1)),
                      kt(p($.response_model), 1)
                    ], 8, ld)
                  ])) : (v(), S("span", cd, p($.model), 1)),
                  $.upstream_model_mismatch === !0 && $.upstream_response_model ? (v(), S("div", {
                    key: 4,
                    class: V(["break-all pl-3 text-[11px]", (b($), "text-zo-alert-600 dark:text-zo-alert-400")]),
                    title: y($)
                  }, [
                    u("span", ud, "↳ " + p(_(r)("usage.upstreamResponseModel")) + ":", 1),
                    kt(p($.upstream_response_model) + " ", 1),
                    u("span", {
                      class: V(["ml-1 inline-flex rounded px-1 py-px text-[10px] font-medium ring-1 ring-inset", (b($), "bg-zo-alert-50 text-zo-alert-700 ring-zo-alert-200 dark:bg-zo-alert-500/10 dark:text-zo-alert-300 dark:ring-zo-alert-500/30")])
                    }, p(b($) ? _(r)("usage.modelVariant") : _(r)("usage.modelMismatch")), 3)
                  ], 10, dd)) : I("", !0)
                ])
              ]),
              "cell-reasoning_effort": ft(({ row: $ }) => [
                u("span", hd, p(_(or)($.reasoning_effort)), 1)
              ]),
              "cell-endpoint": ft(({ row: $ }) => {
                var Z, rt;
                return [
                  u("div", fd, [
                    u("div", gd, [
                      u("span", pd, p(_(r)("usage.inbound")) + ":", 1),
                      u("span", md, p(((Z = $.inbound_endpoint) == null ? void 0 : Z.trim()) || "-"), 1)
                    ]),
                    h.value ? (v(), S("div", bd, [
                      u("span", _d, p(_(r)("usage.upstream")) + ":", 1),
                      u("span", xd, p(((rt = $.upstream_endpoint) == null ? void 0 : rt.trim()) || "-"), 1)
                    ])) : I("", !0)
                  ])
                ];
              }),
              "cell-group": ft(({ row: $ }) => [
                $.group ? (v(), S("span", yd, p($.group.name), 1)) : (v(), S("span", kd, "-"))
              ]),
              "cell-stream": ft(({ row: $ }) => [
                u("div", vd, [
                  u("span", {
                    "data-testid": "request-type-badge",
                    class: V(["inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", U($)])
                  }, p(nt($)), 3),
                  $.native_compaction_v2 ? (v(), S("span", wd, p(_(r)("usage.nativeCompactionV2")), 1)) : I("", !0)
                ])
              ]),
              "cell-billing_mode": ft(({ row: $ }) => [
                u("span", {
                  class: V(["inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", _(gl)(_(_i)($))])
                }, p(_(fl)(_(_i)($), _(r))), 3)
              ]),
              "cell-tokens": ft(({ row: $ }) => {
                var Z, rt;
                return [
                  _(nn)($) ? (v(), S("div", Sd, [
                    j[3] || (j[3] = u("svg", {
                      class: "h-4 w-4 text-indigo-500",
                      fill: "none",
                      stroke: "currentColor",
                      viewBox: "0 0 24 24"
                    }, [
                      u("path", {
                        "stroke-linecap": "round",
                        "stroke-linejoin": "round",
                        "stroke-width": "2",
                        d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      })
                    ], -1)),
                    u("span", Md, p($.image_count) + p(_(r)("usage.imageUnit")), 1),
                    u("span", Cd, "(" + p(_(xi)($, _(r))) + ")", 1)
                  ])) : (v(), S("div", Td, [
                    u("div", Dd, [
                      u("div", Od, [
                        u("div", $d, [
                          tt(vt, {
                            name: "arrowDown",
                            size: "sm",
                            class: "h-3.5 w-3.5 text-zo-signal-500"
                          }),
                          u("span", zd, p(((Z = $.input_tokens) == null ? void 0 : Z.toLocaleString()) || 0), 1)
                        ]),
                        u("div", Ad, [
                          tt(vt, {
                            name: "arrowUp",
                            size: "sm",
                            class: "h-3.5 w-3.5 text-violet-500"
                          }),
                          u("span", Rd, p(((rt = $.output_tokens) == null ? void 0 : rt.toLocaleString()) || 0), 1)
                        ])
                      ]),
                      $.cache_read_tokens > 0 || $.cache_creation_tokens > 0 ? (v(), S("div", Pd, [
                        $.cache_read_tokens > 0 ? (v(), S("div", Ld, [
                          j[4] || (j[4] = u("svg", {
                            class: "h-3.5 w-3.5 text-sky-500",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24"
                          }, [
                            u("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                            })
                          ], -1)),
                          u("span", Id, p(_(fi)($.cache_read_tokens)), 1)
                        ])) : I("", !0),
                        $.cache_creation_tokens > 0 ? (v(), S("div", Ed, [
                          j[5] || (j[5] = u("svg", {
                            class: "h-3.5 w-3.5 text-zo-alert-500",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24"
                          }, [
                            u("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            })
                          ], -1)),
                          u("span", Fd, p(_(fi)($.cache_creation_tokens)), 1),
                          $.cache_creation_1h_tokens > 0 ? (v(), S("span", Bd, "1h")) : I("", !0),
                          $.cache_ttl_overridden ? (v(), S("span", {
                            key: 1,
                            title: _(r)("usage.cacheTtlOverriddenHint"),
                            class: "inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-rose-100 text-rose-600 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/20 dark:text-rose-400 dark:ring-rose-500/30 cursor-help"
                          }, "R", 8, jd)) : I("", !0)
                        ])) : I("", !0)
                      ])) : I("", !0),
                      _(We)($) ? (v(), S("div", Hd, [
                        u("div", Wd, [
                          j[6] || (j[6] = u("svg", {
                            class: "h-3.5 w-3.5 text-fuchsia-500",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24"
                          }, [
                            u("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            })
                          ], -1)),
                          u("span", Nd, p($.image_input_tokens.toLocaleString()), 1)
                        ])
                      ])) : I("", !0),
                      _(He)($) ? (v(), S("div", Vd, [
                        u("div", Kd, [
                          j[7] || (j[7] = u("svg", {
                            class: "h-3.5 w-3.5 text-pink-500",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24"
                          }, [
                            u("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            })
                          ], -1)),
                          u("span", Ud, p($.image_output_tokens.toLocaleString()), 1)
                        ])
                      ])) : I("", !0)
                    ]),
                    u("div", {
                      class: "group relative",
                      onMouseenter: (Be) => qt(Be, $),
                      onMouseleave: It
                    }, [
                      u("div", qd, [
                        tt(vt, {
                          name: "infoCircle",
                          size: "xs",
                          class: "text-gray-400 group-hover:text-blue-500 dark:text-gray-500 dark:group-hover:text-blue-400"
                        })
                      ])
                    ], 40, Yd)
                  ]))
                ];
              }),
              "cell-cost": ft(({ row: $ }) => {
                var Z;
                return [
                  u("div", Xd, [
                    u("div", Gd, [
                      u("span", Jd, "$" + p(((Z = $.actual_cost) == null ? void 0 : Z.toFixed(6)) || "0.000000"), 1),
                      $.long_context_billing_applied ? (v(), S("span", {
                        key: 0,
                        "data-testid": "long-context-billing-marker",
                        title: _(r)("admin.usage.longContextPricingTooltip"),
                        class: "inline-flex items-center rounded px-1 py-px text-[10px] font-semibold leading-tight bg-zo-alert-100 text-zo-alert-700 ring-1 ring-inset ring-zo-alert-200 dark:bg-zo-alert-500/20 dark:text-zo-alert-300 dark:ring-zo-alert-500/30"
                      }, p(_(r)("admin.usage.longContext")), 9, Zd)) : I("", !0),
                      u("div", {
                        class: "group relative",
                        "data-testid": "cost-tooltip-trigger",
                        onMouseenter: (rt) => dt(rt, $),
                        onMouseleave: Lt
                      }, [
                        u("div", tu, [
                          tt(vt, {
                            name: "infoCircle",
                            size: "xs",
                            class: "text-gray-400 group-hover:text-blue-500 dark:text-gray-500 dark:group-hover:text-blue-400"
                          })
                        ])
                      ], 40, Qd)
                    ]),
                    d.value ? (v(), S("div", eu, p(_(r)("usage.accountBilled")) + " " + p(i($)), 1)) : I("", !0)
                  ])
                ];
              }),
              "cell-latency": ft(({ row: $ }) => [
                u("div", su, [
                  u("span", {
                    class: V(["w-1 shrink-0 rounded-full", $.first_token_ms != null ? ["bg-gradient-to-b from-40% to-60%", _(cl)[_(mi)($.first_token_ms)], _(dl)[_(sn)($.duration_ms ?? 0)]] : _(ll)[_(sn)($.duration_ms ?? 0)]]),
                    "aria-hidden": "true"
                  }, null, 2),
                  u("div", nu, [
                    u("span", iu, p(_(r)("usage.latencyFirstToken")), 1),
                    $.first_token_ms != null ? (v(), S("span", {
                      key: 0,
                      class: V(["font-medium tabular-nums", _(bi)[_(mi)($.first_token_ms)]])
                    }, p(J($.first_token_ms)), 3)) : (v(), S("span", ou, "-")),
                    u("span", au, p(_(r)("usage.latencyDuration")), 1),
                    u("span", {
                      class: V(["font-medium tabular-nums", _(bi)[_(sn)($.duration_ms ?? 0)]])
                    }, p(J($.duration_ms)), 3),
                    u("span", {
                      class: "text-gray-400 dark:text-gray-500",
                      title: _(r)("usage.outputTpsHint")
                    }, p(_(r)("usage.outputTps")), 9, ru),
                    u("span", lu, p(_(ul)($)), 1)
                  ])
                ])
              ]),
              "cell-created_at": ft(({ value: $ }) => [
                u("span", cu, p(_(ir)($)), 1)
              ]),
              "cell-request_id": ft(({ row: $ }) => [
                $.request_id ? (v(), S("div", du, [
                  u("span", {
                    class: "truncate font-mono text-xs text-gray-500 dark:text-gray-400",
                    title: $.request_id
                  }, p($.request_id), 9, uu),
                  u("button", {
                    type: "button",
                    class: V(["shrink-0 rounded p-0.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-dark-700 dark:hover:text-gray-300", c.value === $.request_id ? "text-zo-signal-500 hover:text-zo-signal-500" : ""]),
                    title: c.value === $.request_id ? _(r)("keys.copied") : _(r)("keys.copyToClipboard"),
                    onClick: (Z) => D($.request_id)
                  }, [
                    tt(vt, {
                      name: c.value === $.request_id ? "check" : "copy",
                      size: "sm",
                      class: "h-3.5 w-3.5"
                    }, null, 8, ["name"])
                  ], 10, hu)
                ])) : (v(), S("span", fu, "-"))
              ]),
              "cell-user_agent": ft(({ row: $ }) => [
                $.user_agent ? (v(), S("span", {
                  key: 0,
                  class: "text-sm text-gray-600 dark:text-gray-400 block max-w-[320px] truncate",
                  title: $.user_agent
                }, p(G($.user_agent)), 9, gu)) : (v(), S("span", pu, "-"))
              ]),
              "cell-ip_address": ft(({ row: $ }) => [
                $.ip_address ? (v(), S("div", mu, [
                  u("span", bu, p($.ip_address), 1),
                  tt(Fc, {
                    ip: $.ip_address
                  }, null, 8, ["ip"])
                ])) : (v(), S("span", _u, "-"))
              ]),
              empty: ft(() => [
                tt(Sc, {
                  message: _(r)("usage.noRecords")
                }, null, 8, ["message"])
              ]),
              _: 1
            }, 8, ["columns", "data", "loading", "server-side-sort", "default-sort-key", "default-sort-order"])
          ])
        ], 2),
        (v(), Ce(ui, { to: "body" }, [
          z.value ? (v(), S("div", {
            key: 0,
            ref_key: "tokenTooltipEl",
            ref: W,
            class: "fixed z-[9999] pointer-events-none",
            style: Qe({
              left: P.value.x + "px",
              top: P.value.y + "px"
            })
          }, [
            u("div", xu, [
              u("div", yu, [
                u("div", null, [
                  u("div", ku, p(_(r)("usage.tokenDetails")), 1),
                  F.value && F.value.input_tokens > 0 && !_(We)(F.value) ? (v(), S("div", vu, [
                    u("span", wu, p(_(r)("admin.usage.inputTokens")), 1),
                    u("span", Su, p(F.value.input_tokens.toLocaleString()), 1)
                  ])) : I("", !0),
                  F.value && _(We)(F.value) && _(_s)(F.value) > 0 ? (v(), S("div", Mu, [
                    u("span", Cu, p(_(r)("admin.usage.inputTokens")), 1),
                    u("span", Tu, p(_(_s)(F.value).toLocaleString()), 1)
                  ])) : I("", !0),
                  F.value && _(We)(F.value) ? (v(), S("div", Du, [
                    u("span", Ou, p(_(r)("usage.imageInputTokens")), 1),
                    u("span", $u, p(F.value.image_input_tokens.toLocaleString()), 1)
                  ])) : I("", !0),
                  F.value && F.value.output_tokens > 0 && !_(He)(F.value) ? (v(), S("div", zu, [
                    u("span", Au, p(_(r)("admin.usage.outputTokens")), 1),
                    u("span", Ru, p(F.value.output_tokens.toLocaleString()), 1)
                  ])) : I("", !0),
                  F.value && _(He)(F.value) && _(bs)(F.value) > 0 ? (v(), S("div", Pu, [
                    u("span", Lu, p(_(r)("admin.usage.outputTokens")), 1),
                    u("span", Iu, p(_(bs)(F.value).toLocaleString()), 1)
                  ])) : I("", !0),
                  F.value && _(He)(F.value) ? (v(), S("div", Eu, [
                    u("span", Fu, p(_(r)("usage.imageOutputTokens")), 1),
                    u("span", Bu, p(F.value.image_output_tokens.toLocaleString()), 1)
                  ])) : I("", !0),
                  F.value && F.value.cache_creation_tokens > 0 ? (v(), S("div", ju, [
                    F.value.cache_creation_5m_tokens > 0 || F.value.cache_creation_1h_tokens > 0 ? (v(), S(it, { key: 0 }, [
                      F.value.cache_creation_5m_tokens > 0 ? (v(), S("div", Hu, [
                        u("span", Wu, [
                          kt(p(_(r)("admin.usage.cacheCreation5mTokens")) + " ", 1),
                          j[8] || (j[8] = u("span", { class: "inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-zo-alert-500/20 text-zo-alert-400 ring-1 ring-inset ring-zo-alert-500/30" }, "5m", -1))
                        ]),
                        u("span", Nu, p(F.value.cache_creation_5m_tokens.toLocaleString()), 1)
                      ])) : I("", !0),
                      F.value.cache_creation_1h_tokens > 0 ? (v(), S("div", Vu, [
                        u("span", Ku, [
                          kt(p(_(r)("admin.usage.cacheCreation1hTokens")) + " ", 1),
                          j[9] || (j[9] = u("span", { class: "inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-zo-alert-500/20 text-zo-alert-400 ring-1 ring-inset ring-zo-alert-500/30" }, "1h", -1))
                        ]),
                        u("span", Uu, p(F.value.cache_creation_1h_tokens.toLocaleString()), 1)
                      ])) : I("", !0)
                    ], 64)) : (v(), S("div", Yu, [
                      u("span", qu, p(_(r)("admin.usage.cacheCreationTokens")), 1),
                      u("span", Xu, p(F.value.cache_creation_tokens.toLocaleString()), 1)
                    ]))
                  ])) : I("", !0),
                  F.value && F.value.cache_ttl_overridden ? (v(), S("div", Gu, [
                    u("span", Ju, [
                      kt(p(_(r)("usage.cacheTtlOverriddenLabel")) + " ", 1),
                      u("span", Zu, "R-" + p(F.value.cache_creation_1h_tokens > 0 ? "1H" : "5m"), 1)
                    ]),
                    u("span", Qu, p(F.value.cache_creation_1h_tokens > 0 ? _(r)("usage.cacheTtlOverridden1h") : _(r)("usage.cacheTtlOverridden5m")), 1)
                  ])) : I("", !0),
                  F.value && F.value.cache_read_tokens > 0 ? (v(), S("div", th, [
                    u("span", eh, p(_(r)("admin.usage.cacheReadTokens")), 1),
                    u("span", sh, p(F.value.cache_read_tokens.toLocaleString()), 1)
                  ])) : I("", !0)
                ]),
                u("div", nh, [
                  u("span", ih, p(_(r)("usage.totalTokens")), 1),
                  u("span", oh, p(((((ct = F.value) == null ? void 0 : ct.input_tokens) || 0) + (((ut = F.value) == null ? void 0 : ut.output_tokens) || 0) + (((Dt = F.value) == null ? void 0 : Dt.cache_creation_tokens) || 0) + (((Xt = F.value) == null ? void 0 : Xt.cache_read_tokens) || 0)).toLocaleString()), 1)
                ])
              ]),
              j[10] || (j[10] = u("div", { class: "absolute right-full top-1/2 h-0 w-0 -translate-y-1/2 border-b-[6px] border-r-[6px] border-t-[6px] border-b-transparent border-r-gray-900 border-t-transparent dark:border-r-gray-800" }, null, -1))
            ])
          ], 4)) : I("", !0)
        ])),
        (v(), Ce(ui, { to: "body" }, [
          L.value ? (v(), S("div", {
            key: 0,
            ref_key: "tooltipEl",
            ref: T,
            class: "fixed z-[9999] pointer-events-none",
            style: Qe({
              left: E.value.x + "px",
              top: E.value.y + "px"
            })
          }, [
            u("div", ah, [
              u("div", rh, [
                u("div", lh, [
                  u("div", ch, p(_(r)("usage.costDetails")), 1),
                  k.value && k.value.input_cost > 0 ? (v(), S("div", dh, [
                    u("span", uh, p(_(r)("admin.usage.inputCost")), 1),
                    u("span", hh, p(n(k.value.input_cost)), 1)
                  ])) : I("", !0),
                  k.value && _(bl)(k.value) ? (v(), S("div", fh, [
                    u("span", gh, p(_(r)("usage.imageInputCost")), 1),
                    u("span", ph, p(n(k.value.image_input_cost)), 1)
                  ])) : I("", !0),
                  k.value && k.value.output_cost > 0 ? (v(), S("div", mh, [
                    u("span", bh, p(_(r)("admin.usage.outputCost")), 1),
                    u("span", _h, p(n(k.value.output_cost)), 1)
                  ])) : I("", !0),
                  k.value && _(ml)(k.value) ? (v(), S("div", xh, [
                    u("span", yh, p(_(r)("usage.imageOutputCost")), 1),
                    u("span", kh, p(n(k.value.image_output_cost)), 1)
                  ])) : I("", !0),
                  k.value && !_(nn)(k.value) && (!k.value.billing_mode || k.value.billing_mode === _(Pn) || k.value.billing_mode === _(Ln)) ? (v(), S(it, { key: 4 }, [
                    k.value && _(_s)(k.value) > 0 ? (v(), S("div", vh, [
                      u("span", wh, p(_(r)("usage.inputTokenPrice")), 1),
                      u("span", Sh, p(_(ms)(k.value.input_cost, _(_s)(k.value))) + " " + p(_(r)("usage.perMillionTokens")), 1)
                    ])) : I("", !0),
                    k.value && _(We)(k.value) ? (v(), S("div", Mh, [
                      u("span", Ch, p(_(r)("usage.imageInputTokenPrice")), 1),
                      u("span", Th, p(_(ms)(k.value.image_input_cost ?? 0, k.value.image_input_tokens)) + " " + p(_(r)("usage.perMillionTokens")), 1)
                    ])) : I("", !0),
                    k.value && k.value.output_cost > 0 && _(bs)(k.value) > 0 ? (v(), S("div", Dh, [
                      u("span", Oh, p(_(r)("usage.outputTokenPrice")), 1),
                      u("span", $h, p(_(ms)(k.value.output_cost, _(bs)(k.value))) + " " + p(_(r)("usage.perMillionTokens")), 1)
                    ])) : I("", !0),
                    k.value && _(He)(k.value) ? (v(), S("div", zh, [
                      u("span", Ah, p(_(r)("usage.imageOutputTokenPrice")), 1),
                      u("span", Rh, p(_(ms)(k.value.image_output_cost ?? 0, k.value.image_output_tokens)) + " " + p(_(r)("usage.perMillionTokens")), 1)
                    ])) : I("", !0)
                  ], 64)) : k.value && _(nn)(k.value) ? (v(), S(it, { key: 5 }, [
                    u("div", Ph, [
                      u("span", Lh, p(_(r)("usage.imageCount")), 1),
                      u("span", Ih, p(k.value.image_count) + p(_(r)("usage.imageUnit")), 1)
                    ]),
                    u("div", Eh, [
                      u("span", Fh, p(_(r)("usage.imageBillingSize")), 1),
                      u("span", Bh, p(_(xi)(k.value, _(r))), 1)
                    ]),
                    u("div", jh, [
                      u("span", Hh, p(_(r)("usage.imageSizeSource")), 1),
                      u("span", Wh, p(_(vl)(k.value, _(r))), 1)
                    ]),
                    u("div", Nh, [
                      u("span", Vh, p(_(r)("usage.imageInputSize")), 1),
                      u("span", Kh, p(_(yl)(k.value, _(r))), 1)
                    ]),
                    u("div", Uh, [
                      u("span", Yh, p(_(r)("usage.imageOutputSize")), 1),
                      u("span", qh, p(_(kl)(k.value, _(r))), 1)
                    ]),
                    _(yi)(k.value) ? (v(), S("div", Xh, [
                      u("span", Gh, p(_(r)("usage.imageSizeBreakdown")), 1),
                      u("span", Jh, p(_(yi)(k.value)), 1)
                    ])) : I("", !0),
                    u("div", Zh, [
                      u("span", Qh, p(_(r)("usage.imageUnitPrice")), 1),
                      u("span", tf, p(n(_(pl)(k.value))), 1)
                    ]),
                    u("div", ef, [
                      u("span", sf, p(_(r)("usage.imageTotalPrice")), 1),
                      u("span", nf, p(n(k.value.total_cost)), 1)
                    ])
                  ], 64)) : (v(), S("div", of, [
                    u("span", af, p(_(r)("usage.unitPrice")), 1),
                    u("span", rf, p(n((Gt = k.value) == null ? void 0 : Gt.total_cost)), 1)
                  ])),
                  k.value && k.value.cache_creation_cost > 0 ? (v(), S("div", lf, [
                    u("span", cf, p(_(r)("admin.usage.cacheCreationCost")), 1),
                    u("span", df, p(n(k.value.cache_creation_cost)), 1)
                  ])) : I("", !0),
                  k.value && k.value.cache_read_cost > 0 ? (v(), S("div", uf, [
                    u("span", hf, p(_(r)("admin.usage.cacheReadCost")), 1),
                    u("span", ff, p(n(k.value.cache_read_cost)), 1)
                  ])) : I("", !0)
                ]),
                u("div", gf, [
                  u("span", pf, p(_(r)("usage.serviceTier")), 1),
                  u("span", mf, p(_(ol)((oe = k.value) == null ? void 0 : oe.service_tier, _(r))), 1)
                ]),
                u("div", bf, [
                  u("span", _f, p(_(r)("usage.userRateMultiplier")), 1),
                  u("span", xf, p(_(gi)(((xe = k.value) == null ? void 0 : xe.rate_multiplier) ?? 1)) + "x", 1)
                ]),
                u("div", yf, [
                  u("span", kf, p(_(r)("usage.original")), 1),
                  u("span", vf, p(n((Pe = k.value) == null ? void 0 : Pe.total_cost)), 1)
                ]),
                u("div", wf, [
                  u("span", Sf, p(_(r)("usage.userBilled")), 1),
                  u("span", Mf, p(n((Le = k.value) == null ? void 0 : Le.actual_cost)), 1)
                ]),
                d.value ? (v(), S(it, { key: 0 }, [
                  u("div", Cf, [
                    u("span", {
                      class: "text-gray-400",
                      title: _(r)("usage.accountMultiplierHint")
                    }, p(_(r)("usage.accountMultiplier")), 9, Tf),
                    u("span", Df, p(((ae = k.value) == null ? void 0 : ae.upstream_rate_multiplier) == null ? e(k.value) : `${_(gi)(k.value.upstream_rate_multiplier)}x`), 1)
                  ]),
                  u("div", Of, [
                    u("span", $f, p(_(r)("usage.accountBilled")), 1),
                    u("span", zf, p(i(k.value ?? {})), 1)
                  ])
                ], 64)) : I("", !0),
                u("div", Af, [
                  u("span", Rf, p(_(r)("usage.providerAccount")), 1),
                  u("span", Pf, p(((Ee = (Ie = k.value) == null ? void 0 : Ie.account) == null ? void 0 : Ee.name) || "-") + " #" + p(((Fe = k.value) == null ? void 0 : Fe.account_id) ?? "-"), 1)
                ])
              ]),
              j[11] || (j[11] = u("div", { class: "absolute right-full top-1/2 h-0 w-0 -translate-y-1/2 border-b-[6px] border-r-[6px] border-t-[6px] border-b-transparent border-r-gray-900 border-t-transparent dark:border-r-gray-800" }, null, -1))
            ])
          ], 4)) : I("", !0)
        ]))
      ], 64);
    };
  }
}), Lf = ["aria-label"], If = { class: "sr-only" }, Ef = /* @__PURE__ */ Mt({
  __name: "LoadingSpinner",
  props: {
    size: { default: "md" },
    color: { default: "primary" }
  },
  setup(s) {
    const { t } = $t(), e = s, n = H(() => ({
      sm: "w-4 h-4 border-2",
      md: "w-8 h-8 border-2",
      lg: "w-12 h-12 border-[3px]",
      xl: "w-16 h-16 border-4"
    })[e.size]), i = H(() => ({
      primary: "text-primary-500",
      secondary: "text-gray-500 dark:text-dark-400",
      white: "text-white",
      gray: "text-gray-400 dark:text-dark-500"
    })[e.color]);
    return (o, a) => (v(), S("div", {
      class: V(["spinner", n.value, i.value]),
      role: "status",
      "aria-label": _(t)("common.loading")
    }, [
      u("span", If, p(_(t)("common.loading")), 1)
    ], 10, Lf));
  }
}), Oe = /* @__PURE__ */ zn(Ef, [["__scopeId", "data-v-ad54ea09"]]), Ff = {
  key: 0,
  class: "flex flex-shrink-0 items-center justify-end gap-2 border-b border-gray-200 px-4 py-2 dark:border-dark-700"
}, Bf = {
  key: 0,
  class: "text-xs text-gray-500 dark:text-gray-400"
}, jf = ["disabled"], Yx = /* @__PURE__ */ Mt({
  __name: "IpGeoBatchToolbar",
  props: {
    ips: {}
  },
  emits: ["failed"],
  setup(s, { emit: t }) {
    const e = s, n = t, { t: i } = $t(), o = H(
      () => Array.from(new Set(e.ips.filter((c) => !!c)))
    ), a = H(
      () => o.value.filter((c) => {
        const d = Bn(c).status;
        return d === "idle" || d === "error";
      }).length
    ), r = q(!1), l = async () => {
      r.value = !0;
      try {
        await ta(o.value) || n("failed");
      } finally {
        r.value = !1;
      }
    };
    return (c, d) => o.value.length > 0 ? (v(), S("div", Ff, [
      a.value > 0 ? (v(), S("span", Bf, p(_(i)("usage.ipGeo.pending", { count: a.value })), 1)) : I("", !0),
      u("button", {
        type: "button",
        class: "inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-50 dark:text-primary-400 dark:hover:bg-primary-900/30",
        disabled: r.value || a.value === 0,
        onClick: l
      }, p(r.value ? _(i)("usage.ipGeo.batchFetching") : _(i)("usage.ipGeo.batchFetch")), 9, jf)
    ])) : I("", !0);
  }
});
/*!
 * @kurkle/color v0.3.4
 * https://github.com/kurkle/color#readme
 * (c) 2024 Jukka Kurkela
 * Released under the MIT License
 */
function gs(s) {
  return s + 0.5 | 0;
}
const te = (s, t, e) => Math.max(Math.min(s, e), t);
function Xe(s) {
  return te(gs(s * 2.55), 0, 255);
}
function ne(s) {
  return te(gs(s * 255), 0, 255);
}
function Ut(s) {
  return te(gs(s / 2.55) / 100, 0, 1);
}
function Di(s) {
  return te(gs(s * 100), 0, 100);
}
const zt = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, A: 10, B: 11, C: 12, D: 13, E: 14, F: 15, a: 10, b: 11, c: 12, d: 13, e: 14, f: 15 }, _n = [..."0123456789ABCDEF"], Hf = (s) => _n[s & 15], Wf = (s) => _n[(s & 240) >> 4] + _n[s & 15], xs = (s) => (s & 240) >> 4 === (s & 15), Nf = (s) => xs(s.r) && xs(s.g) && xs(s.b) && xs(s.a);
function Vf(s) {
  var t = s.length, e;
  return s[0] === "#" && (t === 4 || t === 5 ? e = {
    r: 255 & zt[s[1]] * 17,
    g: 255 & zt[s[2]] * 17,
    b: 255 & zt[s[3]] * 17,
    a: t === 5 ? zt[s[4]] * 17 : 255
  } : (t === 7 || t === 9) && (e = {
    r: zt[s[1]] << 4 | zt[s[2]],
    g: zt[s[3]] << 4 | zt[s[4]],
    b: zt[s[5]] << 4 | zt[s[6]],
    a: t === 9 ? zt[s[7]] << 4 | zt[s[8]] : 255
  })), e;
}
const Kf = (s, t) => s < 255 ? t(s) : "";
function Uf(s) {
  var t = Nf(s) ? Hf : Wf;
  return s ? "#" + t(s.r) + t(s.g) + t(s.b) + Kf(s.a, t) : void 0;
}
const Yf = /^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;
function ea(s, t, e) {
  const n = t * Math.min(e, 1 - e), i = (o, a = (o + s / 30) % 12) => e - n * Math.max(Math.min(a - 3, 9 - a, 1), -1);
  return [i(0), i(8), i(4)];
}
function qf(s, t, e) {
  const n = (i, o = (i + s / 60) % 6) => e - e * t * Math.max(Math.min(o, 4 - o, 1), 0);
  return [n(5), n(3), n(1)];
}
function Xf(s, t, e) {
  const n = ea(s, 1, 0.5);
  let i;
  for (t + e > 1 && (i = 1 / (t + e), t *= i, e *= i), i = 0; i < 3; i++)
    n[i] *= 1 - t - e, n[i] += t;
  return n;
}
function Gf(s, t, e, n, i) {
  return s === i ? (t - e) / n + (t < e ? 6 : 0) : t === i ? (e - s) / n + 2 : (s - t) / n + 4;
}
function jn(s) {
  const e = s.r / 255, n = s.g / 255, i = s.b / 255, o = Math.max(e, n, i), a = Math.min(e, n, i), r = (o + a) / 2;
  let l, c, d;
  return o !== a && (d = o - a, c = r > 0.5 ? d / (2 - o - a) : d / (o + a), l = Gf(e, n, i, d, o), l = l * 60 + 0.5), [l | 0, c || 0, r];
}
function Hn(s, t, e, n) {
  return (Array.isArray(t) ? s(t[0], t[1], t[2]) : s(t, e, n)).map(ne);
}
function Wn(s, t, e) {
  return Hn(ea, s, t, e);
}
function Jf(s, t, e) {
  return Hn(Xf, s, t, e);
}
function Zf(s, t, e) {
  return Hn(qf, s, t, e);
}
function sa(s) {
  return (s % 360 + 360) % 360;
}
function Qf(s) {
  const t = Yf.exec(s);
  let e = 255, n;
  if (!t)
    return;
  t[5] !== n && (e = t[6] ? Xe(+t[5]) : ne(+t[5]));
  const i = sa(+t[2]), o = +t[3] / 100, a = +t[4] / 100;
  return t[1] === "hwb" ? n = Jf(i, o, a) : t[1] === "hsv" ? n = Zf(i, o, a) : n = Wn(i, o, a), {
    r: n[0],
    g: n[1],
    b: n[2],
    a: e
  };
}
function tg(s, t) {
  var e = jn(s);
  e[0] = sa(e[0] + t), e = Wn(e), s.r = e[0], s.g = e[1], s.b = e[2];
}
function eg(s) {
  if (!s)
    return;
  const t = jn(s), e = t[0], n = Di(t[1]), i = Di(t[2]);
  return s.a < 255 ? `hsla(${e}, ${n}%, ${i}%, ${Ut(s.a)})` : `hsl(${e}, ${n}%, ${i}%)`;
}
const Oi = {
  x: "dark",
  Z: "light",
  Y: "re",
  X: "blu",
  W: "gr",
  V: "medium",
  U: "slate",
  A: "ee",
  T: "ol",
  S: "or",
  B: "ra",
  C: "lateg",
  D: "ights",
  R: "in",
  Q: "turquois",
  E: "hi",
  P: "ro",
  O: "al",
  N: "le",
  M: "de",
  L: "yello",
  F: "en",
  K: "ch",
  G: "arks",
  H: "ea",
  I: "ightg",
  J: "wh"
}, $i = {
  OiceXe: "f0f8ff",
  antiquewEte: "faebd7",
  aqua: "ffff",
  aquamarRe: "7fffd4",
  azuY: "f0ffff",
  beige: "f5f5dc",
  bisque: "ffe4c4",
  black: "0",
  blanKedOmond: "ffebcd",
  Xe: "ff",
  XeviTet: "8a2be2",
  bPwn: "a52a2a",
  burlywood: "deb887",
  caMtXe: "5f9ea0",
  KartYuse: "7fff00",
  KocTate: "d2691e",
  cSO: "ff7f50",
  cSnflowerXe: "6495ed",
  cSnsilk: "fff8dc",
  crimson: "dc143c",
  cyan: "ffff",
  xXe: "8b",
  xcyan: "8b8b",
  xgTMnPd: "b8860b",
  xWay: "a9a9a9",
  xgYF: "6400",
  xgYy: "a9a9a9",
  xkhaki: "bdb76b",
  xmagFta: "8b008b",
  xTivegYF: "556b2f",
  xSange: "ff8c00",
  xScEd: "9932cc",
  xYd: "8b0000",
  xsOmon: "e9967a",
  xsHgYF: "8fbc8f",
  xUXe: "483d8b",
  xUWay: "2f4f4f",
  xUgYy: "2f4f4f",
  xQe: "ced1",
  xviTet: "9400d3",
  dAppRk: "ff1493",
  dApskyXe: "bfff",
  dimWay: "696969",
  dimgYy: "696969",
  dodgerXe: "1e90ff",
  fiYbrick: "b22222",
  flSOwEte: "fffaf0",
  foYstWAn: "228b22",
  fuKsia: "ff00ff",
  gaRsbSo: "dcdcdc",
  ghostwEte: "f8f8ff",
  gTd: "ffd700",
  gTMnPd: "daa520",
  Way: "808080",
  gYF: "8000",
  gYFLw: "adff2f",
  gYy: "808080",
  honeyMw: "f0fff0",
  hotpRk: "ff69b4",
  RdianYd: "cd5c5c",
  Rdigo: "4b0082",
  ivSy: "fffff0",
  khaki: "f0e68c",
  lavFMr: "e6e6fa",
  lavFMrXsh: "fff0f5",
  lawngYF: "7cfc00",
  NmoncEffon: "fffacd",
  ZXe: "add8e6",
  ZcSO: "f08080",
  Zcyan: "e0ffff",
  ZgTMnPdLw: "fafad2",
  ZWay: "d3d3d3",
  ZgYF: "90ee90",
  ZgYy: "d3d3d3",
  ZpRk: "ffb6c1",
  ZsOmon: "ffa07a",
  ZsHgYF: "20b2aa",
  ZskyXe: "87cefa",
  ZUWay: "778899",
  ZUgYy: "778899",
  ZstAlXe: "b0c4de",
  ZLw: "ffffe0",
  lime: "ff00",
  limegYF: "32cd32",
  lRF: "faf0e6",
  magFta: "ff00ff",
  maPon: "800000",
  VaquamarRe: "66cdaa",
  VXe: "cd",
  VScEd: "ba55d3",
  VpurpN: "9370db",
  VsHgYF: "3cb371",
  VUXe: "7b68ee",
  VsprRggYF: "fa9a",
  VQe: "48d1cc",
  VviTetYd: "c71585",
  midnightXe: "191970",
  mRtcYam: "f5fffa",
  mistyPse: "ffe4e1",
  moccasR: "ffe4b5",
  navajowEte: "ffdead",
  navy: "80",
  Tdlace: "fdf5e6",
  Tive: "808000",
  TivedBb: "6b8e23",
  Sange: "ffa500",
  SangeYd: "ff4500",
  ScEd: "da70d6",
  pOegTMnPd: "eee8aa",
  pOegYF: "98fb98",
  pOeQe: "afeeee",
  pOeviTetYd: "db7093",
  papayawEp: "ffefd5",
  pHKpuff: "ffdab9",
  peru: "cd853f",
  pRk: "ffc0cb",
  plum: "dda0dd",
  powMrXe: "b0e0e6",
  purpN: "800080",
  YbeccapurpN: "663399",
  Yd: "ff0000",
  Psybrown: "bc8f8f",
  PyOXe: "4169e1",
  saddNbPwn: "8b4513",
  sOmon: "fa8072",
  sandybPwn: "f4a460",
  sHgYF: "2e8b57",
  sHshell: "fff5ee",
  siFna: "a0522d",
  silver: "c0c0c0",
  skyXe: "87ceeb",
  UXe: "6a5acd",
  UWay: "708090",
  UgYy: "708090",
  snow: "fffafa",
  sprRggYF: "ff7f",
  stAlXe: "4682b4",
  tan: "d2b48c",
  teO: "8080",
  tEstN: "d8bfd8",
  tomato: "ff6347",
  Qe: "40e0d0",
  viTet: "ee82ee",
  JHt: "f5deb3",
  wEte: "ffffff",
  wEtesmoke: "f5f5f5",
  Lw: "ffff00",
  LwgYF: "9acd32"
};
function sg() {
  const s = {}, t = Object.keys($i), e = Object.keys(Oi);
  let n, i, o, a, r;
  for (n = 0; n < t.length; n++) {
    for (a = r = t[n], i = 0; i < e.length; i++)
      o = e[i], r = r.replace(o, Oi[o]);
    o = parseInt($i[a], 16), s[r] = [o >> 16 & 255, o >> 8 & 255, o & 255];
  }
  return s;
}
let ys;
function ng(s) {
  ys || (ys = sg(), ys.transparent = [0, 0, 0, 0]);
  const t = ys[s.toLowerCase()];
  return t && {
    r: t[0],
    g: t[1],
    b: t[2],
    a: t.length === 4 ? t[3] : 255
  };
}
const ig = /^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;
function og(s) {
  const t = ig.exec(s);
  let e = 255, n, i, o;
  if (t) {
    if (t[7] !== n) {
      const a = +t[7];
      e = t[8] ? Xe(a) : te(a * 255, 0, 255);
    }
    return n = +t[1], i = +t[3], o = +t[5], n = 255 & (t[2] ? Xe(n) : te(n, 0, 255)), i = 255 & (t[4] ? Xe(i) : te(i, 0, 255)), o = 255 & (t[6] ? Xe(o) : te(o, 0, 255)), {
      r: n,
      g: i,
      b: o,
      a: e
    };
  }
}
function ag(s) {
  return s && (s.a < 255 ? `rgba(${s.r}, ${s.g}, ${s.b}, ${Ut(s.a)})` : `rgb(${s.r}, ${s.g}, ${s.b})`);
}
const on = (s) => s <= 31308e-7 ? s * 12.92 : Math.pow(s, 1 / 2.4) * 1.055 - 0.055, ve = (s) => s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
function rg(s, t, e) {
  const n = ve(Ut(s.r)), i = ve(Ut(s.g)), o = ve(Ut(s.b));
  return {
    r: ne(on(n + e * (ve(Ut(t.r)) - n))),
    g: ne(on(i + e * (ve(Ut(t.g)) - i))),
    b: ne(on(o + e * (ve(Ut(t.b)) - o))),
    a: s.a + e * (t.a - s.a)
  };
}
function ks(s, t, e) {
  if (s) {
    let n = jn(s);
    n[t] = Math.max(0, Math.min(n[t] + n[t] * e, t === 0 ? 360 : 1)), n = Wn(n), s.r = n[0], s.g = n[1], s.b = n[2];
  }
}
function na(s, t) {
  return s && Object.assign(t || {}, s);
}
function zi(s) {
  var t = { r: 0, g: 0, b: 0, a: 255 };
  return Array.isArray(s) ? s.length >= 3 && (t = { r: s[0], g: s[1], b: s[2], a: 255 }, s.length > 3 && (t.a = ne(s[3]))) : (t = na(s, { r: 0, g: 0, b: 0, a: 1 }), t.a = ne(t.a)), t;
}
function lg(s) {
  return s.charAt(0) === "r" ? og(s) : Qf(s);
}
class as {
  constructor(t) {
    if (t instanceof as)
      return t;
    const e = typeof t;
    let n;
    e === "object" ? n = zi(t) : e === "string" && (n = Vf(t) || ng(t) || lg(t)), this._rgb = n, this._valid = !!n;
  }
  get valid() {
    return this._valid;
  }
  get rgb() {
    var t = na(this._rgb);
    return t && (t.a = Ut(t.a)), t;
  }
  set rgb(t) {
    this._rgb = zi(t);
  }
  rgbString() {
    return this._valid ? ag(this._rgb) : void 0;
  }
  hexString() {
    return this._valid ? Uf(this._rgb) : void 0;
  }
  hslString() {
    return this._valid ? eg(this._rgb) : void 0;
  }
  mix(t, e) {
    if (t) {
      const n = this.rgb, i = t.rgb;
      let o;
      const a = e === o ? 0.5 : e, r = 2 * a - 1, l = n.a - i.a, c = ((r * l === -1 ? r : (r + l) / (1 + r * l)) + 1) / 2;
      o = 1 - c, n.r = 255 & c * n.r + o * i.r + 0.5, n.g = 255 & c * n.g + o * i.g + 0.5, n.b = 255 & c * n.b + o * i.b + 0.5, n.a = a * n.a + (1 - a) * i.a, this.rgb = n;
    }
    return this;
  }
  interpolate(t, e) {
    return t && (this._rgb = rg(this._rgb, t._rgb, e)), this;
  }
  clone() {
    return new as(this.rgb);
  }
  alpha(t) {
    return this._rgb.a = ne(t), this;
  }
  clearer(t) {
    const e = this._rgb;
    return e.a *= 1 - t, this;
  }
  greyscale() {
    const t = this._rgb, e = gs(t.r * 0.3 + t.g * 0.59 + t.b * 0.11);
    return t.r = t.g = t.b = e, this;
  }
  opaquer(t) {
    const e = this._rgb;
    return e.a *= 1 + t, this;
  }
  negate() {
    const t = this._rgb;
    return t.r = 255 - t.r, t.g = 255 - t.g, t.b = 255 - t.b, this;
  }
  lighten(t) {
    return ks(this._rgb, 2, t), this;
  }
  darken(t) {
    return ks(this._rgb, 2, -t), this;
  }
  saturate(t) {
    return ks(this._rgb, 1, t), this;
  }
  desaturate(t) {
    return ks(this._rgb, 1, -t), this;
  }
  rotate(t) {
    return tg(this._rgb, t), this;
  }
}
/*!
 * Chart.js v4.5.1
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */
function Nt() {
}
const cg = /* @__PURE__ */ (() => {
  let s = 0;
  return () => s++;
})();
function ot(s) {
  return s == null;
}
function gt(s) {
  if (Array.isArray && Array.isArray(s))
    return !0;
  const t = Object.prototype.toString.call(s);
  return t.slice(0, 7) === "[object" && t.slice(-6) === "Array]";
}
function X(s) {
  return s !== null && Object.prototype.toString.call(s) === "[object Object]";
}
function yt(s) {
  return (typeof s == "number" || s instanceof Number) && isFinite(+s);
}
function Ft(s, t) {
  return yt(s) ? s : t;
}
function Y(s, t) {
  return typeof s > "u" ? t : s;
}
const dg = (s, t) => typeof s == "string" && s.endsWith("%") ? parseFloat(s) / 100 : +s / t, ia = (s, t) => typeof s == "string" && s.endsWith("%") ? parseFloat(s) / 100 * t : +s;
function at(s, t, e) {
  if (s && typeof s.call == "function")
    return s.apply(e, t);
}
function et(s, t, e, n) {
  let i, o, a;
  if (gt(s))
    for (o = s.length, i = 0; i < o; i++)
      t.call(e, s[i], i);
  else if (X(s))
    for (a = Object.keys(s), o = a.length, i = 0; i < o; i++)
      t.call(e, s[a[i]], a[i]);
}
function Es(s, t) {
  let e, n, i, o;
  if (!s || !t || s.length !== t.length)
    return !1;
  for (e = 0, n = s.length; e < n; ++e)
    if (i = s[e], o = t[e], i.datasetIndex !== o.datasetIndex || i.index !== o.index)
      return !1;
  return !0;
}
function Fs(s) {
  if (gt(s))
    return s.map(Fs);
  if (X(s)) {
    const t = /* @__PURE__ */ Object.create(null), e = Object.keys(s), n = e.length;
    let i = 0;
    for (; i < n; ++i)
      t[e[i]] = Fs(s[e[i]]);
    return t;
  }
  return s;
}
function oa(s) {
  return [
    "__proto__",
    "prototype",
    "constructor"
  ].indexOf(s) === -1;
}
function ug(s, t, e, n) {
  if (!oa(s))
    return;
  const i = t[s], o = e[s];
  X(i) && X(o) ? rs(i, o, n) : t[s] = Fs(o);
}
function rs(s, t, e) {
  const n = gt(t) ? t : [
    t
  ], i = n.length;
  if (!X(s))
    return s;
  e = e || {};
  const o = e.merger || ug;
  let a;
  for (let r = 0; r < i; ++r) {
    if (a = n[r], !X(a))
      continue;
    const l = Object.keys(a);
    for (let c = 0, d = l.length; c < d; ++c)
      o(l[c], s, a, e);
  }
  return s;
}
function ts(s, t) {
  return rs(s, t, {
    merger: hg
  });
}
function hg(s, t, e) {
  if (!oa(s))
    return;
  const n = t[s], i = e[s];
  X(n) && X(i) ? ts(n, i) : Object.prototype.hasOwnProperty.call(t, s) || (t[s] = Fs(i));
}
const Ai = {
  // Chart.helpers.core resolveObjectKey should resolve empty key to root object
  "": (s) => s,
  // default resolvers
  x: (s) => s.x,
  y: (s) => s.y
};
function fg(s) {
  const t = s.split("."), e = [];
  let n = "";
  for (const i of t)
    n += i, n.endsWith("\\") ? n = n.slice(0, -1) + "." : (e.push(n), n = "");
  return e;
}
function gg(s) {
  const t = fg(s);
  return (e) => {
    for (const n of t) {
      if (n === "")
        break;
      e = e && e[n];
    }
    return e;
  };
}
function ls(s, t) {
  return (Ai[t] || (Ai[t] = gg(t)))(s);
}
function Nn(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
const Bs = (s) => typeof s < "u", ie = (s) => typeof s == "function", Ri = (s, t) => {
  if (s.size !== t.size)
    return !1;
  for (const e of s)
    if (!t.has(e))
      return !1;
  return !0;
};
function pg(s) {
  return s.type === "mouseup" || s.type === "click" || s.type === "contextmenu";
}
const st = Math.PI, lt = 2 * st, mg = lt + st, js = Number.POSITIVE_INFINITY, bg = st / 180, pt = st / 2, re = st / 4, Pi = st * 2 / 3, aa = Math.log10, $e = Math.sign;
function es(s, t, e) {
  return Math.abs(s - t) < e;
}
function Li(s) {
  const t = Math.round(s);
  s = es(s, t, s / 1e3) ? t : s;
  const e = Math.pow(10, Math.floor(aa(s))), n = s / e;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * e;
}
function _g(s) {
  const t = [], e = Math.sqrt(s);
  let n;
  for (n = 1; n < e; n++)
    s % n === 0 && (t.push(n), t.push(s / n));
  return e === (e | 0) && t.push(e), t.sort((i, o) => i - o).pop(), t;
}
function xg(s) {
  return typeof s == "symbol" || typeof s == "object" && s !== null && !(Symbol.toPrimitive in s || "toString" in s || "valueOf" in s);
}
function cs(s) {
  return !xg(s) && !isNaN(parseFloat(s)) && isFinite(s);
}
function yg(s, t) {
  const e = Math.round(s);
  return e - t <= s && e + t >= s;
}
function kg(s, t, e) {
  let n, i, o;
  for (n = 0, i = s.length; n < i; n++)
    o = s[n][e], isNaN(o) || (t.min = Math.min(t.min, o), t.max = Math.max(t.max, o));
}
function Yt(s) {
  return s * (st / 180);
}
function vg(s) {
  return s * (180 / st);
}
function Ii(s) {
  if (!yt(s))
    return;
  let t = 1, e = 0;
  for (; Math.round(s * t) / t !== s; )
    t *= 10, e++;
  return e;
}
function ra(s, t) {
  const e = t.x - s.x, n = t.y - s.y, i = Math.sqrt(e * e + n * n);
  let o = Math.atan2(n, e);
  return o < -0.5 * st && (o += lt), {
    angle: o,
    distance: i
  };
}
function xn(s, t) {
  return Math.sqrt(Math.pow(t.x - s.x, 2) + Math.pow(t.y - s.y, 2));
}
function wg(s, t) {
  return (s - t + mg) % lt - st;
}
function Ot(s) {
  return (s % lt + lt) % lt;
}
function ds(s, t, e, n) {
  const i = Ot(s), o = Ot(t), a = Ot(e), r = Ot(o - i), l = Ot(a - i), c = Ot(i - o), d = Ot(i - a);
  return i === o || i === a || n && o === a || r > l && c < d;
}
function St(s, t, e) {
  return Math.max(t, Math.min(e, s));
}
function Sg(s) {
  return St(s, -32768, 32767);
}
function he(s, t, e, n = 1e-6) {
  return s >= Math.min(t, e) - n && s <= Math.max(t, e) + n;
}
function Vn(s, t, e) {
  e = e || ((a) => s[a] < t);
  let n = s.length - 1, i = 0, o;
  for (; n - i > 1; )
    o = i + n >> 1, e(o) ? i = o : n = o;
  return {
    lo: i,
    hi: n
  };
}
const fe = (s, t, e, n) => Vn(s, e, n ? (i) => {
  const o = s[i][t];
  return o < e || o === e && s[i + 1][t] === e;
} : (i) => s[i][t] < e), Mg = (s, t, e) => Vn(s, e, (n) => s[n][t] >= e);
function Cg(s, t, e) {
  let n = 0, i = s.length;
  for (; n < i && s[n] < t; )
    n++;
  for (; i > n && s[i - 1] > e; )
    i--;
  return n > 0 || i < s.length ? s.slice(n, i) : s;
}
const la = [
  "push",
  "pop",
  "shift",
  "splice",
  "unshift"
];
function Tg(s, t) {
  if (s._chartjs) {
    s._chartjs.listeners.push(t);
    return;
  }
  Object.defineProperty(s, "_chartjs", {
    configurable: !0,
    enumerable: !1,
    value: {
      listeners: [
        t
      ]
    }
  }), la.forEach((e) => {
    const n = "_onData" + Nn(e), i = s[e];
    Object.defineProperty(s, e, {
      configurable: !0,
      enumerable: !1,
      value(...o) {
        const a = i.apply(this, o);
        return s._chartjs.listeners.forEach((r) => {
          typeof r[n] == "function" && r[n](...o);
        }), a;
      }
    });
  });
}
function Ei(s, t) {
  const e = s._chartjs;
  if (!e)
    return;
  const n = e.listeners, i = n.indexOf(t);
  i !== -1 && n.splice(i, 1), !(n.length > 0) && (la.forEach((o) => {
    delete s[o];
  }), delete s._chartjs);
}
function Dg(s) {
  const t = new Set(s);
  return t.size === s.length ? s : Array.from(t);
}
const ca = (function() {
  return typeof window > "u" ? function(s) {
    return s();
  } : window.requestAnimationFrame;
})();
function da(s, t) {
  let e = [], n = !1;
  return function(...i) {
    e = i, n || (n = !0, ca.call(window, () => {
      n = !1, s.apply(t, e);
    }));
  };
}
function Og(s, t) {
  let e;
  return function(...n) {
    return t ? (clearTimeout(e), e = setTimeout(s, t, n)) : s.apply(this, n), t;
  };
}
const Kn = (s) => s === "start" ? "left" : s === "end" ? "right" : "center", bt = (s, t, e) => s === "start" ? t : s === "end" ? e : (t + e) / 2, $g = (s, t, e, n) => s === (n ? "left" : "right") ? e : s === "center" ? (t + e) / 2 : t;
function zg(s, t, e) {
  const n = t.length;
  let i = 0, o = n;
  if (s._sorted) {
    const { iScale: a, vScale: r, _parsed: l } = s, c = s.dataset && s.dataset.options ? s.dataset.options.spanGaps : null, d = a.axis, { min: h, max: f, minDefined: g, maxDefined: x } = a.getUserBounds();
    if (g) {
      if (i = Math.min(
        // @ts-expect-error Need to type _parsed
        fe(l, d, h).lo,
        // @ts-expect-error Need to fix types on _lookupByKey
        e ? n : fe(t, d, a.getPixelForValue(h)).lo
      ), c) {
        const m = l.slice(0, i + 1).reverse().findIndex((b) => !ot(b[r.axis]));
        i -= Math.max(0, m);
      }
      i = St(i, 0, n - 1);
    }
    if (x) {
      let m = Math.max(
        // @ts-expect-error Need to type _parsed
        fe(l, a.axis, f, !0).hi + 1,
        // @ts-expect-error Need to fix types on _lookupByKey
        e ? 0 : fe(t, d, a.getPixelForValue(f), !0).hi + 1
      );
      if (c) {
        const b = l.slice(m - 1).findIndex((y) => !ot(y[r.axis]));
        m += Math.max(0, b);
      }
      o = St(m, i, n) - i;
    } else
      o = n - i;
  }
  return {
    start: i,
    count: o
  };
}
function Ag(s) {
  const { xScale: t, yScale: e, _scaleRanges: n } = s, i = {
    xmin: t.min,
    xmax: t.max,
    ymin: e.min,
    ymax: e.max
  };
  if (!n)
    return s._scaleRanges = i, !0;
  const o = n.xmin !== t.min || n.xmax !== t.max || n.ymin !== e.min || n.ymax !== e.max;
  return Object.assign(n, i), o;
}
const vs = (s) => s === 0 || s === 1, Fi = (s, t, e) => -(Math.pow(2, 10 * (s -= 1)) * Math.sin((s - t) * lt / e)), Bi = (s, t, e) => Math.pow(2, -10 * s) * Math.sin((s - t) * lt / e) + 1, ss = {
  linear: (s) => s,
  easeInQuad: (s) => s * s,
  easeOutQuad: (s) => -s * (s - 2),
  easeInOutQuad: (s) => (s /= 0.5) < 1 ? 0.5 * s * s : -0.5 * (--s * (s - 2) - 1),
  easeInCubic: (s) => s * s * s,
  easeOutCubic: (s) => (s -= 1) * s * s + 1,
  easeInOutCubic: (s) => (s /= 0.5) < 1 ? 0.5 * s * s * s : 0.5 * ((s -= 2) * s * s + 2),
  easeInQuart: (s) => s * s * s * s,
  easeOutQuart: (s) => -((s -= 1) * s * s * s - 1),
  easeInOutQuart: (s) => (s /= 0.5) < 1 ? 0.5 * s * s * s * s : -0.5 * ((s -= 2) * s * s * s - 2),
  easeInQuint: (s) => s * s * s * s * s,
  easeOutQuint: (s) => (s -= 1) * s * s * s * s + 1,
  easeInOutQuint: (s) => (s /= 0.5) < 1 ? 0.5 * s * s * s * s * s : 0.5 * ((s -= 2) * s * s * s * s + 2),
  easeInSine: (s) => -Math.cos(s * pt) + 1,
  easeOutSine: (s) => Math.sin(s * pt),
  easeInOutSine: (s) => -0.5 * (Math.cos(st * s) - 1),
  easeInExpo: (s) => s === 0 ? 0 : Math.pow(2, 10 * (s - 1)),
  easeOutExpo: (s) => s === 1 ? 1 : -Math.pow(2, -10 * s) + 1,
  easeInOutExpo: (s) => vs(s) ? s : s < 0.5 ? 0.5 * Math.pow(2, 10 * (s * 2 - 1)) : 0.5 * (-Math.pow(2, -10 * (s * 2 - 1)) + 2),
  easeInCirc: (s) => s >= 1 ? s : -(Math.sqrt(1 - s * s) - 1),
  easeOutCirc: (s) => Math.sqrt(1 - (s -= 1) * s),
  easeInOutCirc: (s) => (s /= 0.5) < 1 ? -0.5 * (Math.sqrt(1 - s * s) - 1) : 0.5 * (Math.sqrt(1 - (s -= 2) * s) + 1),
  easeInElastic: (s) => vs(s) ? s : Fi(s, 0.075, 0.3),
  easeOutElastic: (s) => vs(s) ? s : Bi(s, 0.075, 0.3),
  easeInOutElastic(s) {
    return vs(s) ? s : s < 0.5 ? 0.5 * Fi(s * 2, 0.1125, 0.45) : 0.5 + 0.5 * Bi(s * 2 - 1, 0.1125, 0.45);
  },
  easeInBack(s) {
    return s * s * ((1.70158 + 1) * s - 1.70158);
  },
  easeOutBack(s) {
    return (s -= 1) * s * ((1.70158 + 1) * s + 1.70158) + 1;
  },
  easeInOutBack(s) {
    let t = 1.70158;
    return (s /= 0.5) < 1 ? 0.5 * (s * s * (((t *= 1.525) + 1) * s - t)) : 0.5 * ((s -= 2) * s * (((t *= 1.525) + 1) * s + t) + 2);
  },
  easeInBounce: (s) => 1 - ss.easeOutBounce(1 - s),
  easeOutBounce(s) {
    return s < 1 / 2.75 ? 7.5625 * s * s : s < 2 / 2.75 ? 7.5625 * (s -= 1.5 / 2.75) * s + 0.75 : s < 2.5 / 2.75 ? 7.5625 * (s -= 2.25 / 2.75) * s + 0.9375 : 7.5625 * (s -= 2.625 / 2.75) * s + 0.984375;
  },
  easeInOutBounce: (s) => s < 0.5 ? ss.easeInBounce(s * 2) * 0.5 : ss.easeOutBounce(s * 2 - 1) * 0.5 + 0.5
};
function Un(s) {
  if (s && typeof s == "object") {
    const t = s.toString();
    return t === "[object CanvasPattern]" || t === "[object CanvasGradient]";
  }
  return !1;
}
function ji(s) {
  return Un(s) ? s : new as(s);
}
function an(s) {
  return Un(s) ? s : new as(s).saturate(0.5).darken(0.1).hexString();
}
const Rg = [
  "x",
  "y",
  "borderWidth",
  "radius",
  "tension"
], Pg = [
  "color",
  "borderColor",
  "backgroundColor"
];
function Lg(s) {
  s.set("animation", {
    delay: void 0,
    duration: 1e3,
    easing: "easeOutQuart",
    fn: void 0,
    from: void 0,
    loop: void 0,
    to: void 0,
    type: void 0
  }), s.describe("animation", {
    _fallback: !1,
    _indexable: !1,
    _scriptable: (t) => t !== "onProgress" && t !== "onComplete" && t !== "fn"
  }), s.set("animations", {
    colors: {
      type: "color",
      properties: Pg
    },
    numbers: {
      type: "number",
      properties: Rg
    }
  }), s.describe("animations", {
    _fallback: "animation"
  }), s.set("transitions", {
    active: {
      animation: {
        duration: 400
      }
    },
    resize: {
      animation: {
        duration: 0
      }
    },
    show: {
      animations: {
        colors: {
          from: "transparent"
        },
        visible: {
          type: "boolean",
          duration: 0
        }
      }
    },
    hide: {
      animations: {
        colors: {
          to: "transparent"
        },
        visible: {
          type: "boolean",
          easing: "linear",
          fn: (t) => t | 0
        }
      }
    }
  });
}
function Ig(s) {
  s.set("layout", {
    autoPadding: !0,
    padding: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  });
}
const Hi = /* @__PURE__ */ new Map();
function Eg(s, t) {
  t = t || {};
  const e = s + JSON.stringify(t);
  let n = Hi.get(e);
  return n || (n = new Intl.NumberFormat(s, t), Hi.set(e, n)), n;
}
function Yn(s, t, e) {
  return Eg(t, e).format(s);
}
const Fg = {
  values(s) {
    return gt(s) ? s : "" + s;
  },
  numeric(s, t, e) {
    if (s === 0)
      return "0";
    const n = this.chart.options.locale;
    let i, o = s;
    if (e.length > 1) {
      const c = Math.max(Math.abs(e[0].value), Math.abs(e[e.length - 1].value));
      (c < 1e-4 || c > 1e15) && (i = "scientific"), o = Bg(s, e);
    }
    const a = aa(Math.abs(o)), r = isNaN(a) ? 1 : Math.max(Math.min(-1 * Math.floor(a), 20), 0), l = {
      notation: i,
      minimumFractionDigits: r,
      maximumFractionDigits: r
    };
    return Object.assign(l, this.options.ticks.format), Yn(s, n, l);
  }
};
function Bg(s, t) {
  let e = t.length > 3 ? t[2].value - t[1].value : t[1].value - t[0].value;
  return Math.abs(e) >= 1 && s !== Math.floor(s) && (e = s - Math.floor(s)), e;
}
var ua = {
  formatters: Fg
};
function jg(s) {
  s.set("scale", {
    display: !0,
    offset: !1,
    reverse: !1,
    beginAtZero: !1,
    bounds: "ticks",
    clip: !0,
    grace: 0,
    grid: {
      display: !0,
      lineWidth: 1,
      drawOnChartArea: !0,
      drawTicks: !0,
      tickLength: 8,
      tickWidth: (t, e) => e.lineWidth,
      tickColor: (t, e) => e.color,
      offset: !1
    },
    border: {
      display: !0,
      dash: [],
      dashOffset: 0,
      width: 1
    },
    title: {
      display: !1,
      text: "",
      padding: {
        top: 4,
        bottom: 4
      }
    },
    ticks: {
      minRotation: 0,
      maxRotation: 50,
      mirror: !1,
      textStrokeWidth: 0,
      textStrokeColor: "",
      padding: 3,
      display: !0,
      autoSkip: !0,
      autoSkipPadding: 3,
      labelOffset: 0,
      callback: ua.formatters.values,
      minor: {},
      major: {},
      align: "center",
      crossAlign: "near",
      showLabelBackdrop: !1,
      backdropColor: "rgba(255, 255, 255, 0.75)",
      backdropPadding: 2
    }
  }), s.route("scale.ticks", "color", "", "color"), s.route("scale.grid", "color", "", "borderColor"), s.route("scale.border", "color", "", "borderColor"), s.route("scale.title", "color", "", "color"), s.describe("scale", {
    _fallback: !1,
    _scriptable: (t) => !t.startsWith("before") && !t.startsWith("after") && t !== "callback" && t !== "parser",
    _indexable: (t) => t !== "borderDash" && t !== "tickBorderDash" && t !== "dash"
  }), s.describe("scales", {
    _fallback: "scale"
  }), s.describe("scale.ticks", {
    _scriptable: (t) => t !== "backdropPadding" && t !== "callback",
    _indexable: (t) => t !== "backdropPadding"
  });
}
const me = /* @__PURE__ */ Object.create(null), yn = /* @__PURE__ */ Object.create(null);
function ns(s, t) {
  if (!t)
    return s;
  const e = t.split(".");
  for (let n = 0, i = e.length; n < i; ++n) {
    const o = e[n];
    s = s[o] || (s[o] = /* @__PURE__ */ Object.create(null));
  }
  return s;
}
function rn(s, t, e) {
  return typeof t == "string" ? rs(ns(s, t), e) : rs(ns(s, ""), t);
}
class Hg {
  constructor(t, e) {
    this.animation = void 0, this.backgroundColor = "rgba(0,0,0,0.1)", this.borderColor = "rgba(0,0,0,0.1)", this.color = "#666", this.datasets = {}, this.devicePixelRatio = (n) => n.chart.platform.getDevicePixelRatio(), this.elements = {}, this.events = [
      "mousemove",
      "mouseout",
      "click",
      "touchstart",
      "touchmove"
    ], this.font = {
      family: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
      size: 12,
      style: "normal",
      lineHeight: 1.2,
      weight: null
    }, this.hover = {}, this.hoverBackgroundColor = (n, i) => an(i.backgroundColor), this.hoverBorderColor = (n, i) => an(i.borderColor), this.hoverColor = (n, i) => an(i.color), this.indexAxis = "x", this.interaction = {
      mode: "nearest",
      intersect: !0,
      includeInvisible: !1
    }, this.maintainAspectRatio = !0, this.onHover = null, this.onClick = null, this.parsing = !0, this.plugins = {}, this.responsive = !0, this.scale = void 0, this.scales = {}, this.showLine = !0, this.drawActiveElementsOnTop = !0, this.describe(t), this.apply(e);
  }
  set(t, e) {
    return rn(this, t, e);
  }
  get(t) {
    return ns(this, t);
  }
  describe(t, e) {
    return rn(yn, t, e);
  }
  override(t, e) {
    return rn(me, t, e);
  }
  route(t, e, n, i) {
    const o = ns(this, t), a = ns(this, n), r = "_" + e;
    Object.defineProperties(o, {
      [r]: {
        value: o[e],
        writable: !0
      },
      [e]: {
        enumerable: !0,
        get() {
          const l = this[r], c = a[i];
          return X(l) ? Object.assign({}, c, l) : Y(l, c);
        },
        set(l) {
          this[r] = l;
        }
      }
    });
  }
  apply(t) {
    t.forEach((e) => e(this));
  }
}
var ht = /* @__PURE__ */ new Hg({
  _scriptable: (s) => !s.startsWith("on"),
  _indexable: (s) => s !== "events",
  hover: {
    _fallback: "interaction"
  },
  interaction: {
    _scriptable: !1,
    _indexable: !1
  }
}, [
  Lg,
  Ig,
  jg
]);
function Wg(s) {
  return !s || ot(s.size) || ot(s.family) ? null : (s.style ? s.style + " " : "") + (s.weight ? s.weight + " " : "") + s.size + "px " + s.family;
}
function Wi(s, t, e, n, i) {
  let o = t[i];
  return o || (o = t[i] = s.measureText(i).width, e.push(i)), o > n && (n = o), n;
}
function le(s, t, e) {
  const n = s.currentDevicePixelRatio, i = e !== 0 ? Math.max(e / 2, 0.5) : 0;
  return Math.round((t - i) * n) / n + i;
}
function Ni(s, t) {
  !t && !s || (t = t || s.getContext("2d"), t.save(), t.resetTransform(), t.clearRect(0, 0, s.width, s.height), t.restore());
}
function kn(s, t, e, n) {
  ha(s, t, e, n, null);
}
function ha(s, t, e, n, i) {
  let o, a, r, l, c, d, h, f;
  const g = t.pointStyle, x = t.rotation, m = t.radius;
  let b = (x || 0) * bg;
  if (g && typeof g == "object" && (o = g.toString(), o === "[object HTMLImageElement]" || o === "[object HTMLCanvasElement]")) {
    s.save(), s.translate(e, n), s.rotate(b), s.drawImage(g, -g.width / 2, -g.height / 2, g.width, g.height), s.restore();
    return;
  }
  if (!(isNaN(m) || m <= 0)) {
    switch (s.beginPath(), g) {
      // Default includes circle
      default:
        i ? s.ellipse(e, n, i / 2, m, 0, 0, lt) : s.arc(e, n, m, 0, lt), s.closePath();
        break;
      case "triangle":
        d = i ? i / 2 : m, s.moveTo(e + Math.sin(b) * d, n - Math.cos(b) * m), b += Pi, s.lineTo(e + Math.sin(b) * d, n - Math.cos(b) * m), b += Pi, s.lineTo(e + Math.sin(b) * d, n - Math.cos(b) * m), s.closePath();
        break;
      case "rectRounded":
        c = m * 0.516, l = m - c, a = Math.cos(b + re) * l, h = Math.cos(b + re) * (i ? i / 2 - c : l), r = Math.sin(b + re) * l, f = Math.sin(b + re) * (i ? i / 2 - c : l), s.arc(e - h, n - r, c, b - st, b - pt), s.arc(e + f, n - a, c, b - pt, b), s.arc(e + h, n + r, c, b, b + pt), s.arc(e - f, n + a, c, b + pt, b + st), s.closePath();
        break;
      case "rect":
        if (!x) {
          l = Math.SQRT1_2 * m, d = i ? i / 2 : l, s.rect(e - d, n - l, 2 * d, 2 * l);
          break;
        }
        b += re;
      /* falls through */
      case "rectRot":
        h = Math.cos(b) * (i ? i / 2 : m), a = Math.cos(b) * m, r = Math.sin(b) * m, f = Math.sin(b) * (i ? i / 2 : m), s.moveTo(e - h, n - r), s.lineTo(e + f, n - a), s.lineTo(e + h, n + r), s.lineTo(e - f, n + a), s.closePath();
        break;
      case "crossRot":
        b += re;
      /* falls through */
      case "cross":
        h = Math.cos(b) * (i ? i / 2 : m), a = Math.cos(b) * m, r = Math.sin(b) * m, f = Math.sin(b) * (i ? i / 2 : m), s.moveTo(e - h, n - r), s.lineTo(e + h, n + r), s.moveTo(e + f, n - a), s.lineTo(e - f, n + a);
        break;
      case "star":
        h = Math.cos(b) * (i ? i / 2 : m), a = Math.cos(b) * m, r = Math.sin(b) * m, f = Math.sin(b) * (i ? i / 2 : m), s.moveTo(e - h, n - r), s.lineTo(e + h, n + r), s.moveTo(e + f, n - a), s.lineTo(e - f, n + a), b += re, h = Math.cos(b) * (i ? i / 2 : m), a = Math.cos(b) * m, r = Math.sin(b) * m, f = Math.sin(b) * (i ? i / 2 : m), s.moveTo(e - h, n - r), s.lineTo(e + h, n + r), s.moveTo(e + f, n - a), s.lineTo(e - f, n + a);
        break;
      case "line":
        a = i ? i / 2 : Math.cos(b) * m, r = Math.sin(b) * m, s.moveTo(e - a, n - r), s.lineTo(e + a, n + r);
        break;
      case "dash":
        s.moveTo(e, n), s.lineTo(e + Math.cos(b) * (i ? i / 2 : m), n + Math.sin(b) * m);
        break;
      case !1:
        s.closePath();
        break;
    }
    s.fill(), t.borderWidth > 0 && s.stroke();
  }
}
function us(s, t, e) {
  return e = e || 0.5, !t || s && s.x > t.left - e && s.x < t.right + e && s.y > t.top - e && s.y < t.bottom + e;
}
function Ys(s, t) {
  s.save(), s.beginPath(), s.rect(t.left, t.top, t.right - t.left, t.bottom - t.top), s.clip();
}
function qs(s) {
  s.restore();
}
function Ng(s, t, e, n, i) {
  if (!t)
    return s.lineTo(e.x, e.y);
  if (i === "middle") {
    const o = (t.x + e.x) / 2;
    s.lineTo(o, t.y), s.lineTo(o, e.y);
  } else i === "after" != !!n ? s.lineTo(t.x, e.y) : s.lineTo(e.x, t.y);
  s.lineTo(e.x, e.y);
}
function Vg(s, t, e, n) {
  if (!t)
    return s.lineTo(e.x, e.y);
  s.bezierCurveTo(n ? t.cp1x : t.cp2x, n ? t.cp1y : t.cp2y, n ? e.cp2x : e.cp1x, n ? e.cp2y : e.cp1y, e.x, e.y);
}
function Kg(s, t) {
  t.translation && s.translate(t.translation[0], t.translation[1]), ot(t.rotation) || s.rotate(t.rotation), t.color && (s.fillStyle = t.color), t.textAlign && (s.textAlign = t.textAlign), t.textBaseline && (s.textBaseline = t.textBaseline);
}
function Ug(s, t, e, n, i) {
  if (i.strikethrough || i.underline) {
    const o = s.measureText(n), a = t - o.actualBoundingBoxLeft, r = t + o.actualBoundingBoxRight, l = e - o.actualBoundingBoxAscent, c = e + o.actualBoundingBoxDescent, d = i.strikethrough ? (l + c) / 2 : c;
    s.strokeStyle = s.fillStyle, s.beginPath(), s.lineWidth = i.decorationWidth || 2, s.moveTo(a, d), s.lineTo(r, d), s.stroke();
  }
}
function Yg(s, t) {
  const e = s.fillStyle;
  s.fillStyle = t.color, s.fillRect(t.left, t.top, t.width, t.height), s.fillStyle = e;
}
function hs(s, t, e, n, i, o = {}) {
  const a = gt(t) ? t : [
    t
  ], r = o.strokeWidth > 0 && o.strokeColor !== "";
  let l, c;
  for (s.save(), s.font = i.string, Kg(s, o), l = 0; l < a.length; ++l)
    c = a[l], o.backdrop && Yg(s, o.backdrop), r && (o.strokeColor && (s.strokeStyle = o.strokeColor), ot(o.strokeWidth) || (s.lineWidth = o.strokeWidth), s.strokeText(c, e, n, o.maxWidth)), s.fillText(c, e, n, o.maxWidth), Ug(s, e, n, c, o), n += Number(i.lineHeight);
  s.restore();
}
function vn(s, t) {
  const { x: e, y: n, w: i, h: o, radius: a } = t;
  s.arc(e + a.topLeft, n + a.topLeft, a.topLeft, 1.5 * st, st, !0), s.lineTo(e, n + o - a.bottomLeft), s.arc(e + a.bottomLeft, n + o - a.bottomLeft, a.bottomLeft, st, pt, !0), s.lineTo(e + i - a.bottomRight, n + o), s.arc(e + i - a.bottomRight, n + o - a.bottomRight, a.bottomRight, pt, 0, !0), s.lineTo(e + i, n + a.topRight), s.arc(e + i - a.topRight, n + a.topRight, a.topRight, 0, -pt, !0), s.lineTo(e + a.topLeft, n);
}
const qg = /^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/, Xg = /^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;
function Gg(s, t) {
  const e = ("" + s).match(qg);
  if (!e || e[1] === "normal")
    return t * 1.2;
  switch (s = +e[2], e[3]) {
    case "px":
      return s;
    case "%":
      s /= 100;
      break;
  }
  return t * s;
}
const Jg = (s) => +s || 0;
function qn(s, t) {
  const e = {}, n = X(t), i = n ? Object.keys(t) : t, o = X(s) ? n ? (a) => Y(s[a], s[t[a]]) : (a) => s[a] : () => s;
  for (const a of i)
    e[a] = Jg(o(a));
  return e;
}
function Zg(s) {
  return qn(s, {
    top: "y",
    right: "x",
    bottom: "y",
    left: "x"
  });
}
function is(s) {
  return qn(s, [
    "topLeft",
    "topRight",
    "bottomLeft",
    "bottomRight"
  ]);
}
function Pt(s) {
  const t = Zg(s);
  return t.width = t.left + t.right, t.height = t.top + t.bottom, t;
}
function xt(s, t) {
  s = s || {}, t = t || ht.font;
  let e = Y(s.size, t.size);
  typeof e == "string" && (e = parseInt(e, 10));
  let n = Y(s.style, t.style);
  n && !("" + n).match(Xg) && (console.warn('Invalid font style specified: "' + n + '"'), n = void 0);
  const i = {
    family: Y(s.family, t.family),
    lineHeight: Gg(Y(s.lineHeight, t.lineHeight), e),
    size: e,
    style: n,
    weight: Y(s.weight, t.weight),
    string: ""
  };
  return i.string = Wg(i), i;
}
function ws(s, t, e, n) {
  let i, o, a;
  for (i = 0, o = s.length; i < o; ++i)
    if (a = s[i], a !== void 0 && a !== void 0)
      return a;
}
function Qg(s, t, e) {
  const { min: n, max: i } = s, o = ia(t, (i - n) / 2), a = (r, l) => e && r === 0 ? 0 : r + l;
  return {
    min: a(n, -Math.abs(o)),
    max: a(i, o)
  };
}
function be(s, t) {
  return Object.assign(Object.create(s), t);
}
function Xn(s, t = [
  ""
], e, n, i = () => s[0]) {
  const o = e || s;
  typeof n > "u" && (n = ma("_fallback", s));
  const a = {
    [Symbol.toStringTag]: "Object",
    _cacheable: !0,
    _scopes: s,
    _rootScopes: o,
    _fallback: n,
    _getTarget: i,
    override: (r) => Xn([
      r,
      ...s
    ], t, o, n)
  };
  return new Proxy(a, {
    /**
    * A trap for the delete operator.
    */
    deleteProperty(r, l) {
      return delete r[l], delete r._keys, delete s[0][l], !0;
    },
    /**
    * A trap for getting property values.
    */
    get(r, l) {
      return ga(r, l, () => r0(l, t, s, r));
    },
    /**
    * A trap for Object.getOwnPropertyDescriptor.
    * Also used by Object.hasOwnProperty.
    */
    getOwnPropertyDescriptor(r, l) {
      return Reflect.getOwnPropertyDescriptor(r._scopes[0], l);
    },
    /**
    * A trap for Object.getPrototypeOf.
    */
    getPrototypeOf() {
      return Reflect.getPrototypeOf(s[0]);
    },
    /**
    * A trap for the in operator.
    */
    has(r, l) {
      return Ki(r).includes(l);
    },
    /**
    * A trap for Object.getOwnPropertyNames and Object.getOwnPropertySymbols.
    */
    ownKeys(r) {
      return Ki(r);
    },
    /**
    * A trap for setting property values.
    */
    set(r, l, c) {
      const d = r._storage || (r._storage = i());
      return r[l] = d[l] = c, delete r._keys, !0;
    }
  });
}
function ze(s, t, e, n) {
  const i = {
    _cacheable: !1,
    _proxy: s,
    _context: t,
    _subProxy: e,
    _stack: /* @__PURE__ */ new Set(),
    _descriptors: fa(s, n),
    setContext: (o) => ze(s, o, e, n),
    override: (o) => ze(s.override(o), t, e, n)
  };
  return new Proxy(i, {
    /**
    * A trap for the delete operator.
    */
    deleteProperty(o, a) {
      return delete o[a], delete s[a], !0;
    },
    /**
    * A trap for getting property values.
    */
    get(o, a, r) {
      return ga(o, a, () => e0(o, a, r));
    },
    /**
    * A trap for Object.getOwnPropertyDescriptor.
    * Also used by Object.hasOwnProperty.
    */
    getOwnPropertyDescriptor(o, a) {
      return o._descriptors.allKeys ? Reflect.has(s, a) ? {
        enumerable: !0,
        configurable: !0
      } : void 0 : Reflect.getOwnPropertyDescriptor(s, a);
    },
    /**
    * A trap for Object.getPrototypeOf.
    */
    getPrototypeOf() {
      return Reflect.getPrototypeOf(s);
    },
    /**
    * A trap for the in operator.
    */
    has(o, a) {
      return Reflect.has(s, a);
    },
    /**
    * A trap for Object.getOwnPropertyNames and Object.getOwnPropertySymbols.
    */
    ownKeys() {
      return Reflect.ownKeys(s);
    },
    /**
    * A trap for setting property values.
    */
    set(o, a, r) {
      return s[a] = r, delete o[a], !0;
    }
  });
}
function fa(s, t = {
  scriptable: !0,
  indexable: !0
}) {
  const { _scriptable: e = t.scriptable, _indexable: n = t.indexable, _allKeys: i = t.allKeys } = s;
  return {
    allKeys: i,
    scriptable: e,
    indexable: n,
    isScriptable: ie(e) ? e : () => e,
    isIndexable: ie(n) ? n : () => n
  };
}
const t0 = (s, t) => s ? s + Nn(t) : t, Gn = (s, t) => X(t) && s !== "adapters" && (Object.getPrototypeOf(t) === null || t.constructor === Object);
function ga(s, t, e) {
  if (Object.prototype.hasOwnProperty.call(s, t) || t === "constructor")
    return s[t];
  const n = e();
  return s[t] = n, n;
}
function e0(s, t, e) {
  const { _proxy: n, _context: i, _subProxy: o, _descriptors: a } = s;
  let r = n[t];
  return ie(r) && a.isScriptable(t) && (r = s0(t, r, s, e)), gt(r) && r.length && (r = n0(t, r, s, a.isIndexable)), Gn(t, r) && (r = ze(r, i, o && o[t], a)), r;
}
function s0(s, t, e, n) {
  const { _proxy: i, _context: o, _subProxy: a, _stack: r } = e;
  if (r.has(s))
    throw new Error("Recursion detected: " + Array.from(r).join("->") + "->" + s);
  r.add(s);
  let l = t(o, a || n);
  return r.delete(s), Gn(s, l) && (l = Jn(i._scopes, i, s, l)), l;
}
function n0(s, t, e, n) {
  const { _proxy: i, _context: o, _subProxy: a, _descriptors: r } = e;
  if (typeof o.index < "u" && n(s))
    return t[o.index % t.length];
  if (X(t[0])) {
    const l = t, c = i._scopes.filter((d) => d !== l);
    t = [];
    for (const d of l) {
      const h = Jn(c, i, s, d);
      t.push(ze(h, o, a && a[s], r));
    }
  }
  return t;
}
function pa(s, t, e) {
  return ie(s) ? s(t, e) : s;
}
const i0 = (s, t) => s === !0 ? t : typeof s == "string" ? ls(t, s) : void 0;
function o0(s, t, e, n, i) {
  for (const o of t) {
    const a = i0(e, o);
    if (a) {
      s.add(a);
      const r = pa(a._fallback, e, i);
      if (typeof r < "u" && r !== e && r !== n)
        return r;
    } else if (a === !1 && typeof n < "u" && e !== n)
      return null;
  }
  return !1;
}
function Jn(s, t, e, n) {
  const i = t._rootScopes, o = pa(t._fallback, e, n), a = [
    ...s,
    ...i
  ], r = /* @__PURE__ */ new Set();
  r.add(n);
  let l = Vi(r, a, e, o || e, n);
  return l === null || typeof o < "u" && o !== e && (l = Vi(r, a, o, l, n), l === null) ? !1 : Xn(Array.from(r), [
    ""
  ], i, o, () => a0(t, e, n));
}
function Vi(s, t, e, n, i) {
  for (; e; )
    e = o0(s, t, e, n, i);
  return e;
}
function a0(s, t, e) {
  const n = s._getTarget();
  t in n || (n[t] = {});
  const i = n[t];
  return gt(i) && X(e) ? e : i || {};
}
function r0(s, t, e, n) {
  let i;
  for (const o of t)
    if (i = ma(t0(o, s), e), typeof i < "u")
      return Gn(s, i) ? Jn(e, n, s, i) : i;
}
function ma(s, t) {
  for (const e of t) {
    if (!e)
      continue;
    const n = e[s];
    if (typeof n < "u")
      return n;
  }
}
function Ki(s) {
  let t = s._keys;
  return t || (t = s._keys = l0(s._scopes)), t;
}
function l0(s) {
  const t = /* @__PURE__ */ new Set();
  for (const e of s)
    for (const n of Object.keys(e).filter((i) => !i.startsWith("_")))
      t.add(n);
  return Array.from(t);
}
const c0 = Number.EPSILON || 1e-14, Ae = (s, t) => t < s.length && !s[t].skip && s[t], ba = (s) => s === "x" ? "y" : "x";
function d0(s, t, e, n) {
  const i = s.skip ? t : s, o = t, a = e.skip ? t : e, r = xn(o, i), l = xn(a, o);
  let c = r / (r + l), d = l / (r + l);
  c = isNaN(c) ? 0 : c, d = isNaN(d) ? 0 : d;
  const h = n * c, f = n * d;
  return {
    previous: {
      x: o.x - h * (a.x - i.x),
      y: o.y - h * (a.y - i.y)
    },
    next: {
      x: o.x + f * (a.x - i.x),
      y: o.y + f * (a.y - i.y)
    }
  };
}
function u0(s, t, e) {
  const n = s.length;
  let i, o, a, r, l, c = Ae(s, 0);
  for (let d = 0; d < n - 1; ++d)
    if (l = c, c = Ae(s, d + 1), !(!l || !c)) {
      if (es(t[d], 0, c0)) {
        e[d] = e[d + 1] = 0;
        continue;
      }
      i = e[d] / t[d], o = e[d + 1] / t[d], r = Math.pow(i, 2) + Math.pow(o, 2), !(r <= 9) && (a = 3 / Math.sqrt(r), e[d] = i * a * t[d], e[d + 1] = o * a * t[d]);
    }
}
function h0(s, t, e = "x") {
  const n = ba(e), i = s.length;
  let o, a, r, l = Ae(s, 0);
  for (let c = 0; c < i; ++c) {
    if (a = r, r = l, l = Ae(s, c + 1), !r)
      continue;
    const d = r[e], h = r[n];
    a && (o = (d - a[e]) / 3, r[`cp1${e}`] = d - o, r[`cp1${n}`] = h - o * t[c]), l && (o = (l[e] - d) / 3, r[`cp2${e}`] = d + o, r[`cp2${n}`] = h + o * t[c]);
  }
}
function f0(s, t = "x") {
  const e = ba(t), n = s.length, i = Array(n).fill(0), o = Array(n);
  let a, r, l, c = Ae(s, 0);
  for (a = 0; a < n; ++a)
    if (r = l, l = c, c = Ae(s, a + 1), !!l) {
      if (c) {
        const d = c[t] - l[t];
        i[a] = d !== 0 ? (c[e] - l[e]) / d : 0;
      }
      o[a] = r ? c ? $e(i[a - 1]) !== $e(i[a]) ? 0 : (i[a - 1] + i[a]) / 2 : i[a - 1] : i[a];
    }
  u0(s, i, o), h0(s, o, t);
}
function Ss(s, t, e) {
  return Math.max(Math.min(s, e), t);
}
function g0(s, t) {
  let e, n, i, o, a, r = us(s[0], t);
  for (e = 0, n = s.length; e < n; ++e)
    a = o, o = r, r = e < n - 1 && us(s[e + 1], t), o && (i = s[e], a && (i.cp1x = Ss(i.cp1x, t.left, t.right), i.cp1y = Ss(i.cp1y, t.top, t.bottom)), r && (i.cp2x = Ss(i.cp2x, t.left, t.right), i.cp2y = Ss(i.cp2y, t.top, t.bottom)));
}
function p0(s, t, e, n, i) {
  let o, a, r, l;
  if (t.spanGaps && (s = s.filter((c) => !c.skip)), t.cubicInterpolationMode === "monotone")
    f0(s, i);
  else {
    let c = n ? s[s.length - 1] : s[0];
    for (o = 0, a = s.length; o < a; ++o)
      r = s[o], l = d0(c, r, s[Math.min(o + 1, a - (n ? 0 : 1)) % a], t.tension), r.cp1x = l.previous.x, r.cp1y = l.previous.y, r.cp2x = l.next.x, r.cp2y = l.next.y, c = r;
  }
  t.capBezierPoints && g0(s, e);
}
function Zn() {
  return typeof window < "u" && typeof document < "u";
}
function Qn(s) {
  let t = s.parentNode;
  return t && t.toString() === "[object ShadowRoot]" && (t = t.host), t;
}
function Hs(s, t, e) {
  let n;
  return typeof s == "string" ? (n = parseInt(s, 10), s.indexOf("%") !== -1 && (n = n / 100 * t.parentNode[e])) : n = s, n;
}
const Xs = (s) => s.ownerDocument.defaultView.getComputedStyle(s, null);
function m0(s, t) {
  return Xs(s).getPropertyValue(t);
}
const b0 = [
  "top",
  "right",
  "bottom",
  "left"
];
function pe(s, t, e) {
  const n = {};
  e = e ? "-" + e : "";
  for (let i = 0; i < 4; i++) {
    const o = b0[i];
    n[o] = parseFloat(s[t + "-" + o + e]) || 0;
  }
  return n.width = n.left + n.right, n.height = n.top + n.bottom, n;
}
const _0 = (s, t, e) => (s > 0 || t > 0) && (!e || !e.shadowRoot);
function x0(s, t) {
  const e = s.touches, n = e && e.length ? e[0] : s, { offsetX: i, offsetY: o } = n;
  let a = !1, r, l;
  if (_0(i, o, s.target))
    r = i, l = o;
  else {
    const c = t.getBoundingClientRect();
    r = n.clientX - c.left, l = n.clientY - c.top, a = !0;
  }
  return {
    x: r,
    y: l,
    box: a
  };
}
function de(s, t) {
  if ("native" in s)
    return s;
  const { canvas: e, currentDevicePixelRatio: n } = t, i = Xs(e), o = i.boxSizing === "border-box", a = pe(i, "padding"), r = pe(i, "border", "width"), { x: l, y: c, box: d } = x0(s, e), h = a.left + (d && r.left), f = a.top + (d && r.top);
  let { width: g, height: x } = t;
  return o && (g -= a.width + r.width, x -= a.height + r.height), {
    x: Math.round((l - h) / g * e.width / n),
    y: Math.round((c - f) / x * e.height / n)
  };
}
function y0(s, t, e) {
  let n, i;
  if (t === void 0 || e === void 0) {
    const o = s && Qn(s);
    if (!o)
      t = s.clientWidth, e = s.clientHeight;
    else {
      const a = o.getBoundingClientRect(), r = Xs(o), l = pe(r, "border", "width"), c = pe(r, "padding");
      t = a.width - c.width - l.width, e = a.height - c.height - l.height, n = Hs(r.maxWidth, o, "clientWidth"), i = Hs(r.maxHeight, o, "clientHeight");
    }
  }
  return {
    width: t,
    height: e,
    maxWidth: n || js,
    maxHeight: i || js
  };
}
const ee = (s) => Math.round(s * 10) / 10;
function k0(s, t, e, n) {
  const i = Xs(s), o = pe(i, "margin"), a = Hs(i.maxWidth, s, "clientWidth") || js, r = Hs(i.maxHeight, s, "clientHeight") || js, l = y0(s, t, e);
  let { width: c, height: d } = l;
  if (i.boxSizing === "content-box") {
    const f = pe(i, "border", "width"), g = pe(i, "padding");
    c -= g.width + f.width, d -= g.height + f.height;
  }
  return c = Math.max(0, c - o.width), d = Math.max(0, n ? c / n : d - o.height), c = ee(Math.min(c, a, l.maxWidth)), d = ee(Math.min(d, r, l.maxHeight)), c && !d && (d = ee(c / 2)), (t !== void 0 || e !== void 0) && n && l.height && d > l.height && (d = l.height, c = ee(Math.floor(d * n))), {
    width: c,
    height: d
  };
}
function Ui(s, t, e) {
  const n = t || 1, i = ee(s.height * n), o = ee(s.width * n);
  s.height = ee(s.height), s.width = ee(s.width);
  const a = s.canvas;
  return a.style && (e || !a.style.height && !a.style.width) && (a.style.height = `${s.height}px`, a.style.width = `${s.width}px`), s.currentDevicePixelRatio !== n || a.height !== i || a.width !== o ? (s.currentDevicePixelRatio = n, a.height = i, a.width = o, s.ctx.setTransform(n, 0, 0, n, 0, 0), !0) : !1;
}
const v0 = (function() {
  let s = !1;
  try {
    const t = {
      get passive() {
        return s = !0, !1;
      }
    };
    Zn() && (window.addEventListener("test", null, t), window.removeEventListener("test", null, t));
  } catch {
  }
  return s;
})();
function Yi(s, t) {
  const e = m0(s, t), n = e && e.match(/^(\d+)(\.\d+)?px$/);
  return n ? +n[1] : void 0;
}
function ue(s, t, e, n) {
  return {
    x: s.x + e * (t.x - s.x),
    y: s.y + e * (t.y - s.y)
  };
}
function w0(s, t, e, n) {
  return {
    x: s.x + e * (t.x - s.x),
    y: n === "middle" ? e < 0.5 ? s.y : t.y : n === "after" ? e < 1 ? s.y : t.y : e > 0 ? t.y : s.y
  };
}
function S0(s, t, e, n) {
  const i = {
    x: s.cp2x,
    y: s.cp2y
  }, o = {
    x: t.cp1x,
    y: t.cp1y
  }, a = ue(s, i, e), r = ue(i, o, e), l = ue(o, t, e), c = ue(a, r, e), d = ue(r, l, e);
  return ue(c, d, e);
}
const M0 = function(s, t) {
  return {
    x(e) {
      return s + s + t - e;
    },
    setWidth(e) {
      t = e;
    },
    textAlign(e) {
      return e === "center" ? e : e === "right" ? "left" : "right";
    },
    xPlus(e, n) {
      return e - n;
    },
    leftForLtr(e, n) {
      return e - n;
    }
  };
}, C0 = function() {
  return {
    x(s) {
      return s;
    },
    setWidth(s) {
    },
    textAlign(s) {
      return s;
    },
    xPlus(s, t) {
      return s + t;
    },
    leftForLtr(s, t) {
      return s;
    }
  };
};
function Te(s, t, e) {
  return s ? M0(t, e) : C0();
}
function _a(s, t) {
  let e, n;
  (t === "ltr" || t === "rtl") && (e = s.canvas.style, n = [
    e.getPropertyValue("direction"),
    e.getPropertyPriority("direction")
  ], e.setProperty("direction", t, "important"), s.prevTextDirection = n);
}
function xa(s, t) {
  t !== void 0 && (delete s.prevTextDirection, s.canvas.style.setProperty("direction", t[0], t[1]));
}
function ya(s) {
  return s === "angle" ? {
    between: ds,
    compare: wg,
    normalize: Ot
  } : {
    between: he,
    compare: (t, e) => t - e,
    normalize: (t) => t
  };
}
function qi({ start: s, end: t, count: e, loop: n, style: i }) {
  return {
    start: s % e,
    end: t % e,
    loop: n && (t - s + 1) % e === 0,
    style: i
  };
}
function T0(s, t, e) {
  const { property: n, start: i, end: o } = e, { between: a, normalize: r } = ya(n), l = t.length;
  let { start: c, end: d, loop: h } = s, f, g;
  if (h) {
    for (c += l, d += l, f = 0, g = l; f < g && a(r(t[c % l][n]), i, o); ++f)
      c--, d--;
    c %= l, d %= l;
  }
  return d < c && (d += l), {
    start: c,
    end: d,
    loop: h,
    style: s.style
  };
}
function ka(s, t, e) {
  if (!e)
    return [
      s
    ];
  const { property: n, start: i, end: o } = e, a = t.length, { compare: r, between: l, normalize: c } = ya(n), { start: d, end: h, loop: f, style: g } = T0(s, t, e), x = [];
  let m = !1, b = null, y, M, w;
  const O = () => l(i, w, y) && r(i, w) !== 0, D = () => r(o, y) === 0 || l(o, w, y), L = () => m || O(), E = () => !m || D();
  for (let T = d, k = d; T <= h; ++T)
    M = t[T % a], !M.skip && (y = c(M[n]), y !== w && (m = l(y, i, o), b === null && L() && (b = r(y, i) === 0 ? T : k), b !== null && E() && (x.push(qi({
      start: b,
      end: T,
      loop: f,
      count: a,
      style: g
    })), b = null), k = T, w = y));
  return b !== null && x.push(qi({
    start: b,
    end: h,
    loop: f,
    count: a,
    style: g
  })), x;
}
function va(s, t) {
  const e = [], n = s.segments;
  for (let i = 0; i < n.length; i++) {
    const o = ka(n[i], s.points, t);
    o.length && e.push(...o);
  }
  return e;
}
function D0(s, t, e, n) {
  let i = 0, o = t - 1;
  if (e && !n)
    for (; i < t && !s[i].skip; )
      i++;
  for (; i < t && s[i].skip; )
    i++;
  for (i %= t, e && (o += i); o > i && s[o % t].skip; )
    o--;
  return o %= t, {
    start: i,
    end: o
  };
}
function O0(s, t, e, n) {
  const i = s.length, o = [];
  let a = t, r = s[t], l;
  for (l = t + 1; l <= e; ++l) {
    const c = s[l % i];
    c.skip || c.stop ? r.skip || (n = !1, o.push({
      start: t % i,
      end: (l - 1) % i,
      loop: n
    }), t = a = c.stop ? l : null) : (a = l, r.skip && (t = l)), r = c;
  }
  return a !== null && o.push({
    start: t % i,
    end: a % i,
    loop: n
  }), o;
}
function $0(s, t) {
  const e = s.points, n = s.options.spanGaps, i = e.length;
  if (!i)
    return [];
  const o = !!s._loop, { start: a, end: r } = D0(e, i, o, n);
  if (n === !0)
    return Xi(s, [
      {
        start: a,
        end: r,
        loop: o
      }
    ], e, t);
  const l = r < a ? r + i : r, c = !!s._fullLoop && a === 0 && r === i - 1;
  return Xi(s, O0(e, a, l, c), e, t);
}
function Xi(s, t, e, n) {
  return !n || !n.setContext || !e ? t : z0(s, t, e, n);
}
function z0(s, t, e, n) {
  const i = s._chart.getContext(), o = Gi(s.options), { _datasetIndex: a, options: { spanGaps: r } } = s, l = e.length, c = [];
  let d = o, h = t[0].start, f = h;
  function g(x, m, b, y) {
    const M = r ? -1 : 1;
    if (x !== m) {
      for (x += l; e[x % l].skip; )
        x -= M;
      for (; e[m % l].skip; )
        m += M;
      x % l !== m % l && (c.push({
        start: x % l,
        end: m % l,
        loop: b,
        style: y
      }), d = y, h = m % l);
    }
  }
  for (const x of t) {
    h = r ? h : x.start;
    let m = e[h % l], b;
    for (f = h + 1; f <= x.end; f++) {
      const y = e[f % l];
      b = Gi(n.setContext(be(i, {
        type: "segment",
        p0: m,
        p1: y,
        p0DataIndex: (f - 1) % l,
        p1DataIndex: f % l,
        datasetIndex: a
      }))), A0(b, d) && g(h, f - 1, x.loop, d), m = y, d = b;
    }
    h < f - 1 && g(h, f - 1, x.loop, d);
  }
  return c;
}
function Gi(s) {
  return {
    backgroundColor: s.backgroundColor,
    borderCapStyle: s.borderCapStyle,
    borderDash: s.borderDash,
    borderDashOffset: s.borderDashOffset,
    borderJoinStyle: s.borderJoinStyle,
    borderWidth: s.borderWidth,
    borderColor: s.borderColor
  };
}
function A0(s, t) {
  if (!t)
    return !1;
  const e = [], n = function(i, o) {
    return Un(o) ? (e.includes(o) || e.push(o), e.indexOf(o)) : o;
  };
  return JSON.stringify(s, n) !== JSON.stringify(t, n);
}
function Ms(s, t, e) {
  return s.options.clip ? s[e] : t[e];
}
function R0(s, t) {
  const { xScale: e, yScale: n } = s;
  return e && n ? {
    left: Ms(e, t, "left"),
    right: Ms(e, t, "right"),
    top: Ms(n, t, "top"),
    bottom: Ms(n, t, "bottom")
  } : t;
}
function wa(s, t) {
  const e = t._clip;
  if (e.disabled)
    return !1;
  const n = R0(t, s.chartArea);
  return {
    left: e.left === !1 ? 0 : n.left - (e.left === !0 ? 0 : e.left),
    right: e.right === !1 ? s.width : n.right + (e.right === !0 ? 0 : e.right),
    top: e.top === !1 ? 0 : n.top - (e.top === !0 ? 0 : e.top),
    bottom: e.bottom === !1 ? s.height : n.bottom + (e.bottom === !0 ? 0 : e.bottom)
  };
}
/*!
 * Chart.js v4.5.1
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */
class P0 {
  constructor() {
    this._request = null, this._charts = /* @__PURE__ */ new Map(), this._running = !1, this._lastDate = void 0;
  }
  _notify(t, e, n, i) {
    const o = e.listeners[i], a = e.duration;
    o.forEach((r) => r({
      chart: t,
      initial: e.initial,
      numSteps: a,
      currentStep: Math.min(n - e.start, a)
    }));
  }
  _refresh() {
    this._request || (this._running = !0, this._request = ca.call(window, () => {
      this._update(), this._request = null, this._running && this._refresh();
    }));
  }
  _update(t = Date.now()) {
    let e = 0;
    this._charts.forEach((n, i) => {
      if (!n.running || !n.items.length)
        return;
      const o = n.items;
      let a = o.length - 1, r = !1, l;
      for (; a >= 0; --a)
        l = o[a], l._active ? (l._total > n.duration && (n.duration = l._total), l.tick(t), r = !0) : (o[a] = o[o.length - 1], o.pop());
      r && (i.draw(), this._notify(i, n, t, "progress")), o.length || (n.running = !1, this._notify(i, n, t, "complete"), n.initial = !1), e += o.length;
    }), this._lastDate = t, e === 0 && (this._running = !1);
  }
  _getAnims(t) {
    const e = this._charts;
    let n = e.get(t);
    return n || (n = {
      running: !1,
      initial: !0,
      items: [],
      listeners: {
        complete: [],
        progress: []
      }
    }, e.set(t, n)), n;
  }
  listen(t, e, n) {
    this._getAnims(t).listeners[e].push(n);
  }
  add(t, e) {
    !e || !e.length || this._getAnims(t).items.push(...e);
  }
  has(t) {
    return this._getAnims(t).items.length > 0;
  }
  start(t) {
    const e = this._charts.get(t);
    e && (e.running = !0, e.start = Date.now(), e.duration = e.items.reduce((n, i) => Math.max(n, i._duration), 0), this._refresh());
  }
  running(t) {
    if (!this._running)
      return !1;
    const e = this._charts.get(t);
    return !(!e || !e.running || !e.items.length);
  }
  stop(t) {
    const e = this._charts.get(t);
    if (!e || !e.items.length)
      return;
    const n = e.items;
    let i = n.length - 1;
    for (; i >= 0; --i)
      n[i].cancel();
    e.items = [], this._notify(t, e, Date.now(), "complete");
  }
  remove(t) {
    return this._charts.delete(t);
  }
}
var Vt = /* @__PURE__ */ new P0();
const Ji = "transparent", L0 = {
  boolean(s, t, e) {
    return e > 0.5 ? t : s;
  },
  color(s, t, e) {
    const n = ji(s || Ji), i = n.valid && ji(t || Ji);
    return i && i.valid ? i.mix(n, e).hexString() : t;
  },
  number(s, t, e) {
    return s + (t - s) * e;
  }
};
class I0 {
  constructor(t, e, n, i) {
    const o = e[n];
    i = ws([
      t.to,
      i,
      o,
      t.from
    ]);
    const a = ws([
      t.from,
      o,
      i
    ]);
    this._active = !0, this._fn = t.fn || L0[t.type || typeof a], this._easing = ss[t.easing] || ss.linear, this._start = Math.floor(Date.now() + (t.delay || 0)), this._duration = this._total = Math.floor(t.duration), this._loop = !!t.loop, this._target = e, this._prop = n, this._from = a, this._to = i, this._promises = void 0;
  }
  active() {
    return this._active;
  }
  update(t, e, n) {
    if (this._active) {
      this._notify(!1);
      const i = this._target[this._prop], o = n - this._start, a = this._duration - o;
      this._start = n, this._duration = Math.floor(Math.max(a, t.duration)), this._total += o, this._loop = !!t.loop, this._to = ws([
        t.to,
        e,
        i,
        t.from
      ]), this._from = ws([
        t.from,
        i,
        e
      ]);
    }
  }
  cancel() {
    this._active && (this.tick(Date.now()), this._active = !1, this._notify(!1));
  }
  tick(t) {
    const e = t - this._start, n = this._duration, i = this._prop, o = this._from, a = this._loop, r = this._to;
    let l;
    if (this._active = o !== r && (a || e < n), !this._active) {
      this._target[i] = r, this._notify(!0);
      return;
    }
    if (e < 0) {
      this._target[i] = o;
      return;
    }
    l = e / n % 2, l = a && l > 1 ? 2 - l : l, l = this._easing(Math.min(1, Math.max(0, l))), this._target[i] = this._fn(o, r, l);
  }
  wait() {
    const t = this._promises || (this._promises = []);
    return new Promise((e, n) => {
      t.push({
        res: e,
        rej: n
      });
    });
  }
  _notify(t) {
    const e = t ? "res" : "rej", n = this._promises || [];
    for (let i = 0; i < n.length; i++)
      n[i][e]();
  }
}
class Sa {
  constructor(t, e) {
    this._chart = t, this._properties = /* @__PURE__ */ new Map(), this.configure(e);
  }
  configure(t) {
    if (!X(t))
      return;
    const e = Object.keys(ht.animation), n = this._properties;
    Object.getOwnPropertyNames(t).forEach((i) => {
      const o = t[i];
      if (!X(o))
        return;
      const a = {};
      for (const r of e)
        a[r] = o[r];
      (gt(o.properties) && o.properties || [
        i
      ]).forEach((r) => {
        (r === i || !n.has(r)) && n.set(r, a);
      });
    });
  }
  _animateOptions(t, e) {
    const n = e.options, i = F0(t, n);
    if (!i)
      return [];
    const o = this._createAnimations(i, n);
    return n.$shared && E0(t.options.$animations, n).then(() => {
      t.options = n;
    }, () => {
    }), o;
  }
  _createAnimations(t, e) {
    const n = this._properties, i = [], o = t.$animations || (t.$animations = {}), a = Object.keys(e), r = Date.now();
    let l;
    for (l = a.length - 1; l >= 0; --l) {
      const c = a[l];
      if (c.charAt(0) === "$")
        continue;
      if (c === "options") {
        i.push(...this._animateOptions(t, e));
        continue;
      }
      const d = e[c];
      let h = o[c];
      const f = n.get(c);
      if (h)
        if (f && h.active()) {
          h.update(f, d, r);
          continue;
        } else
          h.cancel();
      if (!f || !f.duration) {
        t[c] = d;
        continue;
      }
      o[c] = h = new I0(f, t, c, d), i.push(h);
    }
    return i;
  }
  update(t, e) {
    if (this._properties.size === 0) {
      Object.assign(t, e);
      return;
    }
    const n = this._createAnimations(t, e);
    if (n.length)
      return Vt.add(this._chart, n), !0;
  }
}
function E0(s, t) {
  const e = [], n = Object.keys(t);
  for (let i = 0; i < n.length; i++) {
    const o = s[n[i]];
    o && o.active() && e.push(o.wait());
  }
  return Promise.all(e);
}
function F0(s, t) {
  if (!t)
    return;
  let e = s.options;
  if (!e) {
    s.options = t;
    return;
  }
  return e.$shared && (s.options = e = Object.assign({}, e, {
    $shared: !1,
    $animations: {}
  })), e;
}
function Zi(s, t) {
  const e = s && s.options || {}, n = e.reverse, i = e.min === void 0 ? t : 0, o = e.max === void 0 ? t : 0;
  return {
    start: n ? o : i,
    end: n ? i : o
  };
}
function B0(s, t, e) {
  if (e === !1)
    return !1;
  const n = Zi(s, e), i = Zi(t, e);
  return {
    top: i.end,
    right: n.end,
    bottom: i.start,
    left: n.start
  };
}
function j0(s) {
  let t, e, n, i;
  return X(s) ? (t = s.top, e = s.right, n = s.bottom, i = s.left) : t = e = n = i = s, {
    top: t,
    right: e,
    bottom: n,
    left: i,
    disabled: s === !1
  };
}
function Ma(s, t) {
  const e = [], n = s._getSortedDatasetMetas(t);
  let i, o;
  for (i = 0, o = n.length; i < o; ++i)
    e.push(n[i].index);
  return e;
}
function Qi(s, t, e, n = {}) {
  const i = s.keys, o = n.mode === "single";
  let a, r, l, c;
  if (t === null)
    return;
  let d = !1;
  for (a = 0, r = i.length; a < r; ++a) {
    if (l = +i[a], l === e) {
      if (d = !0, n.all)
        continue;
      break;
    }
    c = s.values[l], yt(c) && (o || t === 0 || $e(t) === $e(c)) && (t += c);
  }
  return !d && !n.all ? 0 : t;
}
function H0(s, t) {
  const { iScale: e, vScale: n } = t, i = e.axis === "x" ? "x" : "y", o = n.axis === "x" ? "x" : "y", a = Object.keys(s), r = new Array(a.length);
  let l, c, d;
  for (l = 0, c = a.length; l < c; ++l)
    d = a[l], r[l] = {
      [i]: d,
      [o]: s[d]
    };
  return r;
}
function ln(s, t) {
  const e = s && s.options.stacked;
  return e || e === void 0 && t.stack !== void 0;
}
function W0(s, t, e) {
  return `${s.id}.${t.id}.${e.stack || e.type}`;
}
function N0(s) {
  const { min: t, max: e, minDefined: n, maxDefined: i } = s.getUserBounds();
  return {
    min: n ? t : Number.NEGATIVE_INFINITY,
    max: i ? e : Number.POSITIVE_INFINITY
  };
}
function V0(s, t, e) {
  const n = s[t] || (s[t] = {});
  return n[e] || (n[e] = {});
}
function to(s, t, e, n) {
  for (const i of t.getMatchingVisibleMetas(n).reverse()) {
    const o = s[i.index];
    if (e && o > 0 || !e && o < 0)
      return i.index;
  }
  return null;
}
function eo(s, t) {
  const { chart: e, _cachedMeta: n } = s, i = e._stacks || (e._stacks = {}), { iScale: o, vScale: a, index: r } = n, l = o.axis, c = a.axis, d = W0(o, a, n), h = t.length;
  let f;
  for (let g = 0; g < h; ++g) {
    const x = t[g], { [l]: m, [c]: b } = x, y = x._stacks || (x._stacks = {});
    f = y[c] = V0(i, d, m), f[r] = b, f._top = to(f, a, !0, n.type), f._bottom = to(f, a, !1, n.type);
    const M = f._visualValues || (f._visualValues = {});
    M[r] = b;
  }
}
function cn(s, t) {
  const e = s.scales;
  return Object.keys(e).filter((n) => e[n].axis === t).shift();
}
function K0(s, t) {
  return be(s, {
    active: !1,
    dataset: void 0,
    datasetIndex: t,
    index: t,
    mode: "default",
    type: "dataset"
  });
}
function U0(s, t, e) {
  return be(s, {
    active: !1,
    dataIndex: t,
    parsed: void 0,
    raw: void 0,
    element: e,
    index: t,
    mode: "default",
    type: "data"
  });
}
function Ne(s, t) {
  const e = s.controller.index, n = s.vScale && s.vScale.axis;
  if (n) {
    t = t || s._parsed;
    for (const i of t) {
      const o = i._stacks;
      if (!o || o[n] === void 0 || o[n][e] === void 0)
        return;
      delete o[n][e], o[n]._visualValues !== void 0 && o[n]._visualValues[e] !== void 0 && delete o[n]._visualValues[e];
    }
  }
}
const dn = (s) => s === "reset" || s === "none", so = (s, t) => t ? s : Object.assign({}, s), Y0 = (s, t, e) => s && !t.hidden && t._stacked && {
  keys: Ma(e, !0),
  values: null
};
class De {
  constructor(t, e) {
    this.chart = t, this._ctx = t.ctx, this.index = e, this._cachedDataOpts = {}, this._cachedMeta = this.getMeta(), this._type = this._cachedMeta.type, this.options = void 0, this._parsing = !1, this._data = void 0, this._objectData = void 0, this._sharedOptions = void 0, this._drawStart = void 0, this._drawCount = void 0, this.enableOptionSharing = !1, this.supportsDecimation = !1, this.$context = void 0, this._syncList = [], this.datasetElementType = new.target.datasetElementType, this.dataElementType = new.target.dataElementType, this.initialize();
  }
  initialize() {
    const t = this._cachedMeta;
    this.configure(), this.linkScales(), t._stacked = ln(t.vScale, t), this.addElements(), this.options.fill && !this.chart.isPluginEnabled("filler") && console.warn("Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options");
  }
  updateIndex(t) {
    this.index !== t && Ne(this._cachedMeta), this.index = t;
  }
  linkScales() {
    const t = this.chart, e = this._cachedMeta, n = this.getDataset(), i = (h, f, g, x) => h === "x" ? f : h === "r" ? x : g, o = e.xAxisID = Y(n.xAxisID, cn(t, "x")), a = e.yAxisID = Y(n.yAxisID, cn(t, "y")), r = e.rAxisID = Y(n.rAxisID, cn(t, "r")), l = e.indexAxis, c = e.iAxisID = i(l, o, a, r), d = e.vAxisID = i(l, a, o, r);
    e.xScale = this.getScaleForId(o), e.yScale = this.getScaleForId(a), e.rScale = this.getScaleForId(r), e.iScale = this.getScaleForId(c), e.vScale = this.getScaleForId(d);
  }
  getDataset() {
    return this.chart.data.datasets[this.index];
  }
  getMeta() {
    return this.chart.getDatasetMeta(this.index);
  }
  getScaleForId(t) {
    return this.chart.scales[t];
  }
  _getOtherScale(t) {
    const e = this._cachedMeta;
    return t === e.iScale ? e.vScale : e.iScale;
  }
  reset() {
    this._update("reset");
  }
  _destroy() {
    const t = this._cachedMeta;
    this._data && Ei(this._data, this), t._stacked && Ne(t);
  }
  _dataCheck() {
    const t = this.getDataset(), e = t.data || (t.data = []), n = this._data;
    if (X(e)) {
      const i = this._cachedMeta;
      this._data = H0(e, i);
    } else if (n !== e) {
      if (n) {
        Ei(n, this);
        const i = this._cachedMeta;
        Ne(i), i._parsed = [];
      }
      e && Object.isExtensible(e) && Tg(e, this), this._syncList = [], this._data = e;
    }
  }
  addElements() {
    const t = this._cachedMeta;
    this._dataCheck(), this.datasetElementType && (t.dataset = new this.datasetElementType());
  }
  buildOrUpdateElements(t) {
    const e = this._cachedMeta, n = this.getDataset();
    let i = !1;
    this._dataCheck();
    const o = e._stacked;
    e._stacked = ln(e.vScale, e), e.stack !== n.stack && (i = !0, Ne(e), e.stack = n.stack), this._resyncElements(t), (i || o !== e._stacked) && (eo(this, e._parsed), e._stacked = ln(e.vScale, e));
  }
  configure() {
    const t = this.chart.config, e = t.datasetScopeKeys(this._type), n = t.getOptionScopes(this.getDataset(), e, !0);
    this.options = t.createResolver(n, this.getContext()), this._parsing = this.options.parsing, this._cachedDataOpts = {};
  }
  parse(t, e) {
    const { _cachedMeta: n, _data: i } = this, { iScale: o, _stacked: a } = n, r = o.axis;
    let l = t === 0 && e === i.length ? !0 : n._sorted, c = t > 0 && n._parsed[t - 1], d, h, f;
    if (this._parsing === !1)
      n._parsed = i, n._sorted = !0, f = i;
    else {
      gt(i[t]) ? f = this.parseArrayData(n, i, t, e) : X(i[t]) ? f = this.parseObjectData(n, i, t, e) : f = this.parsePrimitiveData(n, i, t, e);
      const g = () => h[r] === null || c && h[r] < c[r];
      for (d = 0; d < e; ++d)
        n._parsed[d + t] = h = f[d], l && (g() && (l = !1), c = h);
      n._sorted = l;
    }
    a && eo(this, f);
  }
  parsePrimitiveData(t, e, n, i) {
    const { iScale: o, vScale: a } = t, r = o.axis, l = a.axis, c = o.getLabels(), d = o === a, h = new Array(i);
    let f, g, x;
    for (f = 0, g = i; f < g; ++f)
      x = f + n, h[f] = {
        [r]: d || o.parse(c[x], x),
        [l]: a.parse(e[x], x)
      };
    return h;
  }
  parseArrayData(t, e, n, i) {
    const { xScale: o, yScale: a } = t, r = new Array(i);
    let l, c, d, h;
    for (l = 0, c = i; l < c; ++l)
      d = l + n, h = e[d], r[l] = {
        x: o.parse(h[0], d),
        y: a.parse(h[1], d)
      };
    return r;
  }
  parseObjectData(t, e, n, i) {
    const { xScale: o, yScale: a } = t, { xAxisKey: r = "x", yAxisKey: l = "y" } = this._parsing, c = new Array(i);
    let d, h, f, g;
    for (d = 0, h = i; d < h; ++d)
      f = d + n, g = e[f], c[d] = {
        x: o.parse(ls(g, r), f),
        y: a.parse(ls(g, l), f)
      };
    return c;
  }
  getParsed(t) {
    return this._cachedMeta._parsed[t];
  }
  getDataElement(t) {
    return this._cachedMeta.data[t];
  }
  applyStack(t, e, n) {
    const i = this.chart, o = this._cachedMeta, a = e[t.axis], r = {
      keys: Ma(i, !0),
      values: e._stacks[t.axis]._visualValues
    };
    return Qi(r, a, o.index, {
      mode: n
    });
  }
  updateRangeFromParsed(t, e, n, i) {
    const o = n[e.axis];
    let a = o === null ? NaN : o;
    const r = i && n._stacks[e.axis];
    i && r && (i.values = r, a = Qi(i, o, this._cachedMeta.index)), t.min = Math.min(t.min, a), t.max = Math.max(t.max, a);
  }
  getMinMax(t, e) {
    const n = this._cachedMeta, i = n._parsed, o = n._sorted && t === n.iScale, a = i.length, r = this._getOtherScale(t), l = Y0(e, n, this.chart), c = {
      min: Number.POSITIVE_INFINITY,
      max: Number.NEGATIVE_INFINITY
    }, { min: d, max: h } = N0(r);
    let f, g;
    function x() {
      g = i[f];
      const m = g[r.axis];
      return !yt(g[t.axis]) || d > m || h < m;
    }
    for (f = 0; f < a && !(!x() && (this.updateRangeFromParsed(c, t, g, l), o)); ++f)
      ;
    if (o) {
      for (f = a - 1; f >= 0; --f)
        if (!x()) {
          this.updateRangeFromParsed(c, t, g, l);
          break;
        }
    }
    return c;
  }
  getAllParsedValues(t) {
    const e = this._cachedMeta._parsed, n = [];
    let i, o, a;
    for (i = 0, o = e.length; i < o; ++i)
      a = e[i][t.axis], yt(a) && n.push(a);
    return n;
  }
  getMaxOverflow() {
    return !1;
  }
  getLabelAndValue(t) {
    const e = this._cachedMeta, n = e.iScale, i = e.vScale, o = this.getParsed(t);
    return {
      label: n ? "" + n.getLabelForValue(o[n.axis]) : "",
      value: i ? "" + i.getLabelForValue(o[i.axis]) : ""
    };
  }
  _update(t) {
    const e = this._cachedMeta;
    this.update(t || "default"), e._clip = j0(Y(this.options.clip, B0(e.xScale, e.yScale, this.getMaxOverflow())));
  }
  update(t) {
  }
  draw() {
    const t = this._ctx, e = this.chart, n = this._cachedMeta, i = n.data || [], o = e.chartArea, a = [], r = this._drawStart || 0, l = this._drawCount || i.length - r, c = this.options.drawActiveElementsOnTop;
    let d;
    for (n.dataset && n.dataset.draw(t, o, r, l), d = r; d < r + l; ++d) {
      const h = i[d];
      h.hidden || (h.active && c ? a.push(h) : h.draw(t, o));
    }
    for (d = 0; d < a.length; ++d)
      a[d].draw(t, o);
  }
  getStyle(t, e) {
    const n = e ? "active" : "default";
    return t === void 0 && this._cachedMeta.dataset ? this.resolveDatasetElementOptions(n) : this.resolveDataElementOptions(t || 0, n);
  }
  getContext(t, e, n) {
    const i = this.getDataset();
    let o;
    if (t >= 0 && t < this._cachedMeta.data.length) {
      const a = this._cachedMeta.data[t];
      o = a.$context || (a.$context = U0(this.getContext(), t, a)), o.parsed = this.getParsed(t), o.raw = i.data[t], o.index = o.dataIndex = t;
    } else
      o = this.$context || (this.$context = K0(this.chart.getContext(), this.index)), o.dataset = i, o.index = o.datasetIndex = this.index;
    return o.active = !!e, o.mode = n, o;
  }
  resolveDatasetElementOptions(t) {
    return this._resolveElementOptions(this.datasetElementType.id, t);
  }
  resolveDataElementOptions(t, e) {
    return this._resolveElementOptions(this.dataElementType.id, e, t);
  }
  _resolveElementOptions(t, e = "default", n) {
    const i = e === "active", o = this._cachedDataOpts, a = t + "-" + e, r = o[a], l = this.enableOptionSharing && Bs(n);
    if (r)
      return so(r, l);
    const c = this.chart.config, d = c.datasetElementScopeKeys(this._type, t), h = i ? [
      `${t}Hover`,
      "hover",
      t,
      ""
    ] : [
      t,
      ""
    ], f = c.getOptionScopes(this.getDataset(), d), g = Object.keys(ht.elements[t]), x = () => this.getContext(n, i, e), m = c.resolveNamedOptions(f, g, x, h);
    return m.$shared && (m.$shared = l, o[a] = Object.freeze(so(m, l))), m;
  }
  _resolveAnimations(t, e, n) {
    const i = this.chart, o = this._cachedDataOpts, a = `animation-${e}`, r = o[a];
    if (r)
      return r;
    let l;
    if (i.options.animation !== !1) {
      const d = this.chart.config, h = d.datasetAnimationScopeKeys(this._type, e), f = d.getOptionScopes(this.getDataset(), h);
      l = d.createResolver(f, this.getContext(t, n, e));
    }
    const c = new Sa(i, l && l.animations);
    return l && l._cacheable && (o[a] = Object.freeze(c)), c;
  }
  getSharedOptions(t) {
    if (t.$shared)
      return this._sharedOptions || (this._sharedOptions = Object.assign({}, t));
  }
  includeOptions(t, e) {
    return !e || dn(t) || this.chart._animationsDisabled;
  }
  _getSharedOptions(t, e) {
    const n = this.resolveDataElementOptions(t, e), i = this._sharedOptions, o = this.getSharedOptions(n), a = this.includeOptions(e, o) || o !== i;
    return this.updateSharedOptions(o, e, n), {
      sharedOptions: o,
      includeOptions: a
    };
  }
  updateElement(t, e, n, i) {
    dn(i) ? Object.assign(t, n) : this._resolveAnimations(e, i).update(t, n);
  }
  updateSharedOptions(t, e, n) {
    t && !dn(e) && this._resolveAnimations(void 0, e).update(t, n);
  }
  _setStyle(t, e, n, i) {
    t.active = i;
    const o = this.getStyle(e, i);
    this._resolveAnimations(e, n, i).update(t, {
      options: !i && this.getSharedOptions(o) || o
    });
  }
  removeHoverStyle(t, e, n) {
    this._setStyle(t, n, "active", !1);
  }
  setHoverStyle(t, e, n) {
    this._setStyle(t, n, "active", !0);
  }
  _removeDatasetHoverStyle() {
    const t = this._cachedMeta.dataset;
    t && this._setStyle(t, void 0, "active", !1);
  }
  _setDatasetHoverStyle() {
    const t = this._cachedMeta.dataset;
    t && this._setStyle(t, void 0, "active", !0);
  }
  _resyncElements(t) {
    const e = this._data, n = this._cachedMeta.data;
    for (const [r, l, c] of this._syncList)
      this[r](l, c);
    this._syncList = [];
    const i = n.length, o = e.length, a = Math.min(o, i);
    a && this.parse(0, a), o > i ? this._insertElements(i, o - i, t) : o < i && this._removeElements(o, i - o);
  }
  _insertElements(t, e, n = !0) {
    const i = this._cachedMeta, o = i.data, a = t + e;
    let r;
    const l = (c) => {
      for (c.length += e, r = c.length - 1; r >= a; r--)
        c[r] = c[r - e];
    };
    for (l(o), r = t; r < a; ++r)
      o[r] = new this.dataElementType();
    this._parsing && l(i._parsed), this.parse(t, e), n && this.updateElements(o, t, e, "reset");
  }
  updateElements(t, e, n, i) {
  }
  _removeElements(t, e) {
    const n = this._cachedMeta;
    if (this._parsing) {
      const i = n._parsed.splice(t, e);
      n._stacked && Ne(n, i);
    }
    n.data.splice(t, e);
  }
  _sync(t) {
    if (this._parsing)
      this._syncList.push(t);
    else {
      const [e, n, i] = t;
      this[e](n, i);
    }
    this.chart._dataChanges.push([
      this.index,
      ...t
    ]);
  }
  _onDataPush() {
    const t = arguments.length;
    this._sync([
      "_insertElements",
      this.getDataset().data.length - t,
      t
    ]);
  }
  _onDataPop() {
    this._sync([
      "_removeElements",
      this._cachedMeta.data.length - 1,
      1
    ]);
  }
  _onDataShift() {
    this._sync([
      "_removeElements",
      0,
      1
    ]);
  }
  _onDataSplice(t, e) {
    e && this._sync([
      "_removeElements",
      t,
      e
    ]);
    const n = arguments.length - 2;
    n && this._sync([
      "_insertElements",
      t,
      n
    ]);
  }
  _onDataUnshift() {
    this._sync([
      "_insertElements",
      0,
      arguments.length
    ]);
  }
}
N(De, "defaults", {}), N(De, "datasetElementType", null), N(De, "dataElementType", null);
function q0(s, t, e) {
  let n = 1, i = 1, o = 0, a = 0;
  if (t < lt) {
    const r = s, l = r + t, c = Math.cos(r), d = Math.sin(r), h = Math.cos(l), f = Math.sin(l), g = (w, O, D) => ds(w, r, l, !0) ? 1 : Math.max(O, O * e, D, D * e), x = (w, O, D) => ds(w, r, l, !0) ? -1 : Math.min(O, O * e, D, D * e), m = g(0, c, h), b = g(pt, d, f), y = x(st, c, h), M = x(st + pt, d, f);
    n = (m - y) / 2, i = (b - M) / 2, o = -(m + y) / 2, a = -(b + M) / 2;
  }
  return {
    ratioX: n,
    ratioY: i,
    offsetX: o,
    offsetY: a
  };
}
class Ge extends De {
  constructor(t, e) {
    super(t, e), this.enableOptionSharing = !0, this.innerRadius = void 0, this.outerRadius = void 0, this.offsetX = void 0, this.offsetY = void 0;
  }
  linkScales() {
  }
  parse(t, e) {
    const n = this.getDataset().data, i = this._cachedMeta;
    if (this._parsing === !1)
      i._parsed = n;
    else {
      let o = (l) => +n[l];
      if (X(n[t])) {
        const { key: l = "value" } = this._parsing;
        o = (c) => +ls(n[c], l);
      }
      let a, r;
      for (a = t, r = t + e; a < r; ++a)
        i._parsed[a] = o(a);
    }
  }
  _getRotation() {
    return Yt(this.options.rotation - 90);
  }
  _getCircumference() {
    return Yt(this.options.circumference);
  }
  _getRotationExtents() {
    let t = lt, e = -lt;
    for (let n = 0; n < this.chart.data.datasets.length; ++n)
      if (this.chart.isDatasetVisible(n) && this.chart.getDatasetMeta(n).type === this._type) {
        const i = this.chart.getDatasetMeta(n).controller, o = i._getRotation(), a = i._getCircumference();
        t = Math.min(t, o), e = Math.max(e, o + a);
      }
    return {
      rotation: t,
      circumference: e - t
    };
  }
  update(t) {
    const e = this.chart, { chartArea: n } = e, i = this._cachedMeta, o = i.data, a = this.getMaxBorderWidth() + this.getMaxOffset(o) + this.options.spacing, r = Math.max((Math.min(n.width, n.height) - a) / 2, 0), l = Math.min(dg(this.options.cutout, r), 1), c = this._getRingWeight(this.index), { circumference: d, rotation: h } = this._getRotationExtents(), { ratioX: f, ratioY: g, offsetX: x, offsetY: m } = q0(h, d, l), b = (n.width - a) / f, y = (n.height - a) / g, M = Math.max(Math.min(b, y) / 2, 0), w = ia(this.options.radius, M), O = Math.max(w * l, 0), D = (w - O) / this._getVisibleDatasetWeightTotal();
    this.offsetX = x * w, this.offsetY = m * w, i.total = this.calculateTotal(), this.outerRadius = w - D * this._getRingWeightOffset(this.index), this.innerRadius = Math.max(this.outerRadius - D * c, 0), this.updateElements(o, 0, o.length, t);
  }
  _circumference(t, e) {
    const n = this.options, i = this._cachedMeta, o = this._getCircumference();
    return e && n.animation.animateRotate || !this.chart.getDataVisibility(t) || i._parsed[t] === null || i.data[t].hidden ? 0 : this.calculateCircumference(i._parsed[t] * o / lt);
  }
  updateElements(t, e, n, i) {
    const o = i === "reset", a = this.chart, r = a.chartArea, c = a.options.animation, d = (r.left + r.right) / 2, h = (r.top + r.bottom) / 2, f = o && c.animateScale, g = f ? 0 : this.innerRadius, x = f ? 0 : this.outerRadius, { sharedOptions: m, includeOptions: b } = this._getSharedOptions(e, i);
    let y = this._getRotation(), M;
    for (M = 0; M < e; ++M)
      y += this._circumference(M, o);
    for (M = e; M < e + n; ++M) {
      const w = this._circumference(M, o), O = t[M], D = {
        x: d + this.offsetX,
        y: h + this.offsetY,
        startAngle: y,
        endAngle: y + w,
        circumference: w,
        outerRadius: x,
        innerRadius: g
      };
      b && (D.options = m || this.resolveDataElementOptions(M, O.active ? "active" : i)), y += w, this.updateElement(O, M, D, i);
    }
  }
  calculateTotal() {
    const t = this._cachedMeta, e = t.data;
    let n = 0, i;
    for (i = 0; i < e.length; i++) {
      const o = t._parsed[i];
      o !== null && !isNaN(o) && this.chart.getDataVisibility(i) && !e[i].hidden && (n += Math.abs(o));
    }
    return n;
  }
  calculateCircumference(t) {
    const e = this._cachedMeta.total;
    return e > 0 && !isNaN(t) ? lt * (Math.abs(t) / e) : 0;
  }
  getLabelAndValue(t) {
    const e = this._cachedMeta, n = this.chart, i = n.data.labels || [], o = Yn(e._parsed[t], n.options.locale);
    return {
      label: i[t] || "",
      value: o
    };
  }
  getMaxBorderWidth(t) {
    let e = 0;
    const n = this.chart;
    let i, o, a, r, l;
    if (!t) {
      for (i = 0, o = n.data.datasets.length; i < o; ++i)
        if (n.isDatasetVisible(i)) {
          a = n.getDatasetMeta(i), t = a.data, r = a.controller;
          break;
        }
    }
    if (!t)
      return 0;
    for (i = 0, o = t.length; i < o; ++i)
      l = r.resolveDataElementOptions(i), l.borderAlign !== "inner" && (e = Math.max(e, l.borderWidth || 0, l.hoverBorderWidth || 0));
    return e;
  }
  getMaxOffset(t) {
    let e = 0;
    for (let n = 0, i = t.length; n < i; ++n) {
      const o = this.resolveDataElementOptions(n);
      e = Math.max(e, o.offset || 0, o.hoverOffset || 0);
    }
    return e;
  }
  _getRingWeightOffset(t) {
    let e = 0;
    for (let n = 0; n < t; ++n)
      this.chart.isDatasetVisible(n) && (e += this._getRingWeight(n));
    return e;
  }
  _getRingWeight(t) {
    return Math.max(Y(this.chart.data.datasets[t].weight, 1), 0);
  }
  _getVisibleDatasetWeightTotal() {
    return this._getRingWeightOffset(this.chart.data.datasets.length) || 1;
  }
}
N(Ge, "id", "doughnut"), N(Ge, "defaults", {
  datasetElementType: !1,
  dataElementType: "arc",
  animation: {
    animateRotate: !0,
    animateScale: !1
  },
  animations: {
    numbers: {
      type: "number",
      properties: [
        "circumference",
        "endAngle",
        "innerRadius",
        "outerRadius",
        "startAngle",
        "x",
        "y",
        "offset",
        "borderWidth",
        "spacing"
      ]
    }
  },
  cutout: "50%",
  rotation: 0,
  circumference: 360,
  radius: "100%",
  spacing: 0,
  indexAxis: "r"
}), N(Ge, "descriptors", {
  _scriptable: (t) => t !== "spacing",
  _indexable: (t) => t !== "spacing" && !t.startsWith("borderDash") && !t.startsWith("hoverBorderDash")
}), N(Ge, "overrides", {
  aspectRatio: 1,
  plugins: {
    legend: {
      labels: {
        generateLabels(t) {
          const e = t.data, { labels: { pointStyle: n, textAlign: i, color: o, useBorderRadius: a, borderRadius: r } } = t.legend.options;
          return e.labels.length && e.datasets.length ? e.labels.map((l, c) => {
            const h = t.getDatasetMeta(0).controller.getStyle(c);
            return {
              text: l,
              fillStyle: h.backgroundColor,
              fontColor: o,
              hidden: !t.getDataVisibility(c),
              lineDash: h.borderDash,
              lineDashOffset: h.borderDashOffset,
              lineJoin: h.borderJoinStyle,
              lineWidth: h.borderWidth,
              strokeStyle: h.borderColor,
              textAlign: i,
              pointStyle: n,
              borderRadius: a && (r || h.borderRadius),
              index: c
            };
          }) : [];
        }
      },
      onClick(t, e, n) {
        n.chart.toggleDataVisibility(e.index), n.chart.update();
      }
    }
  }
});
class As extends De {
  initialize() {
    this.enableOptionSharing = !0, this.supportsDecimation = !0, super.initialize();
  }
  update(t) {
    const e = this._cachedMeta, { dataset: n, data: i = [], _dataset: o } = e, a = this.chart._animationsDisabled;
    let { start: r, count: l } = zg(e, i, a);
    this._drawStart = r, this._drawCount = l, Ag(e) && (r = 0, l = i.length), n._chart = this.chart, n._datasetIndex = this.index, n._decimated = !!o._decimated, n.points = i;
    const c = this.resolveDatasetElementOptions(t);
    this.options.showLine || (c.borderWidth = 0), c.segment = this.options.segment, this.updateElement(n, void 0, {
      animated: !a,
      options: c
    }, t), this.updateElements(i, r, l, t);
  }
  updateElements(t, e, n, i) {
    const o = i === "reset", { iScale: a, vScale: r, _stacked: l, _dataset: c } = this._cachedMeta, { sharedOptions: d, includeOptions: h } = this._getSharedOptions(e, i), f = a.axis, g = r.axis, { spanGaps: x, segment: m } = this.options, b = cs(x) ? x : Number.POSITIVE_INFINITY, y = this.chart._animationsDisabled || o || i === "none", M = e + n, w = t.length;
    let O = e > 0 && this.getParsed(e - 1);
    for (let D = 0; D < w; ++D) {
      const L = t[D], E = y ? L : {};
      if (D < e || D >= M) {
        E.skip = !0;
        continue;
      }
      const T = this.getParsed(D), k = ot(T[g]), z = E[f] = a.getPixelForValue(T[f], D), P = E[g] = o || k ? r.getBasePixel() : r.getPixelForValue(l ? this.applyStack(r, T, l) : T[g], D);
      E.skip = isNaN(z) || isNaN(P) || k, E.stop = D > 0 && Math.abs(T[f] - O[f]) > b, m && (E.parsed = T, E.raw = c.data[D]), h && (E.options = d || this.resolveDataElementOptions(D, L.active ? "active" : i)), y || this.updateElement(L, D, E, i), O = T;
    }
  }
  getMaxOverflow() {
    const t = this._cachedMeta, e = t.dataset, n = e.options && e.options.borderWidth || 0, i = t.data || [];
    if (!i.length)
      return n;
    const o = i[0].size(this.resolveDataElementOptions(0)), a = i[i.length - 1].size(this.resolveDataElementOptions(i.length - 1));
    return Math.max(n, o, a) / 2;
  }
  draw() {
    const t = this._cachedMeta;
    t.dataset.updateControlPoints(this.chart.chartArea, t.iScale.axis), super.draw();
  }
}
N(As, "id", "line"), N(As, "defaults", {
  datasetElementType: "line",
  dataElementType: "point",
  showLine: !0,
  spanGaps: !1
}), N(As, "overrides", {
  scales: {
    _index_: {
      type: "category"
    },
    _value_: {
      type: "linear"
    }
  }
});
function ce() {
  throw new Error("This method is not implemented: Check that a complete date adapter is provided.");
}
class ti {
  constructor(t) {
    N(this, "options");
    this.options = t || {};
  }
  /**
  * Override default date adapter methods.
  * Accepts type parameter to define options type.
  * @example
  * Chart._adapters._date.override<{myAdapterOption: string}>({
  *   init() {
  *     console.log(this.options.myAdapterOption);
  *   }
  * })
  */
  static override(t) {
    Object.assign(ti.prototype, t);
  }
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  init() {
  }
  formats() {
    return ce();
  }
  parse() {
    return ce();
  }
  format() {
    return ce();
  }
  add() {
    return ce();
  }
  diff() {
    return ce();
  }
  startOf() {
    return ce();
  }
  endOf() {
    return ce();
  }
}
var X0 = {
  _date: ti
};
function G0(s, t, e, n) {
  const { controller: i, data: o, _sorted: a } = s, r = i._cachedMeta.iScale, l = s.dataset && s.dataset.options ? s.dataset.options.spanGaps : null;
  if (r && t === r.axis && t !== "r" && a && o.length) {
    const c = r._reversePixels ? Mg : fe;
    if (n) {
      if (i._sharedOptions) {
        const d = o[0], h = typeof d.getRange == "function" && d.getRange(t);
        if (h) {
          const f = c(o, t, e - h), g = c(o, t, e + h);
          return {
            lo: f.lo,
            hi: g.hi
          };
        }
      }
    } else {
      const d = c(o, t, e);
      if (l) {
        const { vScale: h } = i._cachedMeta, { _parsed: f } = s, g = f.slice(0, d.lo + 1).reverse().findIndex((m) => !ot(m[h.axis]));
        d.lo -= Math.max(0, g);
        const x = f.slice(d.hi).findIndex((m) => !ot(m[h.axis]));
        d.hi += Math.max(0, x);
      }
      return d;
    }
  }
  return {
    lo: 0,
    hi: o.length - 1
  };
}
function Gs(s, t, e, n, i) {
  const o = s.getSortedVisibleDatasetMetas(), a = e[t];
  for (let r = 0, l = o.length; r < l; ++r) {
    const { index: c, data: d } = o[r], { lo: h, hi: f } = G0(o[r], t, a, i);
    for (let g = h; g <= f; ++g) {
      const x = d[g];
      x.skip || n(x, c, g);
    }
  }
}
function J0(s) {
  const t = s.indexOf("x") !== -1, e = s.indexOf("y") !== -1;
  return function(n, i) {
    const o = t ? Math.abs(n.x - i.x) : 0, a = e ? Math.abs(n.y - i.y) : 0;
    return Math.sqrt(Math.pow(o, 2) + Math.pow(a, 2));
  };
}
function un(s, t, e, n, i) {
  const o = [];
  return !i && !s.isPointInArea(t) || Gs(s, e, t, function(r, l, c) {
    !i && !us(r, s.chartArea, 0) || r.inRange(t.x, t.y, n) && o.push({
      element: r,
      datasetIndex: l,
      index: c
    });
  }, !0), o;
}
function Z0(s, t, e, n) {
  let i = [];
  function o(a, r, l) {
    const { startAngle: c, endAngle: d } = a.getProps([
      "startAngle",
      "endAngle"
    ], n), { angle: h } = ra(a, {
      x: t.x,
      y: t.y
    });
    ds(h, c, d) && i.push({
      element: a,
      datasetIndex: r,
      index: l
    });
  }
  return Gs(s, e, t, o), i;
}
function Q0(s, t, e, n, i, o) {
  let a = [];
  const r = J0(e);
  let l = Number.POSITIVE_INFINITY;
  function c(d, h, f) {
    const g = d.inRange(t.x, t.y, i);
    if (n && !g)
      return;
    const x = d.getCenterPoint(i);
    if (!(!!o || s.isPointInArea(x)) && !g)
      return;
    const b = r(t, x);
    b < l ? (a = [
      {
        element: d,
        datasetIndex: h,
        index: f
      }
    ], l = b) : b === l && a.push({
      element: d,
      datasetIndex: h,
      index: f
    });
  }
  return Gs(s, e, t, c), a;
}
function hn(s, t, e, n, i, o) {
  return !o && !s.isPointInArea(t) ? [] : e === "r" && !n ? Z0(s, t, e, i) : Q0(s, t, e, n, i, o);
}
function no(s, t, e, n, i) {
  const o = [], a = e === "x" ? "inXRange" : "inYRange";
  let r = !1;
  return Gs(s, e, t, (l, c, d) => {
    l[a] && l[a](t[e], i) && (o.push({
      element: l,
      datasetIndex: c,
      index: d
    }), r = r || l.inRange(t.x, t.y, i));
  }), n && !r ? [] : o;
}
var tp = {
  modes: {
    index(s, t, e, n) {
      const i = de(t, s), o = e.axis || "x", a = e.includeInvisible || !1, r = e.intersect ? un(s, i, o, n, a) : hn(s, i, o, !1, n, a), l = [];
      return r.length ? (s.getSortedVisibleDatasetMetas().forEach((c) => {
        const d = r[0].index, h = c.data[d];
        h && !h.skip && l.push({
          element: h,
          datasetIndex: c.index,
          index: d
        });
      }), l) : [];
    },
    dataset(s, t, e, n) {
      const i = de(t, s), o = e.axis || "xy", a = e.includeInvisible || !1;
      let r = e.intersect ? un(s, i, o, n, a) : hn(s, i, o, !1, n, a);
      if (r.length > 0) {
        const l = r[0].datasetIndex, c = s.getDatasetMeta(l).data;
        r = [];
        for (let d = 0; d < c.length; ++d)
          r.push({
            element: c[d],
            datasetIndex: l,
            index: d
          });
      }
      return r;
    },
    point(s, t, e, n) {
      const i = de(t, s), o = e.axis || "xy", a = e.includeInvisible || !1;
      return un(s, i, o, n, a);
    },
    nearest(s, t, e, n) {
      const i = de(t, s), o = e.axis || "xy", a = e.includeInvisible || !1;
      return hn(s, i, o, e.intersect, n, a);
    },
    x(s, t, e, n) {
      const i = de(t, s);
      return no(s, i, "x", e.intersect, n);
    },
    y(s, t, e, n) {
      const i = de(t, s);
      return no(s, i, "y", e.intersect, n);
    }
  }
};
const Ca = [
  "left",
  "top",
  "right",
  "bottom"
];
function Ve(s, t) {
  return s.filter((e) => e.pos === t);
}
function io(s, t) {
  return s.filter((e) => Ca.indexOf(e.pos) === -1 && e.box.axis === t);
}
function Ke(s, t) {
  return s.sort((e, n) => {
    const i = t ? n : e, o = t ? e : n;
    return i.weight === o.weight ? i.index - o.index : i.weight - o.weight;
  });
}
function ep(s) {
  const t = [];
  let e, n, i, o, a, r;
  for (e = 0, n = (s || []).length; e < n; ++e)
    i = s[e], { position: o, options: { stack: a, stackWeight: r = 1 } } = i, t.push({
      index: e,
      box: i,
      pos: o,
      horizontal: i.isHorizontal(),
      weight: i.weight,
      stack: a && o + a,
      stackWeight: r
    });
  return t;
}
function sp(s) {
  const t = {};
  for (const e of s) {
    const { stack: n, pos: i, stackWeight: o } = e;
    if (!n || !Ca.includes(i))
      continue;
    const a = t[n] || (t[n] = {
      count: 0,
      placed: 0,
      weight: 0,
      size: 0
    });
    a.count++, a.weight += o;
  }
  return t;
}
function np(s, t) {
  const e = sp(s), { vBoxMaxWidth: n, hBoxMaxHeight: i } = t;
  let o, a, r;
  for (o = 0, a = s.length; o < a; ++o) {
    r = s[o];
    const { fullSize: l } = r.box, c = e[r.stack], d = c && r.stackWeight / c.weight;
    r.horizontal ? (r.width = d ? d * n : l && t.availableWidth, r.height = i) : (r.width = n, r.height = d ? d * i : l && t.availableHeight);
  }
  return e;
}
function ip(s) {
  const t = ep(s), e = Ke(t.filter((c) => c.box.fullSize), !0), n = Ke(Ve(t, "left"), !0), i = Ke(Ve(t, "right")), o = Ke(Ve(t, "top"), !0), a = Ke(Ve(t, "bottom")), r = io(t, "x"), l = io(t, "y");
  return {
    fullSize: e,
    leftAndTop: n.concat(o),
    rightAndBottom: i.concat(l).concat(a).concat(r),
    chartArea: Ve(t, "chartArea"),
    vertical: n.concat(i).concat(l),
    horizontal: o.concat(a).concat(r)
  };
}
function oo(s, t, e, n) {
  return Math.max(s[e], t[e]) + Math.max(s[n], t[n]);
}
function Ta(s, t) {
  s.top = Math.max(s.top, t.top), s.left = Math.max(s.left, t.left), s.bottom = Math.max(s.bottom, t.bottom), s.right = Math.max(s.right, t.right);
}
function op(s, t, e, n) {
  const { pos: i, box: o } = e, a = s.maxPadding;
  if (!X(i)) {
    e.size && (s[i] -= e.size);
    const h = n[e.stack] || {
      size: 0,
      count: 1
    };
    h.size = Math.max(h.size, e.horizontal ? o.height : o.width), e.size = h.size / h.count, s[i] += e.size;
  }
  o.getPadding && Ta(a, o.getPadding());
  const r = Math.max(0, t.outerWidth - oo(a, s, "left", "right")), l = Math.max(0, t.outerHeight - oo(a, s, "top", "bottom")), c = r !== s.w, d = l !== s.h;
  return s.w = r, s.h = l, e.horizontal ? {
    same: c,
    other: d
  } : {
    same: d,
    other: c
  };
}
function ap(s) {
  const t = s.maxPadding;
  function e(n) {
    const i = Math.max(t[n] - s[n], 0);
    return s[n] += i, i;
  }
  s.y += e("top"), s.x += e("left"), e("right"), e("bottom");
}
function rp(s, t) {
  const e = t.maxPadding;
  function n(i) {
    const o = {
      left: 0,
      top: 0,
      right: 0,
      bottom: 0
    };
    return i.forEach((a) => {
      o[a] = Math.max(t[a], e[a]);
    }), o;
  }
  return n(s ? [
    "left",
    "right"
  ] : [
    "top",
    "bottom"
  ]);
}
function Je(s, t, e, n) {
  const i = [];
  let o, a, r, l, c, d;
  for (o = 0, a = s.length, c = 0; o < a; ++o) {
    r = s[o], l = r.box, l.update(r.width || t.w, r.height || t.h, rp(r.horizontal, t));
    const { same: h, other: f } = op(t, e, r, n);
    c |= h && i.length, d = d || f, l.fullSize || i.push(r);
  }
  return c && Je(i, t, e, n) || d;
}
function Cs(s, t, e, n, i) {
  s.top = e, s.left = t, s.right = t + n, s.bottom = e + i, s.width = n, s.height = i;
}
function ao(s, t, e, n) {
  const i = e.padding;
  let { x: o, y: a } = t;
  for (const r of s) {
    const l = r.box, c = n[r.stack] || {
      placed: 0,
      weight: 1
    }, d = r.stackWeight / c.weight || 1;
    if (r.horizontal) {
      const h = t.w * d, f = c.size || l.height;
      Bs(c.start) && (a = c.start), l.fullSize ? Cs(l, i.left, a, e.outerWidth - i.right - i.left, f) : Cs(l, t.left + c.placed, a, h, f), c.start = a, c.placed += h, a = l.bottom;
    } else {
      const h = t.h * d, f = c.size || l.width;
      Bs(c.start) && (o = c.start), l.fullSize ? Cs(l, o, i.top, f, e.outerHeight - i.bottom - i.top) : Cs(l, o, t.top + c.placed, f, h), c.start = o, c.placed += h, o = l.right;
    }
  }
  t.x = o, t.y = a;
}
var Rt = {
  addBox(s, t) {
    s.boxes || (s.boxes = []), t.fullSize = t.fullSize || !1, t.position = t.position || "top", t.weight = t.weight || 0, t._layers = t._layers || function() {
      return [
        {
          z: 0,
          draw(e) {
            t.draw(e);
          }
        }
      ];
    }, s.boxes.push(t);
  },
  removeBox(s, t) {
    const e = s.boxes ? s.boxes.indexOf(t) : -1;
    e !== -1 && s.boxes.splice(e, 1);
  },
  configure(s, t, e) {
    t.fullSize = e.fullSize, t.position = e.position, t.weight = e.weight;
  },
  update(s, t, e, n) {
    if (!s)
      return;
    const i = Pt(s.options.layout.padding), o = Math.max(t - i.width, 0), a = Math.max(e - i.height, 0), r = ip(s.boxes), l = r.vertical, c = r.horizontal;
    et(s.boxes, (m) => {
      typeof m.beforeLayout == "function" && m.beforeLayout();
    });
    const d = l.reduce((m, b) => b.box.options && b.box.options.display === !1 ? m : m + 1, 0) || 1, h = Object.freeze({
      outerWidth: t,
      outerHeight: e,
      padding: i,
      availableWidth: o,
      availableHeight: a,
      vBoxMaxWidth: o / 2 / d,
      hBoxMaxHeight: a / 2
    }), f = Object.assign({}, i);
    Ta(f, Pt(n));
    const g = Object.assign({
      maxPadding: f,
      w: o,
      h: a,
      x: i.left,
      y: i.top
    }, i), x = np(l.concat(c), h);
    Je(r.fullSize, g, h, x), Je(l, g, h, x), Je(c, g, h, x) && Je(l, g, h, x), ap(g), ao(r.leftAndTop, g, h, x), g.x += g.w, g.y += g.h, ao(r.rightAndBottom, g, h, x), s.chartArea = {
      left: g.left,
      top: g.top,
      right: g.left + g.w,
      bottom: g.top + g.h,
      height: g.h,
      width: g.w
    }, et(r.chartArea, (m) => {
      const b = m.box;
      Object.assign(b, s.chartArea), b.update(g.w, g.h, {
        left: 0,
        top: 0,
        right: 0,
        bottom: 0
      });
    });
  }
};
class Da {
  acquireContext(t, e) {
  }
  releaseContext(t) {
    return !1;
  }
  addEventListener(t, e, n) {
  }
  removeEventListener(t, e, n) {
  }
  getDevicePixelRatio() {
    return 1;
  }
  getMaximumSize(t, e, n, i) {
    return e = Math.max(0, e || t.width), n = n || t.height, {
      width: e,
      height: Math.max(0, i ? Math.floor(e / i) : n)
    };
  }
  isAttached(t) {
    return !0;
  }
  updateConfig(t) {
  }
}
class lp extends Da {
  acquireContext(t) {
    return t && t.getContext && t.getContext("2d") || null;
  }
  updateConfig(t) {
    t.options.animation = !1;
  }
}
const Rs = "$chartjs", cp = {
  touchstart: "mousedown",
  touchmove: "mousemove",
  touchend: "mouseup",
  pointerenter: "mouseenter",
  pointerdown: "mousedown",
  pointermove: "mousemove",
  pointerup: "mouseup",
  pointerleave: "mouseout",
  pointerout: "mouseout"
}, ro = (s) => s === null || s === "";
function dp(s, t) {
  const e = s.style, n = s.getAttribute("height"), i = s.getAttribute("width");
  if (s[Rs] = {
    initial: {
      height: n,
      width: i,
      style: {
        display: e.display,
        height: e.height,
        width: e.width
      }
    }
  }, e.display = e.display || "block", e.boxSizing = e.boxSizing || "border-box", ro(i)) {
    const o = Yi(s, "width");
    o !== void 0 && (s.width = o);
  }
  if (ro(n))
    if (s.style.height === "")
      s.height = s.width / (t || 2);
    else {
      const o = Yi(s, "height");
      o !== void 0 && (s.height = o);
    }
  return s;
}
const Oa = v0 ? {
  passive: !0
} : !1;
function up(s, t, e) {
  s && s.addEventListener(t, e, Oa);
}
function hp(s, t, e) {
  s && s.canvas && s.canvas.removeEventListener(t, e, Oa);
}
function fp(s, t) {
  const e = cp[s.type] || s.type, { x: n, y: i } = de(s, t);
  return {
    type: e,
    chart: t,
    native: s,
    x: n !== void 0 ? n : null,
    y: i !== void 0 ? i : null
  };
}
function Ws(s, t) {
  for (const e of s)
    if (e === t || e.contains(t))
      return !0;
}
function gp(s, t, e) {
  const n = s.canvas, i = new MutationObserver((o) => {
    let a = !1;
    for (const r of o)
      a = a || Ws(r.addedNodes, n), a = a && !Ws(r.removedNodes, n);
    a && e();
  });
  return i.observe(document, {
    childList: !0,
    subtree: !0
  }), i;
}
function pp(s, t, e) {
  const n = s.canvas, i = new MutationObserver((o) => {
    let a = !1;
    for (const r of o)
      a = a || Ws(r.removedNodes, n), a = a && !Ws(r.addedNodes, n);
    a && e();
  });
  return i.observe(document, {
    childList: !0,
    subtree: !0
  }), i;
}
const fs = /* @__PURE__ */ new Map();
let lo = 0;
function $a() {
  const s = window.devicePixelRatio;
  s !== lo && (lo = s, fs.forEach((t, e) => {
    e.currentDevicePixelRatio !== s && t();
  }));
}
function mp(s, t) {
  fs.size || window.addEventListener("resize", $a), fs.set(s, t);
}
function bp(s) {
  fs.delete(s), fs.size || window.removeEventListener("resize", $a);
}
function _p(s, t, e) {
  const n = s.canvas, i = n && Qn(n);
  if (!i)
    return;
  const o = da((r, l) => {
    const c = i.clientWidth;
    e(r, l), c < i.clientWidth && e();
  }, window), a = new ResizeObserver((r) => {
    const l = r[0], c = l.contentRect.width, d = l.contentRect.height;
    c === 0 && d === 0 || o(c, d);
  });
  return a.observe(i), mp(s, o), a;
}
function fn(s, t, e) {
  e && e.disconnect(), t === "resize" && bp(s);
}
function xp(s, t, e) {
  const n = s.canvas, i = da((o) => {
    s.ctx !== null && e(fp(o, s));
  }, s);
  return up(n, t, i), i;
}
class yp extends Da {
  acquireContext(t, e) {
    const n = t && t.getContext && t.getContext("2d");
    return n && n.canvas === t ? (dp(t, e), n) : null;
  }
  releaseContext(t) {
    const e = t.canvas;
    if (!e[Rs])
      return !1;
    const n = e[Rs].initial;
    [
      "height",
      "width"
    ].forEach((o) => {
      const a = n[o];
      ot(a) ? e.removeAttribute(o) : e.setAttribute(o, a);
    });
    const i = n.style || {};
    return Object.keys(i).forEach((o) => {
      e.style[o] = i[o];
    }), e.width = e.width, delete e[Rs], !0;
  }
  addEventListener(t, e, n) {
    this.removeEventListener(t, e);
    const i = t.$proxies || (t.$proxies = {}), a = {
      attach: gp,
      detach: pp,
      resize: _p
    }[e] || xp;
    i[e] = a(t, e, n);
  }
  removeEventListener(t, e) {
    const n = t.$proxies || (t.$proxies = {}), i = n[e];
    if (!i)
      return;
    ({
      attach: fn,
      detach: fn,
      resize: fn
    }[e] || hp)(t, e, i), n[e] = void 0;
  }
  getDevicePixelRatio() {
    return window.devicePixelRatio;
  }
  getMaximumSize(t, e, n, i) {
    return k0(t, e, n, i);
  }
  isAttached(t) {
    const e = t && Qn(t);
    return !!(e && e.isConnected);
  }
}
function kp(s) {
  return !Zn() || typeof OffscreenCanvas < "u" && s instanceof OffscreenCanvas ? lp : yp;
}
class Wt {
  constructor() {
    N(this, "x");
    N(this, "y");
    N(this, "active", !1);
    N(this, "options");
    N(this, "$animations");
  }
  tooltipPosition(t) {
    const { x: e, y: n } = this.getProps([
      "x",
      "y"
    ], t);
    return {
      x: e,
      y: n
    };
  }
  hasValue() {
    return cs(this.x) && cs(this.y);
  }
  getProps(t, e) {
    const n = this.$animations;
    if (!e || !n)
      return this;
    const i = {};
    return t.forEach((o) => {
      i[o] = n[o] && n[o].active() ? n[o]._to : this[o];
    }), i;
  }
}
N(Wt, "defaults", {}), N(Wt, "defaultRoutes");
function vp(s, t) {
  const e = s.options.ticks, n = wp(s), i = Math.min(e.maxTicksLimit || n, n), o = e.major.enabled ? Mp(t) : [], a = o.length, r = o[0], l = o[a - 1], c = [];
  if (a > i)
    return Cp(t, c, o, a / i), c;
  const d = Sp(o, t, i);
  if (a > 0) {
    let h, f;
    const g = a > 1 ? Math.round((l - r) / (a - 1)) : null;
    for (Ts(t, c, d, ot(g) ? 0 : r - g, r), h = 0, f = a - 1; h < f; h++)
      Ts(t, c, d, o[h], o[h + 1]);
    return Ts(t, c, d, l, ot(g) ? t.length : l + g), c;
  }
  return Ts(t, c, d), c;
}
function wp(s) {
  const t = s.options.offset, e = s._tickSize(), n = s._length / e + (t ? 0 : 1), i = s._maxLength / e;
  return Math.floor(Math.min(n, i));
}
function Sp(s, t, e) {
  const n = Tp(s), i = t.length / e;
  if (!n)
    return Math.max(i, 1);
  const o = _g(n);
  for (let a = 0, r = o.length - 1; a < r; a++) {
    const l = o[a];
    if (l > i)
      return l;
  }
  return Math.max(i, 1);
}
function Mp(s) {
  const t = [];
  let e, n;
  for (e = 0, n = s.length; e < n; e++)
    s[e].major && t.push(e);
  return t;
}
function Cp(s, t, e, n) {
  let i = 0, o = e[0], a;
  for (n = Math.ceil(n), a = 0; a < s.length; a++)
    a === o && (t.push(s[a]), i++, o = e[i * n]);
}
function Ts(s, t, e, n, i) {
  const o = Y(n, 0), a = Math.min(Y(i, s.length), s.length);
  let r = 0, l, c, d;
  for (e = Math.ceil(e), i && (l = i - n, e = l / Math.floor(l / e)), d = o; d < 0; )
    r++, d = Math.round(o + r * e);
  for (c = Math.max(o, 0); c < a; c++)
    c === d && (t.push(s[c]), r++, d = Math.round(o + r * e));
}
function Tp(s) {
  const t = s.length;
  let e, n;
  if (t < 2)
    return !1;
  for (n = s[0], e = 1; e < t; ++e)
    if (s[e] - s[e - 1] !== n)
      return !1;
  return n;
}
const Dp = (s) => s === "left" ? "right" : s === "right" ? "left" : s, co = (s, t, e) => t === "top" || t === "left" ? s[t] + e : s[t] - e, uo = (s, t) => Math.min(t || s, s);
function ho(s, t) {
  const e = [], n = s.length / t, i = s.length;
  let o = 0;
  for (; o < i; o += n)
    e.push(s[Math.floor(o)]);
  return e;
}
function Op(s, t, e) {
  const n = s.ticks.length, i = Math.min(t, n - 1), o = s._startPixel, a = s._endPixel, r = 1e-6;
  let l = s.getPixelForTick(i), c;
  if (!(e && (n === 1 ? c = Math.max(l - o, a - l) : t === 0 ? c = (s.getPixelForTick(1) - l) / 2 : c = (l - s.getPixelForTick(i - 1)) / 2, l += i < t ? c : -c, l < o - r || l > a + r)))
    return l;
}
function $p(s, t) {
  et(s, (e) => {
    const n = e.gc, i = n.length / 2;
    let o;
    if (i > t) {
      for (o = 0; o < i; ++o)
        delete e.data[n[o]];
      n.splice(0, i);
    }
  });
}
function Ue(s) {
  return s.drawTicks ? s.tickLength : 0;
}
function fo(s, t) {
  if (!s.display)
    return 0;
  const e = xt(s.font, t), n = Pt(s.padding);
  return (gt(s.text) ? s.text.length : 1) * e.lineHeight + n.height;
}
function zp(s, t) {
  return be(s, {
    scale: t,
    type: "scale"
  });
}
function Ap(s, t, e) {
  return be(s, {
    tick: e,
    index: t,
    type: "tick"
  });
}
function Rp(s, t, e) {
  let n = Kn(s);
  return (e && t !== "right" || !e && t === "right") && (n = Dp(n)), n;
}
function Pp(s, t, e, n) {
  const { top: i, left: o, bottom: a, right: r, chart: l } = s, { chartArea: c, scales: d } = l;
  let h = 0, f, g, x;
  const m = a - i, b = r - o;
  if (s.isHorizontal()) {
    if (g = bt(n, o, r), X(e)) {
      const y = Object.keys(e)[0], M = e[y];
      x = d[y].getPixelForValue(M) + m - t;
    } else e === "center" ? x = (c.bottom + c.top) / 2 + m - t : x = co(s, e, t);
    f = r - o;
  } else {
    if (X(e)) {
      const y = Object.keys(e)[0], M = e[y];
      g = d[y].getPixelForValue(M) - b + t;
    } else e === "center" ? g = (c.left + c.right) / 2 - b + t : g = co(s, e, t);
    x = bt(n, a, i), h = e === "left" ? -pt : pt;
  }
  return {
    titleX: g,
    titleY: x,
    maxWidth: f,
    rotation: h
  };
}
class Re extends Wt {
  constructor(t) {
    super(), this.id = t.id, this.type = t.type, this.options = void 0, this.ctx = t.ctx, this.chart = t.chart, this.top = void 0, this.bottom = void 0, this.left = void 0, this.right = void 0, this.width = void 0, this.height = void 0, this._margins = {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0
    }, this.maxWidth = void 0, this.maxHeight = void 0, this.paddingTop = void 0, this.paddingBottom = void 0, this.paddingLeft = void 0, this.paddingRight = void 0, this.axis = void 0, this.labelRotation = void 0, this.min = void 0, this.max = void 0, this._range = void 0, this.ticks = [], this._gridLineItems = null, this._labelItems = null, this._labelSizes = null, this._length = 0, this._maxLength = 0, this._longestTextCache = {}, this._startPixel = void 0, this._endPixel = void 0, this._reversePixels = !1, this._userMax = void 0, this._userMin = void 0, this._suggestedMax = void 0, this._suggestedMin = void 0, this._ticksLength = 0, this._borderValue = 0, this._cache = {}, this._dataLimitsCached = !1, this.$context = void 0;
  }
  init(t) {
    this.options = t.setContext(this.getContext()), this.axis = t.axis, this._userMin = this.parse(t.min), this._userMax = this.parse(t.max), this._suggestedMin = this.parse(t.suggestedMin), this._suggestedMax = this.parse(t.suggestedMax);
  }
  parse(t, e) {
    return t;
  }
  getUserBounds() {
    let { _userMin: t, _userMax: e, _suggestedMin: n, _suggestedMax: i } = this;
    return t = Ft(t, Number.POSITIVE_INFINITY), e = Ft(e, Number.NEGATIVE_INFINITY), n = Ft(n, Number.POSITIVE_INFINITY), i = Ft(i, Number.NEGATIVE_INFINITY), {
      min: Ft(t, n),
      max: Ft(e, i),
      minDefined: yt(t),
      maxDefined: yt(e)
    };
  }
  getMinMax(t) {
    let { min: e, max: n, minDefined: i, maxDefined: o } = this.getUserBounds(), a;
    if (i && o)
      return {
        min: e,
        max: n
      };
    const r = this.getMatchingVisibleMetas();
    for (let l = 0, c = r.length; l < c; ++l)
      a = r[l].controller.getMinMax(this, t), i || (e = Math.min(e, a.min)), o || (n = Math.max(n, a.max));
    return e = o && e > n ? n : e, n = i && e > n ? e : n, {
      min: Ft(e, Ft(n, e)),
      max: Ft(n, Ft(e, n))
    };
  }
  getPadding() {
    return {
      left: this.paddingLeft || 0,
      top: this.paddingTop || 0,
      right: this.paddingRight || 0,
      bottom: this.paddingBottom || 0
    };
  }
  getTicks() {
    return this.ticks;
  }
  getLabels() {
    const t = this.chart.data;
    return this.options.labels || (this.isHorizontal() ? t.xLabels : t.yLabels) || t.labels || [];
  }
  getLabelItems(t = this.chart.chartArea) {
    return this._labelItems || (this._labelItems = this._computeLabelItems(t));
  }
  beforeLayout() {
    this._cache = {}, this._dataLimitsCached = !1;
  }
  beforeUpdate() {
    at(this.options.beforeUpdate, [
      this
    ]);
  }
  update(t, e, n) {
    const { beginAtZero: i, grace: o, ticks: a } = this.options, r = a.sampleSize;
    this.beforeUpdate(), this.maxWidth = t, this.maxHeight = e, this._margins = n = Object.assign({
      left: 0,
      right: 0,
      top: 0,
      bottom: 0
    }, n), this.ticks = null, this._labelSizes = null, this._gridLineItems = null, this._labelItems = null, this.beforeSetDimensions(), this.setDimensions(), this.afterSetDimensions(), this._maxLength = this.isHorizontal() ? this.width + n.left + n.right : this.height + n.top + n.bottom, this._dataLimitsCached || (this.beforeDataLimits(), this.determineDataLimits(), this.afterDataLimits(), this._range = Qg(this, o, i), this._dataLimitsCached = !0), this.beforeBuildTicks(), this.ticks = this.buildTicks() || [], this.afterBuildTicks();
    const l = r < this.ticks.length;
    this._convertTicksToLabels(l ? ho(this.ticks, r) : this.ticks), this.configure(), this.beforeCalculateLabelRotation(), this.calculateLabelRotation(), this.afterCalculateLabelRotation(), a.display && (a.autoSkip || a.source === "auto") && (this.ticks = vp(this, this.ticks), this._labelSizes = null, this.afterAutoSkip()), l && this._convertTicksToLabels(this.ticks), this.beforeFit(), this.fit(), this.afterFit(), this.afterUpdate();
  }
  configure() {
    let t = this.options.reverse, e, n;
    this.isHorizontal() ? (e = this.left, n = this.right) : (e = this.top, n = this.bottom, t = !t), this._startPixel = e, this._endPixel = n, this._reversePixels = t, this._length = n - e, this._alignToPixels = this.options.alignToPixels;
  }
  afterUpdate() {
    at(this.options.afterUpdate, [
      this
    ]);
  }
  beforeSetDimensions() {
    at(this.options.beforeSetDimensions, [
      this
    ]);
  }
  setDimensions() {
    this.isHorizontal() ? (this.width = this.maxWidth, this.left = 0, this.right = this.width) : (this.height = this.maxHeight, this.top = 0, this.bottom = this.height), this.paddingLeft = 0, this.paddingTop = 0, this.paddingRight = 0, this.paddingBottom = 0;
  }
  afterSetDimensions() {
    at(this.options.afterSetDimensions, [
      this
    ]);
  }
  _callHooks(t) {
    this.chart.notifyPlugins(t, this.getContext()), at(this.options[t], [
      this
    ]);
  }
  beforeDataLimits() {
    this._callHooks("beforeDataLimits");
  }
  determineDataLimits() {
  }
  afterDataLimits() {
    this._callHooks("afterDataLimits");
  }
  beforeBuildTicks() {
    this._callHooks("beforeBuildTicks");
  }
  buildTicks() {
    return [];
  }
  afterBuildTicks() {
    this._callHooks("afterBuildTicks");
  }
  beforeTickToLabelConversion() {
    at(this.options.beforeTickToLabelConversion, [
      this
    ]);
  }
  generateTickLabels(t) {
    const e = this.options.ticks;
    let n, i, o;
    for (n = 0, i = t.length; n < i; n++)
      o = t[n], o.label = at(e.callback, [
        o.value,
        n,
        t
      ], this);
  }
  afterTickToLabelConversion() {
    at(this.options.afterTickToLabelConversion, [
      this
    ]);
  }
  beforeCalculateLabelRotation() {
    at(this.options.beforeCalculateLabelRotation, [
      this
    ]);
  }
  calculateLabelRotation() {
    const t = this.options, e = t.ticks, n = uo(this.ticks.length, t.ticks.maxTicksLimit), i = e.minRotation || 0, o = e.maxRotation;
    let a = i, r, l, c;
    if (!this._isVisible() || !e.display || i >= o || n <= 1 || !this.isHorizontal()) {
      this.labelRotation = i;
      return;
    }
    const d = this._getLabelSizes(), h = d.widest.width, f = d.highest.height, g = St(this.chart.width - h, 0, this.maxWidth);
    r = t.offset ? this.maxWidth / n : g / (n - 1), h + 6 > r && (r = g / (n - (t.offset ? 0.5 : 1)), l = this.maxHeight - Ue(t.grid) - e.padding - fo(t.title, this.chart.options.font), c = Math.sqrt(h * h + f * f), a = vg(Math.min(Math.asin(St((d.highest.height + 6) / r, -1, 1)), Math.asin(St(l / c, -1, 1)) - Math.asin(St(f / c, -1, 1)))), a = Math.max(i, Math.min(o, a))), this.labelRotation = a;
  }
  afterCalculateLabelRotation() {
    at(this.options.afterCalculateLabelRotation, [
      this
    ]);
  }
  afterAutoSkip() {
  }
  beforeFit() {
    at(this.options.beforeFit, [
      this
    ]);
  }
  fit() {
    const t = {
      width: 0,
      height: 0
    }, { chart: e, options: { ticks: n, title: i, grid: o } } = this, a = this._isVisible(), r = this.isHorizontal();
    if (a) {
      const l = fo(i, e.options.font);
      if (r ? (t.width = this.maxWidth, t.height = Ue(o) + l) : (t.height = this.maxHeight, t.width = Ue(o) + l), n.display && this.ticks.length) {
        const { first: c, last: d, widest: h, highest: f } = this._getLabelSizes(), g = n.padding * 2, x = Yt(this.labelRotation), m = Math.cos(x), b = Math.sin(x);
        if (r) {
          const y = n.mirror ? 0 : b * h.width + m * f.height;
          t.height = Math.min(this.maxHeight, t.height + y + g);
        } else {
          const y = n.mirror ? 0 : m * h.width + b * f.height;
          t.width = Math.min(this.maxWidth, t.width + y + g);
        }
        this._calculatePadding(c, d, b, m);
      }
    }
    this._handleMargins(), r ? (this.width = this._length = e.width - this._margins.left - this._margins.right, this.height = t.height) : (this.width = t.width, this.height = this._length = e.height - this._margins.top - this._margins.bottom);
  }
  _calculatePadding(t, e, n, i) {
    const { ticks: { align: o, padding: a }, position: r } = this.options, l = this.labelRotation !== 0, c = r !== "top" && this.axis === "x";
    if (this.isHorizontal()) {
      const d = this.getPixelForTick(0) - this.left, h = this.right - this.getPixelForTick(this.ticks.length - 1);
      let f = 0, g = 0;
      l ? c ? (f = i * t.width, g = n * e.height) : (f = n * t.height, g = i * e.width) : o === "start" ? g = e.width : o === "end" ? f = t.width : o !== "inner" && (f = t.width / 2, g = e.width / 2), this.paddingLeft = Math.max((f - d + a) * this.width / (this.width - d), 0), this.paddingRight = Math.max((g - h + a) * this.width / (this.width - h), 0);
    } else {
      let d = e.height / 2, h = t.height / 2;
      o === "start" ? (d = 0, h = t.height) : o === "end" && (d = e.height, h = 0), this.paddingTop = d + a, this.paddingBottom = h + a;
    }
  }
  _handleMargins() {
    this._margins && (this._margins.left = Math.max(this.paddingLeft, this._margins.left), this._margins.top = Math.max(this.paddingTop, this._margins.top), this._margins.right = Math.max(this.paddingRight, this._margins.right), this._margins.bottom = Math.max(this.paddingBottom, this._margins.bottom));
  }
  afterFit() {
    at(this.options.afterFit, [
      this
    ]);
  }
  isHorizontal() {
    const { axis: t, position: e } = this.options;
    return e === "top" || e === "bottom" || t === "x";
  }
  isFullSize() {
    return this.options.fullSize;
  }
  _convertTicksToLabels(t) {
    this.beforeTickToLabelConversion(), this.generateTickLabels(t);
    let e, n;
    for (e = 0, n = t.length; e < n; e++)
      ot(t[e].label) && (t.splice(e, 1), n--, e--);
    this.afterTickToLabelConversion();
  }
  _getLabelSizes() {
    let t = this._labelSizes;
    if (!t) {
      const e = this.options.ticks.sampleSize;
      let n = this.ticks;
      e < n.length && (n = ho(n, e)), this._labelSizes = t = this._computeLabelSizes(n, n.length, this.options.ticks.maxTicksLimit);
    }
    return t;
  }
  _computeLabelSizes(t, e, n) {
    const { ctx: i, _longestTextCache: o } = this, a = [], r = [], l = Math.floor(e / uo(e, n));
    let c = 0, d = 0, h, f, g, x, m, b, y, M, w, O, D;
    for (h = 0; h < e; h += l) {
      if (x = t[h].label, m = this._resolveTickFontOptions(h), i.font = b = m.string, y = o[b] = o[b] || {
        data: {},
        gc: []
      }, M = m.lineHeight, w = O = 0, !ot(x) && !gt(x))
        w = Wi(i, y.data, y.gc, w, x), O = M;
      else if (gt(x))
        for (f = 0, g = x.length; f < g; ++f)
          D = x[f], !ot(D) && !gt(D) && (w = Wi(i, y.data, y.gc, w, D), O += M);
      a.push(w), r.push(O), c = Math.max(w, c), d = Math.max(O, d);
    }
    $p(o, e);
    const L = a.indexOf(c), E = r.indexOf(d), T = (k) => ({
      width: a[k] || 0,
      height: r[k] || 0
    });
    return {
      first: T(0),
      last: T(e - 1),
      widest: T(L),
      highest: T(E),
      widths: a,
      heights: r
    };
  }
  getLabelForValue(t) {
    return t;
  }
  getPixelForValue(t, e) {
    return NaN;
  }
  getValueForPixel(t) {
  }
  getPixelForTick(t) {
    const e = this.ticks;
    return t < 0 || t > e.length - 1 ? null : this.getPixelForValue(e[t].value);
  }
  getPixelForDecimal(t) {
    this._reversePixels && (t = 1 - t);
    const e = this._startPixel + t * this._length;
    return Sg(this._alignToPixels ? le(this.chart, e, 0) : e);
  }
  getDecimalForPixel(t) {
    const e = (t - this._startPixel) / this._length;
    return this._reversePixels ? 1 - e : e;
  }
  getBasePixel() {
    return this.getPixelForValue(this.getBaseValue());
  }
  getBaseValue() {
    const { min: t, max: e } = this;
    return t < 0 && e < 0 ? e : t > 0 && e > 0 ? t : 0;
  }
  getContext(t) {
    const e = this.ticks || [];
    if (t >= 0 && t < e.length) {
      const n = e[t];
      return n.$context || (n.$context = Ap(this.getContext(), t, n));
    }
    return this.$context || (this.$context = zp(this.chart.getContext(), this));
  }
  _tickSize() {
    const t = this.options.ticks, e = Yt(this.labelRotation), n = Math.abs(Math.cos(e)), i = Math.abs(Math.sin(e)), o = this._getLabelSizes(), a = t.autoSkipPadding || 0, r = o ? o.widest.width + a : 0, l = o ? o.highest.height + a : 0;
    return this.isHorizontal() ? l * n > r * i ? r / n : l / i : l * i < r * n ? l / n : r / i;
  }
  _isVisible() {
    const t = this.options.display;
    return t !== "auto" ? !!t : this.getMatchingVisibleMetas().length > 0;
  }
  _computeGridLineItems(t) {
    const e = this.axis, n = this.chart, i = this.options, { grid: o, position: a, border: r } = i, l = o.offset, c = this.isHorizontal(), h = this.ticks.length + (l ? 1 : 0), f = Ue(o), g = [], x = r.setContext(this.getContext()), m = x.display ? x.width : 0, b = m / 2, y = function(G) {
      return le(n, G, m);
    };
    let M, w, O, D, L, E, T, k, z, P, W, F;
    if (a === "top")
      M = y(this.bottom), E = this.bottom - f, k = M - b, P = y(t.top) + b, F = t.bottom;
    else if (a === "bottom")
      M = y(this.top), P = t.top, F = y(t.bottom) - b, E = M + b, k = this.top + f;
    else if (a === "left")
      M = y(this.right), L = this.right - f, T = M - b, z = y(t.left) + b, W = t.right;
    else if (a === "right")
      M = y(this.left), z = t.left, W = y(t.right) - b, L = M + b, T = this.left + f;
    else if (e === "x") {
      if (a === "center")
        M = y((t.top + t.bottom) / 2 + 0.5);
      else if (X(a)) {
        const G = Object.keys(a)[0], J = a[G];
        M = y(this.chart.scales[G].getPixelForValue(J));
      }
      P = t.top, F = t.bottom, E = M + b, k = E + f;
    } else if (e === "y") {
      if (a === "center")
        M = y((t.left + t.right) / 2);
      else if (X(a)) {
        const G = Object.keys(a)[0], J = a[G];
        M = y(this.chart.scales[G].getPixelForValue(J));
      }
      L = M - b, T = L - f, z = t.left, W = t.right;
    }
    const nt = Y(i.ticks.maxTicksLimit, h), U = Math.max(1, Math.ceil(h / nt));
    for (w = 0; w < h; w += U) {
      const G = this.getContext(w), J = o.setContext(G), mt = r.setContext(G), dt = J.lineWidth, Lt = J.color, qt = mt.dash || [], It = mt.dashOffset, B = J.tickWidth, j = J.tickColor, ct = J.tickBorderDash || [], ut = J.tickBorderDashOffset;
      O = Op(this, w, l), O !== void 0 && (D = le(n, O, dt), c ? L = T = z = W = D : E = k = P = F = D, g.push({
        tx1: L,
        ty1: E,
        tx2: T,
        ty2: k,
        x1: z,
        y1: P,
        x2: W,
        y2: F,
        width: dt,
        color: Lt,
        borderDash: qt,
        borderDashOffset: It,
        tickWidth: B,
        tickColor: j,
        tickBorderDash: ct,
        tickBorderDashOffset: ut
      }));
    }
    return this._ticksLength = h, this._borderValue = M, g;
  }
  _computeLabelItems(t) {
    const e = this.axis, n = this.options, { position: i, ticks: o } = n, a = this.isHorizontal(), r = this.ticks, { align: l, crossAlign: c, padding: d, mirror: h } = o, f = Ue(n.grid), g = f + d, x = h ? -d : g, m = -Yt(this.labelRotation), b = [];
    let y, M, w, O, D, L, E, T, k, z, P, W, F = "middle";
    if (i === "top")
      L = this.bottom - x, E = this._getXAxisLabelAlignment();
    else if (i === "bottom")
      L = this.top + x, E = this._getXAxisLabelAlignment();
    else if (i === "left") {
      const U = this._getYAxisLabelAlignment(f);
      E = U.textAlign, D = U.x;
    } else if (i === "right") {
      const U = this._getYAxisLabelAlignment(f);
      E = U.textAlign, D = U.x;
    } else if (e === "x") {
      if (i === "center")
        L = (t.top + t.bottom) / 2 + g;
      else if (X(i)) {
        const U = Object.keys(i)[0], G = i[U];
        L = this.chart.scales[U].getPixelForValue(G) + g;
      }
      E = this._getXAxisLabelAlignment();
    } else if (e === "y") {
      if (i === "center")
        D = (t.left + t.right) / 2 - g;
      else if (X(i)) {
        const U = Object.keys(i)[0], G = i[U];
        D = this.chart.scales[U].getPixelForValue(G);
      }
      E = this._getYAxisLabelAlignment(f).textAlign;
    }
    e === "y" && (l === "start" ? F = "top" : l === "end" && (F = "bottom"));
    const nt = this._getLabelSizes();
    for (y = 0, M = r.length; y < M; ++y) {
      w = r[y], O = w.label;
      const U = o.setContext(this.getContext(y));
      T = this.getPixelForTick(y) + o.labelOffset, k = this._resolveTickFontOptions(y), z = k.lineHeight, P = gt(O) ? O.length : 1;
      const G = P / 2, J = U.color, mt = U.textStrokeColor, dt = U.textStrokeWidth;
      let Lt = E;
      a ? (D = T, E === "inner" && (y === M - 1 ? Lt = this.options.reverse ? "left" : "right" : y === 0 ? Lt = this.options.reverse ? "right" : "left" : Lt = "center"), i === "top" ? c === "near" || m !== 0 ? W = -P * z + z / 2 : c === "center" ? W = -nt.highest.height / 2 - G * z + z : W = -nt.highest.height + z / 2 : c === "near" || m !== 0 ? W = z / 2 : c === "center" ? W = nt.highest.height / 2 - G * z : W = nt.highest.height - P * z, h && (W *= -1), m !== 0 && !U.showLabelBackdrop && (D += z / 2 * Math.sin(m))) : (L = T, W = (1 - P) * z / 2);
      let qt;
      if (U.showLabelBackdrop) {
        const It = Pt(U.backdropPadding), B = nt.heights[y], j = nt.widths[y];
        let ct = W - It.top, ut = 0 - It.left;
        switch (F) {
          case "middle":
            ct -= B / 2;
            break;
          case "bottom":
            ct -= B;
            break;
        }
        switch (E) {
          case "center":
            ut -= j / 2;
            break;
          case "right":
            ut -= j;
            break;
          case "inner":
            y === M - 1 ? ut -= j : y > 0 && (ut -= j / 2);
            break;
        }
        qt = {
          left: ut,
          top: ct,
          width: j + It.width,
          height: B + It.height,
          color: U.backdropColor
        };
      }
      b.push({
        label: O,
        font: k,
        textOffset: W,
        options: {
          rotation: m,
          color: J,
          strokeColor: mt,
          strokeWidth: dt,
          textAlign: Lt,
          textBaseline: F,
          translation: [
            D,
            L
          ],
          backdrop: qt
        }
      });
    }
    return b;
  }
  _getXAxisLabelAlignment() {
    const { position: t, ticks: e } = this.options;
    if (-Yt(this.labelRotation))
      return t === "top" ? "left" : "right";
    let i = "center";
    return e.align === "start" ? i = "left" : e.align === "end" ? i = "right" : e.align === "inner" && (i = "inner"), i;
  }
  _getYAxisLabelAlignment(t) {
    const { position: e, ticks: { crossAlign: n, mirror: i, padding: o } } = this.options, a = this._getLabelSizes(), r = t + o, l = a.widest.width;
    let c, d;
    return e === "left" ? i ? (d = this.right + o, n === "near" ? c = "left" : n === "center" ? (c = "center", d += l / 2) : (c = "right", d += l)) : (d = this.right - r, n === "near" ? c = "right" : n === "center" ? (c = "center", d -= l / 2) : (c = "left", d = this.left)) : e === "right" ? i ? (d = this.left + o, n === "near" ? c = "right" : n === "center" ? (c = "center", d -= l / 2) : (c = "left", d -= l)) : (d = this.left + r, n === "near" ? c = "left" : n === "center" ? (c = "center", d += l / 2) : (c = "right", d = this.right)) : c = "right", {
      textAlign: c,
      x: d
    };
  }
  _computeLabelArea() {
    if (this.options.ticks.mirror)
      return;
    const t = this.chart, e = this.options.position;
    if (e === "left" || e === "right")
      return {
        top: 0,
        left: this.left,
        bottom: t.height,
        right: this.right
      };
    if (e === "top" || e === "bottom")
      return {
        top: this.top,
        left: 0,
        bottom: this.bottom,
        right: t.width
      };
  }
  drawBackground() {
    const { ctx: t, options: { backgroundColor: e }, left: n, top: i, width: o, height: a } = this;
    e && (t.save(), t.fillStyle = e, t.fillRect(n, i, o, a), t.restore());
  }
  getLineWidthForValue(t) {
    const e = this.options.grid;
    if (!this._isVisible() || !e.display)
      return 0;
    const i = this.ticks.findIndex((o) => o.value === t);
    return i >= 0 ? e.setContext(this.getContext(i)).lineWidth : 0;
  }
  drawGrid(t) {
    const e = this.options.grid, n = this.ctx, i = this._gridLineItems || (this._gridLineItems = this._computeGridLineItems(t));
    let o, a;
    const r = (l, c, d) => {
      !d.width || !d.color || (n.save(), n.lineWidth = d.width, n.strokeStyle = d.color, n.setLineDash(d.borderDash || []), n.lineDashOffset = d.borderDashOffset, n.beginPath(), n.moveTo(l.x, l.y), n.lineTo(c.x, c.y), n.stroke(), n.restore());
    };
    if (e.display)
      for (o = 0, a = i.length; o < a; ++o) {
        const l = i[o];
        e.drawOnChartArea && r({
          x: l.x1,
          y: l.y1
        }, {
          x: l.x2,
          y: l.y2
        }, l), e.drawTicks && r({
          x: l.tx1,
          y: l.ty1
        }, {
          x: l.tx2,
          y: l.ty2
        }, {
          color: l.tickColor,
          width: l.tickWidth,
          borderDash: l.tickBorderDash,
          borderDashOffset: l.tickBorderDashOffset
        });
      }
  }
  drawBorder() {
    const { chart: t, ctx: e, options: { border: n, grid: i } } = this, o = n.setContext(this.getContext()), a = n.display ? o.width : 0;
    if (!a)
      return;
    const r = i.setContext(this.getContext(0)).lineWidth, l = this._borderValue;
    let c, d, h, f;
    this.isHorizontal() ? (c = le(t, this.left, a) - a / 2, d = le(t, this.right, r) + r / 2, h = f = l) : (h = le(t, this.top, a) - a / 2, f = le(t, this.bottom, r) + r / 2, c = d = l), e.save(), e.lineWidth = o.width, e.strokeStyle = o.color, e.beginPath(), e.moveTo(c, h), e.lineTo(d, f), e.stroke(), e.restore();
  }
  drawLabels(t) {
    if (!this.options.ticks.display)
      return;
    const n = this.ctx, i = this._computeLabelArea();
    i && Ys(n, i);
    const o = this.getLabelItems(t);
    for (const a of o) {
      const r = a.options, l = a.font, c = a.label, d = a.textOffset;
      hs(n, c, 0, d, l, r);
    }
    i && qs(n);
  }
  drawTitle() {
    const { ctx: t, options: { position: e, title: n, reverse: i } } = this;
    if (!n.display)
      return;
    const o = xt(n.font), a = Pt(n.padding), r = n.align;
    let l = o.lineHeight / 2;
    e === "bottom" || e === "center" || X(e) ? (l += a.bottom, gt(n.text) && (l += o.lineHeight * (n.text.length - 1))) : l += a.top;
    const { titleX: c, titleY: d, maxWidth: h, rotation: f } = Pp(this, l, e, r);
    hs(t, n.text, 0, 0, o, {
      color: n.color,
      maxWidth: h,
      rotation: f,
      textAlign: Rp(r, e, i),
      textBaseline: "middle",
      translation: [
        c,
        d
      ]
    });
  }
  draw(t) {
    this._isVisible() && (this.drawBackground(), this.drawGrid(t), this.drawBorder(), this.drawTitle(), this.drawLabels(t));
  }
  _layers() {
    const t = this.options, e = t.ticks && t.ticks.z || 0, n = Y(t.grid && t.grid.z, -1), i = Y(t.border && t.border.z, 0);
    return !this._isVisible() || this.draw !== Re.prototype.draw ? [
      {
        z: e,
        draw: (o) => {
          this.draw(o);
        }
      }
    ] : [
      {
        z: n,
        draw: (o) => {
          this.drawBackground(), this.drawGrid(o), this.drawTitle();
        }
      },
      {
        z: i,
        draw: () => {
          this.drawBorder();
        }
      },
      {
        z: e,
        draw: (o) => {
          this.drawLabels(o);
        }
      }
    ];
  }
  getMatchingVisibleMetas(t) {
    const e = this.chart.getSortedVisibleDatasetMetas(), n = this.axis + "AxisID", i = [];
    let o, a;
    for (o = 0, a = e.length; o < a; ++o) {
      const r = e[o];
      r[n] === this.id && (!t || r.type === t) && i.push(r);
    }
    return i;
  }
  _resolveTickFontOptions(t) {
    const e = this.options.ticks.setContext(this.getContext(t));
    return xt(e.font);
  }
  _maxDigits() {
    const t = this._resolveTickFontOptions(0).lineHeight;
    return (this.isHorizontal() ? this.width : this.height) / t;
  }
}
class Ds {
  constructor(t, e, n) {
    this.type = t, this.scope = e, this.override = n, this.items = /* @__PURE__ */ Object.create(null);
  }
  isForType(t) {
    return Object.prototype.isPrototypeOf.call(this.type.prototype, t.prototype);
  }
  register(t) {
    const e = Object.getPrototypeOf(t);
    let n;
    Ep(e) && (n = this.register(e));
    const i = this.items, o = t.id, a = this.scope + "." + o;
    if (!o)
      throw new Error("class does not have id: " + t);
    return o in i || (i[o] = t, Lp(t, a, n), this.override && ht.override(t.id, t.overrides)), a;
  }
  get(t) {
    return this.items[t];
  }
  unregister(t) {
    const e = this.items, n = t.id, i = this.scope;
    n in e && delete e[n], i && n in ht[i] && (delete ht[i][n], this.override && delete me[n]);
  }
}
function Lp(s, t, e) {
  const n = rs(/* @__PURE__ */ Object.create(null), [
    e ? ht.get(e) : {},
    ht.get(t),
    s.defaults
  ]);
  ht.set(t, n), s.defaultRoutes && Ip(t, s.defaultRoutes), s.descriptors && ht.describe(t, s.descriptors);
}
function Ip(s, t) {
  Object.keys(t).forEach((e) => {
    const n = e.split("."), i = n.pop(), o = [
      s
    ].concat(n).join("."), a = t[e].split("."), r = a.pop(), l = a.join(".");
    ht.route(o, i, l, r);
  });
}
function Ep(s) {
  return "id" in s && "defaults" in s;
}
class Fp {
  constructor() {
    this.controllers = new Ds(De, "datasets", !0), this.elements = new Ds(Wt, "elements"), this.plugins = new Ds(Object, "plugins"), this.scales = new Ds(Re, "scales"), this._typedRegistries = [
      this.controllers,
      this.scales,
      this.elements
    ];
  }
  add(...t) {
    this._each("register", t);
  }
  remove(...t) {
    this._each("unregister", t);
  }
  addControllers(...t) {
    this._each("register", t, this.controllers);
  }
  addElements(...t) {
    this._each("register", t, this.elements);
  }
  addPlugins(...t) {
    this._each("register", t, this.plugins);
  }
  addScales(...t) {
    this._each("register", t, this.scales);
  }
  getController(t) {
    return this._get(t, this.controllers, "controller");
  }
  getElement(t) {
    return this._get(t, this.elements, "element");
  }
  getPlugin(t) {
    return this._get(t, this.plugins, "plugin");
  }
  getScale(t) {
    return this._get(t, this.scales, "scale");
  }
  removeControllers(...t) {
    this._each("unregister", t, this.controllers);
  }
  removeElements(...t) {
    this._each("unregister", t, this.elements);
  }
  removePlugins(...t) {
    this._each("unregister", t, this.plugins);
  }
  removeScales(...t) {
    this._each("unregister", t, this.scales);
  }
  _each(t, e, n) {
    [
      ...e
    ].forEach((i) => {
      const o = n || this._getRegistryForType(i);
      n || o.isForType(i) || o === this.plugins && i.id ? this._exec(t, o, i) : et(i, (a) => {
        const r = n || this._getRegistryForType(a);
        this._exec(t, r, a);
      });
    });
  }
  _exec(t, e, n) {
    const i = Nn(t);
    at(n["before" + i], [], n), e[t](n), at(n["after" + i], [], n);
  }
  _getRegistryForType(t) {
    for (let e = 0; e < this._typedRegistries.length; e++) {
      const n = this._typedRegistries[e];
      if (n.isForType(t))
        return n;
    }
    return this.plugins;
  }
  _get(t, e, n) {
    const i = e.get(t);
    if (i === void 0)
      throw new Error('"' + t + '" is not a registered ' + n + ".");
    return i;
  }
}
var jt = /* @__PURE__ */ new Fp();
class Bp {
  constructor() {
    this._init = void 0;
  }
  notify(t, e, n, i) {
    if (e === "beforeInit" && (this._init = this._createDescriptors(t, !0), this._notify(this._init, t, "install")), this._init === void 0)
      return;
    const o = i ? this._descriptors(t).filter(i) : this._descriptors(t), a = this._notify(o, t, e, n);
    return e === "afterDestroy" && (this._notify(o, t, "stop"), this._notify(this._init, t, "uninstall"), this._init = void 0), a;
  }
  _notify(t, e, n, i) {
    i = i || {};
    for (const o of t) {
      const a = o.plugin, r = a[n], l = [
        e,
        i,
        o.options
      ];
      if (at(r, l, a) === !1 && i.cancelable)
        return !1;
    }
    return !0;
  }
  invalidate() {
    ot(this._cache) || (this._oldCache = this._cache, this._cache = void 0);
  }
  _descriptors(t) {
    if (this._cache)
      return this._cache;
    const e = this._cache = this._createDescriptors(t);
    return this._notifyStateChanges(t), e;
  }
  _createDescriptors(t, e) {
    const n = t && t.config, i = Y(n.options && n.options.plugins, {}), o = jp(n);
    return i === !1 && !e ? [] : Wp(t, o, i, e);
  }
  _notifyStateChanges(t) {
    const e = this._oldCache || [], n = this._cache, i = (o, a) => o.filter((r) => !a.some((l) => r.plugin.id === l.plugin.id));
    this._notify(i(e, n), t, "stop"), this._notify(i(n, e), t, "start");
  }
}
function jp(s) {
  const t = {}, e = [], n = Object.keys(jt.plugins.items);
  for (let o = 0; o < n.length; o++)
    e.push(jt.getPlugin(n[o]));
  const i = s.plugins || [];
  for (let o = 0; o < i.length; o++) {
    const a = i[o];
    e.indexOf(a) === -1 && (e.push(a), t[a.id] = !0);
  }
  return {
    plugins: e,
    localIds: t
  };
}
function Hp(s, t) {
  return !t && s === !1 ? null : s === !0 ? {} : s;
}
function Wp(s, { plugins: t, localIds: e }, n, i) {
  const o = [], a = s.getContext();
  for (const r of t) {
    const l = r.id, c = Hp(n[l], i);
    c !== null && o.push({
      plugin: r,
      options: Np(s.config, {
        plugin: r,
        local: e[l]
      }, c, a)
    });
  }
  return o;
}
function Np(s, { plugin: t, local: e }, n, i) {
  const o = s.pluginScopeKeys(t), a = s.getOptionScopes(n, o);
  return e && t.defaults && a.push(t.defaults), s.createResolver(a, i, [
    ""
  ], {
    scriptable: !1,
    indexable: !1,
    allKeys: !0
  });
}
function wn(s, t) {
  const e = ht.datasets[s] || {};
  return ((t.datasets || {})[s] || {}).indexAxis || t.indexAxis || e.indexAxis || "x";
}
function Vp(s, t) {
  let e = s;
  return s === "_index_" ? e = t : s === "_value_" && (e = t === "x" ? "y" : "x"), e;
}
function Kp(s, t) {
  return s === t ? "_index_" : "_value_";
}
function go(s) {
  if (s === "x" || s === "y" || s === "r")
    return s;
}
function Up(s) {
  if (s === "top" || s === "bottom")
    return "x";
  if (s === "left" || s === "right")
    return "y";
}
function Sn(s, ...t) {
  if (go(s))
    return s;
  for (const e of t) {
    const n = e.axis || Up(e.position) || s.length > 1 && go(s[0].toLowerCase());
    if (n)
      return n;
  }
  throw new Error(`Cannot determine type of '${s}' axis. Please provide 'axis' or 'position' option.`);
}
function po(s, t, e) {
  if (e[t + "AxisID"] === s)
    return {
      axis: t
    };
}
function Yp(s, t) {
  if (t.data && t.data.datasets) {
    const e = t.data.datasets.filter((n) => n.xAxisID === s || n.yAxisID === s);
    if (e.length)
      return po(s, "x", e[0]) || po(s, "y", e[0]);
  }
  return {};
}
function qp(s, t) {
  const e = me[s.type] || {
    scales: {}
  }, n = t.scales || {}, i = wn(s.type, t), o = /* @__PURE__ */ Object.create(null);
  return Object.keys(n).forEach((a) => {
    const r = n[a];
    if (!X(r))
      return console.error(`Invalid scale configuration for scale: ${a}`);
    if (r._proxy)
      return console.warn(`Ignoring resolver passed as options for scale: ${a}`);
    const l = Sn(a, r, Yp(a, s), ht.scales[r.type]), c = Kp(l, i), d = e.scales || {};
    o[a] = ts(/* @__PURE__ */ Object.create(null), [
      {
        axis: l
      },
      r,
      d[l],
      d[c]
    ]);
  }), s.data.datasets.forEach((a) => {
    const r = a.type || s.type, l = a.indexAxis || wn(r, t), d = (me[r] || {}).scales || {};
    Object.keys(d).forEach((h) => {
      const f = Vp(h, l), g = a[f + "AxisID"] || f;
      o[g] = o[g] || /* @__PURE__ */ Object.create(null), ts(o[g], [
        {
          axis: f
        },
        n[g],
        d[h]
      ]);
    });
  }), Object.keys(o).forEach((a) => {
    const r = o[a];
    ts(r, [
      ht.scales[r.type],
      ht.scale
    ]);
  }), o;
}
function za(s) {
  const t = s.options || (s.options = {});
  t.plugins = Y(t.plugins, {}), t.scales = qp(s, t);
}
function Aa(s) {
  return s = s || {}, s.datasets = s.datasets || [], s.labels = s.labels || [], s;
}
function Xp(s) {
  return s = s || {}, s.data = Aa(s.data), za(s), s;
}
const mo = /* @__PURE__ */ new Map(), Ra = /* @__PURE__ */ new Set();
function Os(s, t) {
  let e = mo.get(s);
  return e || (e = t(), mo.set(s, e), Ra.add(e)), e;
}
const Ye = (s, t, e) => {
  const n = ls(t, e);
  n !== void 0 && s.add(n);
};
class Gp {
  constructor(t) {
    this._config = Xp(t), this._scopeCache = /* @__PURE__ */ new Map(), this._resolverCache = /* @__PURE__ */ new Map();
  }
  get platform() {
    return this._config.platform;
  }
  get type() {
    return this._config.type;
  }
  set type(t) {
    this._config.type = t;
  }
  get data() {
    return this._config.data;
  }
  set data(t) {
    this._config.data = Aa(t);
  }
  get options() {
    return this._config.options;
  }
  set options(t) {
    this._config.options = t;
  }
  get plugins() {
    return this._config.plugins;
  }
  update() {
    const t = this._config;
    this.clearCache(), za(t);
  }
  clearCache() {
    this._scopeCache.clear(), this._resolverCache.clear();
  }
  datasetScopeKeys(t) {
    return Os(t, () => [
      [
        `datasets.${t}`,
        ""
      ]
    ]);
  }
  datasetAnimationScopeKeys(t, e) {
    return Os(`${t}.transition.${e}`, () => [
      [
        `datasets.${t}.transitions.${e}`,
        `transitions.${e}`
      ],
      [
        `datasets.${t}`,
        ""
      ]
    ]);
  }
  datasetElementScopeKeys(t, e) {
    return Os(`${t}-${e}`, () => [
      [
        `datasets.${t}.elements.${e}`,
        `datasets.${t}`,
        `elements.${e}`,
        ""
      ]
    ]);
  }
  pluginScopeKeys(t) {
    const e = t.id, n = this.type;
    return Os(`${n}-plugin-${e}`, () => [
      [
        `plugins.${e}`,
        ...t.additionalOptionScopes || []
      ]
    ]);
  }
  _cachedScopes(t, e) {
    const n = this._scopeCache;
    let i = n.get(t);
    return (!i || e) && (i = /* @__PURE__ */ new Map(), n.set(t, i)), i;
  }
  getOptionScopes(t, e, n) {
    const { options: i, type: o } = this, a = this._cachedScopes(t, n), r = a.get(e);
    if (r)
      return r;
    const l = /* @__PURE__ */ new Set();
    e.forEach((d) => {
      t && (l.add(t), d.forEach((h) => Ye(l, t, h))), d.forEach((h) => Ye(l, i, h)), d.forEach((h) => Ye(l, me[o] || {}, h)), d.forEach((h) => Ye(l, ht, h)), d.forEach((h) => Ye(l, yn, h));
    });
    const c = Array.from(l);
    return c.length === 0 && c.push(/* @__PURE__ */ Object.create(null)), Ra.has(e) && a.set(e, c), c;
  }
  chartOptionScopes() {
    const { options: t, type: e } = this;
    return [
      t,
      me[e] || {},
      ht.datasets[e] || {},
      {
        type: e
      },
      ht,
      yn
    ];
  }
  resolveNamedOptions(t, e, n, i = [
    ""
  ]) {
    const o = {
      $shared: !0
    }, { resolver: a, subPrefixes: r } = bo(this._resolverCache, t, i);
    let l = a;
    if (Zp(a, e)) {
      o.$shared = !1, n = ie(n) ? n() : n;
      const c = this.createResolver(t, n, r);
      l = ze(a, n, c);
    }
    for (const c of e)
      o[c] = l[c];
    return o;
  }
  createResolver(t, e, n = [
    ""
  ], i) {
    const { resolver: o } = bo(this._resolverCache, t, n);
    return X(e) ? ze(o, e, void 0, i) : o;
  }
}
function bo(s, t, e) {
  let n = s.get(t);
  n || (n = /* @__PURE__ */ new Map(), s.set(t, n));
  const i = e.join();
  let o = n.get(i);
  return o || (o = {
    resolver: Xn(t, e),
    subPrefixes: e.filter((r) => !r.toLowerCase().includes("hover"))
  }, n.set(i, o)), o;
}
const Jp = (s) => X(s) && Object.getOwnPropertyNames(s).some((t) => ie(s[t]));
function Zp(s, t) {
  const { isScriptable: e, isIndexable: n } = fa(s);
  for (const i of t) {
    const o = e(i), a = n(i), r = (a || o) && s[i];
    if (o && (ie(r) || Jp(r)) || a && gt(r))
      return !0;
  }
  return !1;
}
var Qp = "4.5.1";
const tm = [
  "top",
  "bottom",
  "left",
  "right",
  "chartArea"
];
function _o(s, t) {
  return s === "top" || s === "bottom" || tm.indexOf(s) === -1 && t === "x";
}
function xo(s, t) {
  return function(e, n) {
    return e[s] === n[s] ? e[t] - n[t] : e[s] - n[s];
  };
}
function yo(s) {
  const t = s.chart, e = t.options.animation;
  t.notifyPlugins("afterRender"), at(e && e.onComplete, [
    s
  ], t);
}
function em(s) {
  const t = s.chart, e = t.options.animation;
  at(e && e.onProgress, [
    s
  ], t);
}
function Pa(s) {
  return Zn() && typeof s == "string" ? s = document.getElementById(s) : s && s.length && (s = s[0]), s && s.canvas && (s = s.canvas), s;
}
const Ps = {}, ko = (s) => {
  const t = Pa(s);
  return Object.values(Ps).filter((e) => e.canvas === t).pop();
};
function sm(s, t, e) {
  const n = Object.keys(s);
  for (const i of n) {
    const o = +i;
    if (o >= t) {
      const a = s[i];
      delete s[i], (e > 0 || o > t) && (s[o + e] = a);
    }
  }
}
function nm(s, t, e, n) {
  return !e || s.type === "mouseout" ? null : n ? t : s;
}
var Zt;
let _e = (Zt = class {
  static register(...t) {
    jt.add(...t), vo();
  }
  static unregister(...t) {
    jt.remove(...t), vo();
  }
  constructor(t, e) {
    const n = this.config = new Gp(e), i = Pa(t), o = ko(i);
    if (o)
      throw new Error("Canvas is already in use. Chart with ID '" + o.id + "' must be destroyed before the canvas with ID '" + o.canvas.id + "' can be reused.");
    const a = n.createResolver(n.chartOptionScopes(), this.getContext());
    this.platform = new (n.platform || kp(i))(), this.platform.updateConfig(n);
    const r = this.platform.acquireContext(i, a.aspectRatio), l = r && r.canvas, c = l && l.height, d = l && l.width;
    if (this.id = cg(), this.ctx = r, this.canvas = l, this.width = d, this.height = c, this._options = a, this._aspectRatio = this.aspectRatio, this._layers = [], this._metasets = [], this._stacks = void 0, this.boxes = [], this.currentDevicePixelRatio = void 0, this.chartArea = void 0, this._active = [], this._lastEvent = void 0, this._listeners = {}, this._responsiveListeners = void 0, this._sortedMetasets = [], this.scales = {}, this._plugins = new Bp(), this.$proxies = {}, this._hiddenIndices = {}, this.attached = !1, this._animationsDisabled = void 0, this.$context = void 0, this._doResize = Og((h) => this.update(h), a.resizeDelay || 0), this._dataChanges = [], Ps[this.id] = this, !r || !l) {
      console.error("Failed to create chart: can't acquire context from the given item");
      return;
    }
    Vt.listen(this, "complete", yo), Vt.listen(this, "progress", em), this._initialize(), this.attached && this.update();
  }
  get aspectRatio() {
    const { options: { aspectRatio: t, maintainAspectRatio: e }, width: n, height: i, _aspectRatio: o } = this;
    return ot(t) ? e && o ? o : i ? n / i : null : t;
  }
  get data() {
    return this.config.data;
  }
  set data(t) {
    this.config.data = t;
  }
  get options() {
    return this._options;
  }
  set options(t) {
    this.config.options = t;
  }
  get registry() {
    return jt;
  }
  _initialize() {
    return this.notifyPlugins("beforeInit"), this.options.responsive ? this.resize() : Ui(this, this.options.devicePixelRatio), this.bindEvents(), this.notifyPlugins("afterInit"), this;
  }
  clear() {
    return Ni(this.canvas, this.ctx), this;
  }
  stop() {
    return Vt.stop(this), this;
  }
  resize(t, e) {
    Vt.running(this) ? this._resizeBeforeDraw = {
      width: t,
      height: e
    } : this._resize(t, e);
  }
  _resize(t, e) {
    const n = this.options, i = this.canvas, o = n.maintainAspectRatio && this.aspectRatio, a = this.platform.getMaximumSize(i, t, e, o), r = n.devicePixelRatio || this.platform.getDevicePixelRatio(), l = this.width ? "resize" : "attach";
    this.width = a.width, this.height = a.height, this._aspectRatio = this.aspectRatio, Ui(this, r, !0) && (this.notifyPlugins("resize", {
      size: a
    }), at(n.onResize, [
      this,
      a
    ], this), this.attached && this._doResize(l) && this.render());
  }
  ensureScalesHaveIDs() {
    const e = this.options.scales || {};
    et(e, (n, i) => {
      n.id = i;
    });
  }
  buildOrUpdateScales() {
    const t = this.options, e = t.scales, n = this.scales, i = Object.keys(n).reduce((a, r) => (a[r] = !1, a), {});
    let o = [];
    e && (o = o.concat(Object.keys(e).map((a) => {
      const r = e[a], l = Sn(a, r), c = l === "r", d = l === "x";
      return {
        options: r,
        dposition: c ? "chartArea" : d ? "bottom" : "left",
        dtype: c ? "radialLinear" : d ? "category" : "linear"
      };
    }))), et(o, (a) => {
      const r = a.options, l = r.id, c = Sn(l, r), d = Y(r.type, a.dtype);
      (r.position === void 0 || _o(r.position, c) !== _o(a.dposition)) && (r.position = a.dposition), i[l] = !0;
      let h = null;
      if (l in n && n[l].type === d)
        h = n[l];
      else {
        const f = jt.getScale(d);
        h = new f({
          id: l,
          type: d,
          ctx: this.ctx,
          chart: this
        }), n[h.id] = h;
      }
      h.init(r, t);
    }), et(i, (a, r) => {
      a || delete n[r];
    }), et(n, (a) => {
      Rt.configure(this, a, a.options), Rt.addBox(this, a);
    });
  }
  _updateMetasets() {
    const t = this._metasets, e = this.data.datasets.length, n = t.length;
    if (t.sort((i, o) => i.index - o.index), n > e) {
      for (let i = e; i < n; ++i)
        this._destroyDatasetMeta(i);
      t.splice(e, n - e);
    }
    this._sortedMetasets = t.slice(0).sort(xo("order", "index"));
  }
  _removeUnreferencedMetasets() {
    const { _metasets: t, data: { datasets: e } } = this;
    t.length > e.length && delete this._stacks, t.forEach((n, i) => {
      e.filter((o) => o === n._dataset).length === 0 && this._destroyDatasetMeta(i);
    });
  }
  buildOrUpdateControllers() {
    const t = [], e = this.data.datasets;
    let n, i;
    for (this._removeUnreferencedMetasets(), n = 0, i = e.length; n < i; n++) {
      const o = e[n];
      let a = this.getDatasetMeta(n);
      const r = o.type || this.config.type;
      if (a.type && a.type !== r && (this._destroyDatasetMeta(n), a = this.getDatasetMeta(n)), a.type = r, a.indexAxis = o.indexAxis || wn(r, this.options), a.order = o.order || 0, a.index = n, a.label = "" + o.label, a.visible = this.isDatasetVisible(n), a.controller)
        a.controller.updateIndex(n), a.controller.linkScales();
      else {
        const l = jt.getController(r), { datasetElementType: c, dataElementType: d } = ht.datasets[r];
        Object.assign(l, {
          dataElementType: jt.getElement(d),
          datasetElementType: c && jt.getElement(c)
        }), a.controller = new l(this, n), t.push(a.controller);
      }
    }
    return this._updateMetasets(), t;
  }
  _resetElements() {
    et(this.data.datasets, (t, e) => {
      this.getDatasetMeta(e).controller.reset();
    }, this);
  }
  reset() {
    this._resetElements(), this.notifyPlugins("reset");
  }
  update(t) {
    const e = this.config;
    e.update();
    const n = this._options = e.createResolver(e.chartOptionScopes(), this.getContext()), i = this._animationsDisabled = !n.animation;
    if (this._updateScales(), this._checkEventBindings(), this._updateHiddenIndices(), this._plugins.invalidate(), this.notifyPlugins("beforeUpdate", {
      mode: t,
      cancelable: !0
    }) === !1)
      return;
    const o = this.buildOrUpdateControllers();
    this.notifyPlugins("beforeElementsUpdate");
    let a = 0;
    for (let c = 0, d = this.data.datasets.length; c < d; c++) {
      const { controller: h } = this.getDatasetMeta(c), f = !i && o.indexOf(h) === -1;
      h.buildOrUpdateElements(f), a = Math.max(+h.getMaxOverflow(), a);
    }
    a = this._minPadding = n.layout.autoPadding ? a : 0, this._updateLayout(a), i || et(o, (c) => {
      c.reset();
    }), this._updateDatasets(t), this.notifyPlugins("afterUpdate", {
      mode: t
    }), this._layers.sort(xo("z", "_idx"));
    const { _active: r, _lastEvent: l } = this;
    l ? this._eventHandler(l, !0) : r.length && this._updateHoverStyles(r, r, !0), this.render();
  }
  _updateScales() {
    et(this.scales, (t) => {
      Rt.removeBox(this, t);
    }), this.ensureScalesHaveIDs(), this.buildOrUpdateScales();
  }
  _checkEventBindings() {
    const t = this.options, e = new Set(Object.keys(this._listeners)), n = new Set(t.events);
    (!Ri(e, n) || !!this._responsiveListeners !== t.responsive) && (this.unbindEvents(), this.bindEvents());
  }
  _updateHiddenIndices() {
    const { _hiddenIndices: t } = this, e = this._getUniformDataChanges() || [];
    for (const { method: n, start: i, count: o } of e) {
      const a = n === "_removeElements" ? -o : o;
      sm(t, i, a);
    }
  }
  _getUniformDataChanges() {
    const t = this._dataChanges;
    if (!t || !t.length)
      return;
    this._dataChanges = [];
    const e = this.data.datasets.length, n = (o) => new Set(t.filter((a) => a[0] === o).map((a, r) => r + "," + a.splice(1).join(","))), i = n(0);
    for (let o = 1; o < e; o++)
      if (!Ri(i, n(o)))
        return;
    return Array.from(i).map((o) => o.split(",")).map((o) => ({
      method: o[1],
      start: +o[2],
      count: +o[3]
    }));
  }
  _updateLayout(t) {
    if (this.notifyPlugins("beforeLayout", {
      cancelable: !0
    }) === !1)
      return;
    Rt.update(this, this.width, this.height, t);
    const e = this.chartArea, n = e.width <= 0 || e.height <= 0;
    this._layers = [], et(this.boxes, (i) => {
      n && i.position === "chartArea" || (i.configure && i.configure(), this._layers.push(...i._layers()));
    }, this), this._layers.forEach((i, o) => {
      i._idx = o;
    }), this.notifyPlugins("afterLayout");
  }
  _updateDatasets(t) {
    if (this.notifyPlugins("beforeDatasetsUpdate", {
      mode: t,
      cancelable: !0
    }) !== !1) {
      for (let e = 0, n = this.data.datasets.length; e < n; ++e)
        this.getDatasetMeta(e).controller.configure();
      for (let e = 0, n = this.data.datasets.length; e < n; ++e)
        this._updateDataset(e, ie(t) ? t({
          datasetIndex: e
        }) : t);
      this.notifyPlugins("afterDatasetsUpdate", {
        mode: t
      });
    }
  }
  _updateDataset(t, e) {
    const n = this.getDatasetMeta(t), i = {
      meta: n,
      index: t,
      mode: e,
      cancelable: !0
    };
    this.notifyPlugins("beforeDatasetUpdate", i) !== !1 && (n.controller._update(e), i.cancelable = !1, this.notifyPlugins("afterDatasetUpdate", i));
  }
  render() {
    this.notifyPlugins("beforeRender", {
      cancelable: !0
    }) !== !1 && (Vt.has(this) ? this.attached && !Vt.running(this) && Vt.start(this) : (this.draw(), yo({
      chart: this
    })));
  }
  draw() {
    let t;
    if (this._resizeBeforeDraw) {
      const { width: n, height: i } = this._resizeBeforeDraw;
      this._resizeBeforeDraw = null, this._resize(n, i);
    }
    if (this.clear(), this.width <= 0 || this.height <= 0 || this.notifyPlugins("beforeDraw", {
      cancelable: !0
    }) === !1)
      return;
    const e = this._layers;
    for (t = 0; t < e.length && e[t].z <= 0; ++t)
      e[t].draw(this.chartArea);
    for (this._drawDatasets(); t < e.length; ++t)
      e[t].draw(this.chartArea);
    this.notifyPlugins("afterDraw");
  }
  _getSortedDatasetMetas(t) {
    const e = this._sortedMetasets, n = [];
    let i, o;
    for (i = 0, o = e.length; i < o; ++i) {
      const a = e[i];
      (!t || a.visible) && n.push(a);
    }
    return n;
  }
  getSortedVisibleDatasetMetas() {
    return this._getSortedDatasetMetas(!0);
  }
  _drawDatasets() {
    if (this.notifyPlugins("beforeDatasetsDraw", {
      cancelable: !0
    }) === !1)
      return;
    const t = this.getSortedVisibleDatasetMetas();
    for (let e = t.length - 1; e >= 0; --e)
      this._drawDataset(t[e]);
    this.notifyPlugins("afterDatasetsDraw");
  }
  _drawDataset(t) {
    const e = this.ctx, n = {
      meta: t,
      index: t.index,
      cancelable: !0
    }, i = wa(this, t);
    this.notifyPlugins("beforeDatasetDraw", n) !== !1 && (i && Ys(e, i), t.controller.draw(), i && qs(e), n.cancelable = !1, this.notifyPlugins("afterDatasetDraw", n));
  }
  isPointInArea(t) {
    return us(t, this.chartArea, this._minPadding);
  }
  getElementsAtEventForMode(t, e, n, i) {
    const o = tp.modes[e];
    return typeof o == "function" ? o(this, t, n, i) : [];
  }
  getDatasetMeta(t) {
    const e = this.data.datasets[t], n = this._metasets;
    let i = n.filter((o) => o && o._dataset === e).pop();
    return i || (i = {
      type: null,
      data: [],
      dataset: null,
      controller: null,
      hidden: null,
      xAxisID: null,
      yAxisID: null,
      order: e && e.order || 0,
      index: t,
      _dataset: e,
      _parsed: [],
      _sorted: !1
    }, n.push(i)), i;
  }
  getContext() {
    return this.$context || (this.$context = be(null, {
      chart: this,
      type: "chart"
    }));
  }
  getVisibleDatasetCount() {
    return this.getSortedVisibleDatasetMetas().length;
  }
  isDatasetVisible(t) {
    const e = this.data.datasets[t];
    if (!e)
      return !1;
    const n = this.getDatasetMeta(t);
    return typeof n.hidden == "boolean" ? !n.hidden : !e.hidden;
  }
  setDatasetVisibility(t, e) {
    const n = this.getDatasetMeta(t);
    n.hidden = !e;
  }
  toggleDataVisibility(t) {
    this._hiddenIndices[t] = !this._hiddenIndices[t];
  }
  getDataVisibility(t) {
    return !this._hiddenIndices[t];
  }
  _updateVisibility(t, e, n) {
    const i = n ? "show" : "hide", o = this.getDatasetMeta(t), a = o.controller._resolveAnimations(void 0, i);
    Bs(e) ? (o.data[e].hidden = !n, this.update()) : (this.setDatasetVisibility(t, n), a.update(o, {
      visible: n
    }), this.update((r) => r.datasetIndex === t ? i : void 0));
  }
  hide(t, e) {
    this._updateVisibility(t, e, !1);
  }
  show(t, e) {
    this._updateVisibility(t, e, !0);
  }
  _destroyDatasetMeta(t) {
    const e = this._metasets[t];
    e && e.controller && e.controller._destroy(), delete this._metasets[t];
  }
  _stop() {
    let t, e;
    for (this.stop(), Vt.remove(this), t = 0, e = this.data.datasets.length; t < e; ++t)
      this._destroyDatasetMeta(t);
  }
  destroy() {
    this.notifyPlugins("beforeDestroy");
    const { canvas: t, ctx: e } = this;
    this._stop(), this.config.clearCache(), t && (this.unbindEvents(), Ni(t, e), this.platform.releaseContext(e), this.canvas = null, this.ctx = null), delete Ps[this.id], this.notifyPlugins("afterDestroy");
  }
  toBase64Image(...t) {
    return this.canvas.toDataURL(...t);
  }
  bindEvents() {
    this.bindUserEvents(), this.options.responsive ? this.bindResponsiveEvents() : this.attached = !0;
  }
  bindUserEvents() {
    const t = this._listeners, e = this.platform, n = (o, a) => {
      e.addEventListener(this, o, a), t[o] = a;
    }, i = (o, a, r) => {
      o.offsetX = a, o.offsetY = r, this._eventHandler(o);
    };
    et(this.options.events, (o) => n(o, i));
  }
  bindResponsiveEvents() {
    this._responsiveListeners || (this._responsiveListeners = {});
    const t = this._responsiveListeners, e = this.platform, n = (l, c) => {
      e.addEventListener(this, l, c), t[l] = c;
    }, i = (l, c) => {
      t[l] && (e.removeEventListener(this, l, c), delete t[l]);
    }, o = (l, c) => {
      this.canvas && this.resize(l, c);
    };
    let a;
    const r = () => {
      i("attach", r), this.attached = !0, this.resize(), n("resize", o), n("detach", a);
    };
    a = () => {
      this.attached = !1, i("resize", o), this._stop(), this._resize(0, 0), n("attach", r);
    }, e.isAttached(this.canvas) ? r() : a();
  }
  unbindEvents() {
    et(this._listeners, (t, e) => {
      this.platform.removeEventListener(this, e, t);
    }), this._listeners = {}, et(this._responsiveListeners, (t, e) => {
      this.platform.removeEventListener(this, e, t);
    }), this._responsiveListeners = void 0;
  }
  updateHoverStyle(t, e, n) {
    const i = n ? "set" : "remove";
    let o, a, r, l;
    for (e === "dataset" && (o = this.getDatasetMeta(t[0].datasetIndex), o.controller["_" + i + "DatasetHoverStyle"]()), r = 0, l = t.length; r < l; ++r) {
      a = t[r];
      const c = a && this.getDatasetMeta(a.datasetIndex).controller;
      c && c[i + "HoverStyle"](a.element, a.datasetIndex, a.index);
    }
  }
  getActiveElements() {
    return this._active || [];
  }
  setActiveElements(t) {
    const e = this._active || [], n = t.map(({ datasetIndex: o, index: a }) => {
      const r = this.getDatasetMeta(o);
      if (!r)
        throw new Error("No dataset found at index " + o);
      return {
        datasetIndex: o,
        element: r.data[a],
        index: a
      };
    });
    !Es(n, e) && (this._active = n, this._lastEvent = null, this._updateHoverStyles(n, e));
  }
  notifyPlugins(t, e, n) {
    return this._plugins.notify(this, t, e, n);
  }
  isPluginEnabled(t) {
    return this._plugins._cache.filter((e) => e.plugin.id === t).length === 1;
  }
  _updateHoverStyles(t, e, n) {
    const i = this.options.hover, o = (l, c) => l.filter((d) => !c.some((h) => d.datasetIndex === h.datasetIndex && d.index === h.index)), a = o(e, t), r = n ? t : o(t, e);
    a.length && this.updateHoverStyle(a, i.mode, !1), r.length && i.mode && this.updateHoverStyle(r, i.mode, !0);
  }
  _eventHandler(t, e) {
    const n = {
      event: t,
      replay: e,
      cancelable: !0,
      inChartArea: this.isPointInArea(t)
    }, i = (a) => (a.options.events || this.options.events).includes(t.native.type);
    if (this.notifyPlugins("beforeEvent", n, i) === !1)
      return;
    const o = this._handleEvent(t, e, n.inChartArea);
    return n.cancelable = !1, this.notifyPlugins("afterEvent", n, i), (o || n.changed) && this.render(), this;
  }
  _handleEvent(t, e, n) {
    const { _active: i = [], options: o } = this, a = e, r = this._getActiveElements(t, i, n, a), l = pg(t), c = nm(t, this._lastEvent, n, l);
    n && (this._lastEvent = null, at(o.onHover, [
      t,
      r,
      this
    ], this), l && at(o.onClick, [
      t,
      r,
      this
    ], this));
    const d = !Es(r, i);
    return (d || e) && (this._active = r, this._updateHoverStyles(r, i, e)), this._lastEvent = c, d;
  }
  _getActiveElements(t, e, n, i) {
    if (t.type === "mouseout")
      return [];
    if (!n)
      return e;
    const o = this.options.hover;
    return this.getElementsAtEventForMode(t, o.mode, o, i);
  }
}, N(Zt, "defaults", ht), N(Zt, "instances", Ps), N(Zt, "overrides", me), N(Zt, "registry", jt), N(Zt, "version", Qp), N(Zt, "getChart", ko), Zt);
function vo() {
  return et(_e.instances, (s) => s._plugins.invalidate());
}
function im(s, t, e) {
  const { startAngle: n, x: i, y: o, outerRadius: a, innerRadius: r, options: l } = t, { borderWidth: c, borderJoinStyle: d } = l, h = Math.min(c / a, Ot(n - e));
  if (s.beginPath(), s.arc(i, o, a - c / 2, n + h / 2, e - h / 2), r > 0) {
    const f = Math.min(c / r, Ot(n - e));
    s.arc(i, o, r + c / 2, e - f / 2, n + f / 2, !0);
  } else {
    const f = Math.min(c / 2, a * Ot(n - e));
    if (d === "round")
      s.arc(i, o, f, e - st / 2, n + st / 2, !0);
    else if (d === "bevel") {
      const g = 2 * f * f, x = -g * Math.cos(e + st / 2) + i, m = -g * Math.sin(e + st / 2) + o, b = g * Math.cos(n + st / 2) + i, y = g * Math.sin(n + st / 2) + o;
      s.lineTo(x, m), s.lineTo(b, y);
    }
  }
  s.closePath(), s.moveTo(0, 0), s.rect(0, 0, s.canvas.width, s.canvas.height), s.clip("evenodd");
}
function om(s, t, e) {
  const { startAngle: n, pixelMargin: i, x: o, y: a, outerRadius: r, innerRadius: l } = t;
  let c = i / r;
  s.beginPath(), s.arc(o, a, r, n - c, e + c), l > i ? (c = i / l, s.arc(o, a, l, e + c, n - c, !0)) : s.arc(o, a, i, e + pt, n - pt), s.closePath(), s.clip();
}
function am(s) {
  return qn(s, [
    "outerStart",
    "outerEnd",
    "innerStart",
    "innerEnd"
  ]);
}
function rm(s, t, e, n) {
  const i = am(s.options.borderRadius), o = (e - t) / 2, a = Math.min(o, n * t / 2), r = (l) => {
    const c = (e - Math.min(o, l)) * n / 2;
    return St(l, 0, Math.min(o, c));
  };
  return {
    outerStart: r(i.outerStart),
    outerEnd: r(i.outerEnd),
    innerStart: St(i.innerStart, 0, a),
    innerEnd: St(i.innerEnd, 0, a)
  };
}
function we(s, t, e, n) {
  return {
    x: e + s * Math.cos(t),
    y: n + s * Math.sin(t)
  };
}
function Ns(s, t, e, n, i, o) {
  const { x: a, y: r, startAngle: l, pixelMargin: c, innerRadius: d } = t, h = Math.max(t.outerRadius + n + e - c, 0), f = d > 0 ? d + n + e + c : 0;
  let g = 0;
  const x = i - l;
  if (n) {
    const U = d > 0 ? d - n : 0, G = h > 0 ? h - n : 0, J = (U + G) / 2, mt = J !== 0 ? x * J / (J + n) : x;
    g = (x - mt) / 2;
  }
  const m = Math.max(1e-3, x * h - e / st) / h, b = (x - m) / 2, y = l + b + g, M = i - b - g, { outerStart: w, outerEnd: O, innerStart: D, innerEnd: L } = rm(t, f, h, M - y), E = h - w, T = h - O, k = y + w / E, z = M - O / T, P = f + D, W = f + L, F = y + D / P, nt = M - L / W;
  if (s.beginPath(), o) {
    const U = (k + z) / 2;
    if (s.arc(a, r, h, k, U), s.arc(a, r, h, U, z), O > 0) {
      const dt = we(T, z, a, r);
      s.arc(dt.x, dt.y, O, z, M + pt);
    }
    const G = we(W, M, a, r);
    if (s.lineTo(G.x, G.y), L > 0) {
      const dt = we(W, nt, a, r);
      s.arc(dt.x, dt.y, L, M + pt, nt + Math.PI);
    }
    const J = (M - L / f + (y + D / f)) / 2;
    if (s.arc(a, r, f, M - L / f, J, !0), s.arc(a, r, f, J, y + D / f, !0), D > 0) {
      const dt = we(P, F, a, r);
      s.arc(dt.x, dt.y, D, F + Math.PI, y - pt);
    }
    const mt = we(E, y, a, r);
    if (s.lineTo(mt.x, mt.y), w > 0) {
      const dt = we(E, k, a, r);
      s.arc(dt.x, dt.y, w, y - pt, k);
    }
  } else {
    s.moveTo(a, r);
    const U = Math.cos(k) * h + a, G = Math.sin(k) * h + r;
    s.lineTo(U, G);
    const J = Math.cos(z) * h + a, mt = Math.sin(z) * h + r;
    s.lineTo(J, mt);
  }
  s.closePath();
}
function lm(s, t, e, n, i) {
  const { fullCircles: o, startAngle: a, circumference: r } = t;
  let l = t.endAngle;
  if (o) {
    Ns(s, t, e, n, l, i);
    for (let c = 0; c < o; ++c)
      s.fill();
    isNaN(r) || (l = a + (r % lt || lt));
  }
  return Ns(s, t, e, n, l, i), s.fill(), l;
}
function cm(s, t, e, n, i) {
  const { fullCircles: o, startAngle: a, circumference: r, options: l } = t, { borderWidth: c, borderJoinStyle: d, borderDash: h, borderDashOffset: f, borderRadius: g } = l, x = l.borderAlign === "inner";
  if (!c)
    return;
  s.setLineDash(h || []), s.lineDashOffset = f, x ? (s.lineWidth = c * 2, s.lineJoin = d || "round") : (s.lineWidth = c, s.lineJoin = d || "bevel");
  let m = t.endAngle;
  if (o) {
    Ns(s, t, e, n, m, i);
    for (let b = 0; b < o; ++b)
      s.stroke();
    isNaN(r) || (m = a + (r % lt || lt));
  }
  x && om(s, t, m), l.selfJoin && m - a >= st && g === 0 && d !== "miter" && im(s, t, m), o || (Ns(s, t, e, n, m, i), s.stroke());
}
class ge extends Wt {
  constructor(e) {
    super();
    N(this, "circumference");
    N(this, "endAngle");
    N(this, "fullCircles");
    N(this, "innerRadius");
    N(this, "outerRadius");
    N(this, "pixelMargin");
    N(this, "startAngle");
    this.options = void 0, this.circumference = void 0, this.startAngle = void 0, this.endAngle = void 0, this.innerRadius = void 0, this.outerRadius = void 0, this.pixelMargin = 0, this.fullCircles = 0, e && Object.assign(this, e);
  }
  inRange(e, n, i) {
    const o = this.getProps([
      "x",
      "y"
    ], i), { angle: a, distance: r } = ra(o, {
      x: e,
      y: n
    }), { startAngle: l, endAngle: c, innerRadius: d, outerRadius: h, circumference: f } = this.getProps([
      "startAngle",
      "endAngle",
      "innerRadius",
      "outerRadius",
      "circumference"
    ], i), g = (this.options.spacing + this.options.borderWidth) / 2, x = Y(f, c - l), m = ds(a, l, c) && l !== c, b = x >= lt || m, y = he(r, d + g, h + g);
    return b && y;
  }
  getCenterPoint(e) {
    const { x: n, y: i, startAngle: o, endAngle: a, innerRadius: r, outerRadius: l } = this.getProps([
      "x",
      "y",
      "startAngle",
      "endAngle",
      "innerRadius",
      "outerRadius"
    ], e), { offset: c, spacing: d } = this.options, h = (o + a) / 2, f = (r + l + d + c) / 2;
    return {
      x: n + Math.cos(h) * f,
      y: i + Math.sin(h) * f
    };
  }
  tooltipPosition(e) {
    return this.getCenterPoint(e);
  }
  draw(e) {
    const { options: n, circumference: i } = this, o = (n.offset || 0) / 4, a = (n.spacing || 0) / 2, r = n.circular;
    if (this.pixelMargin = n.borderAlign === "inner" ? 0.33 : 0, this.fullCircles = i > lt ? Math.floor(i / lt) : 0, i === 0 || this.innerRadius < 0 || this.outerRadius < 0)
      return;
    e.save();
    const l = (this.startAngle + this.endAngle) / 2;
    e.translate(Math.cos(l) * o, Math.sin(l) * o);
    const c = 1 - Math.sin(Math.min(st, i || 0)), d = o * c;
    e.fillStyle = n.backgroundColor, e.strokeStyle = n.borderColor, lm(e, this, d, a, r), cm(e, this, d, a, r), e.restore();
  }
}
N(ge, "id", "arc"), N(ge, "defaults", {
  borderAlign: "center",
  borderColor: "#fff",
  borderDash: [],
  borderDashOffset: 0,
  borderJoinStyle: void 0,
  borderRadius: 0,
  borderWidth: 2,
  offset: 0,
  spacing: 0,
  angle: void 0,
  circular: !0,
  selfJoin: !1
}), N(ge, "defaultRoutes", {
  backgroundColor: "backgroundColor"
}), N(ge, "descriptors", {
  _scriptable: !0,
  _indexable: (e) => e !== "borderDash"
});
function La(s, t, e = t) {
  s.lineCap = Y(e.borderCapStyle, t.borderCapStyle), s.setLineDash(Y(e.borderDash, t.borderDash)), s.lineDashOffset = Y(e.borderDashOffset, t.borderDashOffset), s.lineJoin = Y(e.borderJoinStyle, t.borderJoinStyle), s.lineWidth = Y(e.borderWidth, t.borderWidth), s.strokeStyle = Y(e.borderColor, t.borderColor);
}
function dm(s, t, e) {
  s.lineTo(e.x, e.y);
}
function um(s) {
  return s.stepped ? Ng : s.tension || s.cubicInterpolationMode === "monotone" ? Vg : dm;
}
function Ia(s, t, e = {}) {
  const n = s.length, { start: i = 0, end: o = n - 1 } = e, { start: a, end: r } = t, l = Math.max(i, a), c = Math.min(o, r), d = i < a && o < a || i > r && o > r;
  return {
    count: n,
    start: l,
    loop: t.loop,
    ilen: c < l && !d ? n + c - l : c - l
  };
}
function hm(s, t, e, n) {
  const { points: i, options: o } = t, { count: a, start: r, loop: l, ilen: c } = Ia(i, e, n), d = um(o);
  let { move: h = !0, reverse: f } = n || {}, g, x, m;
  for (g = 0; g <= c; ++g)
    x = i[(r + (f ? c - g : g)) % a], !x.skip && (h ? (s.moveTo(x.x, x.y), h = !1) : d(s, m, x, f, o.stepped), m = x);
  return l && (x = i[(r + (f ? c : 0)) % a], d(s, m, x, f, o.stepped)), !!l;
}
function fm(s, t, e, n) {
  const i = t.points, { count: o, start: a, ilen: r } = Ia(i, e, n), { move: l = !0, reverse: c } = n || {};
  let d = 0, h = 0, f, g, x, m, b, y;
  const M = (O) => (a + (c ? r - O : O)) % o, w = () => {
    m !== b && (s.lineTo(d, b), s.lineTo(d, m), s.lineTo(d, y));
  };
  for (l && (g = i[M(0)], s.moveTo(g.x, g.y)), f = 0; f <= r; ++f) {
    if (g = i[M(f)], g.skip)
      continue;
    const O = g.x, D = g.y, L = O | 0;
    L === x ? (D < m ? m = D : D > b && (b = D), d = (h * d + O) / ++h) : (w(), s.lineTo(O, D), x = L, h = 0, m = b = D), y = D;
  }
  w();
}
function Mn(s) {
  const t = s.options, e = t.borderDash && t.borderDash.length;
  return !s._decimated && !s._loop && !t.tension && t.cubicInterpolationMode !== "monotone" && !t.stepped && !e ? fm : hm;
}
function gm(s) {
  return s.stepped ? w0 : s.tension || s.cubicInterpolationMode === "monotone" ? S0 : ue;
}
function pm(s, t, e, n) {
  let i = t._path;
  i || (i = t._path = new Path2D(), t.path(i, e, n) && i.closePath()), La(s, t.options), s.stroke(i);
}
function mm(s, t, e, n) {
  const { segments: i, options: o } = t, a = Mn(t);
  for (const r of i)
    La(s, o, r.style), s.beginPath(), a(s, t, r, {
      start: e,
      end: e + n - 1
    }) && s.closePath(), s.stroke();
}
const bm = typeof Path2D == "function";
function _m(s, t, e, n) {
  bm && !t.options.segment ? pm(s, t, e, n) : mm(s, t, e, n);
}
class se extends Wt {
  constructor(t) {
    super(), this.animated = !0, this.options = void 0, this._chart = void 0, this._loop = void 0, this._fullLoop = void 0, this._path = void 0, this._points = void 0, this._segments = void 0, this._decimated = !1, this._pointsUpdated = !1, this._datasetIndex = void 0, t && Object.assign(this, t);
  }
  updateControlPoints(t, e) {
    const n = this.options;
    if ((n.tension || n.cubicInterpolationMode === "monotone") && !n.stepped && !this._pointsUpdated) {
      const i = n.spanGaps ? this._loop : this._fullLoop;
      p0(this._points, n, t, i, e), this._pointsUpdated = !0;
    }
  }
  set points(t) {
    this._points = t, delete this._segments, delete this._path, this._pointsUpdated = !1;
  }
  get points() {
    return this._points;
  }
  get segments() {
    return this._segments || (this._segments = $0(this, this.options.segment));
  }
  first() {
    const t = this.segments, e = this.points;
    return t.length && e[t[0].start];
  }
  last() {
    const t = this.segments, e = this.points, n = t.length;
    return n && e[t[n - 1].end];
  }
  interpolate(t, e) {
    const n = this.options, i = t[e], o = this.points, a = va(this, {
      property: e,
      start: i,
      end: i
    });
    if (!a.length)
      return;
    const r = [], l = gm(n);
    let c, d;
    for (c = 0, d = a.length; c < d; ++c) {
      const { start: h, end: f } = a[c], g = o[h], x = o[f];
      if (g === x) {
        r.push(g);
        continue;
      }
      const m = Math.abs((i - g[e]) / (x[e] - g[e])), b = l(g, x, m, n.stepped);
      b[e] = t[e], r.push(b);
    }
    return r.length === 1 ? r[0] : r;
  }
  pathSegment(t, e, n) {
    return Mn(this)(t, this, e, n);
  }
  path(t, e, n) {
    const i = this.segments, o = Mn(this);
    let a = this._loop;
    e = e || 0, n = n || this.points.length - e;
    for (const r of i)
      a &= o(t, this, r, {
        start: e,
        end: e + n - 1
      });
    return !!a;
  }
  draw(t, e, n, i) {
    const o = this.options || {};
    (this.points || []).length && o.borderWidth && (t.save(), _m(t, this, n, i), t.restore()), this.animated && (this._pointsUpdated = !1, this._path = void 0);
  }
}
N(se, "id", "line"), N(se, "defaults", {
  borderCapStyle: "butt",
  borderDash: [],
  borderDashOffset: 0,
  borderJoinStyle: "miter",
  borderWidth: 3,
  capBezierPoints: !0,
  cubicInterpolationMode: "default",
  fill: !1,
  spanGaps: !1,
  stepped: !1,
  tension: 0
}), N(se, "defaultRoutes", {
  backgroundColor: "backgroundColor",
  borderColor: "borderColor"
}), N(se, "descriptors", {
  _scriptable: !0,
  _indexable: (t) => t !== "borderDash" && t !== "fill"
});
function wo(s, t, e, n) {
  const i = s.options, { [e]: o } = s.getProps([
    e
  ], n);
  return Math.abs(t - o) < i.radius + i.hitRadius;
}
class Ls extends Wt {
  constructor(e) {
    super();
    N(this, "parsed");
    N(this, "skip");
    N(this, "stop");
    this.options = void 0, this.parsed = void 0, this.skip = void 0, this.stop = void 0, e && Object.assign(this, e);
  }
  inRange(e, n, i) {
    const o = this.options, { x: a, y: r } = this.getProps([
      "x",
      "y"
    ], i);
    return Math.pow(e - a, 2) + Math.pow(n - r, 2) < Math.pow(o.hitRadius + o.radius, 2);
  }
  inXRange(e, n) {
    return wo(this, e, "x", n);
  }
  inYRange(e, n) {
    return wo(this, e, "y", n);
  }
  getCenterPoint(e) {
    const { x: n, y: i } = this.getProps([
      "x",
      "y"
    ], e);
    return {
      x: n,
      y: i
    };
  }
  size(e) {
    e = e || this.options || {};
    let n = e.radius || 0;
    n = Math.max(n, n && e.hoverRadius || 0);
    const i = n && e.borderWidth || 0;
    return (n + i) * 2;
  }
  draw(e, n) {
    const i = this.options;
    this.skip || i.radius < 0.1 || !us(this, n, this.size(i) / 2) || (e.strokeStyle = i.borderColor, e.lineWidth = i.borderWidth, e.fillStyle = i.backgroundColor, kn(e, i, this.x, this.y));
  }
  getRange() {
    const e = this.options || {};
    return e.radius + e.hitRadius;
  }
}
N(Ls, "id", "point"), /**
* @type {any}
*/
N(Ls, "defaults", {
  borderWidth: 1,
  hitRadius: 1,
  hoverBorderWidth: 1,
  hoverRadius: 4,
  pointStyle: "circle",
  radius: 3,
  rotation: 0
}), /**
* @type {any}
*/
N(Ls, "defaultRoutes", {
  backgroundColor: "backgroundColor",
  borderColor: "borderColor"
});
function xm(s, t, e) {
  const n = s.segments, i = s.points, o = t.points, a = [];
  for (const r of n) {
    let { start: l, end: c } = r;
    c = Js(l, c, i);
    const d = Cn(e, i[l], i[c], r.loop);
    if (!t.segments) {
      a.push({
        source: r,
        target: d,
        start: i[l],
        end: i[c]
      });
      continue;
    }
    const h = va(t, d);
    for (const f of h) {
      const g = Cn(e, o[f.start], o[f.end], f.loop), x = ka(r, i, g);
      for (const m of x)
        a.push({
          source: m,
          target: f,
          start: {
            [e]: So(d, g, "start", Math.max)
          },
          end: {
            [e]: So(d, g, "end", Math.min)
          }
        });
    }
  }
  return a;
}
function Cn(s, t, e, n) {
  if (n)
    return;
  let i = t[s], o = e[s];
  return s === "angle" && (i = Ot(i), o = Ot(o)), {
    property: s,
    start: i,
    end: o
  };
}
function ym(s, t) {
  const { x: e = null, y: n = null } = s || {}, i = t.points, o = [];
  return t.segments.forEach(({ start: a, end: r }) => {
    r = Js(a, r, i);
    const l = i[a], c = i[r];
    n !== null ? (o.push({
      x: l.x,
      y: n
    }), o.push({
      x: c.x,
      y: n
    })) : e !== null && (o.push({
      x: e,
      y: l.y
    }), o.push({
      x: e,
      y: c.y
    }));
  }), o;
}
function Js(s, t, e) {
  for (; t > s; t--) {
    const n = e[t];
    if (!isNaN(n.x) && !isNaN(n.y))
      break;
  }
  return t;
}
function So(s, t, e, n) {
  return s && t ? n(s[e], t[e]) : s ? s[e] : t ? t[e] : 0;
}
function Ea(s, t) {
  let e = [], n = !1;
  return gt(s) ? (n = !0, e = s) : e = ym(s, t), e.length ? new se({
    points: e,
    options: {
      tension: 0
    },
    _loop: n,
    _fullLoop: n
  }) : null;
}
function Mo(s) {
  return s && s.fill !== !1;
}
function km(s, t, e) {
  let i = s[t].fill;
  const o = [
    t
  ];
  let a;
  if (!e)
    return i;
  for (; i !== !1 && o.indexOf(i) === -1; ) {
    if (!yt(i))
      return i;
    if (a = s[i], !a)
      return !1;
    if (a.visible)
      return i;
    o.push(i), i = a.fill;
  }
  return !1;
}
function vm(s, t, e) {
  const n = Cm(s);
  if (X(n))
    return isNaN(n.value) ? !1 : n;
  let i = parseFloat(n);
  return yt(i) && Math.floor(i) === i ? wm(n[0], t, i, e) : [
    "origin",
    "start",
    "end",
    "stack",
    "shape"
  ].indexOf(n) >= 0 && n;
}
function wm(s, t, e, n) {
  return (s === "-" || s === "+") && (e = t + e), e === t || e < 0 || e >= n ? !1 : e;
}
function Sm(s, t) {
  let e = null;
  return s === "start" ? e = t.bottom : s === "end" ? e = t.top : X(s) ? e = t.getPixelForValue(s.value) : t.getBasePixel && (e = t.getBasePixel()), e;
}
function Mm(s, t, e) {
  let n;
  return s === "start" ? n = e : s === "end" ? n = t.options.reverse ? t.min : t.max : X(s) ? n = s.value : n = t.getBaseValue(), n;
}
function Cm(s) {
  const t = s.options, e = t.fill;
  let n = Y(e && e.target, e);
  return n === void 0 && (n = !!t.backgroundColor), n === !1 || n === null ? !1 : n === !0 ? "origin" : n;
}
function Tm(s) {
  const { scale: t, index: e, line: n } = s, i = [], o = n.segments, a = n.points, r = Dm(t, e);
  r.push(Ea({
    x: null,
    y: t.bottom
  }, n));
  for (let l = 0; l < o.length; l++) {
    const c = o[l];
    for (let d = c.start; d <= c.end; d++)
      Om(i, a[d], r);
  }
  return new se({
    points: i,
    options: {}
  });
}
function Dm(s, t) {
  const e = [], n = s.getMatchingVisibleMetas("line");
  for (let i = 0; i < n.length; i++) {
    const o = n[i];
    if (o.index === t)
      break;
    o.hidden || e.unshift(o.dataset);
  }
  return e;
}
function Om(s, t, e) {
  const n = [];
  for (let i = 0; i < e.length; i++) {
    const o = e[i], { first: a, last: r, point: l } = $m(o, t, "x");
    if (!(!l || a && r)) {
      if (a)
        n.unshift(l);
      else if (s.push(l), !r)
        break;
    }
  }
  s.push(...n);
}
function $m(s, t, e) {
  const n = s.interpolate(t, e);
  if (!n)
    return {};
  const i = n[e], o = s.segments, a = s.points;
  let r = !1, l = !1;
  for (let c = 0; c < o.length; c++) {
    const d = o[c], h = a[d.start][e], f = a[d.end][e];
    if (he(i, h, f)) {
      r = i === h, l = i === f;
      break;
    }
  }
  return {
    first: r,
    last: l,
    point: n
  };
}
class Fa {
  constructor(t) {
    this.x = t.x, this.y = t.y, this.radius = t.radius;
  }
  pathSegment(t, e, n) {
    const { x: i, y: o, radius: a } = this;
    return e = e || {
      start: 0,
      end: lt
    }, t.arc(i, o, a, e.end, e.start, !0), !n.bounds;
  }
  interpolate(t) {
    const { x: e, y: n, radius: i } = this, o = t.angle;
    return {
      x: e + Math.cos(o) * i,
      y: n + Math.sin(o) * i,
      angle: o
    };
  }
}
function zm(s) {
  const { chart: t, fill: e, line: n } = s;
  if (yt(e))
    return Am(t, e);
  if (e === "stack")
    return Tm(s);
  if (e === "shape")
    return !0;
  const i = Rm(s);
  return i instanceof Fa ? i : Ea(i, n);
}
function Am(s, t) {
  const e = s.getDatasetMeta(t);
  return e && s.isDatasetVisible(t) ? e.dataset : null;
}
function Rm(s) {
  return (s.scale || {}).getPointPositionForValue ? Lm(s) : Pm(s);
}
function Pm(s) {
  const { scale: t = {}, fill: e } = s, n = Sm(e, t);
  if (yt(n)) {
    const i = t.isHorizontal();
    return {
      x: i ? n : null,
      y: i ? null : n
    };
  }
  return null;
}
function Lm(s) {
  const { scale: t, fill: e } = s, n = t.options, i = t.getLabels().length, o = n.reverse ? t.max : t.min, a = Mm(e, t, o), r = [];
  if (n.grid.circular) {
    const l = t.getPointPositionForValue(0, o);
    return new Fa({
      x: l.x,
      y: l.y,
      radius: t.getDistanceFromCenterForValue(a)
    });
  }
  for (let l = 0; l < i; ++l)
    r.push(t.getPointPositionForValue(l, a));
  return r;
}
function gn(s, t, e) {
  const n = zm(t), { chart: i, index: o, line: a, scale: r, axis: l } = t, c = a.options, d = c.fill, h = c.backgroundColor, { above: f = h, below: g = h } = d || {}, x = i.getDatasetMeta(o), m = wa(i, x);
  n && a.points.length && (Ys(s, e), Im(s, {
    line: a,
    target: n,
    above: f,
    below: g,
    area: e,
    scale: r,
    axis: l,
    clip: m
  }), qs(s));
}
function Im(s, t) {
  const { line: e, target: n, above: i, below: o, area: a, scale: r, clip: l } = t, c = e._loop ? "angle" : t.axis;
  s.save();
  let d = o;
  o !== i && (c === "x" ? (Co(s, n, a.top), pn(s, {
    line: e,
    target: n,
    color: i,
    scale: r,
    property: c,
    clip: l
  }), s.restore(), s.save(), Co(s, n, a.bottom)) : c === "y" && (To(s, n, a.left), pn(s, {
    line: e,
    target: n,
    color: o,
    scale: r,
    property: c,
    clip: l
  }), s.restore(), s.save(), To(s, n, a.right), d = i)), pn(s, {
    line: e,
    target: n,
    color: d,
    scale: r,
    property: c,
    clip: l
  }), s.restore();
}
function Co(s, t, e) {
  const { segments: n, points: i } = t;
  let o = !0, a = !1;
  s.beginPath();
  for (const r of n) {
    const { start: l, end: c } = r, d = i[l], h = i[Js(l, c, i)];
    o ? (s.moveTo(d.x, d.y), o = !1) : (s.lineTo(d.x, e), s.lineTo(d.x, d.y)), a = !!t.pathSegment(s, r, {
      move: a
    }), a ? s.closePath() : s.lineTo(h.x, e);
  }
  s.lineTo(t.first().x, e), s.closePath(), s.clip();
}
function To(s, t, e) {
  const { segments: n, points: i } = t;
  let o = !0, a = !1;
  s.beginPath();
  for (const r of n) {
    const { start: l, end: c } = r, d = i[l], h = i[Js(l, c, i)];
    o ? (s.moveTo(d.x, d.y), o = !1) : (s.lineTo(e, d.y), s.lineTo(d.x, d.y)), a = !!t.pathSegment(s, r, {
      move: a
    }), a ? s.closePath() : s.lineTo(e, h.y);
  }
  s.lineTo(e, t.first().y), s.closePath(), s.clip();
}
function pn(s, t) {
  const { line: e, target: n, property: i, color: o, scale: a, clip: r } = t, l = xm(e, n, i);
  for (const { source: c, target: d, start: h, end: f } of l) {
    const { style: { backgroundColor: g = o } = {} } = c, x = n !== !0;
    s.save(), s.fillStyle = g, Em(s, a, r, x && Cn(i, h, f)), s.beginPath();
    const m = !!e.pathSegment(s, c);
    let b;
    if (x) {
      m ? s.closePath() : Do(s, n, f, i);
      const y = !!n.pathSegment(s, d, {
        move: m,
        reverse: !0
      });
      b = m && y, b || Do(s, n, h, i);
    }
    s.closePath(), s.fill(b ? "evenodd" : "nonzero"), s.restore();
  }
}
function Em(s, t, e, n) {
  const i = t.chart.chartArea, { property: o, start: a, end: r } = n || {};
  if (o === "x" || o === "y") {
    let l, c, d, h;
    o === "x" ? (l = a, c = i.top, d = r, h = i.bottom) : (l = i.left, c = a, d = i.right, h = r), s.beginPath(), e && (l = Math.max(l, e.left), d = Math.min(d, e.right), c = Math.max(c, e.top), h = Math.min(h, e.bottom)), s.rect(l, c, d - l, h - c), s.clip();
  }
}
function Do(s, t, e, n) {
  const i = t.interpolate(e, n);
  i && s.lineTo(i.x, i.y);
}
var Fm = {
  id: "filler",
  afterDatasetsUpdate(s, t, e) {
    const n = (s.data.datasets || []).length, i = [];
    let o, a, r, l;
    for (a = 0; a < n; ++a)
      o = s.getDatasetMeta(a), r = o.dataset, l = null, r && r.options && r instanceof se && (l = {
        visible: s.isDatasetVisible(a),
        index: a,
        fill: vm(r, a, n),
        chart: s,
        axis: o.controller.options.indexAxis,
        scale: o.vScale,
        line: r
      }), o.$filler = l, i.push(l);
    for (a = 0; a < n; ++a)
      l = i[a], !(!l || l.fill === !1) && (l.fill = km(i, a, e.propagate));
  },
  beforeDraw(s, t, e) {
    const n = e.drawTime === "beforeDraw", i = s.getSortedVisibleDatasetMetas(), o = s.chartArea;
    for (let a = i.length - 1; a >= 0; --a) {
      const r = i[a].$filler;
      r && (r.line.updateControlPoints(o, r.axis), n && r.fill && gn(s.ctx, r, o));
    }
  },
  beforeDatasetsDraw(s, t, e) {
    if (e.drawTime !== "beforeDatasetsDraw")
      return;
    const n = s.getSortedVisibleDatasetMetas();
    for (let i = n.length - 1; i >= 0; --i) {
      const o = n[i].$filler;
      Mo(o) && gn(s.ctx, o, s.chartArea);
    }
  },
  beforeDatasetDraw(s, t, e) {
    const n = t.meta.$filler;
    !Mo(n) || e.drawTime !== "beforeDatasetDraw" || gn(s.ctx, n, s.chartArea);
  },
  defaults: {
    propagate: !0,
    drawTime: "beforeDatasetDraw"
  }
};
const Oo = (s, t) => {
  let { boxHeight: e = t, boxWidth: n = t } = s;
  return s.usePointStyle && (e = Math.min(e, t), n = s.pointStyleWidth || Math.min(n, t)), {
    boxWidth: n,
    boxHeight: e,
    itemHeight: Math.max(t, e)
  };
}, Bm = (s, t) => s !== null && t !== null && s.datasetIndex === t.datasetIndex && s.index === t.index;
class $o extends Wt {
  constructor(t) {
    super(), this._added = !1, this.legendHitBoxes = [], this._hoveredItem = null, this.doughnutMode = !1, this.chart = t.chart, this.options = t.options, this.ctx = t.ctx, this.legendItems = void 0, this.columnSizes = void 0, this.lineWidths = void 0, this.maxHeight = void 0, this.maxWidth = void 0, this.top = void 0, this.bottom = void 0, this.left = void 0, this.right = void 0, this.height = void 0, this.width = void 0, this._margins = void 0, this.position = void 0, this.weight = void 0, this.fullSize = void 0;
  }
  update(t, e, n) {
    this.maxWidth = t, this.maxHeight = e, this._margins = n, this.setDimensions(), this.buildLabels(), this.fit();
  }
  setDimensions() {
    this.isHorizontal() ? (this.width = this.maxWidth, this.left = this._margins.left, this.right = this.width) : (this.height = this.maxHeight, this.top = this._margins.top, this.bottom = this.height);
  }
  buildLabels() {
    const t = this.options.labels || {};
    let e = at(t.generateLabels, [
      this.chart
    ], this) || [];
    t.filter && (e = e.filter((n) => t.filter(n, this.chart.data))), t.sort && (e = e.sort((n, i) => t.sort(n, i, this.chart.data))), this.options.reverse && e.reverse(), this.legendItems = e;
  }
  fit() {
    const { options: t, ctx: e } = this;
    if (!t.display) {
      this.width = this.height = 0;
      return;
    }
    const n = t.labels, i = xt(n.font), o = i.size, a = this._computeTitleHeight(), { boxWidth: r, itemHeight: l } = Oo(n, o);
    let c, d;
    e.font = i.string, this.isHorizontal() ? (c = this.maxWidth, d = this._fitRows(a, o, r, l) + 10) : (d = this.maxHeight, c = this._fitCols(a, i, r, l) + 10), this.width = Math.min(c, t.maxWidth || this.maxWidth), this.height = Math.min(d, t.maxHeight || this.maxHeight);
  }
  _fitRows(t, e, n, i) {
    const { ctx: o, maxWidth: a, options: { labels: { padding: r } } } = this, l = this.legendHitBoxes = [], c = this.lineWidths = [
      0
    ], d = i + r;
    let h = t;
    o.textAlign = "left", o.textBaseline = "middle";
    let f = -1, g = -d;
    return this.legendItems.forEach((x, m) => {
      const b = n + e / 2 + o.measureText(x.text).width;
      (m === 0 || c[c.length - 1] + b + 2 * r > a) && (h += d, c[c.length - (m > 0 ? 0 : 1)] = 0, g += d, f++), l[m] = {
        left: 0,
        top: g,
        row: f,
        width: b,
        height: i
      }, c[c.length - 1] += b + r;
    }), h;
  }
  _fitCols(t, e, n, i) {
    const { ctx: o, maxHeight: a, options: { labels: { padding: r } } } = this, l = this.legendHitBoxes = [], c = this.columnSizes = [], d = a - t;
    let h = r, f = 0, g = 0, x = 0, m = 0;
    return this.legendItems.forEach((b, y) => {
      const { itemWidth: M, itemHeight: w } = jm(n, e, o, b, i);
      y > 0 && g + w + 2 * r > d && (h += f + r, c.push({
        width: f,
        height: g
      }), x += f + r, m++, f = g = 0), l[y] = {
        left: x,
        top: g,
        col: m,
        width: M,
        height: w
      }, f = Math.max(f, M), g += w + r;
    }), h += f, c.push({
      width: f,
      height: g
    }), h;
  }
  adjustHitBoxes() {
    if (!this.options.display)
      return;
    const t = this._computeTitleHeight(), { legendHitBoxes: e, options: { align: n, labels: { padding: i }, rtl: o } } = this, a = Te(o, this.left, this.width);
    if (this.isHorizontal()) {
      let r = 0, l = bt(n, this.left + i, this.right - this.lineWidths[r]);
      for (const c of e)
        r !== c.row && (r = c.row, l = bt(n, this.left + i, this.right - this.lineWidths[r])), c.top += this.top + t + i, c.left = a.leftForLtr(a.x(l), c.width), l += c.width + i;
    } else {
      let r = 0, l = bt(n, this.top + t + i, this.bottom - this.columnSizes[r].height);
      for (const c of e)
        c.col !== r && (r = c.col, l = bt(n, this.top + t + i, this.bottom - this.columnSizes[r].height)), c.top = l, c.left += this.left + i, c.left = a.leftForLtr(a.x(c.left), c.width), l += c.height + i;
    }
  }
  isHorizontal() {
    return this.options.position === "top" || this.options.position === "bottom";
  }
  draw() {
    if (this.options.display) {
      const t = this.ctx;
      Ys(t, this), this._draw(), qs(t);
    }
  }
  _draw() {
    const { options: t, columnSizes: e, lineWidths: n, ctx: i } = this, { align: o, labels: a } = t, r = ht.color, l = Te(t.rtl, this.left, this.width), c = xt(a.font), { padding: d } = a, h = c.size, f = h / 2;
    let g;
    this.drawTitle(), i.textAlign = l.textAlign("left"), i.textBaseline = "middle", i.lineWidth = 0.5, i.font = c.string;
    const { boxWidth: x, boxHeight: m, itemHeight: b } = Oo(a, h), y = function(L, E, T) {
      if (isNaN(x) || x <= 0 || isNaN(m) || m < 0)
        return;
      i.save();
      const k = Y(T.lineWidth, 1);
      if (i.fillStyle = Y(T.fillStyle, r), i.lineCap = Y(T.lineCap, "butt"), i.lineDashOffset = Y(T.lineDashOffset, 0), i.lineJoin = Y(T.lineJoin, "miter"), i.lineWidth = k, i.strokeStyle = Y(T.strokeStyle, r), i.setLineDash(Y(T.lineDash, [])), a.usePointStyle) {
        const z = {
          radius: m * Math.SQRT2 / 2,
          pointStyle: T.pointStyle,
          rotation: T.rotation,
          borderWidth: k
        }, P = l.xPlus(L, x / 2), W = E + f;
        ha(i, z, P, W, a.pointStyleWidth && x);
      } else {
        const z = E + Math.max((h - m) / 2, 0), P = l.leftForLtr(L, x), W = is(T.borderRadius);
        i.beginPath(), Object.values(W).some((F) => F !== 0) ? vn(i, {
          x: P,
          y: z,
          w: x,
          h: m,
          radius: W
        }) : i.rect(P, z, x, m), i.fill(), k !== 0 && i.stroke();
      }
      i.restore();
    }, M = function(L, E, T) {
      hs(i, T.text, L, E + b / 2, c, {
        strikethrough: T.hidden,
        textAlign: l.textAlign(T.textAlign)
      });
    }, w = this.isHorizontal(), O = this._computeTitleHeight();
    w ? g = {
      x: bt(o, this.left + d, this.right - n[0]),
      y: this.top + d + O,
      line: 0
    } : g = {
      x: this.left + d,
      y: bt(o, this.top + O + d, this.bottom - e[0].height),
      line: 0
    }, _a(this.ctx, t.textDirection);
    const D = b + d;
    this.legendItems.forEach((L, E) => {
      i.strokeStyle = L.fontColor, i.fillStyle = L.fontColor;
      const T = i.measureText(L.text).width, k = l.textAlign(L.textAlign || (L.textAlign = a.textAlign)), z = x + f + T;
      let P = g.x, W = g.y;
      l.setWidth(this.width), w ? E > 0 && P + z + d > this.right && (W = g.y += D, g.line++, P = g.x = bt(o, this.left + d, this.right - n[g.line])) : E > 0 && W + D > this.bottom && (P = g.x = P + e[g.line].width + d, g.line++, W = g.y = bt(o, this.top + O + d, this.bottom - e[g.line].height));
      const F = l.x(P);
      if (y(F, W, L), P = $g(k, P + x + f, w ? P + z : this.right, t.rtl), M(l.x(P), W, L), w)
        g.x += z + d;
      else if (typeof L.text != "string") {
        const nt = c.lineHeight;
        g.y += Ba(L, nt) + d;
      } else
        g.y += D;
    }), xa(this.ctx, t.textDirection);
  }
  drawTitle() {
    const t = this.options, e = t.title, n = xt(e.font), i = Pt(e.padding);
    if (!e.display)
      return;
    const o = Te(t.rtl, this.left, this.width), a = this.ctx, r = e.position, l = n.size / 2, c = i.top + l;
    let d, h = this.left, f = this.width;
    if (this.isHorizontal())
      f = Math.max(...this.lineWidths), d = this.top + c, h = bt(t.align, h, this.right - f);
    else {
      const x = this.columnSizes.reduce((m, b) => Math.max(m, b.height), 0);
      d = c + bt(t.align, this.top, this.bottom - x - t.labels.padding - this._computeTitleHeight());
    }
    const g = bt(r, h, h + f);
    a.textAlign = o.textAlign(Kn(r)), a.textBaseline = "middle", a.strokeStyle = e.color, a.fillStyle = e.color, a.font = n.string, hs(a, e.text, g, d, n);
  }
  _computeTitleHeight() {
    const t = this.options.title, e = xt(t.font), n = Pt(t.padding);
    return t.display ? e.lineHeight + n.height : 0;
  }
  _getLegendItemAt(t, e) {
    let n, i, o;
    if (he(t, this.left, this.right) && he(e, this.top, this.bottom)) {
      for (o = this.legendHitBoxes, n = 0; n < o.length; ++n)
        if (i = o[n], he(t, i.left, i.left + i.width) && he(e, i.top, i.top + i.height))
          return this.legendItems[n];
    }
    return null;
  }
  handleEvent(t) {
    const e = this.options;
    if (!Nm(t.type, e))
      return;
    const n = this._getLegendItemAt(t.x, t.y);
    if (t.type === "mousemove" || t.type === "mouseout") {
      const i = this._hoveredItem, o = Bm(i, n);
      i && !o && at(e.onLeave, [
        t,
        i,
        this
      ], this), this._hoveredItem = n, n && !o && at(e.onHover, [
        t,
        n,
        this
      ], this);
    } else n && at(e.onClick, [
      t,
      n,
      this
    ], this);
  }
}
function jm(s, t, e, n, i) {
  const o = Hm(n, s, t, e), a = Wm(i, n, t.lineHeight);
  return {
    itemWidth: o,
    itemHeight: a
  };
}
function Hm(s, t, e, n) {
  let i = s.text;
  return i && typeof i != "string" && (i = i.reduce((o, a) => o.length > a.length ? o : a)), t + e.size / 2 + n.measureText(i).width;
}
function Wm(s, t, e) {
  let n = s;
  return typeof t.text != "string" && (n = Ba(t, e)), n;
}
function Ba(s, t) {
  const e = s.text ? s.text.length : 0;
  return t * e;
}
function Nm(s, t) {
  return !!((s === "mousemove" || s === "mouseout") && (t.onHover || t.onLeave) || t.onClick && (s === "click" || s === "mouseup"));
}
var Zs = {
  id: "legend",
  _element: $o,
  start(s, t, e) {
    const n = s.legend = new $o({
      ctx: s.ctx,
      options: e,
      chart: s
    });
    Rt.configure(s, n, e), Rt.addBox(s, n);
  },
  stop(s) {
    Rt.removeBox(s, s.legend), delete s.legend;
  },
  beforeUpdate(s, t, e) {
    const n = s.legend;
    Rt.configure(s, n, e), n.options = e;
  },
  afterUpdate(s) {
    const t = s.legend;
    t.buildLabels(), t.adjustHitBoxes();
  },
  afterEvent(s, t) {
    t.replay || s.legend.handleEvent(t.event);
  },
  defaults: {
    display: !0,
    position: "top",
    align: "center",
    fullSize: !0,
    reverse: !1,
    weight: 1e3,
    onClick(s, t, e) {
      const n = t.datasetIndex, i = e.chart;
      i.isDatasetVisible(n) ? (i.hide(n), t.hidden = !0) : (i.show(n), t.hidden = !1);
    },
    onHover: null,
    onLeave: null,
    labels: {
      color: (s) => s.chart.options.color,
      boxWidth: 40,
      padding: 10,
      generateLabels(s) {
        const t = s.data.datasets, { labels: { usePointStyle: e, pointStyle: n, textAlign: i, color: o, useBorderRadius: a, borderRadius: r } } = s.legend.options;
        return s._getSortedDatasetMetas().map((l) => {
          const c = l.controller.getStyle(e ? 0 : void 0), d = Pt(c.borderWidth);
          return {
            text: t[l.index].label,
            fillStyle: c.backgroundColor,
            fontColor: o,
            hidden: !l.visible,
            lineCap: c.borderCapStyle,
            lineDash: c.borderDash,
            lineDashOffset: c.borderDashOffset,
            lineJoin: c.borderJoinStyle,
            lineWidth: (d.width + d.height) / 4,
            strokeStyle: c.borderColor,
            pointStyle: n || c.pointStyle,
            rotation: c.rotation,
            textAlign: i || c.textAlign,
            borderRadius: a && (r || c.borderRadius),
            datasetIndex: l.index
          };
        }, this);
      }
    },
    title: {
      color: (s) => s.chart.options.color,
      display: !1,
      position: "center",
      text: ""
    }
  },
  descriptors: {
    _scriptable: (s) => !s.startsWith("on"),
    labels: {
      _scriptable: (s) => ![
        "generateLabels",
        "filter",
        "sort"
      ].includes(s)
    }
  }
};
class ja extends Wt {
  constructor(t) {
    super(), this.chart = t.chart, this.options = t.options, this.ctx = t.ctx, this._padding = void 0, this.top = void 0, this.bottom = void 0, this.left = void 0, this.right = void 0, this.width = void 0, this.height = void 0, this.position = void 0, this.weight = void 0, this.fullSize = void 0;
  }
  update(t, e) {
    const n = this.options;
    if (this.left = 0, this.top = 0, !n.display) {
      this.width = this.height = this.right = this.bottom = 0;
      return;
    }
    this.width = this.right = t, this.height = this.bottom = e;
    const i = gt(n.text) ? n.text.length : 1;
    this._padding = Pt(n.padding);
    const o = i * xt(n.font).lineHeight + this._padding.height;
    this.isHorizontal() ? this.height = o : this.width = o;
  }
  isHorizontal() {
    const t = this.options.position;
    return t === "top" || t === "bottom";
  }
  _drawArgs(t) {
    const { top: e, left: n, bottom: i, right: o, options: a } = this, r = a.align;
    let l = 0, c, d, h;
    return this.isHorizontal() ? (d = bt(r, n, o), h = e + t, c = o - n) : (a.position === "left" ? (d = n + t, h = bt(r, i, e), l = st * -0.5) : (d = o - t, h = bt(r, e, i), l = st * 0.5), c = i - e), {
      titleX: d,
      titleY: h,
      maxWidth: c,
      rotation: l
    };
  }
  draw() {
    const t = this.ctx, e = this.options;
    if (!e.display)
      return;
    const n = xt(e.font), o = n.lineHeight / 2 + this._padding.top, { titleX: a, titleY: r, maxWidth: l, rotation: c } = this._drawArgs(o);
    hs(t, e.text, 0, 0, n, {
      color: e.color,
      maxWidth: l,
      rotation: c,
      textAlign: Kn(e.align),
      textBaseline: "middle",
      translation: [
        a,
        r
      ]
    });
  }
}
function Vm(s, t) {
  const e = new ja({
    ctx: s.ctx,
    options: t,
    chart: s
  });
  Rt.configure(s, e, t), Rt.addBox(s, e), s.titleBlock = e;
}
var Km = {
  id: "title",
  _element: ja,
  start(s, t, e) {
    Vm(s, e);
  },
  stop(s) {
    const t = s.titleBlock;
    Rt.removeBox(s, t), delete s.titleBlock;
  },
  beforeUpdate(s, t, e) {
    const n = s.titleBlock;
    Rt.configure(s, n, e), n.options = e;
  },
  defaults: {
    align: "center",
    display: !1,
    font: {
      weight: "bold"
    },
    fullSize: !0,
    padding: 10,
    position: "top",
    text: "",
    weight: 2e3
  },
  defaultRoutes: {
    color: "color"
  },
  descriptors: {
    _scriptable: !0,
    _indexable: !1
  }
};
const Ze = {
  average(s) {
    if (!s.length)
      return !1;
    let t, e, n = /* @__PURE__ */ new Set(), i = 0, o = 0;
    for (t = 0, e = s.length; t < e; ++t) {
      const r = s[t].element;
      if (r && r.hasValue()) {
        const l = r.tooltipPosition();
        n.add(l.x), i += l.y, ++o;
      }
    }
    return o === 0 || n.size === 0 ? !1 : {
      x: [
        ...n
      ].reduce((r, l) => r + l) / n.size,
      y: i / o
    };
  },
  nearest(s, t) {
    if (!s.length)
      return !1;
    let e = t.x, n = t.y, i = Number.POSITIVE_INFINITY, o, a, r;
    for (o = 0, a = s.length; o < a; ++o) {
      const l = s[o].element;
      if (l && l.hasValue()) {
        const c = l.getCenterPoint(), d = xn(t, c);
        d < i && (i = d, r = l);
      }
    }
    if (r) {
      const l = r.tooltipPosition();
      e = l.x, n = l.y;
    }
    return {
      x: e,
      y: n
    };
  }
};
function Bt(s, t) {
  return t && (gt(t) ? Array.prototype.push.apply(s, t) : s.push(t)), s;
}
function Kt(s) {
  return (typeof s == "string" || s instanceof String) && s.indexOf(`
`) > -1 ? s.split(`
`) : s;
}
function Um(s, t) {
  const { element: e, datasetIndex: n, index: i } = t, o = s.getDatasetMeta(n).controller, { label: a, value: r } = o.getLabelAndValue(i);
  return {
    chart: s,
    label: a,
    parsed: o.getParsed(i),
    raw: s.data.datasets[n].data[i],
    formattedValue: r,
    dataset: o.getDataset(),
    dataIndex: i,
    datasetIndex: n,
    element: e
  };
}
function zo(s, t) {
  const e = s.chart.ctx, { body: n, footer: i, title: o } = s, { boxWidth: a, boxHeight: r } = t, l = xt(t.bodyFont), c = xt(t.titleFont), d = xt(t.footerFont), h = o.length, f = i.length, g = n.length, x = Pt(t.padding);
  let m = x.height, b = 0, y = n.reduce((O, D) => O + D.before.length + D.lines.length + D.after.length, 0);
  if (y += s.beforeBody.length + s.afterBody.length, h && (m += h * c.lineHeight + (h - 1) * t.titleSpacing + t.titleMarginBottom), y) {
    const O = t.displayColors ? Math.max(r, l.lineHeight) : l.lineHeight;
    m += g * O + (y - g) * l.lineHeight + (y - 1) * t.bodySpacing;
  }
  f && (m += t.footerMarginTop + f * d.lineHeight + (f - 1) * t.footerSpacing);
  let M = 0;
  const w = function(O) {
    b = Math.max(b, e.measureText(O).width + M);
  };
  return e.save(), e.font = c.string, et(s.title, w), e.font = l.string, et(s.beforeBody.concat(s.afterBody), w), M = t.displayColors ? a + 2 + t.boxPadding : 0, et(n, (O) => {
    et(O.before, w), et(O.lines, w), et(O.after, w);
  }), M = 0, e.font = d.string, et(s.footer, w), e.restore(), b += x.width, {
    width: b,
    height: m
  };
}
function Ym(s, t) {
  const { y: e, height: n } = t;
  return e < n / 2 ? "top" : e > s.height - n / 2 ? "bottom" : "center";
}
function qm(s, t, e, n) {
  const { x: i, width: o } = n, a = e.caretSize + e.caretPadding;
  if (s === "left" && i + o + a > t.width || s === "right" && i - o - a < 0)
    return !0;
}
function Xm(s, t, e, n) {
  const { x: i, width: o } = e, { width: a, chartArea: { left: r, right: l } } = s;
  let c = "center";
  return n === "center" ? c = i <= (r + l) / 2 ? "left" : "right" : i <= o / 2 ? c = "left" : i >= a - o / 2 && (c = "right"), qm(c, s, t, e) && (c = "center"), c;
}
function Ao(s, t, e) {
  const n = e.yAlign || t.yAlign || Ym(s, e);
  return {
    xAlign: e.xAlign || t.xAlign || Xm(s, t, e, n),
    yAlign: n
  };
}
function Gm(s, t) {
  let { x: e, width: n } = s;
  return t === "right" ? e -= n : t === "center" && (e -= n / 2), e;
}
function Jm(s, t, e) {
  let { y: n, height: i } = s;
  return t === "top" ? n += e : t === "bottom" ? n -= i + e : n -= i / 2, n;
}
function Ro(s, t, e, n) {
  const { caretSize: i, caretPadding: o, cornerRadius: a } = s, { xAlign: r, yAlign: l } = e, c = i + o, { topLeft: d, topRight: h, bottomLeft: f, bottomRight: g } = is(a);
  let x = Gm(t, r);
  const m = Jm(t, l, c);
  return l === "center" ? r === "left" ? x += c : r === "right" && (x -= c) : r === "left" ? x -= Math.max(d, f) + i : r === "right" && (x += Math.max(h, g) + i), {
    x: St(x, 0, n.width - t.width),
    y: St(m, 0, n.height - t.height)
  };
}
function $s(s, t, e) {
  const n = Pt(e.padding);
  return t === "center" ? s.x + s.width / 2 : t === "right" ? s.x + s.width - n.right : s.x + n.left;
}
function Po(s) {
  return Bt([], Kt(s));
}
function Zm(s, t, e) {
  return be(s, {
    tooltip: t,
    tooltipItems: e,
    type: "tooltip"
  });
}
function Lo(s, t) {
  const e = t && t.dataset && t.dataset.tooltip && t.dataset.tooltip.callbacks;
  return e ? s.override(e) : s;
}
const Ha = {
  beforeTitle: Nt,
  title(s) {
    if (s.length > 0) {
      const t = s[0], e = t.chart.data.labels, n = e ? e.length : 0;
      if (this && this.options && this.options.mode === "dataset")
        return t.dataset.label || "";
      if (t.label)
        return t.label;
      if (n > 0 && t.dataIndex < n)
        return e[t.dataIndex];
    }
    return "";
  },
  afterTitle: Nt,
  beforeBody: Nt,
  beforeLabel: Nt,
  label(s) {
    if (this && this.options && this.options.mode === "dataset")
      return s.label + ": " + s.formattedValue || s.formattedValue;
    let t = s.dataset.label || "";
    t && (t += ": ");
    const e = s.formattedValue;
    return ot(e) || (t += e), t;
  },
  labelColor(s) {
    const e = s.chart.getDatasetMeta(s.datasetIndex).controller.getStyle(s.dataIndex);
    return {
      borderColor: e.borderColor,
      backgroundColor: e.backgroundColor,
      borderWidth: e.borderWidth,
      borderDash: e.borderDash,
      borderDashOffset: e.borderDashOffset,
      borderRadius: 0
    };
  },
  labelTextColor() {
    return this.options.bodyColor;
  },
  labelPointStyle(s) {
    const e = s.chart.getDatasetMeta(s.datasetIndex).controller.getStyle(s.dataIndex);
    return {
      pointStyle: e.pointStyle,
      rotation: e.rotation
    };
  },
  afterLabel: Nt,
  afterBody: Nt,
  beforeFooter: Nt,
  footer: Nt,
  afterFooter: Nt
};
function Ct(s, t, e, n) {
  const i = s[t].call(e, n);
  return typeof i > "u" ? Ha[t].call(e, n) : i;
}
class Tn extends Wt {
  constructor(t) {
    super(), this.opacity = 0, this._active = [], this._eventPosition = void 0, this._size = void 0, this._cachedAnimations = void 0, this._tooltipItems = [], this.$animations = void 0, this.$context = void 0, this.chart = t.chart, this.options = t.options, this.dataPoints = void 0, this.title = void 0, this.beforeBody = void 0, this.body = void 0, this.afterBody = void 0, this.footer = void 0, this.xAlign = void 0, this.yAlign = void 0, this.x = void 0, this.y = void 0, this.height = void 0, this.width = void 0, this.caretX = void 0, this.caretY = void 0, this.labelColors = void 0, this.labelPointStyles = void 0, this.labelTextColors = void 0;
  }
  initialize(t) {
    this.options = t, this._cachedAnimations = void 0, this.$context = void 0;
  }
  _resolveAnimations() {
    const t = this._cachedAnimations;
    if (t)
      return t;
    const e = this.chart, n = this.options.setContext(this.getContext()), i = n.enabled && e.options.animation && n.animations, o = new Sa(this.chart, i);
    return i._cacheable && (this._cachedAnimations = Object.freeze(o)), o;
  }
  getContext() {
    return this.$context || (this.$context = Zm(this.chart.getContext(), this, this._tooltipItems));
  }
  getTitle(t, e) {
    const { callbacks: n } = e, i = Ct(n, "beforeTitle", this, t), o = Ct(n, "title", this, t), a = Ct(n, "afterTitle", this, t);
    let r = [];
    return r = Bt(r, Kt(i)), r = Bt(r, Kt(o)), r = Bt(r, Kt(a)), r;
  }
  getBeforeBody(t, e) {
    return Po(Ct(e.callbacks, "beforeBody", this, t));
  }
  getBody(t, e) {
    const { callbacks: n } = e, i = [];
    return et(t, (o) => {
      const a = {
        before: [],
        lines: [],
        after: []
      }, r = Lo(n, o);
      Bt(a.before, Kt(Ct(r, "beforeLabel", this, o))), Bt(a.lines, Ct(r, "label", this, o)), Bt(a.after, Kt(Ct(r, "afterLabel", this, o))), i.push(a);
    }), i;
  }
  getAfterBody(t, e) {
    return Po(Ct(e.callbacks, "afterBody", this, t));
  }
  getFooter(t, e) {
    const { callbacks: n } = e, i = Ct(n, "beforeFooter", this, t), o = Ct(n, "footer", this, t), a = Ct(n, "afterFooter", this, t);
    let r = [];
    return r = Bt(r, Kt(i)), r = Bt(r, Kt(o)), r = Bt(r, Kt(a)), r;
  }
  _createItems(t) {
    const e = this._active, n = this.chart.data, i = [], o = [], a = [];
    let r = [], l, c;
    for (l = 0, c = e.length; l < c; ++l)
      r.push(Um(this.chart, e[l]));
    return t.filter && (r = r.filter((d, h, f) => t.filter(d, h, f, n))), t.itemSort && (r = r.sort((d, h) => t.itemSort(d, h, n))), et(r, (d) => {
      const h = Lo(t.callbacks, d);
      i.push(Ct(h, "labelColor", this, d)), o.push(Ct(h, "labelPointStyle", this, d)), a.push(Ct(h, "labelTextColor", this, d));
    }), this.labelColors = i, this.labelPointStyles = o, this.labelTextColors = a, this.dataPoints = r, r;
  }
  update(t, e) {
    const n = this.options.setContext(this.getContext()), i = this._active;
    let o, a = [];
    if (!i.length)
      this.opacity !== 0 && (o = {
        opacity: 0
      });
    else {
      const r = Ze[n.position].call(this, i, this._eventPosition);
      a = this._createItems(n), this.title = this.getTitle(a, n), this.beforeBody = this.getBeforeBody(a, n), this.body = this.getBody(a, n), this.afterBody = this.getAfterBody(a, n), this.footer = this.getFooter(a, n);
      const l = this._size = zo(this, n), c = Object.assign({}, r, l), d = Ao(this.chart, n, c), h = Ro(n, c, d, this.chart);
      this.xAlign = d.xAlign, this.yAlign = d.yAlign, o = {
        opacity: 1,
        x: h.x,
        y: h.y,
        width: l.width,
        height: l.height,
        caretX: r.x,
        caretY: r.y
      };
    }
    this._tooltipItems = a, this.$context = void 0, o && this._resolveAnimations().update(this, o), t && n.external && n.external.call(this, {
      chart: this.chart,
      tooltip: this,
      replay: e
    });
  }
  drawCaret(t, e, n, i) {
    const o = this.getCaretPosition(t, n, i);
    e.lineTo(o.x1, o.y1), e.lineTo(o.x2, o.y2), e.lineTo(o.x3, o.y3);
  }
  getCaretPosition(t, e, n) {
    const { xAlign: i, yAlign: o } = this, { caretSize: a, cornerRadius: r } = n, { topLeft: l, topRight: c, bottomLeft: d, bottomRight: h } = is(r), { x: f, y: g } = t, { width: x, height: m } = e;
    let b, y, M, w, O, D;
    return o === "center" ? (O = g + m / 2, i === "left" ? (b = f, y = b - a, w = O + a, D = O - a) : (b = f + x, y = b + a, w = O - a, D = O + a), M = b) : (i === "left" ? y = f + Math.max(l, d) + a : i === "right" ? y = f + x - Math.max(c, h) - a : y = this.caretX, o === "top" ? (w = g, O = w - a, b = y - a, M = y + a) : (w = g + m, O = w + a, b = y + a, M = y - a), D = w), {
      x1: b,
      x2: y,
      x3: M,
      y1: w,
      y2: O,
      y3: D
    };
  }
  drawTitle(t, e, n) {
    const i = this.title, o = i.length;
    let a, r, l;
    if (o) {
      const c = Te(n.rtl, this.x, this.width);
      for (t.x = $s(this, n.titleAlign, n), e.textAlign = c.textAlign(n.titleAlign), e.textBaseline = "middle", a = xt(n.titleFont), r = n.titleSpacing, e.fillStyle = n.titleColor, e.font = a.string, l = 0; l < o; ++l)
        e.fillText(i[l], c.x(t.x), t.y + a.lineHeight / 2), t.y += a.lineHeight + r, l + 1 === o && (t.y += n.titleMarginBottom - r);
    }
  }
  _drawColorBox(t, e, n, i, o) {
    const a = this.labelColors[n], r = this.labelPointStyles[n], { boxHeight: l, boxWidth: c } = o, d = xt(o.bodyFont), h = $s(this, "left", o), f = i.x(h), g = l < d.lineHeight ? (d.lineHeight - l) / 2 : 0, x = e.y + g;
    if (o.usePointStyle) {
      const m = {
        radius: Math.min(c, l) / 2,
        pointStyle: r.pointStyle,
        rotation: r.rotation,
        borderWidth: 1
      }, b = i.leftForLtr(f, c) + c / 2, y = x + l / 2;
      t.strokeStyle = o.multiKeyBackground, t.fillStyle = o.multiKeyBackground, kn(t, m, b, y), t.strokeStyle = a.borderColor, t.fillStyle = a.backgroundColor, kn(t, m, b, y);
    } else {
      t.lineWidth = X(a.borderWidth) ? Math.max(...Object.values(a.borderWidth)) : a.borderWidth || 1, t.strokeStyle = a.borderColor, t.setLineDash(a.borderDash || []), t.lineDashOffset = a.borderDashOffset || 0;
      const m = i.leftForLtr(f, c), b = i.leftForLtr(i.xPlus(f, 1), c - 2), y = is(a.borderRadius);
      Object.values(y).some((M) => M !== 0) ? (t.beginPath(), t.fillStyle = o.multiKeyBackground, vn(t, {
        x: m,
        y: x,
        w: c,
        h: l,
        radius: y
      }), t.fill(), t.stroke(), t.fillStyle = a.backgroundColor, t.beginPath(), vn(t, {
        x: b,
        y: x + 1,
        w: c - 2,
        h: l - 2,
        radius: y
      }), t.fill()) : (t.fillStyle = o.multiKeyBackground, t.fillRect(m, x, c, l), t.strokeRect(m, x, c, l), t.fillStyle = a.backgroundColor, t.fillRect(b, x + 1, c - 2, l - 2));
    }
    t.fillStyle = this.labelTextColors[n];
  }
  drawBody(t, e, n) {
    const { body: i } = this, { bodySpacing: o, bodyAlign: a, displayColors: r, boxHeight: l, boxWidth: c, boxPadding: d } = n, h = xt(n.bodyFont);
    let f = h.lineHeight, g = 0;
    const x = Te(n.rtl, this.x, this.width), m = function(T) {
      e.fillText(T, x.x(t.x + g), t.y + f / 2), t.y += f + o;
    }, b = x.textAlign(a);
    let y, M, w, O, D, L, E;
    for (e.textAlign = a, e.textBaseline = "middle", e.font = h.string, t.x = $s(this, b, n), e.fillStyle = n.bodyColor, et(this.beforeBody, m), g = r && b !== "right" ? a === "center" ? c / 2 + d : c + 2 + d : 0, O = 0, L = i.length; O < L; ++O) {
      for (y = i[O], M = this.labelTextColors[O], e.fillStyle = M, et(y.before, m), w = y.lines, r && w.length && (this._drawColorBox(e, t, O, x, n), f = Math.max(h.lineHeight, l)), D = 0, E = w.length; D < E; ++D)
        m(w[D]), f = h.lineHeight;
      et(y.after, m);
    }
    g = 0, f = h.lineHeight, et(this.afterBody, m), t.y -= o;
  }
  drawFooter(t, e, n) {
    const i = this.footer, o = i.length;
    let a, r;
    if (o) {
      const l = Te(n.rtl, this.x, this.width);
      for (t.x = $s(this, n.footerAlign, n), t.y += n.footerMarginTop, e.textAlign = l.textAlign(n.footerAlign), e.textBaseline = "middle", a = xt(n.footerFont), e.fillStyle = n.footerColor, e.font = a.string, r = 0; r < o; ++r)
        e.fillText(i[r], l.x(t.x), t.y + a.lineHeight / 2), t.y += a.lineHeight + n.footerSpacing;
    }
  }
  drawBackground(t, e, n, i) {
    const { xAlign: o, yAlign: a } = this, { x: r, y: l } = t, { width: c, height: d } = n, { topLeft: h, topRight: f, bottomLeft: g, bottomRight: x } = is(i.cornerRadius);
    e.fillStyle = i.backgroundColor, e.strokeStyle = i.borderColor, e.lineWidth = i.borderWidth, e.beginPath(), e.moveTo(r + h, l), a === "top" && this.drawCaret(t, e, n, i), e.lineTo(r + c - f, l), e.quadraticCurveTo(r + c, l, r + c, l + f), a === "center" && o === "right" && this.drawCaret(t, e, n, i), e.lineTo(r + c, l + d - x), e.quadraticCurveTo(r + c, l + d, r + c - x, l + d), a === "bottom" && this.drawCaret(t, e, n, i), e.lineTo(r + g, l + d), e.quadraticCurveTo(r, l + d, r, l + d - g), a === "center" && o === "left" && this.drawCaret(t, e, n, i), e.lineTo(r, l + h), e.quadraticCurveTo(r, l, r + h, l), e.closePath(), e.fill(), i.borderWidth > 0 && e.stroke();
  }
  _updateAnimationTarget(t) {
    const e = this.chart, n = this.$animations, i = n && n.x, o = n && n.y;
    if (i || o) {
      const a = Ze[t.position].call(this, this._active, this._eventPosition);
      if (!a)
        return;
      const r = this._size = zo(this, t), l = Object.assign({}, a, this._size), c = Ao(e, t, l), d = Ro(t, l, c, e);
      (i._to !== d.x || o._to !== d.y) && (this.xAlign = c.xAlign, this.yAlign = c.yAlign, this.width = r.width, this.height = r.height, this.caretX = a.x, this.caretY = a.y, this._resolveAnimations().update(this, d));
    }
  }
  _willRender() {
    return !!this.opacity;
  }
  draw(t) {
    const e = this.options.setContext(this.getContext());
    let n = this.opacity;
    if (!n)
      return;
    this._updateAnimationTarget(e);
    const i = {
      width: this.width,
      height: this.height
    }, o = {
      x: this.x,
      y: this.y
    };
    n = Math.abs(n) < 1e-3 ? 0 : n;
    const a = Pt(e.padding), r = this.title.length || this.beforeBody.length || this.body.length || this.afterBody.length || this.footer.length;
    e.enabled && r && (t.save(), t.globalAlpha = n, this.drawBackground(o, t, i, e), _a(t, e.textDirection), o.y += a.top, this.drawTitle(o, t, e), this.drawBody(o, t, e), this.drawFooter(o, t, e), xa(t, e.textDirection), t.restore());
  }
  getActiveElements() {
    return this._active || [];
  }
  setActiveElements(t, e) {
    const n = this._active, i = t.map(({ datasetIndex: r, index: l }) => {
      const c = this.chart.getDatasetMeta(r);
      if (!c)
        throw new Error("Cannot find a dataset at index " + r);
      return {
        datasetIndex: r,
        element: c.data[l],
        index: l
      };
    }), o = !Es(n, i), a = this._positionChanged(i, e);
    (o || a) && (this._active = i, this._eventPosition = e, this._ignoreReplayEvents = !0, this.update(!0));
  }
  handleEvent(t, e, n = !0) {
    if (e && this._ignoreReplayEvents)
      return !1;
    this._ignoreReplayEvents = !1;
    const i = this.options, o = this._active || [], a = this._getActiveElements(t, o, e, n), r = this._positionChanged(a, t), l = e || !Es(a, o) || r;
    return l && (this._active = a, (i.enabled || i.external) && (this._eventPosition = {
      x: t.x,
      y: t.y
    }, this.update(!0, e))), l;
  }
  _getActiveElements(t, e, n, i) {
    const o = this.options;
    if (t.type === "mouseout")
      return [];
    if (!i)
      return e.filter((r) => this.chart.data.datasets[r.datasetIndex] && this.chart.getDatasetMeta(r.datasetIndex).controller.getParsed(r.index) !== void 0);
    const a = this.chart.getElementsAtEventForMode(t, o.mode, o, n);
    return o.reverse && a.reverse(), a;
  }
  _positionChanged(t, e) {
    const { caretX: n, caretY: i, options: o } = this, a = Ze[o.position].call(this, t, e);
    return a !== !1 && (n !== a.x || i !== a.y);
  }
}
N(Tn, "positioners", Ze);
var Qs = {
  id: "tooltip",
  _element: Tn,
  positioners: Ze,
  afterInit(s, t, e) {
    e && (s.tooltip = new Tn({
      chart: s,
      options: e
    }));
  },
  beforeUpdate(s, t, e) {
    s.tooltip && s.tooltip.initialize(e);
  },
  reset(s, t, e) {
    s.tooltip && s.tooltip.initialize(e);
  },
  afterDraw(s) {
    const t = s.tooltip;
    if (t && t._willRender()) {
      const e = {
        tooltip: t
      };
      if (s.notifyPlugins("beforeTooltipDraw", {
        ...e,
        cancelable: !0
      }) === !1)
        return;
      t.draw(s.ctx), s.notifyPlugins("afterTooltipDraw", e);
    }
  },
  afterEvent(s, t) {
    if (s.tooltip) {
      const e = t.replay;
      s.tooltip.handleEvent(t.event, e, t.inChartArea) && (t.changed = !0);
    }
  },
  defaults: {
    enabled: !0,
    external: null,
    position: "average",
    backgroundColor: "rgba(0,0,0,0.8)",
    titleColor: "#fff",
    titleFont: {
      weight: "bold"
    },
    titleSpacing: 2,
    titleMarginBottom: 6,
    titleAlign: "left",
    bodyColor: "#fff",
    bodySpacing: 2,
    bodyFont: {},
    bodyAlign: "left",
    footerColor: "#fff",
    footerSpacing: 2,
    footerMarginTop: 6,
    footerFont: {
      weight: "bold"
    },
    footerAlign: "left",
    padding: 6,
    caretPadding: 2,
    caretSize: 5,
    cornerRadius: 6,
    boxHeight: (s, t) => t.bodyFont.size,
    boxWidth: (s, t) => t.bodyFont.size,
    multiKeyBackground: "#fff",
    displayColors: !0,
    boxPadding: 0,
    borderColor: "rgba(0,0,0,0)",
    borderWidth: 0,
    animation: {
      duration: 400,
      easing: "easeOutQuart"
    },
    animations: {
      numbers: {
        type: "number",
        properties: [
          "x",
          "y",
          "width",
          "height",
          "caretX",
          "caretY"
        ]
      },
      opacity: {
        easing: "linear",
        duration: 200
      }
    },
    callbacks: Ha
  },
  defaultRoutes: {
    bodyFont: "font",
    footerFont: "font",
    titleFont: "font"
  },
  descriptors: {
    _scriptable: (s) => s !== "filter" && s !== "itemSort" && s !== "external",
    _indexable: !1,
    callbacks: {
      _scriptable: !1,
      _indexable: !1
    },
    animation: {
      _fallback: !1
    },
    animations: {
      _fallback: "animation"
    }
  },
  additionalOptionScopes: [
    "interaction"
  ]
};
const Qm = (s, t, e, n) => (typeof t == "string" ? (e = s.push(t) - 1, n.unshift({
  index: e,
  label: t
})) : isNaN(t) && (e = null), e);
function tb(s, t, e, n) {
  const i = s.indexOf(t);
  if (i === -1)
    return Qm(s, t, e, n);
  const o = s.lastIndexOf(t);
  return i !== o ? e : i;
}
const eb = (s, t) => s === null ? null : St(Math.round(s), 0, t);
function Io(s) {
  const t = this.getLabels();
  return s >= 0 && s < t.length ? t[s] : s;
}
class Dn extends Re {
  constructor(t) {
    super(t), this._startValue = void 0, this._valueRange = 0, this._addedLabels = [];
  }
  init(t) {
    const e = this._addedLabels;
    if (e.length) {
      const n = this.getLabels();
      for (const { index: i, label: o } of e)
        n[i] === o && n.splice(i, 1);
      this._addedLabels = [];
    }
    super.init(t);
  }
  parse(t, e) {
    if (ot(t))
      return null;
    const n = this.getLabels();
    return e = isFinite(e) && n[e] === t ? e : tb(n, t, Y(e, t), this._addedLabels), eb(e, n.length - 1);
  }
  determineDataLimits() {
    const { minDefined: t, maxDefined: e } = this.getUserBounds();
    let { min: n, max: i } = this.getMinMax(!0);
    this.options.bounds === "ticks" && (t || (n = 0), e || (i = this.getLabels().length - 1)), this.min = n, this.max = i;
  }
  buildTicks() {
    const t = this.min, e = this.max, n = this.options.offset, i = [];
    let o = this.getLabels();
    o = t === 0 && e === o.length - 1 ? o : o.slice(t, e + 1), this._valueRange = Math.max(o.length - (n ? 0 : 1), 1), this._startValue = this.min - (n ? 0.5 : 0);
    for (let a = t; a <= e; a++)
      i.push({
        value: a
      });
    return i;
  }
  getLabelForValue(t) {
    return Io.call(this, t);
  }
  configure() {
    super.configure(), this.isHorizontal() || (this._reversePixels = !this._reversePixels);
  }
  getPixelForValue(t) {
    return typeof t != "number" && (t = this.parse(t)), t === null ? NaN : this.getPixelForDecimal((t - this._startValue) / this._valueRange);
  }
  getPixelForTick(t) {
    const e = this.ticks;
    return t < 0 || t > e.length - 1 ? null : this.getPixelForValue(e[t].value);
  }
  getValueForPixel(t) {
    return Math.round(this._startValue + this.getDecimalForPixel(t) * this._valueRange);
  }
  getBasePixel() {
    return this.bottom;
  }
}
N(Dn, "id", "category"), N(Dn, "defaults", {
  ticks: {
    callback: Io
  }
});
function sb(s, t) {
  const e = [], { bounds: i, step: o, min: a, max: r, precision: l, count: c, maxTicks: d, maxDigits: h, includeBounds: f } = s, g = o || 1, x = d - 1, { min: m, max: b } = t, y = !ot(a), M = !ot(r), w = !ot(c), O = (b - m) / (h + 1);
  let D = Li((b - m) / x / g) * g, L, E, T, k;
  if (D < 1e-14 && !y && !M)
    return [
      {
        value: m
      },
      {
        value: b
      }
    ];
  k = Math.ceil(b / D) - Math.floor(m / D), k > x && (D = Li(k * D / x / g) * g), ot(l) || (L = Math.pow(10, l), D = Math.ceil(D * L) / L), i === "ticks" ? (E = Math.floor(m / D) * D, T = Math.ceil(b / D) * D) : (E = m, T = b), y && M && o && yg((r - a) / o, D / 1e3) ? (k = Math.round(Math.min((r - a) / D, d)), D = (r - a) / k, E = a, T = r) : w ? (E = y ? a : E, T = M ? r : T, k = c - 1, D = (T - E) / k) : (k = (T - E) / D, es(k, Math.round(k), D / 1e3) ? k = Math.round(k) : k = Math.ceil(k));
  const z = Math.max(Ii(D), Ii(E));
  L = Math.pow(10, ot(l) ? z : l), E = Math.round(E * L) / L, T = Math.round(T * L) / L;
  let P = 0;
  for (y && (f && E !== a ? (e.push({
    value: a
  }), E < a && P++, es(Math.round((E + P * D) * L) / L, a, Eo(a, O, s)) && P++) : E < a && P++); P < k; ++P) {
    const W = Math.round((E + P * D) * L) / L;
    if (M && W > r)
      break;
    e.push({
      value: W
    });
  }
  return M && f && T !== r ? e.length && es(e[e.length - 1].value, r, Eo(r, O, s)) ? e[e.length - 1].value = r : e.push({
    value: r
  }) : (!M || T === r) && e.push({
    value: T
  }), e;
}
function Eo(s, t, { horizontal: e, minRotation: n }) {
  const i = Yt(n), o = (e ? Math.sin(i) : Math.cos(i)) || 1e-3, a = 0.75 * t * ("" + s).length;
  return Math.min(t / o, a);
}
class nb extends Re {
  constructor(t) {
    super(t), this.start = void 0, this.end = void 0, this._startValue = void 0, this._endValue = void 0, this._valueRange = 0;
  }
  parse(t, e) {
    return ot(t) || (typeof t == "number" || t instanceof Number) && !isFinite(+t) ? null : +t;
  }
  handleTickRangeOptions() {
    const { beginAtZero: t } = this.options, { minDefined: e, maxDefined: n } = this.getUserBounds();
    let { min: i, max: o } = this;
    const a = (l) => i = e ? i : l, r = (l) => o = n ? o : l;
    if (t) {
      const l = $e(i), c = $e(o);
      l < 0 && c < 0 ? r(0) : l > 0 && c > 0 && a(0);
    }
    if (i === o) {
      let l = o === 0 ? 1 : Math.abs(o * 0.05);
      r(o + l), t || a(i - l);
    }
    this.min = i, this.max = o;
  }
  getTickLimit() {
    const t = this.options.ticks;
    let { maxTicksLimit: e, stepSize: n } = t, i;
    return n ? (i = Math.ceil(this.max / n) - Math.floor(this.min / n) + 1, i > 1e3 && (console.warn(`scales.${this.id}.ticks.stepSize: ${n} would result generating up to ${i} ticks. Limiting to 1000.`), i = 1e3)) : (i = this.computeTickLimit(), e = e || 11), e && (i = Math.min(e, i)), i;
  }
  computeTickLimit() {
    return Number.POSITIVE_INFINITY;
  }
  buildTicks() {
    const t = this.options, e = t.ticks;
    let n = this.getTickLimit();
    n = Math.max(2, n);
    const i = {
      maxTicks: n,
      bounds: t.bounds,
      min: t.min,
      max: t.max,
      precision: e.precision,
      step: e.stepSize,
      count: e.count,
      maxDigits: this._maxDigits(),
      horizontal: this.isHorizontal(),
      minRotation: e.minRotation || 0,
      includeBounds: e.includeBounds !== !1
    }, o = this._range || this, a = sb(i, o);
    return t.bounds === "ticks" && kg(a, this, "value"), t.reverse ? (a.reverse(), this.start = this.max, this.end = this.min) : (this.start = this.min, this.end = this.max), a;
  }
  configure() {
    const t = this.ticks;
    let e = this.min, n = this.max;
    if (super.configure(), this.options.offset && t.length) {
      const i = (n - e) / Math.max(t.length - 1, 1) / 2;
      e -= i, n += i;
    }
    this._startValue = e, this._endValue = n, this._valueRange = n - e;
  }
  getLabelForValue(t) {
    return Yn(t, this.chart.options.locale, this.options.ticks.format);
  }
}
class On extends nb {
  determineDataLimits() {
    const { min: t, max: e } = this.getMinMax(!0);
    this.min = yt(t) ? t : 0, this.max = yt(e) ? e : 1, this.handleTickRangeOptions();
  }
  computeTickLimit() {
    const t = this.isHorizontal(), e = t ? this.width : this.height, n = Yt(this.options.ticks.minRotation), i = (t ? Math.sin(n) : Math.cos(n)) || 1e-3, o = this._resolveTickFontOptions(0);
    return Math.ceil(e / Math.min(40, o.lineHeight / i));
  }
  getPixelForValue(t) {
    return t === null ? NaN : this.getPixelForDecimal((t - this._startValue) / this._valueRange);
  }
  getValueForPixel(t) {
    return this._startValue + this.getDecimalForPixel(t) * this._valueRange;
  }
}
N(On, "id", "linear"), N(On, "defaults", {
  ticks: {
    callback: ua.formatters.numeric
  }
});
const tn = {
  millisecond: {
    common: !0,
    size: 1,
    steps: 1e3
  },
  second: {
    common: !0,
    size: 1e3,
    steps: 60
  },
  minute: {
    common: !0,
    size: 6e4,
    steps: 60
  },
  hour: {
    common: !0,
    size: 36e5,
    steps: 24
  },
  day: {
    common: !0,
    size: 864e5,
    steps: 30
  },
  week: {
    common: !1,
    size: 6048e5,
    steps: 4
  },
  month: {
    common: !0,
    size: 2628e6,
    steps: 12
  },
  quarter: {
    common: !1,
    size: 7884e6,
    steps: 4
  },
  year: {
    common: !0,
    size: 3154e7
  }
}, Tt = /* @__PURE__ */ Object.keys(tn);
function Fo(s, t) {
  return s - t;
}
function Bo(s, t) {
  if (ot(t))
    return null;
  const e = s._adapter, { parser: n, round: i, isoWeekday: o } = s._parseOpts;
  let a = t;
  return typeof n == "function" && (a = n(a)), yt(a) || (a = typeof n == "string" ? e.parse(a, n) : e.parse(a)), a === null ? null : (i && (a = i === "week" && (cs(o) || o === !0) ? e.startOf(a, "isoWeek", o) : e.startOf(a, i)), +a);
}
function jo(s, t, e, n) {
  const i = Tt.length;
  for (let o = Tt.indexOf(s); o < i - 1; ++o) {
    const a = tn[Tt[o]], r = a.steps ? a.steps : Number.MAX_SAFE_INTEGER;
    if (a.common && Math.ceil((e - t) / (r * a.size)) <= n)
      return Tt[o];
  }
  return Tt[i - 1];
}
function ib(s, t, e, n, i) {
  for (let o = Tt.length - 1; o >= Tt.indexOf(e); o--) {
    const a = Tt[o];
    if (tn[a].common && s._adapter.diff(i, n, a) >= t - 1)
      return a;
  }
  return Tt[e ? Tt.indexOf(e) : 0];
}
function ob(s) {
  for (let t = Tt.indexOf(s) + 1, e = Tt.length; t < e; ++t)
    if (tn[Tt[t]].common)
      return Tt[t];
}
function Ho(s, t, e) {
  if (!e)
    s[t] = !0;
  else if (e.length) {
    const { lo: n, hi: i } = Vn(e, t), o = e[n] >= t ? e[n] : e[i];
    s[o] = !0;
  }
}
function ab(s, t, e, n) {
  const i = s._adapter, o = +i.startOf(t[0].value, n), a = t[t.length - 1].value;
  let r, l;
  for (r = o; r <= a; r = +i.add(r, 1, n))
    l = e[r], l >= 0 && (t[l].major = !0);
  return t;
}
function Wo(s, t, e) {
  const n = [], i = {}, o = t.length;
  let a, r;
  for (a = 0; a < o; ++a)
    r = t[a], i[r] = a, n.push({
      value: r,
      major: !1
    });
  return o === 0 || !e ? n : ab(s, n, i, e);
}
class Vs extends Re {
  constructor(t) {
    super(t), this._cache = {
      data: [],
      labels: [],
      all: []
    }, this._unit = "day", this._majorUnit = void 0, this._offsets = {}, this._normalized = !1, this._parseOpts = void 0;
  }
  init(t, e = {}) {
    const n = t.time || (t.time = {}), i = this._adapter = new X0._date(t.adapters.date);
    i.init(e), ts(n.displayFormats, i.formats()), this._parseOpts = {
      parser: n.parser,
      round: n.round,
      isoWeekday: n.isoWeekday
    }, super.init(t), this._normalized = e.normalized;
  }
  parse(t, e) {
    return t === void 0 ? null : Bo(this, t);
  }
  beforeLayout() {
    super.beforeLayout(), this._cache = {
      data: [],
      labels: [],
      all: []
    };
  }
  determineDataLimits() {
    const t = this.options, e = this._adapter, n = t.time.unit || "day";
    let { min: i, max: o, minDefined: a, maxDefined: r } = this.getUserBounds();
    function l(c) {
      !a && !isNaN(c.min) && (i = Math.min(i, c.min)), !r && !isNaN(c.max) && (o = Math.max(o, c.max));
    }
    (!a || !r) && (l(this._getLabelBounds()), (t.bounds !== "ticks" || t.ticks.source !== "labels") && l(this.getMinMax(!1))), i = yt(i) && !isNaN(i) ? i : +e.startOf(Date.now(), n), o = yt(o) && !isNaN(o) ? o : +e.endOf(Date.now(), n) + 1, this.min = Math.min(i, o - 1), this.max = Math.max(i + 1, o);
  }
  _getLabelBounds() {
    const t = this.getLabelTimestamps();
    let e = Number.POSITIVE_INFINITY, n = Number.NEGATIVE_INFINITY;
    return t.length && (e = t[0], n = t[t.length - 1]), {
      min: e,
      max: n
    };
  }
  buildTicks() {
    const t = this.options, e = t.time, n = t.ticks, i = n.source === "labels" ? this.getLabelTimestamps() : this._generate();
    t.bounds === "ticks" && i.length && (this.min = this._userMin || i[0], this.max = this._userMax || i[i.length - 1]);
    const o = this.min, a = this.max, r = Cg(i, o, a);
    return this._unit = e.unit || (n.autoSkip ? jo(e.minUnit, this.min, this.max, this._getLabelCapacity(o)) : ib(this, r.length, e.minUnit, this.min, this.max)), this._majorUnit = !n.major.enabled || this._unit === "year" ? void 0 : ob(this._unit), this.initOffsets(i), t.reverse && r.reverse(), Wo(this, r, this._majorUnit);
  }
  afterAutoSkip() {
    this.options.offsetAfterAutoskip && this.initOffsets(this.ticks.map((t) => +t.value));
  }
  initOffsets(t = []) {
    let e = 0, n = 0, i, o;
    this.options.offset && t.length && (i = this.getDecimalForValue(t[0]), t.length === 1 ? e = 1 - i : e = (this.getDecimalForValue(t[1]) - i) / 2, o = this.getDecimalForValue(t[t.length - 1]), t.length === 1 ? n = o : n = (o - this.getDecimalForValue(t[t.length - 2])) / 2);
    const a = t.length < 3 ? 0.5 : 0.25;
    e = St(e, 0, a), n = St(n, 0, a), this._offsets = {
      start: e,
      end: n,
      factor: 1 / (e + 1 + n)
    };
  }
  _generate() {
    const t = this._adapter, e = this.min, n = this.max, i = this.options, o = i.time, a = o.unit || jo(o.minUnit, e, n, this._getLabelCapacity(e)), r = Y(i.ticks.stepSize, 1), l = a === "week" ? o.isoWeekday : !1, c = cs(l) || l === !0, d = {};
    let h = e, f, g;
    if (c && (h = +t.startOf(h, "isoWeek", l)), h = +t.startOf(h, c ? "day" : a), t.diff(n, e, a) > 1e5 * r)
      throw new Error(e + " and " + n + " are too far apart with stepSize of " + r + " " + a);
    const x = i.ticks.source === "data" && this.getDataTimestamps();
    for (f = h, g = 0; f < n; f = +t.add(f, r, a), g++)
      Ho(d, f, x);
    return (f === n || i.bounds === "ticks" || g === 1) && Ho(d, f, x), Object.keys(d).sort(Fo).map((m) => +m);
  }
  getLabelForValue(t) {
    const e = this._adapter, n = this.options.time;
    return n.tooltipFormat ? e.format(t, n.tooltipFormat) : e.format(t, n.displayFormats.datetime);
  }
  format(t, e) {
    const i = this.options.time.displayFormats, o = this._unit, a = e || i[o];
    return this._adapter.format(t, a);
  }
  _tickFormatFunction(t, e, n, i) {
    const o = this.options, a = o.ticks.callback;
    if (a)
      return at(a, [
        t,
        e,
        n
      ], this);
    const r = o.time.displayFormats, l = this._unit, c = this._majorUnit, d = l && r[l], h = c && r[c], f = n[e], g = c && h && f && f.major;
    return this._adapter.format(t, i || (g ? h : d));
  }
  generateTickLabels(t) {
    let e, n, i;
    for (e = 0, n = t.length; e < n; ++e)
      i = t[e], i.label = this._tickFormatFunction(i.value, e, t);
  }
  getDecimalForValue(t) {
    return t === null ? NaN : (t - this.min) / (this.max - this.min);
  }
  getPixelForValue(t) {
    const e = this._offsets, n = this.getDecimalForValue(t);
    return this.getPixelForDecimal((e.start + n) * e.factor);
  }
  getValueForPixel(t) {
    const e = this._offsets, n = this.getDecimalForPixel(t) / e.factor - e.end;
    return this.min + n * (this.max - this.min);
  }
  _getLabelSize(t) {
    const e = this.options.ticks, n = this.ctx.measureText(t).width, i = Yt(this.isHorizontal() ? e.maxRotation : e.minRotation), o = Math.cos(i), a = Math.sin(i), r = this._resolveTickFontOptions(0).size;
    return {
      w: n * o + r * a,
      h: n * a + r * o
    };
  }
  _getLabelCapacity(t) {
    const e = this.options.time, n = e.displayFormats, i = n[e.unit] || n.millisecond, o = this._tickFormatFunction(t, 0, Wo(this, [
      t
    ], this._majorUnit), i), a = this._getLabelSize(o), r = Math.floor(this.isHorizontal() ? this.width / a.w : this.height / a.h) - 1;
    return r > 0 ? r : 1;
  }
  getDataTimestamps() {
    let t = this._cache.data || [], e, n;
    if (t.length)
      return t;
    const i = this.getMatchingVisibleMetas();
    if (this._normalized && i.length)
      return this._cache.data = i[0].controller.getAllParsedValues(this);
    for (e = 0, n = i.length; e < n; ++e)
      t = t.concat(i[e].controller.getAllParsedValues(this));
    return this._cache.data = this.normalize(t);
  }
  getLabelTimestamps() {
    const t = this._cache.labels || [];
    let e, n;
    if (t.length)
      return t;
    const i = this.getLabels();
    for (e = 0, n = i.length; e < n; ++e)
      t.push(Bo(this, i[e]));
    return this._cache.labels = this._normalized ? t : this.normalize(t);
  }
  normalize(t) {
    return Dg(t.sort(Fo));
  }
}
N(Vs, "id", "time"), N(Vs, "defaults", {
  bounds: "data",
  adapters: {},
  time: {
    parser: !1,
    unit: !1,
    round: !1,
    isoWeekday: !1,
    minUnit: "millisecond",
    displayFormats: {}
  },
  ticks: {
    source: "auto",
    callback: !1,
    major: {
      enabled: !1
    }
  }
});
function zs(s, t, e) {
  let n = 0, i = s.length - 1, o, a, r, l;
  e ? (t >= s[n].pos && t <= s[i].pos && ({ lo: n, hi: i } = fe(s, "pos", t)), { pos: o, time: r } = s[n], { pos: a, time: l } = s[i]) : (t >= s[n].time && t <= s[i].time && ({ lo: n, hi: i } = fe(s, "time", t)), { time: o, pos: r } = s[n], { time: a, pos: l } = s[i]);
  const c = a - o;
  return c ? r + (l - r) * (t - o) / c : r;
}
class No extends Vs {
  constructor(t) {
    super(t), this._table = [], this._minPos = void 0, this._tableRange = void 0;
  }
  initOffsets() {
    const t = this._getTimestampsForTable(), e = this._table = this.buildLookupTable(t);
    this._minPos = zs(e, this.min), this._tableRange = zs(e, this.max) - this._minPos, super.initOffsets(t);
  }
  buildLookupTable(t) {
    const { min: e, max: n } = this, i = [], o = [];
    let a, r, l, c, d;
    for (a = 0, r = t.length; a < r; ++a)
      c = t[a], c >= e && c <= n && i.push(c);
    if (i.length < 2)
      return [
        {
          time: e,
          pos: 0
        },
        {
          time: n,
          pos: 1
        }
      ];
    for (a = 0, r = i.length; a < r; ++a)
      d = i[a + 1], l = i[a - 1], c = i[a], Math.round((d + l) / 2) !== c && o.push({
        time: c,
        pos: a / (r - 1)
      });
    return o;
  }
  _generate() {
    const t = this.min, e = this.max;
    let n = super.getDataTimestamps();
    return (!n.includes(t) || !n.length) && n.splice(0, 0, t), (!n.includes(e) || n.length === 1) && n.push(e), n.sort((i, o) => i - o);
  }
  _getTimestampsForTable() {
    let t = this._cache.all || [];
    if (t.length)
      return t;
    const e = this.getDataTimestamps(), n = this.getLabelTimestamps();
    return e.length && n.length ? t = this.normalize(e.concat(n)) : t = e.length ? e : n, t = this._cache.all = t, t;
  }
  getDecimalForValue(t) {
    return (zs(this._table, t) - this._minPos) / this._tableRange;
  }
  getValueForPixel(t) {
    const e = this._offsets, n = this.getDecimalForPixel(t) / e.factor - e.end;
    return zs(this._table, n * this._tableRange + this._minPos, !0);
  }
}
N(No, "id", "timeseries"), N(No, "defaults", Vs.defaults);
const Wa = {
  data: {
    type: Object,
    required: !0
  },
  options: {
    type: Object,
    default: () => ({})
  },
  plugins: {
    type: Array,
    default: () => []
  },
  datasetIdKey: {
    type: String,
    default: "label"
  },
  updateMode: {
    type: String,
    default: void 0
  }
}, rb = {
  ariaLabel: {
    type: String
  },
  ariaDescribedby: {
    type: String
  }
}, lb = {
  type: {
    type: String,
    required: !0
  },
  destroyDelay: {
    type: Number,
    default: 0
    // No delay by default
  },
  ...Wa,
  ...rb
}, cb = nr[0] === "2" ? (s, t) => Object.assign(s, {
  attrs: t
}) : (s, t) => Object.assign(s, t);
function Se(s) {
  return Vo(s) ? bn(s) : s;
}
function db(s) {
  let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : s;
  return Vo(t) ? new Proxy(s, {}) : s;
}
function ub(s, t) {
  const e = s.options;
  e && t && Object.assign(e, t);
}
function Na(s, t) {
  s.labels = t;
}
function Va(s, t, e) {
  const n = [];
  s.datasets = t.map((i) => {
    const o = s.datasets.find((a) => a[e] === i[e]);
    return !o || !i.data || n.includes(o) ? {
      ...i
    } : (n.push(o), Object.assign(o, i), o);
  });
}
function hb(s, t) {
  const e = {
    labels: [],
    datasets: []
  };
  return Na(e, s.labels), Va(e, s.datasets, t), e;
}
const fb = Mt({
  props: lb,
  setup(s, t) {
    let { expose: e, slots: n } = t;
    const i = q(null), o = An(null);
    e({
      chart: o
    });
    const a = () => {
      if (!i.value) return;
      const { type: c, data: d, options: h, plugins: f, datasetIdKey: g } = s, x = hb(d, g), m = db(x, d);
      o.value = new _e(i.value, {
        type: c,
        data: m,
        options: {
          ...h
        },
        plugins: f
      });
    }, r = () => {
      const c = bn(o.value);
      c && (s.destroyDelay > 0 ? setTimeout(() => {
        c.destroy(), o.value = null;
      }, s.destroyDelay) : (c.destroy(), o.value = null));
    }, l = (c) => {
      c.update(s.updateMode);
    };
    return Is(a), $n(r), Et([
      () => s.options,
      () => s.data
    ], (c, d) => {
      let [h, f] = c, [g, x] = d;
      const m = bn(o.value);
      if (!m)
        return;
      let b = !1;
      if (h) {
        const y = Se(h), M = Se(g);
        y && y !== M && (ub(m, y), b = !0);
      }
      if (f) {
        const y = Se(f.labels), M = Se(x.labels), w = Se(f.datasets), O = Se(x.datasets);
        y !== M && (Na(m.config.data, y), b = !0), w && w !== O && (Va(m.config.data, w, s.datasetIdKey), b = !0);
      }
      b && Me(() => {
        l(m);
      });
    }, {
      deep: !0
    }), () => mn("canvas", {
      role: "img",
      "aria-label": s.ariaLabel,
      "aria-describedby": s.ariaDescribedby,
      ref: i
    }, [
      mn("p", {}, [
        n.default ? n.default() : ""
      ])
    ]);
  }
});
function Ka(s, t) {
  return _e.register(t), Mt({
    props: Wa,
    setup(e, n) {
      let { expose: i } = n;
      const o = An(null), a = (r) => {
        o.value = r == null ? void 0 : r.chart;
      };
      return i({
        chart: o
      }), () => mn(fb, cb({
        ref: a
      }, {
        type: s,
        ...e
      }));
    }
  });
}
const Ks = /* @__PURE__ */ Ka("doughnut", Ge), gb = /* @__PURE__ */ Ka("line", As), pb = { class: "bg-gray-50/50 dark:bg-dark-700/30" }, mb = {
  key: 0,
  class: "flex items-center justify-center py-3"
}, bb = {
  key: 1,
  class: "py-2 text-center text-xs text-gray-400"
}, _b = {
  key: 2,
  class: "w-full text-xs"
}, xb = ["title"], yb = { class: "py-1 text-right text-gray-500 dark:text-gray-400" }, kb = { class: "py-1 text-right text-gray-500 dark:text-gray-400" }, vb = { class: "py-1 text-right text-zo-signal-600 dark:text-zo-signal-400" }, wb = {
  key: 0,
  class: "py-1 text-right text-zo-alert-500 dark:text-zo-alert-400"
}, Sb = { class: "py-1 pr-1 text-right text-gray-400 dark:text-gray-500" }, ei = /* @__PURE__ */ Mt({
  __name: "UserBreakdownSubTable",
  props: {
    items: {},
    loading: { type: Boolean, default: !1 },
    showAccountCost: { type: Boolean, default: !0 }
  },
  setup(s) {
    const { t } = $t(), e = s, n = H(() => e.showAccountCost), i = (r) => r >= 1e9 ? `${(r / 1e9).toFixed(2)}B` : r >= 1e6 ? `${(r / 1e6).toFixed(2)}M` : r >= 1e3 ? `${(r / 1e3).toFixed(2)}K` : r.toLocaleString(), o = (r) => {
      const l = r ?? 0;
      return l >= 1e3 ? (l / 1e3).toFixed(2) + "K" : l >= 1 ? l.toFixed(2) : l >= 0.01 ? l.toFixed(3) : l.toFixed(4);
    }, a = (r) => r == null ? "—" : `$${o(r)}`;
    return (r, l) => (v(), S("div", pb, [
      s.loading ? (v(), S("div", mb, [
        tt(Oe)
      ])) : s.items.length === 0 ? (v(), S("div", bb, p(_(t)("admin.dashboard.noDataAvailable")), 1)) : (v(), S("table", _b, [
        u("tbody", null, [
          (v(!0), S(it, null, _t(s.items, (c) => (v(), S("tr", {
            key: c.user_id,
            class: "border-t border-gray-100/50 dark:border-dark-700/50"
          }, [
            u("td", {
              class: "max-w-[120px] truncate py-1 pl-6 text-gray-600 dark:text-gray-300",
              title: c.email
            }, p(c.email || `User #${c.user_id}`), 9, xb),
            u("td", yb, p(c.requests.toLocaleString()), 1),
            u("td", kb, p(i(c.total_tokens)), 1),
            u("td", vb, " $" + p(o(c.actual_cost)), 1),
            n.value ? (v(), S("td", wb, p(a(c.account_cost)), 1)) : I("", !0),
            u("td", Sb, " $" + p(o(c.cost)), 1)
          ]))), 128))
        ])
      ]))
    ]));
  }
}), Mb = { class: "card p-4" }, Cb = { class: "text-sm font-semibold text-gray-900 dark:text-white" }, Tb = { class: "flex flex-wrap items-center justify-end gap-2" }, Db = {
  key: 0,
  class: "inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-dark-700 dark:bg-dark-800"
}, Ob = {
  key: 1,
  class: "inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-dark-700 dark:bg-dark-800"
}, $b = {
  key: 2,
  class: "inline-flex rounded-lg bg-gray-100 p-1 dark:bg-dark-800"
}, zb = {
  key: 0,
  class: "flex h-48 items-center justify-center"
}, Ab = {
  key: 1,
  class: "flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
}, Rb = { class: "h-48 w-48 shrink-0" }, Pb = { class: "max-h-48 w-full min-w-0 flex-1 overflow-auto" }, Lb = { class: "w-full text-xs" }, Ib = { class: "text-gray-500 dark:text-gray-400" }, Eb = { class: "pb-2 text-left" }, Fb = { class: "pb-2 text-right" }, Bb = { class: "pb-2 text-right" }, jb = { class: "pb-2 text-right" }, Hb = {
  key: 0,
  class: "pb-2 text-right"
}, Wb = { class: "pb-2 text-right" }, Nb = ["onClick"], Vb = ["title"], Kb = { class: "inline-flex items-center gap-1" }, Ub = {
  key: 0,
  class: "h-3 w-3 shrink-0",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
}, Yb = {
  key: 1,
  class: "h-3 w-3 shrink-0",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
}, qb = { class: "py-1.5 text-right text-gray-600 dark:text-gray-400" }, Xb = { class: "py-1.5 text-right text-gray-600 dark:text-gray-400" }, Gb = { class: "py-1.5 text-right text-zo-signal-600 dark:text-zo-signal-400" }, Jb = {
  key: 0,
  class: "py-1.5 text-right text-zo-alert-500 dark:text-zo-alert-400"
}, Zb = { class: "py-1.5 text-right text-gray-400 dark:text-gray-500" }, Qb = { key: 0 }, t_ = ["colspan"], e_ = {
  key: 2,
  class: "flex h-48 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
}, s_ = {
  key: 3,
  class: "flex h-48 items-center justify-center"
}, n_ = {
  key: 4,
  class: "flex h-48 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
}, i_ = {
  key: 5,
  class: "flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
}, o_ = { class: "h-48 w-48 shrink-0" }, a_ = { class: "max-h-48 w-full min-w-0 flex-1 overflow-auto" }, r_ = { class: "w-full text-xs" }, l_ = { class: "text-gray-500 dark:text-gray-400" }, c_ = { class: "pb-2 text-left" }, d_ = { class: "pb-2 text-right" }, u_ = { class: "pb-2 text-right" }, h_ = { class: "pb-2 text-right" }, f_ = ["onClick"], g_ = { class: "py-1.5" }, p_ = { class: "flex min-w-0 items-center gap-2" }, m_ = { class: "shrink-0 text-[11px] font-semibold text-gray-500 dark:text-gray-400" }, b_ = ["title"], __ = { class: "py-1.5 text-right text-gray-600 dark:text-gray-400" }, x_ = { class: "py-1.5 text-right text-gray-600 dark:text-gray-400" }, y_ = { class: "py-1.5 text-right text-zo-signal-600 dark:text-zo-signal-400" }, k_ = {
  key: 6,
  class: "flex h-48 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
}, Xx = /* @__PURE__ */ Mt({
  __name: "ModelDistributionChart",
  props: {
    modelStats: {},
    upstreamModelStats: { default: () => [] },
    mappingModelStats: { default: () => [] },
    source: { default: "requested" },
    enableRankingView: { type: Boolean, default: !1 },
    rankingItems: { default: () => [] },
    rankingTotalActualCost: { default: 0 },
    rankingTotalRequests: { default: 0 },
    rankingTotalTokens: { default: 0 },
    loading: { type: Boolean, default: !1 },
    metric: { default: "tokens" },
    showSourceToggle: { type: Boolean, default: !1 },
    showMetricToggle: { type: Boolean, default: !1 },
    enableBreakdown: { type: Boolean, default: !0 },
    showAccountCost: { type: Boolean, default: !0 },
    rankingLoading: { type: Boolean, default: !1 },
    rankingError: { type: Boolean, default: !1 },
    startDate: {},
    endDate: {},
    filters: {}
  },
  emits: ["update:metric", "update:source", "ranking-click"],
  setup(s, { emit: t }) {
    _e.register(ge, Qs, Zs);
    const { t: e } = $t(), n = s, i = q(null), o = q([]), a = q(!1), r = async (k, z) => {
      const P = `${k}-${z}`;
      if (i.value === P) {
        i.value = null;
        return;
      }
      i.value = P, a.value = !0, o.value = [];
      try {
        const W = await Rn({
          ...n.filters,
          start_date: n.startDate,
          end_date: n.endDate,
          model: z,
          model_source: n.source
        });
        o.value = W.users || [];
      } catch {
        o.value = [];
      } finally {
        a.value = !1;
      }
    }, l = t, c = H(() => n.enableRankingView), d = H(() => n.showAccountCost), h = H(() => d.value ? 6 : 5), f = q("model_distribution"), g = [
      "#3b82f6",
      "#7c5cfc",
      "#a855f7",
      "#ef4444",
      "#8b5cf6",
      "#ec4899",
      "#06b6d4",
      "#f43f5e",
      "#6366f1",
      "#93c5fd",
      "#60a5fa",
      "#c084fc"
    ], x = H(() => {
      const k = n.source === "upstream" ? n.upstreamModelStats : n.source === "mapping" ? n.mappingModelStats : n.modelStats;
      if (!(k != null && k.length)) return [];
      const z = n.metric === "actual_cost" ? "actual_cost" : "total_tokens";
      return [...k].sort((P, W) => At(W[z]) - At(P[z]));
    }), m = H(() => x.value.length ? {
      labels: x.value.map((k) => k.model),
      datasets: [
        {
          data: x.value.map((k) => At(n.metric === "actual_cost" ? k.actual_cost : k.total_tokens)),
          backgroundColor: g.slice(0, x.value.length),
          borderWidth: 0
        }
      ]
    } : null), b = H(() => {
      var W;
      if (!((W = n.rankingItems) != null && W.length)) return null;
      const k = n.rankingItems.map((F, nt) => `#${nt + 1} ${E(F)}`), z = n.rankingItems.map((F) => At(F.actual_cost)), P = g.slice(0, n.rankingItems.length);
      return y.value && (k.push(e("admin.dashboard.spendingRankingOther")), z.push(y.value.actual_cost), P.push("#94a3b8")), {
        labels: k,
        datasets: [
          {
            data: z,
            backgroundColor: P,
            borderWidth: 0
          }
        ]
      };
    }), y = H(() => {
      var U;
      if (!((U = n.rankingItems) != null && U.length)) return null;
      const k = n.rankingItems.reduce((G, J) => G + At(J.actual_cost), 0), z = n.rankingItems.reduce((G, J) => G + At(J.requests), 0), P = n.rankingItems.reduce((G, J) => G + At(J.tokens), 0), W = Math.max((n.rankingTotalActualCost || 0) - k, 0), F = Math.max((n.rankingTotalRequests || 0) - z, 0), nt = Math.max((n.rankingTotalTokens || 0) - P, 0);
      return W <= 1e-6 && F <= 0 && nt <= 0 ? null : {
        user_id: 0,
        email: "",
        username: "",
        actual_cost: W,
        requests: F,
        tokens: nt,
        isOther: !0
      };
    }), M = H(() => {
      var k;
      return (k = n.rankingItems) != null && k.length ? y.value ? [...n.rankingItems, y.value] : [...n.rankingItems] : [];
    }), w = H(() => ({
      responsive: !0,
      maintainAspectRatio: !1,
      plugins: {
        legend: {
          display: !1
        },
        tooltip: {
          callbacks: {
            label: (k) => {
              const z = k.raw, P = k.dataset.data.reduce((nt, U) => nt + U, 0), W = P > 0 ? (z / P * 100).toFixed(1) : "0.0", F = n.metric === "actual_cost" ? `$${Ht(z)}` : D(z);
              return `${k.label}: ${F} (${W}%)`;
            }
          }
        }
      }
    })), O = H(() => ({
      responsive: !0,
      maintainAspectRatio: !1,
      plugins: {
        legend: {
          display: !1
        },
        tooltip: {
          callbacks: {
            label: (k) => {
              const z = k.raw, P = k.dataset.data.reduce((F, nt) => F + nt, 0), W = P > 0 ? (z / P * 100).toFixed(1) : "0.0";
              return `${k.label}: $${Ht(z)} (${W}%)`;
            }
          }
        }
      }
    })), D = (k) => k >= 1e9 ? `${(k / 1e9).toFixed(2)}B` : k >= 1e6 ? `${(k / 1e6).toFixed(2)}M` : k >= 1e3 ? `${(k / 1e3).toFixed(2)}K` : k.toLocaleString(), L = (k) => At(k).toLocaleString(), E = (k) => {
      var z, P;
      return (z = k.username) != null && z.trim() ? k.username.trim() : (P = k.email) != null && P.trim() ? k.email.trim() : e("admin.redeem.userPrefix", { id: k.user_id });
    }, T = (k) => k.isOther ? e("admin.dashboard.spendingRankingOther") : E(k);
    return (k, z) => (v(), S("div", Mb, [
      u("div", {
        class: V(["mb-4 flex items-center justify-between gap-3", { "flex-wrap": s.showSourceToggle }])
      }, [
        u("h3", Cb, p(!c.value || f.value === "model_distribution" ? _(e)("admin.dashboard.modelDistribution") : _(e)("admin.dashboard.spendingRankingTitle")), 1),
        u("div", Tb, [
          s.showSourceToggle ? (v(), S("div", Db, [
            u("button", {
              type: "button",
              class: V(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", s.source === "requested" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
              onClick: z[0] || (z[0] = (P) => l("update:source", "requested"))
            }, p(_(e)("usage.requestedModel")), 3),
            u("button", {
              type: "button",
              class: V(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", s.source === "upstream" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
              onClick: z[1] || (z[1] = (P) => l("update:source", "upstream"))
            }, p(_(e)("usage.upstreamModel")), 3),
            u("button", {
              type: "button",
              class: V(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", s.source === "mapping" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
              onClick: z[2] || (z[2] = (P) => l("update:source", "mapping"))
            }, p(_(e)("usage.mapping")), 3)
          ])) : I("", !0),
          s.showMetricToggle ? (v(), S("div", Ob, [
            u("button", {
              type: "button",
              class: V(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", s.metric === "tokens" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
              onClick: z[3] || (z[3] = (P) => l("update:metric", "tokens"))
            }, p(_(e)("admin.dashboard.metricTokens")), 3),
            u("button", {
              type: "button",
              class: V(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", s.metric === "actual_cost" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
              onClick: z[4] || (z[4] = (P) => l("update:metric", "actual_cost"))
            }, p(_(e)("admin.dashboard.metricActualCost")), 3)
          ])) : I("", !0),
          c.value ? (v(), S("div", $b, [
            u("button", {
              type: "button",
              class: V([
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                f.value === "model_distribution" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              ]),
              onClick: z[5] || (z[5] = (P) => f.value = "model_distribution")
            }, p(_(e)("admin.dashboard.viewModelDistribution")), 3),
            u("button", {
              type: "button",
              class: V([
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                f.value === "spending_ranking" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              ]),
              onClick: z[6] || (z[6] = (P) => f.value = "spending_ranking")
            }, p(_(e)("admin.dashboard.viewSpendingRanking")), 3)
          ])) : I("", !0)
        ])
      ], 2),
      f.value === "model_distribution" && s.loading ? (v(), S("div", zb, [
        tt(Oe)
      ])) : f.value === "model_distribution" && x.value.length > 0 && m.value ? (v(), S("div", Ab, [
        u("div", Rb, [
          tt(_(Ks), {
            data: m.value,
            options: w.value
          }, null, 8, ["data", "options"])
        ]),
        u("div", Pb, [
          u("table", Lb, [
            u("thead", null, [
              u("tr", Ib, [
                u("th", Eb, p(_(e)("admin.dashboard.model")), 1),
                u("th", Fb, p(_(e)("admin.dashboard.requests")), 1),
                u("th", Bb, p(_(e)("admin.dashboard.tokens")), 1),
                u("th", jb, p(_(e)("admin.dashboard.actual")), 1),
                d.value ? (v(), S("th", Hb, p(_(e)("admin.dashboard.accountCost")), 1)) : I("", !0),
                u("th", Wb, p(_(e)("admin.dashboard.standard")), 1)
              ])
            ]),
            u("tbody", null, [
              (v(!0), S(it, null, _t(x.value, (P) => (v(), S(it, {
                key: P.model
              }, [
                u("tr", {
                  class: V(["border-t border-gray-100 transition-colors dark:border-dark-700", s.enableBreakdown ? "cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-700/40" : ""]),
                  onClick: (W) => s.enableBreakdown && r("model", P.model)
                }, [
                  u("td", {
                    class: V(["max-w-[100px] truncate py-1.5 font-medium", s.enableBreakdown ? "text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300" : "text-gray-900 dark:text-white"]),
                    title: P.model
                  }, [
                    u("span", Kb, [
                      s.enableBreakdown && i.value === `model-${P.model}` ? (v(), S("svg", Ub, [...z[7] || (z[7] = [
                        u("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M19 9l-7 7-7-7"
                        }, null, -1)
                      ])])) : s.enableBreakdown ? (v(), S("svg", Yb, [...z[8] || (z[8] = [
                        u("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M9 5l7 7-7 7"
                        }, null, -1)
                      ])])) : I("", !0),
                      kt(" " + p(P.model), 1)
                    ])
                  ], 10, Vb),
                  u("td", qb, p(L(P.requests)), 1),
                  u("td", Xb, p(D(P.total_tokens)), 1),
                  u("td", Gb, " $" + p(_(Ht)(P.actual_cost)), 1),
                  d.value ? (v(), S("td", Jb, p(P.account_cost == null ? "—" : `$${_(Ht)(P.account_cost)}`), 1)) : I("", !0),
                  u("td", Zb, " $" + p(_(Ht)(P.cost)), 1)
                ], 10, Nb),
                i.value === `model-${P.model}` ? (v(), S("tr", Qb, [
                  u("td", {
                    colspan: h.value,
                    class: "p-0"
                  }, [
                    tt(ei, {
                      items: o.value,
                      loading: a.value,
                      "show-account-cost": d.value
                    }, null, 8, ["items", "loading", "show-account-cost"])
                  ], 8, t_)
                ])) : I("", !0)
              ], 64))), 128))
            ])
          ])
        ])
      ])) : f.value === "model_distribution" ? (v(), S("div", e_, p(_(e)("admin.dashboard.noDataAvailable")), 1)) : s.rankingLoading ? (v(), S("div", s_, [
        tt(Oe)
      ])) : s.rankingError ? (v(), S("div", n_, p(_(e)("admin.dashboard.failedToLoad")), 1)) : M.value.length > 0 && b.value ? (v(), S("div", i_, [
        u("div", o_, [
          tt(_(Ks), {
            data: b.value,
            options: O.value
          }, null, 8, ["data", "options"])
        ]),
        u("div", a_, [
          u("table", r_, [
            u("thead", null, [
              u("tr", l_, [
                u("th", c_, p(_(e)("admin.dashboard.spendingRankingUser")), 1),
                u("th", d_, p(_(e)("admin.dashboard.spendingRankingRequests")), 1),
                u("th", u_, p(_(e)("admin.dashboard.spendingRankingTokens")), 1),
                u("th", h_, p(_(e)("admin.dashboard.spendingRankingSpend")), 1)
              ])
            ]),
            u("tbody", null, [
              (v(!0), S(it, null, _t(M.value, (P, W) => (v(), S("tr", {
                key: P.isOther ? "others" : `${P.user_id}-${W}`,
                class: V(["border-t border-gray-100 transition-colors dark:border-dark-700", P.isOther ? "bg-gray-50/70 dark:bg-dark-700/20" : "cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-700/40"]),
                onClick: (F) => P.isOther ? void 0 : l("ranking-click", P)
              }, [
                u("td", g_, [
                  u("div", p_, [
                    u("span", m_, p(P.isOther ? "Σ" : `#${W + 1}`), 1),
                    u("span", {
                      class: "block max-w-[140px] truncate font-medium text-gray-900 dark:text-white",
                      title: T(P)
                    }, p(T(P)), 9, b_)
                  ])
                ]),
                u("td", __, p(L(P.requests)), 1),
                u("td", x_, p(D(P.tokens)), 1),
                u("td", y_, " $" + p(_(Ht)(P.actual_cost)), 1)
              ], 10, f_))), 128))
            ])
          ])
        ])
      ])) : (v(), S("div", k_, p(_(e)("admin.dashboard.noDataAvailable")), 1))
    ]));
  }
}), v_ = { class: "card p-4" }, w_ = { class: "mb-4 flex items-center justify-between gap-3" }, S_ = { class: "text-sm font-semibold text-gray-900 dark:text-white" }, M_ = {
  key: 0,
  class: "inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-dark-700 dark:bg-dark-800"
}, C_ = {
  key: 0,
  class: "flex h-48 items-center justify-center"
}, T_ = {
  key: 1,
  class: "flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
}, D_ = { class: "h-48 w-48 shrink-0" }, O_ = { class: "max-h-48 w-full min-w-0 flex-1 overflow-auto" }, $_ = { class: "w-full text-xs" }, z_ = { class: "text-gray-500 dark:text-gray-400" }, A_ = { class: "pb-2 text-left" }, R_ = { class: "pb-2 text-right" }, P_ = { class: "pb-2 text-right" }, L_ = { class: "pb-2 text-right" }, I_ = {
  key: 0,
  class: "pb-2 text-right"
}, E_ = { class: "pb-2 text-right" }, F_ = ["onClick"], B_ = ["title"], j_ = { class: "inline-flex items-center gap-1" }, H_ = {
  key: 0,
  class: "h-3 w-3 shrink-0",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
}, W_ = {
  key: 1,
  class: "h-3 w-3 shrink-0",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
}, N_ = { class: "py-1.5 text-right text-gray-600 dark:text-gray-400" }, V_ = { class: "py-1.5 text-right text-gray-600 dark:text-gray-400" }, K_ = { class: "py-1.5 text-right text-zo-signal-600 dark:text-zo-signal-400" }, U_ = {
  key: 0,
  class: "py-1.5 text-right text-zo-alert-500 dark:text-zo-alert-400"
}, Y_ = { class: "py-1.5 text-right text-gray-400 dark:text-gray-500" }, q_ = { key: 0 }, X_ = ["colspan"], G_ = {
  key: 2,
  class: "flex h-48 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
}, Gx = /* @__PURE__ */ Mt({
  __name: "GroupDistributionChart",
  props: {
    groupStats: {},
    loading: { type: Boolean, default: !1 },
    metric: { default: "tokens" },
    showMetricToggle: { type: Boolean, default: !1 },
    enableBreakdown: { type: Boolean, default: !0 },
    showAccountCost: { type: Boolean, default: !0 },
    startDate: {},
    endDate: {},
    filters: {}
  },
  emits: ["update:metric"],
  setup(s, { emit: t }) {
    _e.register(ge, Qs, Zs);
    const { t: e } = $t(), n = s, i = t, o = q(null), a = q([]), r = q(!1), l = H(() => n.showAccountCost), c = H(() => l.value ? 6 : 5), d = async (y, M) => {
      const w = `${y}-${M}`;
      if (o.value === w) {
        o.value = null;
        return;
      }
      o.value = w, r.value = !0, a.value = [];
      try {
        const O = await Rn({
          ...n.filters,
          start_date: n.startDate,
          end_date: n.endDate,
          group_id: Number(M)
        });
        a.value = O.users || [];
      } catch {
        a.value = [];
      } finally {
        r.value = !1;
      }
    }, h = [
      "#3b82f6",
      "#7c5cfc",
      "#a855f7",
      "#ef4444",
      "#8b5cf6",
      "#ec4899",
      "#06b6d4",
      "#f43f5e",
      "#6366f1",
      "#93c5fd"
    ], f = H(() => {
      var M;
      if (!((M = n.groupStats) != null && M.length)) return [];
      const y = n.metric === "actual_cost" ? "actual_cost" : "total_tokens";
      return [...n.groupStats].sort((w, O) => At(O[y]) - At(w[y]));
    }), g = H(() => {
      var y;
      return (y = n.groupStats) != null && y.length ? {
        labels: f.value.map((M) => M.group_name || String(M.group_id)),
        datasets: [
          {
            data: f.value.map((M) => At(n.metric === "actual_cost" ? M.actual_cost : M.total_tokens)),
            backgroundColor: h.slice(0, f.value.length),
            borderWidth: 0
          }
        ]
      } : null;
    }), x = H(() => ({
      responsive: !0,
      maintainAspectRatio: !1,
      plugins: {
        legend: {
          display: !1
        },
        tooltip: {
          callbacks: {
            label: (y) => {
              const M = y.raw, w = y.dataset.data.reduce((L, E) => L + E, 0), O = w > 0 ? (M / w * 100).toFixed(1) : "0.0", D = n.metric === "actual_cost" ? `$${Ht(M)}` : m(M);
              return `${y.label}: ${D} (${O}%)`;
            }
          }
        }
      }
    })), m = (y) => y >= 1e9 ? `${(y / 1e9).toFixed(2)}B` : y >= 1e6 ? `${(y / 1e6).toFixed(2)}M` : y >= 1e3 ? `${(y / 1e3).toFixed(2)}K` : y.toLocaleString(), b = (y) => At(y).toLocaleString();
    return (y, M) => (v(), S("div", v_, [
      u("div", w_, [
        u("h3", S_, p(_(e)("admin.dashboard.groupDistribution")), 1),
        s.showMetricToggle ? (v(), S("div", M_, [
          u("button", {
            type: "button",
            class: V(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", s.metric === "tokens" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
            onClick: M[0] || (M[0] = (w) => i("update:metric", "tokens"))
          }, p(_(e)("admin.dashboard.metricTokens")), 3),
          u("button", {
            type: "button",
            class: V(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", s.metric === "actual_cost" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
            onClick: M[1] || (M[1] = (w) => i("update:metric", "actual_cost"))
          }, p(_(e)("admin.dashboard.metricActualCost")), 3)
        ])) : I("", !0)
      ]),
      s.loading ? (v(), S("div", C_, [
        tt(Oe)
      ])) : f.value.length > 0 && g.value ? (v(), S("div", T_, [
        u("div", D_, [
          tt(_(Ks), {
            data: g.value,
            options: x.value
          }, null, 8, ["data", "options"])
        ]),
        u("div", O_, [
          u("table", $_, [
            u("thead", null, [
              u("tr", z_, [
                u("th", A_, p(_(e)("admin.dashboard.group")), 1),
                u("th", R_, p(_(e)("admin.dashboard.requests")), 1),
                u("th", P_, p(_(e)("admin.dashboard.tokens")), 1),
                u("th", L_, p(_(e)("admin.dashboard.actual")), 1),
                l.value ? (v(), S("th", I_, p(_(e)("admin.dashboard.accountCost")), 1)) : I("", !0),
                u("th", E_, p(_(e)("admin.dashboard.standard")), 1)
              ])
            ]),
            u("tbody", null, [
              (v(!0), S(it, null, _t(f.value, (w) => (v(), S(it, {
                key: w.group_id
              }, [
                u("tr", {
                  class: V(["border-t border-gray-100 transition-colors dark:border-dark-700", s.enableBreakdown && w.group_id > 0 ? "cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-700/40" : ""]),
                  onClick: (O) => s.enableBreakdown && w.group_id > 0 && d("group", w.group_id)
                }, [
                  u("td", {
                    class: V(["max-w-[100px] truncate py-1.5 font-medium", s.enableBreakdown && w.group_id > 0 ? "text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300" : "text-gray-900 dark:text-white"]),
                    title: w.group_name || String(w.group_id)
                  }, [
                    u("span", j_, [
                      s.enableBreakdown && w.group_id > 0 && o.value === `group-${w.group_id}` ? (v(), S("svg", H_, [...M[2] || (M[2] = [
                        u("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M19 9l-7 7-7-7"
                        }, null, -1)
                      ])])) : s.enableBreakdown && w.group_id > 0 ? (v(), S("svg", W_, [...M[3] || (M[3] = [
                        u("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M9 5l7 7-7 7"
                        }, null, -1)
                      ])])) : I("", !0),
                      kt(" " + p(w.group_name || _(e)("admin.dashboard.noGroup")), 1)
                    ])
                  ], 10, B_),
                  u("td", N_, p(b(w.requests)), 1),
                  u("td", V_, p(m(w.total_tokens)), 1),
                  u("td", K_, " $" + p(_(Ht)(w.actual_cost)), 1),
                  l.value ? (v(), S("td", U_, p(w.account_cost == null ? "—" : `$${_(Ht)(w.account_cost)}`), 1)) : I("", !0),
                  u("td", Y_, " $" + p(_(Ht)(w.cost)), 1)
                ], 10, F_),
                o.value === `group-${w.group_id}` ? (v(), S("tr", q_, [
                  u("td", {
                    colspan: c.value,
                    class: "p-0"
                  }, [
                    tt(ei, {
                      items: a.value,
                      loading: r.value,
                      "show-account-cost": l.value
                    }, null, 8, ["items", "loading", "show-account-cost"])
                  ], 8, X_)
                ])) : I("", !0)
              ], 64))), 128))
            ])
          ])
        ])
      ])) : (v(), S("div", G_, p(_(e)("admin.dashboard.noDataAvailable")), 1))
    ]));
  }
});
function qe(s) {
  const t = Number.isFinite(Number(s)) ? Number(s) : 0;
  return t >= 1e9 ? `${(t / 1e9).toFixed(2)}B` : `${(t / 1e6).toFixed(2)}M`;
}
function J_(s) {
  return s.includes("T") || s.includes(" ") ? s.slice(11, 16) : s.length >= 10 ? s.slice(5, 10) : s;
}
const Z_ = { class: "card p-4" }, Q_ = { class: "mb-4 text-sm font-semibold text-gray-900 dark:text-white" }, tx = {
  key: 0,
  class: "flex h-48 items-center justify-center"
}, ex = {
  key: 1,
  class: "h-48"
}, sx = {
  key: 2,
  class: "flex h-48 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
}, Jx = /* @__PURE__ */ Mt({
  __name: "TokenUsageTrend",
  props: {
    trendData: {},
    loading: { type: Boolean }
  },
  setup(s) {
    _e.register(
      Dn,
      On,
      Ls,
      se,
      Km,
      Qs,
      Zs,
      Fm
    );
    const { t } = $t(), e = s, n = H(() => document.documentElement.classList.contains("dark")), i = H(() => ({
      text: n.value ? "#e5e7eb" : "#374151",
      grid: n.value ? "#374151" : "#e5e7eb",
      total: "#3b82f6"
    })), o = H(() => {
      var r;
      return (r = e.trendData) != null && r.length ? {
        labels: e.trendData.map((l) => J_(l.date)),
        datasets: [
          {
            label: t("admin.dashboard.totalTokens"),
            data: e.trendData.map((l) => l.total_tokens),
            borderColor: i.value.total,
            backgroundColor: `${i.value.total}20`,
            fill: !0,
            tension: 0.3
          }
        ]
      } : null;
    }), a = H(() => ({
      responsive: !0,
      maintainAspectRatio: !1,
      animation: !1,
      interaction: {
        intersect: !1,
        mode: "index"
      },
      plugins: {
        legend: {
          display: !1
        },
        tooltip: {
          callbacks: {
            label: (r) => {
              const l = e.trendData[r.dataIndex];
              return l ? [
                `${t("admin.dashboard.totalTokens")}: ${qe(l.total_tokens)}`,
                `${t("admin.dashboard.input")}: ${qe(l.input_tokens)}`,
                `${t("admin.dashboard.output")}: ${qe(l.output_tokens)}`,
                `${t("admin.dashboard.cache")}: ${qe(l.cache_creation_tokens + l.cache_read_tokens)}`
              ] : [];
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            color: i.value.grid
          },
          ticks: {
            color: i.value.text,
            font: {
              size: 10
            }
          }
        },
        y: {
          grid: {
            color: i.value.grid
          },
          ticks: {
            color: i.value.text,
            font: {
              size: 10
            },
            callback: (r) => qe(Number(r))
          }
        }
      }
    }));
    return (r, l) => (v(), S("div", Z_, [
      u("h3", Q_, p(_(t)("admin.dashboard.tokenUsageTrend")), 1),
      s.loading ? (v(), S("div", tx, [
        tt(Oe)
      ])) : s.trendData.length > 0 && o.value ? (v(), S("div", ex, [
        tt(_(gb), {
          data: o.value,
          options: a.value
        }, null, 8, ["data", "options"])
      ])) : (v(), S("div", sx, p(_(t)("admin.dashboard.noDataAvailable")), 1))
    ]));
  }
}), nx = { class: "card p-4" }, ix = { class: "mb-4 flex items-center justify-between gap-3" }, ox = { class: "text-sm font-semibold text-gray-900 dark:text-white" }, ax = { class: "flex flex-wrap items-center justify-end gap-2" }, rx = {
  key: 0,
  class: "inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-dark-700 dark:bg-dark-800"
}, lx = {
  key: 1,
  class: "inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-dark-700 dark:bg-dark-800"
}, cx = {
  key: 0,
  class: "flex h-48 items-center justify-center"
}, dx = {
  key: 1,
  class: "flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
}, ux = { class: "h-48 w-48 shrink-0" }, hx = { class: "max-h-48 w-full min-w-0 flex-1 overflow-auto" }, fx = { class: "w-full text-xs" }, gx = { class: "text-gray-500 dark:text-gray-400" }, px = { class: "pb-2 text-left" }, mx = { class: "pb-2 text-right" }, bx = { class: "pb-2 text-right" }, _x = { class: "pb-2 text-right" }, xx = {
  key: 0,
  class: "pb-2 text-right"
}, yx = { class: "pb-2 text-right" }, kx = ["onClick"], vx = ["title"], wx = { class: "inline-flex items-center gap-1" }, Sx = {
  key: 0,
  class: "h-3 w-3 shrink-0",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
}, Mx = {
  key: 1,
  class: "h-3 w-3 shrink-0",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24"
}, Cx = { class: "py-1.5 text-right text-gray-600 dark:text-gray-400" }, Tx = { class: "py-1.5 text-right text-gray-600 dark:text-gray-400" }, Dx = { class: "py-1.5 text-right text-zo-signal-600 dark:text-zo-signal-400" }, Ox = {
  key: 0,
  class: "py-1.5 text-right text-orange-500 dark:text-orange-400"
}, $x = { class: "py-1.5 text-right text-gray-400 dark:text-gray-500" }, zx = { key: 0 }, Ax = ["colspan"], Rx = {
  key: 2,
  class: "flex h-48 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
}, Zx = /* @__PURE__ */ Mt({
  __name: "EndpointDistributionChart",
  props: {
    endpointStats: {},
    upstreamEndpointStats: { default: () => [] },
    endpointPathStats: { default: () => [] },
    loading: { type: Boolean, default: !1 },
    title: { default: "" },
    metric: { default: "tokens" },
    source: { default: "inbound" },
    showMetricToggle: { type: Boolean, default: !1 },
    showSourceToggle: { type: Boolean, default: !1 },
    enableBreakdown: { type: Boolean, default: !0 },
    showAccountCost: { type: Boolean, default: !0 },
    startDate: {},
    endDate: {},
    filters: {}
  },
  emits: ["update:metric", "update:source"],
  setup(s, { emit: t }) {
    _e.register(ge, Qs, Zs);
    const { t: e } = $t(), n = s, i = t, o = q(null), a = q([]), r = q(!1), l = async (b) => {
      if (o.value === b) {
        o.value = null;
        return;
      }
      o.value = b, r.value = !0, a.value = [];
      try {
        const y = await Rn({
          ...n.filters,
          start_date: n.startDate,
          end_date: n.endDate,
          endpoint: b,
          endpoint_type: n.source
        });
        a.value = y.users || [];
      } catch {
        a.value = [];
      } finally {
        r.value = !1;
      }
    }, c = [
      "#3b82f6",
      "#7c5cfc",
      "#a855f7",
      "#ef4444",
      "#8b5cf6",
      "#ec4899",
      "#06b6d4",
      "#f43f5e",
      "#6366f1",
      "#93c5fd",
      "#60a5fa",
      "#c084fc"
    ], d = H(() => {
      const b = n.source === "upstream" ? n.upstreamEndpointStats : n.source === "path" ? n.endpointPathStats : n.endpointStats;
      if (!(b != null && b.length)) return [];
      const y = n.metric === "actual_cost" ? "actual_cost" : "total_tokens";
      return [...b].sort((M, w) => (w[y] ?? -1 / 0) - (M[y] ?? -1 / 0));
    }), h = H(() => {
      var y;
      if (!((y = d.value) != null && y.length)) return null;
      const b = d.value.map(
        (M) => n.metric === "actual_cost" ? M.actual_cost ?? 0 : M.total_tokens
      );
      return {
        labels: d.value.map((M) => M.endpoint),
        datasets: [
          {
            data: b,
            backgroundColor: c.slice(0, d.value.length),
            borderWidth: 0
          }
        ]
      };
    }), f = H(() => ({
      responsive: !0,
      maintainAspectRatio: !1,
      plugins: {
        legend: {
          display: !1
        },
        tooltip: {
          callbacks: {
            label: (b) => {
              const y = b.raw, M = b.dataset.data.reduce((D, L) => D + L, 0), w = M > 0 ? (y / M * 100).toFixed(1) : "0.0", O = n.metric === "actual_cost" ? `$${m(y)}` : g(y);
              return `${b.label}: ${O} (${w}%)`;
            }
          }
        }
      }
    })), g = (b) => b >= 1e9 ? `${(b / 1e9).toFixed(2)}B` : b >= 1e6 ? `${(b / 1e6).toFixed(2)}M` : b >= 1e3 ? `${(b / 1e3).toFixed(2)}K` : b.toLocaleString(), x = (b) => b.toLocaleString(), m = (b) => {
      const y = b ?? 0;
      return y >= 1e3 ? (y / 1e3).toFixed(2) + "K" : y >= 1 ? y.toFixed(2) : y >= 0.01 ? y.toFixed(3) : y.toFixed(4);
    };
    return (b, y) => (v(), S("div", nx, [
      u("div", ix, [
        u("h3", ox, p(s.title || _(e)("usage.endpointDistribution")), 1),
        u("div", ax, [
          s.showSourceToggle ? (v(), S("div", rx, [
            u("button", {
              type: "button",
              class: V(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", s.source === "inbound" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
              onClick: y[0] || (y[0] = (M) => i("update:source", "inbound"))
            }, p(_(e)("usage.inbound")), 3),
            u("button", {
              type: "button",
              class: V(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", s.source === "upstream" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
              onClick: y[1] || (y[1] = (M) => i("update:source", "upstream"))
            }, p(_(e)("usage.upstream")), 3),
            u("button", {
              type: "button",
              class: V(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", s.source === "path" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
              onClick: y[2] || (y[2] = (M) => i("update:source", "path"))
            }, p(_(e)("usage.path")), 3)
          ])) : I("", !0),
          s.showMetricToggle ? (v(), S("div", lx, [
            u("button", {
              type: "button",
              class: V(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", s.metric === "tokens" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
              onClick: y[3] || (y[3] = (M) => i("update:metric", "tokens"))
            }, p(_(e)("admin.dashboard.metricTokens")), 3),
            u("button", {
              type: "button",
              class: V(["rounded-md px-2.5 py-1 text-xs font-medium transition-colors", s.metric === "actual_cost" ? "bg-white text-gray-900 shadow-sm dark:bg-dark-700 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"]),
              onClick: y[4] || (y[4] = (M) => i("update:metric", "actual_cost"))
            }, p(_(e)("admin.dashboard.metricActualCost")), 3)
          ])) : I("", !0)
        ])
      ]),
      s.loading ? (v(), S("div", cx, [
        tt(Oe)
      ])) : d.value.length > 0 ? (v(), S("div", dx, [
        u("div", ux, [
          h.value ? (v(), Ce(_(Ks), {
            key: 0,
            data: h.value,
            options: f.value
          }, null, 8, ["data", "options"])) : I("", !0)
        ]),
        u("div", hx, [
          u("table", fx, [
            u("thead", null, [
              u("tr", gx, [
                u("th", px, p(_(e)("usage.endpoint")), 1),
                u("th", mx, p(_(e)("admin.dashboard.requests")), 1),
                u("th", bx, p(_(e)("admin.dashboard.tokens")), 1),
                u("th", _x, p(_(e)("admin.dashboard.actual")), 1),
                s.showAccountCost ? (v(), S("th", xx, p(_(e)("admin.dashboard.accountCost")), 1)) : I("", !0),
                u("th", yx, p(_(e)("admin.dashboard.standard")), 1)
              ])
            ]),
            u("tbody", null, [
              (v(!0), S(it, null, _t(d.value, (M) => (v(), S(it, {
                key: M.endpoint
              }, [
                u("tr", {
                  class: V(["border-t border-gray-100 transition-colors dark:border-dark-700", s.enableBreakdown ? "cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-700/40" : ""]),
                  onClick: (w) => s.enableBreakdown && l(M.endpoint)
                }, [
                  u("td", {
                    class: V(["max-w-[180px] truncate py-1.5 font-medium", s.enableBreakdown ? "text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300" : "text-gray-900 dark:text-white"]),
                    title: M.endpoint
                  }, [
                    u("span", wx, [
                      s.enableBreakdown && o.value === M.endpoint ? (v(), S("svg", Sx, [...y[5] || (y[5] = [
                        u("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M19 9l-7 7-7-7"
                        }, null, -1)
                      ])])) : s.enableBreakdown ? (v(), S("svg", Mx, [...y[6] || (y[6] = [
                        u("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M9 5l7 7-7 7"
                        }, null, -1)
                      ])])) : I("", !0),
                      kt(" " + p(M.endpoint), 1)
                    ])
                  ], 10, vx),
                  u("td", Cx, p(x(M.requests)), 1),
                  u("td", Tx, p(g(M.total_tokens)), 1),
                  u("td", Dx, " $" + p(m(M.actual_cost)), 1),
                  s.showAccountCost ? (v(), S("td", Ox, p(M.account_cost == null ? "—" : `$${m(M.account_cost)}`), 1)) : I("", !0),
                  u("td", $x, " $" + p(m(M.cost)), 1)
                ], 10, kx),
                o.value === M.endpoint ? (v(), S("tr", zx, [
                  u("td", {
                    colspan: s.showAccountCost ? 6 : 5,
                    class: "p-0"
                  }, [
                    tt(ei, {
                      items: a.value,
                      loading: r.value,
                      "show-account-cost": s.showAccountCost
                    }, null, 8, ["items", "loading", "show-account-cost"])
                  ], 8, Ax)
                ])) : I("", !0)
              ], 64))), 128))
            ])
          ])
        ])
      ])) : (v(), S("div", Rx, p(_(e)("admin.dashboard.noDataAvailable")), 1))
    ]));
  }
});
export {
  Kx as C,
  bc as D,
  Oe as L,
  Yx as _,
  Sc as a,
  Fc as b,
  Bx as c,
  Fx as d,
  Xx as e,
  Gx as f,
  Zx as g,
  Jx as h,
  Ux as i,
  hi as j,
  Hx as k,
  Wx as l,
  Vx as m,
  Nx as n,
  fl as o,
  _i as p,
  Ex as r,
  jx as s
};
