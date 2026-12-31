import { d as F, c as V, e as h, f as b, g as _, F as $, p as D, q as R, i as M, l as q, h as w, j as U, _ as B, m as K, v as W, A as T, z as j, a as z } from "./cnProviderAdminLeaf-Cu_XRRMi.js";
const G = ["none", "minimal", "low", "medium", "high", "xhigh", "max"], E = "Asia/Shanghai", y = /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/, I = /^(?:[01]\d|2[0-3]):[0-5]\d$/, Z = /^\d+(?:\.\d{1,2})?$/;
function v(e) {
  const t = String(e), r = Number(t);
  return Z.test(t) && Number.isFinite(r) && r > 0;
}
const ue = [
  "UTC",
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Asia/Seoul",
  "Asia/Singapore",
  "Asia/Kolkata",
  "Australia/Sydney",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Toronto",
  "America/Sao_Paulo",
  "Pacific/Auckland",
  "Pacific/Honolulu"
];
function H() {
  return { timezone: E, periods: [] };
}
function ce(e) {
  return e ? {
    timezone: e.timezone || E,
    periods: (e.periods || []).map((t) => ({
      start_time: I.test(t.start_time) ? `${t.start_time}:00` : t.start_time,
      end_time: I.test(t.end_time) ? `${t.end_time}:00` : t.end_time,
      multiplier: Number(t.multiplier).toFixed(2)
    }))
  } : H();
}
function me(e) {
  var r;
  return (r = e == null ? void 0 : e.periods) != null && r.length ? {
    timezone: typeof e.timezone == "string" ? e.timezone.trim() : "",
    periods: e.periods.map((n) => ({
      start_time: n.start_time,
      end_time: n.end_time,
      multiplier: Number(n.multiplier)
    }))
  } : null;
}
function N(e, t) {
  if (t && e === "00:00:00") return 1440 * 60;
  const [r, n, i] = e.split(":").map(Number);
  return r * 60 * 60 + n * 60 + i;
}
function u(e, t) {
  return e(`admin.channels.timePricingValidation.${t}`);
}
function de(e, t) {
  var o;
  if (!((o = e == null ? void 0 : e.periods) != null && o.length)) return null;
  if (typeof e.timezone != "string" || e.timezone.trim() === "")
    return u(t, "timezone");
  const r = e.timezone.trim();
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: r });
  } catch {
    return u(t, "timezone");
  }
  const n = [];
  for (const a of e.periods) {
    if (!y.test(a.start_time) || !y.test(a.end_time))
      return u(t, "format");
    if (a.start_time === a.end_time)
      return u(t, "range");
    const l = N(a.start_time, !1), p = N(a.end_time, !0);
    if (l >= p) return u(t, "range");
    if (!v(a.multiplier))
      return u(t, "multiplier");
    n.push({ start: l, end: p });
  }
  const i = [...n].sort((a, l) => a.start - l.start);
  for (let a = 1; a < i.length; a++)
    if (i[a].start < i[a - 1].end)
      return u(t, "overlap");
  return null;
}
function pe(e, t = /* @__PURE__ */ new Date()) {
  var r;
  try {
    const n = (r = new Intl.DateTimeFormat("en-US", {
      timeZone: e,
      timeZoneName: "shortOffset"
    }).formatToParts(t).find((o) => o.type === "timeZoneName")) == null ? void 0 : r.value;
    if (!n || n === "GMT") return "UTC+00:00";
    const i = /^GMT([+-])(\d{1,2})(?::(\d{2}))?$/.exec(n);
    return i ? `UTC${i[1]}${i[2].padStart(2, "0")}:${i[3] || "00"}` : "";
  } catch {
    return "";
  }
}
const A = 1e6;
function C(e) {
  if (e == null || e === "") return null;
  const t = Number(e);
  return isNaN(t) ? null : t;
}
function Y(e) {
  if (e == null || e === "") return !0;
  const t = Number(e);
  return Number.isFinite(t) && t > 0;
}
function fe(e) {
  const t = Object.entries(e || {}).filter(([, r]) => r !== "").map(([r, n]) => [r, Number(n)]);
  return t.length ? Object.fromEntries(t) : null;
}
function _e(e, t) {
  for (const [r, n] of Object.entries(e || {})) {
    if (!G.some((i) => i === r))
      return t("admin.channels.form.reasoningEffortLevelInvalid", { effort: r });
    if (n !== "" && !Y(n))
      return t("admin.channels.form.reasoningEffortMultiplierPositive", { effort: r });
  }
  return null;
}
function g(e) {
  const t = C(e);
  return t === null ? null : parseFloat((t / A).toPrecision(10));
}
function x(e) {
  return e == null ? null : parseFloat((e * A).toPrecision(10));
}
function ge(e) {
  return (e || []).map((t) => ({
    min_tokens: t.min_tokens,
    max_tokens: t.max_tokens,
    tier_label: t.tier_label || "",
    input_price: x(t.input_price),
    output_price: x(t.output_price),
    cache_write_price: x(t.cache_write_price),
    cache_read_price: x(t.cache_read_price),
    per_request_price: t.per_request_price,
    sort_order: t.sort_order
  }));
}
function xe(e) {
  return (e || []).map((t) => ({
    min_tokens: t.min_tokens,
    max_tokens: t.max_tokens,
    tier_label: t.tier_label,
    input_price: g(t.input_price),
    output_price: g(t.output_price),
    cache_write_price: g(t.cache_write_price),
    cache_read_price: g(t.cache_read_price),
    per_request_price: C(t.per_request_price),
    sort_order: t.sort_order
  }));
}
function J(e) {
  const t = e.toLowerCase(), r = t.endsWith("*");
  return {
    pattern: e,
    prefix: r ? t.slice(0, -1) : t,
    wildcard: r
  };
}
function Q(e, t) {
  return !e.wildcard && !t.wildcard ? e.prefix === t.prefix : e.wildcard && !t.wildcard ? t.prefix.startsWith(e.prefix) : !e.wildcard && t.wildcard ? e.prefix.startsWith(t.prefix) : e.prefix.startsWith(t.prefix) || t.prefix.startsWith(e.prefix);
}
function ke(e) {
  const t = e.map(J);
  for (let r = 0; r < t.length; r++)
    for (let n = r + 1; n < t.length; n++)
      if (Q(t[r], t[n]))
        return [t[r].pattern, t[n].pattern];
  return null;
}
function he(e, t, r) {
  if (!e || e.length === 0) return null;
  const n = [...e].sort((i, o) => i.min_tokens - o.min_tokens);
  for (let i = 0; i < n.length; i++) {
    const o = ee(n[i], i, r);
    if (o) return o;
  }
  return t !== "token" ? null : re(n, r);
}
function d(e, t, r) {
  return e(`admin.channels.intervalValidation.${t}`, r);
}
function X(e, t) {
  return e(`admin.channels.intervalValidation.price.${t}`);
}
function ee(e, t, r) {
  const n = t + 1;
  if (e.min_tokens < 0)
    return d(
      r,
      "negativeMin",
      { index: n, value: e.min_tokens }
    );
  if (e.max_tokens != null) {
    if (e.max_tokens <= 0)
      return d(
        r,
        "maxPositive",
        { index: n, value: e.max_tokens }
      );
    if (e.max_tokens <= e.min_tokens)
      return d(
        r,
        "maxGreaterThanMin",
        { index: n, max: e.max_tokens, min: e.min_tokens }
      );
  }
  return te(e, t, r);
}
function te(e, t, r) {
  const n = t + 1, i = [
    ["inputPrice", e.input_price],
    ["outputPrice", e.output_price],
    ["cacheWritePrice", e.cache_write_price],
    ["cacheReadPrice", e.cache_read_price],
    ["perRequestPrice", e.per_request_price]
  ];
  for (const [o, a] of i)
    if (a != null && a !== "" && Number(a) < 0) {
      const l = X(r, o);
      return d(
        r,
        "negativePrice",
        { index: n, field: l }
      );
    }
  return null;
}
function re(e, t) {
  for (let r = 0; r < e.length; r++) {
    if (e[r].max_tokens == null && r < e.length - 1)
      return d(
        t,
        "unboundedLast",
        { index: r + 1 }
      );
    if (r === 0) continue;
    const n = e[r - 1];
    if (n.max_tokens == null || n.max_tokens > e[r].min_tokens) {
      const i = n.max_tokens == null ? "∞" : String(n.max_tokens);
      return d(
        t,
        "overlap",
        { previousIndex: r, currentIndex: r + 1, previousMax: i, currentMin: e[r].min_tokens }
      );
    }
  }
  return null;
}
function ne(e) {
  switch (e) {
    case "anthropic":
      return "bg-zo-alert-100 text-zo-alert-700 dark:bg-zo-alert-900/30 dark:text-zo-alert-400";
    case "openai":
      return "bg-zo-signal-100 text-zo-signal-700 dark:bg-zo-signal-900/30 dark:text-zo-signal-400";
    case "gemini":
      return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
    case "antigravity":
      return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400";
    case "grok":
      return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
    case "kimi":
      return "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400";
    case "zhipu":
      return "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400";
    case "deepseek":
      return "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400";
    default:
      return "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400";
  }
}
function be(e) {
  switch (e) {
    case "anthropic":
      return "text-zo-alert-700 dark:text-zo-alert-400";
    case "openai":
      return "text-zo-signal-700 dark:text-zo-signal-400";
    case "gemini":
      return "text-blue-700 dark:text-blue-400";
    case "antigravity":
      return "text-purple-700 dark:text-purple-400";
    case "grok":
      return "text-slate-700 dark:text-slate-300";
    case "kimi":
      return "text-pink-700 dark:text-pink-400";
    case "zhipu":
      return "text-indigo-700 dark:text-indigo-400";
    case "deepseek":
      return "text-teal-700 dark:text-teal-400";
    default:
      return "";
  }
}
const ie = { class: "flex flex-wrap gap-1.5 rounded-lg border border-gray-200 bg-white p-2 dark:border-dark-600 dark:bg-dark-800 min-h-[2.5rem]" }, ae = ["onClick"], oe = ["placeholder", "onKeydown"], se = { class: "mt-1 text-xs text-gray-400" }, Te = /* @__PURE__ */ F({
  __name: "ModelTagInput",
  props: {
    models: {},
    placeholder: {},
    platform: {}
  },
  emits: ["update:models"],
  setup(e, { emit: t }) {
    const { t: r } = V(), n = e, i = t, o = z(""), a = z();
    function l() {
      const s = o.value.trim();
      s && (n.models.includes(s) || i("update:models", [...n.models, s]), o.value = "");
    }
    function p(s) {
      o.value.trim() && (s.preventDefault(), l());
    }
    function P(s) {
      const c = [...n.models];
      c.splice(s, 1), i("update:models", c);
    }
    function S() {
      o.value === "" && n.models.length > 0 && P(n.models.length - 1);
    }
    function L(s) {
      var k;
      s.preventDefault();
      const m = (((k = s.clipboardData) == null ? void 0 : k.getData("text")) || "").split(/[,\n;]+/).map((O) => O.trim()).filter(Boolean);
      if (m.length === 0) return;
      const f = [.../* @__PURE__ */ new Set([...n.models, ...m])];
      i("update:models", f), o.value = "";
    }
    return (s, c) => (h(), b("div", null, [
      _("div", ie, [
        (h(!0), b($, null, D(e.models, (m, f) => (h(), b("span", {
          key: f,
          class: R(["inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-sm", M(ne)(n.platform || "")])
        }, [
          q(w(m) + " ", 1),
          _("button", {
            type: "button",
            onClick: (k) => P(f),
            class: "ml-0.5 rounded-full p-0.5 hover:bg-primary-200 dark:hover:bg-primary-800"
          }, [
            U(B, {
              name: "x",
              size: "xs"
            })
          ], 8, ae)
        ], 2))), 128)),
        K(_("input", {
          ref_key: "inputRef",
          ref: a,
          "onUpdate:modelValue": c[0] || (c[0] = (m) => o.value = m),
          type: "text",
          class: "flex-1 min-w-[120px] border-none bg-transparent text-sm outline-none placeholder:text-gray-400 dark:text-white",
          placeholder: e.models.length === 0 ? e.placeholder : "",
          onKeydown: [
            T(j(l, ["prevent"]), ["enter"]),
            T(p, ["tab"]),
            T(S, ["delete"])
          ],
          onPaste: L,
          onBlur: l
        }, null, 40, oe), [
          [W, o.value]
        ])
      ]),
      _("p", se, w(M(r)("admin.channels.form.modelInputHint", "Press Enter to add, supports paste for batch import.")), 1)
    ]));
  }
});
export {
  ue as C,
  G as R,
  Te as _,
  ge as a,
  ke as b,
  H as c,
  he as d,
  de as e,
  xe as f,
  ce as g,
  me as h,
  Y as i,
  fe as j,
  pe as k,
  v as l,
  g as m,
  ne as n,
  be as o,
  x as p,
  C as t,
  _e as v
};
