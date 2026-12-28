import { d as ye, c as he, w as _e, b as St, f as i, q as J, g as e, l as Q, h as t, i as a, F as de, n as E, j as N, p as ge, B as ie, x as xt, I as ve, s as x, a as C, e as n, m as oe, v as ce, _ as Oe, Q as Cs, y as Ss, u as nt, r as Bt, z as wt, E as Rs, J as $t, A as ss, o as Ts, Z as Ds, $ as Es } from "./cnProviderAdminLeaf-B5ZOg-y8.js";
import { _ as et } from "./BaseDialog.vue_vue_type_script_setup_true_lang-BWM-k6VN.js";
import { b as cs, S as xe, o as re, C as qs, c as Ls, _ as zs } from "./ConfirmDialog.vue_vue_type_script_setup_true_lang-DrCv4tC5.js";
import { u as ps } from "./adminSettings-BjTEQEwt.js";
import { _ as fe } from "./HelpTooltip.vue_vue_type_script_setup_true_lang-DQ2y7IBK.js";
import { m as Ms, k as Ue, f as as, b as As } from "./format-Bu4lvebf.js";
import { u as ms } from "./useClipboard-BWIS-_Ut.js";
import { C as Rt, A as Is, p as Tt, b as Dt, D as Vs, e as Qt, d as Wt, L as At, P as Kt, c as It, i as Jt, f as Zt, B as Fs, j as Os, k as Et, a as js, u as Ps } from "./index-B5qJ0L32.js";
import { _ as lt } from "./EmptyState.vue_vue_type_script_setup_true_lang-BM_yN_Ih.js";
import { D as Us, P as Yt } from "./Pagination-B97msrUq.js";
import { a as Ns } from "./apiError-CZ75-ey5.js";
import { _ as qe } from "./Toggle.vue_vue_type_script_setup_true_lang-BQTPDprL.js";
function Hs(h) {
  const o = {
    P0: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    P1: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900/30 dark:text-zo-alert-400",
    P2: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900/30 dark:text-zo-alert-400",
    P3: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
  };
  return o[String(h || "")] || o.P3;
}
function Ke(h) {
  const o = new Date(h);
  return Number.isNaN(o.getTime()) ? "" : `${String(o.getMonth() + 1).padStart(2, "0")}-${String(o.getDate()).padStart(2, "0")} ${String(o.getHours()).padStart(2, "0")}:${String(o.getMinutes()).padStart(2, "0")}:${String(o.getSeconds()).padStart(2, "0")}`;
}
function Ct(h) {
  return h.reduce((o, s) => {
    const b = typeof s == "number" && Number.isFinite(s) ? s : 0;
    return o + b;
  }, 0);
}
function Gt(h) {
  const o = (h || "").trim();
  if (!o) return 60;
  if (o.endsWith("m")) {
    const s = Number.parseInt(o.slice(0, -1), 10);
    return Number.isFinite(s) && s > 0 ? s : 60;
  }
  if (o.endsWith("h")) {
    const s = Number.parseInt(o.slice(0, -1), 10);
    return Number.isFinite(s) && s > 0 ? s * 60 : 60;
  }
  return 60;
}
function Xt(h, o) {
  if (!h) return "";
  const s = new Date(h);
  return Number.isNaN(s.getTime()) ? "" : Gt(o) >= 1440 ? `${String(s.getMonth() + 1).padStart(2, "0")}-${String(s.getDate()).padStart(2, "0")} ${String(s.getHours()).padStart(2, "0")}:${String(s.getMinutes()).padStart(2, "0")}` : `${String(s.getHours()).padStart(2, "0")}:${String(s.getMinutes()).padStart(2, "0")}`;
}
function rs(h) {
  return typeof h != "number" || !Number.isFinite(h) || h < 0 ? "-" : h === 0 ? "0 MB" : Ms(h * 1024 * 1024, 1);
}
const Bs = { class: "flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4 dark:border-dark-700" }, Gs = { class: "flex items-center gap-2 text-xl font-black text-gray-900 dark:text-white" }, Qs = {
  key: 0,
  class: "mt-1 flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400"
}, Ws = ["title"], Ks = { class: "relative flex h-2 w-2" }, Js = { class: "flex flex-wrap items-center gap-3" }, Zs = ["disabled", "title"], Ys = {
  key: 3,
  class: "mx-1 hidden h-4 w-[1px] bg-gray-200 dark:bg-dark-700 sm:block"
}, Xs = ["title"], ea = { class: "hidden sm:inline" }, ta = ["title"], sa = { class: "hidden sm:inline" }, aa = ["title"], ra = {
  key: 0,
  class: "grid grid-cols-1 gap-6 lg:grid-cols-12"
}, oa = { class: "grid h-full grid-cols-1 gap-6 md:grid-cols-[200px_1fr] md:items-center" }, na = { class: "group relative flex cursor-pointer flex-col items-center justify-center rounded-xl py-2 transition-all hover:bg-white/60 dark:hover:bg-dark-800/60 md:border-r md:border-gray-200 md:pr-6 dark:md:border-dark-700" }, la = { class: "pointer-events-none absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100 md:left-full md:top-0 md:ml-2 md:mt-0 md:translate-x-0" }, ia = { class: "rounded-xl bg-white p-4 shadow-xl ring-1 ring-black/5 dark:bg-dark-800 dark:ring-white/10" }, da = { class: "mb-3 border-b border-gray-100 pb-2 text-sm font-bold text-gray-900 dark:border-dark-700 dark:text-white flex items-center gap-2" }, ua = { class: "space-y-3" }, ca = { class: "mt-0.5 shrink-0" }, pa = {
  key: 0,
  class: "h-4 w-4 text-red-500",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, ma = {
  key: 1,
  class: "h-4 w-4 text-zo-alert-500",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, ga = {
  key: 2,
  class: "h-4 w-4 text-blue-500",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, xa = { class: "flex-1" }, va = { class: "text-xs font-semibold text-gray-900 dark:text-white" }, _a = { class: "mt-0.5 text-[11px] text-gray-500 dark:text-gray-400" }, fa = {
  key: 0,
  class: "mt-1 text-[11px] text-blue-600 dark:text-blue-400 flex items-center gap-1"
}, ya = { class: "mt-3 border-t border-gray-100 pt-2 text-[10px] text-gray-400 dark:border-dark-700" }, ha = { class: "relative flex items-center justify-center" }, ba = ["width", "height"], ka = ["cx", "cy", "r", "stroke-width"], wa = ["cx", "cy", "r", "stroke-width", "stroke", "stroke-dasharray", "stroke-dashoffset"], $a = { class: "absolute flex flex-col items-center" }, Ca = {
  key: 0,
  class: "mt-4 text-center"
}, Sa = { class: "flex items-center justify-center gap-1 text-xs font-medium text-gray-500" }, Ra = { class: "flex h-full flex-col justify-center py-2" }, Ta = { class: "mb-3 flex flex-wrap items-center justify-between gap-2" }, Da = { class: "flex items-center gap-2" }, Ea = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, qa = { class: "flex flex-wrap gap-1" }, La = ["onClick"], za = { class: "mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-2" }, Ma = { class: "flex items-baseline gap-1.5" }, Aa = { class: "flex items-baseline gap-1.5" }, Ia = { class: "grid grid-cols-2 gap-3" }, Va = { class: "flex items-baseline gap-1.5" }, Fa = { class: "font-black text-gray-900 dark:text-white" }, Oa = { class: "flex items-baseline gap-1.5" }, ja = { class: "font-black text-gray-900 dark:text-white" }, Pa = { class: "text-xs" }, Ua = { class: "flex items-baseline gap-1.5" }, Na = { class: "font-black text-gray-900 dark:text-white" }, Ha = { class: "flex items-baseline gap-1.5" }, Ba = { class: "font-black text-gray-900 dark:text-white" }, Ga = { class: "text-xs" }, Qa = { class: "grid h-full grid-cols-1 content-center gap-4 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3" }, Wa = {
  class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900",
  style: { order: "1" }
}, Ka = { class: "flex items-center justify-between" }, Ja = { class: "flex items-center gap-1" }, Za = { class: "text-[10px] font-bold uppercase text-gray-400" }, Ya = { class: "mt-2 space-y-2 text-xs" }, Xa = { class: "flex justify-between" }, er = { class: "text-gray-500" }, tr = { class: "font-bold text-gray-900 dark:text-white" }, sr = { class: "flex justify-between" }, ar = { class: "text-gray-500" }, rr = { class: "font-bold text-gray-900 dark:text-white" }, or = { class: "flex justify-between" }, nr = { class: "text-gray-500" }, lr = { class: "font-bold text-gray-900 dark:text-white" }, ir = { class: "flex justify-between" }, dr = { class: "text-gray-500" }, ur = { class: "font-bold text-gray-900 dark:text-white" }, cr = {
  class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900",
  style: { order: "2" }
}, pr = { class: "flex items-center justify-between" }, mr = { class: "flex items-center gap-2" }, gr = { class: "text-[10px] font-bold uppercase text-gray-400" }, xr = { class: "mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-dark-700" }, vr = { class: "mt-3 text-xs" }, _r = { class: "flex justify-between" }, fr = { class: "text-gray-500" }, yr = { class: "font-bold text-gray-900 dark:text-white" }, hr = {
  class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900",
  style: { order: "4" }
}, br = { class: "flex items-center justify-between" }, kr = { class: "flex items-center gap-1" }, wr = { class: "text-[10px] font-bold uppercase text-gray-400" }, $r = { class: "mt-2 flex items-baseline gap-2" }, Cr = { class: "text-3xl font-black text-gray-900 dark:text-white" }, Sr = { class: "mt-3 grid grid-cols-1 gap-x-3 gap-y-1 text-xs 2xl:grid-cols-2" }, Rr = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Tr = { class: "font-bold text-gray-900 dark:text-white" }, Dr = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Er = { class: "font-bold text-gray-900 dark:text-white" }, qr = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Lr = { class: "font-bold text-gray-900 dark:text-white" }, zr = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Mr = { class: "font-bold text-gray-900 dark:text-white" }, Ar = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Ir = { class: "font-bold text-gray-900 dark:text-white" }, Vr = {
  class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900",
  style: { order: "5" }
}, Fr = { class: "flex items-center justify-between" }, Or = { class: "flex items-center gap-1" }, jr = { class: "mt-2 flex items-baseline gap-2" }, Pr = { class: "mt-3 grid grid-cols-1 gap-x-3 gap-y-1 text-xs 2xl:grid-cols-2" }, Ur = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Nr = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Hr = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Br = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Gr = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Qr = {
  class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900",
  style: { order: "3" }
}, Wr = { class: "flex items-center justify-between" }, Kr = { class: "flex items-center gap-1" }, Jr = { class: "text-[10px] font-bold uppercase text-gray-400" }, Zr = { class: "mt-3 space-y-1 text-xs" }, Yr = { class: "flex justify-between" }, Xr = { class: "text-gray-500" }, eo = { class: "font-bold text-gray-900 dark:text-white" }, to = { class: "flex justify-between" }, so = { class: "text-gray-500" }, ao = { class: "font-bold text-gray-900 dark:text-white" }, ro = {
  class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900",
  style: { order: "6" }
}, oo = { class: "flex items-center justify-between" }, no = { class: "flex items-center gap-1" }, lo = { class: "text-[10px] font-bold uppercase text-gray-400" }, io = { class: "mt-3 space-y-1 text-xs" }, uo = { class: "flex justify-between" }, co = { class: "text-gray-500" }, po = { class: "font-bold text-gray-900 dark:text-white" }, mo = { class: "flex justify-between" }, go = { class: "font-bold text-gray-900 dark:text-white" }, xo = {
  class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900",
  "data-testid": "output-tps-card",
  style: { order: "7" }
}, vo = { class: "flex items-center gap-1" }, _o = { class: "text-[10px] font-bold uppercase text-gray-400" }, fo = { class: "mt-2 flex flex-wrap items-baseline gap-2" }, yo = {
  class: "text-3xl font-black text-gray-900 dark:text-white",
  "data-testid": "output-tps-p50"
}, ho = { class: "mt-3 grid grid-cols-1 gap-x-3 gap-y-1 text-xs 2xl:grid-cols-2" }, bo = { class: "text-gray-500" }, ko = ["data-testid"], wo = {
  class: "mt-2 text-xs text-gray-500",
  "data-testid": "output-tps-samples"
}, $o = {
  key: 1,
  class: "mt-2 border-t border-gray-100 pt-4 dark:border-dark-700"
}, Co = { class: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" }, So = { class: "rounded-xl bg-gray-50 p-3 dark:bg-dark-900" }, Ro = { class: "flex items-center gap-1" }, To = {
  key: 0,
  class: "mt-1 text-[10px] text-gray-500 dark:text-gray-400"
}, Do = { class: "rounded-xl bg-gray-50 p-3 dark:bg-dark-900" }, Eo = { class: "flex items-center gap-1" }, qo = { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, Lo = {
  key: 0,
  class: "mt-1 text-[10px] text-gray-500 dark:text-gray-400"
}, zo = { class: "rounded-xl bg-gray-50 p-3 dark:bg-dark-900" }, Mo = { class: "flex items-center gap-1" }, Ao = { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, Io = {
  key: 0,
  class: "mt-1 text-[10px] text-gray-500 dark:text-gray-400"
}, Vo = { key: 0 }, Fo = { class: "rounded-xl bg-gray-50 p-3 dark:bg-dark-900" }, Oo = { class: "flex items-center gap-1" }, jo = {
  key: 0,
  class: "mt-1 text-[10px] text-gray-500 dark:text-gray-400"
}, Po = { key: 0 }, Uo = { key: 1 }, No = { class: "rounded-xl bg-gray-50 p-3 dark:bg-dark-900" }, Ho = { class: "flex items-center gap-1" }, Bo = { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, Go = {
  key: 0,
  class: "mt-1 text-[10px] text-gray-500 dark:text-gray-400"
}, Qo = { class: "font-mono" }, Wo = { key: 0 }, Ko = { class: "font-mono" }, Jo = { class: "rounded-xl bg-gray-50 p-3 dark:bg-dark-900" }, Zo = { class: "flex items-center justify-between gap-2" }, Yo = { class: "flex items-center gap-1" }, Xo = { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, en = {
  key: 0,
  class: "mt-1 text-[10px] text-gray-500 dark:text-gray-400"
}, tn = { class: "font-mono" }, sn = { class: "font-mono" }, an = {
  key: 0,
  class: "text-sm text-gray-500 dark:text-gray-400"
}, rn = {
  key: 1,
  class: "space-y-3"
}, on = { class: "flex items-center justify-between gap-3" }, nn = { class: "truncate text-sm font-semibold text-gray-900 dark:text-white" }, ln = { class: "flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400" }, dn = {
  key: 0,
  class: "font-mono"
}, un = { class: "mt-2 grid grid-cols-1 gap-2 text-xs text-gray-600 dark:text-gray-300 sm:grid-cols-2" }, cn = { class: "font-mono" }, pn = { class: "font-mono" }, mn = { class: "font-mono" }, gn = {
  key: 0,
  class: "mt-3 rounded-lg bg-rose-50 p-2 text-xs text-rose-700 dark:bg-rose-900/20 dark:text-rose-300"
}, xn = { class: "space-y-4" }, vn = { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, _n = { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, fn = { class: "flex justify-end gap-3 pt-2" }, os = 8e3, ns = 15e3, yn = /* @__PURE__ */ ye({
  __name: "OpsDashboardHeader",
  props: {
    overview: {},
    platform: {},
    groupId: {},
    timeRange: {},
    queryMode: {},
    loading: { type: Boolean },
    lastUpdated: {},
    thresholds: {},
    autoRefreshEnabled: { type: Boolean },
    autoRefreshCountdown: {},
    fullscreen: { type: Boolean },
    customStartTime: {},
    customEndTime: {}
  },
  emits: ["update:platform", "update:group", "update:timeRange", "update:queryMode", "update:customTimeRange", "refresh", "openRequestDetails", "openErrorDetails", "openSettings", "openAlertRules", "enterFullscreen", "exitFullscreen"],
  setup(h, { emit: o }) {
    const s = h, b = o, { t: r } = he(), M = ps(), S = C("1min"), f = x(() => s.overview ?? null), $ = x(() => {
      var u;
      return ((u = f.value) == null ? void 0 : u.system_metrics) ?? null;
    }), D = {
      "1min": 1,
      "5min": 5,
      "30min": 30,
      "1h": 60
    }, c = {
      "5m": 5,
      "30m": 30,
      "1h": 60,
      "6h": 360,
      "24h": 1440
    }, v = x(() => {
      const u = c[s.timeRange] ?? 60;
      return ["1min", "5min", "30min", "1h"].filter((l) => D[l] <= u);
    });
    _e(
      () => s.timeRange,
      () => {
        S.value = "1min", m();
      }
    );
    const P = C(!1), O = C(""), p = C("");
    function k(u, l) {
      const Y = new Date(u), $e = new Date(l), We = (Ve) => {
        const Ye = String(Ve.getMonth() + 1).padStart(2, "0"), ae = String(Ve.getDate()).padStart(2, "0"), Fe = String(Ve.getHours()).padStart(2, "0"), Xe = String(Ve.getMinutes()).padStart(2, "0");
        return `${Ye}-${ae} ${Fe}:${Xe}`;
      };
      return `${We(Y)} ~ ${We($e)}`;
    }
    const L = C([]), y = x(() => [
      { value: "", label: r("common.all") },
      ...qs
    ]), ee = x(() => [
      { value: "5m", label: r("admin.ops.timeRange.5m") },
      { value: "30m", label: r("admin.ops.timeRange.30m") },
      { value: "1h", label: r("admin.ops.timeRange.1h") },
      { value: "6h", label: r("admin.ops.timeRange.6h") },
      { value: "24h", label: r("admin.ops.timeRange.24h") },
      {
        value: "custom",
        label: s.timeRange === "custom" && s.customStartTime && s.customEndTime ? `${r("admin.ops.timeRange.custom")} (${k(s.customStartTime, s.customEndTime)})` : r("admin.ops.timeRange.custom")
      }
    ]), ne = x(() => {
      const u = s.platform ? L.value.filter((l) => l.platform === s.platform) : L.value;
      return [{ value: null, label: r("common.all") }, ...u.map((l) => ({ value: l.id, label: l.name }))];
    });
    _e(
      () => s.platform,
      (u) => {
        if (!u) return;
        const l = L.value.find((Y) => Y.id === s.groupId);
        l && l.platform !== u && b("update:group", null);
      }
    ), St(async () => {
      try {
        const u = await cs.groups.getAll();
        L.value = u.map((l) => ({ id: l.id, name: l.name, platform: l.platform }));
      } catch (u) {
        console.error("[OpsDashboardHeader] Failed to load groups", u), L.value = [];
      }
    });
    function te(u) {
      b("update:platform", String(u || ""));
    }
    function Z(u) {
      if (u === null || u === "" || typeof u == "boolean") {
        b("update:group", null);
        return;
      }
      const l = typeof u == "number" ? u : Number.parseInt(String(u), 10);
      b("update:group", Number.isFinite(l) && l > 0 ? l : null);
    }
    function me(u) {
      const l = String(u || "1h");
      if (l === "custom") {
        const Y = /* @__PURE__ */ new Date(), $e = new Date(Y.getTime() - 3600 * 1e3);
        O.value = as($e.getTime() / 1e3), p.value = as(Y.getTime() / 1e3), P.value = !0;
      } else
        b("update:timeRange", l);
    }
    function H() {
      if (!O.value || !p.value) return;
      const u = new Date(O.value).toISOString(), l = new Date(p.value).toISOString();
      b("update:customTimeRange", u, l), b("update:timeRange", "custom"), P.value = !1;
    }
    function q() {
      P.value = !1;
    }
    function d(u) {
      b("openRequestDetails", u);
    }
    function _(u) {
      b("openErrorDetails", u);
    }
    function F(u) {
      var $e;
      if (u == null) return "normal";
      const l = ($e = s.thresholds) == null ? void 0 : $e.sla_percent_min;
      if (l == null) return "normal";
      const Y = 0.1;
      return u < l ? "critical" : u < l + Y ? "warning" : "normal";
    }
    function R(u) {
      var Y;
      if (u == null) return "normal";
      const l = (Y = s.thresholds) == null ? void 0 : Y.ttft_p99_ms_max;
      return l == null ? "normal" : u >= l ? "critical" : u >= l * 0.8 ? "warning" : "normal";
    }
    function T(u) {
      var Y;
      if (u == null) return "normal";
      const l = (Y = s.thresholds) == null ? void 0 : Y.request_error_rate_percent_max;
      return l == null ? "normal" : u >= l ? "critical" : u >= l * 0.8 ? "warning" : "normal";
    }
    function j(u) {
      var Y;
      if (u == null) return "normal";
      const l = (Y = s.thresholds) == null ? void 0 : Y.upstream_error_rate_percent_max;
      return l == null ? "normal" : u >= l ? "critical" : u >= l * 0.8 ? "warning" : "normal";
    }
    function A(u) {
      switch (u) {
        case "critical":
          return "text-red-600 dark:text-red-400";
        case "warning":
          return "text-zo-alert-600 dark:text-zo-alert-400";
        default:
          return "text-zo-signal-600 dark:text-zo-signal-400";
      }
    }
    const G = x(() => {
      var u;
      return Ue(((u = f.value) == null ? void 0 : u.request_count_total) ?? 0);
    }), X = x(() => {
      var u;
      return Ue(((u = f.value) == null ? void 0 : u.token_consumed) ?? 0);
    }), pe = C(null), B = C(!1);
    function g() {
      const u = (/* @__PURE__ */ new Date()).toISOString();
      return {
        window: S.value,
        start_time: u,
        end_time: u,
        platform: s.platform,
        group_id: s.groupId,
        qps: { current: 0, peak: 0, avg: 0 },
        tps: { current: 0, peak: 0, avg: 0 }
      };
    }
    async function m() {
      if (!B.value) {
        if (!M.opsRealtimeMonitoringEnabled) {
          pe.value = g();
          return;
        }
        B.value = !0;
        try {
          const u = await re.getRealtimeTrafficSummary(S.value, s.platform, s.groupId);
          u && u.enabled === !1 && M.setOpsRealtimeMonitoringEnabledLocal(!1), pe.value = (u == null ? void 0 : u.summary) ?? null;
        } catch (u) {
          console.error("[OpsDashboardHeader] Failed to load realtime traffic summary", u), pe.value = null;
        } finally {
          B.value = !1;
        }
      }
    }
    _e(
      () => [S.value, s.platform, s.groupId],
      () => {
        m();
      },
      { immediate: !0 }
    ), _e(
      () => M.opsRealtimeMonitoringEnabled,
      (u) => {
        u ? m() : pe.value = g();
      },
      { immediate: !0 }
    ), _e(
      () => [s.autoRefreshEnabled, s.autoRefreshCountdown, s.loading],
      ([u, l, Y]) => {
        u && (Y || l === 0 && m());
      }
    );
    const z = x(() => {
      var l, Y;
      const u = (Y = (l = pe.value) == null ? void 0 : l.qps) == null ? void 0 : Y.current;
      return typeof u == "number" && Number.isFinite(u) ? u : 0;
    }), le = x(() => {
      var l, Y;
      const u = (Y = (l = pe.value) == null ? void 0 : l.tps) == null ? void 0 : Y.current;
      return typeof u == "number" && Number.isFinite(u) ? u : 0;
    }), Le = x(() => {
      var l, Y;
      const u = (Y = (l = pe.value) == null ? void 0 : l.qps) == null ? void 0 : Y.peak;
      return typeof u == "number" && Number.isFinite(u) ? u.toFixed(1) : "-";
    }), ze = x(() => {
      var l, Y;
      const u = (Y = (l = pe.value) == null ? void 0 : l.tps) == null ? void 0 : Y.peak;
      return typeof u == "number" && Number.isFinite(u) ? u.toFixed(1) : "-";
    }), Te = x(() => {
      var l, Y;
      const u = (Y = (l = pe.value) == null ? void 0 : l.qps) == null ? void 0 : Y.avg;
      return typeof u == "number" && Number.isFinite(u) ? u.toFixed(1) : "-";
    }), De = x(() => {
      var l, Y;
      const u = (Y = (l = pe.value) == null ? void 0 : l.tps) == null ? void 0 : Y.avg;
      return typeof u == "number" && Number.isFinite(u) ? u.toFixed(1) : "-";
    }), Ne = x(() => {
      var l, Y;
      const u = (Y = (l = f.value) == null ? void 0 : l.qps) == null ? void 0 : Y.avg;
      return typeof u != "number" ? "-" : u.toFixed(1);
    }), W = x(() => {
      var l, Y;
      const u = (Y = (l = f.value) == null ? void 0 : l.tps) == null ? void 0 : Y.avg;
      return typeof u != "number" ? "-" : u.toFixed(1);
    }), I = x(() => {
      var l, Y;
      const u = (l = f.value) == null ? void 0 : l.sla;
      return typeof u != "number" || (((Y = f.value) == null ? void 0 : Y.request_count_sla) ?? 0) <= 0 ? null : u * 100;
    }), V = x(() => {
      var l;
      const u = (l = f.value) == null ? void 0 : l.error_rate;
      return typeof u != "number" ? null : u * 100;
    }), se = x(() => {
      var l;
      const u = (l = f.value) == null ? void 0 : l.upstream_error_rate;
      return typeof u != "number" ? null : u * 100;
    }), ue = x(() => {
      var u, l;
      return ((l = (u = f.value) == null ? void 0 : u.duration) == null ? void 0 : l.p99_ms) ?? null;
    }), be = x(() => {
      var u, l;
      return ((l = (u = f.value) == null ? void 0 : u.duration) == null ? void 0 : l.p95_ms) ?? null;
    }), ke = x(() => {
      var u, l;
      return ((l = (u = f.value) == null ? void 0 : u.duration) == null ? void 0 : l.p90_ms) ?? null;
    }), Me = x(() => {
      var u, l;
      return ((l = (u = f.value) == null ? void 0 : u.duration) == null ? void 0 : l.p50_ms) ?? null;
    }), He = x(() => {
      var u, l;
      return ((l = (u = f.value) == null ? void 0 : u.duration) == null ? void 0 : l.avg_ms) ?? null;
    }), tt = x(() => {
      var u, l;
      return ((l = (u = f.value) == null ? void 0 : u.duration) == null ? void 0 : l.max_ms) ?? null;
    }), Je = x(() => {
      var u, l;
      return ((l = (u = f.value) == null ? void 0 : u.ttft) == null ? void 0 : l.p99_ms) ?? null;
    }), je = x(() => {
      var u, l;
      return ((l = (u = f.value) == null ? void 0 : u.ttft) == null ? void 0 : l.p95_ms) ?? null;
    }), Ze = x(() => {
      var u, l;
      return ((l = (u = f.value) == null ? void 0 : u.ttft) == null ? void 0 : l.p90_ms) ?? null;
    }), it = x(() => {
      var u, l;
      return ((l = (u = f.value) == null ? void 0 : u.ttft) == null ? void 0 : l.p50_ms) ?? null;
    }), Be = x(() => {
      var u, l;
      return ((l = (u = f.value) == null ? void 0 : u.ttft) == null ? void 0 : l.avg_ms) ?? null;
    }), at = x(() => {
      var u, l;
      return ((l = (u = f.value) == null ? void 0 : u.ttft) == null ? void 0 : l.max_ms) ?? null;
    }), we = x(() => {
      var $e;
      const u = f.value;
      if (!u) return !0;
      const l = ($e = u.qps) == null ? void 0 : $e.current, Y = u.error_rate ?? 0;
      return (l ?? 0) === 0 && Y === 0;
    }), Se = x(() => {
      var l;
      const u = (l = f.value) == null ? void 0 : l.health_score;
      return typeof u == "number" && Number.isFinite(u) ? u : null;
    }), qt = x(() => {
      if (we.value) return "#9ca3af";
      const u = Se.value;
      return u == null ? "#9ca3af" : u >= 90 ? "#3b82f6" : u >= 60 ? "#a78bfa" : "#ef4444";
    }), vt = x(() => {
      if (we.value) return "text-gray-400";
      const u = Se.value;
      return u == null ? "text-gray-400" : u >= 90 ? "text-zo-signal-500" : u >= 60 ? "text-zo-alert-500" : "text-red-500";
    }), Pe = x(() => s.fullscreen ? 140 : 100), _t = x(() => s.fullscreen ? 10 : 8), ft = x(() => (Pe.value - _t.value) / 2), dt = x(() => 2 * Math.PI * ft.value), ut = x(() => {
      if (we.value || Se.value == null) return 0;
      const u = Math.max(0, Math.min(100, Se.value));
      return dt.value - u / 100 * dt.value;
    }), Vt = x(() => {
      var ae;
      const u = f.value;
      if (!u) return [];
      const l = [];
      if (we.value)
        return l.push({
          type: "info",
          message: r("admin.ops.diagnosis.idle"),
          impact: r("admin.ops.diagnosis.idleImpact")
        }), l;
      const Y = u.system_metrics;
      if (Y) {
        Y.db_ok === !1 && l.push({
          type: "critical",
          message: r("admin.ops.diagnosis.dbDown"),
          impact: r("admin.ops.diagnosis.dbDownImpact"),
          action: r("admin.ops.diagnosis.dbDownAction")
        }), Y.redis_ok === !1 && l.push({
          type: "warning",
          message: r("admin.ops.diagnosis.redisDown"),
          impact: r("admin.ops.diagnosis.redisDownImpact"),
          action: r("admin.ops.diagnosis.redisDownAction")
        });
        const Fe = Y.cpu_usage_percent ?? 0;
        Fe > 90 ? l.push({
          type: "critical",
          message: r("admin.ops.diagnosis.cpuCritical", { usage: Fe.toFixed(1) }),
          impact: r("admin.ops.diagnosis.cpuCriticalImpact"),
          action: r("admin.ops.diagnosis.cpuCriticalAction")
        }) : Fe > 80 && l.push({
          type: "warning",
          message: r("admin.ops.diagnosis.cpuHigh", { usage: Fe.toFixed(1) }),
          impact: r("admin.ops.diagnosis.cpuHighImpact"),
          action: r("admin.ops.diagnosis.cpuHighAction")
        });
        const Xe = Y.memory_usage_percent ?? 0;
        Xe > 90 ? l.push({
          type: "critical",
          message: r("admin.ops.diagnosis.memoryCritical", { usage: Xe.toFixed(1) }),
          impact: r("admin.ops.diagnosis.memoryCriticalImpact"),
          action: r("admin.ops.diagnosis.memoryCriticalAction")
        }) : Xe > 85 && l.push({
          type: "warning",
          message: r("admin.ops.diagnosis.memoryHigh", { usage: Xe.toFixed(1) }),
          impact: r("admin.ops.diagnosis.memoryHighImpact"),
          action: r("admin.ops.diagnosis.memoryHighAction")
        });
      }
      const $e = ((ae = u.ttft) == null ? void 0 : ae.p99_ms) ?? 0;
      $e > 500 && l.push({
        type: "warning",
        message: r("admin.ops.diagnosis.ttftHigh", { ttft: $e.toFixed(0) }),
        impact: r("admin.ops.diagnosis.ttftHighImpact"),
        action: r("admin.ops.diagnosis.ttftHighAction")
      });
      const We = (u.upstream_error_rate ?? 0) * 100;
      We > 5 ? l.push({
        type: "critical",
        message: r("admin.ops.diagnosis.upstreamCritical", { rate: We.toFixed(2) }),
        impact: r("admin.ops.diagnosis.upstreamCriticalImpact"),
        action: r("admin.ops.diagnosis.upstreamCriticalAction")
      }) : We > 2 && l.push({
        type: "warning",
        message: r("admin.ops.diagnosis.upstreamHigh", { rate: We.toFixed(2) }),
        impact: r("admin.ops.diagnosis.upstreamHighImpact"),
        action: r("admin.ops.diagnosis.upstreamHighAction")
      });
      const Ve = (u.error_rate ?? 0) * 100;
      Ve > 3 ? l.push({
        type: "critical",
        message: r("admin.ops.diagnosis.errorHigh", { rate: Ve.toFixed(2) }),
        impact: r("admin.ops.diagnosis.errorHighImpact"),
        action: r("admin.ops.diagnosis.errorHighAction")
      }) : Ve > 0.5 && l.push({
        type: "warning",
        message: r("admin.ops.diagnosis.errorElevated", { rate: Ve.toFixed(2) }),
        impact: r("admin.ops.diagnosis.errorElevatedImpact"),
        action: r("admin.ops.diagnosis.errorElevatedAction")
      });
      const Ye = (u.sla ?? 0) * 100;
      return Ye < 90 ? l.push({
        type: "critical",
        message: r("admin.ops.diagnosis.slaCritical", { sla: Ye.toFixed(2) }),
        impact: r("admin.ops.diagnosis.slaCriticalImpact"),
        action: r("admin.ops.diagnosis.slaCriticalAction")
      }) : Ye < 98 && l.push({
        type: "warning",
        message: r("admin.ops.diagnosis.slaLow", { sla: Ye.toFixed(2) }),
        impact: r("admin.ops.diagnosis.slaLowImpact"),
        action: r("admin.ops.diagnosis.slaLowAction")
      }), Se.value != null && (Se.value < 60 ? l.push({
        type: "critical",
        message: r("admin.ops.diagnosis.healthCritical", { score: Se.value }),
        impact: r("admin.ops.diagnosis.healthCriticalImpact"),
        action: r("admin.ops.diagnosis.healthCriticalAction")
      }) : Se.value < 90 && l.push({
        type: "warning",
        message: r("admin.ops.diagnosis.healthLow", { score: Se.value }),
        impact: r("admin.ops.diagnosis.healthLowImpact"),
        action: r("admin.ops.diagnosis.healthLowAction")
      })), l.length === 0 && l.push({
        type: "info",
        message: r("admin.ops.diagnosis.healthy"),
        impact: r("admin.ops.diagnosis.healthyImpact")
      }), l;
    });
    function yt(u) {
      if (!u) return "-";
      const l = new Date(u);
      return Number.isNaN(l.getTime()) ? "-" : l.toLocaleTimeString();
    }
    const ht = x(() => {
      var l;
      const u = (l = $.value) == null ? void 0 : l.cpu_usage_percent;
      return typeof u == "number" && Number.isFinite(u) ? u : null;
    }), Ft = x(() => {
      const u = ht.value;
      return u == null ? "text-gray-900 dark:text-white" : u >= 95 ? "text-rose-600 dark:text-rose-400" : u >= 80 ? "text-zo-alert-600 dark:text-zo-alert-400" : "text-zo-signal-600 dark:text-zo-signal-400";
    }), bt = x(() => {
      var l;
      const u = (l = $.value) == null ? void 0 : l.memory_usage_percent;
      return typeof u == "number" && Number.isFinite(u) ? u : null;
    }), Ot = x(() => {
      const u = bt.value;
      return u == null ? "text-gray-900 dark:text-white" : u >= 95 ? "text-rose-600 dark:text-rose-400" : u >= 85 ? "text-zo-alert-600 dark:text-zo-alert-400" : "text-zo-signal-600 dark:text-zo-signal-400";
    }), ct = x(() => {
      var l;
      const u = (l = $.value) == null ? void 0 : l.db_conn_active;
      return typeof u == "number" && Number.isFinite(u) ? u : null;
    }), Ge = x(() => {
      var l;
      const u = (l = $.value) == null ? void 0 : l.db_conn_idle;
      return typeof u == "number" && Number.isFinite(u) ? u : null;
    }), Lt = x(() => {
      var l;
      const u = (l = $.value) == null ? void 0 : l.db_conn_waiting;
      return typeof u == "number" && Number.isFinite(u) ? u : null;
    }), kt = x(() => ct.value == null || Ge.value == null ? null : ct.value + Ge.value), pt = x(() => {
      var l;
      const u = (l = $.value) == null ? void 0 : l.db_max_open_conns;
      return typeof u == "number" && Number.isFinite(u) ? u : null;
    }), rt = x(() => kt.value == null || pt.value == null || pt.value <= 0 ? null : Math.min(100, Math.max(0, kt.value / pt.value * 100))), jt = x(() => {
      var u, l;
      return ((u = $.value) == null ? void 0 : u.db_ok) === !1 ? "FAIL" : rt.value != null ? `${rt.value.toFixed(0)}%` : ((l = $.value) == null ? void 0 : l.db_ok) === !0 ? r("admin.ops.ok") : r("admin.ops.noData");
    }), Pt = x(() => {
      var u, l;
      return ((u = $.value) == null ? void 0 : u.db_ok) === !1 ? "text-rose-600 dark:text-rose-400" : rt.value != null ? rt.value >= 90 ? "text-rose-600 dark:text-rose-400" : rt.value >= 70 ? "text-zo-alert-600 dark:text-zo-alert-400" : "text-zo-signal-600 dark:text-zo-signal-400" : ((l = $.value) == null ? void 0 : l.db_ok) === !0 ? "text-zo-signal-600 dark:text-zo-signal-400" : "text-gray-900 dark:text-white";
    }), ot = x(() => {
      var l;
      const u = (l = $.value) == null ? void 0 : l.redis_conn_total;
      return typeof u == "number" && Number.isFinite(u) ? u : null;
    }), mt = x(() => {
      var l;
      const u = (l = $.value) == null ? void 0 : l.redis_conn_idle;
      return typeof u == "number" && Number.isFinite(u) ? u : null;
    }), zt = x(() => ot.value == null || mt.value == null ? null : Math.max(ot.value - mt.value, 0)), gt = x(() => {
      var l;
      const u = (l = $.value) == null ? void 0 : l.redis_pool_size;
      return typeof u == "number" && Number.isFinite(u) ? u : null;
    }), Ae = x(() => ot.value == null || gt.value == null || gt.value <= 0 ? null : Math.min(100, Math.max(0, ot.value / gt.value * 100))), Mt = x(() => {
      var u, l;
      return ((u = $.value) == null ? void 0 : u.redis_ok) === !1 ? "FAIL" : Ae.value != null ? `${Ae.value.toFixed(0)}%` : ((l = $.value) == null ? void 0 : l.redis_ok) === !0 ? r("admin.ops.ok") : r("admin.ops.noData");
    }), w = x(() => {
      var u, l;
      return ((u = $.value) == null ? void 0 : u.redis_ok) === !1 ? "text-rose-600 dark:text-rose-400" : Ae.value != null ? Ae.value >= 90 ? "text-rose-600 dark:text-rose-400" : Ae.value >= 70 ? "text-zo-alert-600 dark:text-zo-alert-400" : "text-zo-signal-600 dark:text-zo-signal-400" : ((l = $.value) == null ? void 0 : l.redis_ok) === !0 ? "text-zo-signal-600 dark:text-zo-signal-400" : "text-gray-900 dark:text-white";
    }), U = x(() => {
      var l;
      const u = (l = $.value) == null ? void 0 : l.goroutine_count;
      return typeof u == "number" && Number.isFinite(u) ? u : null;
    }), K = x(() => {
      const u = U.value;
      return u == null ? "unknown" : u >= ns ? "critical" : u >= os ? "warning" : "ok";
    }), Qe = x(() => {
      switch (K.value) {
        case "ok":
          return r("admin.ops.ok");
        case "warning":
          return r("common.warning");
        case "critical":
          return r("common.critical");
        default:
          return r("admin.ops.noData");
      }
    }), st = x(() => {
      switch (K.value) {
        case "ok":
          return "text-zo-signal-600 dark:text-zo-signal-400";
        case "warning":
          return "text-zo-alert-600 dark:text-zo-alert-400";
        case "critical":
          return "text-rose-600 dark:text-rose-400";
        default:
          return "text-gray-900 dark:text-white";
      }
    }), Ie = x(() => {
      var u;
      return ((u = f.value) == null ? void 0 : u.job_heartbeats) ?? [];
    }), Ee = x(() => {
      const u = Ie.value;
      if (!u.length) return "unknown";
      for (const l of u)
        if (l && l.last_error_at && (!l.last_success_at || l.last_error_at > l.last_success_at))
          return "warn";
      return "ok";
    }), Re = x(() => {
      let u = 0;
      for (const l of Ie.value)
        l && l.last_error_at && (!l.last_success_at || l.last_error_at > l.last_success_at) && u++;
      return u;
    }), bs = x(() => {
      switch (Ee.value) {
        case "ok":
          return r("admin.ops.ok");
        case "warn":
          return r("common.warning");
        default:
          return r("admin.ops.noData");
      }
    }), ks = x(() => {
      switch (Ee.value) {
        case "ok":
          return "text-zo-signal-600 dark:text-zo-signal-400";
        case "warn":
          return "text-zo-alert-600 dark:text-zo-alert-400";
        default:
          return "text-gray-900 dark:text-white";
      }
    }), Ut = C(!1);
    function ws() {
      Ut.value = !0;
    }
    function $s() {
      m(), b("refresh");
    }
    return (u, l) => {
      var Y, $e, We, Ve, Ye;
      return n(), i("div", {
        class: J(["flex flex-col gap-4 rounded-3xl bg-white shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700", s.fullscreen ? "p-8" : "p-6"])
      }, [
        e("div", Bs, [
          e("div", null, [
            e("h1", Gs, [
              l[12] || (l[12] = e("svg", {
                class: "h-6 w-6 text-blue-500",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor"
              }, [
                e("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                })
              ], -1)),
              Q(" " + t(a(r)("admin.ops.title")), 1)
            ]),
            s.fullscreen ? E("", !0) : (n(), i("div", Qs, [
              e("span", {
                class: "flex items-center gap-1.5",
                title: s.loading ? a(r)("admin.ops.loadingText") : a(r)("admin.ops.ready")
              }, [
                e("span", Ks, [
                  e("span", {
                    class: J(["relative inline-flex h-2 w-2 rounded-full", s.loading ? "bg-gray-400" : "bg-zo-signal-500"])
                  }, null, 2)
                ]),
                Q(" " + t(s.loading ? a(r)("admin.ops.loadingText") : a(r)("admin.ops.ready")), 1)
              ], 8, Ws),
              l[14] || (l[14] = e("span", null, "·", -1)),
              e("span", null, t(a(r)("common.refresh")) + ": " + t(s.lastUpdated ? s.lastUpdated.toLocaleString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).replace(/\//g, "-") : a(r)("common.unknown")), 1),
              s.autoRefreshEnabled && s.autoRefreshCountdown !== void 0 ? (n(), i(de, { key: 0 }, [
                l[13] || (l[13] = e("span", null, "·", -1)),
                e("span", null, t(a(r)("admin.ops.autoRefreshRemaining", { seconds: s.autoRefreshCountdown })), 1)
              ], 64)) : E("", !0)
            ]))
          ]),
          e("div", Js, [
            s.fullscreen ? E("", !0) : (n(), i(de, { key: 0 }, [
              N(xe, {
                "data-testid": "ops-platform-filter",
                "model-value": h.platform,
                options: y.value,
                class: "w-full sm:w-[140px]",
                "onUpdate:modelValue": te
              }, null, 8, ["model-value", "options"]),
              N(xe, {
                "model-value": h.groupId,
                options: ne.value,
                class: "w-full sm:w-[160px]",
                "onUpdate:modelValue": Z
              }, null, 8, ["model-value", "options"]),
              l[15] || (l[15] = e("div", { class: "mx-1 hidden h-4 w-[1px] bg-gray-200 dark:bg-dark-700 sm:block" }, null, -1)),
              N(xe, {
                "model-value": h.timeRange,
                options: ee.value,
                class: "relative w-full sm:w-[150px]",
                "onUpdate:modelValue": me
              }, null, 8, ["model-value", "options"])
            ], 64)),
            E("", !0),
            s.fullscreen ? E("", !0) : (n(), i("button", {
              key: 2,
              type: "button",
              class: "flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 dark:bg-dark-700 dark:text-gray-400 dark:hover:bg-dark-600",
              disabled: h.loading,
              title: a(r)("common.refresh"),
              onClick: $s
            }, [
              (n(), i("svg", {
                class: J(["h-4 w-4", { "animate-spin": h.loading }]),
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor"
              }, [...l[16] || (l[16] = [
                e("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                }, null, -1)
              ])], 2))
            ], 8, Zs)),
            s.fullscreen ? E("", !0) : (n(), i("div", Ys)),
            s.fullscreen ? E("", !0) : (n(), i("button", {
              key: 4,
              type: "button",
              class: "flex h-8 items-center gap-1.5 rounded-lg bg-blue-100 px-3 text-xs font-bold text-blue-700 transition-colors hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50",
              title: a(r)("admin.ops.alertRules.title"),
              onClick: l[0] || (l[0] = (ae) => b("openAlertRules"))
            }, [
              l[17] || (l[17] = e("svg", {
                class: "h-4 w-4",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor"
              }, [
                e("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                })
              ], -1)),
              e("span", ea, t(a(r)("admin.ops.alertRules.manage")), 1)
            ], 8, Xs)),
            s.fullscreen ? E("", !0) : (n(), i("button", {
              key: 5,
              type: "button",
              class: "flex h-8 items-center gap-1.5 rounded-lg bg-gray-100 px-3 text-xs font-bold text-gray-700 transition-colors hover:bg-gray-200 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
              title: a(r)("admin.ops.settings.title"),
              onClick: l[1] || (l[1] = (ae) => b("openSettings"))
            }, [
              l[18] || (l[18] = e("svg", {
                class: "h-4 w-4",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor"
              }, [
                e("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                }),
                e("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                })
              ], -1)),
              e("span", sa, t(a(r)("common.settings")), 1)
            ], 8, ta)),
            s.fullscreen ? E("", !0) : (n(), i("button", {
              key: 6,
              type: "button",
              class: "flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-700 transition-colors hover:bg-gray-200 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
              title: a(r)("admin.ops.fullscreen.enter"),
              onClick: l[2] || (l[2] = (ae) => b("enterFullscreen"))
            }, [...l[19] || (l[19] = [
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
                  d: "M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                })
              ], -1)
            ])], 8, aa))
          ])
        ]),
        f.value ? (n(), i("div", ra, [
          e("div", {
            class: J(["rounded-2xl bg-gray-50 dark:bg-dark-900 lg:col-span-5", s.fullscreen ? "p-6" : "p-4"])
          }, [
            e("div", oa, [
              e("div", na, [
                e("div", la, [
                  e("div", ia, [
                    e("h4", da, [
                      N(Oe, {
                        name: "brain",
                        size: "sm",
                        class: "text-blue-500"
                      }),
                      Q(" " + t(a(r)("admin.ops.diagnosis.title")), 1)
                    ]),
                    e("div", ua, [
                      (n(!0), i(de, null, ge(Vt.value, (ae, Fe) => (n(), i("div", {
                        key: Fe,
                        class: "flex gap-3"
                      }, [
                        e("div", ca, [
                          ae.type === "critical" ? (n(), i("svg", pa, [...l[20] || (l[20] = [
                            e("path", {
                              "fill-rule": "evenodd",
                              d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z",
                              "clip-rule": "evenodd"
                            }, null, -1)
                          ])])) : ae.type === "warning" ? (n(), i("svg", ma, [...l[21] || (l[21] = [
                            e("path", {
                              "fill-rule": "evenodd",
                              d: "M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",
                              "clip-rule": "evenodd"
                            }, null, -1)
                          ])])) : (n(), i("svg", ga, [...l[22] || (l[22] = [
                            e("path", {
                              "fill-rule": "evenodd",
                              d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 100 2 1 1 0 000-2zm-1 3a1 1 0 012 0v4a1 1 0 11-2 0v-4z",
                              "clip-rule": "evenodd"
                            }, null, -1)
                          ])]))
                        ]),
                        e("div", xa, [
                          e("div", va, t(ae.message), 1),
                          e("div", _a, t(ae.impact), 1),
                          ae.action ? (n(), i("div", fa, [
                            N(Oe, {
                              name: "lightbulb",
                              size: "xs"
                            }),
                            Q(" " + t(ae.action), 1)
                          ])) : E("", !0)
                        ])
                      ]))), 128))
                    ]),
                    e("div", ya, t(a(r)("admin.ops.diagnosis.footer")), 1)
                  ])
                ]),
                e("div", ha, [
                  (n(), i("svg", {
                    width: Pe.value,
                    height: Pe.value,
                    class: "-rotate-90 transform"
                  }, [
                    e("circle", {
                      cx: Pe.value / 2,
                      cy: Pe.value / 2,
                      r: ft.value,
                      "stroke-width": _t.value,
                      fill: "transparent",
                      class: "text-gray-200 dark:text-dark-700",
                      stroke: "currentColor"
                    }, null, 8, ka),
                    e("circle", {
                      cx: Pe.value / 2,
                      cy: Pe.value / 2,
                      r: ft.value,
                      "stroke-width": _t.value,
                      fill: "transparent",
                      stroke: qt.value,
                      "stroke-linecap": "round",
                      "stroke-dasharray": dt.value,
                      "stroke-dashoffset": ut.value,
                      class: "transition-all duration-1000 ease-out"
                    }, null, 8, wa)
                  ], 8, ba)),
                  e("div", $a, [
                    e("span", {
                      class: J([s.fullscreen ? "text-5xl" : "text-3xl", "font-black", vt.value])
                    }, t(we.value ? a(r)("admin.ops.idleStatus") : f.value.health_score ?? "--"), 3),
                    e("span", {
                      class: J([s.fullscreen ? "text-xs" : "text-[10px]", "font-bold uppercase tracking-wider text-gray-400"])
                    }, t(a(r)("admin.ops.health")), 3)
                  ])
                ]),
                s.fullscreen ? E("", !0) : (n(), i("div", Ca, [
                  e("div", Sa, [
                    Q(t(a(r)("admin.ops.healthCondition")) + " ", 1),
                    N(fe, {
                      content: a(r)("admin.ops.healthHelp")
                    }, null, 8, ["content"])
                  ]),
                  e("div", {
                    class: J(["mt-1 text-xs font-bold", vt.value])
                  }, t(we.value ? a(r)("admin.ops.idleStatus") : typeof f.value.health_score == "number" && f.value.health_score >= 90 ? a(r)("admin.ops.healthyStatus") : a(r)("admin.ops.riskyStatus")), 3)
                ]))
              ]),
              e("div", Ra, [
                e("div", Ta, [
                  e("div", Da, [
                    l[23] || (l[23] = e("div", { class: "relative flex h-3 w-3 shrink-0" }, [
                      e("span", { class: "absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" }),
                      e("span", { class: "relative inline-flex h-3 w-3 rounded-full bg-blue-500" })
                    ], -1)),
                    e("h3", Ea, t(a(r)("admin.ops.realtime.title")), 1),
                    s.fullscreen ? E("", !0) : (n(), ie(fe, {
                      key: 0,
                      content: a(r)("admin.ops.tooltips.qps")
                    }, null, 8, ["content"]))
                  ]),
                  e("div", qa, [
                    (n(!0), i(de, null, ge(v.value, (ae) => (n(), i("button", {
                      key: ae,
                      type: "button",
                      class: J(["rounded px-1.5 py-0.5 text-[9px] font-bold transition-colors sm:px-2 sm:text-[10px]", S.value === ae ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-600 hover:bg-gray-300 dark:bg-dark-700 dark:text-gray-400 dark:hover:bg-dark-600"]),
                      onClick: (Fe) => S.value = ae
                    }, t(ae), 11, La))), 128))
                  ])
                ]),
                e("div", {
                  class: J(s.fullscreen ? "space-y-4" : "space-y-3")
                }, [
                  e("div", null, [
                    e("div", {
                      class: J([s.fullscreen ? "text-xs" : "text-[10px]", "font-bold uppercase text-gray-400"])
                    }, t(a(r)("admin.ops.current")), 3),
                    e("div", za, [
                      e("div", Ma, [
                        e("span", {
                          class: J([s.fullscreen ? "text-4xl" : "text-xl sm:text-2xl", "font-black text-gray-900 dark:text-white"])
                        }, t(z.value.toFixed(1)), 3),
                        e("span", {
                          class: J([s.fullscreen ? "text-sm" : "text-xs", "font-bold text-gray-500"])
                        }, "QPS", 2)
                      ]),
                      e("div", Aa, [
                        e("span", {
                          class: J([s.fullscreen ? "text-4xl" : "text-xl sm:text-2xl", "font-black text-gray-900 dark:text-white"])
                        }, t(le.value.toFixed(1)), 3),
                        e("span", {
                          class: J([s.fullscreen ? "text-sm" : "text-xs", "font-bold text-gray-500"])
                        }, t(a(r)("admin.ops.tps")), 3)
                      ])
                    ])
                  ]),
                  e("div", Ia, [
                    e("div", null, [
                      e("div", {
                        class: J([s.fullscreen ? "text-xs" : "text-[10px]", "font-bold uppercase text-gray-400"])
                      }, t(a(r)("admin.ops.peak")), 3),
                      e("div", {
                        class: J([s.fullscreen ? "text-base" : "text-sm", "mt-1 space-y-0.5 font-medium text-gray-600 dark:text-gray-400"])
                      }, [
                        e("div", Va, [
                          e("span", Fa, t(Le.value), 1),
                          l[24] || (l[24] = e("span", { class: "text-xs" }, "QPS", -1))
                        ]),
                        e("div", Oa, [
                          e("span", ja, t(ze.value), 1),
                          e("span", Pa, t(a(r)("admin.ops.tps")), 1)
                        ])
                      ], 2)
                    ]),
                    e("div", null, [
                      e("div", {
                        class: J([s.fullscreen ? "text-xs" : "text-[10px]", "font-bold uppercase text-gray-400"])
                      }, t(a(r)("admin.ops.average")), 3),
                      e("div", {
                        class: J([s.fullscreen ? "text-base" : "text-sm", "mt-1 space-y-0.5 font-medium text-gray-600 dark:text-gray-400"])
                      }, [
                        e("div", Ua, [
                          e("span", Na, t(Te.value), 1),
                          l[25] || (l[25] = e("span", { class: "text-xs" }, "QPS", -1))
                        ]),
                        e("div", Ha, [
                          e("span", Ba, t(De.value), 1),
                          e("span", Ga, t(a(r)("admin.ops.tps")), 1)
                        ])
                      ], 2)
                    ])
                  ]),
                  l[26] || (l[26] = e("div", { class: "h-8 w-full overflow-hidden opacity-50" }, [
                    e("svg", {
                      class: "h-full w-full",
                      viewBox: "0 0 280 32",
                      preserveAspectRatio: "none"
                    }, [
                      e("path", {
                        d: "M0 16 Q 20 16, 40 16 T 80 16 T 120 10 T 160 22 T 200 16 T 240 16 T 280 16",
                        fill: "none",
                        stroke: "#3b82f6",
                        "stroke-width": "2",
                        "vector-effect": "non-scaling-stroke"
                      }, [
                        e("animate", {
                          attributeName: "d",
                          dur: "2s",
                          repeatCount: "indefinite",
                          values: `M0 16 Q 20 16, 40 16 T 80 16 T 120 10 T 160 22 T 200 16 T 240 16 T 280 16;
                              M0 16 Q 20 16, 40 16 T 80 16 T 120 16 T 160 16 T 200 10 T 240 22 T 280 16;
                              M0 16 Q 20 16, 40 16 T 80 16 T 120 16 T 160 16 T 200 16 T 240 16 T 280 16`,
                          keyTimes: "0;0.5;1"
                        })
                      ])
                    ])
                  ], -1))
                ], 2)
              ])
            ])
          ], 2),
          e("div", Qa, [
            e("div", Wa, [
              e("div", Ka, [
                e("div", Ja, [
                  e("span", Za, t(a(r)("admin.ops.requestsTitle")), 1),
                  s.fullscreen ? E("", !0) : (n(), ie(fe, {
                    key: 0,
                    content: a(r)("admin.ops.tooltips.totalRequests")
                  }, null, 8, ["content"]))
                ]),
                s.fullscreen ? E("", !0) : (n(), i("button", {
                  key: 0,
                  class: "text-[10px] font-bold text-blue-500 hover:underline",
                  type: "button",
                  onClick: l[3] || (l[3] = (ae) => d({ title: a(r)("admin.ops.requestDetails.title") }))
                }, t(a(r)("admin.ops.requestDetails.details")), 1))
              ]),
              e("div", Ya, [
                e("div", Xa, [
                  e("span", er, t(a(r)("admin.ops.requests")) + ":", 1),
                  e("span", tr, t(G.value), 1)
                ]),
                e("div", sr, [
                  e("span", ar, t(a(r)("admin.ops.tokens")) + ":", 1),
                  e("span", rr, t(X.value), 1)
                ]),
                e("div", or, [
                  e("span", nr, t(a(r)("admin.ops.avgQps")) + ":", 1),
                  e("span", lr, t(Ne.value), 1)
                ]),
                e("div", ir, [
                  e("span", dr, t(a(r)("admin.ops.avgTps")) + ":", 1),
                  e("span", ur, t(W.value), 1)
                ])
              ])
            ]),
            e("div", cr, [
              e("div", pr, [
                e("div", mr, [
                  e("span", gr, t(a(r)("admin.ops.sla")), 1),
                  s.fullscreen ? E("", !0) : (n(), ie(fe, {
                    key: 0,
                    content: a(r)("admin.ops.tooltips.sla")
                  }, null, 8, ["content"])),
                  e("span", {
                    class: J(["h-1.5 w-1.5 rounded-full", F(I.value) === "critical" ? "bg-red-500" : F(I.value) === "warning" ? "bg-zo-alert-500" : "bg-zo-signal-500"])
                  }, null, 2)
                ]),
                s.fullscreen ? E("", !0) : (n(), i("button", {
                  key: 0,
                  class: "text-[10px] font-bold text-blue-500 hover:underline",
                  type: "button",
                  onClick: l[4] || (l[4] = (ae) => d({ title: a(r)("admin.ops.requestDetails.title"), kind: "error" }))
                }, t(a(r)("admin.ops.requestDetails.details")), 1))
              ]),
              e("div", {
                class: J(["mt-2 text-3xl font-black", A(F(I.value))])
              }, t(I.value == null ? "-" : `${I.value.toFixed(3)}%`), 3),
              e("div", xr, [
                e("div", {
                  class: J(["h-full transition-all", F(I.value) === "critical" ? "bg-red-500" : F(I.value) === "warning" ? "bg-zo-alert-500" : "bg-zo-signal-500"]),
                  style: xt({ width: `${Math.max((I.value ?? 0) - 90, 0) * 10}%` })
                }, null, 6)
              ]),
              e("div", vr, [
                e("div", _r, [
                  e("span", fr, t(a(r)("admin.ops.exceptions")) + ":", 1),
                  e("span", yr, t(a(Ue)((f.value.request_count_sla ?? 0) - (f.value.success_count ?? 0))), 1)
                ])
              ])
            ]),
            e("div", hr, [
              e("div", br, [
                e("div", kr, [
                  e("span", wr, t(a(r)("admin.ops.latencyDuration")), 1),
                  s.fullscreen ? E("", !0) : (n(), ie(fe, {
                    key: 0,
                    content: a(r)("admin.ops.tooltips.latency")
                  }, null, 8, ["content"]))
                ]),
                s.fullscreen ? E("", !0) : (n(), i("button", {
                  key: 0,
                  class: "text-[10px] font-bold text-blue-500 hover:underline",
                  type: "button",
                  onClick: l[5] || (l[5] = (ae) => d({ title: a(r)("admin.ops.latencyDuration"), sort: "duration_desc" }))
                }, t(a(r)("admin.ops.requestDetails.details")), 1))
              ]),
              e("div", $r, [
                e("div", Cr, t(ue.value ?? "-"), 1),
                l[27] || (l[27] = e("span", { class: "text-xs font-bold text-gray-400" }, "ms (P99)", -1))
              ]),
              e("div", Sr, [
                e("div", Rr, [
                  l[28] || (l[28] = e("span", { class: "text-gray-500" }, "P95:", -1)),
                  e("span", Tr, t(be.value ?? "-"), 1),
                  l[29] || (l[29] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", Dr, [
                  l[30] || (l[30] = e("span", { class: "text-gray-500" }, "P90:", -1)),
                  e("span", Er, t(ke.value ?? "-"), 1),
                  l[31] || (l[31] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", qr, [
                  l[32] || (l[32] = e("span", { class: "text-gray-500" }, "P50:", -1)),
                  e("span", Lr, t(Me.value ?? "-"), 1),
                  l[33] || (l[33] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", zr, [
                  l[34] || (l[34] = e("span", { class: "text-gray-500" }, "Avg:", -1)),
                  e("span", Mr, t(He.value ?? "-"), 1),
                  l[35] || (l[35] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", Ar, [
                  l[36] || (l[36] = e("span", { class: "text-gray-500" }, "Max:", -1)),
                  e("span", Ir, t(tt.value ?? "-"), 1),
                  l[37] || (l[37] = e("span", { class: "text-gray-400" }, "ms", -1))
                ])
              ])
            ]),
            e("div", Vr, [
              e("div", Fr, [
                e("div", Or, [
                  l[38] || (l[38] = e("span", { class: "text-[10px] font-bold uppercase text-gray-400" }, "TTFT", -1)),
                  s.fullscreen ? E("", !0) : (n(), ie(fe, {
                    key: 0,
                    content: a(r)("admin.ops.tooltips.ttft")
                  }, null, 8, ["content"]))
                ]),
                s.fullscreen ? E("", !0) : (n(), i("button", {
                  key: 0,
                  class: "text-[10px] font-bold text-blue-500 hover:underline",
                  type: "button",
                  onClick: l[6] || (l[6] = (ae) => d({ title: a(r)("admin.ops.ttftLabel"), kind: "success", sort: "ttft_desc" }))
                }, t(a(r)("admin.ops.requestDetails.details")), 1))
              ]),
              e("div", jr, [
                e("div", {
                  class: J(["text-3xl font-black", A(R(Je.value))])
                }, t(Je.value ?? "-"), 3),
                l[39] || (l[39] = e("span", { class: "text-xs font-bold text-gray-400" }, "ms (P99)", -1))
              ]),
              e("div", Pr, [
                e("div", Ur, [
                  l[40] || (l[40] = e("span", { class: "text-gray-500" }, "P95:", -1)),
                  e("span", {
                    class: J(["font-bold", A(R(je.value))])
                  }, t(je.value ?? "-"), 3),
                  l[41] || (l[41] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", Nr, [
                  l[42] || (l[42] = e("span", { class: "text-gray-500" }, "P90:", -1)),
                  e("span", {
                    class: J(["font-bold", A(R(Ze.value))])
                  }, t(Ze.value ?? "-"), 3),
                  l[43] || (l[43] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", Hr, [
                  l[44] || (l[44] = e("span", { class: "text-gray-500" }, "P50:", -1)),
                  e("span", {
                    class: J(["font-bold", A(R(it.value))])
                  }, t(it.value ?? "-"), 3),
                  l[45] || (l[45] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", Br, [
                  l[46] || (l[46] = e("span", { class: "text-gray-500" }, "Avg:", -1)),
                  e("span", {
                    class: J(["font-bold", A(R(Be.value))])
                  }, t(Be.value ?? "-"), 3),
                  l[47] || (l[47] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", Gr, [
                  l[48] || (l[48] = e("span", { class: "text-gray-500" }, "Max:", -1)),
                  e("span", {
                    class: J(["font-bold", A(R(at.value))])
                  }, t(at.value ?? "-"), 3),
                  l[49] || (l[49] = e("span", { class: "text-gray-400" }, "ms", -1))
                ])
              ])
            ]),
            e("div", Qr, [
              e("div", Wr, [
                e("div", Kr, [
                  e("span", Jr, t(a(r)("admin.ops.requestErrors")), 1),
                  s.fullscreen ? E("", !0) : (n(), ie(fe, {
                    key: 0,
                    content: a(r)("admin.ops.tooltips.errors")
                  }, null, 8, ["content"]))
                ]),
                s.fullscreen ? E("", !0) : (n(), i("button", {
                  key: 0,
                  class: "text-[10px] font-bold text-gray-600 hover:underline dark:text-dark-300",
                  type: "button",
                  onClick: l[7] || (l[7] = (ae) => _("request"))
                }, t(a(r)("admin.ops.requestDetails.details")), 1))
              ]),
              e("div", {
                class: J(["mt-2 text-3xl font-black", A(T(V.value))])
              }, t(V.value == null ? "-" : `${V.value.toFixed(2)}%`), 3),
              e("div", Zr, [
                e("div", Yr, [
                  e("span", Xr, t(a(r)("admin.ops.errorCount")) + ":", 1),
                  e("span", eo, t(a(Ue)(f.value.error_count_sla ?? 0)), 1)
                ]),
                e("div", to, [
                  e("span", so, t(a(r)("admin.ops.businessLimited")) + ":", 1),
                  e("span", ao, t(a(Ue)(f.value.business_limited_count ?? 0)), 1)
                ])
              ])
            ]),
            e("div", ro, [
              e("div", oo, [
                e("div", no, [
                  e("span", lo, t(a(r)("admin.ops.upstreamErrors")), 1),
                  s.fullscreen ? E("", !0) : (n(), ie(fe, {
                    key: 0,
                    content: a(r)("admin.ops.tooltips.upstreamErrors")
                  }, null, 8, ["content"]))
                ]),
                s.fullscreen ? E("", !0) : (n(), i("button", {
                  key: 0,
                  class: "text-[10px] font-bold text-gray-600 hover:underline dark:text-dark-300",
                  type: "button",
                  onClick: l[8] || (l[8] = (ae) => _("upstream"))
                }, t(a(r)("admin.ops.requestDetails.details")), 1))
              ]),
              e("div", {
                class: J(["mt-2 text-3xl font-black", A(j(se.value))])
              }, t(se.value == null ? "-" : `${se.value.toFixed(2)}%`), 3),
              e("div", io, [
                e("div", uo, [
                  e("span", co, t(a(r)("admin.ops.errorCountExcl429529")) + ":", 1),
                  e("span", po, t(a(Ue)(f.value.upstream_error_count_excl_429_529 ?? 0)), 1)
                ]),
                e("div", mo, [
                  l[50] || (l[50] = e("span", { class: "text-gray-500" }, "429/529:", -1)),
                  e("span", go, t(a(Ue)((f.value.upstream_429_count ?? 0) + (f.value.upstream_529_count ?? 0))), 1)
                ])
              ])
            ]),
            e("div", xo, [
              e("div", vo, [
                e("span", _o, t(a(r)("admin.ops.outputTps")), 1),
                s.fullscreen ? E("", !0) : (n(), ie(fe, {
                  key: 0,
                  content: a(r)("admin.ops.tooltips.outputTps")
                }, null, 8, ["content"]))
              ]),
              e("div", fo, [
                e("div", yo, t((($e = (Y = f.value.output_tps) == null ? void 0 : Y.p50) == null ? void 0 : $e.toFixed(1)) ?? "—"), 1),
                l[51] || (l[51] = e("span", { class: "text-xs font-bold text-gray-400" }, "tok/s (P50)", -1))
              ]),
              e("div", ho, [
                (n(), i(de, null, ge(["p5", "p10", "avg"], (ae) => {
                  var Fe, Xe;
                  return e("div", {
                    key: ae,
                    class: "flex items-baseline gap-1 whitespace-nowrap"
                  }, [
                    e("span", bo, t(ae === "avg" ? "Avg" : ae.toUpperCase()) + ":", 1),
                    e("span", {
                      class: "font-bold text-gray-900 dark:text-white",
                      "data-testid": `output-tps-${ae}`
                    }, t(((Xe = (Fe = f.value.output_tps) == null ? void 0 : Fe[ae]) == null ? void 0 : Xe.toFixed(1)) ?? "—"), 9, ko),
                    l[52] || (l[52] = e("span", { class: "text-gray-400" }, "tok/s", -1))
                  ]);
                }), 64))
              ]),
              e("div", wo, t(a(r)("admin.ops.outputTpsSamples", { count: f.value.output_tps == null ? "—" : a(Ue)(f.value.output_tps.sample_count) })), 1)
            ])
          ])
        ])) : E("", !0),
        f.value ? (n(), i("div", $o, [
          e("div", Co, [
            e("div", So, [
              e("div", Ro, [
                l[53] || (l[53] = e("div", { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, "CPU", -1)),
                s.fullscreen ? E("", !0) : (n(), ie(fe, {
                  key: 0,
                  content: a(r)("admin.ops.tooltips.cpu")
                }, null, 8, ["content"]))
              ]),
              e("div", {
                class: J(["mt-1 text-lg font-black", Ft.value])
              }, t(ht.value == null ? "-" : `${ht.value.toFixed(1)}%`), 3),
              s.fullscreen ? E("", !0) : (n(), i("div", To, t(a(r)("common.warning")) + " 80% · " + t(a(r)("common.critical")) + " 95% ", 1))
            ]),
            e("div", Do, [
              e("div", Eo, [
                e("div", qo, t(a(r)("admin.ops.memory")), 1),
                s.fullscreen ? E("", !0) : (n(), ie(fe, {
                  key: 0,
                  content: a(r)("admin.ops.tooltips.memory")
                }, null, 8, ["content"]))
              ]),
              e("div", {
                class: J(["mt-1 text-lg font-black", Ot.value])
              }, t(bt.value == null ? "-" : `${bt.value.toFixed(1)}%`), 3),
              s.fullscreen ? E("", !0) : (n(), i("div", Lo, t(((We = $.value) == null ? void 0 : We.memory_used_mb) == null || ((Ve = $.value) == null ? void 0 : Ve.memory_total_mb) == null ? "-" : `${a(rs)($.value.memory_used_mb)} / ${a(rs)($.value.memory_total_mb)}`), 1))
            ]),
            e("div", zo, [
              e("div", Mo, [
                e("div", Ao, t(a(r)("admin.ops.db")), 1),
                s.fullscreen ? E("", !0) : (n(), ie(fe, {
                  key: 0,
                  content: a(r)("admin.ops.tooltips.db")
                }, null, 8, ["content"]))
              ]),
              e("div", {
                class: J(["mt-1 text-lg font-black", Pt.value])
              }, t(jt.value), 3),
              s.fullscreen ? E("", !0) : (n(), i("div", Io, [
                Q(t(a(r)("admin.ops.conns")) + " " + t(kt.value ?? "-") + " / " + t(pt.value ?? "-") + " · " + t(a(r)("admin.ops.active")) + " " + t(ct.value ?? "-") + " · " + t(a(r)("admin.ops.idle")) + " " + t(Ge.value ?? "-") + " ", 1),
                Lt.value != null ? (n(), i("span", Vo, " · " + t(a(r)("admin.ops.waiting")) + " " + t(Lt.value), 1)) : E("", !0)
              ]))
            ]),
            e("div", Fo, [
              e("div", Oo, [
                l[54] || (l[54] = e("div", { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, "Redis", -1)),
                s.fullscreen ? E("", !0) : (n(), ie(fe, {
                  key: 0,
                  content: a(r)("admin.ops.tooltips.redis")
                }, null, 8, ["content"]))
              ]),
              e("div", {
                class: J(["mt-1 text-lg font-black", w.value])
              }, t(Mt.value), 3),
              s.fullscreen ? E("", !0) : (n(), i("div", jo, [
                Q(t(a(r)("admin.ops.conns")) + " " + t(ot.value ?? "-") + " / " + t(gt.value ?? "-") + " ", 1),
                zt.value != null ? (n(), i("span", Po, " · " + t(a(r)("admin.ops.active")) + " " + t(zt.value), 1)) : E("", !0),
                mt.value != null ? (n(), i("span", Uo, " · " + t(a(r)("admin.ops.idle")) + " " + t(mt.value), 1)) : E("", !0)
              ]))
            ]),
            e("div", No, [
              e("div", Ho, [
                e("div", Bo, t(a(r)("admin.ops.goroutines")), 1),
                s.fullscreen ? E("", !0) : (n(), ie(fe, {
                  key: 0,
                  content: a(r)("admin.ops.tooltips.goroutines")
                }, null, 8, ["content"]))
              ]),
              e("div", {
                class: J(["mt-1 text-lg font-black", st.value])
              }, t(Qe.value), 3),
              s.fullscreen ? E("", !0) : (n(), i("div", Go, [
                Q(t(a(r)("admin.ops.current")) + " ", 1),
                e("span", Qo, t(U.value ?? "-"), 1),
                Q(" · " + t(a(r)("common.warning")) + " ", 1),
                e("span", { class: "font-mono" }, t(os)),
                Q(" · " + t(a(r)("common.critical")) + " ", 1),
                e("span", { class: "font-mono" }, t(ns)),
                ((Ye = $.value) == null ? void 0 : Ye.concurrency_queue_depth) != null ? (n(), i("span", Wo, [
                  Q(" · " + t(a(r)("admin.ops.queue")) + " ", 1),
                  e("span", Ko, t($.value.concurrency_queue_depth), 1)
                ])) : E("", !0)
              ]))
            ]),
            e("div", Jo, [
              e("div", Zo, [
                e("div", Yo, [
                  e("div", Xo, t(a(r)("admin.ops.jobs")), 1),
                  s.fullscreen ? E("", !0) : (n(), ie(fe, {
                    key: 0,
                    content: a(r)("admin.ops.tooltips.jobs")
                  }, null, 8, ["content"]))
                ]),
                s.fullscreen ? E("", !0) : (n(), i("button", {
                  key: 0,
                  class: "text-[10px] font-bold text-gray-600 hover:underline dark:text-dark-300",
                  type: "button",
                  onClick: ws
                }, t(a(r)("admin.ops.requestDetails.details")), 1))
              ]),
              e("div", {
                class: J(["mt-1 text-lg font-black", ks.value])
              }, t(bs.value), 3),
              s.fullscreen ? E("", !0) : (n(), i("div", en, [
                Q(t(a(r)("common.total")) + " ", 1),
                e("span", tn, t(Ie.value.length), 1),
                Q(" · " + t(a(r)("common.warning")) + " ", 1),
                e("span", sn, t(Re.value), 1)
              ]))
            ])
          ])
        ])) : E("", !0),
        N(et, {
          show: Ut.value,
          title: a(r)("admin.ops.jobs"),
          width: "wide",
          onClose: l[9] || (l[9] = (ae) => Ut.value = !1)
        }, {
          default: ve(() => [
            Ie.value.length ? (n(), i("div", rn, [
              (n(!0), i(de, null, ge(Ie.value, (ae) => (n(), i("div", {
                key: ae.job_name,
                class: "rounded-xl border border-gray-100 bg-white p-4 dark:border-dark-700 dark:bg-dark-900"
              }, [
                e("div", on, [
                  e("div", nn, t(ae.job_name), 1),
                  e("div", ln, [
                    ae.last_duration_ms != null ? (n(), i("span", dn, t(ae.last_duration_ms) + "ms", 1)) : E("", !0),
                    e("span", null, t(yt(ae.updated_at)), 1)
                  ])
                ]),
                e("div", un, [
                  e("div", null, [
                    Q(t(a(r)("admin.ops.lastSuccess")) + " ", 1),
                    e("span", cn, t(yt(ae.last_success_at)), 1)
                  ]),
                  e("div", null, [
                    Q(t(a(r)("admin.ops.lastError")) + " ", 1),
                    e("span", pn, t(yt(ae.last_error_at)), 1)
                  ]),
                  e("div", null, [
                    Q(t(a(r)("admin.ops.result")) + " ", 1),
                    e("span", mn, t(ae.last_result || "-"), 1)
                  ])
                ]),
                ae.last_error ? (n(), i("div", gn, t(ae.last_error), 1)) : E("", !0)
              ]))), 128))
            ])) : (n(), i("div", an, t(a(r)("admin.ops.noData")), 1))
          ]),
          _: 1
        }, 8, ["show", "title"]),
        N(et, {
          show: P.value,
          title: a(r)("admin.ops.timeRange.custom"),
          width: "narrow",
          onClose: q
        }, {
          default: ve(() => [
            e("div", xn, [
              e("div", null, [
                e("label", vn, t(a(r)("admin.ops.customTimeRange.startTime")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": l[10] || (l[10] = (ae) => O.value = ae),
                  type: "datetime-local",
                  class: "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-dark-600 dark:bg-dark-800 dark:text-white"
                }, null, 512), [
                  [ce, O.value]
                ])
              ]),
              e("div", null, [
                e("label", _n, t(a(r)("admin.ops.customTimeRange.endTime")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": l[11] || (l[11] = (ae) => p.value = ae),
                  type: "datetime-local",
                  class: "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-dark-600 dark:bg-dark-800 dark:text-white"
                }, null, 512), [
                  [ce, p.value]
                ])
              ]),
              e("div", fn, [
                e("button", {
                  type: "button",
                  class: "rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
                  onClick: q
                }, t(a(r)("common.cancel")), 1),
                e("button", {
                  type: "button",
                  class: "rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-600",
                  onClick: H
                }, t(a(r)("common.confirm")), 1)
              ])
            ])
          ]),
          _: 1
        }, 8, ["show", "title"])
      ], 2);
    };
  }
}), hn = { class: "space-y-6" }, bn = { class: "flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4 dark:border-dark-700" }, kn = {
  key: 0,
  class: "flex flex-wrap items-center gap-3"
}, wn = { class: "mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12" }, $n = { class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900/30 lg:col-span-5" }, Cn = { class: "grid h-full grid-cols-1 gap-6 md:grid-cols-[200px_1fr] md:items-center" }, Sn = { class: "space-y-4" }, Rn = { class: "grid grid-cols-2 gap-3" }, Tn = { class: "lg:col-span-7" }, Dn = { class: "grid h-full grid-cols-1 content-center gap-4 sm:grid-cols-2 lg:grid-cols-3" }, En = { class: "grid grid-cols-1 gap-6 lg:grid-cols-4" }, qn = { class: "grid grid-cols-1 gap-6 md:grid-cols-3" }, Ln = { class: "flex flex-wrap items-center justify-between gap-4" }, zn = {
  key: 0,
  class: "flex flex-wrap items-center gap-2"
}, Mn = { class: "mt-6 space-y-3" }, An = /* @__PURE__ */ ye({
  __name: "OpsDashboardSkeleton",
  props: {
    fullscreen: { type: Boolean, default: !1 }
  },
  setup(h) {
    const o = h;
    return (s, b) => (n(), i("div", hn, [
      e("div", {
        class: J(["rounded-3xl bg-white shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700", o.fullscreen ? "p-8" : "p-6"])
      }, [
        e("div", bn, [
          b[1] || (b[1] = e("div", { class: "space-y-2" }, [
            e("div", { class: "h-6 w-44 animate-pulse rounded bg-gray-200 dark:bg-dark-700" }),
            e("div", { class: "h-3 w-80 max-w-full animate-pulse rounded bg-gray-100 dark:bg-dark-700/70" })
          ], -1)),
          o.fullscreen ? E("", !0) : (n(), i("div", kn, [...b[0] || (b[0] = [
            Cs('<div class="h-9 w-[140px] animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700"></div><div class="h-9 w-[160px] animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700"></div><div class="h-9 w-[150px] animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700"></div><div class="h-9 w-9 animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700"></div><div class="h-9 w-28 animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700"></div><div class="h-9 w-28 animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700"></div><div class="h-9 w-9 animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700"></div>', 7)
          ])]))
        ]),
        e("div", wn, [
          e("div", $n, [
            e("div", Cn, [
              b[3] || (b[3] = e("div", { class: "h-28 animate-pulse rounded-xl bg-gray-100 dark:bg-dark-700/70" }, null, -1)),
              e("div", Sn, [
                b[2] || (b[2] = e("div", { class: "h-4 w-32 animate-pulse rounded bg-gray-200 dark:bg-dark-700" }, null, -1)),
                e("div", Rn, [
                  (n(), i(de, null, ge(4, (r) => e("div", {
                    key: r,
                    class: "h-14 animate-pulse rounded-xl bg-gray-100 dark:bg-dark-700/70"
                  })), 64))
                ])
              ])
            ])
          ]),
          e("div", Tn, [
            e("div", Dn, [
              (n(), i(de, null, ge(7, (r) => e("div", {
                key: r,
                class: "h-20 animate-pulse rounded-2xl bg-gray-50 dark:bg-dark-900/30"
              })), 64))
            ])
          ])
        ])
      ], 2),
      e("div", En, [
        e("div", {
          class: J(["min-h-[360px] rounded-3xl bg-white shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700 lg:col-span-1", o.fullscreen ? "p-8" : "p-6"])
        }, [...b[4] || (b[4] = [
          e("div", { class: "h-4 w-44 animate-pulse rounded bg-gray-200 dark:bg-dark-700" }, null, -1),
          e("div", { class: "mt-6 h-72 animate-pulse rounded-2xl bg-gray-100 dark:bg-dark-700/70" }, null, -1)
        ])], 2),
        e("div", {
          class: J(["min-h-[360px] rounded-3xl bg-white shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700 lg:col-span-1", o.fullscreen ? "p-8" : "p-6"])
        }, [...b[5] || (b[5] = [
          e("div", { class: "h-4 w-44 animate-pulse rounded bg-gray-200 dark:bg-dark-700" }, null, -1),
          e("div", { class: "mt-6 h-72 animate-pulse rounded-2xl bg-gray-100 dark:bg-dark-700/70" }, null, -1)
        ])], 2),
        e("div", {
          class: J(["min-h-[360px] rounded-3xl bg-white shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700 lg:col-span-2", o.fullscreen ? "p-8" : "p-6"])
        }, [...b[6] || (b[6] = [
          e("div", { class: "h-4 w-56 animate-pulse rounded bg-gray-200 dark:bg-dark-700" }, null, -1),
          e("div", { class: "mt-6 h-72 animate-pulse rounded-2xl bg-gray-100 dark:bg-dark-700/70" }, null, -1)
        ])], 2)
      ]),
      e("div", qn, [
        (n(), i(de, null, ge(3, (r) => e("div", {
          key: r,
          class: J(["rounded-3xl bg-white shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700", o.fullscreen ? "p-8" : "p-6"])
        }, [...b[7] || (b[7] = [
          e("div", { class: "h-4 w-44 animate-pulse rounded bg-gray-200 dark:bg-dark-700" }, null, -1),
          e("div", { class: "mt-6 h-56 animate-pulse rounded-2xl bg-gray-100 dark:bg-dark-700/70" }, null, -1)
        ])], 2)), 64))
      ]),
      e("div", {
        class: J(["rounded-3xl bg-white shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700", o.fullscreen ? "p-8" : "p-6"])
      }, [
        e("div", Ln, [
          b[9] || (b[9] = e("div", { class: "h-4 w-48 animate-pulse rounded bg-gray-200 dark:bg-dark-700" }, null, -1)),
          o.fullscreen ? E("", !0) : (n(), i("div", zn, [...b[8] || (b[8] = [
            e("div", { class: "h-9 w-[140px] animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700" }, null, -1),
            e("div", { class: "h-9 w-[120px] animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700" }, null, -1),
            e("div", { class: "h-9 w-[120px] animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700" }, null, -1)
          ])]))
        ]),
        e("div", Mn, [
          (n(), i(de, null, ge(6, (r) => e("div", {
            key: r,
            class: "flex items-center justify-between gap-4 rounded-2xl bg-gray-50 p-4 dark:bg-dark-900/30"
          }, [...b[10] || (b[10] = [
            e("div", { class: "flex-1 space-y-2" }, [
              e("div", { class: "h-3 w-56 animate-pulse rounded bg-gray-200 dark:bg-dark-700" }),
              e("div", { class: "h-3 w-80 max-w-full animate-pulse rounded bg-gray-100 dark:bg-dark-700/70" })
            ], -1),
            e("div", { class: "h-7 w-20 animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700" }, null, -1)
          ])])), 64))
        ])
      ], 2)
    ]));
  }
}), In = { class: "flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, Vn = { class: "mb-4 flex shrink-0 items-center justify-between gap-3" }, Fn = { class: "flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white" }, On = { class: "flex items-center gap-2" }, jn = ["title"], Pn = ["disabled", "title"], Un = {
  key: 0,
  class: "mb-3 shrink-0 rounded-xl bg-red-50 p-2.5 text-xs text-red-600 dark:bg-red-900/20 dark:text-red-400"
}, Nn = {
  key: 1,
  class: "flex flex-1 items-center justify-center rounded-xl border border-dashed border-gray-200 text-sm text-gray-500 dark:border-dark-700 dark:text-gray-400"
}, Hn = {
  key: 2,
  class: "flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-gray-200 dark:border-dark-700"
}, Bn = { class: "flex shrink-0 items-center justify-between border-b border-gray-200 bg-gray-50 px-3 py-2 dark:border-dark-700 dark:bg-dark-900" }, Gn = { class: "text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Qn = { class: "text-[10px] text-gray-500 dark:text-gray-400" }, Wn = {
  key: 0,
  class: "flex flex-1 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
}, Kn = {
  key: 1,
  class: "custom-scrollbar max-h-[360px] flex-1 space-y-2 overflow-y-auto p-3"
}, Jn = { class: "mb-1.5 flex items-center justify-between gap-2" }, Zn = { class: "flex min-w-0 flex-1 items-center gap-1.5" }, Yn = ["title"], Xn = ["title"], el = { class: "flex shrink-0 items-center gap-2 text-[10px]" }, tl = { class: "font-mono font-bold text-gray-900 dark:text-white" }, sl = { class: "h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-dark-700" }, al = {
  key: 0,
  class: "mt-1.5 flex justify-end"
}, rl = { class: "rounded-full bg-purple-100 px-1.5 py-0.5 text-[10px] font-semibold text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" }, ol = {
  key: 2,
  class: "custom-scrollbar max-h-[360px] flex-1 space-y-2 overflow-y-auto p-3"
}, nl = { class: "mb-2 flex items-center justify-between gap-2" }, ll = { class: "flex items-center gap-2" }, il = ["title"], dl = {
  key: 0,
  class: "text-[10px] text-gray-400 dark:text-gray-500"
}, ul = { class: "flex shrink-0 items-center gap-2 text-[10px]" }, cl = { class: "font-mono font-bold text-gray-900 dark:text-white" }, pl = { class: "mb-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-dark-700" }, ml = { class: "flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px]" }, gl = { class: "flex items-center gap-1" }, xl = { class: "text-gray-600 dark:text-gray-300" }, vl = { class: "font-bold text-zo-signal-600 dark:text-zo-signal-400" }, _l = { class: "text-gray-400 dark:text-gray-500" }, fl = {
  key: 0,
  class: "rounded-full bg-zo-alert-100 px-1.5 py-0.5 font-semibold text-zo-alert-700 dark:bg-zo-alert-900/30 dark:text-zo-alert-400"
}, yl = {
  key: 1,
  class: "rounded-full bg-red-100 px-1.5 py-0.5 font-semibold text-red-700 dark:bg-red-900/30 dark:text-red-400"
}, hl = {
  key: 2,
  class: "rounded-full bg-purple-100 px-1.5 py-0.5 font-semibold text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
}, bl = {
  key: 3,
  class: "custom-scrollbar max-h-[360px] flex-1 space-y-2 overflow-y-auto p-3"
}, kl = { class: "mb-1.5 flex items-center justify-between gap-2" }, wl = { class: "min-w-0 flex-1" }, $l = ["title"], Cl = { class: "mt-0.5 text-[9px] text-gray-400 dark:text-gray-500" }, Sl = { class: "flex shrink-0 items-center gap-2" }, Rl = { class: "font-mono text-[11px] font-bold text-gray-900 dark:text-white" }, Tl = {
  key: 0,
  class: "inline-flex items-center gap-1 rounded bg-zo-signal-100 px-1.5 py-0.5 text-[10px] font-medium text-zo-signal-700 dark:bg-zo-signal-900/30 dark:text-zo-signal-400"
}, Dl = {
  key: 1,
  class: "inline-flex items-center gap-1 rounded bg-zo-alert-100 px-1.5 py-0.5 text-[10px] font-medium text-zo-alert-700 dark:bg-zo-alert-900/30 dark:text-zo-alert-400"
}, El = {
  key: 2,
  class: "inline-flex items-center gap-1 rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-medium text-red-700 dark:bg-red-900/30 dark:text-red-400"
}, ql = {
  key: 3,
  class: "inline-flex items-center gap-1 rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-medium text-red-700 dark:bg-red-900/30 dark:text-red-400"
}, Ll = {
  key: 4,
  class: "inline-flex items-center gap-1 rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-400"
}, zl = { class: "h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-dark-700" }, Ml = {
  key: 0,
  class: "mt-1.5 flex justify-end"
}, Al = { class: "rounded-full bg-purple-100 px-1.5 py-0.5 text-[10px] font-semibold text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" }, Il = /* @__PURE__ */ ye({
  __name: "OpsConcurrencyCard",
  props: {
    platformFilter: { default: "" },
    groupIdFilter: { default: null },
    refreshToken: {}
  },
  setup(h) {
    const o = h, { t: s } = he(), b = C(!1), r = C(""), M = C(null), S = C(null), f = C(null), $ = C(!1), D = x(() => {
      var H, q;
      return (((H = M.value) == null ? void 0 : H.enabled) ?? !0) && (((q = S.value) == null ? void 0 : q.enabled) ?? !0);
    });
    function c(H) {
      return typeof H == "number" && Number.isFinite(H) ? H : 0;
    }
    const v = x(() => $.value ? "user" : typeof o.groupIdFilter == "number" && o.groupIdFilter > 0 ? "account" : o.platformFilter ? "group" : "platform"), P = x(() => {
      var _, F;
      const H = ((_ = M.value) == null ? void 0 : _.platform) || {}, q = ((F = S.value) == null ? void 0 : F.platform) || {}, d = /* @__PURE__ */ new Set([...Object.keys(H), ...Object.keys(q)]);
      return Array.from(d).map((R) => {
        const T = H[R] || {}, j = q[R] || {}, A = c(j.total_accounts), G = c(j.available_count), X = c(T.max_capacity), pe = c(T.current_in_use);
        return {
          key: R,
          name: R.toUpperCase(),
          total_accounts: A,
          available_accounts: G,
          rate_limited_accounts: c(j.rate_limit_count),
          error_accounts: c(j.error_count),
          total_concurrency: X,
          used_concurrency: pe,
          waiting_in_queue: c(T.waiting_in_queue),
          availability_percentage: A > 0 ? Math.round(G / A * 100) : 0,
          concurrency_percentage: X > 0 ? Math.round(pe / X * 100) : 0
        };
      }).sort((R, T) => T.concurrency_percentage - R.concurrency_percentage);
    }), O = x(() => {
      var F, R;
      const H = ((F = M.value) == null ? void 0 : F.group) || {}, q = ((R = S.value) == null ? void 0 : R.group) || {}, d = /* @__PURE__ */ new Set([...Object.keys(H), ...Object.keys(q)]);
      return Array.from(d).map((T) => {
        const j = H[T] || {}, A = q[T] || {};
        if (o.platformFilter && j.platform !== o.platformFilter && A.platform !== o.platformFilter)
          return null;
        const G = c(A.total_accounts), X = c(A.available_count), pe = c(j.max_capacity), B = c(j.current_in_use);
        return {
          key: T,
          name: String(j.group_name || A.group_name || `Group ${T}`),
          platform: String(j.platform || A.platform || ""),
          total_accounts: G,
          available_accounts: X,
          rate_limited_accounts: c(A.rate_limit_count),
          error_accounts: c(A.error_count),
          total_concurrency: pe,
          used_concurrency: B,
          waiting_in_queue: c(j.waiting_in_queue),
          availability_percentage: G > 0 ? Math.round(X / G * 100) : 0,
          concurrency_percentage: pe > 0 ? Math.round(B / pe * 100) : 0
        };
      }).filter((T) => T !== null).sort((T, j) => j.concurrency_percentage - T.concurrency_percentage);
    }), p = x(() => {
      var F, R;
      const H = ((F = M.value) == null ? void 0 : F.account) || {}, q = ((R = S.value) == null ? void 0 : R.account) || {}, d = /* @__PURE__ */ new Set([...Object.keys(H), ...Object.keys(q)]);
      return Array.from(d).map((T) => {
        const j = H[T] || {}, A = q[T] || {};
        return typeof o.groupIdFilter == "number" && o.groupIdFilter > 0 && j.group_id !== o.groupIdFilter && A.group_id !== o.groupIdFilter ? null : {
          key: T,
          name: String(j.account_name || A.account_name || `Account ${T}`),
          platform: String(j.platform || A.platform || ""),
          group_name: String(j.group_name || A.group_name || ""),
          current_in_use: c(j.current_in_use),
          max_capacity: c(j.max_capacity),
          waiting_in_queue: c(j.waiting_in_queue),
          load_percentage: c(j.load_percentage),
          is_available: A.is_available || !1,
          is_rate_limited: A.is_rate_limited || !1,
          rate_limit_remaining_sec: A.rate_limit_remaining_sec,
          is_overloaded: A.is_overloaded || !1,
          overload_remaining_sec: A.overload_remaining_sec,
          has_error: A.has_error || !1,
          error_message: A.error_message || ""
        };
      }).filter((T) => T !== null).sort((T, j) => T.has_error !== j.has_error ? T.has_error ? -1 : 1 : T.is_rate_limited !== j.is_rate_limited ? T.is_rate_limited ? -1 : 1 : j.load_percentage - T.load_percentage);
    }), k = x(() => {
      var q;
      const H = ((q = f.value) == null ? void 0 : q.user) || {};
      return Object.keys(H).map((d) => {
        const _ = H[d] || {};
        return {
          key: d,
          user_id: c(_.user_id),
          user_email: _.user_email || `User ${d}`,
          username: _.username || "",
          current_in_use: c(_.current_in_use),
          max_capacity: c(_.max_capacity),
          waiting_in_queue: c(_.waiting_in_queue),
          load_percentage: c(_.load_percentage)
        };
      }).sort((d, _) => _.current_in_use - d.current_in_use || _.load_percentage - d.load_percentage);
    }), L = x(() => v.value === "user" ? k.value : v.value === "account" ? p.value : v.value === "group" ? O.value : P.value), y = x(() => v.value === "user" ? s("admin.ops.concurrency.byUser") : v.value === "account" ? s("admin.ops.concurrency.byAccount") : v.value === "group" ? s("admin.ops.concurrency.byGroup") : s("admin.ops.concurrency.byPlatform"));
    async function ee() {
      var H, q;
      b.value = !0, r.value = "";
      try {
        if ($.value) {
          const d = await re.getUserConcurrencyStats();
          f.value = d;
        } else {
          const [d, _] = await Promise.all([
            re.getConcurrencyStats(o.platformFilter, o.groupIdFilter),
            re.getAccountAvailabilityStats(o.platformFilter, o.groupIdFilter)
          ]);
          M.value = d, S.value = _;
        }
      } catch (d) {
        console.error("[OpsConcurrencyCard] Failed to load data", d), r.value = ((q = (H = d == null ? void 0 : d.response) == null ? void 0 : H.data) == null ? void 0 : q.detail) || s("admin.ops.concurrency.loadFailed");
      } finally {
        b.value = !1;
      }
    }
    _e(
      () => o.refreshToken,
      () => {
        D.value && ee();
      }
    ), _e(
      () => $.value,
      () => {
        ee();
      }
    );
    function ne(H) {
      return H >= 90 ? "bg-red-500 dark:bg-red-600" : H >= 70 || H >= 50 ? "bg-zo-alert-500 dark:bg-zo-alert-600" : "bg-zo-signal-500 dark:bg-zo-signal-600";
    }
    function te(H) {
      return `width: ${Math.min(100, Math.max(0, H))}%`;
    }
    function Z(H) {
      return H >= 90 ? "text-red-600 dark:text-red-400" : H >= 70 || H >= 50 ? "text-zo-alert-600 dark:text-zo-alert-400" : "text-zo-signal-600 dark:text-zo-signal-400";
    }
    function me(H) {
      if (H <= 0) return "0s";
      if (H < 60) return `${Math.round(H)}s`;
      const q = Math.floor(H / 60);
      return q < 60 ? `${q}m` : `${Math.floor(q / 60)}h`;
    }
    return _e(
      () => D.value,
      async (H) => {
        H && await ee();
      },
      { immediate: !0 }
    ), (H, q) => (n(), i("div", In, [
      e("div", Vn, [
        e("h3", Fn, [
          q[1] || (q[1] = e("svg", {
            class: "h-4 w-4 text-blue-500",
            fill: "none",
            viewBox: "0 0 24 24",
            stroke: "currentColor"
          }, [
            e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "stroke-width": "2",
              d: "M13 10V3L4 14h7v7l9-11h-7z"
            })
          ], -1)),
          Q(" " + t(a(s)("admin.ops.concurrency.title")), 1)
        ]),
        e("div", On, [
          e("button", {
            class: J(["flex items-center justify-center rounded-lg px-2 py-1 transition-colors", $.value ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" : "bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700 dark:bg-dark-700 dark:text-gray-400 dark:hover:bg-dark-600 dark:hover:text-gray-300"]),
            title: $.value ? a(s)("admin.ops.concurrency.switchToPlatform") : a(s)("admin.ops.concurrency.switchToUser"),
            onClick: q[0] || (q[0] = (d) => $.value = !$.value)
          }, [...q[2] || (q[2] = [
            e("svg", {
              class: "h-3.5 w-3.5",
              fill: "none",
              viewBox: "0 0 24 24",
              stroke: "currentColor"
            }, [
              e("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              })
            ], -1)
          ])], 10, jn),
          e("button", {
            class: "flex items-center gap-1 rounded-lg bg-gray-100 px-2 py-1 text-[11px] font-semibold text-gray-700 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
            disabled: b.value,
            title: a(s)("common.refresh"),
            onClick: ee
          }, [
            (n(), i("svg", {
              class: J(["h-3 w-3", { "animate-spin": b.value }]),
              fill: "none",
              viewBox: "0 0 24 24",
              stroke: "currentColor"
            }, [...q[3] || (q[3] = [
              e("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              }, null, -1)
            ])], 2))
          ], 8, Pn)
        ])
      ]),
      r.value ? (n(), i("div", Un, t(r.value), 1)) : E("", !0),
      D.value ? (n(), i("div", Hn, [
        e("div", Bn, [
          e("span", Gn, t(y.value), 1),
          e("span", Qn, t(a(s)("admin.ops.concurrency.totalRows", { count: L.value.length })), 1)
        ]),
        L.value.length === 0 ? (n(), i("div", Wn, t(a(s)("admin.ops.concurrency.empty")), 1)) : v.value === "user" ? (n(), i("div", Kn, [
          (n(!0), i(de, null, ge(L.value, (d) => (n(), i("div", {
            key: d.key,
            class: "rounded-lg bg-gray-50 p-2.5 dark:bg-dark-900"
          }, [
            e("div", Jn, [
              e("div", Zn, [
                e("span", {
                  class: "truncate text-[11px] font-bold text-gray-900 dark:text-white",
                  title: d.username || d.user_email
                }, t(d.username || d.user_email), 9, Yn),
                d.username ? (n(), i("span", {
                  key: 0,
                  class: "shrink-0 truncate text-[10px] text-gray-400 dark:text-gray-500",
                  title: d.user_email
                }, t(d.user_email), 9, Xn)) : E("", !0)
              ]),
              e("div", el, [
                e("span", tl, t(d.current_in_use) + "/" + t(d.max_capacity), 1),
                e("span", {
                  class: J(["font-bold", Z(d.load_percentage)])
                }, t(Math.round(d.load_percentage)) + "% ", 3)
              ])
            ]),
            e("div", sl, [
              e("div", {
                class: J(["h-full rounded-full transition-all duration-300", ne(d.load_percentage)]),
                style: xt(te(d.load_percentage))
              }, null, 6)
            ]),
            d.waiting_in_queue > 0 ? (n(), i("div", al, [
              e("span", rl, t(a(s)("admin.ops.concurrency.queued", { count: d.waiting_in_queue })), 1)
            ])) : E("", !0)
          ]))), 128))
        ])) : v.value === "platform" || v.value === "group" ? (n(), i("div", ol, [
          (n(!0), i(de, null, ge(L.value, (d) => (n(), i("div", {
            key: d.key,
            class: "rounded-lg bg-gray-50 p-3 dark:bg-dark-900"
          }, [
            e("div", nl, [
              e("div", ll, [
                e("div", {
                  class: "truncate text-[11px] font-bold text-gray-900 dark:text-white",
                  title: d.name
                }, t(d.name), 9, il),
                v.value === "group" && d.platform ? (n(), i("span", dl, t(d.platform.toUpperCase()), 1)) : E("", !0)
              ]),
              e("div", ul, [
                e("span", cl, t(d.used_concurrency) + "/" + t(d.total_concurrency), 1),
                e("span", {
                  class: J(["font-bold", Z(d.concurrency_percentage)])
                }, t(d.concurrency_percentage) + "% ", 3)
              ])
            ]),
            e("div", pl, [
              e("div", {
                class: J(["h-full rounded-full transition-all duration-300", ne(d.concurrency_percentage)]),
                style: xt(te(d.concurrency_percentage))
              }, null, 6)
            ]),
            e("div", ml, [
              e("div", gl, [
                q[4] || (q[4] = e("svg", {
                  class: "h-3 w-3 text-gray-400",
                  fill: "none",
                  viewBox: "0 0 24 24",
                  stroke: "currentColor"
                }, [
                  e("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  })
                ], -1)),
                e("span", xl, [
                  e("span", vl, t(d.available_accounts), 1),
                  Q("/" + t(d.total_accounts), 1)
                ]),
                e("span", _l, t(d.availability_percentage) + "%", 1)
              ]),
              d.rate_limited_accounts > 0 ? (n(), i("span", fl, t(a(s)("admin.ops.concurrency.rateLimited", { count: d.rate_limited_accounts })), 1)) : E("", !0),
              d.error_accounts > 0 ? (n(), i("span", yl, t(a(s)("admin.ops.concurrency.errorAccounts", { count: d.error_accounts })), 1)) : E("", !0),
              d.waiting_in_queue > 0 ? (n(), i("span", hl, t(a(s)("admin.ops.concurrency.queued", { count: d.waiting_in_queue })), 1)) : E("", !0)
            ])
          ]))), 128))
        ])) : (n(), i("div", bl, [
          (n(!0), i(de, null, ge(L.value, (d) => (n(), i("div", {
            key: d.key,
            class: "rounded-lg bg-gray-50 p-2.5 dark:bg-dark-900"
          }, [
            e("div", kl, [
              e("div", wl, [
                e("div", {
                  class: "truncate text-[11px] font-bold text-gray-900 dark:text-white",
                  title: d.name
                }, t(d.name), 9, $l),
                e("div", Cl, t(d.group_name), 1)
              ]),
              e("div", Sl, [
                e("span", Rl, t(d.current_in_use) + "/" + t(d.max_capacity), 1),
                d.is_available ? (n(), i("span", Tl, [
                  q[5] || (q[5] = e("svg", {
                    class: "h-3 w-3",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor"
                  }, [
                    e("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "stroke-width": "2",
                      d: "M5 13l4 4L19 7"
                    })
                  ], -1)),
                  Q(" " + t(a(s)("admin.ops.accountAvailability.available")), 1)
                ])) : d.is_rate_limited ? (n(), i("span", Dl, [
                  q[6] || (q[6] = e("svg", {
                    class: "h-3 w-3",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor"
                  }, [
                    e("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "stroke-width": "2",
                      d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    })
                  ], -1)),
                  Q(" " + t(me(d.rate_limit_remaining_sec || 0)), 1)
                ])) : d.is_overloaded ? (n(), i("span", El, [
                  q[7] || (q[7] = e("svg", {
                    class: "h-3 w-3",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor"
                  }, [
                    e("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "stroke-width": "2",
                      d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    })
                  ], -1)),
                  Q(" " + t(me(d.overload_remaining_sec || 0)), 1)
                ])) : d.has_error ? (n(), i("span", ql, [
                  q[8] || (q[8] = e("svg", {
                    class: "h-3 w-3",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor"
                  }, [
                    e("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "stroke-width": "2",
                      d: "M6 18L18 6M6 6l12 12"
                    })
                  ], -1)),
                  Q(" " + t(a(s)("admin.ops.accountAvailability.accountError")), 1)
                ])) : (n(), i("span", Ll, t(a(s)("admin.ops.accountAvailability.unavailable")), 1))
              ])
            ]),
            e("div", zl, [
              e("div", {
                class: J(["h-full rounded-full transition-all duration-300", ne(d.load_percentage)]),
                style: xt(te(d.load_percentage))
              }, null, 6)
            ]),
            d.waiting_in_queue > 0 ? (n(), i("div", Ml, [
              e("span", Al, t(a(s)("admin.ops.concurrency.queued", { count: d.waiting_in_queue })), 1)
            ])) : E("", !0)
          ]))), 128))
        ]))
      ])) : (n(), i("div", Nn, t(a(s)("admin.ops.concurrency.disabledHint")), 1))
    ]));
  }
}), Vl = /* @__PURE__ */ Ss(Il, [["__scopeId", "data-v-6cb95ad3"]]), Fl = /* @__PURE__ */ new Set([
  "upstream request failed",
  "upstream request failed after retries",
  "upstream gateway error",
  "upstream service temporarily unavailable"
]);
function Ol(h) {
  const o = String(h || "").trim();
  if (!o) return null;
  try {
    const s = JSON.parse(o), b = s == null ? void 0 : s.error;
    if (!b || typeof b != "object") return null;
    const r = typeof b.type == "string" ? b.type.trim() : "", M = typeof b.message == "string" ? b.message.trim() : "";
    return !r && !M ? null : { type: r, message: M };
  } catch {
    return null;
  }
}
function jl(h) {
  const o = Ol(h);
  return !o || o.type !== "upstream_error" ? !1 : Fl.has(o.message.toLowerCase());
}
function gs(h) {
  if (!h) return "";
  const o = [
    h.upstream_error_detail,
    h.upstream_errors,
    h.upstream_error_message
  ];
  for (const s of o) {
    const b = String(s || "").trim();
    if (b && !(b === "[]" || b === "{}" || b.toLowerCase() === "null"))
      return b;
  }
  return "";
}
function Pl(h, o) {
  if (!h) return "";
  const s = gs(h), b = String(h.error_body || "").trim();
  return o === "upstream" ? s || b : !b || s && jl(b) ? s : b;
}
function Ul(h) {
  const o = String(h || "").trim();
  if (!o) return [];
  let s;
  try {
    s = JSON.parse(o);
  } catch {
    return [];
  }
  if (!Array.isArray(s)) return [];
  const b = [], r = /* @__PURE__ */ new Set();
  for (const M of s) {
    const S = M == null ? void 0 : M.reported_headers;
    if (!M || !S || typeof S != "object" || Array.isArray(S)) continue;
    const f = Object.entries(S).filter(([c, v]) => !!c && typeof v == "string" && v !== "").map(([c, v]) => ({ name: c, value: v })).sort((c, v) => c.name.localeCompare(v.name));
    if (!f.length) continue;
    const $ = typeof M.account_id == "number" && M.account_id > 0 ? M.account_id : null, D = JSON.stringify([$, f]);
    r.has(D) || (r.add(D), b.push({ key: D, accountId: $, accountName: String(M.account_name || "").trim(), headers: f }));
  }
  return b;
}
const Nl = {
  key: 0,
  class: "flex items-center justify-center py-16"
}, Hl = { class: "flex flex-col items-center gap-3" }, Bl = { class: "text-sm font-medium text-gray-500 dark:text-gray-400" }, Gl = {
  key: 1,
  class: "py-10 text-center text-sm text-gray-500 dark:text-gray-400"
}, Ql = {
  key: 2,
  class: "space-y-6 p-6"
}, Wl = { class: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" }, Kl = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, Jl = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Zl = { class: "mt-1 break-all font-mono text-sm font-medium text-gray-900 dark:text-white" }, Yl = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, Xl = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, ei = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, ti = {
  key: 0,
  class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900"
}, si = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, ai = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, ri = {
  key: 1,
  class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900"
}, oi = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, ni = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, li = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, ii = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, di = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, ui = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, ci = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, pi = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, mi = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, gi = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, xi = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, vi = { class: "font-mono" }, _i = { class: "font-mono text-primary-600 dark:text-primary-400" }, fi = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, yi = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, hi = { class: "mt-1 break-all font-mono text-sm font-medium text-gray-900 dark:text-white" }, bi = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, ki = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, wi = { class: "mt-1 break-all font-mono text-sm font-medium text-gray-900 dark:text-white" }, $i = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, Ci = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Si = { class: "mt-1" }, Ri = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, Ti = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Di = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, Ei = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, qi = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Li = ["title"], zi = {
  key: 2,
  class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900"
}, Mi = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Ai = { class: "mt-1 font-mono text-sm font-medium text-gray-900 dark:text-white" }, Ii = {
  key: 0,
  class: "rounded-xl bg-gray-50 p-6 dark:bg-dark-900",
  "data-testid": "error-detail-reported-headers"
}, Vi = { class: "text-sm font-black uppercase tracking-wider text-gray-900 dark:text-white" }, Fi = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, Oi = { class: "mt-4 space-y-3" }, ji = {
  key: 0,
  class: "flex items-center gap-2 border-b border-gray-100 px-4 py-2 text-xs dark:border-dark-700"
}, Pi = { class: "text-gray-400" }, Ui = { class: "font-medium text-gray-900 dark:text-white" }, Ni = {
  key: 0,
  class: "font-mono text-gray-400"
}, Hi = { class: "divide-y divide-gray-100 dark:divide-dark-700" }, Bi = { class: "w-2/5 min-w-0 flex-shrink-0 break-all font-mono text-xs text-gray-500 dark:text-gray-400 sm:w-1/3" }, Gi = { class: "min-w-0 flex-1 break-all font-mono text-sm font-medium text-gray-900 dark:text-white" }, Qi = ["onClick"], Wi = { class: "rounded-xl bg-gray-50 p-6 dark:bg-dark-900" }, Ki = { class: "text-sm font-black uppercase tracking-wider text-gray-900 dark:text-white" }, Ji = { class: "mt-4 max-h-[520px] overflow-auto rounded-xl border border-gray-200 bg-white p-4 text-xs text-gray-800 dark:border-dark-700 dark:bg-dark-800 dark:text-gray-100" }, Zi = {
  key: 1,
  class: "rounded-xl bg-gray-50 p-6 dark:bg-dark-900"
}, Yi = { class: "flex flex-wrap items-center justify-between gap-2" }, Xi = { class: "text-sm font-black uppercase tracking-wider text-gray-900 dark:text-white" }, ed = {
  key: 0,
  class: "text-xs text-gray-500 dark:text-gray-400"
}, td = {
  key: 0,
  class: "mt-3 text-sm text-gray-500 dark:text-gray-400"
}, sd = {
  key: 1,
  class: "mt-4 space-y-3"
}, ad = { class: "flex flex-wrap items-center justify-between gap-2" }, rd = { class: "text-xs font-black text-gray-900 dark:text-white" }, od = {
  key: 0,
  class: "ml-2 rounded-md bg-gray-100 px-2 py-0.5 font-mono text-[10px] font-bold text-gray-700 dark:bg-dark-700 dark:text-gray-200"
}, nd = { class: "flex items-center gap-2" }, ld = { class: "font-mono text-xs text-gray-500 dark:text-gray-400" }, id = ["disabled", "title", "onClick"], dd = { class: "mt-3 grid grid-cols-1 gap-2 text-xs text-gray-600 dark:text-gray-300 sm:grid-cols-2" }, ud = { class: "text-gray-400" }, cd = { class: "ml-1 font-mono" }, pd = { class: "text-gray-400" }, md = { class: "ml-1 font-mono" }, gd = {
  key: 0,
  class: "mt-3 break-words text-sm font-medium text-gray-900 dark:text-white"
}, xd = {
  key: 1,
  class: "mt-3 max-h-[240px] overflow-auto rounded-xl border border-gray-200 bg-gray-50 p-3 text-xs text-gray-800 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-100"
}, vd = /* @__PURE__ */ ye({
  __name: "OpsErrorDetailModal",
  props: {
    show: { type: Boolean },
    errorId: {},
    errorType: {}
  },
  emits: ["update:show"],
  setup(h, { emit: o }) {
    const s = h, b = o, { t: r } = he(), M = nt(), S = C(!1), f = C(null), $ = x(() => s.errorType === "request"), D = x(() => {
      var A, G;
      return ((A = f.value) == null ? void 0 : A.request_id) || ((G = f.value) == null ? void 0 : G.client_request_id) || "";
    }), c = x(() => Pl(f.value, s.errorType)), { copyToClipboard: v } = ms(), P = x(() => {
      var A;
      return Ul((A = f.value) == null ? void 0 : A.upstream_errors);
    });
    function O(A, G) {
      v(`${A}: ${G}`, r("admin.ops.errorDetail.reportedHeaders.copied"));
    }
    const p = x(() => s.errorId ? r("admin.ops.errorDetail.titleWithId", { id: String(s.errorId) }) : r("admin.ops.errorDetail.title")), k = x(() => r("admin.ops.errorDetail.noErrorSelected"));
    function L(A) {
      if (!A) return !1;
      const G = String(A.phase || "").toLowerCase(), X = String(A.error_owner || "").toLowerCase();
      return G === "upstream" && X === "provider";
    }
    function y(A) {
      switch (A) {
        case 1:
          return r("admin.ops.errorDetail.requestTypeSync");
        case 2:
          return r("admin.ops.errorDetail.requestTypeStream");
        case 3:
          return r("admin.ops.errorDetail.requestTypeWs");
        default:
          return r("admin.ops.errorDetail.requestTypeUnknown");
      }
    }
    function ee(A) {
      if (!A) return !1;
      const G = String(A.requested_model || "").trim(), X = String(A.upstream_model || "").trim();
      return !!G && !!X && G !== X;
    }
    function ne(A) {
      if (!A) return "";
      const G = String(A.upstream_model || "").trim();
      if (G) return G;
      const X = String(A.requested_model || "").trim();
      return X || String(A.model || "").trim();
    }
    const te = C([]), Z = C(!1), me = x(() => te.value), H = C(/* @__PURE__ */ new Set());
    function q(A) {
      const G = gs(A);
      return G || String(A.error_body || "").trim();
    }
    function d(A) {
      const G = new Set(H.value);
      G.has(A) ? G.delete(A) : G.add(A), H.value = G;
    }
    async function _(A) {
      Z.value = !0;
      try {
        const G = await re.listRequestErrorUpstreamErrors(
          A,
          { page: 1, page_size: 100, view: "all" },
          { include_detail: !0 }
        );
        te.value = G.items || [];
      } catch (G) {
        console.error("[OpsErrorDetailModal] Failed to load correlated upstream errors", G), te.value = [];
      } finally {
        Z.value = !1;
      }
    }
    function F() {
      b("update:show", !1);
    }
    function R(A) {
      if (!A) return "N/A";
      try {
        return JSON.stringify(JSON.parse(A), null, 2);
      } catch {
        return A;
      }
    }
    async function T(A) {
      var G;
      S.value = !0;
      try {
        const pe = (s.errorType || (((G = f.value) == null ? void 0 : G.phase) === "upstream" ? "upstream" : "request")) === "upstream" ? await re.getUpstreamErrorDetail(A) : await re.getRequestErrorDetail(A);
        f.value = pe;
      } catch (X) {
        f.value = null, M.showError((X == null ? void 0 : X.message) || r("admin.ops.failedToLoadErrorDetail"));
      } finally {
        S.value = !1;
      }
    }
    _e(
      () => [s.show, s.errorId],
      ([A, G]) => {
        if (!A) {
          f.value = null;
          return;
        }
        typeof G == "number" && G > 0 && (H.value = /* @__PURE__ */ new Set(), T(G), s.errorType === "request" ? _(G) : te.value = []);
      },
      { immediate: !0 }
    );
    const j = x(() => {
      var G;
      const A = ((G = f.value) == null ? void 0 : G.status_code) ?? 0;
      return A >= 500 ? "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-900/30 dark:text-red-400 dark:ring-red-500/30" : A === 429 ? "bg-purple-50 text-purple-700 ring-purple-600/20 dark:bg-purple-900/30 dark:text-purple-400 dark:ring-purple-500/30" : A >= 400 ? "bg-zo-alert-50 text-zo-alert-700 ring-zo-alert-600/20 dark:bg-zo-alert-900/30 dark:text-zo-alert-400 dark:ring-zo-alert-500/30" : "bg-gray-50 text-gray-700 ring-gray-600/20 dark:bg-gray-900/30 dark:text-gray-400 dark:ring-gray-500/30";
    });
    return (A, G) => (n(), ie(et, {
      show: h.show,
      title: p.value,
      width: "full",
      "close-on-click-outside": !0,
      onClose: F
    }, {
      default: ve(() => [
        S.value ? (n(), i("div", Nl, [
          e("div", Hl, [
            G[0] || (G[0] = e("div", { class: "h-8 w-8 animate-spin rounded-full border-b-2 border-primary-600" }, null, -1)),
            e("div", Bl, t(a(r)("admin.ops.errorDetail.loading")), 1)
          ])
        ])) : f.value ? (n(), i("div", Ql, [
          e("div", Wl, [
            e("div", Kl, [
              e("div", Jl, t(a(r)("admin.ops.errorDetail.requestId")), 1),
              e("div", Zl, t(D.value || "—"), 1)
            ]),
            e("div", Yl, [
              e("div", Xl, t(a(r)("admin.ops.errorDetail.time")), 1),
              e("div", ei, t(a(As)(f.value.created_at)), 1)
            ]),
            !L(f.value) || h.errorType !== "upstream" && (f.value.user_email || f.value.user_id != null) ? (n(), i("div", ti, [
              e("div", si, t(a(r)("admin.ops.errorDetail.user")), 1),
              e("div", ai, t(f.value.user_email || (f.value.user_id != null ? String(f.value.user_id) : "—")), 1)
            ])) : E("", !0),
            L(f.value) ? (n(), i("div", ri, [
              e("div", oi, t(a(r)("admin.ops.errorDetail.account")), 1),
              e("div", ni, t(f.value.account_name || (f.value.account_id != null ? String(f.value.account_id) : "—")), 1)
            ])) : E("", !0),
            e("div", li, [
              e("div", ii, t(a(r)("admin.ops.errorDetail.platform")), 1),
              e("div", di, t(f.value.platform || "—"), 1)
            ]),
            e("div", ui, [
              e("div", ci, t(a(r)("admin.ops.errorDetail.group")), 1),
              e("div", pi, t(f.value.group_name || (f.value.group_id != null ? String(f.value.group_id) : "—")), 1)
            ]),
            e("div", mi, [
              e("div", gi, t(a(r)("admin.ops.errorDetail.model")), 1),
              e("div", xi, [
                ee(f.value) ? (n(), i(de, { key: 0 }, [
                  e("span", vi, t(f.value.requested_model), 1),
                  G[1] || (G[1] = e("span", { class: "mx-1 text-gray-400" }, "→", -1)),
                  e("span", _i, t(f.value.upstream_model), 1)
                ], 64)) : (n(), i(de, { key: 1 }, [
                  Q(t(ne(f.value) || "—"), 1)
                ], 64))
              ])
            ]),
            e("div", fi, [
              e("div", yi, t(a(r)("admin.ops.errorDetail.inboundEndpoint")), 1),
              e("div", hi, t(f.value.inbound_endpoint || "—"), 1)
            ]),
            e("div", bi, [
              e("div", ki, t(a(r)("admin.ops.errorDetail.upstreamEndpoint")), 1),
              e("div", wi, t(f.value.upstream_endpoint || "—"), 1)
            ]),
            e("div", $i, [
              e("div", Ci, t(a(r)("admin.ops.errorDetail.status")), 1),
              e("div", Si, [
                e("span", {
                  class: J(["inline-flex items-center rounded-lg px-2 py-1 text-xs font-black ring-1 ring-inset shadow-sm", j.value])
                }, t(f.value.status_code), 3)
              ])
            ]),
            e("div", Ri, [
              e("div", Ti, t(a(r)("admin.ops.errorDetail.requestType")), 1),
              e("div", Di, t(y(f.value.request_type)), 1)
            ]),
            e("div", Ei, [
              e("div", qi, t(a(r)("admin.ops.errorDetail.message")), 1),
              e("div", {
                class: "mt-1 truncate text-sm font-medium text-gray-900 dark:text-white",
                title: f.value.message
              }, t(f.value.message || "—"), 9, Li)
            ]),
            f.value.api_key_prefix ? (n(), i("div", zi, [
              e("div", Mi, t(a(r)("admin.ops.errorDetail.apiKeyPrefix")), 1),
              e("div", Ai, t(f.value.api_key_prefix), 1)
            ])) : E("", !0)
          ]),
          P.value.length ? (n(), i("div", Ii, [
            e("h3", Vi, t(a(r)("admin.ops.errorDetail.reportedHeaders.title")), 1),
            e("p", Fi, t(a(r)("admin.ops.errorDetail.reportedHeaders.hint")), 1),
            e("div", Oi, [
              (n(!0), i(de, null, ge(P.value, (X) => (n(), i("div", {
                key: X.key,
                class: "overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-dark-700 dark:bg-dark-800"
              }, [
                X.accountName || X.accountId != null ? (n(), i("div", ji, [
                  e("span", Pi, t(a(r)("admin.ops.errorDetail.account")), 1),
                  e("span", Ui, t(X.accountName || "—"), 1),
                  X.accountId != null ? (n(), i("span", Ni, "#" + t(X.accountId), 1)) : E("", !0)
                ])) : E("", !0),
                e("div", Hi, [
                  (n(!0), i(de, null, ge(X.headers, (pe) => (n(), i("div", {
                    key: pe.name,
                    class: "flex items-center gap-3 px-4 py-2"
                  }, [
                    e("span", Bi, t(pe.name), 1),
                    e("span", Gi, t(pe.value), 1),
                    e("button", {
                      type: "button",
                      class: "flex-shrink-0 rounded-md px-2 py-1 text-[10px] font-bold text-primary-700 transition-colors hover:bg-primary-50 dark:text-primary-200 dark:hover:bg-dark-700",
                      onClick: (B) => O(pe.name, pe.value)
                    }, t(a(r)("admin.ops.errorDetail.reportedHeaders.copy")), 9, Qi)
                  ]))), 128))
                ])
              ]))), 128))
            ])
          ])) : E("", !0),
          e("div", Wi, [
            e("h3", Ki, t(a(r)("admin.ops.errorDetail.responseBody")), 1),
            e("pre", Ji, [
              e("code", null, t(R(c.value || "")), 1)
            ])
          ]),
          $.value ? (n(), i("div", Zi, [
            e("div", Yi, [
              e("h3", Xi, t(a(r)("admin.ops.errorDetails.upstreamErrors")), 1),
              Z.value ? (n(), i("div", ed, t(a(r)("common.loading")), 1)) : E("", !0)
            ]),
            !Z.value && !me.value.length ? (n(), i("div", td, t(a(r)("common.noData")), 1)) : (n(), i("div", sd, [
              (n(!0), i(de, null, ge(me.value, (X, pe) => (n(), i("div", {
                key: X.id,
                class: "rounded-xl border border-gray-200 bg-white p-4 dark:border-dark-700 dark:bg-dark-800"
              }, [
                e("div", ad, [
                  e("div", rd, [
                    Q(" #" + t(pe + 1) + " ", 1),
                    X.type ? (n(), i("span", od, t(X.type), 1)) : E("", !0)
                  ]),
                  e("div", nd, [
                    e("div", ld, t(X.status_code ?? "—"), 1),
                    e("button", {
                      type: "button",
                      class: "inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[10px] font-bold text-primary-700 hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-60 dark:text-primary-200 dark:hover:bg-dark-700",
                      disabled: !q(X),
                      title: q(X) ? "" : a(r)("common.noData"),
                      onClick: (B) => d(X.id)
                    }, [
                      N(Oe, {
                        name: H.value.has(X.id) ? "chevronDown" : "chevronRight",
                        size: "xs",
                        "stroke-width": 2
                      }, null, 8, ["name"]),
                      e("span", null, t(H.value.has(X.id) ? a(r)("admin.ops.errorDetail.responsePreview.collapse") : a(r)("admin.ops.errorDetail.responsePreview.expand")), 1)
                    ], 8, id)
                  ])
                ]),
                e("div", dd, [
                  e("div", null, [
                    e("span", ud, t(a(r)("admin.ops.errorDetail.upstreamEvent.status")) + ":", 1),
                    e("span", cd, t(X.status_code ?? "—"), 1)
                  ]),
                  e("div", null, [
                    e("span", pd, t(a(r)("admin.ops.errorDetail.upstreamEvent.requestId")) + ":", 1),
                    e("span", md, t(X.request_id || X.client_request_id || "—"), 1)
                  ])
                ]),
                X.message ? (n(), i("div", gd, t(X.message), 1)) : E("", !0),
                H.value.has(X.id) ? (n(), i("pre", xd, [
                  e("code", null, t(R(q(X))), 1)
                ])) : E("", !0)
              ]))), 128))
            ]))
          ])) : E("", !0)
        ])) : (n(), i("div", Gl, t(k.value), 1))
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), _d = { class: "flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, fd = { class: "mb-4 flex items-center justify-between" }, yd = { class: "flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white" }, hd = ["disabled", "title"], bd = { class: "relative min-h-0 flex-1" }, kd = {
  key: 0,
  class: "flex h-full flex-col"
}, wd = { class: "flex-1" }, $d = { class: "mt-4 flex flex-col items-center gap-2" }, Cd = {
  key: 0,
  class: "text-xs font-bold text-gray-900 dark:text-white"
}, Sd = { class: "flex flex-wrap justify-center gap-3" }, Rd = { class: "text-gray-500 dark:text-gray-400" }, Td = {
  key: 1,
  class: "flex h-full items-center justify-center"
}, Dd = {
  key: 0,
  class: "animate-pulse text-sm text-gray-400"
}, Ed = /* @__PURE__ */ ye({
  __name: "OpsErrorDistributionChart",
  props: {
    data: {},
    loading: { type: Boolean }
  },
  emits: ["openDetails"],
  setup(h, { emit: o }) {
    Rt.register(Is, Tt, Dt);
    const s = h, b = o, { t: r } = he(), M = x(() => document.documentElement.classList.contains("dark")), S = x(() => ({
      blue: "#3b82f6",
      red: "#ef4444",
      orange: "#fb7185",
      gray: "#9ca3af",
      text: M.value ? "#9ca3af" : "#6b7280"
    })), f = x(
      () => {
        var p;
        return (((p = s.data) == null ? void 0 : p.items) ?? []).reduce((k, L) => k + Number(L.sla || 0), 0);
      }
    ), $ = x(() => f.value > 0), D = x(() => $.value ? "ready" : s.loading ? "loading" : "empty"), c = x(() => {
      if (!s.data) return [];
      let p = 0, k = 0, L = 0, y = 0;
      for (const ne of s.data.items || []) {
        const te = Number(ne.status_code || 0), Z = Number(ne.sla || 0);
        !Number.isFinite(te) || !Number.isFinite(Z) || ([502, 503, 504].includes(te) ? p += Z : te >= 400 && te < 500 ? k += Z : te === 500 ? L += Z : y += Z);
      }
      const ee = [];
      return p > 0 && ee.push({ label: r("admin.ops.upstream"), count: p, color: S.value.orange }), k > 0 && ee.push({ label: r("admin.ops.client"), count: k, color: S.value.blue }), L > 0 && ee.push({ label: r("admin.ops.system"), count: L, color: S.value.red }), y > 0 && ee.push({ label: r("admin.ops.other"), count: y, color: S.value.gray }), ee;
    }), v = x(() => c.value.length === 0 ? null : c.value.reduce((p, k) => k.count > p.count ? k : p)), P = x(() => !$.value || c.value.length === 0 ? null : {
      labels: c.value.map((p) => p.label),
      datasets: [
        {
          data: c.value.map((p) => p.count),
          backgroundColor: c.value.map((p) => p.color),
          borderWidth: 0
        }
      ]
    }), O = x(() => ({
      responsive: !0,
      maintainAspectRatio: !1,
      plugins: {
        legend: { display: !1 },
        tooltip: {
          backgroundColor: M.value ? "#1f2937" : "#ffffff",
          titleColor: M.value ? "#f3f4f6" : "#111827",
          bodyColor: M.value ? "#d1d5db" : "#4b5563"
        }
      }
    }));
    return (p, k) => (n(), i("div", _d, [
      e("div", fd, [
        e("h3", yd, [
          k[1] || (k[1] = e("svg", {
            class: "h-4 w-4 text-red-500",
            fill: "none",
            viewBox: "0 0 24 24",
            stroke: "currentColor"
          }, [
            e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "stroke-width": "2",
              d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            })
          ], -1)),
          Q(" " + t(a(r)("admin.ops.errorDistribution")) + " ", 1),
          N(fe, {
            content: a(r)("admin.ops.tooltips.errorDistribution")
          }, null, 8, ["content"])
        ]),
        e("button", {
          type: "button",
          class: "inline-flex items-center rounded-lg border border-gray-200 bg-white px-2 py-1 text-[11px] font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-300 dark:hover:bg-dark-800",
          disabled: D.value !== "ready",
          title: a(r)("admin.ops.errorTrend"),
          onClick: k[0] || (k[0] = (L) => b("openDetails"))
        }, t(a(r)("admin.ops.requestDetails.details")), 9, hd)
      ]),
      e("div", bd, [
        D.value === "ready" && P.value ? (n(), i("div", kd, [
          e("div", wd, [
            N(a(Vs), {
              data: P.value,
              options: { ...O.value, cutout: "65%" }
            }, null, 8, ["data", "options"])
          ]),
          e("div", $d, [
            v.value ? (n(), i("div", Cd, [
              Q(t(a(r)("admin.ops.top")) + ": ", 1),
              e("span", {
                style: xt({ color: v.value.color })
              }, t(v.value.label), 5)
            ])) : E("", !0),
            e("div", Sd, [
              (n(!0), i(de, null, ge(c.value, (L) => (n(), i("div", {
                key: L.label,
                class: "flex items-center gap-1.5 text-xs"
              }, [
                e("span", {
                  class: "h-2 w-2 rounded-full",
                  style: xt({ backgroundColor: L.color })
                }, null, 4),
                e("span", Rd, t(L.label) + " " + t(L.count), 1)
              ]))), 128))
            ])
          ])
        ])) : (n(), i("div", Td, [
          D.value === "loading" ? (n(), i("div", Dd, t(a(r)("common.loading")), 1)) : (n(), ie(lt, {
            key: 1,
            title: a(r)("common.noData"),
            description: a(r)("admin.ops.charts.emptyError")
          }, null, 8, ["title", "description"]))
        ]))
      ])
    ]));
  }
}), qd = { status: "idle" }, xs = "sub2api:ip-geo-cache:v1", vs = 1440 * 60 * 1e3, ls = 50, Ld = "https://get.geojs.io/v1/ip/geo", zd = "https://get.geojs.io/v1/ip/geo.json", Ce = Bt(/* @__PURE__ */ new Map());
function es(h) {
  return (h == null ? void 0 : h.status) === "success" && typeof h.fetchedAt == "number" && Date.now() - h.fetchedAt <= vs;
}
function _s(h) {
  const o = Ce.get(h);
  if ((o == null ? void 0 : o.status) === "success" && !es(o)) {
    Ce.delete(h), ts();
    return;
  }
  return o;
}
function fs(h) {
  const o = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (o) {
    const r = Number(o[1]), M = Number(o[2]);
    return r === 10 || r === 127 || r === 169 && M === 254 || r === 172 && M >= 16 && M <= 31 || r === 192 && M === 168;
  }
  const s = h.toLowerCase();
  if (s === "::1") return !0;
  const b = s.split(":", 1)[0];
  return !!(/^fe[89ab][0-9a-f]$/.test(b) || /^f[cd][0-9a-f]{2}$/.test(b));
}
function Md() {
  try {
    const h = localStorage.getItem(xs);
    if (!h) return;
    const o = JSON.parse(h), s = Date.now();
    for (const [b, r] of Object.entries(o))
      !r || typeof r.fetchedAt != "number" || s - r.fetchedAt > vs || Ce.set(b, { status: "success", label: r.label, detail: r.detail, fetchedAt: r.fetchedAt });
  } catch {
  }
}
function ts() {
  try {
    const h = {};
    for (const [o, s] of Ce.entries())
      s.status === "success" && s.label && s.fetchedAt && (h[o] = { label: s.label, detail: s.detail, fetchedAt: s.fetchedAt });
    localStorage.setItem(xs, JSON.stringify(h));
  } catch {
  }
}
Md();
function ys(h) {
  return _s(h) ?? qd;
}
function Ad(h) {
  return [h.countryCode, h.region, h.city].filter(
    (s) => !!(s && s.trim())
  ).join(" · ");
}
function Id(h) {
  return {
    countryCode: h.country_code,
    region: h.region,
    city: h.city,
    organization: h.organization,
    timezone: h.timezone,
    accuracy: h.accuracy,
    latitude: h.latitude,
    longitude: h.longitude
  };
}
function hs(h, o) {
  if (!o || !o.country_code) {
    Ce.set(h, { status: "error" });
    return;
  }
  const s = Id(o);
  Ce.set(h, {
    status: "success",
    label: Ad(s),
    detail: s,
    fetchedAt: Date.now()
  });
}
async function is(h, o = !1) {
  if (fs(h)) {
    Ce.set(h, { status: "private" });
    return;
  }
  const s = _s(h);
  if (!(!o && (es(s) || (s == null ? void 0 : s.status) === "loading"))) {
    Ce.set(h, { status: "loading" });
    try {
      const b = await fetch(`${Ld}/${encodeURIComponent(h)}.json`);
      if (!b.ok) {
        Ce.set(h, { status: "error" });
        return;
      }
      const r = await b.json();
      hs(h, r), ts();
    } catch {
      Ce.set(h, { status: "error" });
    }
  }
}
async function Vd(h) {
  const o = Array.from(new Set(h)), s = [];
  for (const r of o) {
    if (fs(r)) {
      Ce.set(r, { status: "private" });
      continue;
    }
    const M = Ce.get(r);
    es(M) || (M == null ? void 0 : M.status) === "loading" || s.push(r);
  }
  if (s.length === 0) return !0;
  s.forEach((r) => Ce.set(r, { status: "loading" }));
  let b = !0;
  for (let r = 0; r < s.length; r += ls) {
    const M = s.slice(r, r + ls);
    try {
      const S = await fetch(`${zd}?ip=${M.map(encodeURIComponent).join(",")}`);
      if (!S.ok) {
        M.forEach((D) => Ce.set(D, { status: "error" })), b = !1;
        continue;
      }
      const f = await S.json(), $ = new Map(f.map((D) => [D.ip, D]));
      M.forEach((D) => hs(D, $.get(D))), ts();
    } catch {
      M.forEach((S) => Ce.set(S, { status: "error" })), b = !1;
    }
  }
  return b;
}
const Fd = {
  key: 0,
  class: "mt-0.5 text-xs"
}, Od = {
  key: 1,
  class: "mt-0.5 flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500"
}, jd = {
  key: 2,
  class: "mt-0.5 flex items-center gap-1 text-xs"
}, Pd = ["title"], Ud = ["title"], Nd = {
  key: 3,
  class: "mt-0.5 text-xs"
}, Hd = {
  key: 4,
  class: "mt-0.5 text-xs text-gray-400 dark:text-gray-500"
}, Bd = /* @__PURE__ */ ye({
  __name: "IpGeoCell",
  props: {
    ip: {}
  },
  setup(h) {
    const o = h, { t: s } = he(), b = x(() => ys(o.ip)), r = x(() => {
      const $ = b.value.detail;
      return $ ? [
        $.organization ? `${s("usage.ipGeo.detailOrg")}: ${$.organization}` : "",
        $.timezone ? `${s("usage.ipGeo.detailTimezone")}: ${$.timezone}` : "",
        $.accuracy != null ? `${s("usage.ipGeo.detailAccuracy")}: ${$.accuracy}km` : "",
        $.latitude && $.longitude ? `${s("usage.ipGeo.detailCoordinates")}: ${$.latitude}, ${$.longitude}` : ""
      ].filter(Boolean).join(`
`) : "";
    }), M = () => {
      is(o.ip);
    }, S = () => {
      is(o.ip, !0);
    }, f = () => {
      window.open(
        `https://www.iplocation.net/ip-lookup?query=${encodeURIComponent(o.ip)}`,
        "_blank",
        "noopener,noreferrer"
      );
    };
    return ($, D) => b.value.status === "idle" ? (n(), i("div", Fd, [
      e("button", {
        type: "button",
        class: "text-primary-600 underline decoration-dashed underline-offset-2 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
        onClick: M
      }, t(a(s)("usage.ipGeo.fetch")), 1)
    ])) : b.value.status === "loading" ? (n(), i("div", Od, [
      D[0] || (D[0] = e("svg", {
        class: "h-3 w-3 animate-spin",
        fill: "none",
        stroke: "currentColor",
        viewBox: "0 0 24 24"
      }, [
        e("path", {
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "stroke-width": "2",
          d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
        })
      ], -1)),
      Q(" " + t(a(s)("usage.ipGeo.fetching")), 1)
    ])) : b.value.status === "success" ? (n(), i("div", jd, [
      e("button", {
        type: "button",
        class: "truncate text-gray-500 underline decoration-dotted underline-offset-2 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400",
        title: r.value,
        onClick: f
      }, t(b.value.label), 9, Pd),
      e("button", {
        type: "button",
        class: "text-gray-400 hover:text-primary-600 dark:hover:text-primary-400",
        title: a(s)("usage.ipGeo.refreshTitle"),
        onClick: S
      }, [
        N(Oe, {
          name: "refresh",
          size: "xs"
        })
      ], 8, Ud)
    ])) : b.value.status === "error" ? (n(), i("div", Nd, [
      e("button", {
        type: "button",
        class: "text-red-600 underline decoration-dashed underline-offset-2 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300",
        onClick: M
      }, t(a(s)("usage.ipGeo.failed")), 1)
    ])) : (n(), i("div", Hd, t(a(s)("usage.ipGeo.private")), 1));
  }
}), Gd = {
  key: 0,
  class: "flex flex-shrink-0 items-center justify-end gap-2 border-b border-gray-200 px-4 py-2 dark:border-dark-700"
}, Qd = {
  key: 0,
  class: "text-xs text-gray-500 dark:text-gray-400"
}, Wd = ["disabled"], Kd = /* @__PURE__ */ ye({
  __name: "IpGeoBatchToolbar",
  props: {
    ips: {}
  },
  emits: ["failed"],
  setup(h, { emit: o }) {
    const s = h, b = o, { t: r } = he(), M = x(
      () => Array.from(new Set(s.ips.filter((D) => !!D)))
    ), S = x(
      () => M.value.filter((D) => {
        const c = ys(D).status;
        return c === "idle" || c === "error";
      }).length
    ), f = C(!1), $ = async () => {
      f.value = !0;
      try {
        await Vd(M.value) || b("failed");
      } finally {
        f.value = !1;
      }
    };
    return (D, c) => M.value.length > 0 ? (n(), i("div", Gd, [
      S.value > 0 ? (n(), i("span", Qd, t(a(r)("usage.ipGeo.pending", { count: S.value })), 1)) : E("", !0),
      e("button", {
        type: "button",
        class: "inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-50 dark:text-primary-400 dark:hover:bg-primary-900/30",
        disabled: f.value || S.value === 0,
        onClick: $
      }, t(f.value ? a(r)("usage.ipGeo.batchFetching") : a(r)("usage.ipGeo.batchFetch")), 9, Wd)
    ])) : E("", !0);
  }
});
function Jd(h, o) {
  switch ((h || "").toLowerCase()) {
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
      switch ((o || "").toLowerCase()) {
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
function Zd(h) {
  return h >= 500 ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" : h === 429 ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200" : h >= 400 ? "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900 dark:text-zo-alert-200" : "bg-gray-100 text-gray-800 dark:bg-dark-700 dark:text-gray-200";
}
function Yd(h) {
  return h === "status" ? "status_code" : h;
}
const Xd = { class: "flex h-full min-h-0 flex-col" }, eu = ["title"], tu = { class: "max-w-[320px] space-y-1 text-xs" }, su = { class: "break-all text-gray-700 dark:text-gray-300" }, au = { class: "font-medium text-gray-500 dark:text-gray-400" }, ru = { class: "ml-1" }, ou = {
  key: 0,
  class: "break-all text-gray-700 dark:text-gray-300"
}, nu = { class: "font-medium text-gray-500 dark:text-gray-400" }, lu = { class: "ml-1" }, iu = { class: "text-sm text-gray-900 dark:text-white" }, du = {
  key: 0,
  class: "space-y-0.5 text-xs"
}, uu = { class: "break-all font-medium text-gray-900 dark:text-white" }, cu = { class: "break-all text-gray-500 dark:text-gray-400" }, pu = {
  key: 1,
  class: "text-sm font-medium text-gray-900 dark:text-white"
}, mu = {
  key: 2,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, gu = ["title"], xu = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, vu = {
  key: 0,
  class: "text-sm"
}, _u = ["title", "onClick"], fu = {
  key: 1,
  class: "font-medium text-gray-900 dark:text-white"
}, yu = { class: "ml-1 text-gray-500 dark:text-gray-400" }, hu = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, bu = {
  key: 0,
  class: "text-sm"
}, ku = { class: "text-gray-900 dark:text-white" }, wu = {
  key: 0,
  class: "ml-1 inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-rose-100 text-rose-600 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/20 dark:text-rose-400 dark:ring-rose-500/30"
}, $u = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Cu = ["title"], Su = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Ru = { class: "text-sm text-gray-900 dark:text-white" }, Tu = { class: "flex items-center gap-1.5" }, Du = {
  key: 1,
  class: "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-800 dark:bg-dark-700 dark:text-gray-200"
}, Eu = ["title"], qu = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Lu = ["title"], zu = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Mu = { key: 0 }, Au = { class: "text-sm font-mono text-gray-600 dark:text-gray-400" }, Iu = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Vu = ["title", "onClick"], Fu = { class: "flex-shrink-0" }, Ou = /* @__PURE__ */ ye({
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
  setup(h, { emit: o }) {
    const { t: s } = he(), b = x(() => [
      { key: "user", label: s("admin.ops.errorLog.user") },
      { key: "api_key", label: s("admin.ops.errorLog.apiKey") },
      { key: "account", label: s("admin.ops.errorLog.account") },
      { key: "platform", label: s("admin.ops.errorLog.platform") },
      { key: "model", label: s("admin.ops.errorLog.model"), sortable: !0 },
      { key: "endpoint", label: s("admin.ops.errorLog.endpoint") },
      { key: "group", label: s("admin.ops.errorLog.group") },
      { key: "type", label: s("admin.ops.errorLog.type") },
      { key: "category", label: s("usage.errors.category") },
      { key: "status", label: s("admin.ops.errorLog.status"), sortable: !0 },
      { key: "message", label: s("admin.ops.errorLog.message") },
      { key: "created_at", label: s("admin.ops.errorLog.time"), sortable: !0 },
      { key: "user_agent", label: s("usage.userAgent") },
      { key: "client_ip", label: s("admin.ops.errorLog.ip") },
      { key: "actions", label: s("admin.ops.errorLog.action") }
    ]), r = x(() => {
      const k = c.visibleColumnKeys ? b.value.filter((L) => c.visibleColumnKeys.includes(L.key)) : b.value;
      return c.summaryFirst ? [
        ...k.filter((L) => L.key === "created_at"),
        ...k.filter((L) => L.key === "message"),
        ...k.filter((L) => L.key !== "created_at" && L.key !== "message")
      ] : k;
    });
    function M(k) {
      const L = String(k.phase || "").toLowerCase(), y = String(k.error_owner || "").toLowerCase();
      return L === "upstream" && y === "provider";
    }
    function S(k) {
      const L = String(k.requested_model || "").trim(), y = String(k.upstream_model || "").trim();
      return !!L && !!y && L !== y;
    }
    function f(k) {
      const L = String(k.upstream_model || "").trim();
      if (L) return L;
      const y = String(k.requested_model || "").trim();
      return y || String(k.model || "").trim();
    }
    function $(k) {
      switch (k) {
        case 1:
          return s("admin.ops.errorLog.requestTypeSync");
        case 2:
          return s("admin.ops.errorLog.requestTypeStream");
        case 3:
          return s("admin.ops.errorLog.requestTypeWs");
        default:
          return "";
      }
    }
    function D(k) {
      const L = String(k.phase || "").toLowerCase(), y = String(k.error_owner || "").toLowerCase();
      return M(k) ? { label: s("admin.ops.errorLog.typeUpstream"), className: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" } : L === "request" && y === "client" ? { label: s("admin.ops.errorLog.typeRequest"), className: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900 dark:text-zo-alert-200" } : L === "auth" && y === "client" ? { label: s("admin.ops.errorLog.typeAuth"), className: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" } : L === "account_auth" ? { label: s("admin.ops.errorLog.typeAccountAuth"), className: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900 dark:text-zo-alert-200" } : L === "routing" && y === "platform" ? { label: s("admin.ops.errorLog.typeRouting"), className: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200" } : L === "internal" && y === "platform" ? { label: s("admin.ops.errorLog.typeInternal"), className: "bg-gray-100 text-gray-800 dark:bg-dark-700 dark:text-gray-200" } : { label: L || y || s("common.unknown"), className: "bg-gray-100 text-gray-800 dark:bg-dark-700 dark:text-gray-200" };
    }
    const c = h, v = o;
    function P(k, L) {
      v("sort", Yd(k), L);
    }
    const O = Zd;
    function p(k) {
      var L;
      if (!k) return "";
      if (k.startsWith("{") || k.startsWith("["))
        try {
          const y = JSON.parse(k);
          if ((L = y == null ? void 0 : y.error) != null && L.message) return String(y.error.message);
          if (y != null && y.message) return String(y.message);
          if (y != null && y.detail) return String(y.detail);
          if (typeof y == "object") return JSON.stringify(y).substring(0, 150);
        } catch {
        }
      return k.includes("context deadline exceeded") ? s("admin.ops.errorLog.commonErrors.contextDeadlineExceeded") : k.includes("connection refused") ? s("admin.ops.errorLog.commonErrors.connectionRefused") : k.toLowerCase().includes("rate limit") ? s("admin.ops.errorLog.commonErrors.rateLimit") : k.length > 200 ? k.substring(0, 200) + "..." : k;
    }
    return (k, L) => (n(), i("div", Xd, [
      e("div", {
        class: J(["flex min-h-0 flex-1 flex-col overflow-hidden", h.flat ? "" : "card"])
      }, [
        N(Kd, {
          ips: h.rows.map((y) => y.client_ip),
          onFailed: L[0] || (L[0] = (y) => v("ipGeoBatchFailed"))
        }, null, 8, ["ips"]),
        N(Us, {
          columns: r.value,
          data: h.rows,
          loading: h.loading,
          "clickable-rows": "",
          "server-side-sort": "",
          "default-sort-key": "created_at",
          "default-sort-order": "desc",
          onSort: P,
          onRowClick: L[2] || (L[2] = (y) => v("openErrorDetail", y.id))
        }, {
          "cell-created_at": ve(({ row: y }) => [
            e("span", {
              class: "text-sm text-gray-600 dark:text-gray-400",
              title: y.request_id || y.client_request_id
            }, t(a(Ke)(y.created_at)), 9, eu)
          ]),
          "cell-type": ve(({ row: y }) => [
            e("span", {
              class: J(["inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", D(y).className])
            }, t(D(y).label), 3)
          ]),
          "cell-endpoint": ve(({ row: y }) => {
            var ee, ne;
            return [
              e("div", tu, [
                e("div", su, [
                  e("span", au, t(a(s)("usage.inbound")) + ":", 1),
                  e("span", ru, t(((ee = y.inbound_endpoint) == null ? void 0 : ee.trim()) || "-"), 1)
                ]),
                y.upstream_endpoint ? (n(), i("div", ou, [
                  e("span", nu, t(a(s)("usage.upstream")) + ":", 1),
                  e("span", lu, t(((ne = y.upstream_endpoint) == null ? void 0 : ne.trim()) || "-"), 1)
                ])) : E("", !0)
              ])
            ];
          }),
          "cell-platform": ve(({ row: y }) => [
            e("span", iu, t(y.platform || "-"), 1)
          ]),
          "cell-model": ve(({ row: y }) => [
            S(y) ? (n(), i("div", du, [
              e("div", uu, t(y.requested_model), 1),
              e("div", cu, [
                L[5] || (L[5] = e("span", { class: "mr-0.5" }, "↳", -1)),
                Q(t(y.upstream_model), 1)
              ])
            ])) : f(y) ? (n(), i("span", pu, t(f(y)), 1)) : (n(), i("span", mu, "-"))
          ]),
          "cell-group": ve(({ row: y }) => [
            y.group_id ? (n(), i("span", {
              key: 0,
              class: "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
              title: a(s)("admin.ops.errorLog.id") + " " + y.group_id
            }, t(y.group_name || "#" + y.group_id), 9, gu)) : (n(), i("span", xu, "-"))
          ]),
          "cell-user": ve(({ row: y }) => [
            y.user_id ? (n(), i("div", vu, [
              h.userClickable && y.user_email ? (n(), i("button", {
                key: 0,
                class: "font-medium text-primary-600 underline decoration-dashed underline-offset-2 transition-colors hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
                title: a(s)("admin.usage.clickToViewBalance"),
                onClick: wt((ee) => v("userClick", y.user_id, y.user_email), ["stop"])
              }, t(y.user_email), 9, _u)) : (n(), i("span", fu, t(y.user_email || "-"), 1)),
              e("span", yu, "#" + t(y.user_id), 1)
            ])) : (n(), i("span", hu, "-"))
          ]),
          "cell-api_key": ve(({ row: y }) => [
            y.api_key_id || y.api_key_name ? (n(), i("div", bu, [
              e("span", ku, t(y.api_key_name || "#" + y.api_key_id), 1),
              y.api_key_deleted ? (n(), i("span", wu, t(a(s)("admin.ops.errorLog.keyDeletedBadge")), 1)) : E("", !0)
            ])) : (n(), i("span", $u, "-"))
          ]),
          "cell-account": ve(({ row: y }) => [
            y.account_id ? (n(), i("span", {
              key: 0,
              class: "text-sm text-gray-900 dark:text-white",
              title: a(s)("admin.ops.errorLog.accountId") + " " + y.account_id
            }, t(y.account_name || "#" + y.account_id), 9, Cu)) : (n(), i("span", Su, "-"))
          ]),
          "cell-category": ve(({ row: y }) => [
            e("span", Ru, t(a(s)("usage.errors.categories." + a(Jd)(y.phase, y.type))), 1)
          ]),
          "cell-status": ve(({ row: y }) => [
            e("div", Tu, [
              e("span", {
                class: J(["inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", a(O)(y.status_code)])
              }, t(y.status_code), 3),
              y.severity ? (n(), i("span", {
                key: 0,
                class: J(["rounded px-1.5 py-0.5 text-[10px] font-medium", a(Hs)(y.severity)])
              }, t(y.severity), 3)) : E("", !0),
              y.request_type != null && y.request_type > 0 ? (n(), i("span", Du, t($(y.request_type)), 1)) : E("", !0)
            ])
          ]),
          "cell-message": ve(({ row: y }) => [
            y.message ? (n(), i("span", {
              key: 0,
              class: "block max-w-[280px] truncate text-sm text-gray-600 dark:text-gray-400",
              title: y.message
            }, t(p(y.message) || "-"), 9, Eu)) : (n(), i("span", qu, "-"))
          ]),
          "cell-user_agent": ve(({ row: y }) => [
            y.user_agent ? (n(), i("span", {
              key: 0,
              class: "block max-w-[320px] truncate text-sm text-gray-600 dark:text-gray-400",
              title: y.user_agent
            }, t(y.user_agent), 9, Lu)) : (n(), i("span", zu, "-"))
          ]),
          "cell-client_ip": ve(({ row: y }) => [
            e("div", {
              onClick: L[1] || (L[1] = wt(() => {
              }, ["stop"]))
            }, [
              y.client_ip ? (n(), i("div", Mu, [
                e("span", Au, t(y.client_ip), 1),
                N(Bd, {
                  ip: y.client_ip
                }, null, 8, ["ip"])
              ])) : (n(), i("span", Iu, "-"))
            ])
          ]),
          "cell-actions": ve(({ row: y }) => [
            e("button", {
              type: "button",
              class: "rounded p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-primary-600 dark:hover:bg-dark-600 dark:hover:text-primary-400",
              title: a(s)("admin.ops.errorLog.details"),
              onClick: wt((ee) => v("openErrorDetail", y.id), ["stop"])
            }, [...L[6] || (L[6] = [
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
            ])], 8, Vu)
          ]),
          empty: ve(() => [
            N(lt, {
              message: a(s)("admin.ops.errorLog.noErrors")
            }, null, 8, ["message"])
          ]),
          _: 1
        }, 8, ["columns", "data", "loading"])
      ], 2),
      e("div", Fu, [
        h.total > 0 ? (n(), ie(Yt, {
          key: 0,
          total: h.total,
          page: h.page,
          "page-size": h.pageSize,
          "onUpdate:page": L[3] || (L[3] = (y) => v("update:page", y)),
          "onUpdate:pageSize": L[4] || (L[4] = (y) => v("update:pageSize", y))
        }, null, 8, ["total", "page", "page-size"])) : E("", !0)
      ])
    ]));
  }
});
function ju(h, o, s) {
  return h === "custom" && o && s ? { start_time: o, end_time: s } : { time_range: h === "custom" ? "1h" : h };
}
const Pu = { class: "flex h-full min-h-0 flex-col" }, Uu = { class: "mb-4 flex-shrink-0 border-b border-gray-200 pb-4 dark:border-dark-700" }, Nu = { class: "grid grid-cols-2 gap-2 md:grid-cols-8" }, Hu = { class: "col-span-2 compact-select" }, Bu = { class: "relative group" }, Gu = ["placeholder"], Qu = { class: "compact-select" }, Wu = { class: "compact-select" }, Ku = { class: "compact-select" }, Ju = { class: "compact-select" }, Zu = { class: "flex items-center justify-end" }, Yu = { class: "flex min-h-0 flex-1 flex-col" }, Xu = { class: "mb-2 flex-shrink-0 text-xs text-gray-500 dark:text-gray-400" }, ec = /* @__PURE__ */ ye({
  __name: "OpsErrorDetailsModal",
  props: {
    show: { type: Boolean },
    timeRange: {},
    customStartTime: {},
    customEndTime: {},
    platform: {},
    groupId: {},
    errorType: {}
  },
  emits: ["update:show", "openErrorDetail"],
  setup(h, { emit: o }) {
    const s = h, b = o, { t: r } = he(), M = C(!1), S = C([]), f = C(0), $ = C(1), D = C(10), c = C(""), v = C(null), P = C(""), O = C(""), p = C("errors"), k = x(() => s.errorType === "upstream" ? r("admin.ops.errorDetails.upstreamErrors") : r("admin.ops.errorDetails.requestErrors")), L = x(() => {
      const F = [400, 401, 403, 404, 409, 422, 429, 500, 502, 503, 504, 529];
      return [
        { value: null, label: r("common.all") },
        ...F.map((R) => ({ value: R, label: String(R) })),
        { value: "other", label: r("admin.ops.errorDetails.statusCodeOther") || "Other" }
      ];
    }), y = x(() => [
      { value: "", label: r("common.all") },
      { value: "provider", label: r("admin.ops.errorDetails.owner.provider") || "provider" },
      { value: "client", label: r("admin.ops.errorDetails.owner.client") || "client" },
      { value: "platform", label: r("admin.ops.errorDetails.owner.platform") || "platform" }
    ]), ee = x(() => [
      { value: "errors", label: r("admin.ops.errorDetails.viewErrors") || "errors" },
      { value: "excluded", label: r("admin.ops.errorDetails.viewExcluded") || "excluded" },
      { value: "all", label: r("common.all") }
    ]), ne = x(() => [
      { value: "", label: r("common.all") },
      { value: "request", label: r("admin.ops.errorDetails.phase.request") || "request" },
      { value: "auth", label: r("admin.ops.errorDetails.phase.auth") || "auth" },
      { value: "account_auth", label: r("admin.ops.errorDetails.phase.account_auth") || "account_auth" },
      { value: "routing", label: r("admin.ops.errorDetails.phase.routing") || "routing" },
      { value: "upstream", label: r("admin.ops.errorDetails.phase.upstream") || "upstream" },
      { value: "network", label: r("admin.ops.errorDetails.phase.network") || "network" },
      { value: "internal", label: r("admin.ops.errorDetails.phase.internal") || "internal" }
    ]);
    function te() {
      b("update:show", !1);
    }
    const Z = C("created_at"), me = C("desc");
    function H(F, R) {
      Z.value = F, me.value = R, $.value = 1, q();
    }
    async function q() {
      if (s.show) {
        M.value = !0;
        try {
          const F = {
            page: $.value,
            page_size: D.value,
            view: p.value,
            sort_by: Z.value,
            sort_order: me.value
          };
          Object.assign(F, ju(s.timeRange, s.customStartTime, s.customEndTime)), s.timeRange === "custom" && (s.customStartTime && s.customEndTime ? (F.start_time = s.customStartTime, F.end_time = s.customEndTime, delete F.time_range) : F.time_range = "1h");
          const R = String(s.platform || "").trim();
          R && (F.platform = R), typeof s.groupId == "number" && s.groupId > 0 && (F.group_id = s.groupId), c.value.trim() && (F.q = c.value.trim()), v.value === "other" ? F.status_codes_other = "1" : typeof v.value == "number" && (F.status_codes = String(v.value));
          const T = String(P.value || "").trim();
          T && (F.phase = T);
          const j = String(O.value || "").trim();
          j && (F.error_owner = j);
          const A = s.errorType === "upstream" ? await re.listUpstreamErrors(F) : await re.listRequestErrors(F);
          S.value = A.items || [], f.value = A.total || 0;
        } catch (F) {
          console.error("[OpsErrorDetailsModal] Failed to fetch error logs", F), S.value = [], f.value = 0;
        } finally {
          M.value = !1;
        }
      }
    }
    function d() {
      c.value = "", v.value = null, P.value = s.errorType === "upstream" ? "upstream" : "", O.value = "", p.value = "errors", $.value = 1, q();
    }
    _e(
      () => s.show,
      (F) => {
        F && ($.value = 1, D.value = 10, d());
      }
    ), _e(
      () => [s.timeRange, s.customStartTime, s.customEndTime, s.platform, s.groupId],
      () => {
        s.show && ($.value = 1, q());
      }
    ), _e(
      () => [$.value, D.value],
      () => {
        s.show && q();
      }
    );
    let _ = null;
    return _e(
      () => c.value,
      () => {
        s.show && (_ && window.clearTimeout(_), _ = window.setTimeout(() => {
          $.value = 1, q();
        }, 350));
      }
    ), _e(
      () => [v.value, P.value, O.value, p.value],
      () => {
        s.show && ($.value = 1, q());
      }
    ), (F, R) => (n(), ie(et, {
      show: h.show,
      title: k.value,
      width: "full",
      onClose: te
    }, {
      default: ve(() => [
        e("div", Pu, [
          e("div", Uu, [
            e("div", Nu, [
              e("div", Hu, [
                e("div", Bu, [
                  R[8] || (R[8] = e("div", { class: "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3" }, [
                    e("svg", {
                      class: "h-3.5 w-3.5 text-gray-400 transition-colors group-focus-within:text-blue-500",
                      fill: "none",
                      viewBox: "0 0 24 24",
                      stroke: "currentColor"
                    }, [
                      e("path", {
                        "stroke-linecap": "round",
                        "stroke-linejoin": "round",
                        "stroke-width": "2.5",
                        d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      })
                    ])
                  ], -1)),
                  oe(e("input", {
                    "onUpdate:modelValue": R[0] || (R[0] = (T) => c.value = T),
                    type: "text",
                    class: "w-full rounded-lg border-gray-200 bg-gray-50/50 py-1.5 pl-9 pr-3 text-xs font-medium text-gray-700 transition-all focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-300 dark:focus:bg-dark-800",
                    placeholder: a(r)("admin.ops.errorDetails.searchPlaceholder")
                  }, null, 8, Gu), [
                    [ce, c.value]
                  ])
                ])
              ]),
              e("div", Qu, [
                N(xe, {
                  "model-value": v.value,
                  options: L.value,
                  "onUpdate:modelValue": R[1] || (R[1] = (T) => v.value = T)
                }, null, 8, ["model-value", "options"])
              ]),
              e("div", Wu, [
                N(xe, {
                  "model-value": P.value,
                  options: ne.value,
                  "onUpdate:modelValue": R[2] || (R[2] = (T) => P.value = String(T ?? ""))
                }, null, 8, ["model-value", "options"])
              ]),
              e("div", Ku, [
                N(xe, {
                  "model-value": O.value,
                  options: y.value,
                  "onUpdate:modelValue": R[3] || (R[3] = (T) => O.value = String(T ?? ""))
                }, null, 8, ["model-value", "options"])
              ]),
              e("div", Ju, [
                N(xe, {
                  "model-value": p.value,
                  options: ee.value,
                  "onUpdate:modelValue": R[4] || (R[4] = (T) => p.value = T)
                }, null, 8, ["model-value", "options"])
              ]),
              e("div", Zu, [
                e("button", {
                  type: "button",
                  class: "rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-200 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
                  onClick: d
                }, t(a(r)("common.reset")), 1)
              ])
            ])
          ]),
          e("div", Yu, [
            e("div", Xu, t(a(r)("admin.ops.errorDetails.total")) + " " + t(f.value), 1),
            N(Ou, {
              class: "min-h-0 flex-1",
              "summary-first": "",
              rows: S.value,
              total: f.value,
              loading: M.value,
              page: $.value,
              "page-size": D.value,
              onOpenErrorDetail: R[5] || (R[5] = (T) => b("openErrorDetail", T)),
              onSort: H,
              "onUpdate:page": R[6] || (R[6] = (T) => $.value = T),
              "onUpdate:pageSize": R[7] || (R[7] = (T) => D.value = T)
            }, null, 8, ["rows", "total", "loading", "page", "page-size"])
          ])
        ])
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), tc = { class: "flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, sc = { class: "mb-4 flex shrink-0 items-center justify-between" }, ac = { class: "flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white" }, rc = { class: "flex items-center gap-2" }, oc = ["disabled"], nc = ["disabled"], lc = { class: "min-h-0 flex-1" }, ic = {
  key: 1,
  class: "flex h-full items-center justify-center"
}, dc = {
  key: 0,
  class: "animate-pulse text-sm text-gray-400"
}, uc = /* @__PURE__ */ ye({
  __name: "OpsErrorTrendChart",
  props: {
    points: {},
    loading: { type: Boolean },
    timeRange: {}
  },
  emits: ["openRequestErrors", "openUpstreamErrors"],
  setup(h, { emit: o }) {
    Rt.register(Qt, Tt, Dt, Wt, At, Kt, It, Jt);
    const s = h, b = o, { t: r } = he(), M = x(() => document.documentElement.classList.contains("dark")), S = x(() => ({
      red: "#ef4444",
      redAlpha: "#ef444420",
      purple: "#8b5cf6",
      purpleAlpha: "#8b5cf620",
      gray: "#9ca3af",
      grid: M.value ? "#374151" : "#f3f4f6",
      text: M.value ? "#9ca3af" : "#6b7280"
    })), f = x(() => Ct(s.points.map((k) => k.error_count_sla ?? 0))), $ = x(
      () => Ct(
        s.points.map((k) => (k.upstream_error_count_excl_429_529 ?? 0) + (k.upstream_429_count ?? 0) + (k.upstream_529_count ?? 0))
      )
    ), D = x(
      () => Ct(s.points.map((k) => (k.error_count_sla ?? 0) + (k.upstream_error_count_excl_429_529 ?? 0) + (k.business_limited_count ?? 0)))
    ), c = x(() => f.value > 0), v = x(() => $.value > 0), P = x(() => !s.points.length || D.value <= 0 ? null : {
      labels: s.points.map((k) => Xt(k.bucket_start, s.timeRange)),
      datasets: [
        {
          label: r("admin.ops.errorsSla"),
          data: s.points.map((k) => k.error_count_sla ?? 0),
          borderColor: S.value.red,
          backgroundColor: S.value.redAlpha,
          fill: !0,
          tension: 0.35,
          pointRadius: 0,
          pointHitRadius: 10
        },
        {
          label: r("admin.ops.upstreamExcl429529"),
          data: s.points.map((k) => k.upstream_error_count_excl_429_529 ?? 0),
          borderColor: S.value.purple,
          backgroundColor: S.value.purpleAlpha,
          fill: !0,
          tension: 0.35,
          pointRadius: 0,
          pointHitRadius: 10
        },
        {
          label: r("admin.ops.businessLimited"),
          data: s.points.map((k) => k.business_limited_count ?? 0),
          borderColor: S.value.gray,
          backgroundColor: "transparent",
          borderDash: [6, 6],
          fill: !1,
          tension: 0.35,
          pointRadius: 0,
          pointHitRadius: 10
        }
      ]
    }), O = x(() => P.value ? "ready" : s.loading ? "loading" : "empty"), p = x(() => {
      const k = S.value;
      return {
        responsive: !0,
        maintainAspectRatio: !1,
        interaction: { intersect: !1, mode: "index" },
        plugins: {
          legend: {
            position: "top",
            align: "end",
            labels: { color: k.text, usePointStyle: !0, boxWidth: 6, font: { size: 10 } }
          },
          tooltip: {
            backgroundColor: M.value ? "#1f2937" : "#ffffff",
            titleColor: M.value ? "#f3f4f6" : "#111827",
            bodyColor: M.value ? "#d1d5db" : "#4b5563",
            borderColor: k.grid,
            borderWidth: 1,
            padding: 10,
            displayColors: !0
          }
        },
        scales: {
          x: {
            type: "category",
            grid: { display: !1 },
            ticks: {
              color: k.text,
              font: { size: 10 },
              maxTicksLimit: 8,
              autoSkip: !0,
              autoSkipPadding: 10
            }
          },
          y: {
            type: "linear",
            display: !0,
            position: "left",
            grid: { color: k.grid, borderDash: [4, 4] },
            ticks: { color: k.text, font: { size: 10 }, precision: 0 }
          }
        }
      };
    });
    return (k, L) => (n(), i("div", tc, [
      e("div", sc, [
        e("h3", ac, [
          L[2] || (L[2] = e("svg", {
            class: "h-4 w-4 text-rose-500",
            fill: "none",
            viewBox: "0 0 24 24",
            stroke: "currentColor"
          }, [
            e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "stroke-width": "2",
              d: "M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"
            })
          ], -1)),
          Q(" " + t(a(r)("admin.ops.errorTrend")) + " ", 1),
          N(fe, {
            content: a(r)("admin.ops.tooltips.errorTrend")
          }, null, 8, ["content"])
        ]),
        e("div", rc, [
          e("button", {
            type: "button",
            class: "inline-flex items-center rounded-lg border border-gray-200 bg-white px-2 py-1 text-[11px] font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-300 dark:hover:bg-dark-800",
            disabled: !c.value,
            onClick: L[0] || (L[0] = (y) => b("openRequestErrors"))
          }, t(a(r)("admin.ops.errorDetails.requestErrors")), 9, oc),
          e("button", {
            type: "button",
            class: "inline-flex items-center rounded-lg border border-gray-200 bg-white px-2 py-1 text-[11px] font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-300 dark:hover:bg-dark-800",
            disabled: !v.value,
            onClick: L[1] || (L[1] = (y) => b("openUpstreamErrors"))
          }, t(a(r)("admin.ops.errorDetails.upstreamErrors")), 9, nc)
        ])
      ]),
      e("div", lc, [
        O.value === "ready" && P.value ? (n(), ie(a(Zt), {
          key: 0,
          data: P.value,
          options: p.value
        }, null, 8, ["data", "options"])) : (n(), i("div", ic, [
          O.value === "loading" ? (n(), i("div", dc, t(a(r)("common.loading")), 1)) : (n(), ie(lt, {
            key: 1,
            title: a(r)("common.noData"),
            description: a(r)("admin.ops.charts.emptyError")
          }, null, 8, ["title", "description"]))
        ]))
      ])
    ]));
  }
}), cc = { class: "flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, pc = { class: "mb-4 flex items-center justify-between" }, mc = { class: "flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white" }, gc = { class: "min-h-0 flex-1" }, xc = {
  key: 1,
  class: "flex h-full items-center justify-center"
}, vc = {
  key: 0,
  class: "animate-pulse text-sm text-gray-400"
}, _c = /* @__PURE__ */ ye({
  __name: "OpsLatencyChart",
  props: {
    latencyData: {},
    loading: { type: Boolean }
  },
  setup(h) {
    Rt.register(Fs, It, At, Tt, Dt);
    const o = h, { t: s } = he(), b = x(() => document.documentElement.classList.contains("dark")), r = x(() => ({
      blue: "#3b82f6",
      grid: b.value ? "#374151" : "#f3f4f6",
      text: b.value ? "#9ca3af" : "#6b7280"
    })), M = x(() => {
      var D;
      return (((D = o.latencyData) == null ? void 0 : D.total_requests) ?? 0) > 0;
    }), S = x(() => M.value ? "ready" : o.loading ? "loading" : "empty"), f = x(() => {
      if (!o.latencyData || !M.value) return null;
      const D = r.value;
      return {
        labels: o.latencyData.buckets.map((c) => c.range),
        datasets: [
          {
            label: s("admin.ops.requests"),
            data: o.latencyData.buckets.map((c) => c.count),
            backgroundColor: D.blue,
            borderRadius: 4,
            barPercentage: 0.6
          }
        ]
      };
    }), $ = x(() => {
      const D = r.value;
      return {
        responsive: !0,
        maintainAspectRatio: !1,
        plugins: {
          legend: { display: !1 }
        },
        scales: {
          x: {
            grid: { display: !1 },
            ticks: { color: D.text, font: { size: 10 } }
          },
          y: {
            beginAtZero: !0,
            grid: { color: D.grid, borderDash: [4, 4] },
            ticks: { color: D.text, font: { size: 10 } }
          }
        }
      };
    });
    return (D, c) => (n(), i("div", cc, [
      e("div", pc, [
        e("h3", mc, [
          c[0] || (c[0] = e("svg", {
            class: "h-4 w-4 text-purple-500",
            fill: "none",
            viewBox: "0 0 24 24",
            stroke: "currentColor"
          }, [
            e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "stroke-width": "2",
              d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            })
          ], -1)),
          Q(" " + t(a(s)("admin.ops.latencyHistogram")) + " ", 1),
          N(fe, {
            content: a(s)("admin.ops.tooltips.latencyHistogram")
          }, null, 8, ["content"])
        ])
      ]),
      e("div", gc, [
        S.value === "ready" && f.value ? (n(), ie(a(Os), {
          key: 0,
          data: f.value,
          options: $.value
        }, null, 8, ["data", "options"])) : (n(), i("div", xc, [
          S.value === "loading" ? (n(), i("div", vc, t(a(s)("common.loading")), 1)) : (n(), ie(lt, {
            key: 1,
            title: a(s)("common.noData"),
            description: a(s)("admin.ops.charts.emptyRequest")
          }, null, 8, ["title", "description"]))
        ]))
      ])
    ]));
  }
}), fc = { class: "flex h-full min-w-0 flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, yc = {
  "data-testid": "throughput-chart-header",
  class: "mb-4 flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
}, hc = { class: "flex min-w-0 items-center gap-2 text-sm font-bold text-gray-900 dark:text-white" }, bc = {
  "data-testid": "throughput-chart-toolbar",
  class: "flex w-full min-w-0 flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-gray-400 sm:w-auto sm:justify-end"
}, kc = { class: "flex shrink-0 items-center gap-1" }, wc = ["disabled", "title"], $c = ["disabled", "title"], Cc = ["disabled", "title"], Sc = {
  key: 0,
  class: "mb-3 flex flex-wrap gap-2"
}, Rc = ["onClick"], Tc = { class: "max-w-[180px] truncate" }, Dc = { class: "text-gray-400 dark:text-gray-500" }, Ec = {
  key: 1,
  class: "mb-3 flex flex-wrap gap-2"
}, qc = ["onClick"], Lc = { class: "uppercase" }, zc = { class: "text-gray-400 dark:text-gray-500" }, Mc = { class: "min-h-0 min-w-0 flex-1" }, Ac = {
  key: 1,
  class: "flex h-full items-center justify-center"
}, Ic = {
  key: 0,
  class: "animate-pulse text-sm text-gray-400"
}, Vc = /* @__PURE__ */ ye({
  __name: "OpsThroughputTrendChart",
  props: {
    points: {},
    loading: { type: Boolean },
    timeRange: {},
    byPlatform: {},
    topGroups: {},
    fullscreen: { type: Boolean }
  },
  emits: ["selectPlatform", "selectGroup", "openDetails"],
  setup(h, { emit: o }) {
    Rt.register(Qt, Tt, Dt, Wt, At, Kt, It, Jt);
    const s = h, { t: b } = he(), r = o, M = C(null);
    _e(
      () => s.timeRange,
      () => {
        setTimeout(() => {
          var k;
          const p = (k = M.value) == null ? void 0 : k.chart;
          p && typeof p.resetZoom == "function" && p.resetZoom();
        }, 100);
      }
    );
    const S = x(() => document.documentElement.classList.contains("dark")), f = x(() => ({
      blue: "#3b82f6",
      blueAlpha: "#3b82f620",
      violet: "#7c5cfc",
      violetAlpha: "#7c5cfc20",
      grid: S.value ? "#374151" : "#f3f4f6",
      text: S.value ? "#9ca3af" : "#6b7280"
    })), $ = x(() => Ct(s.points.map((p) => p.request_count))), D = x(() => !s.points.length || $.value <= 0 ? null : {
      labels: s.points.map((p) => Xt(p.bucket_start, s.timeRange)),
      datasets: [
        {
          label: "QPS",
          data: s.points.map((p) => p.qps ?? 0),
          borderColor: f.value.blue,
          backgroundColor: f.value.blueAlpha,
          fill: !0,
          tension: 0.4,
          pointRadius: 0,
          pointHitRadius: 10
        },
        {
          label: b("admin.ops.tpsK"),
          data: s.points.map((p) => (p.tps ?? 0) / 1e3),
          borderColor: f.value.violet,
          backgroundColor: f.value.violetAlpha,
          fill: !0,
          tension: 0.4,
          pointRadius: 0,
          pointHitRadius: 10,
          yAxisID: "y1"
        }
      ]
    }), c = x(() => D.value ? "ready" : s.loading ? "loading" : "empty"), v = x(() => {
      const p = f.value;
      return {
        responsive: !0,
        maintainAspectRatio: !1,
        interaction: { intersect: !1, mode: "index" },
        plugins: {
          legend: {
            position: "top",
            align: "end",
            labels: { color: p.text, usePointStyle: !0, boxWidth: 6, font: { size: 10 } }
          },
          tooltip: {
            backgroundColor: S.value ? "#1f2937" : "#ffffff",
            titleColor: S.value ? "#f3f4f6" : "#111827",
            bodyColor: S.value ? "#d1d5db" : "#4b5563",
            borderColor: p.grid,
            borderWidth: 1,
            padding: 10,
            displayColors: !0,
            callbacks: {
              label: (k) => {
                let L = k.dataset.label || "";
                return L && (L += ": "), k.raw !== null && (L += k.parsed.y.toFixed(1)), L;
              }
            }
          },
          // Optional: if chartjs-plugin-zoom is installed, these options will enable zoom/pan.
          zoom: {
            pan: { enabled: !0, mode: "x", modifierKey: "ctrl" },
            zoom: { wheel: { enabled: !0 }, pinch: { enabled: !0 }, mode: "x" }
          }
        },
        scales: {
          x: {
            type: "category",
            grid: { display: !1 },
            ticks: {
              color: p.text,
              font: { size: 10 },
              maxTicksLimit: 8,
              autoSkip: !0,
              autoSkipPadding: 10
            }
          },
          y: {
            type: "linear",
            display: !0,
            position: "left",
            grid: { color: p.grid, borderDash: [4, 4] },
            ticks: { color: p.text, font: { size: 10 } }
          },
          y1: {
            type: "linear",
            display: !0,
            position: "right",
            grid: { display: !1 },
            ticks: { color: p.violet, font: { size: 10 } }
          }
        }
      };
    });
    function P() {
      var k;
      const p = (k = M.value) == null ? void 0 : k.chart;
      p && typeof p.resetZoom == "function" && p.resetZoom();
    }
    function O() {
      var y;
      const p = (y = M.value) == null ? void 0 : y.chart;
      if (!p || typeof p.toBase64Image != "function") return;
      const k = p.toBase64Image("image/png", 1), L = document.createElement("a");
      L.href = k, L.download = `ops-throughput-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace(/[:T]/g, "-")}.png`, L.click();
    }
    return (p, k) => {
      var L, y;
      return n(), i("div", fc, [
        e("div", yc, [
          e("h3", hc, [
            k[1] || (k[1] = e("svg", {
              class: "h-4 w-4 text-blue-500",
              fill: "none",
              viewBox: "0 0 24 24",
              stroke: "currentColor"
            }, [
              e("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              })
            ], -1)),
            Q(" " + t(a(b)("admin.ops.throughputTrend")) + " ", 1),
            s.fullscreen ? E("", !0) : (n(), ie(fe, {
              key: 0,
              content: a(b)("admin.ops.tooltips.throughputTrend")
            }, null, 8, ["content"]))
          ]),
          e("div", bc, [
            k[3] || (k[3] = e("span", { class: "flex shrink-0 items-center gap-1" }, [
              e("span", { class: "h-2 w-2 rounded-full bg-blue-500" }),
              Q("QPS")
            ], -1)),
            e("span", kc, [
              k[2] || (k[2] = e("span", { class: "h-2 w-2 rounded-full bg-zo-signal-500" }, null, -1)),
              Q(t(a(b)("admin.ops.tpsK")), 1)
            ]),
            s.fullscreen ? E("", !0) : (n(), i(de, { key: 0 }, [
              e("button", {
                type: "button",
                class: "inline-flex shrink-0 items-center rounded-lg border border-gray-200 bg-white px-2 py-1 text-[11px] font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-300 dark:hover:bg-dark-800",
                disabled: c.value !== "ready",
                title: a(b)("admin.ops.requestDetails.title"),
                onClick: k[0] || (k[0] = (ee) => r("openDetails"))
              }, t(a(b)("admin.ops.requestDetails.details")), 9, wc),
              e("button", {
                type: "button",
                class: "inline-flex shrink-0 items-center rounded-lg border border-gray-200 bg-white px-2 py-1 text-[11px] font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-300 dark:hover:bg-dark-800",
                disabled: c.value !== "ready",
                title: a(b)("admin.ops.charts.resetZoomHint"),
                onClick: P
              }, t(a(b)("admin.ops.charts.resetZoom")), 9, $c),
              e("button", {
                type: "button",
                class: "inline-flex shrink-0 items-center rounded-lg border border-gray-200 bg-white px-2 py-1 text-[11px] font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-300 dark:hover:bg-dark-800",
                disabled: c.value !== "ready",
                title: a(b)("admin.ops.charts.downloadChartHint"),
                onClick: O
              }, t(a(b)("admin.ops.charts.downloadChart")), 9, Cc)
            ], 64))
          ])
        ]),
        (((L = s.topGroups) == null ? void 0 : L.length) ?? 0) > 0 ? (n(), i("div", Sc, [
          (n(!0), i(de, null, ge(s.topGroups, (ee) => (n(), i("button", {
            key: ee.group_id,
            type: "button",
            class: "inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-[11px] font-semibold text-gray-700 hover:bg-gray-50 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-200 dark:hover:bg-dark-800",
            onClick: (ne) => r("selectGroup", ee.group_id)
          }, [
            e("span", Tc, t(ee.group_name || `#${ee.group_id}`), 1),
            e("span", Dc, t(a(Ue)(ee.request_count)), 1)
          ], 8, Rc))), 128))
        ])) : (((y = s.byPlatform) == null ? void 0 : y.length) ?? 0) > 0 ? (n(), i("div", Ec, [
          (n(!0), i(de, null, ge(s.byPlatform, (ee) => (n(), i("button", {
            key: ee.platform,
            type: "button",
            class: "inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-[11px] font-semibold text-gray-700 hover:bg-gray-50 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-200 dark:hover:bg-dark-800",
            onClick: (ne) => r("selectPlatform", ee.platform)
          }, [
            e("span", Lc, t(ee.platform), 1),
            e("span", zc, t(a(Ue)(ee.request_count)), 1)
          ], 8, qc))), 128))
        ])) : E("", !0),
        e("div", Mc, [
          c.value === "ready" && D.value ? (n(), ie(a(Zt), {
            key: 0,
            ref_key: "throughputChartRef",
            ref: M,
            data: D.value,
            options: v.value
          }, null, 8, ["data", "options"])) : (n(), i("div", Ac, [
            c.value === "loading" ? (n(), i("div", Ic, t(a(b)("common.loading")), 1)) : (n(), ie(lt, {
              key: 1,
              title: a(b)("common.noData"),
              description: a(b)("admin.ops.charts.emptyRequest")
            }, null, 8, ["title", "description"]))
          ]))
        ])
      ]);
    };
  }
}), Fc = { class: "flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, Oc = { class: "mb-4 flex shrink-0 items-center justify-between" }, jc = { class: "flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white" }, Pc = { class: "min-h-0 flex-1" }, Uc = {
  key: 1,
  class: "flex h-full items-center justify-center"
}, Nc = {
  key: 0,
  class: "animate-pulse text-sm text-gray-400"
}, Hc = /* @__PURE__ */ ye({
  __name: "OpsSwitchRateTrendChart",
  props: {
    points: {},
    loading: { type: Boolean },
    timeRange: {},
    fullscreen: { type: Boolean }
  },
  setup(h) {
    Rt.register(Qt, Tt, Dt, Wt, At, Kt, It, Jt);
    const o = h, { t: s } = he(), b = x(() => document.documentElement.classList.contains("dark")), r = x(() => ({
      violet: "#7c5cfc",
      violetAlpha: "#7c5cfc20",
      grid: b.value ? "#374151" : "#f3f4f6",
      text: b.value ? "#9ca3af" : "#6b7280"
    })), M = x(() => Ct(o.points.map((D) => D.request_count))), S = x(() => !o.points.length || M.value <= 0 ? null : {
      labels: o.points.map((D) => Xt(D.bucket_start, o.timeRange)),
      datasets: [
        {
          label: s("admin.ops.switchRate"),
          data: o.points.map((D) => {
            const c = D.request_count ?? 0, v = D.switch_count ?? 0;
            return c <= 0 ? 0 : v / c;
          }),
          borderColor: r.value.violet,
          backgroundColor: r.value.violetAlpha,
          fill: !0,
          tension: 0.35,
          pointRadius: 0,
          pointHitRadius: 10
        }
      ]
    }), f = x(() => S.value ? "ready" : o.loading ? "loading" : "empty"), $ = x(() => {
      const D = r.value;
      return {
        responsive: !0,
        maintainAspectRatio: !1,
        interaction: { intersect: !1, mode: "index" },
        plugins: {
          legend: {
            position: "top",
            align: "end",
            labels: { color: D.text, usePointStyle: !0, boxWidth: 6, font: { size: 10 } }
          },
          tooltip: {
            backgroundColor: b.value ? "#1f2937" : "#ffffff",
            titleColor: b.value ? "#f3f4f6" : "#111827",
            bodyColor: b.value ? "#d1d5db" : "#4b5563",
            borderColor: D.grid,
            borderWidth: 1,
            padding: 10,
            displayColors: !0,
            callbacks: {
              label: (c) => {
                var P;
                const v = typeof ((P = c == null ? void 0 : c.parsed) == null ? void 0 : P.y) == "number" ? c.parsed.y : 0;
                return `${s("admin.ops.switchRate")}: ${v.toFixed(3)}`;
              }
            }
          }
        },
        scales: {
          x: {
            type: "category",
            grid: { display: !1 },
            ticks: {
              color: D.text,
              font: { size: 10 },
              maxTicksLimit: 8,
              autoSkip: !0,
              autoSkipPadding: 10
            }
          },
          y: {
            type: "linear",
            display: !0,
            position: "left",
            grid: { color: D.grid, borderDash: [4, 4] },
            ticks: {
              color: D.text,
              font: { size: 10 },
              callback: (c) => Number(c).toFixed(3)
            }
          }
        }
      };
    });
    return (D, c) => (n(), i("div", Fc, [
      e("div", Oc, [
        e("h3", jc, [
          c[0] || (c[0] = e("svg", {
            class: "h-4 w-4 text-zo-signal-500",
            fill: "none",
            viewBox: "0 0 24 24",
            stroke: "currentColor"
          }, [
            e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              "stroke-width": "2",
              d: "M7 7h10M7 12h6m-6 5h3"
            })
          ], -1)),
          Q(" " + t(a(s)("admin.ops.switchRateTrend")) + " ", 1),
          o.fullscreen ? E("", !0) : (n(), ie(fe, {
            key: 0,
            content: a(s)("admin.ops.tooltips.switchRateTrend")
          }, null, 8, ["content"]))
        ])
      ]),
      e("div", Pc, [
        f.value === "ready" && S.value ? (n(), ie(a(Zt), {
          key: 0,
          data: S.value,
          options: $.value
        }, null, 8, ["data", "options"])) : (n(), i("div", Uc, [
          f.value === "loading" ? (n(), i("div", Nc, t(a(s)("common.loading")), 1)) : (n(), ie(lt, {
            key: 1,
            title: a(s)("common.noData"),
            description: a(s)("admin.ops.charts.emptyRequest")
          }, null, 8, ["title", "description"]))
        ]))
      ])
    ]));
  }
}), Bc = { class: "rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, Gc = { class: "mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4" }, Qc = { class: "text-sm font-bold text-gray-900 dark:text-white" }, Wc = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, Kc = { class: "flex flex-wrap items-center gap-2" }, Jc = ["disabled"], Zc = {
  key: 0,
  class: "flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400"
}, Yc = {
  key: 1,
  class: "rounded-xl border border-dashed border-gray-200 p-8 text-center text-sm text-gray-500 dark:border-dark-700 dark:text-gray-400"
}, Xc = {
  key: 2,
  class: "overflow-hidden rounded-xl border border-gray-200 dark:border-dark-700"
}, e0 = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-dark-800"
}, t0 = ["onClick"], s0 = { class: "flex flex-wrap items-center gap-2" }, a0 = { class: "ml-auto text-[11px] text-gray-500 dark:text-gray-400" }, r0 = { class: "text-xs font-semibold text-gray-900 dark:text-white" }, o0 = {
  key: 0,
  class: "line-clamp-2 text-[11px] text-gray-500 dark:text-gray-400"
}, n0 = { class: "flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500 dark:text-gray-400" }, l0 = { class: "font-mono" }, i0 = { class: "inline-flex items-center gap-1" }, d0 = { class: "text-[11px] text-gray-400 dark:text-gray-500" }, u0 = {
  key: 1,
  class: "min-w-full divide-y divide-gray-200 dark:divide-dark-700"
}, c0 = { class: "sticky top-0 z-10 bg-gray-50 dark:bg-dark-900" }, p0 = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, m0 = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, g0 = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, x0 = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, v0 = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, _0 = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, f0 = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, y0 = { class: "px-4 py-3 text-right text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, h0 = { class: "divide-y divide-gray-200 bg-white dark:divide-dark-700 dark:bg-dark-800" }, b0 = ["onClick", "title"], k0 = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-600 dark:text-gray-300" }, w0 = { class: "whitespace-nowrap px-4 py-3" }, $0 = { class: "flex items-center gap-2" }, C0 = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-600 dark:text-gray-300" }, S0 = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-600 dark:text-gray-300" }, R0 = { class: "font-mono" }, T0 = { class: "min-w-[260px] px-4 py-3 text-xs text-gray-700 dark:text-gray-200" }, D0 = { class: "font-semibold truncate max-w-[360px]" }, E0 = {
  key: 0,
  class: "mt-0.5 line-clamp-2 text-[11px] text-gray-500 dark:text-gray-400"
}, q0 = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-600 dark:text-gray-300" }, L0 = { class: "whitespace-nowrap px-4 py-3 text-[11px] text-gray-500 dark:text-gray-400" }, z0 = { class: "whitespace-nowrap px-4 py-3 text-right text-xs" }, M0 = ["title"], A0 = { class: "text-[11px] font-bold text-gray-600 dark:text-gray-300" }, I0 = {
  key: 2,
  class: "flex items-center justify-center gap-2 py-3 text-xs text-gray-500 dark:text-gray-400"
}, V0 = {
  key: 3,
  class: "py-3 text-center text-xs text-gray-400"
}, F0 = {
  key: 0,
  class: "flex items-center justify-center py-10 text-sm text-gray-500 dark:text-gray-400"
}, O0 = {
  key: 1,
  class: "py-10 text-center text-sm text-gray-500 dark:text-gray-400"
}, j0 = {
  key: 2,
  class: "space-y-5"
}, P0 = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, U0 = { class: "flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between" }, N0 = { class: "flex flex-wrap items-center gap-2" }, H0 = { class: "mt-2 text-sm font-semibold text-gray-900 dark:text-white" }, B0 = {
  key: 0,
  class: "mt-1 whitespace-pre-wrap text-xs text-gray-600 dark:text-gray-300"
}, G0 = { class: "flex flex-wrap gap-2" }, Q0 = { class: "flex items-center gap-2 rounded-lg bg-white px-2 py-1 ring-1 ring-gray-200 dark:bg-dark-800 dark:ring-dark-700" }, W0 = { class: "text-[11px] font-bold text-gray-600 dark:text-gray-300" }, K0 = ["disabled"], J0 = ["disabled"], Z0 = { class: "grid grid-cols-1 gap-4 sm:grid-cols-2" }, Y0 = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, X0 = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, ep = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, tp = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, sp = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, ap = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, rp = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, op = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, np = { class: "mt-1 flex flex-wrap items-center gap-2" }, lp = { class: "font-mono text-sm font-bold text-gray-900 dark:text-white" }, ip = ["href"], dp = ["href"], up = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, cp = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, pp = { class: "mt-1 text-sm text-gray-900 dark:text-white" }, mp = { key: 0 }, gp = { key: 1 }, xp = { key: 2 }, vp = { class: "rounded-xl border border-gray-200 bg-white p-4 dark:border-dark-700 dark:bg-dark-800" }, _p = { class: "mb-3 flex flex-wrap items-center justify-between gap-3" }, fp = { class: "text-sm font-bold text-gray-900 dark:text-white" }, yp = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, hp = {
  key: 0,
  class: "py-6 text-center text-xs text-gray-500 dark:text-gray-400"
}, bp = {
  key: 1,
  class: "py-6 text-center text-xs text-gray-500 dark:text-gray-400"
}, kp = {
  key: 2,
  class: "overflow-hidden rounded-lg border border-gray-100 dark:border-dark-700"
}, wp = { class: "min-w-full divide-y divide-gray-100 dark:divide-dark-700" }, $p = { class: "bg-gray-50 dark:bg-dark-900" }, Cp = { class: "px-3 py-2 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Sp = { class: "px-3 py-2 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Rp = { class: "px-3 py-2 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Tp = { class: "divide-y divide-gray-100 dark:divide-dark-700" }, Dp = { class: "px-3 py-2 text-xs text-gray-600 dark:text-gray-300" }, Ep = { class: "px-3 py-2 text-xs" }, qp = { class: "px-3 py-2 text-xs text-gray-600 dark:text-gray-300" }, Lp = { key: 0 }, zp = { key: 1 }, Nt = 10, Mp = /* @__PURE__ */ ye({
  __name: "OpsAlertEventsCard",
  setup(h) {
    const { t: o } = he(), s = nt(), b = Et("(min-width: 768px)"), r = C(!1), M = C(!1), S = C([]), f = C(!0);
    let $ = 0;
    Rs(() => {
      $++;
    });
    const D = C(!1), c = C(null), v = C(!1), P = C(!1), O = C(!1), p = C([]), k = C("7d"), L = x(() => [
      { value: "7d", label: o("admin.ops.timeRange.7d") },
      { value: "30d", label: o("admin.ops.timeRange.30d") }
    ]), y = C("1h"), ee = x(() => [
      { value: "1h", label: o("admin.ops.timeRange.1h") },
      { value: "24h", label: o("admin.ops.timeRange.24h") },
      { value: "7d", label: o("admin.ops.timeRange.7d") }
    ]), ne = C("24h"), te = x(() => [
      { value: "5m", label: o("admin.ops.timeRange.5m") },
      { value: "30m", label: o("admin.ops.timeRange.30m") },
      { value: "1h", label: o("admin.ops.timeRange.1h") },
      { value: "6h", label: o("admin.ops.timeRange.6h") },
      { value: "24h", label: o("admin.ops.timeRange.24h") },
      { value: "7d", label: o("admin.ops.timeRange.7d") },
      { value: "30d", label: o("admin.ops.timeRange.30d") }
    ]), Z = C(""), me = x(() => [
      { value: "", label: o("common.all") },
      { value: "P0", label: "P0" },
      { value: "P1", label: "P1" },
      { value: "P2", label: "P2" },
      { value: "P3", label: "P3" }
    ]), H = C(""), q = x(() => [
      { value: "", label: o("common.all") },
      { value: "firing", label: o("admin.ops.alertEvents.status.firing") },
      { value: "resolved", label: o("admin.ops.alertEvents.status.resolved") },
      { value: "manual_resolved", label: o("admin.ops.alertEvents.status.manualResolved") }
    ]), d = C(""), _ = x(() => [
      { value: "", label: o("common.all") },
      { value: "true", label: o("admin.ops.alertEvents.table.emailSent") },
      { value: "false", label: o("admin.ops.alertEvents.table.emailIgnored") }
    ]);
    function F(W = {}) {
      const I = {
        limit: Nt,
        time_range: ne.value
      };
      return Z.value && (I.severity = Z.value), H.value && (I.status = H.value), d.value === "true" && (I.email_sent = !0), d.value === "false" && (I.email_sent = !1), { ...I, ...W };
    }
    async function R() {
      var I, V;
      const W = ++$;
      M.value = !1, r.value = !0;
      try {
        const se = await re.listAlertEvents(F());
        if (W !== $) return;
        S.value = se, f.value = se.length === Nt;
      } catch (se) {
        if (W !== $) return;
        console.error("[OpsAlertEventsCard] Failed to load alert events", se), s.showError(((V = (I = se == null ? void 0 : se.response) == null ? void 0 : I.data) == null ? void 0 : V.detail) || o("admin.ops.alertEvents.loadFailed")), S.value = [], f.value = !1;
      } finally {
        W === $ && (r.value = !1);
      }
    }
    async function T() {
      if (M.value || r.value || !f.value) return;
      const W = S.value[S.value.length - 1];
      if (!W) return;
      const I = $;
      M.value = !0;
      try {
        const V = await re.listAlertEvents(
          F({ before_fired_at: W.fired_at || W.created_at, before_id: W.id })
        );
        if (I !== $) return;
        if (!V.length) {
          f.value = !1;
          return;
        }
        S.value = [...S.value, ...V], V.length < Nt && (f.value = !1);
      } catch (V) {
        if (I !== $) return;
        console.error("[OpsAlertEventsCard] Failed to load more alert events", V), f.value = !1;
      } finally {
        I === $ && (M.value = !1);
      }
    }
    function j(W) {
      const I = W.target;
      if (!I) return;
      I.scrollTop + I.clientHeight >= I.scrollHeight - 120 && T();
    }
    function A(W, I) {
      var se;
      const V = (se = W == null ? void 0 : W.dimensions) == null ? void 0 : se[I];
      return V == null ? "" : typeof V == "string" ? V : typeof V == "number" || typeof V == "boolean" ? String(V) : "";
    }
    function G(W) {
      const I = Math.max(0, Math.floor(W)), V = Math.floor(I / 1e3);
      if (V < 60) return `${V}s`;
      const se = Math.floor(V / 60);
      if (se < 60) return `${se}m`;
      const ue = Math.floor(se / 60);
      return ue < 24 ? `${ue}h` : `${Math.floor(ue / 24)}d`;
    }
    function X(W) {
      const I = new Date(W.fired_at || W.created_at);
      if (Number.isNaN(I.getTime())) return "-";
      const V = W.resolved_at || null, se = String(W.status || "").trim().toLowerCase();
      if (V) {
        const ke = new Date(V);
        if (!Number.isNaN(ke.getTime())) {
          const Me = ke.getTime() - I.getTime();
          return `${o(se === "manual_resolved" ? "admin.ops.alertEvents.status.manualResolved" : "admin.ops.alertEvents.status.resolved")} ${G(Me)}`;
        }
      }
      const be = Date.now() - I.getTime();
      return `${o("admin.ops.alertEvents.status.firing")} ${G(be)}`;
    }
    function pe(W) {
      var be;
      const I = [], V = A(W, "platform");
      V && I.push(`platform=${V}`);
      const se = (be = W.dimensions) == null ? void 0 : be.group_id;
      se != null && se !== "" && I.push(`group_id=${String(se)}`);
      const ue = A(W, "region");
      return ue && I.push(`region=${ue}`), I.length ? I.join(" ") : "-";
    }
    function B() {
      D.value = !1, c.value = null, p.value = [];
    }
    async function g(W) {
      var I, V;
      D.value = !0, c.value = W, v.value = !0, O.value = !0;
      try {
        const se = await re.getAlertEvent(W.id);
        c.value = se;
      } catch (se) {
        console.error("[OpsAlertEventsCard] Failed to load alert detail", se), s.showError(((V = (I = se == null ? void 0 : se.response) == null ? void 0 : I.data) == null ? void 0 : V.detail) || o("admin.ops.alertEvents.detail.loadFailed"));
      } finally {
        v.value = !1;
      }
      await m();
    }
    async function m() {
      var I;
      const W = c.value;
      if (!W) {
        p.value = [], O.value = !1;
        return;
      }
      O.value = !0;
      try {
        const V = A(W, "platform"), se = (I = W.dimensions) == null ? void 0 : I.group_id, ue = typeof se == "number" ? se : void 0, be = await re.listAlertEvents({
          limit: 20,
          time_range: k.value,
          platform: V || void 0,
          group_id: ue,
          status: ""
        });
        p.value = be.filter((ke) => {
          var je, Ze;
          if (ke.rule_id !== W.rule_id) return !1;
          const Me = A(ke, "platform"), He = A(W, "platform");
          if ((Me || "") !== (He || "")) return !1;
          const tt = (je = ke.dimensions) == null ? void 0 : je.group_id, Je = (Ze = W.dimensions) == null ? void 0 : Ze.group_id;
          return (tt ?? null) === (Je ?? null);
        });
      } catch (V) {
        console.error("[OpsAlertEventsCard] Failed to load alert history", V), p.value = [];
      } finally {
        O.value = !1;
      }
    }
    function z(W) {
      const I = Date.now();
      return W === "1h" ? new Date(I + 3600 * 1e3).toISOString() : W === "24h" ? new Date(I + 1440 * 60 * 1e3).toISOString() : W === "7d" ? new Date(I + 10080 * 60 * 1e3).toISOString() : new Date(I + 3600 * 1e3).toISOString();
    }
    async function le() {
      var I, V, se;
      const W = c.value;
      if (W && !P.value) {
        P.value = !0;
        try {
          const ue = A(W, "platform"), be = (I = W.dimensions) == null ? void 0 : I.group_id, ke = typeof be == "number" ? be : null, Me = A(W, "region") || null;
          await re.createAlertSilence({
            rule_id: W.rule_id,
            platform: ue || "",
            group_id: ke ?? void 0,
            region: Me ?? void 0,
            until: z(y.value),
            reason: `silence from UI (${y.value})`
          }), s.showSuccess(o("admin.ops.alertEvents.detail.silenceSuccess"));
        } catch (ue) {
          console.error("[OpsAlertEventsCard] Failed to silence alert", ue), s.showError(((se = (V = ue == null ? void 0 : ue.response) == null ? void 0 : V.data) == null ? void 0 : se.detail) || o("admin.ops.alertEvents.detail.silenceFailed"));
        } finally {
          P.value = !1;
        }
      }
    }
    async function Le() {
      var W, I;
      if (c.value && !P.value) {
        P.value = !0;
        try {
          await re.updateAlertEventStatus(c.value.id, "manual_resolved"), s.showSuccess(o("admin.ops.alertEvents.detail.manualResolvedSuccess"));
          const V = await re.getAlertEvent(c.value.id);
          c.value = V, await R(), await m();
        } catch (V) {
          console.error("[OpsAlertEventsCard] Failed to resolve alert", V), s.showError(((I = (W = V == null ? void 0 : V.response) == null ? void 0 : W.data) == null ? void 0 : I.detail) || o("admin.ops.alertEvents.detail.manualResolvedFailed"));
        } finally {
          P.value = !1;
        }
      }
    }
    St(() => {
      R();
    }), _e([ne, Z, H, d], () => {
      S.value = [], f.value = !0, R();
    }), _e(k, () => {
      D.value && m();
    });
    function ze(W) {
      const I = String(W || "").trim().toLowerCase();
      return I === "p0" || I === "critical" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300" : I === "p1" || I === "warning" ? "bg-zo-alert-100 text-zo-alert-700 dark:bg-zo-alert-900/30 dark:text-zo-alert-300" : I === "p2" || I === "info" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" : "bg-gray-100 text-gray-700 dark:bg-dark-700 dark:text-gray-300";
    }
    function Te(W) {
      const I = String(W || "").trim().toLowerCase();
      return I === "firing" ? "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-900/30 dark:text-red-300 dark:ring-red-500/30" : I === "resolved" ? "bg-zo-signal-50 text-zo-signal-700 ring-zo-signal-600/20 dark:bg-zo-signal-900/30 dark:text-zo-signal-300 dark:ring-zo-signal-500/30" : I === "manual_resolved" ? "bg-slate-50 text-slate-700 ring-slate-600/20 dark:bg-slate-900/30 dark:text-slate-300 dark:ring-slate-500/30" : "bg-gray-50 text-gray-700 ring-gray-600/20 dark:bg-gray-900/30 dark:text-gray-300 dark:ring-gray-500/30";
    }
    function De(W) {
      const I = String(W || "").trim().toLowerCase();
      return I ? I === "firing" ? o("admin.ops.alertEvents.status.firing") : I === "resolved" ? o("admin.ops.alertEvents.status.resolved") : I === "manual_resolved" ? o("admin.ops.alertEvents.status.manualResolved") : I.toUpperCase() : "-";
    }
    const Ne = x(() => S.value.length === 0 && !r.value);
    return (W, I) => (n(), i("div", Bc, [
      e("div", Gc, [
        e("div", null, [
          e("h3", Qc, t(a(o)("admin.ops.alertEvents.title")), 1),
          e("p", Wc, t(a(o)("admin.ops.alertEvents.description")), 1)
        ]),
        e("div", Kc, [
          N(xe, {
            "model-value": ne.value,
            options: te.value,
            class: "w-[120px]",
            onChange: I[0] || (I[0] = (V) => ne.value = String(V || "24h"))
          }, null, 8, ["model-value", "options"]),
          N(xe, {
            "model-value": Z.value,
            options: me.value,
            class: "w-[88px]",
            onChange: I[1] || (I[1] = (V) => Z.value = String(V || ""))
          }, null, 8, ["model-value", "options"]),
          N(xe, {
            "model-value": H.value,
            options: q.value,
            class: "w-[110px]",
            onChange: I[2] || (I[2] = (V) => H.value = String(V || ""))
          }, null, 8, ["model-value", "options"]),
          N(xe, {
            "model-value": d.value,
            options: _.value,
            class: "w-[110px]",
            onChange: I[3] || (I[3] = (V) => d.value = String(V || ""))
          }, null, 8, ["model-value", "options"]),
          e("button", {
            class: "flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-bold text-gray-700 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
            disabled: r.value,
            onClick: R
          }, [
            (n(), i("svg", {
              class: J(["h-3.5 w-3.5", { "animate-spin": r.value }]),
              fill: "none",
              viewBox: "0 0 24 24",
              stroke: "currentColor"
            }, [...I[6] || (I[6] = [
              e("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              }, null, -1)
            ])], 2)),
            Q(" " + t(a(o)("common.refresh")), 1)
          ], 8, Jc)
        ])
      ]),
      r.value ? (n(), i("div", Zc, [
        I[7] || (I[7] = e("svg", {
          class: "h-4 w-4 animate-spin",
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
        ], -1)),
        Q(" " + t(a(o)("admin.ops.alertEvents.loading")), 1)
      ])) : Ne.value ? (n(), i("div", Yc, t(a(o)("admin.ops.alertEvents.empty")), 1)) : (n(), i("div", Xc, [
        e("div", {
          class: "max-h-[600px] overflow-y-auto",
          onScroll: j
        }, [
          a(b) ? (n(), i("table", u0, [
            e("thead", c0, [
              e("tr", null, [
                e("th", p0, t(a(o)("admin.ops.alertEvents.table.time")), 1),
                e("th", m0, t(a(o)("admin.ops.alertEvents.table.severity")), 1),
                e("th", g0, t(a(o)("admin.ops.alertEvents.table.platform")), 1),
                e("th", x0, t(a(o)("admin.ops.alertEvents.table.ruleId")), 1),
                e("th", v0, t(a(o)("admin.ops.alertEvents.table.title")), 1),
                e("th", _0, t(a(o)("admin.ops.alertEvents.table.duration")), 1),
                e("th", f0, t(a(o)("admin.ops.alertEvents.table.dimensions")), 1),
                e("th", y0, t(a(o)("admin.ops.alertEvents.table.email")), 1)
              ])
            ]),
            e("tbody", h0, [
              (n(!0), i(de, null, ge(S.value, (V) => (n(), i("tr", {
                key: V.id,
                class: "cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-700/50",
                onClick: (se) => g(V),
                title: V.title || ""
              }, [
                e("td", k0, t(a(Ke)(V.fired_at || V.created_at)), 1),
                e("td", w0, [
                  e("div", $0, [
                    e("span", {
                      class: J(["rounded-full px-2 py-1 text-[10px] font-bold", ze(String(V.severity || ""))])
                    }, t(V.severity || "-"), 3),
                    e("span", {
                      class: J(["inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold ring-1 ring-inset", Te(V.status)])
                    }, t(De(V.status)), 3)
                  ])
                ]),
                e("td", C0, t(A(V, "platform") || "-"), 1),
                e("td", S0, [
                  e("span", R0, "#" + t(V.rule_id), 1)
                ]),
                e("td", T0, [
                  e("div", D0, t(V.title || "-"), 1),
                  V.description ? (n(), i("div", E0, t(V.description), 1)) : E("", !0)
                ]),
                e("td", q0, t(X(V)), 1),
                e("td", L0, t(pe(V)), 1),
                e("td", z0, [
                  e("span", {
                    class: "inline-flex items-center justify-end gap-1.5",
                    title: V.email_sent ? a(o)("admin.ops.alertEvents.table.emailSent") : a(o)("admin.ops.alertEvents.table.emailIgnored")
                  }, [
                    V.email_sent ? (n(), ie(Oe, {
                      key: 0,
                      name: "checkCircle",
                      size: "sm",
                      class: "text-zo-signal-600 dark:text-zo-signal-400"
                    })) : (n(), ie(Oe, {
                      key: 1,
                      name: "ban",
                      size: "sm",
                      class: "text-gray-400 dark:text-gray-500"
                    })),
                    e("span", A0, t(V.email_sent ? a(o)("admin.ops.alertEvents.table.emailSent") : a(o)("admin.ops.alertEvents.table.emailIgnored")), 1)
                  ], 8, M0)
                ])
              ], 8, b0))), 128))
            ])
          ])) : (n(), i("div", e0, [
            (n(!0), i(de, null, ge(S.value, (V) => (n(), i("div", {
              key: V.id,
              class: "cursor-pointer space-y-2 p-4 hover:bg-gray-50 dark:hover:bg-dark-700/50",
              onClick: (se) => g(V)
            }, [
              e("div", s0, [
                e("span", {
                  class: J(["rounded-full px-2 py-1 text-[10px] font-bold", ze(String(V.severity || ""))])
                }, t(V.severity || "-"), 3),
                e("span", {
                  class: J(["inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold ring-1 ring-inset", Te(V.status)])
                }, t(De(V.status)), 3),
                e("span", a0, t(a(Ke)(V.fired_at || V.created_at)), 1)
              ]),
              e("div", r0, t(V.title || "-"), 1),
              V.description ? (n(), i("div", o0, t(V.description), 1)) : E("", !0),
              e("div", n0, [
                e("span", null, [
                  e("span", l0, "#" + t(V.rule_id), 1),
                  Q(" · " + t(X(V)), 1)
                ]),
                e("span", i0, [
                  V.email_sent ? (n(), ie(Oe, {
                    key: 0,
                    name: "checkCircle",
                    size: "xs",
                    class: "text-zo-signal-600 dark:text-zo-signal-400"
                  })) : (n(), ie(Oe, {
                    key: 1,
                    name: "ban",
                    size: "xs",
                    class: "text-gray-400 dark:text-gray-500"
                  })),
                  Q(" " + t(V.email_sent ? a(o)("admin.ops.alertEvents.table.emailSent") : a(o)("admin.ops.alertEvents.table.emailIgnored")), 1)
                ])
              ]),
              e("div", d0, t(pe(V)), 1)
            ], 8, t0))), 128))
          ])),
          M.value ? (n(), i("div", I0, [
            I[8] || (I[8] = e("svg", {
              class: "h-4 w-4 animate-spin",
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
            ], -1)),
            Q(" " + t(a(o)("admin.ops.alertEvents.loading")), 1)
          ])) : !f.value && S.value.length > 0 ? (n(), i("div", V0, " - ")) : E("", !0)
        ], 32)
      ])),
      N(et, {
        show: D.value,
        title: a(o)("admin.ops.alertEvents.detail.title"),
        width: "wide",
        "close-on-click-outside": !0,
        onClose: B
      }, {
        default: ve(() => {
          var V, se;
          return [
            v.value ? (n(), i("div", F0, t(a(o)("admin.ops.alertEvents.detail.loading")), 1)) : c.value ? (n(), i("div", j0, [
              e("div", P0, [
                e("div", U0, [
                  e("div", null, [
                    e("div", N0, [
                      e("span", {
                        class: J(["inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold", ze(String(c.value.severity || ""))])
                      }, t(c.value.severity || "-"), 3),
                      e("span", {
                        class: J(["inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold ring-1 ring-inset", Te(c.value.status)])
                      }, t(De(c.value.status)), 3)
                    ]),
                    e("div", H0, t(c.value.title || "-"), 1),
                    c.value.description ? (n(), i("div", B0, t(c.value.description), 1)) : E("", !0)
                  ]),
                  e("div", G0, [
                    e("div", Q0, [
                      e("span", W0, t(a(o)("admin.ops.alertEvents.detail.silence")), 1),
                      N(xe, {
                        "model-value": y.value,
                        options: ee.value,
                        class: "w-[110px]",
                        onChange: I[4] || (I[4] = (ue) => y.value = String(ue || "1h"))
                      }, null, 8, ["model-value", "options"]),
                      e("button", {
                        type: "button",
                        class: "btn btn-secondary btn-sm",
                        disabled: P.value,
                        onClick: le
                      }, [
                        N(Oe, {
                          name: "ban",
                          size: "sm"
                        }),
                        Q(" " + t(a(o)("common.apply")), 1)
                      ], 8, K0)
                    ]),
                    e("button", {
                      type: "button",
                      class: "btn btn-secondary btn-sm",
                      disabled: P.value,
                      onClick: Le
                    }, [
                      N(Oe, {
                        name: "checkCircle",
                        size: "sm"
                      }),
                      Q(" " + t(a(o)("admin.ops.alertEvents.detail.manualResolve")), 1)
                    ], 8, J0)
                  ])
                ])
              ]),
              e("div", Z0, [
                e("div", Y0, [
                  e("div", X0, t(a(o)("admin.ops.alertEvents.detail.firedAt")), 1),
                  e("div", ep, t(a(Ke)(c.value.fired_at || c.value.created_at)), 1)
                ]),
                e("div", tp, [
                  e("div", sp, t(a(o)("admin.ops.alertEvents.detail.resolvedAt")), 1),
                  e("div", ap, t(c.value.resolved_at ? a(Ke)(c.value.resolved_at) : "-"), 1)
                ]),
                e("div", rp, [
                  e("div", op, t(a(o)("admin.ops.alertEvents.detail.ruleId")), 1),
                  e("div", np, [
                    e("div", lp, "#" + t(c.value.rule_id), 1),
                    e("a", {
                      class: "inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 text-[11px] font-bold text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50 dark:bg-dark-800 dark:text-gray-200 dark:ring-dark-700 dark:hover:bg-dark-700",
                      href: `/admin/ops?open_alert_rules=1&alert_rule_id=${c.value.rule_id}`
                    }, [
                      N(Oe, {
                        name: "externalLink",
                        size: "xs"
                      }),
                      Q(" " + t(a(o)("admin.ops.alertEvents.detail.viewRule")), 1)
                    ], 8, ip),
                    e("a", {
                      class: "inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 text-[11px] font-bold text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50 dark:bg-dark-800 dark:text-gray-200 dark:ring-dark-700 dark:hover:bg-dark-700",
                      href: `/admin/ops?platform=${encodeURIComponent(A(c.value, "platform") || "")}&group_id=${((V = c.value.dimensions) == null ? void 0 : V.group_id) || ""}&error_type=request&open_error_details=1`
                    }, [
                      N(Oe, {
                        name: "externalLink",
                        size: "xs"
                      }),
                      Q(" " + t(a(o)("admin.ops.alertEvents.detail.viewLogs")), 1)
                    ], 8, dp)
                  ])
                ]),
                e("div", up, [
                  e("div", cp, t(a(o)("admin.ops.alertEvents.detail.dimensions")), 1),
                  e("div", pp, [
                    A(c.value, "platform") ? (n(), i("div", mp, "platform=" + t(A(c.value, "platform")), 1)) : E("", !0),
                    (se = c.value.dimensions) != null && se.group_id ? (n(), i("div", gp, "group_id=" + t(c.value.dimensions.group_id), 1)) : E("", !0),
                    A(c.value, "region") ? (n(), i("div", xp, "region=" + t(A(c.value, "region")), 1)) : E("", !0)
                  ])
                ])
              ]),
              e("div", vp, [
                e("div", _p, [
                  e("div", null, [
                    e("div", fp, t(a(o)("admin.ops.alertEvents.detail.historyTitle")), 1),
                    e("div", yp, t(a(o)("admin.ops.alertEvents.detail.historyHint")), 1)
                  ]),
                  N(xe, {
                    "model-value": k.value,
                    options: L.value,
                    class: "w-[140px]",
                    onChange: I[5] || (I[5] = (ue) => k.value = String(ue || "7d"))
                  }, null, 8, ["model-value", "options"])
                ]),
                O.value ? (n(), i("div", hp, t(a(o)("admin.ops.alertEvents.detail.historyLoading")), 1)) : p.value.length === 0 ? (n(), i("div", bp, t(a(o)("admin.ops.alertEvents.detail.historyEmpty")), 1)) : (n(), i("div", kp, [
                  e("table", wp, [
                    e("thead", $p, [
                      e("tr", null, [
                        e("th", Cp, t(a(o)("admin.ops.alertEvents.table.time")), 1),
                        e("th", Sp, t(a(o)("admin.ops.alertEvents.table.status")), 1),
                        e("th", Rp, t(a(o)("admin.ops.alertEvents.table.metric")), 1)
                      ])
                    ]),
                    e("tbody", Tp, [
                      (n(!0), i(de, null, ge(p.value, (ue) => (n(), i("tr", {
                        key: ue.id,
                        class: "hover:bg-gray-50 dark:hover:bg-dark-700/50"
                      }, [
                        e("td", Dp, t(a(Ke)(ue.fired_at || ue.created_at)), 1),
                        e("td", Ep, [
                          e("span", {
                            class: J(["inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold ring-1 ring-inset", Te(ue.status)])
                          }, t(De(ue.status)), 3)
                        ]),
                        e("td", qp, [
                          typeof ue.metric_value == "number" && typeof ue.threshold_value == "number" ? (n(), i("span", Lp, t(ue.metric_value.toFixed(2)) + " / " + t(ue.threshold_value.toFixed(2)), 1)) : (n(), i("span", zp, "-"))
                        ])
                      ]))), 128))
                    ])
                  ])
                ]))
              ])
            ])) : (n(), i("div", O0, t(a(o)("admin.ops.alertEvents.detail.empty")), 1))
          ];
        }),
        _: 1
      }, 8, ["show", "title"])
    ]));
  }
}), Ap = { class: "card p-4 md:p-5" }, Ip = { class: "mb-4 flex flex-wrap items-center justify-between gap-3" }, Vp = { class: "text-sm font-bold text-gray-900 dark:text-white" }, Fp = { class: "flex flex-wrap items-center gap-2" }, Op = { class: "w-36" }, jp = { class: "w-36" }, Pp = {
  key: 0,
  class: "w-28"
}, Up = { class: "w-24" }, Np = ["disabled"], Hp = ["disabled"], Bp = { class: "text-xs text-gray-500 dark:text-gray-400" }, Gp = {
  key: 0,
  class: "mb-4 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600 dark:bg-red-900/20 dark:text-red-400"
}, Qp = {
  key: 1,
  class: "py-8 text-center text-sm text-gray-500 dark:text-gray-400"
}, Wp = {
  key: 3,
  class: "space-y-3"
}, Kp = { class: "overflow-hidden rounded-xl border border-gray-200 dark:border-dark-700" }, Jp = { class: "max-h-[420px] overflow-auto" }, Zp = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-dark-800"
}, Yp = { class: "break-all text-xs font-medium text-gray-900 dark:text-gray-100" }, Xp = { class: "grid grid-cols-2 gap-x-3 gap-y-1 text-xs" }, em = { class: "flex items-baseline justify-between gap-2" }, tm = { class: "text-gray-500 dark:text-gray-400" }, sm = { class: "text-gray-700 dark:text-gray-200" }, am = { class: "flex items-baseline justify-between gap-2" }, rm = { class: "text-gray-500 dark:text-gray-400" }, om = { class: "text-gray-700 dark:text-gray-200" }, nm = { class: "flex items-baseline justify-between gap-2" }, lm = { class: "text-gray-500 dark:text-gray-400" }, im = { class: "text-gray-700 dark:text-gray-200" }, dm = { class: "flex items-baseline justify-between gap-2" }, um = { class: "text-gray-500 dark:text-gray-400" }, cm = { class: "text-gray-700 dark:text-gray-200" }, pm = { class: "flex items-baseline justify-between gap-2" }, mm = { class: "text-gray-500 dark:text-gray-400" }, gm = { class: "text-gray-700 dark:text-gray-200" }, xm = { class: "flex items-baseline justify-between gap-2" }, vm = { class: "text-gray-500 dark:text-gray-400" }, _m = { class: "text-gray-700 dark:text-gray-200" }, fm = {
  key: 1,
  class: "min-w-full text-left text-xs md:text-sm"
}, ym = { class: "sticky top-0 z-10 bg-white dark:bg-dark-800" }, hm = { class: "border-b border-gray-200 text-gray-500 dark:border-dark-700 dark:text-gray-400" }, bm = { class: "px-2 py-2 font-semibold" }, km = { class: "px-2 py-2 font-semibold" }, wm = { class: "px-2 py-2 font-semibold" }, $m = { class: "px-2 py-2 font-semibold" }, Cm = { class: "px-2 py-2 font-semibold" }, Sm = { class: "px-2 py-2 font-semibold" }, Rm = { class: "px-2 py-2 font-semibold" }, Tm = { class: "px-2 py-2 font-medium" }, Dm = { class: "px-2 py-2" }, Em = { class: "px-2 py-2" }, qm = { class: "px-2 py-2" }, Lm = { class: "px-2 py-2" }, zm = { class: "px-2 py-2" }, Mm = { class: "px-2 py-2" }, Am = {
  key: 0,
  class: "mt-3 text-xs text-gray-500 dark:text-gray-400"
}, Im = /* @__PURE__ */ ye({
  __name: "OpsOpenAITokenStatsCard",
  props: {
    platformFilter: { default: "" },
    groupIdFilter: { default: null },
    refreshToken: {}
  },
  setup(h) {
    const o = h, { t: s } = he(), b = Et("(min-width: 768px)"), r = C(!1), M = C(""), S = C(null), f = C("30d"), $ = C("topn"), D = C(20), c = C(1), v = C(20), P = x(() => {
      var d;
      return ((d = S.value) == null ? void 0 : d.items) ?? [];
    }), O = x(() => {
      var d;
      return ((d = S.value) == null ? void 0 : d.total) ?? 0;
    }), p = x(() => {
      if ($.value !== "pagination") return 1;
      const d = v.value > 0 ? v.value : 20;
      return Math.max(1, Math.ceil(O.value / d));
    }), k = x(() => [
      { value: "30m", label: s("admin.ops.timeRange.30m") },
      { value: "1h", label: s("admin.ops.timeRange.1h") },
      { value: "1d", label: s("admin.ops.timeRange.1d") },
      { value: "15d", label: s("admin.ops.timeRange.15d") },
      { value: "30d", label: s("admin.ops.timeRange.30d") }
    ]), L = x(() => [
      { value: "topn", label: s("admin.ops.openaiTokenStats.viewModeTopN") },
      { value: "pagination", label: s("admin.ops.openaiTokenStats.viewModePagination") }
    ]), y = x(() => [
      { value: 10, label: "Top 10" },
      { value: 20, label: "Top 20" },
      { value: 50, label: "Top 50" },
      { value: 100, label: "Top 100" }
    ]), ee = x(() => [
      { value: 10, label: "10" },
      { value: 20, label: "20" },
      { value: 50, label: "50" },
      { value: 100, label: "100" }
    ]);
    function ne(d) {
      return typeof d != "number" || !Number.isFinite(d) ? "-" : d.toFixed(2);
    }
    function te(d) {
      return typeof d != "number" || !Number.isFinite(d) ? "-" : Ue(Math.round(d));
    }
    function Z() {
      const d = {
        time_range: f.value,
        platform: o.platformFilter || void 0,
        group_id: typeof o.groupIdFilter == "number" && o.groupIdFilter > 0 ? o.groupIdFilter : void 0
      };
      return $.value === "topn" ? d.top_n = D.value : (d.page = c.value, d.page_size = v.value), d;
    }
    async function me() {
      r.value = !0, M.value = "";
      try {
        S.value = await re.getOpenAITokenStats(Z()), $.value === "pagination" && c.value > p.value && (c.value = p.value, S.value = await re.getOpenAITokenStats(Z()));
      } catch (d) {
        console.error("[OpsOpenAITokenStatsCard] Failed to load data", d), S.value = null, M.value = (d == null ? void 0 : d.message) || s("admin.ops.openaiTokenStats.failedToLoad");
      } finally {
        r.value = !1;
      }
    }
    _e(
      () => ({
        timeRange: f.value,
        viewMode: $.value,
        topN: D.value,
        page: c.value,
        pageSize: v.value,
        platform: o.platformFilter,
        groupId: o.groupIdFilter,
        refreshToken: o.refreshToken
      }),
      (d, _) => {
        const F = !_ || d.timeRange !== _.timeRange || d.viewMode !== _.viewMode || d.pageSize !== _.pageSize || d.platform !== _.platform || d.groupId !== _.groupId;
        if (d.viewMode === "pagination" && F && d.page !== 1) {
          c.value = 1;
          return;
        }
        me();
      },
      { immediate: !0 }
    );
    function H() {
      $.value === "pagination" && c.value > 1 && (c.value -= 1);
    }
    function q() {
      $.value === "pagination" && c.value < p.value && (c.value += 1);
    }
    return (d, _) => (n(), i("section", Ap, [
      e("div", Ip, [
        e("h3", Vp, t(a(s)("admin.ops.openaiTokenStats.title")), 1),
        e("div", Fp, [
          e("div", Op, [
            N(xe, {
              modelValue: f.value,
              "onUpdate:modelValue": _[0] || (_[0] = (F) => f.value = F),
              options: k.value
            }, null, 8, ["modelValue", "options"])
          ]),
          e("div", jp, [
            N(xe, {
              modelValue: $.value,
              "onUpdate:modelValue": _[1] || (_[1] = (F) => $.value = F),
              options: L.value
            }, null, 8, ["modelValue", "options"])
          ]),
          $.value === "topn" ? (n(), i("div", Pp, [
            N(xe, {
              modelValue: D.value,
              "onUpdate:modelValue": _[2] || (_[2] = (F) => D.value = F),
              options: y.value
            }, null, 8, ["modelValue", "options"])
          ])) : (n(), i(de, { key: 1 }, [
            e("div", Up, [
              N(xe, {
                modelValue: v.value,
                "onUpdate:modelValue": _[3] || (_[3] = (F) => v.value = F),
                options: ee.value
              }, null, 8, ["modelValue", "options"])
            ]),
            e("button", {
              class: "btn btn-secondary btn-sm",
              disabled: r.value || c.value <= 1,
              onClick: H
            }, t(a(s)("admin.ops.openaiTokenStats.prevPage")), 9, Np),
            e("button", {
              class: "btn btn-secondary btn-sm",
              disabled: r.value || c.value >= p.value,
              onClick: q
            }, t(a(s)("admin.ops.openaiTokenStats.nextPage")), 9, Hp),
            e("span", Bp, t(a(s)("admin.ops.openaiTokenStats.pageInfo", { page: c.value, total: p.value })), 1)
          ], 64))
        ])
      ]),
      M.value ? (n(), i("div", Gp, t(M.value), 1)) : E("", !0),
      r.value ? (n(), i("div", Qp, t(a(s)("admin.ops.loadingText")), 1)) : P.value.length === 0 ? (n(), ie(lt, {
        key: 2,
        title: a(s)("common.noData"),
        description: a(s)("admin.ops.openaiTokenStats.empty")
      }, null, 8, ["title", "description"])) : (n(), i("div", Wp, [
        e("div", Kp, [
          e("div", Jp, [
            a(b) ? (n(), i("table", fm, [
              e("thead", ym, [
                e("tr", hm, [
                  e("th", bm, t(a(s)("admin.ops.openaiTokenStats.table.model")), 1),
                  e("th", km, t(a(s)("admin.ops.openaiTokenStats.table.requestCount")), 1),
                  e("th", wm, t(a(s)("admin.ops.openaiTokenStats.table.avgTokensPerSec")), 1),
                  e("th", $m, t(a(s)("admin.ops.openaiTokenStats.table.avgFirstTokenMs")), 1),
                  e("th", Cm, t(a(s)("admin.ops.openaiTokenStats.table.totalOutputTokens")), 1),
                  e("th", Sm, t(a(s)("admin.ops.openaiTokenStats.table.avgDurationMs")), 1),
                  e("th", Rm, t(a(s)("admin.ops.openaiTokenStats.table.requestsWithFirstToken")), 1)
                ])
              ]),
              e("tbody", null, [
                (n(!0), i(de, null, ge(P.value, (F) => (n(), i("tr", {
                  key: F.model,
                  class: "border-b border-gray-100 text-gray-700 last:border-b-0 dark:border-dark-800 dark:text-gray-200"
                }, [
                  e("td", Tm, t(F.model), 1),
                  e("td", Dm, t(te(F.request_count)), 1),
                  e("td", Em, t(ne(F.avg_tokens_per_sec)), 1),
                  e("td", qm, t(ne(F.avg_first_token_ms)), 1),
                  e("td", Lm, t(te(F.total_output_tokens)), 1),
                  e("td", zm, t(te(F.avg_duration_ms)), 1),
                  e("td", Mm, t(te(F.requests_with_first_token)), 1)
                ]))), 128))
              ])
            ])) : (n(), i("div", Zp, [
              (n(!0), i(de, null, ge(P.value, (F) => (n(), i("div", {
                key: F.model,
                class: "space-y-2 p-3"
              }, [
                e("div", Yp, t(F.model), 1),
                e("div", Xp, [
                  e("div", em, [
                    e("span", tm, t(a(s)("admin.ops.openaiTokenStats.table.requestCount")), 1),
                    e("span", sm, t(te(F.request_count)), 1)
                  ]),
                  e("div", am, [
                    e("span", rm, t(a(s)("admin.ops.openaiTokenStats.table.avgTokensPerSec")), 1),
                    e("span", om, t(ne(F.avg_tokens_per_sec)), 1)
                  ]),
                  e("div", nm, [
                    e("span", lm, t(a(s)("admin.ops.openaiTokenStats.table.avgFirstTokenMs")), 1),
                    e("span", im, t(ne(F.avg_first_token_ms)), 1)
                  ]),
                  e("div", dm, [
                    e("span", um, t(a(s)("admin.ops.openaiTokenStats.table.totalOutputTokens")), 1),
                    e("span", cm, t(te(F.total_output_tokens)), 1)
                  ]),
                  e("div", pm, [
                    e("span", mm, t(a(s)("admin.ops.openaiTokenStats.table.avgDurationMs")), 1),
                    e("span", gm, t(te(F.avg_duration_ms)), 1)
                  ]),
                  e("div", xm, [
                    e("span", vm, t(a(s)("admin.ops.openaiTokenStats.table.requestsWithFirstToken")), 1),
                    e("span", _m, t(te(F.requests_with_first_token)), 1)
                  ])
                ])
              ]))), 128))
            ]))
          ])
        ]),
        $.value === "topn" ? (n(), i("div", Am, t(a(s)("admin.ops.openaiTokenStats.totalModels", { total: O.value })), 1)) : E("", !0)
      ]))
    ]));
  }
}), Vm = { class: "rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-dark-700 dark:bg-dark-900/60" }, Fm = { class: "mb-4 flex flex-wrap items-center justify-between gap-3" }, Om = { class: "text-sm font-bold text-gray-900 dark:text-white" }, jm = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, Pm = { class: "flex flex-wrap items-center gap-2 text-xs" }, Um = { class: "rounded-md bg-gray-100 px-2 py-1 text-gray-700 dark:bg-dark-700 dark:text-gray-200" }, Nm = { class: "rounded-md bg-gray-100 px-2 py-1 text-gray-700 dark:bg-dark-700 dark:text-gray-200" }, Hm = { class: "rounded-md bg-zo-alert-100 px-2 py-1 text-zo-alert-700 dark:bg-zo-alert-900/30 dark:text-zo-alert-300" }, Bm = { class: "rounded-md bg-red-100 px-2 py-1 text-red-700 dark:bg-red-900/30 dark:text-red-300" }, Gm = { class: "mb-4 rounded-xl border border-gray-200 bg-gray-50 p-3 dark:border-dark-700 dark:bg-dark-800/70" }, Qm = { class: "mb-2 flex items-center justify-between" }, Wm = { class: "text-xs font-semibold text-gray-700 dark:text-gray-200" }, Km = {
  key: 0,
  class: "text-xs text-gray-500"
}, Jm = { class: "grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-6" }, Zm = { class: "text-xs text-gray-600 dark:text-gray-300" }, Ym = { class: "text-xs text-gray-600 dark:text-gray-300" }, Xm = { class: "text-xs text-gray-600 dark:text-gray-300" }, eg = { class: "text-xs text-gray-600 dark:text-gray-300" }, tg = { class: "text-xs text-gray-600 dark:text-gray-300" }, sg = { class: "mt-1 block text-[11px] text-gray-500 dark:text-gray-400" }, ag = { class: "md:col-span-2 xl:col-span-6" }, rg = { class: "grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end" }, og = { class: "flex flex-wrap items-center gap-x-4 gap-y-2" }, ng = { class: "inline-flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300" }, lg = { class: "inline-flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300" }, ig = { class: "inline-flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300" }, dg = { class: "flex flex-wrap items-center gap-2 lg:justify-end" }, ug = ["disabled"], cg = ["disabled"], pg = { class: "mt-2 text-xs text-gray-500 dark:text-gray-400" }, mg = {
  key: 0,
  class: "mt-2 text-xs text-red-600 dark:text-red-400"
}, gg = { class: "mb-4 grid grid-cols-1 gap-3 md:grid-cols-5" }, xg = { class: "text-xs text-gray-600 dark:text-gray-300" }, vg = { class: "text-xs text-gray-600 dark:text-gray-300" }, _g = { class: "text-xs text-gray-600 dark:text-gray-300" }, fg = { class: "text-xs text-gray-600 dark:text-gray-300" }, yg = { class: "text-xs text-gray-600 dark:text-gray-300" }, hg = ["placeholder"], bg = { class: "text-xs text-gray-600 dark:text-gray-300" }, kg = { class: "text-xs text-gray-600 dark:text-gray-300" }, wg = { class: "text-xs text-gray-600 dark:text-gray-300" }, $g = { class: "text-xs text-gray-600 dark:text-gray-300" }, Cg = { class: "text-xs text-gray-600 dark:text-gray-300" }, Sg = { class: "text-xs text-gray-600 dark:text-gray-300" }, Rg = { class: "text-xs text-gray-600 dark:text-gray-300" }, Tg = { class: "text-xs text-gray-600 dark:text-gray-300" }, Dg = { class: "text-xs text-gray-600 dark:text-gray-300" }, Eg = ["placeholder"], qg = { class: "mb-3 flex flex-wrap gap-2" }, Lg = { class: "overflow-hidden rounded-xl border border-gray-200 dark:border-dark-700" }, zg = {
  key: 0,
  class: "px-4 py-8 text-center text-sm text-gray-500"
}, Mg = {
  key: 1,
  class: "px-4 py-8 text-center text-sm text-gray-500"
}, Ag = {
  key: 2,
  class: "divide-y divide-gray-100 dark:divide-dark-800"
}, Ig = { class: "flex items-center justify-between gap-2" }, Vg = { class: "text-xs text-gray-500 dark:text-gray-400" }, Fg = ["title"], Og = { class: "whitespace-normal break-all text-xs text-gray-700 dark:text-gray-300" }, jg = {
  key: 3,
  class: "overflow-auto"
}, Pg = { class: "min-w-full table-fixed divide-y divide-gray-200 dark:divide-dark-700" }, Ug = { class: "bg-gray-50 dark:bg-dark-900" }, Ng = { class: "w-[170px] px-3 py-2 text-left text-[11px] font-semibold text-gray-500" }, Hg = { class: "w-[160px] px-3 py-2 text-left text-[11px] font-semibold text-gray-500" }, Bg = { class: "w-[80px] px-3 py-2 text-left text-[11px] font-semibold text-gray-500" }, Gg = { class: "px-3 py-2 text-left text-[11px] font-semibold text-gray-500" }, Qg = { class: "divide-y divide-gray-100 dark:divide-dark-800" }, Wg = { class: "px-3 py-2 text-xs text-gray-700 dark:text-gray-300" }, Kg = { class: "px-3 py-2 text-xs text-gray-700 dark:text-gray-300" }, Jg = ["title"], Zg = { class: "px-3 py-2 text-xs" }, Yg = { class: "px-3 py-2 text-xs text-gray-700 dark:text-gray-300 whitespace-normal break-all" }, Xg = /* @__PURE__ */ ye({
  __name: "OpsSystemLogTable",
  props: {
    platformFilter: { default: "" },
    refreshToken: { default: 0 }
  },
  setup(h) {
    const o = nt(), { t: s } = he(), b = Et("(min-width: 768px)"), r = h, M = C(!1), S = C([]), f = C(0), $ = C(1), D = C(20), c = C({
      queue_depth: 0,
      queue_capacity: 0,
      dropped_count: 0,
      write_failed_count: 0,
      written_count: 0,
      avg_write_delay_ms: 0
    }), v = C(!1), P = C(!1), O = Bt({
      level: "info",
      persist_access_logs: !1,
      enable_sampling: !1,
      sampling_initial: 100,
      sampling_thereafter: 100,
      caller: !0,
      stacktrace_level: "error",
      retention_days: 30
    }), p = Bt({
      time_range: "1h",
      start_time: "",
      end_time: "",
      host: "",
      level: "",
      component: "",
      request_id: "",
      client_request_id: "",
      user_id: "",
      api_key_id: "",
      account_id: "",
      platform: "",
      model: "",
      q: ""
    }), k = [
      { value: "debug", label: "debug" },
      { value: "info", label: "info" },
      { value: "warn", label: "warn" },
      { value: "error", label: "error" }
    ], L = [
      { value: "none", label: "none" },
      { value: "error", label: "error" },
      { value: "fatal", label: "fatal" }
    ], y = [
      { value: "5m", label: "5m" },
      { value: "30m", label: "30m" },
      { value: "1h", label: "1h" },
      { value: "6h", label: "6h" },
      { value: "24h", label: "24h" },
      { value: "7d", label: "7d" },
      { value: "30d", label: "30d" }
    ], ee = x(() => [
      { value: "", label: s("admin.ops.systemLogs.all") },
      { value: "debug", label: "debug" },
      { value: "info", label: "info" },
      { value: "warn", label: "warn" },
      { value: "error", label: "error" }
    ]), ne = (g) => {
      const m = String(g || "").toLowerCase();
      return m === "error" || m === "fatal" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300" : m === "warn" || m === "warning" ? "bg-zo-alert-100 text-zo-alert-700 dark:bg-zo-alert-900/30 dark:text-zo-alert-300" : m === "debug" ? "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
    }, te = (g) => {
      if (!g) return "-";
      const m = new Date(g);
      return Number.isNaN(m.getTime()) ? g : m.toLocaleString();
    }, Z = (g, m) => {
      if (!g) return "";
      const z = g[m];
      return z == null ? "" : typeof z == "string" ? z.trim() : typeof z == "number" || typeof z == "boolean" ? String(z) : "";
    }, me = (g) => {
      const m = [], z = String(g.message || "").trim();
      z && m.push(z);
      const le = g.extra || {}, Le = Z(le, "status_code"), ze = Z(le, "latency_ms"), Te = Z(le, "method"), De = Z(le, "path"), Ne = Z(le, "client_ip"), W = Z(le, "protocol"), I = [];
      Le && I.push(`status=${Le}`), ze && I.push(`latency_ms=${ze}`), Te && I.push(`method=${Te}`), De && I.push(`path=${De}`), Ne && I.push(`ip=${Ne}`), W && I.push(`proto=${W}`), I.length > 0 && m.push(I.join(" "));
      const V = [];
      g.request_id && V.push(`req=${g.request_id}`), g.client_request_id && V.push(`client_req=${g.client_request_id}`), g.user_id != null && V.push(`user=${g.user_id}`), g.api_key_id != null && V.push(`key=${g.api_key_id}`), g.account_id != null && V.push(`acc=${g.account_id}`), g.platform && V.push(`platform=${g.platform}`), g.model && V.push(`model=${g.model}`), V.length > 0 && m.push(V.join(" "));
      const se = Z(le, "errors");
      se && m.push(`errors=${se}`);
      const ue = Z(le, "err") || Z(le, "error");
      return ue && m.push(`error=${ue}`), m.join("  ");
    }, H = (g) => {
      if (!g) return;
      const m = new Date(g);
      if (!Number.isNaN(m.getTime()))
        return m.toISOString();
    }, q = () => {
      const g = {
        page: $.value,
        page_size: D.value,
        time_range: p.time_range
      };
      if (p.time_range === "30d" && (g.time_range = "30d"), p.start_time && (g.start_time = H(p.start_time)), p.end_time && (g.end_time = H(p.end_time)), p.host.trim() && (g.host = p.host.trim()), p.level.trim() && (g.level = p.level.trim()), p.component.trim() && (g.component = p.component.trim()), p.request_id.trim() && (g.request_id = p.request_id.trim()), p.client_request_id.trim() && (g.client_request_id = p.client_request_id.trim()), p.user_id.trim()) {
        const m = Number.parseInt(p.user_id.trim(), 10);
        Number.isFinite(m) && m > 0 && (g.user_id = m);
      }
      if (p.api_key_id.trim()) {
        const m = Number.parseInt(p.api_key_id.trim(), 10);
        Number.isFinite(m) && m > 0 && (g.api_key_id = m);
      }
      if (p.account_id.trim()) {
        const m = Number.parseInt(p.account_id.trim(), 10);
        Number.isFinite(m) && m > 0 && (g.account_id = m);
      }
      return p.platform.trim() && (g.platform = p.platform.trim()), p.model.trim() && (g.model = p.model.trim()), p.q.trim() && (g.q = p.q.trim()), g;
    }, d = async () => {
      var g, m;
      M.value = !0;
      try {
        const z = await re.listSystemLogs(q());
        S.value = z.items || [], f.value = z.total || 0;
      } catch (z) {
        console.error("[OpsSystemLogTable] Failed to fetch logs", z), o.showError(((m = (g = z == null ? void 0 : z.response) == null ? void 0 : g.data) == null ? void 0 : m.detail) || s("admin.ops.systemLogs.loadFailed"));
      } finally {
        M.value = !1;
      }
    }, _ = async () => {
      try {
        c.value = await re.getSystemLogSinkHealth();
      } catch {
      }
    }, F = async () => {
      v.value = !0;
      try {
        const g = await re.getRuntimeLogConfig();
        O.level = g.level, O.persist_access_logs = g.persist_access_logs, O.enable_sampling = g.enable_sampling, O.sampling_initial = g.sampling_initial, O.sampling_thereafter = g.sampling_thereafter, O.caller = g.caller, O.stacktrace_level = g.stacktrace_level, O.retention_days = g.retention_days;
      } catch (g) {
        console.error("[OpsSystemLogTable] Failed to load runtime log config", g);
      } finally {
        v.value = !1;
      }
    }, R = async () => {
      var g, m;
      P.value = !0;
      try {
        const z = await re.updateRuntimeLogConfig({ ...O });
        O.level = z.level, O.persist_access_logs = z.persist_access_logs, O.enable_sampling = z.enable_sampling, O.sampling_initial = z.sampling_initial, O.sampling_thereafter = z.sampling_thereafter, O.caller = z.caller, O.stacktrace_level = z.stacktrace_level, O.retention_days = z.retention_days, o.showSuccess(s("admin.ops.systemLogs.runtimeConfigActive"));
      } catch (z) {
        console.error("[OpsSystemLogTable] Failed to save runtime log config", z), o.showError(((m = (g = z == null ? void 0 : z.response) == null ? void 0 : g.data) == null ? void 0 : m.detail) || s("admin.ops.systemLogs.runtimeConfigSaveFailed"));
      } finally {
        P.value = !1;
      }
    }, T = async () => {
      var m, z;
      if (window.confirm(s("admin.ops.systemLogs.resetRuntimeConfigConfirm"))) {
        P.value = !0;
        try {
          const le = await re.resetRuntimeLogConfig();
          O.level = le.level, O.persist_access_logs = le.persist_access_logs, O.enable_sampling = le.enable_sampling, O.sampling_initial = le.sampling_initial, O.sampling_thereafter = le.sampling_thereafter, O.caller = le.caller, O.stacktrace_level = le.stacktrace_level, O.retention_days = le.retention_days, o.showSuccess(s("admin.ops.systemLogs.runtimeConfigReset")), await _();
        } catch (le) {
          console.error("[OpsSystemLogTable] Failed to reset runtime log config", le), o.showError(((z = (m = le == null ? void 0 : le.response) == null ? void 0 : m.data) == null ? void 0 : z.detail) || s("admin.ops.systemLogs.runtimeConfigResetFailed"));
        } finally {
          P.value = !1;
        }
      }
    }, j = async () => {
      if (window.confirm(s("admin.ops.systemLogs.cleanupConfirm")))
        try {
          const m = {
            start_time: H(p.start_time),
            end_time: H(p.end_time),
            host: p.host.trim() || void 0,
            level: p.level.trim() || void 0,
            component: p.component.trim() || void 0,
            request_id: p.request_id.trim() || void 0,
            client_request_id: p.client_request_id.trim() || void 0,
            user_id: p.user_id.trim() ? Number.parseInt(p.user_id.trim(), 10) : void 0,
            api_key_id: p.api_key_id.trim() ? Number.parseInt(p.api_key_id.trim(), 10) : void 0,
            account_id: p.account_id.trim() ? Number.parseInt(p.account_id.trim(), 10) : void 0,
            platform: p.platform.trim() || void 0,
            model: p.model.trim() || void 0,
            q: p.q.trim() || void 0
          }, z = await re.cleanupSystemLogs(m);
          o.showSuccess(s("admin.ops.systemLogs.cleanupSuccess", { count: z.deleted || 0 })), $.value = 1, await Promise.all([d(), _()]);
        } catch (m) {
          console.error("[OpsSystemLogTable] Failed to cleanup logs", m), o.showError(
            Ns(m, s("admin.ops.systemLogs.cleanupFailed"), {
              OPS_SYSTEM_LOG_CLEANUP_FILTER_REQUIRED: s("admin.ops.systemLogs.cleanupFilterRequired")
            })
          );
        }
    }, A = () => {
      p.time_range = "1h", p.start_time = "", p.end_time = "", p.host = "", p.level = "", p.component = "", p.request_id = "", p.client_request_id = "", p.user_id = "", p.api_key_id = "", p.account_id = "", p.platform = r.platformFilter || "", p.model = "", p.q = "", $.value = 1, d();
    };
    _e(() => r.platformFilter, (g) => {
      g && !p.platform && (p.platform = g, $.value = 1, d());
    }), _e(() => r.refreshToken, () => {
      d(), _();
    });
    const G = (g) => {
      $.value = g, d();
    }, X = (g) => {
      D.value = g, $.value = 1, d();
    }, pe = () => {
      $.value = 1, d();
    }, B = x(() => S.value.length > 0);
    return St(async () => {
      r.platformFilter && (p.platform = r.platformFilter), await Promise.all([d(), _(), F()]);
    }), (g, m) => (n(), i("section", Vm, [
      e("div", Fm, [
        e("div", null, [
          e("h3", Om, t(a(s)("admin.ops.systemLogs.title")), 1),
          e("p", jm, t(a(s)("admin.ops.systemLogs.description")), 1)
        ]),
        e("div", Pm, [
          e("span", Um, t(a(s)("admin.ops.systemLogs.queue")) + " " + t(c.value.queue_depth) + "/" + t(c.value.queue_capacity), 1),
          e("span", Nm, t(a(s)("admin.ops.systemLogs.written")) + " " + t(c.value.written_count), 1),
          e("span", Hm, t(a(s)("admin.ops.systemLogs.dropped")) + " " + t(c.value.dropped_count), 1),
          e("span", Bm, t(a(s)("admin.ops.systemLogs.failed")) + " " + t(c.value.write_failed_count), 1)
        ])
      ]),
      e("div", Gm, [
        e("div", Qm, [
          e("div", Wm, t(a(s)("admin.ops.systemLogs.runtimeConfig")), 1),
          v.value ? (n(), i("span", Km, t(a(s)("common.loading")), 1)) : E("", !0)
        ]),
        e("div", Jm, [
          e("label", Zm, [
            Q(t(a(s)("admin.ops.systemLogs.level")) + " ", 1),
            N(xe, {
              modelValue: O.level,
              "onUpdate:modelValue": m[0] || (m[0] = (z) => O.level = z),
              class: "mt-1",
              options: k
            }, null, 8, ["modelValue"])
          ]),
          e("label", Ym, [
            Q(t(a(s)("admin.ops.systemLogs.stacktraceThreshold")) + " ", 1),
            N(xe, {
              modelValue: O.stacktrace_level,
              "onUpdate:modelValue": m[1] || (m[1] = (z) => O.stacktrace_level = z),
              class: "mt-1",
              options: L
            }, null, 8, ["modelValue"])
          ]),
          e("label", Xm, [
            Q(t(a(s)("admin.ops.systemLogs.samplingInitial")) + " ", 1),
            oe(e("input", {
              "onUpdate:modelValue": m[2] || (m[2] = (z) => O.sampling_initial = z),
              type: "number",
              min: "1",
              class: "input mt-1"
            }, null, 512), [
              [
                ce,
                O.sampling_initial,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          e("label", eg, [
            Q(t(a(s)("admin.ops.systemLogs.samplingThereafter")) + " ", 1),
            oe(e("input", {
              "onUpdate:modelValue": m[3] || (m[3] = (z) => O.sampling_thereafter = z),
              type: "number",
              min: "1",
              class: "input mt-1"
            }, null, 512), [
              [
                ce,
                O.sampling_thereafter,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          e("label", tg, [
            Q(t(a(s)("admin.ops.systemLogs.retentionDays")) + " ", 1),
            oe(e("input", {
              "onUpdate:modelValue": m[4] || (m[4] = (z) => O.retention_days = z),
              type: "number",
              min: "1",
              max: "3650",
              class: "input mt-1"
            }, null, 512), [
              [
                ce,
                O.retention_days,
                void 0,
                { number: !0 }
              ]
            ]),
            e("span", sg, t(a(s)("admin.ops.systemLogs.retentionDaysHint")), 1)
          ]),
          e("div", ag, [
            e("div", rg, [
              e("div", og, [
                e("label", ng, [
                  oe(e("input", {
                    "onUpdate:modelValue": m[5] || (m[5] = (z) => O.caller = z),
                    type: "checkbox"
                  }, null, 512), [
                    [$t, O.caller]
                  ]),
                  Q(" " + t(a(s)("admin.ops.systemLogs.caller")), 1)
                ]),
                e("label", lg, [
                  oe(e("input", {
                    "onUpdate:modelValue": m[6] || (m[6] = (z) => O.enable_sampling = z),
                    type: "checkbox"
                  }, null, 512), [
                    [$t, O.enable_sampling]
                  ]),
                  Q(" " + t(a(s)("admin.ops.systemLogs.sampling")), 1)
                ]),
                e("label", ig, [
                  oe(e("input", {
                    "onUpdate:modelValue": m[7] || (m[7] = (z) => O.persist_access_logs = z),
                    type: "checkbox"
                  }, null, 512), [
                    [$t, O.persist_access_logs]
                  ]),
                  Q(" " + t(a(s)("admin.ops.systemLogs.persistAccessLogs")), 1)
                ])
              ]),
              e("div", dg, [
                e("button", {
                  type: "button",
                  class: "btn btn-primary btn-sm",
                  disabled: P.value,
                  onClick: R
                }, t(P.value ? a(s)("common.saving") : a(s)("admin.ops.systemLogs.saveAndApply")), 9, ug),
                e("button", {
                  type: "button",
                  class: "btn btn-secondary btn-sm",
                  disabled: P.value,
                  onClick: T
                }, t(a(s)("admin.ops.systemLogs.resetDefaults")), 9, cg)
              ])
            ])
          ])
        ]),
        e("p", pg, t(a(s)("admin.ops.systemLogs.persistAccessLogsHint")), 1),
        c.value.last_error ? (n(), i("p", mg, t(a(s)("admin.ops.systemLogs.latestWriteError")) + " " + t(c.value.last_error), 1)) : E("", !0)
      ]),
      e("div", gg, [
        e("label", xg, [
          Q(t(a(s)("admin.ops.systemLogs.timeRange")) + " ", 1),
          N(xe, {
            modelValue: p.time_range,
            "onUpdate:modelValue": m[8] || (m[8] = (z) => p.time_range = z),
            class: "mt-1",
            options: y
          }, null, 8, ["modelValue"])
        ]),
        e("label", vg, [
          Q(t(a(s)("admin.ops.systemLogs.startTime")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[9] || (m[9] = (z) => p.start_time = z),
            type: "datetime-local",
            class: "input mt-1"
          }, null, 512), [
            [ce, p.start_time]
          ])
        ]),
        e("label", _g, [
          Q(t(a(s)("admin.ops.systemLogs.endTime")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[10] || (m[10] = (z) => p.end_time = z),
            type: "datetime-local",
            class: "input mt-1"
          }, null, 512), [
            [ce, p.end_time]
          ])
        ]),
        e("label", fg, [
          Q(t(a(s)("admin.ops.systemLogs.level")) + " ", 1),
          N(xe, {
            modelValue: p.level,
            "onUpdate:modelValue": m[11] || (m[11] = (z) => p.level = z),
            class: "mt-1",
            options: ee.value
          }, null, 8, ["modelValue", "options"])
        ]),
        e("label", yg, [
          Q(t(a(s)("admin.ops.systemLogs.component")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[12] || (m[12] = (z) => p.component = z),
            type: "text",
            class: "input mt-1",
            placeholder: a(s)("admin.ops.systemLogs.componentPlaceholder")
          }, null, 8, hg), [
            [ce, p.component]
          ])
        ]),
        e("label", bg, [
          Q(t(a(s)("admin.ops.systemLogs.host")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[13] || (m[13] = (z) => p.host = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ce, p.host]
          ])
        ]),
        e("label", kg, [
          m[22] || (m[22] = Q(" request_id ", -1)),
          oe(e("input", {
            "onUpdate:modelValue": m[14] || (m[14] = (z) => p.request_id = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ce, p.request_id]
          ])
        ]),
        e("label", wg, [
          m[23] || (m[23] = Q(" client_request_id ", -1)),
          oe(e("input", {
            "onUpdate:modelValue": m[15] || (m[15] = (z) => p.client_request_id = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ce, p.client_request_id]
          ])
        ]),
        e("label", $g, [
          m[24] || (m[24] = Q(" user_id ", -1)),
          oe(e("input", {
            "onUpdate:modelValue": m[16] || (m[16] = (z) => p.user_id = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ce, p.user_id]
          ])
        ]),
        e("label", Cg, [
          Q(t(a(s)("admin.ops.systemLogs.keyId")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[17] || (m[17] = (z) => p.api_key_id = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ce, p.api_key_id]
          ])
        ]),
        e("label", Sg, [
          m[25] || (m[25] = Q(" account_id ", -1)),
          oe(e("input", {
            "onUpdate:modelValue": m[18] || (m[18] = (z) => p.account_id = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ce, p.account_id]
          ])
        ]),
        e("label", Rg, [
          Q(t(a(s)("admin.ops.systemLogs.platform")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[19] || (m[19] = (z) => p.platform = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ce, p.platform]
          ])
        ]),
        e("label", Tg, [
          Q(t(a(s)("admin.ops.systemLogs.model")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[20] || (m[20] = (z) => p.model = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ce, p.model]
          ])
        ]),
        e("label", Dg, [
          Q(t(a(s)("admin.ops.systemLogs.keyword")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[21] || (m[21] = (z) => p.q = z),
            type: "text",
            class: "input mt-1",
            placeholder: a(s)("admin.ops.systemLogs.keywordPlaceholder")
          }, null, 8, Eg), [
            [ce, p.q]
          ])
        ])
      ]),
      e("div", qg, [
        e("button", {
          type: "button",
          class: "btn btn-primary btn-sm",
          onClick: pe
        }, t(a(s)("admin.ops.systemLogs.search")), 1),
        e("button", {
          type: "button",
          class: "btn btn-secondary btn-sm",
          onClick: A
        }, t(a(s)("common.reset")), 1),
        e("button", {
          type: "button",
          class: "btn btn-danger btn-sm",
          onClick: j
        }, t(a(s)("admin.ops.systemLogs.cleanCurrentFilters")), 1),
        e("button", {
          type: "button",
          class: "btn btn-secondary btn-sm",
          onClick: _
        }, t(a(s)("admin.ops.systemLogs.refreshHealth")), 1)
      ]),
      e("div", Lg, [
        M.value ? (n(), i("div", zg, t(a(s)("common.loading")), 1)) : B.value ? a(b) ? (n(), i("div", jg, [
          e("table", Pg, [
            e("thead", Ug, [
              e("tr", null, [
                e("th", Ng, t(a(s)("admin.ops.systemLogs.time")), 1),
                e("th", Hg, t(a(s)("admin.ops.systemLogs.host")), 1),
                e("th", Bg, t(a(s)("admin.ops.systemLogs.level")), 1),
                e("th", Gg, t(a(s)("admin.ops.systemLogs.logDetails")), 1)
              ])
            ]),
            e("tbody", Qg, [
              (n(!0), i(de, null, ge(S.value, (z) => (n(), i("tr", {
                key: z.id,
                class: "align-top"
              }, [
                e("td", Wg, t(te(z.created_at)), 1),
                e("td", Kg, [
                  e("span", {
                    class: "block truncate",
                    title: z.host || "-"
                  }, t(z.host || "-"), 9, Jg)
                ]),
                e("td", Zg, [
                  e("span", {
                    class: J(["inline-flex rounded-full px-2 py-0.5 font-semibold", ne(z.level)])
                  }, t(z.level), 3)
                ]),
                e("td", Yg, t(me(z)), 1)
              ]))), 128))
            ])
          ])
        ])) : (n(), i("div", Ag, [
          (n(!0), i(de, null, ge(S.value, (z) => (n(), i("div", {
            key: z.id,
            class: "space-y-1.5 p-3"
          }, [
            e("div", Ig, [
              e("span", {
                class: J(["inline-flex rounded-full px-2 py-0.5 text-xs font-semibold", ne(z.level)])
              }, t(z.level), 3),
              e("span", Vg, t(te(z.created_at)), 1)
            ]),
            z.host ? (n(), i("div", {
              key: 0,
              class: "truncate text-xs text-gray-500 dark:text-gray-400",
              title: z.host
            }, t(z.host), 9, Fg)) : E("", !0),
            e("div", Og, t(me(z)), 1)
          ]))), 128))
        ])) : (n(), i("div", Mg, t(a(s)("admin.ops.systemLogs.empty")), 1)),
        N(Yt, {
          total: f.value,
          page: $.value,
          "page-size": D.value,
          "onUpdate:page": G,
          "onUpdate:pageSize": X
        }, null, 8, ["total", "page", "page-size"])
      ])
    ]));
  }
}), ex = 1e3;
let Ht = null;
async function ds(h = !1) {
  if (!h && Ht) return Ht;
  const o = /* @__PURE__ */ new Map();
  let s = 1, b = Number.POSITIVE_INFINITY;
  for (; o.size < b; ) {
    const r = await Ls.list(s, ex, {
      lite: "1",
      include_scheduler_score: "0"
    });
    b = r.total || 0;
    const M = r.items || [];
    if (M.length === 0) break;
    for (const S of M) o.set(S.id, S.name);
    s++;
  }
  return Ht = o, o;
}
const tx = { class: "flex h-full min-h-0 flex-col" }, sx = { class: "mb-4 flex flex-shrink-0 items-center justify-between" }, ax = { class: "text-xs text-gray-500 dark:text-gray-400" }, rx = {
  key: 0,
  class: "flex flex-1 items-center justify-center py-16"
}, ox = { class: "flex flex-col items-center gap-3" }, nx = { class: "text-sm font-medium text-gray-500 dark:text-gray-400" }, lx = {
  key: 1,
  class: "flex min-h-0 flex-1 flex-col"
}, ix = {
  key: 0,
  class: "rounded-xl border border-dashed border-gray-200 p-10 text-center dark:border-dark-700"
}, dx = { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, ux = { class: "mt-1 text-xs text-gray-400" }, cx = {
  key: 1,
  class: "flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-gray-200 dark:border-dark-700"
}, px = { class: "min-h-0 flex-1 overflow-auto" }, mx = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-dark-800"
}, gx = { class: "flex flex-wrap items-center gap-2" }, xx = { class: "text-xs font-medium text-gray-700 dark:text-gray-200" }, vx = { class: "ml-auto text-[11px] text-gray-500 dark:text-gray-400" }, _x = { class: "break-all text-xs text-gray-600 dark:text-gray-300" }, fx = ["title"], yx = { class: "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-600 dark:text-gray-300" }, hx = {
  key: 1,
  class: "flex items-center gap-2"
}, bx = ["title"], kx = ["onClick"], wx = ["onClick"], $x = {
  key: 1,
  class: "min-w-full divide-y divide-gray-200 dark:divide-dark-700"
}, Cx = { class: "sticky top-0 z-10 bg-gray-50 dark:bg-dark-900" }, Sx = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Rx = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Tx = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Dx = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Ex = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, qx = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Lx = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, zx = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Mx = { class: "px-4 py-3 text-right text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Ax = { class: "divide-y divide-gray-200 bg-white dark:divide-dark-700 dark:bg-dark-800" }, Ix = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-600 dark:text-gray-300" }, Vx = { class: "whitespace-nowrap px-4 py-3" }, Fx = { class: "whitespace-nowrap px-4 py-3 text-xs font-medium text-gray-700 dark:text-gray-200" }, Ox = ["title"], jx = ["title"], Px = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-600 dark:text-gray-300" }, Ux = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-600 dark:text-gray-300" }, Nx = { class: "px-4 py-3" }, Hx = {
  key: 0,
  class: "flex items-center gap-2"
}, Bx = ["title"], Gx = ["onClick"], Qx = {
  key: 1,
  class: "text-xs text-gray-400"
}, Wx = { class: "whitespace-nowrap px-4 py-3 text-right" }, Kx = ["onClick"], Jx = {
  key: 1,
  class: "text-xs text-gray-400"
}, Zx = /* @__PURE__ */ ye({
  __name: "OpsRequestDetailsModal",
  props: {
    modelValue: { type: Boolean },
    timeRange: {},
    preset: {},
    platform: {},
    groupId: {}
  },
  emits: ["update:modelValue", "openErrorDetail"],
  setup(h, { emit: o }) {
    const s = h, b = o, { t: r } = he(), M = nt(), { copyToClipboard: S } = ms(), f = Et("(min-width: 768px)"), $ = C(!1), D = C([]), c = C(0), v = C(1), P = C(10), O = C(/* @__PURE__ */ new Map()), p = () => b("update:modelValue", !1), k = x(() => s.preset.sort === "ttft_desc"), L = x(() => r(k.value ? "admin.ops.ttftLabel" : "admin.ops.requestDetails.table.duration"));
    function y(R) {
      const T = k.value ? R.first_token_ms : R.duration_ms;
      return typeof T == "number" ? `${T} ms` : "-";
    }
    const ee = x(() => {
      const R = Gt(s.timeRange);
      return R >= 60 ? r("admin.ops.requestDetails.rangeHours", { n: Math.round(R / 60) }) : r("admin.ops.requestDetails.rangeMinutes", { n: R });
    });
    function ne() {
      const R = Gt(s.timeRange), T = /* @__PURE__ */ new Date();
      return {
        start_time: new Date(T.getTime() - R * 60 * 1e3).toISOString(),
        end_time: T.toISOString()
      };
    }
    const te = async () => {
      if (s.modelValue) {
        $.value = !0;
        try {
          const R = {
            ...ne(),
            page: v.value,
            page_size: P.value,
            kind: s.preset.kind ?? "all",
            sort: s.preset.sort ?? "created_at_desc"
          }, T = (s.platform || "").trim();
          T && (R.platform = T), typeof s.groupId == "number" && s.groupId > 0 && (R.group_id = s.groupId), typeof s.preset.min_duration_ms == "number" && (R.min_duration_ms = s.preset.min_duration_ms), typeof s.preset.max_duration_ms == "number" && (R.max_duration_ms = s.preset.max_duration_ms);
          const j = await re.listRequestDetails(R);
          D.value = j.items || [], c.value = j.total || 0, _();
        } catch (R) {
          console.error("[OpsRequestDetailsModal] Failed to fetch request details", R), M.showError((R == null ? void 0 : R.message) || r("admin.ops.requestDetails.failedToLoad")), D.value = [], c.value = 0;
        } finally {
          $.value = !1;
        }
      }
    };
    _e(
      () => s.modelValue,
      (R) => {
        R && (v.value = 1, P.value = 10, te());
      }
    ), _e(
      () => [
        s.timeRange,
        s.platform,
        s.groupId,
        s.preset.kind,
        s.preset.sort,
        s.preset.min_duration_ms,
        s.preset.max_duration_ms
      ],
      () => {
        s.modelValue && (v.value = 1, te());
      }
    );
    function Z(R) {
      v.value = R, te();
    }
    function me(R) {
      P.value = R, v.value = 1, te();
    }
    async function H(R) {
      await S(R, r("admin.ops.requestDetails.requestIdCopied")) || M.showWarning(r("admin.ops.requestDetails.copyFailed"));
    }
    function q(R) {
      R && (p(), b("openErrorDetail", R));
    }
    const d = (R) => R === "error" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300" : "bg-zo-signal-100 text-zo-signal-700 dark:bg-zo-signal-900/30 dark:text-zo-signal-300";
    async function _() {
      const R = D.value.map((T) => T.account_id).filter((T) => typeof T == "number" && T > 0);
      if (R.length !== 0)
        try {
          let T = await ds();
          R.some((j) => !T.has(j)) && (T = await ds(!0)), O.value = T;
        } catch (T) {
          console.warn("[OpsRequestDetailsModal] Failed to load account names", T);
        }
    }
    function F(R) {
      const T = R.account_id;
      return typeof T != "number" || T <= 0 ? "-" : O.value.get(T) || `#${T}`;
    }
    return (R, T) => (n(), ie(et, {
      show: h.modelValue,
      title: s.preset.title || a(r)("admin.ops.requestDetails.title"),
      width: "full",
      onClose: p
    }, {
      default: ve(() => [
        e("div", tx, [
          e("div", sx, [
            e("div", ax, t(a(r)("admin.ops.requestDetails.rangeLabel", { range: ee.value })), 1),
            e("button", {
              type: "button",
              class: "btn btn-secondary btn-sm",
              onClick: te
            }, t(a(r)("common.refresh")), 1)
          ]),
          $.value ? (n(), i("div", rx, [
            e("div", ox, [
              T[0] || (T[0] = e("svg", {
                class: "h-8 w-8 animate-spin text-blue-500",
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
              ], -1)),
              e("span", nx, t(a(r)("common.loading")), 1)
            ])
          ])) : (n(), i("div", lx, [
            D.value.length === 0 ? (n(), i("div", ix, [
              e("div", dx, t(a(r)("admin.ops.requestDetails.empty")), 1),
              e("div", ux, t(a(r)("admin.ops.requestDetails.emptyHint")), 1)
            ])) : (n(), i("div", cx, [
              e("div", px, [
                a(f) ? (n(), i("table", $x, [
                  e("thead", Cx, [
                    e("tr", null, [
                      e("th", Sx, t(a(r)("admin.ops.requestDetails.table.time")), 1),
                      e("th", Rx, t(a(r)("admin.ops.requestDetails.table.kind")), 1),
                      e("th", Tx, t(a(r)("admin.ops.requestDetails.table.platform")), 1),
                      e("th", Dx, t(a(r)("admin.ops.requestDetails.table.model")), 1),
                      e("th", Ex, t(a(r)("admin.ops.requestDetails.table.account")), 1),
                      e("th", qx, t(L.value), 1),
                      e("th", Lx, t(a(r)("admin.ops.requestDetails.table.status")), 1),
                      e("th", zx, t(a(r)("admin.ops.requestDetails.table.requestId")), 1),
                      e("th", Mx, t(a(r)("admin.ops.requestDetails.table.actions")), 1)
                    ])
                  ]),
                  e("tbody", Ax, [
                    (n(!0), i(de, null, ge(D.value, (j, A) => (n(), i("tr", {
                      key: A,
                      class: "hover:bg-gray-50 dark:hover:bg-dark-700/50"
                    }, [
                      e("td", Ix, t(a(Ke)(j.created_at)), 1),
                      e("td", Vx, [
                        e("span", {
                          class: J(["rounded-full px-2 py-1 text-[10px] font-bold", d(j.kind)])
                        }, t(j.kind === "error" ? a(r)("admin.ops.requestDetails.kind.error") : a(r)("admin.ops.requestDetails.kind.success")), 3)
                      ]),
                      e("td", Fx, t((j.platform || "unknown").toUpperCase()), 1),
                      e("td", {
                        class: "max-w-[240px] truncate px-4 py-3 text-xs text-gray-600 dark:text-gray-300",
                        title: j.model || ""
                      }, t(j.model || "-"), 9, Ox),
                      e("td", {
                        class: "max-w-[180px] truncate px-4 py-3 text-xs text-gray-600 dark:text-gray-300",
                        title: F(j)
                      }, t(F(j)), 9, jx),
                      e("td", Px, t(y(j)), 1),
                      e("td", Ux, t(j.status_code ?? "-"), 1),
                      e("td", Nx, [
                        j.request_id ? (n(), i("div", Hx, [
                          e("span", {
                            class: "max-w-[220px] truncate font-mono text-[11px] text-gray-700 dark:text-gray-200",
                            title: j.request_id
                          }, t(j.request_id), 9, Bx),
                          e("button", {
                            class: "rounded-md bg-gray-100 px-2 py-1 text-[10px] font-bold text-gray-600 hover:bg-gray-200 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
                            onClick: (G) => H(j.request_id)
                          }, t(a(r)("admin.ops.requestDetails.copy")), 9, Gx)
                        ])) : (n(), i("span", Qx, "-"))
                      ]),
                      e("td", Wx, [
                        j.kind === "error" && j.error_id ? (n(), i("button", {
                          key: 0,
                          class: "rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-300 dark:hover:bg-red-900/30",
                          onClick: (G) => q(j.error_id)
                        }, t(a(r)("admin.ops.requestDetails.viewError")), 9, Kx)) : (n(), i("span", Jx, "-"))
                      ])
                    ]))), 128))
                  ])
                ])) : (n(), i("div", mx, [
                  (n(!0), i(de, null, ge(D.value, (j, A) => (n(), i("div", {
                    key: A,
                    class: "space-y-2 p-4"
                  }, [
                    e("div", gx, [
                      e("span", {
                        class: J(["rounded-full px-2 py-1 text-[10px] font-bold", d(j.kind)])
                      }, t(j.kind === "error" ? a(r)("admin.ops.requestDetails.kind.error") : a(r)("admin.ops.requestDetails.kind.success")), 3),
                      e("span", xx, t((j.platform || "unknown").toUpperCase()), 1),
                      e("span", vx, t(a(Ke)(j.created_at)), 1)
                    ]),
                    e("div", _x, t(j.model || "-"), 1),
                    typeof j.account_id == "number" && j.account_id > 0 ? (n(), i("div", {
                      key: 0,
                      class: "break-all text-xs text-gray-500 dark:text-gray-400",
                      title: F(j)
                    }, t(a(r)("admin.ops.requestDetails.table.account")) + ": " + t(F(j)), 9, fx)) : E("", !0),
                    e("div", yx, [
                      e("span", null, t(L.value) + ": " + t(y(j)), 1),
                      e("span", null, t(j.status_code ?? "-"), 1)
                    ]),
                    j.request_id ? (n(), i("div", hx, [
                      e("span", {
                        class: "min-w-0 flex-1 truncate font-mono text-[11px] text-gray-700 dark:text-gray-200",
                        title: j.request_id
                      }, t(j.request_id), 9, bx),
                      e("button", {
                        class: "shrink-0 rounded-md bg-gray-100 px-2 py-1 text-[10px] font-bold text-gray-600 hover:bg-gray-200 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
                        onClick: (G) => H(j.request_id)
                      }, t(a(r)("admin.ops.requestDetails.copy")), 9, kx)
                    ])) : E("", !0),
                    j.kind === "error" && j.error_id ? (n(), i("button", {
                      key: 2,
                      class: "w-full rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-300 dark:hover:bg-red-900/30",
                      onClick: (G) => q(j.error_id)
                    }, t(a(r)("admin.ops.requestDetails.viewError")), 9, wx)) : E("", !0)
                  ]))), 128))
                ]))
              ]),
              N(Yt, {
                total: c.value,
                page: v.value,
                "page-size": P.value,
                "onUpdate:page": Z,
                "onUpdate:pageSize": me
              }, null, 8, ["total", "page", "page-size"])
            ]))
          ]))
        ])
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), Yx = {
  key: 0,
  class: "py-10 text-center text-sm text-gray-500"
}, Xx = {
  key: 1,
  class: "space-y-6"
}, ev = {
  key: 0,
  class: "rounded-lg border border-zo-alert-200 bg-zo-alert-50 p-3 text-xs text-zo-alert-800 dark:border-zo-alert-900/50 dark:bg-zo-alert-900/20 dark:text-zo-alert-200"
}, tv = { class: "font-bold" }, sv = { class: "mt-1 list-disc space-y-1 pl-4" }, av = { class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-700/50" }, rv = { class: "mb-3 text-sm font-semibold text-gray-900 dark:text-white" }, ov = { class: "input-label" }, nv = { class: "mt-1 text-xs text-gray-500" }, lv = { class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-700/50" }, iv = { class: "mb-3 text-sm font-semibold text-gray-900 dark:text-white" }, dv = { class: "space-y-4" }, uv = { class: "flex items-center justify-between" }, cv = { class: "font-medium text-gray-900 dark:text-white" }, pv = { key: 0 }, mv = { class: "input-label" }, gv = { class: "flex gap-2" }, xv = ["placeholder"], vv = { class: "mt-2 flex flex-wrap gap-2" }, _v = ["onClick"], fv = { class: "mt-2 text-xs text-gray-500 dark:text-gray-400" }, yv = { key: 1 }, hv = { class: "input-label" }, bv = { class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-700/50" }, kv = { class: "mb-3 text-sm font-semibold text-gray-900 dark:text-white" }, wv = { class: "space-y-4" }, $v = { class: "flex items-center justify-between" }, Cv = { class: "font-medium text-gray-900 dark:text-white" }, Sv = { key: 0 }, Rv = { class: "input-label" }, Tv = { class: "flex gap-2" }, Dv = ["placeholder"], Ev = { class: "mt-2 flex flex-wrap gap-2" }, qv = ["onClick"], Lv = { class: "mt-2 text-xs text-gray-500 dark:text-gray-400" }, zv = {
  key: 1,
  class: "grid grid-cols-1 gap-4 md:grid-cols-2"
}, Mv = { class: "flex items-center justify-between" }, Av = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Iv = { key: 0 }, Vv = { class: "flex items-center justify-between" }, Fv = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Ov = { key: 1 }, jv = { class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-700/50" }, Pv = { class: "mb-3 text-sm font-semibold text-gray-900 dark:text-white" }, Uv = { class: "mb-4 text-xs text-gray-500 dark:text-gray-400" }, Nv = { class: "space-y-4" }, Hv = { class: "input-label" }, Bv = { class: "mt-1 text-xs text-gray-500" }, Gv = { class: "input-label" }, Qv = { class: "mt-1 text-xs text-gray-500" }, Wv = { class: "input-label" }, Kv = { class: "mt-1 text-xs text-gray-500" }, Jv = { class: "input-label" }, Zv = { class: "mt-1 text-xs text-gray-500" }, Yv = { class: "rounded-2xl bg-gray-50 dark:bg-dark-700/50" }, Xv = { class: "cursor-pointer p-4 text-sm font-semibold text-gray-900 dark:text-white" }, e_ = { class: "space-y-4 px-4 pb-4" }, t_ = { class: "space-y-3" }, s_ = { class: "text-xs font-semibold text-gray-700 dark:text-gray-300" }, a_ = { class: "flex items-center justify-between" }, r_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, o_ = { key: 0 }, n_ = { class: "input-label" }, l_ = { class: "mt-1 text-xs text-gray-500" }, i_ = { class: "grid grid-cols-1 gap-4 md:grid-cols-3" }, d_ = { class: "input-label" }, u_ = { class: "input-label" }, c_ = { class: "input-label" }, p_ = { class: "text-xs text-gray-500" }, m_ = { class: "space-y-3" }, g_ = { class: "text-xs font-semibold text-gray-700 dark:text-gray-300" }, x_ = { class: "flex items-center justify-between" }, v_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, __ = { class: "mt-1 text-xs text-gray-500" }, f_ = { class: "space-y-3" }, y_ = { class: "text-xs font-semibold text-gray-700 dark:text-gray-300" }, h_ = { class: "text-xs text-gray-500" }, b_ = { class: "grid grid-cols-1 gap-4 md:grid-cols-2" }, k_ = { class: "input-label" }, w_ = { class: "input-label" }, $_ = { class: "text-xs text-gray-500" }, C_ = { class: "space-y-3" }, S_ = { class: "text-xs font-semibold text-gray-700 dark:text-gray-300" }, R_ = { class: "flex items-center justify-between" }, T_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, D_ = { class: "mt-1 text-xs text-gray-500" }, E_ = { class: "flex items-center justify-between" }, q_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, L_ = { class: "mt-1 text-xs text-gray-500" }, z_ = { class: "flex items-center justify-between" }, M_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, A_ = { class: "mt-1 text-xs text-gray-500" }, I_ = { class: "flex items-center justify-between" }, V_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, F_ = { class: "mt-1 text-xs text-gray-500" }, O_ = { class: "space-y-3" }, j_ = { class: "text-xs font-semibold text-gray-700 dark:text-gray-300" }, P_ = { class: "flex items-center justify-between" }, U_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, N_ = { class: "mt-1 text-xs text-gray-500" }, H_ = { key: 0 }, B_ = { class: "input-label" }, G_ = { class: "space-y-3" }, Q_ = { class: "text-xs font-semibold text-gray-700 dark:text-gray-300" }, W_ = { class: "flex items-center justify-between" }, K_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, J_ = { class: "mt-1 text-xs text-gray-500" }, Z_ = { class: "flex items-center justify-between" }, Y_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, X_ = { class: "mt-1 text-xs text-gray-500" }, ef = { class: "flex justify-end gap-2" }, tf = ["disabled"], sf = /* @__PURE__ */ ye({
  __name: "OpsSettingsDialog",
  props: {
    show: { type: Boolean }
  },
  emits: ["close", "saved"],
  setup(h, { emit: o }) {
    const { t: s } = he(), b = nt(), r = h, M = o, S = C(!1), f = C(!1), $ = C(!1), D = C(null), c = C(null), v = C(null), P = C({
      sla_percent_min: 99.5,
      ttft_p99_ms_max: 500,
      request_error_rate_percent_max: 5,
      upstream_error_rate_percent_max: 5
    });
    async function O() {
      var q, d;
      f.value = !1, S.value = !0;
      try {
        const [_, F, R, T] = await Promise.all([
          re.getAlertRuntimeSettings(),
          re.getEmailNotificationConfig(),
          re.getAdvancedSettings(),
          re.getMetricThresholds()
        ]);
        D.value = _, c.value = F, v.value = R, v.value && !v.value.openai_account_quota_auto_pause && (v.value.openai_account_quota_auto_pause = { default_threshold_5h: 0, default_threshold_7d: 0 }), T && Object.keys(T).length > 0 && (P.value = {
          sla_percent_min: T.sla_percent_min ?? 99.5,
          ttft_p99_ms_max: T.ttft_p99_ms_max ?? 500,
          request_error_rate_percent_max: T.request_error_rate_percent_max ?? 5,
          upstream_error_rate_percent_max: T.upstream_error_rate_percent_max ?? 5
        }), f.value = !0;
      } catch (_) {
        console.error("[OpsSettingsDialog] Failed to load settings", _), b.showError(((d = (q = _ == null ? void 0 : _.response) == null ? void 0 : q.data) == null ? void 0 : d.detail) || s("admin.ops.settings.loadFailed"));
      } finally {
        S.value = !1;
      }
    }
    _e(() => r.show, (q) => {
      q && O();
    });
    const p = C(""), k = C(""), L = [
      { value: "", label: s("admin.ops.email.minSeverityAll") },
      { value: "critical", label: s("common.critical") },
      { value: "warning", label: s("common.warning") },
      { value: "info", label: s("common.info") }
    ];
    function y(q) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q);
    }
    function ee(q) {
      if (!c.value) return;
      const d = (q === "alert" ? p.value : k.value).trim();
      if (!d) return;
      if (!y(d)) {
        b.showError(s("common.invalidEmail"));
        return;
      }
      const _ = d.toLowerCase(), F = q === "alert" ? c.value.alert.recipients : c.value.report.recipients;
      F.includes(_) || F.push(_), q === "alert" ? p.value = "" : k.value = "";
    }
    function ne(q, d) {
      if (!c.value) return;
      const _ = q === "alert" ? c.value.alert.recipients : c.value.report.recipients, F = _.indexOf(d);
      F >= 0 && _.splice(F, 1);
    }
    const te = x({
      get() {
        var d, _;
        const q = (_ = (d = v.value) == null ? void 0 : d.openai_account_quota_auto_pause) == null ? void 0 : _.default_threshold_5h;
        return q && q > 0 ? Math.round(q * 1e3) / 10 : null;
      },
      set(q) {
        var d;
        (d = v.value) != null && d.openai_account_quota_auto_pause && (v.value.openai_account_quota_auto_pause.default_threshold_5h = q != null && q > 0 ? q / 100 : 0);
      }
    }), Z = x({
      get() {
        var d, _;
        const q = (_ = (d = v.value) == null ? void 0 : d.openai_account_quota_auto_pause) == null ? void 0 : _.default_threshold_7d;
        return q && q > 0 ? Math.round(q * 1e3) / 10 : null;
      },
      set(q) {
        var d;
        (d = v.value) != null && d.openai_account_quota_auto_pause && (v.value.openai_account_quota_auto_pause.default_threshold_7d = q != null && q > 0 ? q / 100 : 0);
      }
    }), me = x(() => {
      const q = [];
      if (D.value) {
        const d = D.value.evaluation_interval_seconds;
        (!Number.isFinite(d) || d < 1 || d > 86400) && q.push(s("admin.ops.runtime.validation.evalIntervalRange"));
      }
      if (v.value) {
        const { error_log_retention_days: d, minute_metrics_retention_days: _, hourly_metrics_retention_days: F } = v.value.data_retention;
        (d < 0 || d > 365) && q.push(s("admin.ops.settings.validation.retentionDaysRange")), (_ < 0 || _ > 365) && q.push(s("admin.ops.settings.validation.retentionDaysRange")), (F < 0 || F > 365) && q.push(s("admin.ops.settings.validation.retentionDaysRange"));
        const { default_threshold_5h: R, default_threshold_7d: T } = v.value.openai_account_quota_auto_pause;
        (R < 0 || R > 1 || T < 0 || T > 1) && q.push(s("admin.ops.settings.validation.openaiQuotaAutoPauseRange"));
      }
      return P.value.sla_percent_min != null && (P.value.sla_percent_min < 0 || P.value.sla_percent_min > 100) && q.push(s("admin.ops.settings.validation.slaMinPercentRange")), P.value.ttft_p99_ms_max != null && P.value.ttft_p99_ms_max < 0 && q.push(s("admin.ops.settings.validation.ttftP99MaxRange")), P.value.request_error_rate_percent_max != null && (P.value.request_error_rate_percent_max < 0 || P.value.request_error_rate_percent_max > 100) && q.push(s("admin.ops.settings.validation.requestErrorRateMaxRange")), P.value.upstream_error_rate_percent_max != null && (P.value.upstream_error_rate_percent_max < 0 || P.value.upstream_error_rate_percent_max > 100) && q.push(s("admin.ops.settings.validation.upstreamErrorRateMaxRange")), { valid: q.length === 0, errors: q };
    });
    async function H() {
      var q, d, _, F;
      if (!(S.value || !f.value || $.value)) {
        if (!me.value.valid) {
          b.showError(me.value.errors[0]);
          return;
        }
        $.value = !0;
        try {
          c.value && (c.value.alert.enabled && c.value.alert.recipients.length === 0 && (c.value.alert.enabled = !1), c.value.report.enabled && c.value.report.recipients.length === 0 && (c.value.report.enabled = !1)), await Promise.all([
            D.value ? re.updateAlertRuntimeSettings(D.value) : Promise.resolve(),
            c.value ? re.updateEmailNotificationConfig(c.value) : Promise.resolve(),
            v.value ? re.updateAdvancedSettings(v.value) : Promise.resolve(),
            re.updateMetricThresholds(P.value)
          ]), b.showSuccess(s("admin.ops.settings.saveSuccess")), M("saved"), M("close");
        } catch (R) {
          console.error("[OpsSettingsDialog] Failed to save settings", R), b.showError(((d = (q = R == null ? void 0 : R.response) == null ? void 0 : q.data) == null ? void 0 : d.message) || ((F = (_ = R == null ? void 0 : R.response) == null ? void 0 : _.data) == null ? void 0 : F.detail) || s("admin.ops.settings.saveFailed"));
        } finally {
          $.value = !1;
        }
      }
    }
    return (q, d) => (n(), ie(et, {
      show: h.show,
      title: a(s)("admin.ops.settings.title"),
      width: "extra-wide",
      onClose: d[35] || (d[35] = (_) => M("close"))
    }, {
      footer: ve(() => [
        e("div", ef, [
          e("button", {
            class: "btn btn-secondary",
            onClick: d[34] || (d[34] = (_) => M("close"))
          }, t(a(s)("common.cancel")), 1),
          e("button", {
            class: "btn btn-primary",
            disabled: S.value || !f.value || $.value || !me.value.valid,
            onClick: H
          }, t($.value ? a(s)("common.saving") : a(s)("common.save")), 9, tf)
        ])
      ]),
      default: ve(() => [
        S.value ? (n(), i("div", Yx, t(a(s)("common.loading")), 1)) : D.value && c.value && v.value ? (n(), i("div", Xx, [
          me.value.valid ? E("", !0) : (n(), i("div", ev, [
            e("div", tv, t(a(s)("admin.ops.settings.validation.title")), 1),
            e("ul", sv, [
              (n(!0), i(de, null, ge(me.value.errors, (_) => (n(), i("li", { key: _ }, t(_), 1))), 128))
            ])
          ])),
          e("div", av, [
            e("h4", rv, t(a(s)("admin.ops.settings.dataCollection")), 1),
            e("div", null, [
              e("label", ov, t(a(s)("admin.ops.settings.evaluationInterval")), 1),
              oe(e("input", {
                "onUpdate:modelValue": d[0] || (d[0] = (_) => D.value.evaluation_interval_seconds = _),
                type: "number",
                min: "1",
                max: "86400",
                class: "input"
              }, null, 512), [
                [
                  ce,
                  D.value.evaluation_interval_seconds,
                  void 0,
                  { number: !0 }
                ]
              ]),
              e("p", nv, t(a(s)("admin.ops.settings.evaluationIntervalHint")), 1)
            ])
          ]),
          e("div", lv, [
            e("h4", iv, t(a(s)("admin.ops.settings.alertConfig")), 1),
            e("div", dv, [
              e("div", uv, [
                e("div", null, [
                  e("label", cv, t(a(s)("admin.ops.settings.enableAlert")), 1)
                ]),
                N(qe, {
                  modelValue: c.value.alert.enabled,
                  "onUpdate:modelValue": d[1] || (d[1] = (_) => c.value.alert.enabled = _)
                }, null, 8, ["modelValue"])
              ]),
              c.value.alert.enabled ? (n(), i("div", pv, [
                e("label", mv, t(a(s)("admin.ops.settings.alertRecipients")), 1),
                e("div", gv, [
                  oe(e("input", {
                    "onUpdate:modelValue": d[2] || (d[2] = (_) => p.value = _),
                    type: "email",
                    class: "input",
                    placeholder: a(s)("admin.ops.settings.emailPlaceholder"),
                    onKeydown: d[3] || (d[3] = ss(wt((_) => ee("alert"), ["prevent"]), ["enter"]))
                  }, null, 40, xv), [
                    [ce, p.value]
                  ]),
                  e("button", {
                    class: "btn btn-secondary whitespace-nowrap",
                    type: "button",
                    onClick: d[4] || (d[4] = (_) => ee("alert"))
                  }, t(a(s)("common.add")), 1)
                ]),
                e("div", vv, [
                  (n(!0), i(de, null, ge(c.value.alert.recipients, (_) => (n(), i("span", {
                    key: _,
                    class: "inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:bg-dark-700 dark:text-dark-300"
                  }, [
                    Q(t(_) + " ", 1),
                    e("button", {
                      type: "button",
                      class: "text-gray-500 hover:text-gray-900 dark:text-dark-400 dark:hover:text-white",
                      onClick: (F) => ne("alert", _)
                    }, "×", 8, _v)
                  ]))), 128))
                ]),
                e("p", fv, t(a(s)("admin.ops.settings.recipientsHint")), 1)
              ])) : E("", !0),
              c.value.alert.enabled ? (n(), i("div", yv, [
                e("label", hv, t(a(s)("admin.ops.settings.minSeverity")), 1),
                N(xe, {
                  modelValue: c.value.alert.min_severity,
                  "onUpdate:modelValue": d[5] || (d[5] = (_) => c.value.alert.min_severity = _),
                  options: L
                }, null, 8, ["modelValue"])
              ])) : E("", !0)
            ])
          ]),
          e("div", bv, [
            e("h4", kv, t(a(s)("admin.ops.settings.reportConfig")), 1),
            e("div", wv, [
              e("div", $v, [
                e("div", null, [
                  e("label", Cv, t(a(s)("admin.ops.settings.enableReport")), 1)
                ]),
                N(qe, {
                  modelValue: c.value.report.enabled,
                  "onUpdate:modelValue": d[6] || (d[6] = (_) => c.value.report.enabled = _)
                }, null, 8, ["modelValue"])
              ]),
              c.value.report.enabled ? (n(), i("div", Sv, [
                e("label", Rv, t(a(s)("admin.ops.settings.reportRecipients")), 1),
                e("div", Tv, [
                  oe(e("input", {
                    "onUpdate:modelValue": d[7] || (d[7] = (_) => k.value = _),
                    type: "email",
                    class: "input",
                    placeholder: a(s)("admin.ops.settings.emailPlaceholder"),
                    onKeydown: d[8] || (d[8] = ss(wt((_) => ee("report"), ["prevent"]), ["enter"]))
                  }, null, 40, Dv), [
                    [ce, k.value]
                  ]),
                  e("button", {
                    class: "btn btn-secondary whitespace-nowrap",
                    type: "button",
                    onClick: d[9] || (d[9] = (_) => ee("report"))
                  }, t(a(s)("common.add")), 1)
                ]),
                e("div", Ev, [
                  (n(!0), i(de, null, ge(c.value.report.recipients, (_) => (n(), i("span", {
                    key: _,
                    class: "inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:bg-dark-700 dark:text-dark-300"
                  }, [
                    Q(t(_) + " ", 1),
                    e("button", {
                      type: "button",
                      class: "text-gray-500 hover:text-gray-900 dark:text-dark-400 dark:hover:text-white",
                      onClick: (F) => ne("report", _)
                    }, "×", 8, qv)
                  ]))), 128))
                ]),
                e("p", Lv, t(a(s)("admin.ops.settings.recipientsHint")), 1)
              ])) : E("", !0),
              c.value.report.enabled ? (n(), i("div", zv, [
                e("div", Mv, [
                  e("label", Av, t(a(s)("admin.ops.settings.dailySummary")), 1),
                  N(qe, {
                    modelValue: c.value.report.daily_summary_enabled,
                    "onUpdate:modelValue": d[10] || (d[10] = (_) => c.value.report.daily_summary_enabled = _)
                  }, null, 8, ["modelValue"])
                ]),
                c.value.report.daily_summary_enabled ? (n(), i("div", Iv, [
                  oe(e("input", {
                    "onUpdate:modelValue": d[11] || (d[11] = (_) => c.value.report.daily_summary_schedule = _),
                    type: "text",
                    class: "input",
                    placeholder: "0 9 * * *"
                  }, null, 512), [
                    [ce, c.value.report.daily_summary_schedule]
                  ])
                ])) : E("", !0),
                e("div", Vv, [
                  e("label", Fv, t(a(s)("admin.ops.settings.weeklySummary")), 1),
                  N(qe, {
                    modelValue: c.value.report.weekly_summary_enabled,
                    "onUpdate:modelValue": d[12] || (d[12] = (_) => c.value.report.weekly_summary_enabled = _)
                  }, null, 8, ["modelValue"])
                ]),
                c.value.report.weekly_summary_enabled ? (n(), i("div", Ov, [
                  oe(e("input", {
                    "onUpdate:modelValue": d[13] || (d[13] = (_) => c.value.report.weekly_summary_schedule = _),
                    type: "text",
                    class: "input",
                    placeholder: "0 9 * * 1"
                  }, null, 512), [
                    [ce, c.value.report.weekly_summary_schedule]
                  ])
                ])) : E("", !0)
              ])) : E("", !0)
            ])
          ]),
          e("div", jv, [
            e("h4", Pv, t(a(s)("admin.ops.settings.metricThresholds")), 1),
            e("p", Uv, t(a(s)("admin.ops.settings.metricThresholdsHint")), 1),
            e("div", Nv, [
              e("div", null, [
                e("label", Hv, t(a(s)("admin.ops.settings.slaMinPercent")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": d[14] || (d[14] = (_) => P.value.sla_percent_min = _),
                  type: "number",
                  min: "0",
                  max: "100",
                  step: "0.1",
                  class: "input"
                }, null, 512), [
                  [
                    ce,
                    P.value.sla_percent_min,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                e("p", Bv, t(a(s)("admin.ops.settings.slaMinPercentHint")), 1)
              ]),
              e("div", null, [
                e("label", Gv, t(a(s)("admin.ops.settings.ttftP99MaxMs")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": d[15] || (d[15] = (_) => P.value.ttft_p99_ms_max = _),
                  type: "number",
                  min: "0",
                  step: "50",
                  class: "input"
                }, null, 512), [
                  [
                    ce,
                    P.value.ttft_p99_ms_max,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                e("p", Qv, t(a(s)("admin.ops.settings.ttftP99MaxMsHint")), 1)
              ]),
              e("div", null, [
                e("label", Wv, t(a(s)("admin.ops.settings.requestErrorRateMaxPercent")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": d[16] || (d[16] = (_) => P.value.request_error_rate_percent_max = _),
                  type: "number",
                  min: "0",
                  max: "100",
                  step: "0.1",
                  class: "input"
                }, null, 512), [
                  [
                    ce,
                    P.value.request_error_rate_percent_max,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                e("p", Kv, t(a(s)("admin.ops.settings.requestErrorRateMaxPercentHint")), 1)
              ]),
              e("div", null, [
                e("label", Jv, t(a(s)("admin.ops.settings.upstreamErrorRateMaxPercent")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": d[17] || (d[17] = (_) => P.value.upstream_error_rate_percent_max = _),
                  type: "number",
                  min: "0",
                  max: "100",
                  step: "0.1",
                  class: "input"
                }, null, 512), [
                  [
                    ce,
                    P.value.upstream_error_rate_percent_max,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                e("p", Zv, t(a(s)("admin.ops.settings.upstreamErrorRateMaxPercentHint")), 1)
              ])
            ])
          ]),
          e("details", Yv, [
            e("summary", Xv, t(a(s)("admin.ops.settings.advancedSettings")), 1),
            e("div", e_, [
              e("div", t_, [
                e("h5", s_, t(a(s)("admin.ops.settings.dataRetention")), 1),
                e("div", a_, [
                  e("label", r_, t(a(s)("admin.ops.settings.enableCleanup")), 1),
                  N(qe, {
                    modelValue: v.value.data_retention.cleanup_enabled,
                    "onUpdate:modelValue": d[18] || (d[18] = (_) => v.value.data_retention.cleanup_enabled = _)
                  }, null, 8, ["modelValue"])
                ]),
                v.value.data_retention.cleanup_enabled ? (n(), i("div", o_, [
                  e("label", n_, t(a(s)("admin.ops.settings.cleanupSchedule")), 1),
                  oe(e("input", {
                    "onUpdate:modelValue": d[19] || (d[19] = (_) => v.value.data_retention.cleanup_schedule = _),
                    type: "text",
                    class: "input",
                    placeholder: "0 2 * * *"
                  }, null, 512), [
                    [ce, v.value.data_retention.cleanup_schedule]
                  ]),
                  e("p", l_, t(a(s)("admin.ops.settings.cleanupScheduleHint")), 1)
                ])) : E("", !0),
                e("div", i_, [
                  e("div", null, [
                    e("label", d_, t(a(s)("admin.ops.settings.errorLogRetentionDays")), 1),
                    oe(e("input", {
                      "onUpdate:modelValue": d[20] || (d[20] = (_) => v.value.data_retention.error_log_retention_days = _),
                      type: "number",
                      min: "0",
                      max: "365",
                      class: "input"
                    }, null, 512), [
                      [
                        ce,
                        v.value.data_retention.error_log_retention_days,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  e("div", null, [
                    e("label", u_, t(a(s)("admin.ops.settings.minuteMetricsRetentionDays")), 1),
                    oe(e("input", {
                      "onUpdate:modelValue": d[21] || (d[21] = (_) => v.value.data_retention.minute_metrics_retention_days = _),
                      type: "number",
                      min: "0",
                      max: "365",
                      class: "input"
                    }, null, 512), [
                      [
                        ce,
                        v.value.data_retention.minute_metrics_retention_days,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  e("div", null, [
                    e("label", c_, t(a(s)("admin.ops.settings.hourlyMetricsRetentionDays")), 1),
                    oe(e("input", {
                      "onUpdate:modelValue": d[22] || (d[22] = (_) => v.value.data_retention.hourly_metrics_retention_days = _),
                      type: "number",
                      min: "0",
                      max: "365",
                      class: "input"
                    }, null, 512), [
                      [
                        ce,
                        v.value.data_retention.hourly_metrics_retention_days,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])
                ]),
                e("p", p_, t(a(s)("admin.ops.settings.retentionDaysHint")), 1)
              ]),
              e("div", m_, [
                e("h5", g_, t(a(s)("admin.ops.settings.aggregation")), 1),
                e("div", x_, [
                  e("div", null, [
                    e("label", v_, t(a(s)("admin.ops.settings.enableAggregation")), 1),
                    e("p", __, t(a(s)("admin.ops.settings.aggregationHint")), 1)
                  ]),
                  N(qe, {
                    modelValue: v.value.aggregation.aggregation_enabled,
                    "onUpdate:modelValue": d[23] || (d[23] = (_) => v.value.aggregation.aggregation_enabled = _)
                  }, null, 8, ["modelValue"])
                ])
              ]),
              e("div", f_, [
                e("h5", y_, t(a(s)("admin.ops.settings.openaiQuotaAutoPause")), 1),
                e("p", h_, t(a(s)("admin.ops.settings.openaiQuotaAutoPauseHint")), 1),
                e("div", b_, [
                  e("div", null, [
                    e("label", k_, t(a(s)("admin.ops.settings.openaiQuotaAutoPauseDefault5h")), 1),
                    oe(e("input", {
                      "onUpdate:modelValue": d[24] || (d[24] = (_) => te.value = _),
                      type: "number",
                      min: "0",
                      max: "100",
                      step: "0.1",
                      class: "input",
                      "data-testid": "ops-quota-auto-pause-5h"
                    }, null, 512), [
                      [
                        ce,
                        te.value,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  e("div", null, [
                    e("label", w_, t(a(s)("admin.ops.settings.openaiQuotaAutoPauseDefault7d")), 1),
                    oe(e("input", {
                      "onUpdate:modelValue": d[25] || (d[25] = (_) => Z.value = _),
                      type: "number",
                      min: "0",
                      max: "100",
                      step: "0.1",
                      class: "input",
                      "data-testid": "ops-quota-auto-pause-7d"
                    }, null, 512), [
                      [
                        ce,
                        Z.value,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])
                ]),
                e("p", $_, t(a(s)("admin.ops.settings.openaiQuotaAutoPauseThresholdHint")), 1)
              ]),
              e("div", C_, [
                e("h5", S_, t(a(s)("admin.ops.settings.errorFiltering")), 1),
                e("div", R_, [
                  e("div", null, [
                    e("label", T_, t(a(s)("admin.ops.settings.ignoreCountTokensErrors")), 1),
                    e("p", D_, t(a(s)("admin.ops.settings.ignoreCountTokensErrorsHint")), 1)
                  ]),
                  N(qe, {
                    modelValue: v.value.ignore_count_tokens_errors,
                    "onUpdate:modelValue": d[26] || (d[26] = (_) => v.value.ignore_count_tokens_errors = _)
                  }, null, 8, ["modelValue"])
                ]),
                e("div", E_, [
                  e("div", null, [
                    e("label", q_, t(a(s)("admin.ops.settings.ignoreContextCanceled")), 1),
                    e("p", L_, t(a(s)("admin.ops.settings.ignoreContextCanceledHint")), 1)
                  ]),
                  N(qe, {
                    modelValue: v.value.ignore_context_canceled,
                    "onUpdate:modelValue": d[27] || (d[27] = (_) => v.value.ignore_context_canceled = _)
                  }, null, 8, ["modelValue"])
                ]),
                e("div", z_, [
                  e("div", null, [
                    e("label", M_, t(a(s)("admin.ops.settings.ignoreNoAvailableAccounts")), 1),
                    e("p", A_, t(a(s)("admin.ops.settings.ignoreNoAvailableAccountsHint")), 1)
                  ]),
                  N(qe, {
                    modelValue: v.value.ignore_no_available_accounts,
                    "onUpdate:modelValue": d[28] || (d[28] = (_) => v.value.ignore_no_available_accounts = _)
                  }, null, 8, ["modelValue"])
                ]),
                e("div", I_, [
                  e("div", null, [
                    e("label", V_, t(a(s)("admin.ops.settings.ignoreInsufficientBalanceErrors")), 1),
                    e("p", F_, t(a(s)("admin.ops.settings.ignoreInsufficientBalanceErrorsHint")), 1)
                  ]),
                  N(qe, {
                    modelValue: v.value.ignore_insufficient_balance_errors,
                    "onUpdate:modelValue": d[29] || (d[29] = (_) => v.value.ignore_insufficient_balance_errors = _)
                  }, null, 8, ["modelValue"])
                ])
              ]),
              e("div", O_, [
                e("h5", j_, t(a(s)("admin.ops.settings.autoRefresh")), 1),
                e("div", P_, [
                  e("div", null, [
                    e("label", U_, t(a(s)("admin.ops.settings.enableAutoRefresh")), 1),
                    e("p", N_, t(a(s)("admin.ops.settings.enableAutoRefreshHint")), 1)
                  ]),
                  N(qe, {
                    modelValue: v.value.auto_refresh_enabled,
                    "onUpdate:modelValue": d[30] || (d[30] = (_) => v.value.auto_refresh_enabled = _)
                  }, null, 8, ["modelValue"])
                ]),
                v.value.auto_refresh_enabled ? (n(), i("div", H_, [
                  e("label", B_, t(a(s)("admin.ops.settings.refreshInterval")), 1),
                  N(xe, {
                    modelValue: v.value.auto_refresh_interval_seconds,
                    "onUpdate:modelValue": d[31] || (d[31] = (_) => v.value.auto_refresh_interval_seconds = _),
                    options: [
                      { value: 15, label: a(s)("admin.ops.settings.refreshInterval15s") },
                      { value: 30, label: a(s)("admin.ops.settings.refreshInterval30s") },
                      { value: 60, label: a(s)("admin.ops.settings.refreshInterval60s") }
                    ]
                  }, null, 8, ["modelValue", "options"])
                ])) : E("", !0)
              ]),
              e("div", G_, [
                e("h5", Q_, t(a(s)("admin.ops.settings.dashboardCards")), 1),
                e("div", W_, [
                  e("div", null, [
                    e("label", K_, t(a(s)("admin.ops.settings.displayAlertEvents")), 1),
                    e("p", J_, t(a(s)("admin.ops.settings.displayAlertEventsHint")), 1)
                  ]),
                  N(qe, {
                    modelValue: v.value.display_alert_events,
                    "onUpdate:modelValue": d[32] || (d[32] = (_) => v.value.display_alert_events = _)
                  }, null, 8, ["modelValue"])
                ]),
                e("div", Z_, [
                  e("div", null, [
                    e("label", Y_, t(a(s)("admin.ops.settings.displayOpenAITokenStats")), 1),
                    e("p", X_, t(a(s)("admin.ops.settings.displayOpenAITokenStatsHint")), 1)
                  ]),
                  N(qe, {
                    modelValue: v.value.display_openai_token_stats,
                    "onUpdate:modelValue": d[33] || (d[33] = (_) => v.value.display_openai_token_stats = _)
                  }, null, 8, ["modelValue"])
                ])
              ])
            ])
          ])
        ])) : E("", !0)
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), af = { class: "rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, rf = { class: "mb-4 flex flex-wrap items-start justify-between gap-3 sm:gap-4" }, of = { class: "text-sm font-bold text-gray-900 dark:text-white" }, nf = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, lf = { class: "flex items-center gap-2" }, df = ["disabled"], uf = ["disabled"], cf = {
  key: 0,
  class: "py-10 text-center text-sm text-gray-500 dark:text-gray-400"
}, pf = {
  key: 1,
  class: "rounded-xl border border-dashed border-gray-200 p-8 text-center text-sm text-gray-500 dark:border-dark-700 dark:text-gray-400"
}, mf = {
  key: 2,
  class: "max-h-[520px] overflow-hidden rounded-xl border border-gray-200 dark:border-dark-700"
}, gf = { class: "max-h-[520px] overflow-y-auto" }, xf = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-dark-800"
}, vf = { class: "flex items-start justify-between gap-2" }, _f = { class: "min-w-0" }, ff = { class: "text-xs font-bold text-gray-900 dark:text-white" }, yf = {
  key: 0,
  class: "mt-0.5 line-clamp-2 text-[11px] text-gray-500 dark:text-gray-400"
}, hf = { class: "shrink-0 text-xs font-bold text-gray-700 dark:text-gray-200" }, bf = { class: "text-xs text-gray-700 dark:text-gray-200" }, kf = { class: "font-mono" }, wf = { class: "mx-1 text-gray-400" }, $f = { class: "font-mono" }, Cf = { class: "flex items-center justify-between gap-2" }, Sf = { class: "text-xs text-gray-700 dark:text-gray-200" }, Rf = { class: "flex items-center gap-2" }, Tf = ["onClick"], Df = ["onClick"], Ef = {
  key: 0,
  class: "text-[10px] text-gray-400"
}, qf = {
  key: 1,
  class: "min-w-full divide-y divide-gray-200 dark:divide-dark-700"
}, Lf = { class: "sticky top-0 z-10 bg-gray-50 dark:bg-dark-900" }, zf = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Mf = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Af = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, If = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Vf = { class: "px-4 py-3 text-right text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Ff = { class: "divide-y divide-gray-200 bg-white dark:divide-dark-700 dark:bg-dark-800" }, Of = { class: "px-4 py-3" }, jf = { class: "text-xs font-bold text-gray-900 dark:text-white" }, Pf = {
  key: 0,
  class: "mt-0.5 line-clamp-2 text-[11px] text-gray-500 dark:text-gray-400"
}, Uf = {
  key: 1,
  class: "mt-1 text-[10px] text-gray-400"
}, Nf = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-700 dark:text-gray-200" }, Hf = { class: "font-mono" }, Bf = { class: "mx-1 text-gray-400" }, Gf = { class: "font-mono" }, Qf = { class: "whitespace-nowrap px-4 py-3 text-xs font-bold text-gray-700 dark:text-gray-200" }, Wf = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-700 dark:text-gray-200" }, Kf = { class: "whitespace-nowrap px-4 py-3 text-right text-xs" }, Jf = ["onClick"], Zf = ["onClick"], Yf = { class: "space-y-4" }, Xf = {
  key: 0,
  class: "rounded-xl bg-red-50 p-4 text-xs text-red-700 dark:bg-red-900/30 dark:text-red-300"
}, ey = { class: "font-bold" }, ty = { class: "mt-1 list-disc pl-5" }, sy = { class: "grid grid-cols-1 gap-4 md:grid-cols-2" }, ay = { class: "md:col-span-2" }, ry = { class: "input-label" }, oy = { class: "md:col-span-2" }, ny = { class: "input-label" }, ly = { class: "input-label" }, iy = {
  key: 0,
  class: "mt-1 space-y-0.5 text-xs text-gray-500 dark:text-gray-400"
}, dy = { class: "input-label" }, uy = { class: "md:col-span-2" }, cy = { class: "input-label" }, py = {
  key: 0,
  class: "ml-1 text-red-500"
}, my = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, gy = { class: "input-label" }, xy = { class: "input-label" }, vy = { class: "input-label" }, _y = { class: "input-label" }, fy = { class: "input-label" }, yy = { class: "flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 dark:bg-dark-800/50 md:col-span-2" }, hy = { class: "text-xs font-bold text-gray-700 dark:text-gray-200" }, by = { class: "flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 dark:bg-dark-800/50 md:col-span-2" }, ky = { class: "text-xs font-bold text-gray-700 dark:text-gray-200" }, wy = { class: "flex items-center justify-end gap-2" }, $y = ["disabled"], Cy = ["disabled"], Sy = /* @__PURE__ */ ye({
  __name: "OpsAlertRulesCard",
  setup(h) {
    const { t: o } = he(), s = nt(), b = Et("(min-width: 768px)"), r = C(!1), M = C([]);
    async function S() {
      var B, g;
      r.value = !0;
      try {
        M.value = await re.listAlertRules();
      } catch (m) {
        console.error("[OpsAlertRulesCard] Failed to load rules", m), s.showError(((g = (B = m == null ? void 0 : m.response) == null ? void 0 : B.data) == null ? void 0 : g.detail) || o("admin.ops.alertRules.loadFailed")), M.value = [];
      } finally {
        r.value = !1;
      }
    }
    St(() => {
      S(), k();
    });
    const f = x(() => [...M.value].sort((B, g) => (g.id || 0) - (B.id || 0))), $ = C(!1), D = C(!1), c = C(null), v = C(null), P = /* @__PURE__ */ new Set([
      "group_available_accounts",
      "group_available_ratio",
      "group_rate_limit_ratio"
    ]);
    function O(B) {
      if (B == null || typeof B == "boolean") return null;
      const g = typeof B == "number" ? B : Number.parseInt(String(B), 10);
      return Number.isFinite(g) && g > 0 ? g : null;
    }
    const p = C([]);
    async function k() {
      try {
        const B = await cs.groups.getAll();
        p.value = B.map((g) => ({ value: g.id, label: g.name }));
      } catch (B) {
        console.error("[OpsAlertRulesCard] Failed to load groups", B), p.value = [];
      }
    }
    const L = x(() => {
      var g;
      const B = (g = v.value) == null ? void 0 : g.metric_type;
      return B ? P.has(B) : !1;
    }), y = x({
      get() {
        var B, g;
        return O((g = (B = v.value) == null ? void 0 : B.filters) == null ? void 0 : g.group_id);
      },
      set(B) {
        if (v.value) {
          if (B == null) {
            if (!v.value.filters) return;
            delete v.value.filters.group_id, Object.keys(v.value.filters).length === 0 && delete v.value.filters;
            return;
          }
          v.value.filters || (v.value.filters = {}), v.value.filters.group_id = B;
        }
      }
    }), ee = x(() => L.value ? p.value : [{ value: null, label: o("admin.ops.alertRules.form.allGroups") }, ...p.value]), ne = x(() => [
      // System-level metrics
      {
        type: "success_rate",
        group: "system",
        label: o("admin.ops.alertRules.metrics.successRate"),
        description: o("admin.ops.alertRules.metricDescriptions.successRate"),
        recommendedOperator: "<",
        recommendedThreshold: 99,
        unit: "%"
      },
      {
        type: "error_rate",
        group: "system",
        label: o("admin.ops.alertRules.metrics.errorRate"),
        description: o("admin.ops.alertRules.metricDescriptions.errorRate"),
        recommendedOperator: ">",
        recommendedThreshold: 1,
        unit: "%"
      },
      {
        type: "upstream_error_rate",
        group: "system",
        label: o("admin.ops.alertRules.metrics.upstreamErrorRate"),
        description: o("admin.ops.alertRules.metricDescriptions.upstreamErrorRate"),
        recommendedOperator: ">",
        recommendedThreshold: 1,
        unit: "%"
      },
      {
        type: "cpu_usage_percent",
        group: "system",
        label: o("admin.ops.alertRules.metrics.cpu"),
        description: o("admin.ops.alertRules.metricDescriptions.cpu"),
        recommendedOperator: ">",
        recommendedThreshold: 80,
        unit: "%"
      },
      {
        type: "memory_usage_percent",
        group: "system",
        label: o("admin.ops.alertRules.metrics.memory"),
        description: o("admin.ops.alertRules.metricDescriptions.memory"),
        recommendedOperator: ">",
        recommendedThreshold: 80,
        unit: "%"
      },
      {
        type: "concurrency_queue_depth",
        group: "system",
        label: o("admin.ops.alertRules.metrics.queueDepth"),
        description: o("admin.ops.alertRules.metricDescriptions.queueDepth"),
        recommendedOperator: ">",
        recommendedThreshold: 10
      },
      // Group-level metrics (requires group_id filter)
      {
        type: "group_available_accounts",
        group: "group",
        label: o("admin.ops.alertRules.metrics.groupAvailableAccounts"),
        description: o("admin.ops.alertRules.metricDescriptions.groupAvailableAccounts"),
        recommendedOperator: "<",
        recommendedThreshold: 1
      },
      {
        type: "group_available_ratio",
        group: "group",
        label: o("admin.ops.alertRules.metrics.groupAvailableRatio"),
        description: o("admin.ops.alertRules.metricDescriptions.groupAvailableRatio"),
        recommendedOperator: "<",
        recommendedThreshold: 50,
        unit: "%"
      },
      {
        type: "group_rate_limit_ratio",
        group: "group",
        label: o("admin.ops.alertRules.metrics.groupRateLimitRatio"),
        description: o("admin.ops.alertRules.metricDescriptions.groupRateLimitRatio"),
        recommendedOperator: ">",
        recommendedThreshold: 10,
        unit: "%"
      },
      // Account-level metrics
      {
        type: "account_rate_limited_count",
        group: "account",
        label: o("admin.ops.alertRules.metrics.accountRateLimitedCount"),
        description: o("admin.ops.alertRules.metricDescriptions.accountRateLimitedCount"),
        recommendedOperator: ">",
        recommendedThreshold: 0
      },
      {
        type: "account_error_count",
        group: "account",
        label: o("admin.ops.alertRules.metrics.accountErrorCount"),
        description: o("admin.ops.alertRules.metricDescriptions.accountErrorCount"),
        recommendedOperator: ">",
        recommendedThreshold: 0
      },
      {
        type: "account_error_ratio",
        group: "account",
        label: o("admin.ops.alertRules.metrics.accountErrorRatio"),
        description: o("admin.ops.alertRules.metricDescriptions.accountErrorRatio"),
        recommendedOperator: ">",
        recommendedThreshold: 5,
        unit: "%"
      },
      {
        type: "account_temp_unscheduled_count",
        group: "account",
        label: o("admin.ops.alertRules.metrics.accountTempUnscheduledCount"),
        description: o("admin.ops.alertRules.metricDescriptions.accountTempUnscheduledCount"),
        recommendedOperator: ">",
        recommendedThreshold: 0
      },
      {
        type: "overload_account_count",
        group: "account",
        label: o("admin.ops.alertRules.metrics.overloadAccountCount"),
        description: o("admin.ops.alertRules.metricDescriptions.overloadAccountCount"),
        recommendedOperator: ">",
        recommendedThreshold: 0
      }
    ]), te = x(() => {
      var g;
      const B = (g = v.value) == null ? void 0 : g.metric_type;
      return B ? ne.value.find((m) => m.type === B) ?? null : null;
    }), Z = x(() => {
      const B = (g) => {
        const m = ne.value.filter((le) => le.group === g);
        return m.length === 0 ? [] : [
          {
            value: `__group__${g}`,
            label: o(`admin.ops.alertRules.metricGroups.${g}`),
            disabled: !0,
            kind: "group"
          },
          ...m.map((le) => ({ value: le.type, label: le.label }))
        ];
      };
      return [...B("system"), ...B("group"), ...B("account")];
    }), me = x(() => [">", ">=", "<", "<=", "==", "!="].map((g) => ({ value: g, label: g }))), H = x(() => ["P0", "P1", "P2", "P3"].map((g) => ({ value: g, label: g }))), q = x(() => [1, 5, 60].map((g) => ({ value: g, label: `${g}m` })));
    function d() {
      return {
        name: "",
        description: "",
        enabled: !0,
        metric_type: "error_rate",
        operator: ">",
        threshold: 1,
        window_minutes: 1,
        sustained_minutes: 2,
        severity: "P1",
        cooldown_minutes: 10,
        notify_email: !0
      };
    }
    function _() {
      c.value = null, v.value = d(), $.value = !0;
    }
    function F(B) {
      c.value = B.id ?? null, v.value = JSON.parse(JSON.stringify(B)), $.value = !0;
    }
    const R = x(() => {
      var m;
      const B = [], g = v.value;
      return g ? ((!g.name || !g.name.trim()) && B.push(o("admin.ops.alertRules.validation.nameRequired")), g.metric_type || B.push(o("admin.ops.alertRules.validation.metricRequired")), P.has(g.metric_type) && !O((m = g.filters) == null ? void 0 : m.group_id) && B.push(o("admin.ops.alertRules.validation.groupIdRequired")), g.operator || B.push(o("admin.ops.alertRules.validation.operatorRequired")), typeof g.threshold == "number" && Number.isFinite(g.threshold) || B.push(o("admin.ops.alertRules.validation.thresholdRequired")), typeof g.window_minutes == "number" && Number.isFinite(g.window_minutes) && [1, 5, 60].includes(g.window_minutes) || B.push(o("admin.ops.alertRules.validation.windowRange")), typeof g.sustained_minutes == "number" && Number.isInteger(g.sustained_minutes) && g.sustained_minutes >= 1 && g.sustained_minutes <= 1440 || B.push(o("admin.ops.alertRules.validation.sustainedRange")), typeof g.cooldown_minutes == "number" && Number.isInteger(g.cooldown_minutes) && g.cooldown_minutes >= 0 && g.cooldown_minutes <= 1440 || B.push(o("admin.ops.alertRules.validation.cooldownRange")), { valid: B.length === 0, errors: B }) : { valid: !0, errors: B };
    });
    async function T() {
      var B, g;
      if (v.value) {
        if (!R.value.valid) {
          s.showError(R.value.errors[0] || o("admin.ops.alertRules.validation.invalid"));
          return;
        }
        D.value = !0;
        try {
          c.value ? await re.updateAlertRule(c.value, v.value) : await re.createAlertRule(v.value), $.value = !1, v.value = null, c.value = null, await S(), s.showSuccess(o("admin.ops.alertRules.saveSuccess"));
        } catch (m) {
          console.error("[OpsAlertRulesCard] Failed to save rule", m), s.showError(((g = (B = m == null ? void 0 : m.response) == null ? void 0 : B.data) == null ? void 0 : g.detail) || o("admin.ops.alertRules.saveFailed"));
        } finally {
          D.value = !1;
        }
      }
    }
    const j = C(!1), A = C(null);
    function G(B) {
      A.value = B, j.value = !0;
    }
    async function X() {
      var B, g, m;
      if ((B = A.value) != null && B.id)
        try {
          await re.deleteAlertRule(A.value.id), j.value = !1, A.value = null, await S(), s.showSuccess(o("admin.ops.alertRules.deleteSuccess"));
        } catch (z) {
          console.error("[OpsAlertRulesCard] Failed to delete rule", z), s.showError(((m = (g = z == null ? void 0 : z.response) == null ? void 0 : g.data) == null ? void 0 : m.detail) || o("admin.ops.alertRules.deleteFailed"));
        }
    }
    function pe() {
      j.value = !1, A.value = null;
    }
    return (B, g) => (n(), i("div", af, [
      e("div", rf, [
        e("div", null, [
          e("h3", of, t(a(o)("admin.ops.alertRules.title")), 1),
          e("p", nf, t(a(o)("admin.ops.alertRules.description")), 1)
        ]),
        e("div", lf, [
          e("button", {
            class: "btn btn-sm btn-primary",
            disabled: r.value,
            onClick: _
          }, t(a(o)("admin.ops.alertRules.create")), 9, df),
          e("button", {
            class: "flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-bold text-gray-700 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
            disabled: r.value,
            onClick: S
          }, [
            (n(), i("svg", {
              class: J(["h-3.5 w-3.5", { "animate-spin": r.value }]),
              fill: "none",
              viewBox: "0 0 24 24",
              stroke: "currentColor"
            }, [...g[14] || (g[14] = [
              e("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              }, null, -1)
            ])], 2)),
            Q(" " + t(a(o)("common.refresh")), 1)
          ], 8, uf)
        ])
      ]),
      r.value ? (n(), i("div", cf, t(a(o)("admin.ops.alertRules.loading")), 1)) : f.value.length === 0 ? (n(), i("div", pf, t(a(o)("admin.ops.alertRules.empty")), 1)) : (n(), i("div", mf, [
        e("div", gf, [
          a(b) ? (n(), i("table", qf, [
            e("thead", Lf, [
              e("tr", null, [
                e("th", zf, t(a(o)("admin.ops.alertRules.table.name")), 1),
                e("th", Mf, t(a(o)("admin.ops.alertRules.table.metric")), 1),
                e("th", Af, t(a(o)("admin.ops.alertRules.table.severity")), 1),
                e("th", If, t(a(o)("admin.ops.alertRules.table.enabled")), 1),
                e("th", Vf, t(a(o)("admin.ops.alertRules.table.actions")), 1)
              ])
            ]),
            e("tbody", Ff, [
              (n(!0), i(de, null, ge(f.value, (m) => (n(), i("tr", {
                key: m.id,
                class: "hover:bg-gray-50 dark:hover:bg-dark-700/50"
              }, [
                e("td", Of, [
                  e("div", jf, t(m.name), 1),
                  m.description ? (n(), i("div", Pf, t(m.description), 1)) : E("", !0),
                  m.updated_at ? (n(), i("div", Uf, t(a(Ke)(m.updated_at)), 1)) : E("", !0)
                ]),
                e("td", Nf, [
                  e("span", Hf, t(m.metric_type), 1),
                  e("span", Bf, t(m.operator), 1),
                  e("span", Gf, t(m.threshold), 1)
                ]),
                e("td", Qf, t(m.severity), 1),
                e("td", Wf, t(m.enabled ? a(o)("common.enabled") : a(o)("common.disabled")), 1),
                e("td", Kf, [
                  e("button", {
                    class: "btn btn-sm btn-secondary",
                    onClick: (z) => F(m)
                  }, t(a(o)("common.edit")), 9, Jf),
                  e("button", {
                    class: "ml-2 btn btn-sm btn-danger",
                    onClick: (z) => G(m)
                  }, t(a(o)("common.delete")), 9, Zf)
                ])
              ]))), 128))
            ])
          ])) : (n(), i("div", xf, [
            (n(!0), i(de, null, ge(f.value, (m) => (n(), i("div", {
              key: m.id,
              class: "space-y-2 p-4"
            }, [
              e("div", vf, [
                e("div", _f, [
                  e("div", ff, t(m.name), 1),
                  m.description ? (n(), i("div", yf, t(m.description), 1)) : E("", !0)
                ]),
                e("span", hf, t(m.severity), 1)
              ]),
              e("div", bf, [
                e("span", kf, t(m.metric_type), 1),
                e("span", wf, t(m.operator), 1),
                e("span", $f, t(m.threshold), 1)
              ]),
              e("div", Cf, [
                e("span", Sf, t(m.enabled ? a(o)("common.enabled") : a(o)("common.disabled")), 1),
                e("div", Rf, [
                  e("button", {
                    class: "btn btn-sm btn-secondary",
                    onClick: (z) => F(m)
                  }, t(a(o)("common.edit")), 9, Tf),
                  e("button", {
                    class: "btn btn-sm btn-danger",
                    onClick: (z) => G(m)
                  }, t(a(o)("common.delete")), 9, Df)
                ])
              ]),
              m.updated_at ? (n(), i("div", Ef, t(a(Ke)(m.updated_at)), 1)) : E("", !0)
            ]))), 128))
          ]))
        ])
      ])),
      N(et, {
        show: $.value,
        title: c.value ? a(o)("admin.ops.alertRules.editTitle") : a(o)("admin.ops.alertRules.createTitle"),
        width: "wide",
        onClose: g[13] || (g[13] = (m) => $.value = !1)
      }, {
        footer: ve(() => [
          e("div", wy, [
            e("button", {
              class: "btn btn-secondary",
              disabled: D.value,
              onClick: g[12] || (g[12] = (m) => $.value = !1)
            }, t(a(o)("common.cancel")), 9, $y),
            e("button", {
              class: "btn btn-primary",
              disabled: D.value,
              onClick: T
            }, t(D.value ? a(o)("common.saving") : a(o)("common.save")), 9, Cy)
          ])
        ]),
        default: ve(() => [
          e("div", Yf, [
            R.value.valid ? E("", !0) : (n(), i("div", Xf, [
              e("div", ey, t(a(o)("admin.ops.alertRules.validation.title")), 1),
              e("ul", ty, [
                (n(!0), i(de, null, ge(R.value.errors, (m) => (n(), i("li", { key: m }, t(m), 1))), 128))
              ])
            ])),
            e("div", sy, [
              e("div", ay, [
                e("label", ry, t(a(o)("admin.ops.alertRules.form.name")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": g[0] || (g[0] = (m) => v.value.name = m),
                  class: "input",
                  type: "text"
                }, null, 512), [
                  [ce, v.value.name]
                ])
              ]),
              e("div", oy, [
                e("label", ny, t(a(o)("admin.ops.alertRules.form.description")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": g[1] || (g[1] = (m) => v.value.description = m),
                  class: "input",
                  type: "text"
                }, null, 512), [
                  [ce, v.value.description]
                ])
              ]),
              e("div", null, [
                e("label", ly, t(a(o)("admin.ops.alertRules.form.metric")), 1),
                N(xe, {
                  modelValue: v.value.metric_type,
                  "onUpdate:modelValue": g[2] || (g[2] = (m) => v.value.metric_type = m),
                  options: Z.value
                }, null, 8, ["modelValue", "options"]),
                te.value ? (n(), i("div", iy, [
                  e("p", null, t(te.value.description), 1),
                  e("p", null, t(a(o)("admin.ops.alertRules.hints.recommended", {
                    operator: te.value.recommendedOperator,
                    threshold: te.value.recommendedThreshold,
                    unit: te.value.unit || ""
                  })), 1)
                ])) : E("", !0)
              ]),
              e("div", null, [
                e("label", dy, t(a(o)("admin.ops.alertRules.form.operator")), 1),
                N(xe, {
                  modelValue: v.value.operator,
                  "onUpdate:modelValue": g[3] || (g[3] = (m) => v.value.operator = m),
                  options: me.value
                }, null, 8, ["modelValue", "options"])
              ]),
              e("div", uy, [
                e("label", cy, [
                  Q(t(a(o)("admin.ops.alertRules.form.groupId")) + " ", 1),
                  L.value ? (n(), i("span", py, "*")) : E("", !0)
                ]),
                N(xe, {
                  modelValue: y.value,
                  "onUpdate:modelValue": g[4] || (g[4] = (m) => y.value = m),
                  options: ee.value,
                  searchable: "",
                  placeholder: a(o)("admin.ops.alertRules.form.groupPlaceholder"),
                  error: L.value && !y.value
                }, null, 8, ["modelValue", "options", "placeholder", "error"]),
                e("p", my, t(L.value ? a(o)("admin.ops.alertRules.hints.groupRequired") : a(o)("admin.ops.alertRules.hints.groupOptional")), 1)
              ]),
              e("div", null, [
                e("label", gy, t(a(o)("admin.ops.alertRules.form.threshold")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": g[5] || (g[5] = (m) => v.value.threshold = m),
                  class: "input",
                  type: "number"
                }, null, 512), [
                  [
                    ce,
                    v.value.threshold,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              e("div", null, [
                e("label", xy, t(a(o)("admin.ops.alertRules.form.severity")), 1),
                N(xe, {
                  modelValue: v.value.severity,
                  "onUpdate:modelValue": g[6] || (g[6] = (m) => v.value.severity = m),
                  options: H.value
                }, null, 8, ["modelValue", "options"])
              ]),
              e("div", null, [
                e("label", vy, t(a(o)("admin.ops.alertRules.form.window")), 1),
                N(xe, {
                  modelValue: v.value.window_minutes,
                  "onUpdate:modelValue": g[7] || (g[7] = (m) => v.value.window_minutes = m),
                  options: q.value
                }, null, 8, ["modelValue", "options"])
              ]),
              e("div", null, [
                e("label", _y, t(a(o)("admin.ops.alertRules.form.sustained")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": g[8] || (g[8] = (m) => v.value.sustained_minutes = m),
                  class: "input",
                  type: "number",
                  min: "1",
                  max: "1440"
                }, null, 512), [
                  [
                    ce,
                    v.value.sustained_minutes,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              e("div", null, [
                e("label", fy, t(a(o)("admin.ops.alertRules.form.cooldown")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": g[9] || (g[9] = (m) => v.value.cooldown_minutes = m),
                  class: "input",
                  type: "number",
                  min: "0",
                  max: "1440"
                }, null, 512), [
                  [
                    ce,
                    v.value.cooldown_minutes,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              e("div", yy, [
                e("span", hy, t(a(o)("admin.ops.alertRules.form.enabled")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": g[10] || (g[10] = (m) => v.value.enabled = m),
                  type: "checkbox",
                  class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                }, null, 512), [
                  [$t, v.value.enabled]
                ])
              ]),
              e("div", by, [
                e("span", ky, t(a(o)("admin.ops.alertRules.form.notifyEmail")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": g[11] || (g[11] = (m) => v.value.notify_email = m),
                  type: "checkbox",
                  class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                }, null, 512), [
                  [$t, v.value.notify_email]
                ])
              ])
            ])
          ])
        ]),
        _: 1
      }, 8, ["show", "title"]),
      N(zs, {
        show: j.value,
        title: a(o)("admin.ops.alertRules.deleteConfirmTitle"),
        message: a(o)("admin.ops.alertRules.deleteConfirmMessage"),
        confirmText: a(o)("common.delete"),
        cancelText: a(o)("common.cancel"),
        onConfirm: X,
        onCancel: pe
      }, null, 8, ["show", "title", "message", "confirmText", "cancelText"])
    ]));
  }
}), Ry = {
  key: 0,
  class: "rounded-2xl bg-red-50 p-4 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400"
}, Ty = {
  key: 3,
  class: "grid grid-cols-1 gap-6 lg:grid-cols-4"
}, Dy = { class: "lg:col-span-1 min-h-[360px]" }, Ey = { class: "lg:col-span-1 h-[360px]" }, qy = { class: "lg:col-span-2 h-[360px]" }, Ly = {
  key: 4,
  class: "grid grid-cols-1 gap-6 md:grid-cols-3"
}, zy = {
  key: 5,
  class: "grid grid-cols-1 gap-6"
}, us = 5, Gy = /* @__PURE__ */ ye({
  __name: "OpsDashboard",
  setup(h) {
    const o = Es(), s = Ds(), b = nt(), r = ps(), { t: M } = he(), S = x(() => r.opsMonitoringEnabled), f = /* @__PURE__ */ new Set(["5m", "30m", "1h", "6h", "24h", "custom"]), $ = /* @__PURE__ */ new Set(["auto", "raw", "preagg"]), D = C(!0), c = C(!1), v = C(""), P = C(/* @__PURE__ */ new Date()), O = C("1h"), p = C(""), k = C(null), L = C("auto"), y = C(null), ee = C(null), ne = `${us}h`, te = us * 60 * 60 * 1e3, Z = {
      timeRange: "tr",
      platform: "platform",
      groupId: "group_id",
      queryMode: "mode",
      fullscreen: "fullscreen",
      // Deep links
      openErrorDetails: "open_error_details",
      errorType: "error_type",
      alertRuleId: "alert_rule_id",
      openAlertRules: "open_alert_rules"
    }, me = C(!1), H = C(!1), q = x(() => {
      const w = o.query[Z.fullscreen];
      return w === "1" || w === "true";
    });
    function d() {
      const w = { ...o.query };
      delete w[Z.fullscreen], s.replace({ query: w });
    }
    function _() {
      const w = { ...o.query, [Z.fullscreen]: "1" };
      s.replace({ query: w });
    }
    function F(w) {
      w.key === "Escape" && q.value && d();
    }
    let R = null, T = 0;
    function j(w) {
      return !!w && typeof w == "object" && "code" in w && w.code === "ERR_CANCELED";
    }
    function A() {
      R && (R.abort(), R = null);
    }
    const G = (w) => {
      const U = o.query[w];
      return typeof U == "string" ? U : Array.isArray(U) && typeof U[0] == "string" ? U[0] : "";
    }, X = (w) => {
      const U = G(w);
      if (!U) return null;
      const K = Number.parseInt(U, 10);
      return Number.isFinite(K) ? K : null;
    }, pe = () => {
      const w = G(Z.timeRange);
      w && f.has(w) && (O.value = w), p.value = G(Z.platform) || "";
      const U = X(Z.groupId);
      k.value = typeof U == "number" && U > 0 ? U : null;
      const K = G(Z.queryMode);
      if (K && $.has(K))
        L.value = K;
      else {
        const Ee = r.opsQueryModeDefault || "auto";
        L.value = $.has(Ee) ? Ee : "auto";
      }
      const Qe = G(Z.openAlertRules);
      (Qe === "1" || Qe === "true") && (je.value = !0);
      const st = X(Z.alertRuleId);
      typeof st == "number" && st > 0 && (je.value = !0);
      const Ie = G(Z.openErrorDetails);
      if (Ie === "1" || Ie === "true") {
        const Ee = G(Z.errorType);
        Me.value = Ee === "upstream" ? "upstream" : "request", ke.value = !0;
      }
    }, B = () => {
      const w = { ...o.query };
      return Object.values(Z).forEach((U) => {
        delete w[U];
      }), O.value !== "1h" && (w[Z.timeRange] = O.value), p.value && (w[Z.platform] = p.value), typeof k.value == "number" && k.value > 0 && (w[Z.groupId] = String(k.value)), L.value !== "auto" && (w[Z.queryMode] = L.value), w;
    }, g = Ps(async () => {
      if (me.value) return;
      const w = B(), U = o.query, K = Object.keys(w), Qe = Object.keys(U);
      if (!(K.length === Qe.length && K.every((Ee) => String(U[Ee] ?? "") === String(w[Ee] ?? ""))))
        try {
          H.value = !0, await s.replace({ query: w });
        } finally {
          H.value = !1;
        }
    }, 250), m = C(null), z = C(null), le = C(null), Le = C(!1), ze = C(null), Te = C(!1), De = C(null), Ne = C(!1), W = C(null), I = C(!1), V = C(null), se = C(!1), ue = C(null), be = C(!1), ke = C(!1), Me = C("request"), He = C(!1), tt = C({
      title: "",
      kind: "all",
      sort: "created_at_desc"
    }), Je = C(!1), je = C(!1);
    pe();
    const Ze = C(!0), it = C(!1), Be = C(!1), at = C(3e4), we = C(0), Se = C(0), { pause: qt, resume: vt } = js(
      () => {
        if (Be.value && S.value && !D.value) {
          if (we.value <= 0) {
            Ae();
            return;
          }
          we.value -= 1;
        }
      },
      1e3,
      { immediate: !1 }
    );
    async function Pe() {
      try {
        const w = await re.getAdvancedSettings();
        Ze.value = w.display_alert_events, it.value = w.display_openai_token_stats, Be.value = w.auto_refresh_enabled, at.value = w.auto_refresh_interval_seconds * 1e3, we.value = w.auto_refresh_interval_seconds;
      } catch (w) {
        console.error("[OpsDashboard] Failed to load dashboard advanced settings", w), Ze.value = !0, it.value = !1, Be.value = !1, at.value = 3e4, we.value = 0;
      }
    }
    function _t(w) {
      p.value = w || "", k.value = null;
    }
    function ft(w) {
      const U = Number.isFinite(w) && w > 0 ? w : null;
      k.value = U;
    }
    function dt(w) {
      const U = {
        title: M("admin.ops.requestDetails.title"),
        kind: "all",
        sort: "created_at_desc"
      };
      tt.value = { ...U, ...w ?? {} }, tt.value.title || (tt.value.title = U.title), ke.value = !1, be.value = !1, He.value = !0;
    }
    function ut(w) {
      Me.value = w, He.value = !1, be.value = !1, ke.value = !0;
    }
    function Vt(w) {
      typeof w == "string" && f.has(w) && (O.value = w);
    }
    function yt(w, U) {
      y.value = w, ee.value = U;
    }
    async function ht() {
      await Pe(), Mt(), Ae();
    }
    function Ft(w) {
      p.value = typeof w == "string" ? w : "";
    }
    function bt(w) {
      if (w === null) {
        k.value = null;
        return;
      }
      if (typeof w == "number") {
        k.value = w > 0 ? w : null;
        return;
      }
      if (typeof w == "string") {
        const U = Number.parseInt(w, 10);
        k.value = Number.isFinite(U) && U > 0 ? U : null;
      }
    }
    function Ot(w) {
      typeof w == "string" && $.has(w) && (L.value = w);
    }
    function ct(w) {
      ue.value = w, ke.value = !1, He.value = !1, be.value = !0;
    }
    function Ge() {
      const w = {
        platform: p.value || void 0,
        group_id: k.value ?? void 0,
        mode: L.value
      };
      return O.value === "custom" ? y.value && ee.value ? (w.start_time = y.value, w.end_time = ee.value) : w.time_range = "1h" : w.time_range = O.value, w;
    }
    function Lt() {
      const w = {
        platform: p.value || void 0,
        group_id: k.value ?? void 0,
        mode: L.value
      }, U = /* @__PURE__ */ new Date(), K = new Date(U.getTime() - te);
      return w.start_time = K.toISOString(), w.end_time = U.toISOString(), w;
    }
    async function kt(w, U) {
      if (S.value)
        try {
          const K = await re.getDashboardOverview(Ge(), { signal: U });
          if (w !== T) return;
          m.value = K;
        } catch (K) {
          if (w !== T || j(K)) return;
          m.value = null, b.showError((K == null ? void 0 : K.message) || M("admin.ops.failedToLoadOverview"));
        }
    }
    async function pt(w, U) {
      if (S.value) {
        Te.value = !0;
        try {
          const K = await re.getThroughputTrend(Lt(), { signal: U });
          if (w !== T) return;
          ze.value = K;
        } catch (K) {
          if (w !== T || j(K)) return;
          ze.value = null, b.showError((K == null ? void 0 : K.message) || M("admin.ops.failedToLoadSwitchTrend"));
        } finally {
          w === T && (Te.value = !1);
        }
      }
    }
    async function rt(w, U) {
      if (S.value) {
        Le.value = !0;
        try {
          const K = await re.getThroughputTrend(Ge(), { signal: U });
          if (w !== T) return;
          le.value = K;
        } catch (K) {
          if (w !== T || j(K)) return;
          le.value = null, b.showError((K == null ? void 0 : K.message) || M("admin.ops.failedToLoadThroughputTrend"));
        } finally {
          w === T && (Le.value = !1);
        }
      }
    }
    async function jt(w, U) {
      if (S.value) {
        Le.value = !0, I.value = !0;
        try {
          const K = await re.getDashboardSnapshotV2(Ge(), { signal: U });
          if (w !== T) return;
          m.value = K.overview, le.value = K.throughput_trend, W.value = K.error_trend;
        } catch (K) {
          if (w !== T || j(K)) return;
          await Promise.all([
            kt(w, U),
            rt(w, U),
            ot(w, U)
          ]);
        } finally {
          w === T && (Le.value = !1, I.value = !1);
        }
      }
    }
    async function Pt(w, U) {
      if (S.value) {
        Ne.value = !0;
        try {
          const K = await re.getLatencyHistogram(Ge(), { signal: U });
          if (w !== T) return;
          De.value = K;
        } catch (K) {
          if (w !== T || j(K)) return;
          De.value = null, b.showError((K == null ? void 0 : K.message) || M("admin.ops.failedToLoadLatencyHistogram"));
        } finally {
          w === T && (Ne.value = !1);
        }
      }
    }
    async function ot(w, U) {
      if (S.value) {
        I.value = !0;
        try {
          const K = await re.getErrorTrend(Ge(), { signal: U });
          if (w !== T) return;
          W.value = K;
        } catch (K) {
          if (w !== T || j(K)) return;
          W.value = null, b.showError((K == null ? void 0 : K.message) || M("admin.ops.failedToLoadErrorTrend"));
        } finally {
          w === T && (I.value = !1);
        }
      }
    }
    async function mt(w, U) {
      if (S.value) {
        se.value = !0;
        try {
          const K = await re.getErrorDistribution(Ge(), { signal: U });
          if (w !== T) return;
          V.value = K;
        } catch (K) {
          if (w !== T || j(K)) return;
          V.value = null, b.showError((K == null ? void 0 : K.message) || M("admin.ops.failedToLoadErrorDistribution"));
        } finally {
          w === T && (se.value = !1);
        }
      }
    }
    async function zt(w, U) {
      S.value && await Promise.all([
        Pt(w, U),
        mt(w, U)
      ]);
    }
    function gt(w) {
      return !!w && typeof w == "object" && "code" in w && typeof w.code == "string" && w.code === "OPS_DISABLED";
    }
    async function Ae() {
      if (!S.value) return;
      A(), T += 1;
      const w = T;
      R = new AbortController(), D.value = !0, v.value = "";
      try {
        if (await Promise.all([
          jt(w, R.signal),
          pt(w, R.signal)
        ]), w !== T) return;
        P.value = /* @__PURE__ */ new Date(), Se.value += 1, Be.value && (we.value = Math.floor(at.value / 1e3)), zt(w, R.signal);
      } catch (U) {
        gt(U) || (console.error("[ops] failed to fetch dashboard data", U), v.value = M("admin.ops.failedToLoadData"));
      } finally {
        w === T && (D.value = !1, c.value = !0);
      }
    }
    _e(
      () => [O.value, p.value, k.value, L.value],
      () => {
        me.value || (S.value && Ae(), g());
      }
    ), _e(
      () => o.query,
      () => {
        if (H.value) return;
        const w = O.value, U = p.value, K = k.value;
        me.value = !0, pe(), me.value = !1, (w !== O.value || U !== p.value || K !== k.value) && S.value && Ae();
      }
    ), St(async () => {
      if (window.addEventListener("keydown", F), await r.fetch(), !r.opsMonitoringEnabled) {
        await s.replace("/admin/settings");
        return;
      }
      Mt(), await Pe(), S.value && await Ae(), Be.value && vt();
    });
    async function Mt() {
      try {
        const w = await re.getMetricThresholds();
        z.value = w || null;
      } catch (w) {
        console.warn("[OpsDashboard] Failed to load thresholds", w), z.value = null;
      }
    }
    return Ts(() => {
      window.removeEventListener("keydown", F), A(), qt();
    }), _e(Be, (w) => {
      w ? (we.value = Math.floor(at.value / 1e3), vt()) : (qt(), we.value = 0);
    }), _e(Je, async (w) => {
      w || await Pe();
    }), (w, U) => {
      var K, Qe, st, Ie, Ee;
      return n(), i("div", {
        class: J([q.value ? "flex min-h-screen flex-col justify-center bg-gray-50 p-4 dark:bg-dark-950 md:p-6" : "", "space-y-6 pb-12"])
      }, [
        v.value ? (n(), i("div", Ry, t(v.value), 1)) : E("", !0),
        D.value && !c.value ? (n(), ie(An, {
          key: 1,
          fullscreen: q.value
        }, null, 8, ["fullscreen"])) : S.value ? (n(), ie(yn, {
          key: 2,
          overview: m.value,
          platform: p.value,
          "group-id": k.value,
          "time-range": O.value,
          "query-mode": L.value,
          loading: D.value,
          "last-updated": P.value,
          thresholds: z.value,
          "auto-refresh-enabled": Be.value,
          "auto-refresh-countdown": we.value,
          fullscreen: q.value,
          "custom-start-time": y.value,
          "custom-end-time": ee.value,
          "onUpdate:timeRange": Vt,
          "onUpdate:platform": Ft,
          "onUpdate:group": bt,
          "onUpdate:queryMode": Ot,
          "onUpdate:customTimeRange": yt,
          onRefresh: Ae,
          onOpenRequestDetails: dt,
          onOpenErrorDetails: ut,
          onOpenSettings: U[0] || (U[0] = (Re) => Je.value = !0),
          onOpenAlertRules: U[1] || (U[1] = (Re) => je.value = !0),
          onEnterFullscreen: _,
          onExitFullscreen: d
        }, null, 8, ["overview", "platform", "group-id", "time-range", "query-mode", "loading", "last-updated", "thresholds", "auto-refresh-enabled", "auto-refresh-countdown", "fullscreen", "custom-start-time", "custom-end-time"])) : E("", !0),
        S.value && !(D.value && !c.value) ? (n(), i("div", Ty, [
          e("div", Dy, [
            N(Vl, {
              "platform-filter": p.value,
              "group-id-filter": k.value,
              "refresh-token": Se.value
            }, null, 8, ["platform-filter", "group-id-filter", "refresh-token"])
          ]),
          e("div", Ey, [
            N(Hc, {
              points: ((K = ze.value) == null ? void 0 : K.points) ?? [],
              loading: Te.value,
              "time-range": ne,
              fullscreen: q.value
            }, null, 8, ["points", "loading", "fullscreen"])
          ]),
          e("div", qy, [
            N(Vc, {
              points: ((Qe = le.value) == null ? void 0 : Qe.points) ?? [],
              "by-platform": ((st = le.value) == null ? void 0 : st.by_platform) ?? [],
              "top-groups": ((Ie = le.value) == null ? void 0 : Ie.top_groups) ?? [],
              loading: Le.value,
              "time-range": O.value,
              fullscreen: q.value,
              onSelectPlatform: _t,
              onSelectGroup: ft,
              onOpenDetails: dt
            }, null, 8, ["points", "by-platform", "top-groups", "loading", "time-range", "fullscreen"])
          ])
        ])) : E("", !0),
        S.value && !(D.value && !c.value) ? (n(), i("div", Ly, [
          N(_c, {
            "latency-data": De.value,
            loading: Ne.value
          }, null, 8, ["latency-data", "loading"]),
          N(Ed, {
            data: V.value,
            loading: se.value,
            onOpenDetails: U[2] || (U[2] = (Re) => ut("request"))
          }, null, 8, ["data", "loading"]),
          N(uc, {
            points: ((Ee = W.value) == null ? void 0 : Ee.points) ?? [],
            loading: I.value,
            "time-range": O.value,
            onOpenRequestErrors: U[3] || (U[3] = (Re) => ut("request")),
            onOpenUpstreamErrors: U[4] || (U[4] = (Re) => ut("upstream"))
          }, null, 8, ["points", "loading", "time-range"])
        ])) : E("", !0),
        S.value && it.value && !(D.value && !c.value) ? (n(), i("div", zy, [
          N(Im, {
            "platform-filter": p.value,
            "group-id-filter": k.value,
            "refresh-token": Se.value
          }, null, 8, ["platform-filter", "group-id-filter", "refresh-token"])
        ])) : E("", !0),
        S.value && Ze.value && !(D.value && !c.value) ? (n(), ie(Mp, { key: 6 })) : E("", !0),
        S.value && !(D.value && !c.value) ? (n(), ie(Xg, {
          key: 7,
          "platform-filter": p.value,
          "refresh-token": Se.value
        }, null, 8, ["platform-filter", "refresh-token"])) : E("", !0),
        q.value ? E("", !0) : (n(), i(de, { key: 8 }, [
          N(sf, {
            show: Je.value,
            onClose: U[5] || (U[5] = (Re) => Je.value = !1),
            onSaved: ht
          }, null, 8, ["show"]),
          N(et, {
            show: je.value,
            title: a(M)("admin.ops.alertRules.title"),
            width: "extra-wide",
            onClose: U[6] || (U[6] = (Re) => je.value = !1)
          }, {
            default: ve(() => [
              N(Sy)
            ]),
            _: 1
          }, 8, ["show", "title"]),
          N(ec, {
            show: ke.value,
            "time-range": O.value,
            "custom-start-time": y.value,
            "custom-end-time": ee.value,
            platform: p.value,
            "group-id": k.value,
            "error-type": Me.value,
            "onUpdate:show": U[7] || (U[7] = (Re) => ke.value = Re),
            onOpenErrorDetail: ct
          }, null, 8, ["show", "time-range", "custom-start-time", "custom-end-time", "platform", "group-id", "error-type"]),
          N(vd, {
            show: be.value,
            "onUpdate:show": U[8] || (U[8] = (Re) => be.value = Re),
            "error-id": ue.value,
            "error-type": Me.value
          }, null, 8, ["show", "error-id", "error-type"]),
          N(Zx, {
            modelValue: He.value,
            "onUpdate:modelValue": U[9] || (U[9] = (Re) => He.value = Re),
            "time-range": O.value,
            preset: tt.value,
            platform: p.value,
            "group-id": k.value,
            onOpenErrorDetail: ct
          }, null, 8, ["modelValue", "time-range", "preset", "platform", "group-id"])
        ], 64))
      ], 2);
    };
  }
});
export {
  Gy as default
};
