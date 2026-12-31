import { d as ye, c as be, w as _e, b as St, f as i, q as J, g as e, l as W, h as t, i as a, F as ie, n as q, j as B, p as ge, B as le, x as xt, I as ve, s as x, a as C, e as n, m as oe, v as ue, _ as Oe, Q as Ss, y as Rs, u as lt, r as Bt, z as $t, E as Ts, J as wt, A as ss, o as Ds, Z as Es, $ as qs } from "./cnProviderAdminLeaf-Cu_XRRMi.js";
import { _ as st } from "./BaseDialog.vue_vue_type_script_setup_true_lang-Asex5-uY.js";
import { b as cs, S as xe, o as re, C as Ls, c as zs, _ as Ms } from "./ConfirmDialog.vue_vue_type_script_setup_true_lang-BA-g6yi_.js";
import { u as ps } from "./adminSettings-C0Rk8eLC.js";
import { _ as fe } from "./HelpTooltip.vue_vue_type_script_setup_true_lang-CVCmqkeh.js";
import { m as As, k as Ue, f as as, b as Is } from "./format-DSx1MbtS.js";
import { u as ms } from "./useClipboard-C_snro_O.js";
import { C as Rt, A as Vs, p as Tt, b as Dt, D as Fs, e as Qt, d as Wt, L as At, P as Kt, c as It, i as Jt, f as Zt, B as Os, j as js, k as Et, a as Ps, u as Us } from "./index-DeBeYHe1.js";
import { _ as it } from "./EmptyState.vue_vue_type_script_setup_true_lang-BZ6fYzN4.js";
import { D as Ns, P as Yt } from "./Pagination-BxLBaA2P.js";
import { a as Hs } from "./apiError-CZ75-ey5.js";
import { _ as Le } from "./Toggle.vue_vue_type_script_setup_true_lang-dR4Rug-V.js";
function Bs(f) {
  const o = {
    P0: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    P1: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900/30 dark:text-zo-alert-400",
    P2: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900/30 dark:text-zo-alert-400",
    P3: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
  };
  return o[String(f || "")] || o.P3;
}
function Ke(f) {
  const o = new Date(f);
  return Number.isNaN(o.getTime()) ? "" : `${String(o.getMonth() + 1).padStart(2, "0")}-${String(o.getDate()).padStart(2, "0")} ${String(o.getHours()).padStart(2, "0")}:${String(o.getMinutes()).padStart(2, "0")}:${String(o.getSeconds()).padStart(2, "0")}`;
}
function Ct(f) {
  return f.reduce((o, s) => {
    const b = typeof s == "number" && Number.isFinite(s) ? s : 0;
    return o + b;
  }, 0);
}
function Gt(f) {
  const o = (f || "").trim();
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
function Xt(f, o) {
  if (!f) return "";
  const s = new Date(f);
  return Number.isNaN(s.getTime()) ? "" : Gt(o) >= 1440 ? `${String(s.getMonth() + 1).padStart(2, "0")}-${String(s.getDate()).padStart(2, "0")} ${String(s.getHours()).padStart(2, "0")}:${String(s.getMinutes()).padStart(2, "0")}` : `${String(s.getHours()).padStart(2, "0")}:${String(s.getMinutes()).padStart(2, "0")}`;
}
function rs(f) {
  return typeof f != "number" || !Number.isFinite(f) || f < 0 ? "-" : f === 0 ? "0 MB" : As(f * 1024 * 1024, 1);
}
const Gs = { class: "flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4 dark:border-dark-700" }, Qs = { class: "flex items-center gap-2 text-xl font-black text-gray-900 dark:text-white" }, Ws = {
  key: 0,
  class: "mt-1 flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400"
}, Ks = ["title"], Js = { class: "relative flex h-2 w-2" }, Zs = { class: "flex flex-wrap items-center gap-3" }, Ys = ["disabled", "title"], Xs = {
  key: 3,
  class: "mx-1 hidden h-4 w-[1px] bg-gray-200 dark:bg-dark-700 sm:block"
}, ea = ["title"], ta = { class: "hidden sm:inline" }, sa = ["title"], aa = { class: "hidden sm:inline" }, ra = ["title"], oa = {
  key: 0,
  class: "grid grid-cols-1 gap-6 lg:grid-cols-12"
}, na = { class: "grid h-full grid-cols-1 gap-6 md:grid-cols-[200px_1fr] md:items-center" }, la = { class: "group relative flex cursor-pointer flex-col items-center justify-center rounded-xl py-2 transition-all hover:bg-white/60 dark:hover:bg-dark-800/60 md:border-r md:border-gray-200 md:pr-6 dark:md:border-dark-700" }, ia = { class: "pointer-events-none absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100 md:left-full md:top-0 md:ml-2 md:mt-0 md:translate-x-0" }, da = { class: "rounded-xl bg-white p-4 shadow-xl ring-1 ring-black/5 dark:bg-dark-800 dark:ring-white/10" }, ua = { class: "mb-3 border-b border-gray-100 pb-2 text-sm font-bold text-gray-900 dark:border-dark-700 dark:text-white flex items-center gap-2" }, ca = { class: "space-y-3" }, pa = { class: "mt-0.5 shrink-0" }, ma = {
  key: 0,
  class: "h-4 w-4 text-red-500",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, ga = {
  key: 1,
  class: "h-4 w-4 text-zo-alert-500",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, xa = {
  key: 2,
  class: "h-4 w-4 text-blue-500",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, va = { class: "flex-1" }, _a = { class: "text-xs font-semibold text-gray-900 dark:text-white" }, fa = { class: "mt-0.5 text-[11px] text-gray-500 dark:text-gray-400" }, ya = {
  key: 0,
  class: "mt-1 text-[11px] text-blue-600 dark:text-blue-400 flex items-center gap-1"
}, ha = { class: "mt-3 border-t border-gray-100 pt-2 text-[10px] text-gray-400 dark:border-dark-700" }, ba = { class: "relative flex items-center justify-center" }, ka = ["width", "height"], $a = ["cx", "cy", "r", "stroke-width"], wa = ["cx", "cy", "r", "stroke-width", "stroke", "stroke-dasharray", "stroke-dashoffset"], Ca = { class: "absolute flex flex-col items-center" }, Sa = {
  key: 0,
  class: "mt-4 text-center"
}, Ra = { class: "flex items-center justify-center gap-1 text-xs font-medium text-gray-500" }, Ta = { class: "flex h-full flex-col justify-center py-2" }, Da = { class: "mb-3 flex flex-wrap items-center justify-between gap-2" }, Ea = { class: "flex items-center gap-2" }, qa = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, La = { class: "flex flex-wrap gap-1" }, za = ["onClick"], Ma = { class: "mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-2" }, Aa = { class: "flex items-baseline gap-1.5" }, Ia = { class: "flex items-baseline gap-1.5" }, Va = { class: "grid grid-cols-2 gap-3" }, Fa = { class: "flex items-baseline gap-1.5" }, Oa = { class: "font-black text-gray-900 dark:text-white" }, ja = { class: "flex items-baseline gap-1.5" }, Pa = { class: "font-black text-gray-900 dark:text-white" }, Ua = { class: "text-xs" }, Na = { class: "flex items-baseline gap-1.5" }, Ha = { class: "font-black text-gray-900 dark:text-white" }, Ba = { class: "flex items-baseline gap-1.5" }, Ga = { class: "font-black text-gray-900 dark:text-white" }, Qa = { class: "text-xs" }, Wa = { class: "grid h-full grid-cols-1 content-center gap-4 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3" }, Ka = {
  class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900",
  style: { order: "1" }
}, Ja = { class: "flex items-center justify-between" }, Za = { class: "flex items-center gap-1" }, Ya = { class: "text-[10px] font-bold uppercase text-gray-400" }, Xa = { class: "mt-2 space-y-2 text-xs" }, er = { class: "flex justify-between" }, tr = { class: "text-gray-500" }, sr = { class: "font-bold text-gray-900 dark:text-white" }, ar = { class: "flex justify-between" }, rr = { class: "text-gray-500" }, or = { class: "font-bold text-gray-900 dark:text-white" }, nr = { class: "flex justify-between" }, lr = { class: "text-gray-500" }, ir = { class: "font-bold text-gray-900 dark:text-white" }, dr = { class: "flex justify-between" }, ur = { class: "text-gray-500" }, cr = { class: "font-bold text-gray-900 dark:text-white" }, pr = {
  class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900",
  style: { order: "2" }
}, mr = { class: "flex items-center justify-between" }, gr = { class: "flex items-center gap-2" }, xr = { class: "text-[10px] font-bold uppercase text-gray-400" }, vr = { class: "mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-dark-700" }, _r = { class: "mt-3 text-xs" }, fr = { class: "flex justify-between" }, yr = { class: "text-gray-500" }, hr = { class: "font-bold text-gray-900 dark:text-white" }, br = {
  class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900",
  style: { order: "4" }
}, kr = { class: "flex items-center justify-between" }, $r = { class: "flex items-center gap-1" }, wr = { class: "text-[10px] font-bold uppercase text-gray-400" }, Cr = { class: "mt-2 flex items-baseline gap-2" }, Sr = { class: "text-3xl font-black text-gray-900 dark:text-white" }, Rr = { class: "mt-3 grid grid-cols-1 gap-x-3 gap-y-1 text-xs 2xl:grid-cols-2" }, Tr = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Dr = { class: "font-bold text-gray-900 dark:text-white" }, Er = { class: "flex items-baseline gap-1 whitespace-nowrap" }, qr = { class: "font-bold text-gray-900 dark:text-white" }, Lr = { class: "flex items-baseline gap-1 whitespace-nowrap" }, zr = { class: "font-bold text-gray-900 dark:text-white" }, Mr = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Ar = { class: "font-bold text-gray-900 dark:text-white" }, Ir = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Vr = { class: "font-bold text-gray-900 dark:text-white" }, Fr = {
  class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900",
  style: { order: "5" }
}, Or = { class: "flex items-center justify-between" }, jr = { class: "flex items-center gap-1" }, Pr = { class: "mt-2 flex items-baseline gap-2" }, Ur = { class: "mt-3 grid grid-cols-1 gap-x-3 gap-y-1 text-xs 2xl:grid-cols-2" }, Nr = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Hr = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Br = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Gr = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Qr = { class: "flex items-baseline gap-1 whitespace-nowrap" }, Wr = {
  class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900",
  style: { order: "3" }
}, Kr = { class: "flex items-center justify-between" }, Jr = { class: "flex items-center gap-1" }, Zr = { class: "text-[10px] font-bold uppercase text-gray-400" }, Yr = { class: "mt-3 space-y-1 text-xs" }, Xr = { class: "flex justify-between" }, eo = { class: "text-gray-500" }, to = { class: "font-bold text-gray-900 dark:text-white" }, so = { class: "flex justify-between" }, ao = { class: "text-gray-500" }, ro = { class: "font-bold text-gray-900 dark:text-white" }, oo = {
  class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900",
  style: { order: "6" }
}, no = { class: "flex items-center justify-between" }, lo = { class: "flex items-center gap-1" }, io = { class: "text-[10px] font-bold uppercase text-gray-400" }, uo = { class: "mt-3 space-y-1 text-xs" }, co = { class: "flex justify-between" }, po = { class: "text-gray-500" }, mo = { class: "font-bold text-gray-900 dark:text-white" }, go = { class: "flex justify-between" }, xo = { class: "font-bold text-gray-900 dark:text-white" }, vo = {
  class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900",
  "data-testid": "output-tps-card",
  style: { order: "7" }
}, _o = { class: "flex items-center gap-1" }, fo = { class: "text-[10px] font-bold uppercase text-gray-400" }, yo = { class: "mt-2 flex flex-wrap items-baseline gap-2" }, ho = {
  class: "text-3xl font-black text-gray-900 dark:text-white",
  "data-testid": "output-tps-p50"
}, bo = { class: "mt-3 grid grid-cols-1 gap-x-3 gap-y-1 text-xs 2xl:grid-cols-2" }, ko = { class: "text-gray-500" }, $o = ["data-testid"], wo = {
  class: "mt-2 text-xs text-gray-500",
  "data-testid": "output-tps-samples"
}, Co = {
  key: 1,
  class: "mt-2 border-t border-gray-100 pt-4 dark:border-dark-700"
}, So = { class: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" }, Ro = { class: "rounded-xl bg-gray-50 p-3 dark:bg-dark-900" }, To = { class: "flex items-center gap-1" }, Do = {
  key: 0,
  class: "mt-1 text-[10px] text-gray-500 dark:text-gray-400"
}, Eo = { class: "rounded-xl bg-gray-50 p-3 dark:bg-dark-900" }, qo = { class: "flex items-center gap-1" }, Lo = { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, zo = {
  key: 0,
  class: "mt-1 text-[10px] text-gray-500 dark:text-gray-400"
}, Mo = { class: "rounded-xl bg-gray-50 p-3 dark:bg-dark-900" }, Ao = { class: "flex items-center gap-1" }, Io = { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, Vo = {
  key: 0,
  class: "mt-1 text-[10px] text-gray-500 dark:text-gray-400"
}, Fo = { key: 0 }, Oo = { class: "rounded-xl bg-gray-50 p-3 dark:bg-dark-900" }, jo = { class: "flex items-center gap-1" }, Po = {
  key: 0,
  class: "mt-1 text-[10px] text-gray-500 dark:text-gray-400"
}, Uo = { key: 0 }, No = { key: 1 }, Ho = { class: "rounded-xl bg-gray-50 p-3 dark:bg-dark-900" }, Bo = { class: "flex items-center gap-1" }, Go = { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, Qo = {
  key: 0,
  class: "mt-1 text-[10px] text-gray-500 dark:text-gray-400"
}, Wo = { class: "font-mono" }, Ko = { key: 0 }, Jo = { class: "font-mono" }, Zo = { class: "rounded-xl bg-gray-50 p-3 dark:bg-dark-900" }, Yo = { class: "flex items-center justify-between gap-2" }, Xo = { class: "flex items-center gap-1" }, en = { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, tn = {
  key: 0,
  class: "mt-1 text-[10px] text-gray-500 dark:text-gray-400"
}, sn = { class: "font-mono" }, an = { class: "font-mono" }, rn = {
  key: 0,
  class: "text-sm text-gray-500 dark:text-gray-400"
}, on = {
  key: 1,
  class: "space-y-3"
}, nn = { class: "flex items-center justify-between gap-3" }, ln = { class: "truncate text-sm font-semibold text-gray-900 dark:text-white" }, dn = { class: "flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400" }, un = {
  key: 0,
  class: "font-mono"
}, cn = { class: "mt-2 grid grid-cols-1 gap-2 text-xs text-gray-600 dark:text-gray-300 sm:grid-cols-2" }, pn = { class: "font-mono" }, mn = { class: "font-mono" }, gn = { class: "font-mono" }, xn = {
  key: 0,
  class: "mt-3 rounded-lg bg-rose-50 p-2 text-xs text-rose-700 dark:bg-rose-900/20 dark:text-rose-300"
}, vn = { class: "space-y-4" }, _n = { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, fn = { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, yn = { class: "flex justify-end gap-3 pt-2" }, os = 8e3, ns = 15e3, hn = /* @__PURE__ */ ye({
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
  setup(f, { emit: o }) {
    const s = f, b = o, { t: r } = be(), M = ps(), R = C("1min"), y = x(() => s.overview ?? null), w = x(() => {
      var d;
      return ((d = y.value) == null ? void 0 : d.system_metrics) ?? null;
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
      const d = c[s.timeRange] ?? 60;
      return ["1min", "5min", "30min", "1h"].filter((l) => D[l] <= d);
    });
    _e(
      () => s.timeRange,
      () => {
        R.value = "1min", m();
      }
    );
    const U = C(!1), O = C(""), p = C("");
    function k(d, l) {
      const Y = new Date(d), we = new Date(l), We = (Ve) => {
        const et = String(Ve.getMonth() + 1).padStart(2, "0"), se = String(Ve.getDate()).padStart(2, "0"), Fe = String(Ve.getHours()).padStart(2, "0"), tt = String(Ve.getMinutes()).padStart(2, "0");
        return `${et}-${se} ${Fe}:${tt}`;
      };
      return `${We(Y)} ~ ${We(we)}`;
    }
    const L = C([]), h = x(() => [
      { value: "", label: r("common.all") },
      ...Ls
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
    ]), ce = x(() => {
      const d = s.platform ? L.value.filter((l) => l.platform === s.platform) : L.value;
      return [{ value: null, label: r("common.all") }, ...d.map((l) => ({ value: l.id, label: l.name }))];
    });
    _e(
      () => s.platform,
      (d) => {
        if (!d) return;
        const l = L.value.find((Y) => Y.id === s.groupId);
        l && l.platform !== d && b("update:group", null);
      }
    ), St(async () => {
      try {
        const d = await cs.groups.getAll();
        L.value = d.map((l) => ({ id: l.id, name: l.name, platform: l.platform }));
      } catch (d) {
        console.error("[OpsDashboardHeader] Failed to load groups", d), L.value = [];
      }
    });
    function te(d) {
      b("update:platform", String(d || ""));
    }
    function Z(d) {
      if (d === null || d === "" || typeof d == "boolean") {
        b("update:group", null);
        return;
      }
      const l = typeof d == "number" ? d : Number.parseInt(String(d), 10);
      b("update:group", Number.isFinite(l) && l > 0 ? l : null);
    }
    function me(d) {
      const l = String(d || "1h");
      if (l === "custom") {
        const Y = /* @__PURE__ */ new Date(), we = new Date(Y.getTime() - 3600 * 1e3);
        O.value = as(we.getTime() / 1e3), p.value = as(Y.getTime() / 1e3), U.value = !0;
      } else
        b("update:timeRange", l);
    }
    function Q() {
      if (!O.value || !p.value) return;
      const d = new Date(O.value).toISOString(), l = new Date(p.value).toISOString();
      b("update:customTimeRange", d, l), b("update:timeRange", "custom"), U.value = !1;
    }
    function T() {
      U.value = !1;
    }
    function u(d) {
      b("openRequestDetails", d);
    }
    function _(d) {
      b("openErrorDetails", d);
    }
    function V(d) {
      var we;
      if (d == null) return "normal";
      const l = (we = s.thresholds) == null ? void 0 : we.sla_percent_min;
      if (l == null) return "normal";
      const Y = 0.1;
      return d < l ? "critical" : d < l + Y ? "warning" : "normal";
    }
    function E(d) {
      var Y;
      if (d == null) return "normal";
      const l = (Y = s.thresholds) == null ? void 0 : Y.ttft_p99_ms_max;
      return l == null ? "normal" : d >= l ? "critical" : d >= l * 0.8 ? "warning" : "normal";
    }
    function S(d) {
      var Y;
      if (d == null) return "normal";
      const l = (Y = s.thresholds) == null ? void 0 : Y.request_error_rate_percent_max;
      return l == null ? "normal" : d >= l ? "critical" : d >= l * 0.8 ? "warning" : "normal";
    }
    function j(d) {
      var Y;
      if (d == null) return "normal";
      const l = (Y = s.thresholds) == null ? void 0 : Y.upstream_error_rate_percent_max;
      return l == null ? "normal" : d >= l ? "critical" : d >= l * 0.8 ? "warning" : "normal";
    }
    function F(d) {
      switch (d) {
        case "critical":
          return "text-red-600 dark:text-red-400";
        case "warning":
          return "text-zo-alert-600 dark:text-zo-alert-400";
        default:
          return "text-zo-signal-600 dark:text-zo-signal-400";
      }
    }
    const N = x(() => {
      var d;
      return Ue(((d = y.value) == null ? void 0 : d.request_count_total) ?? 0);
    }), X = x(() => {
      var d;
      return Ue(((d = y.value) == null ? void 0 : d.token_consumed) ?? 0);
    }), pe = C(null), G = C(!1);
    function g() {
      const d = (/* @__PURE__ */ new Date()).toISOString();
      return {
        window: R.value,
        start_time: d,
        end_time: d,
        platform: s.platform,
        group_id: s.groupId,
        qps: { current: 0, peak: 0, avg: 0 },
        tps: { current: 0, peak: 0, avg: 0 }
      };
    }
    async function m() {
      if (!G.value) {
        if (!M.opsRealtimeMonitoringEnabled) {
          pe.value = g();
          return;
        }
        G.value = !0;
        try {
          const d = await re.getRealtimeTrafficSummary(R.value, s.platform, s.groupId);
          d && d.enabled === !1 && M.setOpsRealtimeMonitoringEnabledLocal(!1), pe.value = (d == null ? void 0 : d.summary) ?? null;
        } catch (d) {
          console.error("[OpsDashboardHeader] Failed to load realtime traffic summary", d), pe.value = null;
        } finally {
          G.value = !1;
        }
      }
    }
    _e(
      () => [R.value, s.platform, s.groupId],
      () => {
        m();
      },
      { immediate: !0 }
    ), _e(
      () => M.opsRealtimeMonitoringEnabled,
      (d) => {
        d ? m() : pe.value = g();
      },
      { immediate: !0 }
    ), _e(
      () => [s.autoRefreshEnabled, s.autoRefreshCountdown, s.loading],
      ([d, l, Y]) => {
        d && (Y || l === 0 && m());
      }
    );
    const z = x(() => {
      var l, Y;
      const d = (Y = (l = pe.value) == null ? void 0 : l.qps) == null ? void 0 : Y.current;
      return typeof d == "number" && Number.isFinite(d) ? d : 0;
    }), ne = x(() => {
      var l, Y;
      const d = (Y = (l = pe.value) == null ? void 0 : l.tps) == null ? void 0 : Y.current;
      return typeof d == "number" && Number.isFinite(d) ? d : 0;
    }), ze = x(() => {
      var l, Y;
      const d = (Y = (l = pe.value) == null ? void 0 : l.qps) == null ? void 0 : Y.peak;
      return typeof d == "number" && Number.isFinite(d) ? d.toFixed(1) : "-";
    }), Ne = x(() => {
      var l, Y;
      const d = (Y = (l = pe.value) == null ? void 0 : l.tps) == null ? void 0 : Y.peak;
      return typeof d == "number" && Number.isFinite(d) ? d.toFixed(1) : "-";
    }), Me = x(() => {
      var l, Y;
      const d = (Y = (l = pe.value) == null ? void 0 : l.qps) == null ? void 0 : Y.avg;
      return typeof d == "number" && Number.isFinite(d) ? d.toFixed(1) : "-";
    }), Te = x(() => {
      var l, Y;
      const d = (Y = (l = pe.value) == null ? void 0 : l.tps) == null ? void 0 : Y.avg;
      return typeof d == "number" && Number.isFinite(d) ? d.toFixed(1) : "-";
    }), De = x(() => {
      var l, Y;
      const d = (Y = (l = y.value) == null ? void 0 : l.qps) == null ? void 0 : Y.avg;
      return typeof d != "number" ? "-" : d.toFixed(1);
    }), je = x(() => {
      var l, Y;
      const d = (Y = (l = y.value) == null ? void 0 : l.tps) == null ? void 0 : Y.avg;
      return typeof d != "number" ? "-" : d.toFixed(1);
    }), P = x(() => {
      var l, Y;
      const d = (l = y.value) == null ? void 0 : l.sla;
      return typeof d != "number" || (((Y = y.value) == null ? void 0 : Y.request_count_sla) ?? 0) <= 0 ? null : d * 100;
    }), A = x(() => {
      var l;
      const d = (l = y.value) == null ? void 0 : l.error_rate;
      return typeof d != "number" ? null : d * 100;
    }), I = x(() => {
      var l;
      const d = (l = y.value) == null ? void 0 : l.upstream_error_rate;
      return typeof d != "number" ? null : d * 100;
    }), ae = x(() => {
      var d, l;
      return ((l = (d = y.value) == null ? void 0 : d.duration) == null ? void 0 : l.p99_ms) ?? null;
    }), de = x(() => {
      var d, l;
      return ((l = (d = y.value) == null ? void 0 : d.duration) == null ? void 0 : l.p95_ms) ?? null;
    }), he = x(() => {
      var d, l;
      return ((l = (d = y.value) == null ? void 0 : d.duration) == null ? void 0 : l.p90_ms) ?? null;
    }), ke = x(() => {
      var d, l;
      return ((l = (d = y.value) == null ? void 0 : d.duration) == null ? void 0 : l.p50_ms) ?? null;
    }), Ee = x(() => {
      var d, l;
      return ((l = (d = y.value) == null ? void 0 : d.duration) == null ? void 0 : l.avg_ms) ?? null;
    }), Je = x(() => {
      var d, l;
      return ((l = (d = y.value) == null ? void 0 : d.duration) == null ? void 0 : l.max_ms) ?? null;
    }), Ze = x(() => {
      var d, l;
      return ((l = (d = y.value) == null ? void 0 : d.ttft) == null ? void 0 : l.p99_ms) ?? null;
    }), He = x(() => {
      var d, l;
      return ((l = (d = y.value) == null ? void 0 : d.ttft) == null ? void 0 : l.p95_ms) ?? null;
    }), Ye = x(() => {
      var d, l;
      return ((l = (d = y.value) == null ? void 0 : d.ttft) == null ? void 0 : l.p90_ms) ?? null;
    }), Xe = x(() => {
      var d, l;
      return ((l = (d = y.value) == null ? void 0 : d.ttft) == null ? void 0 : l.p50_ms) ?? null;
    }), Be = x(() => {
      var d, l;
      return ((l = (d = y.value) == null ? void 0 : d.ttft) == null ? void 0 : l.avg_ms) ?? null;
    }), rt = x(() => {
      var d, l;
      return ((l = (d = y.value) == null ? void 0 : d.ttft) == null ? void 0 : l.max_ms) ?? null;
    }), $e = x(() => {
      var we;
      const d = y.value;
      if (!d) return !0;
      const l = (we = d.qps) == null ? void 0 : we.current, Y = d.error_rate ?? 0;
      return (l ?? 0) === 0 && Y === 0;
    }), Se = x(() => {
      var l;
      const d = (l = y.value) == null ? void 0 : l.health_score;
      return typeof d == "number" && Number.isFinite(d) ? d : null;
    }), qt = x(() => {
      if ($e.value) return "#9ca3af";
      const d = Se.value;
      return d == null ? "#9ca3af" : d >= 90 ? "#3b82f6" : d >= 60 ? "#a78bfa" : "#ef4444";
    }), vt = x(() => {
      if ($e.value) return "text-gray-400";
      const d = Se.value;
      return d == null ? "text-gray-400" : d >= 90 ? "text-zo-signal-500" : d >= 60 ? "text-zo-alert-500" : "text-red-500";
    }), Pe = x(() => s.fullscreen ? 140 : 100), _t = x(() => s.fullscreen ? 10 : 8), ft = x(() => (Pe.value - _t.value) / 2), dt = x(() => 2 * Math.PI * ft.value), ut = x(() => {
      if ($e.value || Se.value == null) return 0;
      const d = Math.max(0, Math.min(100, Se.value));
      return dt.value - d / 100 * dt.value;
    }), Vt = x(() => {
      var se;
      const d = y.value;
      if (!d) return [];
      const l = [];
      if ($e.value)
        return l.push({
          type: "info",
          message: r("admin.ops.diagnosis.idle"),
          impact: r("admin.ops.diagnosis.idleImpact")
        }), l;
      const Y = d.system_metrics;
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
        const tt = Y.memory_usage_percent ?? 0;
        tt > 90 ? l.push({
          type: "critical",
          message: r("admin.ops.diagnosis.memoryCritical", { usage: tt.toFixed(1) }),
          impact: r("admin.ops.diagnosis.memoryCriticalImpact"),
          action: r("admin.ops.diagnosis.memoryCriticalAction")
        }) : tt > 85 && l.push({
          type: "warning",
          message: r("admin.ops.diagnosis.memoryHigh", { usage: tt.toFixed(1) }),
          impact: r("admin.ops.diagnosis.memoryHighImpact"),
          action: r("admin.ops.diagnosis.memoryHighAction")
        });
      }
      const we = ((se = d.ttft) == null ? void 0 : se.p99_ms) ?? 0;
      we > 500 && l.push({
        type: "warning",
        message: r("admin.ops.diagnosis.ttftHigh", { ttft: we.toFixed(0) }),
        impact: r("admin.ops.diagnosis.ttftHighImpact"),
        action: r("admin.ops.diagnosis.ttftHighAction")
      });
      const We = (d.upstream_error_rate ?? 0) * 100;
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
      const Ve = (d.error_rate ?? 0) * 100;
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
      const et = (d.sla ?? 0) * 100;
      return et < 90 ? l.push({
        type: "critical",
        message: r("admin.ops.diagnosis.slaCritical", { sla: et.toFixed(2) }),
        impact: r("admin.ops.diagnosis.slaCriticalImpact"),
        action: r("admin.ops.diagnosis.slaCriticalAction")
      }) : et < 98 && l.push({
        type: "warning",
        message: r("admin.ops.diagnosis.slaLow", { sla: et.toFixed(2) }),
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
    function yt(d) {
      if (!d) return "-";
      const l = new Date(d);
      return Number.isNaN(l.getTime()) ? "-" : l.toLocaleTimeString();
    }
    const ht = x(() => {
      var l;
      const d = (l = w.value) == null ? void 0 : l.cpu_usage_percent;
      return typeof d == "number" && Number.isFinite(d) ? d : null;
    }), Ft = x(() => {
      const d = ht.value;
      return d == null ? "text-gray-900 dark:text-white" : d >= 95 ? "text-rose-600 dark:text-rose-400" : d >= 80 ? "text-zo-alert-600 dark:text-zo-alert-400" : "text-zo-signal-600 dark:text-zo-signal-400";
    }), bt = x(() => {
      var l;
      const d = (l = w.value) == null ? void 0 : l.memory_usage_percent;
      return typeof d == "number" && Number.isFinite(d) ? d : null;
    }), Ot = x(() => {
      const d = bt.value;
      return d == null ? "text-gray-900 dark:text-white" : d >= 95 ? "text-rose-600 dark:text-rose-400" : d >= 85 ? "text-zo-alert-600 dark:text-zo-alert-400" : "text-zo-signal-600 dark:text-zo-signal-400";
    }), ct = x(() => {
      var l;
      const d = (l = w.value) == null ? void 0 : l.db_conn_active;
      return typeof d == "number" && Number.isFinite(d) ? d : null;
    }), Ge = x(() => {
      var l;
      const d = (l = w.value) == null ? void 0 : l.db_conn_idle;
      return typeof d == "number" && Number.isFinite(d) ? d : null;
    }), Lt = x(() => {
      var l;
      const d = (l = w.value) == null ? void 0 : l.db_conn_waiting;
      return typeof d == "number" && Number.isFinite(d) ? d : null;
    }), kt = x(() => ct.value == null || Ge.value == null ? null : ct.value + Ge.value), pt = x(() => {
      var l;
      const d = (l = w.value) == null ? void 0 : l.db_max_open_conns;
      return typeof d == "number" && Number.isFinite(d) ? d : null;
    }), ot = x(() => kt.value == null || pt.value == null || pt.value <= 0 ? null : Math.min(100, Math.max(0, kt.value / pt.value * 100))), jt = x(() => {
      var d, l;
      return ((d = w.value) == null ? void 0 : d.db_ok) === !1 ? "FAIL" : ot.value != null ? `${ot.value.toFixed(0)}%` : ((l = w.value) == null ? void 0 : l.db_ok) === !0 ? r("admin.ops.ok") : r("admin.ops.noData");
    }), Pt = x(() => {
      var d, l;
      return ((d = w.value) == null ? void 0 : d.db_ok) === !1 ? "text-rose-600 dark:text-rose-400" : ot.value != null ? ot.value >= 90 ? "text-rose-600 dark:text-rose-400" : ot.value >= 70 ? "text-zo-alert-600 dark:text-zo-alert-400" : "text-zo-signal-600 dark:text-zo-signal-400" : ((l = w.value) == null ? void 0 : l.db_ok) === !0 ? "text-zo-signal-600 dark:text-zo-signal-400" : "text-gray-900 dark:text-white";
    }), nt = x(() => {
      var l;
      const d = (l = w.value) == null ? void 0 : l.redis_conn_total;
      return typeof d == "number" && Number.isFinite(d) ? d : null;
    }), mt = x(() => {
      var l;
      const d = (l = w.value) == null ? void 0 : l.redis_conn_idle;
      return typeof d == "number" && Number.isFinite(d) ? d : null;
    }), zt = x(() => nt.value == null || mt.value == null ? null : Math.max(nt.value - mt.value, 0)), gt = x(() => {
      var l;
      const d = (l = w.value) == null ? void 0 : l.redis_pool_size;
      return typeof d == "number" && Number.isFinite(d) ? d : null;
    }), Ae = x(() => nt.value == null || gt.value == null || gt.value <= 0 ? null : Math.min(100, Math.max(0, nt.value / gt.value * 100))), Mt = x(() => {
      var d, l;
      return ((d = w.value) == null ? void 0 : d.redis_ok) === !1 ? "FAIL" : Ae.value != null ? `${Ae.value.toFixed(0)}%` : ((l = w.value) == null ? void 0 : l.redis_ok) === !0 ? r("admin.ops.ok") : r("admin.ops.noData");
    }), $ = x(() => {
      var d, l;
      return ((d = w.value) == null ? void 0 : d.redis_ok) === !1 ? "text-rose-600 dark:text-rose-400" : Ae.value != null ? Ae.value >= 90 ? "text-rose-600 dark:text-rose-400" : Ae.value >= 70 ? "text-zo-alert-600 dark:text-zo-alert-400" : "text-zo-signal-600 dark:text-zo-signal-400" : ((l = w.value) == null ? void 0 : l.redis_ok) === !0 ? "text-zo-signal-600 dark:text-zo-signal-400" : "text-gray-900 dark:text-white";
    }), H = x(() => {
      var l;
      const d = (l = w.value) == null ? void 0 : l.goroutine_count;
      return typeof d == "number" && Number.isFinite(d) ? d : null;
    }), K = x(() => {
      const d = H.value;
      return d == null ? "unknown" : d >= ns ? "critical" : d >= os ? "warning" : "ok";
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
    }), at = x(() => {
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
      var d;
      return ((d = y.value) == null ? void 0 : d.job_heartbeats) ?? [];
    }), qe = x(() => {
      const d = Ie.value;
      if (!d.length) return "unknown";
      for (const l of d)
        if (l && l.last_error_at && (!l.last_success_at || l.last_error_at > l.last_success_at))
          return "warn";
      return "ok";
    }), Re = x(() => {
      let d = 0;
      for (const l of Ie.value)
        l && l.last_error_at && (!l.last_success_at || l.last_error_at > l.last_success_at) && d++;
      return d;
    }), ks = x(() => {
      switch (qe.value) {
        case "ok":
          return r("admin.ops.ok");
        case "warn":
          return r("common.warning");
        default:
          return r("admin.ops.noData");
      }
    }), $s = x(() => {
      switch (qe.value) {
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
    function Cs() {
      m(), b("refresh");
    }
    return (d, l) => {
      var Y, we, We, Ve, et;
      return n(), i("div", {
        class: J(["flex flex-col gap-4 rounded-3xl bg-white shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700", s.fullscreen ? "p-8" : "p-6"])
      }, [
        e("div", Gs, [
          e("div", null, [
            e("h1", Qs, [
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
              W(" " + t(a(r)("admin.ops.title")), 1)
            ]),
            s.fullscreen ? q("", !0) : (n(), i("div", Ws, [
              e("span", {
                class: "flex items-center gap-1.5",
                title: s.loading ? a(r)("admin.ops.loadingText") : a(r)("admin.ops.ready")
              }, [
                e("span", Js, [
                  e("span", {
                    class: J(["relative inline-flex h-2 w-2 rounded-full", s.loading ? "bg-gray-400" : "bg-zo-signal-500"])
                  }, null, 2)
                ]),
                W(" " + t(s.loading ? a(r)("admin.ops.loadingText") : a(r)("admin.ops.ready")), 1)
              ], 8, Ks),
              l[14] || (l[14] = e("span", null, "·", -1)),
              e("span", null, t(a(r)("common.refresh")) + ": " + t(s.lastUpdated ? s.lastUpdated.toLocaleString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).replace(/\//g, "-") : a(r)("common.unknown")), 1),
              s.autoRefreshEnabled && s.autoRefreshCountdown !== void 0 ? (n(), i(ie, { key: 0 }, [
                l[13] || (l[13] = e("span", null, "·", -1)),
                e("span", null, t(a(r)("admin.ops.autoRefreshRemaining", { seconds: s.autoRefreshCountdown })), 1)
              ], 64)) : q("", !0)
            ]))
          ]),
          e("div", Zs, [
            s.fullscreen ? q("", !0) : (n(), i(ie, { key: 0 }, [
              B(xe, {
                "data-testid": "ops-platform-filter",
                "model-value": f.platform,
                options: h.value,
                class: "w-full sm:w-[140px]",
                "onUpdate:modelValue": te
              }, null, 8, ["model-value", "options"]),
              B(xe, {
                "model-value": f.groupId,
                options: ce.value,
                class: "w-full sm:w-[160px]",
                "onUpdate:modelValue": Z
              }, null, 8, ["model-value", "options"]),
              l[15] || (l[15] = e("div", { class: "mx-1 hidden h-4 w-[1px] bg-gray-200 dark:bg-dark-700 sm:block" }, null, -1)),
              B(xe, {
                "model-value": f.timeRange,
                options: ee.value,
                class: "relative w-full sm:w-[150px]",
                "onUpdate:modelValue": me
              }, null, 8, ["model-value", "options"])
            ], 64)),
            q("", !0),
            s.fullscreen ? q("", !0) : (n(), i("button", {
              key: 2,
              type: "button",
              class: "flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 dark:bg-dark-700 dark:text-gray-400 dark:hover:bg-dark-600",
              disabled: f.loading,
              title: a(r)("common.refresh"),
              onClick: Cs
            }, [
              (n(), i("svg", {
                class: J(["h-4 w-4", { "animate-spin": f.loading }]),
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
            ], 8, Ys)),
            s.fullscreen ? q("", !0) : (n(), i("div", Xs)),
            s.fullscreen ? q("", !0) : (n(), i("button", {
              key: 4,
              type: "button",
              class: "flex h-8 items-center gap-1.5 rounded-lg bg-blue-100 px-3 text-xs font-bold text-blue-700 transition-colors hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50",
              title: a(r)("admin.ops.alertRules.title"),
              onClick: l[0] || (l[0] = (se) => b("openAlertRules"))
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
              e("span", ta, t(a(r)("admin.ops.alertRules.manage")), 1)
            ], 8, ea)),
            s.fullscreen ? q("", !0) : (n(), i("button", {
              key: 5,
              type: "button",
              class: "flex h-8 items-center gap-1.5 rounded-lg bg-gray-100 px-3 text-xs font-bold text-gray-700 transition-colors hover:bg-gray-200 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
              title: a(r)("admin.ops.settings.title"),
              onClick: l[1] || (l[1] = (se) => b("openSettings"))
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
              e("span", aa, t(a(r)("common.settings")), 1)
            ], 8, sa)),
            s.fullscreen ? q("", !0) : (n(), i("button", {
              key: 6,
              type: "button",
              class: "flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-700 transition-colors hover:bg-gray-200 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
              title: a(r)("admin.ops.fullscreen.enter"),
              onClick: l[2] || (l[2] = (se) => b("enterFullscreen"))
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
            ])], 8, ra))
          ])
        ]),
        y.value ? (n(), i("div", oa, [
          e("div", {
            class: J(["rounded-2xl bg-gray-50 dark:bg-dark-900 lg:col-span-5", s.fullscreen ? "p-6" : "p-4"])
          }, [
            e("div", na, [
              e("div", la, [
                e("div", ia, [
                  e("div", da, [
                    e("h4", ua, [
                      B(Oe, {
                        name: "brain",
                        size: "sm",
                        class: "text-blue-500"
                      }),
                      W(" " + t(a(r)("admin.ops.diagnosis.title")), 1)
                    ]),
                    e("div", ca, [
                      (n(!0), i(ie, null, ge(Vt.value, (se, Fe) => (n(), i("div", {
                        key: Fe,
                        class: "flex gap-3"
                      }, [
                        e("div", pa, [
                          se.type === "critical" ? (n(), i("svg", ma, [...l[20] || (l[20] = [
                            e("path", {
                              "fill-rule": "evenodd",
                              d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z",
                              "clip-rule": "evenodd"
                            }, null, -1)
                          ])])) : se.type === "warning" ? (n(), i("svg", ga, [...l[21] || (l[21] = [
                            e("path", {
                              "fill-rule": "evenodd",
                              d: "M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",
                              "clip-rule": "evenodd"
                            }, null, -1)
                          ])])) : (n(), i("svg", xa, [...l[22] || (l[22] = [
                            e("path", {
                              "fill-rule": "evenodd",
                              d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 100 2 1 1 0 000-2zm-1 3a1 1 0 012 0v4a1 1 0 11-2 0v-4z",
                              "clip-rule": "evenodd"
                            }, null, -1)
                          ])]))
                        ]),
                        e("div", va, [
                          e("div", _a, t(se.message), 1),
                          e("div", fa, t(se.impact), 1),
                          se.action ? (n(), i("div", ya, [
                            B(Oe, {
                              name: "lightbulb",
                              size: "xs"
                            }),
                            W(" " + t(se.action), 1)
                          ])) : q("", !0)
                        ])
                      ]))), 128))
                    ]),
                    e("div", ha, t(a(r)("admin.ops.diagnosis.footer")), 1)
                  ])
                ]),
                e("div", ba, [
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
                    }, null, 8, $a),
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
                  ], 8, ka)),
                  e("div", Ca, [
                    e("span", {
                      class: J([s.fullscreen ? "text-5xl" : "text-3xl", "font-black", vt.value])
                    }, t($e.value ? a(r)("admin.ops.idleStatus") : y.value.health_score ?? "--"), 3),
                    e("span", {
                      class: J([s.fullscreen ? "text-xs" : "text-[10px]", "font-bold uppercase tracking-wider text-gray-400"])
                    }, t(a(r)("admin.ops.health")), 3)
                  ])
                ]),
                s.fullscreen ? q("", !0) : (n(), i("div", Sa, [
                  e("div", Ra, [
                    W(t(a(r)("admin.ops.healthCondition")) + " ", 1),
                    B(fe, {
                      content: a(r)("admin.ops.healthHelp")
                    }, null, 8, ["content"])
                  ]),
                  e("div", {
                    class: J(["mt-1 text-xs font-bold", vt.value])
                  }, t($e.value ? a(r)("admin.ops.idleStatus") : typeof y.value.health_score == "number" && y.value.health_score >= 90 ? a(r)("admin.ops.healthyStatus") : a(r)("admin.ops.riskyStatus")), 3)
                ]))
              ]),
              e("div", Ta, [
                e("div", Da, [
                  e("div", Ea, [
                    l[23] || (l[23] = e("div", { class: "relative flex h-3 w-3 shrink-0" }, [
                      e("span", { class: "absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" }),
                      e("span", { class: "relative inline-flex h-3 w-3 rounded-full bg-blue-500" })
                    ], -1)),
                    e("h3", qa, t(a(r)("admin.ops.realtime.title")), 1),
                    s.fullscreen ? q("", !0) : (n(), le(fe, {
                      key: 0,
                      content: a(r)("admin.ops.tooltips.qps")
                    }, null, 8, ["content"]))
                  ]),
                  e("div", La, [
                    (n(!0), i(ie, null, ge(v.value, (se) => (n(), i("button", {
                      key: se,
                      type: "button",
                      class: J(["rounded px-1.5 py-0.5 text-[9px] font-bold transition-colors sm:px-2 sm:text-[10px]", R.value === se ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-600 hover:bg-gray-300 dark:bg-dark-700 dark:text-gray-400 dark:hover:bg-dark-600"]),
                      onClick: (Fe) => R.value = se
                    }, t(se), 11, za))), 128))
                  ])
                ]),
                e("div", {
                  class: J(s.fullscreen ? "space-y-4" : "space-y-3")
                }, [
                  e("div", null, [
                    e("div", {
                      class: J([s.fullscreen ? "text-xs" : "text-[10px]", "font-bold uppercase text-gray-400"])
                    }, t(a(r)("admin.ops.current")), 3),
                    e("div", Ma, [
                      e("div", Aa, [
                        e("span", {
                          class: J([s.fullscreen ? "text-4xl" : "text-xl sm:text-2xl", "font-black text-gray-900 dark:text-white"])
                        }, t(z.value.toFixed(1)), 3),
                        e("span", {
                          class: J([s.fullscreen ? "text-sm" : "text-xs", "font-bold text-gray-500"])
                        }, "QPS", 2)
                      ]),
                      e("div", Ia, [
                        e("span", {
                          class: J([s.fullscreen ? "text-4xl" : "text-xl sm:text-2xl", "font-black text-gray-900 dark:text-white"])
                        }, t(ne.value.toFixed(1)), 3),
                        e("span", {
                          class: J([s.fullscreen ? "text-sm" : "text-xs", "font-bold text-gray-500"])
                        }, t(a(r)("admin.ops.tps")), 3)
                      ])
                    ])
                  ]),
                  e("div", Va, [
                    e("div", null, [
                      e("div", {
                        class: J([s.fullscreen ? "text-xs" : "text-[10px]", "font-bold uppercase text-gray-400"])
                      }, t(a(r)("admin.ops.peak")), 3),
                      e("div", {
                        class: J([s.fullscreen ? "text-base" : "text-sm", "mt-1 space-y-0.5 font-medium text-gray-600 dark:text-gray-400"])
                      }, [
                        e("div", Fa, [
                          e("span", Oa, t(ze.value), 1),
                          l[24] || (l[24] = e("span", { class: "text-xs" }, "QPS", -1))
                        ]),
                        e("div", ja, [
                          e("span", Pa, t(Ne.value), 1),
                          e("span", Ua, t(a(r)("admin.ops.tps")), 1)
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
                        e("div", Na, [
                          e("span", Ha, t(Me.value), 1),
                          l[25] || (l[25] = e("span", { class: "text-xs" }, "QPS", -1))
                        ]),
                        e("div", Ba, [
                          e("span", Ga, t(Te.value), 1),
                          e("span", Qa, t(a(r)("admin.ops.tps")), 1)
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
          e("div", Wa, [
            e("div", Ka, [
              e("div", Ja, [
                e("div", Za, [
                  e("span", Ya, t(a(r)("admin.ops.requestsTitle")), 1),
                  s.fullscreen ? q("", !0) : (n(), le(fe, {
                    key: 0,
                    content: a(r)("admin.ops.tooltips.totalRequests")
                  }, null, 8, ["content"]))
                ]),
                s.fullscreen ? q("", !0) : (n(), i("button", {
                  key: 0,
                  class: "text-[10px] font-bold text-blue-500 hover:underline",
                  type: "button",
                  onClick: l[3] || (l[3] = (se) => u({ title: a(r)("admin.ops.requestDetails.title") }))
                }, t(a(r)("admin.ops.requestDetails.details")), 1))
              ]),
              e("div", Xa, [
                e("div", er, [
                  e("span", tr, t(a(r)("admin.ops.requests")) + ":", 1),
                  e("span", sr, t(N.value), 1)
                ]),
                e("div", ar, [
                  e("span", rr, t(a(r)("admin.ops.tokens")) + ":", 1),
                  e("span", or, t(X.value), 1)
                ]),
                e("div", nr, [
                  e("span", lr, t(a(r)("admin.ops.avgQps")) + ":", 1),
                  e("span", ir, t(De.value), 1)
                ]),
                e("div", dr, [
                  e("span", ur, t(a(r)("admin.ops.avgTps")) + ":", 1),
                  e("span", cr, t(je.value), 1)
                ])
              ])
            ]),
            e("div", pr, [
              e("div", mr, [
                e("div", gr, [
                  e("span", xr, t(a(r)("admin.ops.sla")), 1),
                  s.fullscreen ? q("", !0) : (n(), le(fe, {
                    key: 0,
                    content: a(r)("admin.ops.tooltips.sla")
                  }, null, 8, ["content"])),
                  e("span", {
                    class: J(["h-1.5 w-1.5 rounded-full", V(P.value) === "critical" ? "bg-red-500" : V(P.value) === "warning" ? "bg-zo-alert-500" : "bg-zo-signal-500"])
                  }, null, 2)
                ]),
                s.fullscreen ? q("", !0) : (n(), i("button", {
                  key: 0,
                  class: "text-[10px] font-bold text-blue-500 hover:underline",
                  type: "button",
                  onClick: l[4] || (l[4] = (se) => u({ title: a(r)("admin.ops.requestDetails.title"), kind: "error" }))
                }, t(a(r)("admin.ops.requestDetails.details")), 1))
              ]),
              e("div", {
                class: J(["mt-2 text-3xl font-black", F(V(P.value))])
              }, t(P.value == null ? "-" : `${P.value.toFixed(3)}%`), 3),
              e("div", vr, [
                e("div", {
                  class: J(["h-full transition-all", V(P.value) === "critical" ? "bg-red-500" : V(P.value) === "warning" ? "bg-zo-alert-500" : "bg-zo-signal-500"]),
                  style: xt({ width: `${Math.max((P.value ?? 0) - 90, 0) * 10}%` })
                }, null, 6)
              ]),
              e("div", _r, [
                e("div", fr, [
                  e("span", yr, t(a(r)("admin.ops.exceptions")) + ":", 1),
                  e("span", hr, t(a(Ue)((y.value.request_count_sla ?? 0) - (y.value.success_count ?? 0))), 1)
                ])
              ])
            ]),
            e("div", br, [
              e("div", kr, [
                e("div", $r, [
                  e("span", wr, t(a(r)("admin.ops.latencyDuration")), 1),
                  s.fullscreen ? q("", !0) : (n(), le(fe, {
                    key: 0,
                    content: a(r)("admin.ops.tooltips.latency")
                  }, null, 8, ["content"]))
                ]),
                s.fullscreen ? q("", !0) : (n(), i("button", {
                  key: 0,
                  class: "text-[10px] font-bold text-blue-500 hover:underline",
                  type: "button",
                  onClick: l[5] || (l[5] = (se) => u({ title: a(r)("admin.ops.latencyDuration"), sort: "duration_desc" }))
                }, t(a(r)("admin.ops.requestDetails.details")), 1))
              ]),
              e("div", Cr, [
                e("div", Sr, t(ae.value ?? "-"), 1),
                l[27] || (l[27] = e("span", { class: "text-xs font-bold text-gray-400" }, "ms (P99)", -1))
              ]),
              e("div", Rr, [
                e("div", Tr, [
                  l[28] || (l[28] = e("span", { class: "text-gray-500" }, "P95:", -1)),
                  e("span", Dr, t(de.value ?? "-"), 1),
                  l[29] || (l[29] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", Er, [
                  l[30] || (l[30] = e("span", { class: "text-gray-500" }, "P90:", -1)),
                  e("span", qr, t(he.value ?? "-"), 1),
                  l[31] || (l[31] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", Lr, [
                  l[32] || (l[32] = e("span", { class: "text-gray-500" }, "P50:", -1)),
                  e("span", zr, t(ke.value ?? "-"), 1),
                  l[33] || (l[33] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", Mr, [
                  l[34] || (l[34] = e("span", { class: "text-gray-500" }, "Avg:", -1)),
                  e("span", Ar, t(Ee.value ?? "-"), 1),
                  l[35] || (l[35] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", Ir, [
                  l[36] || (l[36] = e("span", { class: "text-gray-500" }, "Max:", -1)),
                  e("span", Vr, t(Je.value ?? "-"), 1),
                  l[37] || (l[37] = e("span", { class: "text-gray-400" }, "ms", -1))
                ])
              ])
            ]),
            e("div", Fr, [
              e("div", Or, [
                e("div", jr, [
                  l[38] || (l[38] = e("span", { class: "text-[10px] font-bold uppercase text-gray-400" }, "TTFT", -1)),
                  s.fullscreen ? q("", !0) : (n(), le(fe, {
                    key: 0,
                    content: a(r)("admin.ops.tooltips.ttft")
                  }, null, 8, ["content"]))
                ]),
                s.fullscreen ? q("", !0) : (n(), i("button", {
                  key: 0,
                  class: "text-[10px] font-bold text-blue-500 hover:underline",
                  type: "button",
                  onClick: l[6] || (l[6] = (se) => u({ title: a(r)("admin.ops.ttftLabel"), kind: "success", sort: "ttft_desc" }))
                }, t(a(r)("admin.ops.requestDetails.details")), 1))
              ]),
              e("div", Pr, [
                e("div", {
                  class: J(["text-3xl font-black", F(E(Ze.value))])
                }, t(Ze.value ?? "-"), 3),
                l[39] || (l[39] = e("span", { class: "text-xs font-bold text-gray-400" }, "ms (P99)", -1))
              ]),
              e("div", Ur, [
                e("div", Nr, [
                  l[40] || (l[40] = e("span", { class: "text-gray-500" }, "P95:", -1)),
                  e("span", {
                    class: J(["font-bold", F(E(He.value))])
                  }, t(He.value ?? "-"), 3),
                  l[41] || (l[41] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", Hr, [
                  l[42] || (l[42] = e("span", { class: "text-gray-500" }, "P90:", -1)),
                  e("span", {
                    class: J(["font-bold", F(E(Ye.value))])
                  }, t(Ye.value ?? "-"), 3),
                  l[43] || (l[43] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", Br, [
                  l[44] || (l[44] = e("span", { class: "text-gray-500" }, "P50:", -1)),
                  e("span", {
                    class: J(["font-bold", F(E(Xe.value))])
                  }, t(Xe.value ?? "-"), 3),
                  l[45] || (l[45] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", Gr, [
                  l[46] || (l[46] = e("span", { class: "text-gray-500" }, "Avg:", -1)),
                  e("span", {
                    class: J(["font-bold", F(E(Be.value))])
                  }, t(Be.value ?? "-"), 3),
                  l[47] || (l[47] = e("span", { class: "text-gray-400" }, "ms", -1))
                ]),
                e("div", Qr, [
                  l[48] || (l[48] = e("span", { class: "text-gray-500" }, "Max:", -1)),
                  e("span", {
                    class: J(["font-bold", F(E(rt.value))])
                  }, t(rt.value ?? "-"), 3),
                  l[49] || (l[49] = e("span", { class: "text-gray-400" }, "ms", -1))
                ])
              ])
            ]),
            e("div", Wr, [
              e("div", Kr, [
                e("div", Jr, [
                  e("span", Zr, t(a(r)("admin.ops.requestErrors")), 1),
                  s.fullscreen ? q("", !0) : (n(), le(fe, {
                    key: 0,
                    content: a(r)("admin.ops.tooltips.errors")
                  }, null, 8, ["content"]))
                ]),
                s.fullscreen ? q("", !0) : (n(), i("button", {
                  key: 0,
                  class: "text-[10px] font-bold text-gray-600 hover:underline dark:text-dark-300",
                  type: "button",
                  onClick: l[7] || (l[7] = (se) => _("request"))
                }, t(a(r)("admin.ops.requestDetails.details")), 1))
              ]),
              e("div", {
                class: J(["mt-2 text-3xl font-black", F(S(A.value))])
              }, t(A.value == null ? "-" : `${A.value.toFixed(2)}%`), 3),
              e("div", Yr, [
                e("div", Xr, [
                  e("span", eo, t(a(r)("admin.ops.errorCount")) + ":", 1),
                  e("span", to, t(a(Ue)(y.value.error_count_sla ?? 0)), 1)
                ]),
                e("div", so, [
                  e("span", ao, t(a(r)("admin.ops.businessLimited")) + ":", 1),
                  e("span", ro, t(a(Ue)(y.value.business_limited_count ?? 0)), 1)
                ])
              ])
            ]),
            e("div", oo, [
              e("div", no, [
                e("div", lo, [
                  e("span", io, t(a(r)("admin.ops.upstreamErrors")), 1),
                  s.fullscreen ? q("", !0) : (n(), le(fe, {
                    key: 0,
                    content: a(r)("admin.ops.tooltips.upstreamErrors")
                  }, null, 8, ["content"]))
                ]),
                s.fullscreen ? q("", !0) : (n(), i("button", {
                  key: 0,
                  class: "text-[10px] font-bold text-gray-600 hover:underline dark:text-dark-300",
                  type: "button",
                  onClick: l[8] || (l[8] = (se) => _("upstream"))
                }, t(a(r)("admin.ops.requestDetails.details")), 1))
              ]),
              e("div", {
                class: J(["mt-2 text-3xl font-black", F(j(I.value))])
              }, t(I.value == null ? "-" : `${I.value.toFixed(2)}%`), 3),
              e("div", uo, [
                e("div", co, [
                  e("span", po, t(a(r)("admin.ops.errorCountExcl429529")) + ":", 1),
                  e("span", mo, t(a(Ue)(y.value.upstream_error_count_excl_429_529 ?? 0)), 1)
                ]),
                e("div", go, [
                  l[50] || (l[50] = e("span", { class: "text-gray-500" }, "429/529:", -1)),
                  e("span", xo, t(a(Ue)((y.value.upstream_429_count ?? 0) + (y.value.upstream_529_count ?? 0))), 1)
                ])
              ])
            ]),
            e("div", vo, [
              e("div", _o, [
                e("span", fo, t(a(r)("admin.ops.outputTps")), 1),
                s.fullscreen ? q("", !0) : (n(), le(fe, {
                  key: 0,
                  content: a(r)("admin.ops.tooltips.outputTps")
                }, null, 8, ["content"]))
              ]),
              e("div", yo, [
                e("div", ho, t(((we = (Y = y.value.output_tps) == null ? void 0 : Y.p50) == null ? void 0 : we.toFixed(1)) ?? "—"), 1),
                l[51] || (l[51] = e("span", { class: "text-xs font-bold text-gray-400" }, "tok/s (P50)", -1))
              ]),
              e("div", bo, [
                (n(), i(ie, null, ge(["p5", "p10", "avg"], (se) => {
                  var Fe, tt;
                  return e("div", {
                    key: se,
                    class: "flex items-baseline gap-1 whitespace-nowrap"
                  }, [
                    e("span", ko, t(se === "avg" ? "Avg" : se.toUpperCase()) + ":", 1),
                    e("span", {
                      class: "font-bold text-gray-900 dark:text-white",
                      "data-testid": `output-tps-${se}`
                    }, t(((tt = (Fe = y.value.output_tps) == null ? void 0 : Fe[se]) == null ? void 0 : tt.toFixed(1)) ?? "—"), 9, $o),
                    l[52] || (l[52] = e("span", { class: "text-gray-400" }, "tok/s", -1))
                  ]);
                }), 64))
              ]),
              e("div", wo, t(a(r)("admin.ops.outputTpsSamples", { count: y.value.output_tps == null ? "—" : a(Ue)(y.value.output_tps.sample_count) })), 1)
            ])
          ])
        ])) : q("", !0),
        y.value ? (n(), i("div", Co, [
          e("div", So, [
            e("div", Ro, [
              e("div", To, [
                l[53] || (l[53] = e("div", { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, "CPU", -1)),
                s.fullscreen ? q("", !0) : (n(), le(fe, {
                  key: 0,
                  content: a(r)("admin.ops.tooltips.cpu")
                }, null, 8, ["content"]))
              ]),
              e("div", {
                class: J(["mt-1 text-lg font-black", Ft.value])
              }, t(ht.value == null ? "-" : `${ht.value.toFixed(1)}%`), 3),
              s.fullscreen ? q("", !0) : (n(), i("div", Do, t(a(r)("common.warning")) + " 80% · " + t(a(r)("common.critical")) + " 95% ", 1))
            ]),
            e("div", Eo, [
              e("div", qo, [
                e("div", Lo, t(a(r)("admin.ops.memory")), 1),
                s.fullscreen ? q("", !0) : (n(), le(fe, {
                  key: 0,
                  content: a(r)("admin.ops.tooltips.memory")
                }, null, 8, ["content"]))
              ]),
              e("div", {
                class: J(["mt-1 text-lg font-black", Ot.value])
              }, t(bt.value == null ? "-" : `${bt.value.toFixed(1)}%`), 3),
              s.fullscreen ? q("", !0) : (n(), i("div", zo, t(((We = w.value) == null ? void 0 : We.memory_used_mb) == null || ((Ve = w.value) == null ? void 0 : Ve.memory_total_mb) == null ? "-" : `${a(rs)(w.value.memory_used_mb)} / ${a(rs)(w.value.memory_total_mb)}`), 1))
            ]),
            e("div", Mo, [
              e("div", Ao, [
                e("div", Io, t(a(r)("admin.ops.db")), 1),
                s.fullscreen ? q("", !0) : (n(), le(fe, {
                  key: 0,
                  content: a(r)("admin.ops.tooltips.db")
                }, null, 8, ["content"]))
              ]),
              e("div", {
                class: J(["mt-1 text-lg font-black", Pt.value])
              }, t(jt.value), 3),
              s.fullscreen ? q("", !0) : (n(), i("div", Vo, [
                W(t(a(r)("admin.ops.conns")) + " " + t(kt.value ?? "-") + " / " + t(pt.value ?? "-") + " · " + t(a(r)("admin.ops.active")) + " " + t(ct.value ?? "-") + " · " + t(a(r)("admin.ops.idle")) + " " + t(Ge.value ?? "-") + " ", 1),
                Lt.value != null ? (n(), i("span", Fo, " · " + t(a(r)("admin.ops.waiting")) + " " + t(Lt.value), 1)) : q("", !0)
              ]))
            ]),
            e("div", Oo, [
              e("div", jo, [
                l[54] || (l[54] = e("div", { class: "text-[10px] font-bold uppercase tracking-wider text-gray-400" }, "Redis", -1)),
                s.fullscreen ? q("", !0) : (n(), le(fe, {
                  key: 0,
                  content: a(r)("admin.ops.tooltips.redis")
                }, null, 8, ["content"]))
              ]),
              e("div", {
                class: J(["mt-1 text-lg font-black", $.value])
              }, t(Mt.value), 3),
              s.fullscreen ? q("", !0) : (n(), i("div", Po, [
                W(t(a(r)("admin.ops.conns")) + " " + t(nt.value ?? "-") + " / " + t(gt.value ?? "-") + " ", 1),
                zt.value != null ? (n(), i("span", Uo, " · " + t(a(r)("admin.ops.active")) + " " + t(zt.value), 1)) : q("", !0),
                mt.value != null ? (n(), i("span", No, " · " + t(a(r)("admin.ops.idle")) + " " + t(mt.value), 1)) : q("", !0)
              ]))
            ]),
            e("div", Ho, [
              e("div", Bo, [
                e("div", Go, t(a(r)("admin.ops.goroutines")), 1),
                s.fullscreen ? q("", !0) : (n(), le(fe, {
                  key: 0,
                  content: a(r)("admin.ops.tooltips.goroutines")
                }, null, 8, ["content"]))
              ]),
              e("div", {
                class: J(["mt-1 text-lg font-black", at.value])
              }, t(Qe.value), 3),
              s.fullscreen ? q("", !0) : (n(), i("div", Qo, [
                W(t(a(r)("admin.ops.current")) + " ", 1),
                e("span", Wo, t(H.value ?? "-"), 1),
                W(" · " + t(a(r)("common.warning")) + " ", 1),
                e("span", { class: "font-mono" }, t(os)),
                W(" · " + t(a(r)("common.critical")) + " ", 1),
                e("span", { class: "font-mono" }, t(ns)),
                ((et = w.value) == null ? void 0 : et.concurrency_queue_depth) != null ? (n(), i("span", Ko, [
                  W(" · " + t(a(r)("admin.ops.queue")) + " ", 1),
                  e("span", Jo, t(w.value.concurrency_queue_depth), 1)
                ])) : q("", !0)
              ]))
            ]),
            e("div", Zo, [
              e("div", Yo, [
                e("div", Xo, [
                  e("div", en, t(a(r)("admin.ops.jobs")), 1),
                  s.fullscreen ? q("", !0) : (n(), le(fe, {
                    key: 0,
                    content: a(r)("admin.ops.tooltips.jobs")
                  }, null, 8, ["content"]))
                ]),
                s.fullscreen ? q("", !0) : (n(), i("button", {
                  key: 0,
                  class: "text-[10px] font-bold text-gray-600 hover:underline dark:text-dark-300",
                  type: "button",
                  onClick: ws
                }, t(a(r)("admin.ops.requestDetails.details")), 1))
              ]),
              e("div", {
                class: J(["mt-1 text-lg font-black", $s.value])
              }, t(ks.value), 3),
              s.fullscreen ? q("", !0) : (n(), i("div", tn, [
                W(t(a(r)("common.total")) + " ", 1),
                e("span", sn, t(Ie.value.length), 1),
                W(" · " + t(a(r)("common.warning")) + " ", 1),
                e("span", an, t(Re.value), 1)
              ]))
            ])
          ])
        ])) : q("", !0),
        B(st, {
          show: Ut.value,
          title: a(r)("admin.ops.jobs"),
          width: "wide",
          onClose: l[9] || (l[9] = (se) => Ut.value = !1)
        }, {
          default: ve(() => [
            Ie.value.length ? (n(), i("div", on, [
              (n(!0), i(ie, null, ge(Ie.value, (se) => (n(), i("div", {
                key: se.job_name,
                class: "rounded-xl border border-gray-100 bg-white p-4 dark:border-dark-700 dark:bg-dark-900"
              }, [
                e("div", nn, [
                  e("div", ln, t(se.job_name), 1),
                  e("div", dn, [
                    se.last_duration_ms != null ? (n(), i("span", un, t(se.last_duration_ms) + "ms", 1)) : q("", !0),
                    e("span", null, t(yt(se.updated_at)), 1)
                  ])
                ]),
                e("div", cn, [
                  e("div", null, [
                    W(t(a(r)("admin.ops.lastSuccess")) + " ", 1),
                    e("span", pn, t(yt(se.last_success_at)), 1)
                  ]),
                  e("div", null, [
                    W(t(a(r)("admin.ops.lastError")) + " ", 1),
                    e("span", mn, t(yt(se.last_error_at)), 1)
                  ]),
                  e("div", null, [
                    W(t(a(r)("admin.ops.result")) + " ", 1),
                    e("span", gn, t(se.last_result || "-"), 1)
                  ])
                ]),
                se.last_error ? (n(), i("div", xn, t(se.last_error), 1)) : q("", !0)
              ]))), 128))
            ])) : (n(), i("div", rn, t(a(r)("admin.ops.noData")), 1))
          ]),
          _: 1
        }, 8, ["show", "title"]),
        B(st, {
          show: U.value,
          title: a(r)("admin.ops.timeRange.custom"),
          width: "narrow",
          onClose: T
        }, {
          default: ve(() => [
            e("div", vn, [
              e("div", null, [
                e("label", _n, t(a(r)("admin.ops.customTimeRange.startTime")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": l[10] || (l[10] = (se) => O.value = se),
                  type: "datetime-local",
                  class: "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-dark-600 dark:bg-dark-800 dark:text-white"
                }, null, 512), [
                  [ue, O.value]
                ])
              ]),
              e("div", null, [
                e("label", fn, t(a(r)("admin.ops.customTimeRange.endTime")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": l[11] || (l[11] = (se) => p.value = se),
                  type: "datetime-local",
                  class: "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-dark-600 dark:bg-dark-800 dark:text-white"
                }, null, 512), [
                  [ue, p.value]
                ])
              ]),
              e("div", yn, [
                e("button", {
                  type: "button",
                  class: "rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
                  onClick: T
                }, t(a(r)("common.cancel")), 1),
                e("button", {
                  type: "button",
                  class: "rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-600",
                  onClick: Q
                }, t(a(r)("common.confirm")), 1)
              ])
            ])
          ]),
          _: 1
        }, 8, ["show", "title"])
      ], 2);
    };
  }
}), bn = { class: "space-y-6" }, kn = { class: "flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4 dark:border-dark-700" }, $n = {
  key: 0,
  class: "flex flex-wrap items-center gap-3"
}, wn = { class: "mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12" }, Cn = { class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-900/30 lg:col-span-5" }, Sn = { class: "grid h-full grid-cols-1 gap-6 md:grid-cols-[200px_1fr] md:items-center" }, Rn = { class: "space-y-4" }, Tn = { class: "grid grid-cols-2 gap-3" }, Dn = { class: "lg:col-span-7" }, En = { class: "grid h-full grid-cols-1 content-center gap-4 sm:grid-cols-2 lg:grid-cols-3" }, qn = { class: "grid grid-cols-1 gap-6 lg:grid-cols-4" }, Ln = { class: "grid grid-cols-1 gap-6 md:grid-cols-3" }, zn = { class: "flex flex-wrap items-center justify-between gap-4" }, Mn = {
  key: 0,
  class: "flex flex-wrap items-center gap-2"
}, An = { class: "mt-6 space-y-3" }, In = /* @__PURE__ */ ye({
  __name: "OpsDashboardSkeleton",
  props: {
    fullscreen: { type: Boolean, default: !1 }
  },
  setup(f) {
    const o = f;
    return (s, b) => (n(), i("div", bn, [
      e("div", {
        class: J(["rounded-3xl bg-white shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700", o.fullscreen ? "p-8" : "p-6"])
      }, [
        e("div", kn, [
          b[1] || (b[1] = e("div", { class: "space-y-2" }, [
            e("div", { class: "h-6 w-44 animate-pulse rounded bg-gray-200 dark:bg-dark-700" }),
            e("div", { class: "h-3 w-80 max-w-full animate-pulse rounded bg-gray-100 dark:bg-dark-700/70" })
          ], -1)),
          o.fullscreen ? q("", !0) : (n(), i("div", $n, [...b[0] || (b[0] = [
            Ss('<div class="h-9 w-[140px] animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700"></div><div class="h-9 w-[160px] animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700"></div><div class="h-9 w-[150px] animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700"></div><div class="h-9 w-9 animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700"></div><div class="h-9 w-28 animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700"></div><div class="h-9 w-28 animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700"></div><div class="h-9 w-9 animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700"></div>', 7)
          ])]))
        ]),
        e("div", wn, [
          e("div", Cn, [
            e("div", Sn, [
              b[3] || (b[3] = e("div", { class: "h-28 animate-pulse rounded-xl bg-gray-100 dark:bg-dark-700/70" }, null, -1)),
              e("div", Rn, [
                b[2] || (b[2] = e("div", { class: "h-4 w-32 animate-pulse rounded bg-gray-200 dark:bg-dark-700" }, null, -1)),
                e("div", Tn, [
                  (n(), i(ie, null, ge(4, (r) => e("div", {
                    key: r,
                    class: "h-14 animate-pulse rounded-xl bg-gray-100 dark:bg-dark-700/70"
                  })), 64))
                ])
              ])
            ])
          ]),
          e("div", Dn, [
            e("div", En, [
              (n(), i(ie, null, ge(7, (r) => e("div", {
                key: r,
                class: "h-20 animate-pulse rounded-2xl bg-gray-50 dark:bg-dark-900/30"
              })), 64))
            ])
          ])
        ])
      ], 2),
      e("div", qn, [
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
      e("div", Ln, [
        (n(), i(ie, null, ge(3, (r) => e("div", {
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
        e("div", zn, [
          b[9] || (b[9] = e("div", { class: "h-4 w-48 animate-pulse rounded bg-gray-200 dark:bg-dark-700" }, null, -1)),
          o.fullscreen ? q("", !0) : (n(), i("div", Mn, [...b[8] || (b[8] = [
            e("div", { class: "h-9 w-[140px] animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700" }, null, -1),
            e("div", { class: "h-9 w-[120px] animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700" }, null, -1),
            e("div", { class: "h-9 w-[120px] animate-pulse rounded-xl bg-gray-200 dark:bg-dark-700" }, null, -1)
          ])]))
        ]),
        e("div", An, [
          (n(), i(ie, null, ge(6, (r) => e("div", {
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
}), Vn = { class: "flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, Fn = { class: "mb-4 flex shrink-0 items-center justify-between gap-3" }, On = { class: "flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white" }, jn = { class: "flex items-center gap-2" }, Pn = ["title"], Un = ["disabled", "title"], Nn = {
  key: 0,
  class: "mb-3 shrink-0 rounded-xl bg-red-50 p-2.5 text-xs text-red-600 dark:bg-red-900/20 dark:text-red-400"
}, Hn = {
  key: 1,
  class: "flex flex-1 items-center justify-center rounded-xl border border-dashed border-gray-200 text-sm text-gray-500 dark:border-dark-700 dark:text-gray-400"
}, Bn = {
  key: 2,
  class: "flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-gray-200 dark:border-dark-700"
}, Gn = { class: "flex shrink-0 items-center justify-between border-b border-gray-200 bg-gray-50 px-3 py-2 dark:border-dark-700 dark:bg-dark-900" }, Qn = { class: "text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Wn = { class: "text-[10px] text-gray-500 dark:text-gray-400" }, Kn = {
  key: 0,
  class: "flex flex-1 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
}, Jn = {
  key: 1,
  class: "custom-scrollbar max-h-[360px] flex-1 space-y-2 overflow-y-auto p-3"
}, Zn = { class: "mb-1.5 flex items-center justify-between gap-2" }, Yn = { class: "flex min-w-0 flex-1 items-center gap-1.5" }, Xn = ["title"], el = ["title"], tl = { class: "flex shrink-0 items-center gap-2 text-[10px]" }, sl = { class: "font-mono font-bold text-gray-900 dark:text-white" }, al = { class: "h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-dark-700" }, rl = {
  key: 0,
  class: "mt-1.5 flex justify-end"
}, ol = { class: "rounded-full bg-purple-100 px-1.5 py-0.5 text-[10px] font-semibold text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" }, nl = {
  key: 2,
  class: "custom-scrollbar max-h-[360px] flex-1 space-y-2 overflow-y-auto p-3"
}, ll = { class: "mb-2 flex items-center justify-between gap-2" }, il = { class: "flex items-center gap-2" }, dl = ["title"], ul = {
  key: 0,
  class: "text-[10px] text-gray-400 dark:text-gray-500"
}, cl = { class: "flex shrink-0 items-center gap-2 text-[10px]" }, pl = { class: "font-mono font-bold text-gray-900 dark:text-white" }, ml = { class: "mb-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-dark-700" }, gl = { class: "flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px]" }, xl = { class: "flex items-center gap-1" }, vl = { class: "text-gray-600 dark:text-gray-300" }, _l = { class: "font-bold text-zo-signal-600 dark:text-zo-signal-400" }, fl = { class: "text-gray-400 dark:text-gray-500" }, yl = {
  key: 0,
  class: "rounded-full bg-zo-alert-100 px-1.5 py-0.5 font-semibold text-zo-alert-700 dark:bg-zo-alert-900/30 dark:text-zo-alert-400"
}, hl = {
  key: 1,
  class: "rounded-full bg-red-100 px-1.5 py-0.5 font-semibold text-red-700 dark:bg-red-900/30 dark:text-red-400"
}, bl = {
  key: 2,
  class: "rounded-full bg-purple-100 px-1.5 py-0.5 font-semibold text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
}, kl = {
  key: 3,
  class: "custom-scrollbar max-h-[360px] flex-1 space-y-2 overflow-y-auto p-3"
}, $l = { class: "mb-1.5 flex items-center justify-between gap-2" }, wl = { class: "min-w-0 flex-1" }, Cl = ["title"], Sl = { class: "mt-0.5 text-[9px] text-gray-400 dark:text-gray-500" }, Rl = { class: "flex shrink-0 items-center gap-2" }, Tl = { class: "font-mono text-[11px] font-bold text-gray-900 dark:text-white" }, Dl = {
  key: 0,
  class: "inline-flex items-center gap-1 rounded bg-zo-signal-100 px-1.5 py-0.5 text-[10px] font-medium text-zo-signal-700 dark:bg-zo-signal-900/30 dark:text-zo-signal-400"
}, El = {
  key: 1,
  class: "inline-flex items-center gap-1 rounded bg-zo-alert-100 px-1.5 py-0.5 text-[10px] font-medium text-zo-alert-700 dark:bg-zo-alert-900/30 dark:text-zo-alert-400"
}, ql = {
  key: 2,
  class: "inline-flex items-center gap-1 rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-medium text-red-700 dark:bg-red-900/30 dark:text-red-400"
}, Ll = {
  key: 3,
  class: "inline-flex items-center gap-1 rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-medium text-red-700 dark:bg-red-900/30 dark:text-red-400"
}, zl = {
  key: 4,
  class: "inline-flex items-center gap-1 rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-400"
}, Ml = { class: "h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-dark-700" }, Al = {
  key: 0,
  class: "mt-1.5 flex justify-end"
}, Il = { class: "rounded-full bg-purple-100 px-1.5 py-0.5 text-[10px] font-semibold text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" }, Vl = /* @__PURE__ */ ye({
  __name: "OpsConcurrencyCard",
  props: {
    platformFilter: { default: "" },
    groupIdFilter: { default: null },
    refreshToken: {}
  },
  setup(f) {
    const o = f, { t: s } = be(), b = C(!1), r = C(""), M = C(null), R = C(null), y = C(null), w = C(!1), D = x(() => {
      var Q, T;
      return (((Q = M.value) == null ? void 0 : Q.enabled) ?? !0) && (((T = R.value) == null ? void 0 : T.enabled) ?? !0);
    });
    function c(Q) {
      return typeof Q == "number" && Number.isFinite(Q) ? Q : 0;
    }
    const v = x(() => w.value ? "user" : typeof o.groupIdFilter == "number" && o.groupIdFilter > 0 ? "account" : o.platformFilter ? "group" : "platform"), U = x(() => {
      var _, V;
      const Q = ((_ = M.value) == null ? void 0 : _.platform) || {}, T = ((V = R.value) == null ? void 0 : V.platform) || {}, u = /* @__PURE__ */ new Set([...Object.keys(Q), ...Object.keys(T)]);
      return Array.from(u).map((E) => {
        const S = Q[E] || {}, j = T[E] || {}, F = c(j.total_accounts), N = c(j.available_count), X = c(S.max_capacity), pe = c(S.current_in_use);
        return {
          key: E,
          name: E.toUpperCase(),
          total_accounts: F,
          available_accounts: N,
          rate_limited_accounts: c(j.rate_limit_count),
          error_accounts: c(j.error_count),
          total_concurrency: X,
          used_concurrency: pe,
          waiting_in_queue: c(S.waiting_in_queue),
          availability_percentage: F > 0 ? Math.round(N / F * 100) : 0,
          concurrency_percentage: X > 0 ? Math.round(pe / X * 100) : 0
        };
      }).sort((E, S) => S.concurrency_percentage - E.concurrency_percentage);
    }), O = x(() => {
      var V, E;
      const Q = ((V = M.value) == null ? void 0 : V.group) || {}, T = ((E = R.value) == null ? void 0 : E.group) || {}, u = /* @__PURE__ */ new Set([...Object.keys(Q), ...Object.keys(T)]);
      return Array.from(u).map((S) => {
        const j = Q[S] || {}, F = T[S] || {};
        if (o.platformFilter && j.platform !== o.platformFilter && F.platform !== o.platformFilter)
          return null;
        const N = c(F.total_accounts), X = c(F.available_count), pe = c(j.max_capacity), G = c(j.current_in_use);
        return {
          key: S,
          name: String(j.group_name || F.group_name || `Group ${S}`),
          platform: String(j.platform || F.platform || ""),
          total_accounts: N,
          available_accounts: X,
          rate_limited_accounts: c(F.rate_limit_count),
          error_accounts: c(F.error_count),
          total_concurrency: pe,
          used_concurrency: G,
          waiting_in_queue: c(j.waiting_in_queue),
          availability_percentage: N > 0 ? Math.round(X / N * 100) : 0,
          concurrency_percentage: pe > 0 ? Math.round(G / pe * 100) : 0
        };
      }).filter((S) => S !== null).sort((S, j) => j.concurrency_percentage - S.concurrency_percentage);
    }), p = x(() => {
      var V, E;
      const Q = ((V = M.value) == null ? void 0 : V.account) || {}, T = ((E = R.value) == null ? void 0 : E.account) || {}, u = /* @__PURE__ */ new Set([...Object.keys(Q), ...Object.keys(T)]);
      return Array.from(u).map((S) => {
        const j = Q[S] || {}, F = T[S] || {};
        return typeof o.groupIdFilter == "number" && o.groupIdFilter > 0 && j.group_id !== o.groupIdFilter && F.group_id !== o.groupIdFilter ? null : {
          key: S,
          name: String(j.account_name || F.account_name || `Account ${S}`),
          platform: String(j.platform || F.platform || ""),
          group_name: String(j.group_name || F.group_name || ""),
          current_in_use: c(j.current_in_use),
          max_capacity: c(j.max_capacity),
          waiting_in_queue: c(j.waiting_in_queue),
          load_percentage: c(j.load_percentage),
          is_available: F.is_available || !1,
          is_rate_limited: F.is_rate_limited || !1,
          rate_limit_remaining_sec: F.rate_limit_remaining_sec,
          is_overloaded: F.is_overloaded || !1,
          overload_remaining_sec: F.overload_remaining_sec,
          has_error: F.has_error || !1,
          error_message: F.error_message || ""
        };
      }).filter((S) => S !== null).sort((S, j) => S.has_error !== j.has_error ? S.has_error ? -1 : 1 : S.is_rate_limited !== j.is_rate_limited ? S.is_rate_limited ? -1 : 1 : j.load_percentage - S.load_percentage);
    }), k = x(() => {
      var T;
      const Q = ((T = y.value) == null ? void 0 : T.user) || {};
      return Object.keys(Q).map((u) => {
        const _ = Q[u] || {};
        return {
          key: u,
          user_id: c(_.user_id),
          user_email: _.user_email || `User ${u}`,
          username: _.username || "",
          current_in_use: c(_.current_in_use),
          max_capacity: c(_.max_capacity),
          waiting_in_queue: c(_.waiting_in_queue),
          load_percentage: c(_.load_percentage)
        };
      }).sort((u, _) => _.current_in_use - u.current_in_use || _.load_percentage - u.load_percentage);
    }), L = x(() => v.value === "user" ? k.value : v.value === "account" ? p.value : v.value === "group" ? O.value : U.value), h = x(() => v.value === "user" ? s("admin.ops.concurrency.byUser") : v.value === "account" ? s("admin.ops.concurrency.byAccount") : v.value === "group" ? s("admin.ops.concurrency.byGroup") : s("admin.ops.concurrency.byPlatform"));
    async function ee() {
      var Q, T;
      b.value = !0, r.value = "";
      try {
        if (w.value) {
          const u = await re.getUserConcurrencyStats();
          y.value = u;
        } else {
          const [u, _] = await Promise.all([
            re.getConcurrencyStats(o.platformFilter, o.groupIdFilter),
            re.getAccountAvailabilityStats(o.platformFilter, o.groupIdFilter)
          ]);
          M.value = u, R.value = _;
        }
      } catch (u) {
        console.error("[OpsConcurrencyCard] Failed to load data", u), r.value = ((T = (Q = u == null ? void 0 : u.response) == null ? void 0 : Q.data) == null ? void 0 : T.detail) || s("admin.ops.concurrency.loadFailed");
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
      () => w.value,
      () => {
        ee();
      }
    );
    function ce(Q) {
      return Q >= 90 ? "bg-red-500 dark:bg-red-600" : Q >= 70 || Q >= 50 ? "bg-zo-alert-500 dark:bg-zo-alert-600" : "bg-zo-signal-500 dark:bg-zo-signal-600";
    }
    function te(Q) {
      return `width: ${Math.min(100, Math.max(0, Q))}%`;
    }
    function Z(Q) {
      return Q >= 90 ? "text-red-600 dark:text-red-400" : Q >= 70 || Q >= 50 ? "text-zo-alert-600 dark:text-zo-alert-400" : "text-zo-signal-600 dark:text-zo-signal-400";
    }
    function me(Q) {
      if (Q <= 0) return "0s";
      if (Q < 60) return `${Math.round(Q)}s`;
      const T = Math.floor(Q / 60);
      return T < 60 ? `${T}m` : `${Math.floor(T / 60)}h`;
    }
    return _e(
      () => D.value,
      async (Q) => {
        Q && await ee();
      },
      { immediate: !0 }
    ), (Q, T) => (n(), i("div", Vn, [
      e("div", Fn, [
        e("h3", On, [
          T[1] || (T[1] = e("svg", {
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
          W(" " + t(a(s)("admin.ops.concurrency.title")), 1)
        ]),
        e("div", jn, [
          e("button", {
            class: J(["flex items-center justify-center rounded-lg px-2 py-1 transition-colors", w.value ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" : "bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700 dark:bg-dark-700 dark:text-gray-400 dark:hover:bg-dark-600 dark:hover:text-gray-300"]),
            title: w.value ? a(s)("admin.ops.concurrency.switchToPlatform") : a(s)("admin.ops.concurrency.switchToUser"),
            onClick: T[0] || (T[0] = (u) => w.value = !w.value)
          }, [...T[2] || (T[2] = [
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
          ])], 10, Pn),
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
            }, [...T[3] || (T[3] = [
              e("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              }, null, -1)
            ])], 2))
          ], 8, Un)
        ])
      ]),
      r.value ? (n(), i("div", Nn, t(r.value), 1)) : q("", !0),
      D.value ? (n(), i("div", Bn, [
        e("div", Gn, [
          e("span", Qn, t(h.value), 1),
          e("span", Wn, t(a(s)("admin.ops.concurrency.totalRows", { count: L.value.length })), 1)
        ]),
        L.value.length === 0 ? (n(), i("div", Kn, t(a(s)("admin.ops.concurrency.empty")), 1)) : v.value === "user" ? (n(), i("div", Jn, [
          (n(!0), i(ie, null, ge(L.value, (u) => (n(), i("div", {
            key: u.key,
            class: "rounded-lg bg-gray-50 p-2.5 dark:bg-dark-900"
          }, [
            e("div", Zn, [
              e("div", Yn, [
                e("span", {
                  class: "truncate text-[11px] font-bold text-gray-900 dark:text-white",
                  title: u.username || u.user_email
                }, t(u.username || u.user_email), 9, Xn),
                u.username ? (n(), i("span", {
                  key: 0,
                  class: "shrink-0 truncate text-[10px] text-gray-400 dark:text-gray-500",
                  title: u.user_email
                }, t(u.user_email), 9, el)) : q("", !0)
              ]),
              e("div", tl, [
                e("span", sl, t(u.current_in_use) + "/" + t(u.max_capacity), 1),
                e("span", {
                  class: J(["font-bold", Z(u.load_percentage)])
                }, t(Math.round(u.load_percentage)) + "% ", 3)
              ])
            ]),
            e("div", al, [
              e("div", {
                class: J(["h-full rounded-full transition-all duration-300", ce(u.load_percentage)]),
                style: xt(te(u.load_percentage))
              }, null, 6)
            ]),
            u.waiting_in_queue > 0 ? (n(), i("div", rl, [
              e("span", ol, t(a(s)("admin.ops.concurrency.queued", { count: u.waiting_in_queue })), 1)
            ])) : q("", !0)
          ]))), 128))
        ])) : v.value === "platform" || v.value === "group" ? (n(), i("div", nl, [
          (n(!0), i(ie, null, ge(L.value, (u) => (n(), i("div", {
            key: u.key,
            class: "rounded-lg bg-gray-50 p-3 dark:bg-dark-900"
          }, [
            e("div", ll, [
              e("div", il, [
                e("div", {
                  class: "truncate text-[11px] font-bold text-gray-900 dark:text-white",
                  title: u.name
                }, t(u.name), 9, dl),
                v.value === "group" && u.platform ? (n(), i("span", ul, t(u.platform.toUpperCase()), 1)) : q("", !0)
              ]),
              e("div", cl, [
                e("span", pl, t(u.used_concurrency) + "/" + t(u.total_concurrency), 1),
                e("span", {
                  class: J(["font-bold", Z(u.concurrency_percentage)])
                }, t(u.concurrency_percentage) + "% ", 3)
              ])
            ]),
            e("div", ml, [
              e("div", {
                class: J(["h-full rounded-full transition-all duration-300", ce(u.concurrency_percentage)]),
                style: xt(te(u.concurrency_percentage))
              }, null, 6)
            ]),
            e("div", gl, [
              e("div", xl, [
                T[4] || (T[4] = e("svg", {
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
                e("span", vl, [
                  e("span", _l, t(u.available_accounts), 1),
                  W("/" + t(u.total_accounts), 1)
                ]),
                e("span", fl, t(u.availability_percentage) + "%", 1)
              ]),
              u.rate_limited_accounts > 0 ? (n(), i("span", yl, t(a(s)("admin.ops.concurrency.rateLimited", { count: u.rate_limited_accounts })), 1)) : q("", !0),
              u.error_accounts > 0 ? (n(), i("span", hl, t(a(s)("admin.ops.concurrency.errorAccounts", { count: u.error_accounts })), 1)) : q("", !0),
              u.waiting_in_queue > 0 ? (n(), i("span", bl, t(a(s)("admin.ops.concurrency.queued", { count: u.waiting_in_queue })), 1)) : q("", !0)
            ])
          ]))), 128))
        ])) : (n(), i("div", kl, [
          (n(!0), i(ie, null, ge(L.value, (u) => (n(), i("div", {
            key: u.key,
            class: "rounded-lg bg-gray-50 p-2.5 dark:bg-dark-900"
          }, [
            e("div", $l, [
              e("div", wl, [
                e("div", {
                  class: "truncate text-[11px] font-bold text-gray-900 dark:text-white",
                  title: u.name
                }, t(u.name), 9, Cl),
                e("div", Sl, t(u.group_name), 1)
              ]),
              e("div", Rl, [
                e("span", Tl, t(u.current_in_use) + "/" + t(u.max_capacity), 1),
                u.is_available ? (n(), i("span", Dl, [
                  T[5] || (T[5] = e("svg", {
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
                  W(" " + t(a(s)("admin.ops.accountAvailability.available")), 1)
                ])) : u.is_rate_limited ? (n(), i("span", El, [
                  T[6] || (T[6] = e("svg", {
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
                  W(" " + t(me(u.rate_limit_remaining_sec || 0)), 1)
                ])) : u.is_overloaded ? (n(), i("span", ql, [
                  T[7] || (T[7] = e("svg", {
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
                  W(" " + t(me(u.overload_remaining_sec || 0)), 1)
                ])) : u.has_error ? (n(), i("span", Ll, [
                  T[8] || (T[8] = e("svg", {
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
                  W(" " + t(a(s)("admin.ops.accountAvailability.accountError")), 1)
                ])) : (n(), i("span", zl, t(a(s)("admin.ops.accountAvailability.unavailable")), 1))
              ])
            ]),
            e("div", Ml, [
              e("div", {
                class: J(["h-full rounded-full transition-all duration-300", ce(u.load_percentage)]),
                style: xt(te(u.load_percentage))
              }, null, 6)
            ]),
            u.waiting_in_queue > 0 ? (n(), i("div", Al, [
              e("span", Il, t(a(s)("admin.ops.concurrency.queued", { count: u.waiting_in_queue })), 1)
            ])) : q("", !0)
          ]))), 128))
        ]))
      ])) : (n(), i("div", Hn, t(a(s)("admin.ops.concurrency.disabledHint")), 1))
    ]));
  }
}), Fl = /* @__PURE__ */ Rs(Vl, [["__scopeId", "data-v-6cb95ad3"]]), Ol = /* @__PURE__ */ new Set([
  "upstream request failed",
  "upstream request failed after retries",
  "upstream gateway error",
  "upstream service temporarily unavailable"
]);
function jl(f) {
  const o = String(f || "").trim();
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
function Pl(f) {
  const o = jl(f);
  return !o || o.type !== "upstream_error" ? !1 : Ol.has(o.message.toLowerCase());
}
function gs(f) {
  if (!f) return "";
  const o = [
    f.upstream_error_detail,
    f.upstream_errors,
    f.upstream_error_message
  ];
  for (const s of o) {
    const b = String(s || "").trim();
    if (b && !(b === "[]" || b === "{}" || b.toLowerCase() === "null"))
      return b;
  }
  return "";
}
function Ul(f, o) {
  if (!f) return "";
  const s = gs(f), b = String(f.error_body || "").trim();
  return o === "upstream" ? s || b : !b || s && Pl(b) ? s : b;
}
function Nl(f) {
  const o = String(f || "").trim();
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
    const R = M == null ? void 0 : M.reported_headers;
    if (!M || !R || typeof R != "object" || Array.isArray(R)) continue;
    const y = Object.entries(R).filter(([c, v]) => !!c && typeof v == "string" && v !== "").map(([c, v]) => ({ name: c, value: v })).sort((c, v) => c.name.localeCompare(v.name));
    if (!y.length) continue;
    const w = typeof M.account_id == "number" && M.account_id > 0 ? M.account_id : null, D = JSON.stringify([w, y]);
    r.has(D) || (r.add(D), b.push({ key: D, accountId: w, accountName: String(M.account_name || "").trim(), headers: y }));
  }
  return b;
}
const Hl = {
  key: 0,
  class: "flex items-center justify-center py-16"
}, Bl = { class: "flex flex-col items-center gap-3" }, Gl = { class: "text-sm font-medium text-gray-500 dark:text-gray-400" }, Ql = {
  key: 1,
  class: "py-10 text-center text-sm text-gray-500 dark:text-gray-400"
}, Wl = {
  key: 2,
  class: "space-y-6 p-6"
}, Kl = { class: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" }, Jl = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, Zl = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Yl = { class: "mt-1 break-all font-mono text-sm font-medium text-gray-900 dark:text-white" }, Xl = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, ei = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, ti = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, si = {
  key: 0,
  class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900"
}, ai = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, ri = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, oi = {
  key: 1,
  class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900"
}, ni = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, li = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, ii = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, di = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, ui = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, ci = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, pi = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, mi = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, gi = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, xi = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, vi = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, _i = { class: "font-mono" }, fi = { class: "font-mono text-primary-600 dark:text-primary-400" }, yi = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, hi = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, bi = { class: "mt-1 break-all font-mono text-sm font-medium text-gray-900 dark:text-white" }, ki = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, $i = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, wi = { class: "mt-1 break-all font-mono text-sm font-medium text-gray-900 dark:text-white" }, Ci = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, Si = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Ri = { class: "mt-1" }, Ti = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, Di = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Ei = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, qi = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, Li = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, zi = ["title"], Mi = {
  key: 2,
  class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900"
}, Ai = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, Ii = { class: "mt-1 font-mono text-sm font-medium text-gray-900 dark:text-white" }, Vi = {
  key: 0,
  class: "rounded-xl bg-gray-50 p-6 dark:bg-dark-900",
  "data-testid": "error-detail-reported-headers"
}, Fi = { class: "text-sm font-black uppercase tracking-wider text-gray-900 dark:text-white" }, Oi = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, ji = { class: "mt-4 space-y-3" }, Pi = {
  key: 0,
  class: "flex items-center gap-2 border-b border-gray-100 px-4 py-2 text-xs dark:border-dark-700"
}, Ui = { class: "text-gray-400" }, Ni = { class: "font-medium text-gray-900 dark:text-white" }, Hi = {
  key: 0,
  class: "font-mono text-gray-400"
}, Bi = { class: "divide-y divide-gray-100 dark:divide-dark-700" }, Gi = { class: "w-2/5 min-w-0 flex-shrink-0 break-all font-mono text-xs text-gray-500 dark:text-gray-400 sm:w-1/3" }, Qi = { class: "min-w-0 flex-1 break-all font-mono text-sm font-medium text-gray-900 dark:text-white" }, Wi = ["onClick"], Ki = { class: "rounded-xl bg-gray-50 p-6 dark:bg-dark-900" }, Ji = { class: "text-sm font-black uppercase tracking-wider text-gray-900 dark:text-white" }, Zi = { class: "mt-4 max-h-[520px] overflow-auto rounded-xl border border-gray-200 bg-white p-4 text-xs text-gray-800 dark:border-dark-700 dark:bg-dark-800 dark:text-gray-100" }, Yi = {
  key: 1,
  class: "rounded-xl bg-gray-50 p-6 dark:bg-dark-900"
}, Xi = { class: "flex flex-wrap items-center justify-between gap-2" }, ed = { class: "text-sm font-black uppercase tracking-wider text-gray-900 dark:text-white" }, td = {
  key: 0,
  class: "text-xs text-gray-500 dark:text-gray-400"
}, sd = {
  key: 0,
  class: "mt-3 text-sm text-gray-500 dark:text-gray-400"
}, ad = {
  key: 1,
  class: "mt-4 space-y-3"
}, rd = { class: "flex flex-wrap items-center justify-between gap-2" }, od = { class: "text-xs font-black text-gray-900 dark:text-white" }, nd = {
  key: 0,
  class: "ml-2 rounded-md bg-gray-100 px-2 py-0.5 font-mono text-[10px] font-bold text-gray-700 dark:bg-dark-700 dark:text-gray-200"
}, ld = { class: "flex items-center gap-2" }, id = { class: "font-mono text-xs text-gray-500 dark:text-gray-400" }, dd = ["disabled", "title", "onClick"], ud = { class: "mt-3 grid grid-cols-1 gap-2 text-xs text-gray-600 dark:text-gray-300 sm:grid-cols-2" }, cd = { class: "text-gray-400" }, pd = { class: "ml-1 font-mono" }, md = { class: "text-gray-400" }, gd = { class: "ml-1 font-mono" }, xd = {
  key: 0,
  class: "mt-3 break-words text-sm font-medium text-gray-900 dark:text-white"
}, vd = {
  key: 1,
  class: "mt-3 max-h-[240px] overflow-auto rounded-xl border border-gray-200 bg-gray-50 p-3 text-xs text-gray-800 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-100"
}, _d = /* @__PURE__ */ ye({
  __name: "OpsErrorDetailModal",
  props: {
    show: { type: Boolean },
    errorId: {},
    errorType: {}
  },
  emits: ["update:show"],
  setup(f, { emit: o }) {
    const s = f, b = o, { t: r } = be(), M = lt(), R = C(!1), y = C(null), w = x(() => s.errorType === "request"), D = x(() => {
      var F, N;
      return ((F = y.value) == null ? void 0 : F.request_id) || ((N = y.value) == null ? void 0 : N.client_request_id) || "";
    }), c = x(() => Ul(y.value, s.errorType)), { copyToClipboard: v } = ms(), U = x(() => {
      var F;
      return Nl((F = y.value) == null ? void 0 : F.upstream_errors);
    });
    function O(F, N) {
      v(`${F}: ${N}`, r("admin.ops.errorDetail.reportedHeaders.copied"));
    }
    const p = x(() => s.errorId ? r("admin.ops.errorDetail.titleWithId", { id: String(s.errorId) }) : r("admin.ops.errorDetail.title")), k = x(() => r("admin.ops.errorDetail.noErrorSelected"));
    function L(F) {
      if (!F) return !1;
      const N = String(F.phase || "").toLowerCase(), X = String(F.error_owner || "").toLowerCase();
      return N === "upstream" && X === "provider";
    }
    function h(F) {
      switch (F) {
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
    function ee(F) {
      if (!F) return !1;
      const N = String(F.requested_model || "").trim(), X = String(F.upstream_model || "").trim();
      return !!N && !!X && N !== X;
    }
    function ce(F) {
      if (!F) return "";
      const N = String(F.upstream_model || "").trim();
      if (N) return N;
      const X = String(F.requested_model || "").trim();
      return X || String(F.model || "").trim();
    }
    const te = C([]), Z = C(!1), me = x(() => te.value), Q = C(/* @__PURE__ */ new Set());
    function T(F) {
      const N = gs(F);
      return N || String(F.error_body || "").trim();
    }
    function u(F) {
      const N = new Set(Q.value);
      N.has(F) ? N.delete(F) : N.add(F), Q.value = N;
    }
    async function _(F) {
      Z.value = !0;
      try {
        const N = await re.listRequestErrorUpstreamErrors(
          F,
          { page: 1, page_size: 100, view: "all" },
          { include_detail: !0 }
        );
        te.value = N.items || [];
      } catch (N) {
        console.error("[OpsErrorDetailModal] Failed to load correlated upstream errors", N), te.value = [];
      } finally {
        Z.value = !1;
      }
    }
    function V() {
      b("update:show", !1);
    }
    function E(F) {
      if (!F) return "N/A";
      try {
        return JSON.stringify(JSON.parse(F), null, 2);
      } catch {
        return F;
      }
    }
    async function S(F) {
      var N;
      R.value = !0;
      try {
        const pe = (s.errorType || (((N = y.value) == null ? void 0 : N.phase) === "upstream" ? "upstream" : "request")) === "upstream" ? await re.getUpstreamErrorDetail(F) : await re.getRequestErrorDetail(F);
        y.value = pe;
      } catch (X) {
        y.value = null, M.showError((X == null ? void 0 : X.message) || r("admin.ops.failedToLoadErrorDetail"));
      } finally {
        R.value = !1;
      }
    }
    _e(
      () => [s.show, s.errorId],
      ([F, N]) => {
        if (!F) {
          y.value = null;
          return;
        }
        typeof N == "number" && N > 0 && (Q.value = /* @__PURE__ */ new Set(), S(N), s.errorType === "request" ? _(N) : te.value = []);
      },
      { immediate: !0 }
    );
    const j = x(() => {
      var N;
      const F = ((N = y.value) == null ? void 0 : N.status_code) ?? 0;
      return F >= 500 ? "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-900/30 dark:text-red-400 dark:ring-red-500/30" : F === 429 ? "bg-purple-50 text-purple-700 ring-purple-600/20 dark:bg-purple-900/30 dark:text-purple-400 dark:ring-purple-500/30" : F >= 400 ? "bg-zo-alert-50 text-zo-alert-700 ring-zo-alert-600/20 dark:bg-zo-alert-900/30 dark:text-zo-alert-400 dark:ring-zo-alert-500/30" : "bg-gray-50 text-gray-700 ring-gray-600/20 dark:bg-gray-900/30 dark:text-gray-400 dark:ring-gray-500/30";
    });
    return (F, N) => (n(), le(st, {
      show: f.show,
      title: p.value,
      width: "full",
      "close-on-click-outside": !0,
      onClose: V
    }, {
      default: ve(() => [
        R.value ? (n(), i("div", Hl, [
          e("div", Bl, [
            N[0] || (N[0] = e("div", { class: "h-8 w-8 animate-spin rounded-full border-b-2 border-primary-600" }, null, -1)),
            e("div", Gl, t(a(r)("admin.ops.errorDetail.loading")), 1)
          ])
        ])) : y.value ? (n(), i("div", Wl, [
          e("div", Kl, [
            e("div", Jl, [
              e("div", Zl, t(a(r)("admin.ops.errorDetail.requestId")), 1),
              e("div", Yl, t(D.value || "—"), 1)
            ]),
            e("div", Xl, [
              e("div", ei, t(a(r)("admin.ops.errorDetail.time")), 1),
              e("div", ti, t(a(Is)(y.value.created_at)), 1)
            ]),
            !L(y.value) || f.errorType !== "upstream" && (y.value.user_email || y.value.user_id != null) ? (n(), i("div", si, [
              e("div", ai, t(a(r)("admin.ops.errorDetail.user")), 1),
              e("div", ri, t(y.value.user_email || (y.value.user_id != null ? String(y.value.user_id) : "—")), 1)
            ])) : q("", !0),
            L(y.value) ? (n(), i("div", oi, [
              e("div", ni, t(a(r)("admin.ops.errorDetail.account")), 1),
              e("div", li, t(y.value.account_name || (y.value.account_id != null ? String(y.value.account_id) : "—")), 1)
            ])) : q("", !0),
            e("div", ii, [
              e("div", di, t(a(r)("admin.ops.errorDetail.platform")), 1),
              e("div", ui, t(y.value.platform || "—"), 1)
            ]),
            e("div", ci, [
              e("div", pi, t(a(r)("admin.ops.errorDetail.group")), 1),
              e("div", mi, t(y.value.group_name || (y.value.group_id != null ? String(y.value.group_id) : "—")), 1)
            ]),
            e("div", gi, [
              e("div", xi, t(a(r)("admin.ops.errorDetail.model")), 1),
              e("div", vi, [
                ee(y.value) ? (n(), i(ie, { key: 0 }, [
                  e("span", _i, t(y.value.requested_model), 1),
                  N[1] || (N[1] = e("span", { class: "mx-1 text-gray-400" }, "→", -1)),
                  e("span", fi, t(y.value.upstream_model), 1)
                ], 64)) : (n(), i(ie, { key: 1 }, [
                  W(t(ce(y.value) || "—"), 1)
                ], 64))
              ])
            ]),
            e("div", yi, [
              e("div", hi, t(a(r)("admin.ops.errorDetail.inboundEndpoint")), 1),
              e("div", bi, t(y.value.inbound_endpoint || "—"), 1)
            ]),
            e("div", ki, [
              e("div", $i, t(a(r)("admin.ops.errorDetail.upstreamEndpoint")), 1),
              e("div", wi, t(y.value.upstream_endpoint || "—"), 1)
            ]),
            e("div", Ci, [
              e("div", Si, t(a(r)("admin.ops.errorDetail.status")), 1),
              e("div", Ri, [
                e("span", {
                  class: J(["inline-flex items-center rounded-lg px-2 py-1 text-xs font-black ring-1 ring-inset shadow-sm", j.value])
                }, t(y.value.status_code), 3)
              ])
            ]),
            e("div", Ti, [
              e("div", Di, t(a(r)("admin.ops.errorDetail.requestType")), 1),
              e("div", Ei, t(h(y.value.request_type)), 1)
            ]),
            e("div", qi, [
              e("div", Li, t(a(r)("admin.ops.errorDetail.message")), 1),
              e("div", {
                class: "mt-1 truncate text-sm font-medium text-gray-900 dark:text-white",
                title: y.value.message
              }, t(y.value.message || "—"), 9, zi)
            ]),
            y.value.api_key_prefix ? (n(), i("div", Mi, [
              e("div", Ai, t(a(r)("admin.ops.errorDetail.apiKeyPrefix")), 1),
              e("div", Ii, t(y.value.api_key_prefix), 1)
            ])) : q("", !0)
          ]),
          U.value.length ? (n(), i("div", Vi, [
            e("h3", Fi, t(a(r)("admin.ops.errorDetail.reportedHeaders.title")), 1),
            e("p", Oi, t(a(r)("admin.ops.errorDetail.reportedHeaders.hint")), 1),
            e("div", ji, [
              (n(!0), i(ie, null, ge(U.value, (X) => (n(), i("div", {
                key: X.key,
                class: "overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-dark-700 dark:bg-dark-800"
              }, [
                X.accountName || X.accountId != null ? (n(), i("div", Pi, [
                  e("span", Ui, t(a(r)("admin.ops.errorDetail.account")), 1),
                  e("span", Ni, t(X.accountName || "—"), 1),
                  X.accountId != null ? (n(), i("span", Hi, "#" + t(X.accountId), 1)) : q("", !0)
                ])) : q("", !0),
                e("div", Bi, [
                  (n(!0), i(ie, null, ge(X.headers, (pe) => (n(), i("div", {
                    key: pe.name,
                    class: "flex items-center gap-3 px-4 py-2"
                  }, [
                    e("span", Gi, t(pe.name), 1),
                    e("span", Qi, t(pe.value), 1),
                    e("button", {
                      type: "button",
                      class: "flex-shrink-0 rounded-md px-2 py-1 text-[10px] font-bold text-primary-700 transition-colors hover:bg-primary-50 dark:text-primary-200 dark:hover:bg-dark-700",
                      onClick: (G) => O(pe.name, pe.value)
                    }, t(a(r)("admin.ops.errorDetail.reportedHeaders.copy")), 9, Wi)
                  ]))), 128))
                ])
              ]))), 128))
            ])
          ])) : q("", !0),
          e("div", Ki, [
            e("h3", Ji, t(a(r)("admin.ops.errorDetail.responseBody")), 1),
            e("pre", Zi, [
              e("code", null, t(E(c.value || "")), 1)
            ])
          ]),
          w.value ? (n(), i("div", Yi, [
            e("div", Xi, [
              e("h3", ed, t(a(r)("admin.ops.errorDetails.upstreamErrors")), 1),
              Z.value ? (n(), i("div", td, t(a(r)("common.loading")), 1)) : q("", !0)
            ]),
            !Z.value && !me.value.length ? (n(), i("div", sd, t(a(r)("common.noData")), 1)) : (n(), i("div", ad, [
              (n(!0), i(ie, null, ge(me.value, (X, pe) => (n(), i("div", {
                key: X.id,
                class: "rounded-xl border border-gray-200 bg-white p-4 dark:border-dark-700 dark:bg-dark-800"
              }, [
                e("div", rd, [
                  e("div", od, [
                    W(" #" + t(pe + 1) + " ", 1),
                    X.type ? (n(), i("span", nd, t(X.type), 1)) : q("", !0)
                  ]),
                  e("div", ld, [
                    e("div", id, t(X.status_code ?? "—"), 1),
                    e("button", {
                      type: "button",
                      class: "inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[10px] font-bold text-primary-700 hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-60 dark:text-primary-200 dark:hover:bg-dark-700",
                      disabled: !T(X),
                      title: T(X) ? "" : a(r)("common.noData"),
                      onClick: (G) => u(X.id)
                    }, [
                      B(Oe, {
                        name: Q.value.has(X.id) ? "chevronDown" : "chevronRight",
                        size: "xs",
                        "stroke-width": 2
                      }, null, 8, ["name"]),
                      e("span", null, t(Q.value.has(X.id) ? a(r)("admin.ops.errorDetail.responsePreview.collapse") : a(r)("admin.ops.errorDetail.responsePreview.expand")), 1)
                    ], 8, dd)
                  ])
                ]),
                e("div", ud, [
                  e("div", null, [
                    e("span", cd, t(a(r)("admin.ops.errorDetail.upstreamEvent.status")) + ":", 1),
                    e("span", pd, t(X.status_code ?? "—"), 1)
                  ]),
                  e("div", null, [
                    e("span", md, t(a(r)("admin.ops.errorDetail.upstreamEvent.requestId")) + ":", 1),
                    e("span", gd, t(X.request_id || X.client_request_id || "—"), 1)
                  ])
                ]),
                X.message ? (n(), i("div", xd, t(X.message), 1)) : q("", !0),
                Q.value.has(X.id) ? (n(), i("pre", vd, [
                  e("code", null, t(E(T(X))), 1)
                ])) : q("", !0)
              ]))), 128))
            ]))
          ])) : q("", !0)
        ])) : (n(), i("div", Ql, t(k.value), 1))
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), fd = { class: "flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, yd = { class: "mb-4 flex items-center justify-between" }, hd = { class: "flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white" }, bd = ["disabled", "title"], kd = { class: "relative min-h-0 flex-1" }, $d = {
  key: 0,
  class: "flex h-full flex-col"
}, wd = { class: "flex-1" }, Cd = { class: "mt-4 flex flex-col items-center gap-2" }, Sd = {
  key: 0,
  class: "text-xs font-bold text-gray-900 dark:text-white"
}, Rd = { class: "flex flex-wrap justify-center gap-3" }, Td = { class: "text-gray-500 dark:text-gray-400" }, Dd = {
  key: 1,
  class: "flex h-full items-center justify-center"
}, Ed = {
  key: 0,
  class: "animate-pulse text-sm text-gray-400"
}, qd = /* @__PURE__ */ ye({
  __name: "OpsErrorDistributionChart",
  props: {
    data: {},
    loading: { type: Boolean }
  },
  emits: ["openDetails"],
  setup(f, { emit: o }) {
    Rt.register(Vs, Tt, Dt);
    const s = f, b = o, { t: r } = be(), M = x(() => document.documentElement.classList.contains("dark")), R = x(() => ({
      blue: "#3b82f6",
      red: "#ef4444",
      orange: "#fb7185",
      gray: "#9ca3af",
      text: M.value ? "#9ca3af" : "#6b7280"
    })), y = x(
      () => {
        var p;
        return (((p = s.data) == null ? void 0 : p.items) ?? []).reduce((k, L) => k + Number(L.sla || 0), 0);
      }
    ), w = x(() => y.value > 0), D = x(() => w.value ? "ready" : s.loading ? "loading" : "empty"), c = x(() => {
      if (!s.data) return [];
      let p = 0, k = 0, L = 0, h = 0;
      for (const ce of s.data.items || []) {
        const te = Number(ce.status_code || 0), Z = Number(ce.sla || 0);
        !Number.isFinite(te) || !Number.isFinite(Z) || ([502, 503, 504].includes(te) ? p += Z : te >= 400 && te < 500 ? k += Z : te === 500 ? L += Z : h += Z);
      }
      const ee = [];
      return p > 0 && ee.push({ label: r("admin.ops.upstream"), count: p, color: R.value.orange }), k > 0 && ee.push({ label: r("admin.ops.client"), count: k, color: R.value.blue }), L > 0 && ee.push({ label: r("admin.ops.system"), count: L, color: R.value.red }), h > 0 && ee.push({ label: r("admin.ops.other"), count: h, color: R.value.gray }), ee;
    }), v = x(() => c.value.length === 0 ? null : c.value.reduce((p, k) => k.count > p.count ? k : p)), U = x(() => !w.value || c.value.length === 0 ? null : {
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
    return (p, k) => (n(), i("div", fd, [
      e("div", yd, [
        e("h3", hd, [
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
          W(" " + t(a(r)("admin.ops.errorDistribution")) + " ", 1),
          B(fe, {
            content: a(r)("admin.ops.tooltips.errorDistribution")
          }, null, 8, ["content"])
        ]),
        e("button", {
          type: "button",
          class: "inline-flex items-center rounded-lg border border-gray-200 bg-white px-2 py-1 text-[11px] font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-300 dark:hover:bg-dark-800",
          disabled: D.value !== "ready",
          title: a(r)("admin.ops.errorTrend"),
          onClick: k[0] || (k[0] = (L) => b("openDetails"))
        }, t(a(r)("admin.ops.requestDetails.details")), 9, bd)
      ]),
      e("div", kd, [
        D.value === "ready" && U.value ? (n(), i("div", $d, [
          e("div", wd, [
            B(a(Fs), {
              data: U.value,
              options: { ...O.value, cutout: "65%" }
            }, null, 8, ["data", "options"])
          ]),
          e("div", Cd, [
            v.value ? (n(), i("div", Sd, [
              W(t(a(r)("admin.ops.top")) + ": ", 1),
              e("span", {
                style: xt({ color: v.value.color })
              }, t(v.value.label), 5)
            ])) : q("", !0),
            e("div", Rd, [
              (n(!0), i(ie, null, ge(c.value, (L) => (n(), i("div", {
                key: L.label,
                class: "flex items-center gap-1.5 text-xs"
              }, [
                e("span", {
                  class: "h-2 w-2 rounded-full",
                  style: xt({ backgroundColor: L.color })
                }, null, 4),
                e("span", Td, t(L.label) + " " + t(L.count), 1)
              ]))), 128))
            ])
          ])
        ])) : (n(), i("div", Dd, [
          D.value === "loading" ? (n(), i("div", Ed, t(a(r)("common.loading")), 1)) : (n(), le(it, {
            key: 1,
            title: a(r)("common.noData"),
            description: a(r)("admin.ops.charts.emptyError")
          }, null, 8, ["title", "description"]))
        ]))
      ])
    ]));
  }
}), Ld = { status: "idle" }, xs = "sub2api:ip-geo-cache:v1", vs = 1440 * 60 * 1e3, ls = 50, zd = "https://get.geojs.io/v1/ip/geo", Md = "https://get.geojs.io/v1/ip/geo.json", Ce = Bt(/* @__PURE__ */ new Map());
function es(f) {
  return (f == null ? void 0 : f.status) === "success" && typeof f.fetchedAt == "number" && Date.now() - f.fetchedAt <= vs;
}
function _s(f) {
  const o = Ce.get(f);
  if ((o == null ? void 0 : o.status) === "success" && !es(o)) {
    Ce.delete(f), ts();
    return;
  }
  return o;
}
function fs(f) {
  const o = f.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (o) {
    const r = Number(o[1]), M = Number(o[2]);
    return r === 10 || r === 127 || r === 169 && M === 254 || r === 172 && M >= 16 && M <= 31 || r === 192 && M === 168;
  }
  const s = f.toLowerCase();
  if (s === "::1") return !0;
  const b = s.split(":", 1)[0];
  return !!(/^fe[89ab][0-9a-f]$/.test(b) || /^f[cd][0-9a-f]{2}$/.test(b));
}
function Ad() {
  try {
    const f = localStorage.getItem(xs);
    if (!f) return;
    const o = JSON.parse(f), s = Date.now();
    for (const [b, r] of Object.entries(o))
      !r || typeof r.fetchedAt != "number" || s - r.fetchedAt > vs || Ce.set(b, { status: "success", label: r.label, detail: r.detail, fetchedAt: r.fetchedAt });
  } catch {
  }
}
function ts() {
  try {
    const f = {};
    for (const [o, s] of Ce.entries())
      s.status === "success" && s.label && s.fetchedAt && (f[o] = { label: s.label, detail: s.detail, fetchedAt: s.fetchedAt });
    localStorage.setItem(xs, JSON.stringify(f));
  } catch {
  }
}
Ad();
function ys(f) {
  return _s(f) ?? Ld;
}
function Id(f) {
  return [f.countryCode, f.region, f.city].filter(
    (s) => !!(s && s.trim())
  ).join(" · ");
}
function Vd(f) {
  return {
    countryCode: f.country_code,
    region: f.region,
    city: f.city,
    organization: f.organization,
    timezone: f.timezone,
    accuracy: f.accuracy,
    latitude: f.latitude,
    longitude: f.longitude
  };
}
function hs(f, o) {
  if (!o || !o.country_code) {
    Ce.set(f, { status: "error" });
    return;
  }
  const s = Vd(o);
  Ce.set(f, {
    status: "success",
    label: Id(s),
    detail: s,
    fetchedAt: Date.now()
  });
}
async function is(f, o = !1) {
  if (fs(f)) {
    Ce.set(f, { status: "private" });
    return;
  }
  const s = _s(f);
  if (!(!o && (es(s) || (s == null ? void 0 : s.status) === "loading"))) {
    Ce.set(f, { status: "loading" });
    try {
      const b = await fetch(`${zd}/${encodeURIComponent(f)}.json`);
      if (!b.ok) {
        Ce.set(f, { status: "error" });
        return;
      }
      const r = await b.json();
      hs(f, r), ts();
    } catch {
      Ce.set(f, { status: "error" });
    }
  }
}
async function Fd(f) {
  const o = Array.from(new Set(f)), s = [];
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
      const R = await fetch(`${Md}?ip=${M.map(encodeURIComponent).join(",")}`);
      if (!R.ok) {
        M.forEach((D) => Ce.set(D, { status: "error" })), b = !1;
        continue;
      }
      const y = await R.json(), w = new Map(y.map((D) => [D.ip, D]));
      M.forEach((D) => hs(D, w.get(D))), ts();
    } catch {
      M.forEach((R) => Ce.set(R, { status: "error" })), b = !1;
    }
  }
  return b;
}
const Od = {
  key: 0,
  class: "mt-0.5 text-xs"
}, jd = {
  key: 1,
  class: "mt-0.5 flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500"
}, Pd = {
  key: 2,
  class: "mt-0.5 flex items-center gap-1 text-xs"
}, Ud = ["title"], Nd = ["title"], Hd = {
  key: 3,
  class: "mt-0.5 text-xs"
}, Bd = {
  key: 4,
  class: "mt-0.5 text-xs text-gray-400 dark:text-gray-500"
}, Gd = /* @__PURE__ */ ye({
  __name: "IpGeoCell",
  props: {
    ip: {}
  },
  setup(f) {
    const o = f, { t: s } = be(), b = x(() => ys(o.ip)), r = x(() => {
      const w = b.value.detail;
      return w ? [
        w.organization ? `${s("usage.ipGeo.detailOrg")}: ${w.organization}` : "",
        w.timezone ? `${s("usage.ipGeo.detailTimezone")}: ${w.timezone}` : "",
        w.accuracy != null ? `${s("usage.ipGeo.detailAccuracy")}: ${w.accuracy}km` : "",
        w.latitude && w.longitude ? `${s("usage.ipGeo.detailCoordinates")}: ${w.latitude}, ${w.longitude}` : ""
      ].filter(Boolean).join(`
`) : "";
    }), M = () => {
      is(o.ip);
    }, R = () => {
      is(o.ip, !0);
    }, y = () => {
      window.open(
        `https://www.iplocation.net/ip-lookup?query=${encodeURIComponent(o.ip)}`,
        "_blank",
        "noopener,noreferrer"
      );
    };
    return (w, D) => b.value.status === "idle" ? (n(), i("div", Od, [
      e("button", {
        type: "button",
        class: "text-primary-600 underline decoration-dashed underline-offset-2 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
        onClick: M
      }, t(a(s)("usage.ipGeo.fetch")), 1)
    ])) : b.value.status === "loading" ? (n(), i("div", jd, [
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
      W(" " + t(a(s)("usage.ipGeo.fetching")), 1)
    ])) : b.value.status === "success" ? (n(), i("div", Pd, [
      e("button", {
        type: "button",
        class: "truncate text-gray-500 underline decoration-dotted underline-offset-2 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400",
        title: r.value,
        onClick: y
      }, t(b.value.label), 9, Ud),
      e("button", {
        type: "button",
        class: "text-gray-400 hover:text-primary-600 dark:hover:text-primary-400",
        title: a(s)("usage.ipGeo.refreshTitle"),
        onClick: R
      }, [
        B(Oe, {
          name: "refresh",
          size: "xs"
        })
      ], 8, Nd)
    ])) : b.value.status === "error" ? (n(), i("div", Hd, [
      e("button", {
        type: "button",
        class: "text-red-600 underline decoration-dashed underline-offset-2 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300",
        onClick: M
      }, t(a(s)("usage.ipGeo.failed")), 1)
    ])) : (n(), i("div", Bd, t(a(s)("usage.ipGeo.private")), 1));
  }
}), Qd = {
  key: 0,
  class: "flex flex-shrink-0 items-center justify-end gap-2 border-b border-gray-200 px-4 py-2 dark:border-dark-700"
}, Wd = {
  key: 0,
  class: "text-xs text-gray-500 dark:text-gray-400"
}, Kd = ["disabled"], Jd = /* @__PURE__ */ ye({
  __name: "IpGeoBatchToolbar",
  props: {
    ips: {}
  },
  emits: ["failed"],
  setup(f, { emit: o }) {
    const s = f, b = o, { t: r } = be(), M = x(
      () => Array.from(new Set(s.ips.filter((D) => !!D)))
    ), R = x(
      () => M.value.filter((D) => {
        const c = ys(D).status;
        return c === "idle" || c === "error";
      }).length
    ), y = C(!1), w = async () => {
      y.value = !0;
      try {
        await Fd(M.value) || b("failed");
      } finally {
        y.value = !1;
      }
    };
    return (D, c) => M.value.length > 0 ? (n(), i("div", Qd, [
      R.value > 0 ? (n(), i("span", Wd, t(a(r)("usage.ipGeo.pending", { count: R.value })), 1)) : q("", !0),
      e("button", {
        type: "button",
        class: "inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-50 dark:text-primary-400 dark:hover:bg-primary-900/30",
        disabled: y.value || R.value === 0,
        onClick: w
      }, t(y.value ? a(r)("usage.ipGeo.batchFetching") : a(r)("usage.ipGeo.batchFetch")), 9, Kd)
    ])) : q("", !0);
  }
});
function Zd(f, o) {
  switch ((f || "").toLowerCase()) {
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
function Yd(f) {
  return f >= 500 ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" : f === 429 ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200" : f >= 400 ? "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900 dark:text-zo-alert-200" : "bg-gray-100 text-gray-800 dark:bg-dark-700 dark:text-gray-200";
}
function Xd(f) {
  return f === "status" ? "status_code" : f;
}
const eu = { class: "flex h-full min-h-0 flex-col" }, tu = ["title"], su = { class: "max-w-[320px] space-y-1 text-xs" }, au = { class: "break-all text-gray-700 dark:text-gray-300" }, ru = { class: "font-medium text-gray-500 dark:text-gray-400" }, ou = { class: "ml-1" }, nu = {
  key: 0,
  class: "break-all text-gray-700 dark:text-gray-300"
}, lu = { class: "font-medium text-gray-500 dark:text-gray-400" }, iu = { class: "ml-1" }, du = { class: "text-sm text-gray-900 dark:text-white" }, uu = {
  key: 0,
  class: "space-y-0.5 text-xs"
}, cu = { class: "break-all font-medium text-gray-900 dark:text-white" }, pu = { class: "break-all text-gray-500 dark:text-gray-400" }, mu = {
  key: 1,
  class: "text-sm font-medium text-gray-900 dark:text-white"
}, gu = {
  key: 2,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, xu = ["title"], vu = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, _u = {
  key: 0,
  class: "text-sm"
}, fu = ["title", "onClick"], yu = {
  key: 1,
  class: "font-medium text-gray-900 dark:text-white"
}, hu = { class: "ml-1 text-gray-500 dark:text-gray-400" }, bu = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, ku = {
  key: 0,
  class: "text-sm"
}, $u = { class: "text-gray-900 dark:text-white" }, wu = {
  key: 0,
  class: "ml-1 inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-rose-100 text-rose-600 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/20 dark:text-rose-400 dark:ring-rose-500/30"
}, Cu = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Su = ["title"], Ru = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Tu = { class: "text-sm text-gray-900 dark:text-white" }, Du = { class: "flex items-center gap-1.5" }, Eu = {
  key: 1,
  class: "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-800 dark:bg-dark-700 dark:text-gray-200"
}, qu = ["title"], Lu = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, zu = ["title"], Mu = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Au = { key: 0 }, Iu = { class: "text-sm font-mono text-gray-600 dark:text-gray-400" }, Vu = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Fu = ["title", "onClick"], Ou = { class: "flex-shrink-0" }, ju = /* @__PURE__ */ ye({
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
  setup(f, { emit: o }) {
    const { t: s } = be(), b = x(() => [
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
      const L = String(k.phase || "").toLowerCase(), h = String(k.error_owner || "").toLowerCase();
      return L === "upstream" && h === "provider";
    }
    function R(k) {
      const L = String(k.requested_model || "").trim(), h = String(k.upstream_model || "").trim();
      return !!L && !!h && L !== h;
    }
    function y(k) {
      const L = String(k.upstream_model || "").trim();
      if (L) return L;
      const h = String(k.requested_model || "").trim();
      return h || String(k.model || "").trim();
    }
    function w(k) {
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
      const L = String(k.phase || "").toLowerCase(), h = String(k.error_owner || "").toLowerCase();
      return M(k) ? { label: s("admin.ops.errorLog.typeUpstream"), className: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" } : L === "request" && h === "client" ? { label: s("admin.ops.errorLog.typeRequest"), className: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900 dark:text-zo-alert-200" } : L === "auth" && h === "client" ? { label: s("admin.ops.errorLog.typeAuth"), className: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" } : L === "account_auth" ? { label: s("admin.ops.errorLog.typeAccountAuth"), className: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900 dark:text-zo-alert-200" } : L === "routing" && h === "platform" ? { label: s("admin.ops.errorLog.typeRouting"), className: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200" } : L === "internal" && h === "platform" ? { label: s("admin.ops.errorLog.typeInternal"), className: "bg-gray-100 text-gray-800 dark:bg-dark-700 dark:text-gray-200" } : { label: L || h || s("common.unknown"), className: "bg-gray-100 text-gray-800 dark:bg-dark-700 dark:text-gray-200" };
    }
    const c = f, v = o;
    function U(k, L) {
      v("sort", Xd(k), L);
    }
    const O = Yd;
    function p(k) {
      var L;
      if (!k) return "";
      if (k.startsWith("{") || k.startsWith("["))
        try {
          const h = JSON.parse(k);
          if ((L = h == null ? void 0 : h.error) != null && L.message) return String(h.error.message);
          if (h != null && h.message) return String(h.message);
          if (h != null && h.detail) return String(h.detail);
          if (typeof h == "object") return JSON.stringify(h).substring(0, 150);
        } catch {
        }
      return k.includes("context deadline exceeded") ? s("admin.ops.errorLog.commonErrors.contextDeadlineExceeded") : k.includes("connection refused") ? s("admin.ops.errorLog.commonErrors.connectionRefused") : k.toLowerCase().includes("rate limit") ? s("admin.ops.errorLog.commonErrors.rateLimit") : k.length > 200 ? k.substring(0, 200) + "..." : k;
    }
    return (k, L) => (n(), i("div", eu, [
      e("div", {
        class: J(["flex min-h-0 flex-1 flex-col overflow-hidden", f.flat ? "" : "card"])
      }, [
        B(Jd, {
          ips: f.rows.map((h) => h.client_ip),
          onFailed: L[0] || (L[0] = (h) => v("ipGeoBatchFailed"))
        }, null, 8, ["ips"]),
        B(Ns, {
          columns: r.value,
          data: f.rows,
          loading: f.loading,
          "clickable-rows": "",
          "server-side-sort": "",
          "default-sort-key": "created_at",
          "default-sort-order": "desc",
          onSort: U,
          onRowClick: L[2] || (L[2] = (h) => v("openErrorDetail", h.id))
        }, {
          "cell-created_at": ve(({ row: h }) => [
            e("span", {
              class: "text-sm text-gray-600 dark:text-gray-400",
              title: h.request_id || h.client_request_id
            }, t(a(Ke)(h.created_at)), 9, tu)
          ]),
          "cell-type": ve(({ row: h }) => [
            e("span", {
              class: J(["inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", D(h).className])
            }, t(D(h).label), 3)
          ]),
          "cell-endpoint": ve(({ row: h }) => {
            var ee, ce;
            return [
              e("div", su, [
                e("div", au, [
                  e("span", ru, t(a(s)("usage.inbound")) + ":", 1),
                  e("span", ou, t(((ee = h.inbound_endpoint) == null ? void 0 : ee.trim()) || "-"), 1)
                ]),
                h.upstream_endpoint ? (n(), i("div", nu, [
                  e("span", lu, t(a(s)("usage.upstream")) + ":", 1),
                  e("span", iu, t(((ce = h.upstream_endpoint) == null ? void 0 : ce.trim()) || "-"), 1)
                ])) : q("", !0)
              ])
            ];
          }),
          "cell-platform": ve(({ row: h }) => [
            e("span", du, t(h.platform || "-"), 1)
          ]),
          "cell-model": ve(({ row: h }) => [
            R(h) ? (n(), i("div", uu, [
              e("div", cu, t(h.requested_model), 1),
              e("div", pu, [
                L[5] || (L[5] = e("span", { class: "mr-0.5" }, "↳", -1)),
                W(t(h.upstream_model), 1)
              ])
            ])) : y(h) ? (n(), i("span", mu, t(y(h)), 1)) : (n(), i("span", gu, "-"))
          ]),
          "cell-group": ve(({ row: h }) => [
            h.group_id ? (n(), i("span", {
              key: 0,
              class: "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
              title: a(s)("admin.ops.errorLog.id") + " " + h.group_id
            }, t(h.group_name || "#" + h.group_id), 9, xu)) : (n(), i("span", vu, "-"))
          ]),
          "cell-user": ve(({ row: h }) => [
            h.user_id ? (n(), i("div", _u, [
              f.userClickable && h.user_email ? (n(), i("button", {
                key: 0,
                class: "font-medium text-primary-600 underline decoration-dashed underline-offset-2 transition-colors hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
                title: a(s)("admin.usage.clickToViewBalance"),
                onClick: $t((ee) => v("userClick", h.user_id, h.user_email), ["stop"])
              }, t(h.user_email), 9, fu)) : (n(), i("span", yu, t(h.user_email || "-"), 1)),
              e("span", hu, "#" + t(h.user_id), 1)
            ])) : (n(), i("span", bu, "-"))
          ]),
          "cell-api_key": ve(({ row: h }) => [
            h.api_key_id || h.api_key_name ? (n(), i("div", ku, [
              e("span", $u, t(h.api_key_name || "#" + h.api_key_id), 1),
              h.api_key_deleted ? (n(), i("span", wu, t(a(s)("admin.ops.errorLog.keyDeletedBadge")), 1)) : q("", !0)
            ])) : (n(), i("span", Cu, "-"))
          ]),
          "cell-account": ve(({ row: h }) => [
            h.account_id ? (n(), i("span", {
              key: 0,
              class: "text-sm text-gray-900 dark:text-white",
              title: a(s)("admin.ops.errorLog.accountId") + " " + h.account_id
            }, t(h.account_name || "#" + h.account_id), 9, Su)) : (n(), i("span", Ru, "-"))
          ]),
          "cell-category": ve(({ row: h }) => [
            e("span", Tu, t(a(s)("usage.errors.categories." + a(Zd)(h.phase, h.type))), 1)
          ]),
          "cell-status": ve(({ row: h }) => [
            e("div", Du, [
              e("span", {
                class: J(["inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", a(O)(h.status_code)])
              }, t(h.status_code), 3),
              h.severity ? (n(), i("span", {
                key: 0,
                class: J(["rounded px-1.5 py-0.5 text-[10px] font-medium", a(Bs)(h.severity)])
              }, t(h.severity), 3)) : q("", !0),
              h.request_type != null && h.request_type > 0 ? (n(), i("span", Eu, t(w(h.request_type)), 1)) : q("", !0)
            ])
          ]),
          "cell-message": ve(({ row: h }) => [
            h.message ? (n(), i("span", {
              key: 0,
              class: "block max-w-[280px] truncate text-sm text-gray-600 dark:text-gray-400",
              title: h.message
            }, t(p(h.message) || "-"), 9, qu)) : (n(), i("span", Lu, "-"))
          ]),
          "cell-user_agent": ve(({ row: h }) => [
            h.user_agent ? (n(), i("span", {
              key: 0,
              class: "block max-w-[320px] truncate text-sm text-gray-600 dark:text-gray-400",
              title: h.user_agent
            }, t(h.user_agent), 9, zu)) : (n(), i("span", Mu, "-"))
          ]),
          "cell-client_ip": ve(({ row: h }) => [
            e("div", {
              onClick: L[1] || (L[1] = $t(() => {
              }, ["stop"]))
            }, [
              h.client_ip ? (n(), i("div", Au, [
                e("span", Iu, t(h.client_ip), 1),
                B(Gd, {
                  ip: h.client_ip
                }, null, 8, ["ip"])
              ])) : (n(), i("span", Vu, "-"))
            ])
          ]),
          "cell-actions": ve(({ row: h }) => [
            e("button", {
              type: "button",
              class: "rounded p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-primary-600 dark:hover:bg-dark-600 dark:hover:text-primary-400",
              title: a(s)("admin.ops.errorLog.details"),
              onClick: $t((ee) => v("openErrorDetail", h.id), ["stop"])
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
            ])], 8, Fu)
          ]),
          empty: ve(() => [
            B(it, {
              message: a(s)("admin.ops.errorLog.noErrors")
            }, null, 8, ["message"])
          ]),
          _: 1
        }, 8, ["columns", "data", "loading"])
      ], 2),
      e("div", Ou, [
        f.total > 0 ? (n(), le(Yt, {
          key: 0,
          total: f.total,
          page: f.page,
          "page-size": f.pageSize,
          "onUpdate:page": L[3] || (L[3] = (h) => v("update:page", h)),
          "onUpdate:pageSize": L[4] || (L[4] = (h) => v("update:pageSize", h))
        }, null, 8, ["total", "page", "page-size"])) : q("", !0)
      ])
    ]));
  }
});
function Pu(f, o, s) {
  return f === "custom" && o && s ? { start_time: o, end_time: s } : { time_range: f === "custom" ? "1h" : f };
}
const Uu = { class: "flex h-full min-h-0 flex-col" }, Nu = { class: "mb-4 flex-shrink-0 border-b border-gray-200 pb-4 dark:border-dark-700" }, Hu = { class: "grid grid-cols-2 gap-2 md:grid-cols-8" }, Bu = { class: "col-span-2 compact-select" }, Gu = { class: "relative group" }, Qu = ["placeholder"], Wu = { class: "compact-select" }, Ku = { class: "compact-select" }, Ju = { class: "compact-select" }, Zu = { class: "compact-select" }, Yu = { class: "flex items-center justify-end" }, Xu = { class: "flex min-h-0 flex-1 flex-col" }, ec = { class: "mb-2 flex-shrink-0 text-xs text-gray-500 dark:text-gray-400" }, tc = /* @__PURE__ */ ye({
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
  setup(f, { emit: o }) {
    const s = f, b = o, { t: r } = be(), M = C(!1), R = C([]), y = C(0), w = C(1), D = C(10), c = C(""), v = C(null), U = C(""), O = C(""), p = C("errors"), k = x(() => s.errorType === "upstream" ? r("admin.ops.errorDetails.upstreamErrors") : r("admin.ops.errorDetails.requestErrors")), L = x(() => {
      const V = [400, 401, 403, 404, 409, 422, 429, 500, 502, 503, 504, 529];
      return [
        { value: null, label: r("common.all") },
        ...V.map((E) => ({ value: E, label: String(E) })),
        { value: "other", label: r("admin.ops.errorDetails.statusCodeOther") || "Other" }
      ];
    }), h = x(() => [
      { value: "", label: r("common.all") },
      { value: "provider", label: r("admin.ops.errorDetails.owner.provider") || "provider" },
      { value: "client", label: r("admin.ops.errorDetails.owner.client") || "client" },
      { value: "platform", label: r("admin.ops.errorDetails.owner.platform") || "platform" }
    ]), ee = x(() => [
      { value: "errors", label: r("admin.ops.errorDetails.viewErrors") || "errors" },
      { value: "excluded", label: r("admin.ops.errorDetails.viewExcluded") || "excluded" },
      { value: "all", label: r("common.all") }
    ]), ce = x(() => [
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
    function Q(V, E) {
      Z.value = V, me.value = E, w.value = 1, T();
    }
    async function T() {
      if (s.show) {
        M.value = !0;
        try {
          const V = {
            page: w.value,
            page_size: D.value,
            view: p.value,
            sort_by: Z.value,
            sort_order: me.value
          };
          Object.assign(V, Pu(s.timeRange, s.customStartTime, s.customEndTime)), s.timeRange === "custom" && (s.customStartTime && s.customEndTime ? (V.start_time = s.customStartTime, V.end_time = s.customEndTime, delete V.time_range) : V.time_range = "1h");
          const E = String(s.platform || "").trim();
          E && (V.platform = E), typeof s.groupId == "number" && s.groupId > 0 && (V.group_id = s.groupId), c.value.trim() && (V.q = c.value.trim()), v.value === "other" ? V.status_codes_other = "1" : typeof v.value == "number" && (V.status_codes = String(v.value));
          const S = String(U.value || "").trim();
          S && (V.phase = S);
          const j = String(O.value || "").trim();
          j && (V.error_owner = j);
          const F = s.errorType === "upstream" ? await re.listUpstreamErrors(V) : await re.listRequestErrors(V);
          R.value = F.items || [], y.value = F.total || 0;
        } catch (V) {
          console.error("[OpsErrorDetailsModal] Failed to fetch error logs", V), R.value = [], y.value = 0;
        } finally {
          M.value = !1;
        }
      }
    }
    function u() {
      c.value = "", v.value = null, U.value = s.errorType === "upstream" ? "upstream" : "", O.value = "", p.value = "errors", w.value = 1, T();
    }
    _e(
      () => s.show,
      (V) => {
        V && (w.value = 1, D.value = 10, u());
      }
    ), _e(
      () => [s.timeRange, s.customStartTime, s.customEndTime, s.platform, s.groupId],
      () => {
        s.show && (w.value = 1, T());
      }
    ), _e(
      () => [w.value, D.value],
      () => {
        s.show && T();
      }
    );
    let _ = null;
    return _e(
      () => c.value,
      () => {
        s.show && (_ && window.clearTimeout(_), _ = window.setTimeout(() => {
          w.value = 1, T();
        }, 350));
      }
    ), _e(
      () => [v.value, U.value, O.value, p.value],
      () => {
        s.show && (w.value = 1, T());
      }
    ), (V, E) => (n(), le(st, {
      show: f.show,
      title: k.value,
      width: "full",
      onClose: te
    }, {
      default: ve(() => [
        e("div", Uu, [
          e("div", Nu, [
            e("div", Hu, [
              e("div", Bu, [
                e("div", Gu, [
                  E[8] || (E[8] = e("div", { class: "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3" }, [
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
                    "onUpdate:modelValue": E[0] || (E[0] = (S) => c.value = S),
                    type: "text",
                    class: "w-full rounded-lg border-gray-200 bg-gray-50/50 py-1.5 pl-9 pr-3 text-xs font-medium text-gray-700 transition-all focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-300 dark:focus:bg-dark-800",
                    placeholder: a(r)("admin.ops.errorDetails.searchPlaceholder")
                  }, null, 8, Qu), [
                    [ue, c.value]
                  ])
                ])
              ]),
              e("div", Wu, [
                B(xe, {
                  "model-value": v.value,
                  options: L.value,
                  "onUpdate:modelValue": E[1] || (E[1] = (S) => v.value = S)
                }, null, 8, ["model-value", "options"])
              ]),
              e("div", Ku, [
                B(xe, {
                  "model-value": U.value,
                  options: ce.value,
                  "onUpdate:modelValue": E[2] || (E[2] = (S) => U.value = String(S ?? ""))
                }, null, 8, ["model-value", "options"])
              ]),
              e("div", Ju, [
                B(xe, {
                  "model-value": O.value,
                  options: h.value,
                  "onUpdate:modelValue": E[3] || (E[3] = (S) => O.value = String(S ?? ""))
                }, null, 8, ["model-value", "options"])
              ]),
              e("div", Zu, [
                B(xe, {
                  "model-value": p.value,
                  options: ee.value,
                  "onUpdate:modelValue": E[4] || (E[4] = (S) => p.value = S)
                }, null, 8, ["model-value", "options"])
              ]),
              e("div", Yu, [
                e("button", {
                  type: "button",
                  class: "rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-200 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
                  onClick: u
                }, t(a(r)("common.reset")), 1)
              ])
            ])
          ]),
          e("div", Xu, [
            e("div", ec, t(a(r)("admin.ops.errorDetails.total")) + " " + t(y.value), 1),
            B(ju, {
              class: "min-h-0 flex-1",
              "summary-first": "",
              rows: R.value,
              total: y.value,
              loading: M.value,
              page: w.value,
              "page-size": D.value,
              onOpenErrorDetail: E[5] || (E[5] = (S) => b("openErrorDetail", S)),
              onSort: Q,
              "onUpdate:page": E[6] || (E[6] = (S) => w.value = S),
              "onUpdate:pageSize": E[7] || (E[7] = (S) => D.value = S)
            }, null, 8, ["rows", "total", "loading", "page", "page-size"])
          ])
        ])
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), sc = { class: "flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, ac = { class: "mb-4 flex shrink-0 items-center justify-between" }, rc = { class: "flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white" }, oc = { class: "flex items-center gap-2" }, nc = ["disabled"], lc = ["disabled"], ic = { class: "min-h-0 flex-1" }, dc = {
  key: 1,
  class: "flex h-full items-center justify-center"
}, uc = {
  key: 0,
  class: "animate-pulse text-sm text-gray-400"
}, cc = /* @__PURE__ */ ye({
  __name: "OpsErrorTrendChart",
  props: {
    points: {},
    loading: { type: Boolean },
    timeRange: {}
  },
  emits: ["openRequestErrors", "openUpstreamErrors"],
  setup(f, { emit: o }) {
    Rt.register(Qt, Tt, Dt, Wt, At, Kt, It, Jt);
    const s = f, b = o, { t: r } = be(), M = x(() => document.documentElement.classList.contains("dark")), R = x(() => ({
      red: "#ef4444",
      redAlpha: "#ef444420",
      purple: "#8b5cf6",
      purpleAlpha: "#8b5cf620",
      gray: "#9ca3af",
      grid: M.value ? "#374151" : "#f3f4f6",
      text: M.value ? "#9ca3af" : "#6b7280"
    })), y = x(() => Ct(s.points.map((k) => k.error_count_sla ?? 0))), w = x(
      () => Ct(
        s.points.map((k) => (k.upstream_error_count_excl_429_529 ?? 0) + (k.upstream_429_count ?? 0) + (k.upstream_529_count ?? 0))
      )
    ), D = x(
      () => Ct(s.points.map((k) => (k.error_count_sla ?? 0) + (k.upstream_error_count_excl_429_529 ?? 0) + (k.business_limited_count ?? 0)))
    ), c = x(() => y.value > 0), v = x(() => w.value > 0), U = x(() => !s.points.length || D.value <= 0 ? null : {
      labels: s.points.map((k) => Xt(k.bucket_start, s.timeRange)),
      datasets: [
        {
          label: r("admin.ops.errorsSla"),
          data: s.points.map((k) => k.error_count_sla ?? 0),
          borderColor: R.value.red,
          backgroundColor: R.value.redAlpha,
          fill: !0,
          tension: 0.35,
          pointRadius: 0,
          pointHitRadius: 10
        },
        {
          label: r("admin.ops.upstreamExcl429529"),
          data: s.points.map((k) => k.upstream_error_count_excl_429_529 ?? 0),
          borderColor: R.value.purple,
          backgroundColor: R.value.purpleAlpha,
          fill: !0,
          tension: 0.35,
          pointRadius: 0,
          pointHitRadius: 10
        },
        {
          label: r("admin.ops.businessLimited"),
          data: s.points.map((k) => k.business_limited_count ?? 0),
          borderColor: R.value.gray,
          backgroundColor: "transparent",
          borderDash: [6, 6],
          fill: !1,
          tension: 0.35,
          pointRadius: 0,
          pointHitRadius: 10
        }
      ]
    }), O = x(() => U.value ? "ready" : s.loading ? "loading" : "empty"), p = x(() => {
      const k = R.value;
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
    return (k, L) => (n(), i("div", sc, [
      e("div", ac, [
        e("h3", rc, [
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
          W(" " + t(a(r)("admin.ops.errorTrend")) + " ", 1),
          B(fe, {
            content: a(r)("admin.ops.tooltips.errorTrend")
          }, null, 8, ["content"])
        ]),
        e("div", oc, [
          e("button", {
            type: "button",
            class: "inline-flex items-center rounded-lg border border-gray-200 bg-white px-2 py-1 text-[11px] font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-300 dark:hover:bg-dark-800",
            disabled: !c.value,
            onClick: L[0] || (L[0] = (h) => b("openRequestErrors"))
          }, t(a(r)("admin.ops.errorDetails.requestErrors")), 9, nc),
          e("button", {
            type: "button",
            class: "inline-flex items-center rounded-lg border border-gray-200 bg-white px-2 py-1 text-[11px] font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-300 dark:hover:bg-dark-800",
            disabled: !v.value,
            onClick: L[1] || (L[1] = (h) => b("openUpstreamErrors"))
          }, t(a(r)("admin.ops.errorDetails.upstreamErrors")), 9, lc)
        ])
      ]),
      e("div", ic, [
        O.value === "ready" && U.value ? (n(), le(a(Zt), {
          key: 0,
          data: U.value,
          options: p.value
        }, null, 8, ["data", "options"])) : (n(), i("div", dc, [
          O.value === "loading" ? (n(), i("div", uc, t(a(r)("common.loading")), 1)) : (n(), le(it, {
            key: 1,
            title: a(r)("common.noData"),
            description: a(r)("admin.ops.charts.emptyError")
          }, null, 8, ["title", "description"]))
        ]))
      ])
    ]));
  }
}), pc = { class: "flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, mc = { class: "mb-4 flex items-center justify-between" }, gc = { class: "flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white" }, xc = { class: "min-h-0 flex-1" }, vc = {
  key: 1,
  class: "flex h-full items-center justify-center"
}, _c = {
  key: 0,
  class: "animate-pulse text-sm text-gray-400"
}, fc = /* @__PURE__ */ ye({
  __name: "OpsLatencyChart",
  props: {
    latencyData: {},
    loading: { type: Boolean }
  },
  setup(f) {
    Rt.register(Os, It, At, Tt, Dt);
    const o = f, { t: s } = be(), b = x(() => document.documentElement.classList.contains("dark")), r = x(() => ({
      blue: "#3b82f6",
      grid: b.value ? "#374151" : "#f3f4f6",
      text: b.value ? "#9ca3af" : "#6b7280"
    })), M = x(() => {
      var D;
      return (((D = o.latencyData) == null ? void 0 : D.total_requests) ?? 0) > 0;
    }), R = x(() => M.value ? "ready" : o.loading ? "loading" : "empty"), y = x(() => {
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
    }), w = x(() => {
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
    return (D, c) => (n(), i("div", pc, [
      e("div", mc, [
        e("h3", gc, [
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
          W(" " + t(a(s)("admin.ops.latencyHistogram")) + " ", 1),
          B(fe, {
            content: a(s)("admin.ops.tooltips.latencyHistogram")
          }, null, 8, ["content"])
        ])
      ]),
      e("div", xc, [
        R.value === "ready" && y.value ? (n(), le(a(js), {
          key: 0,
          data: y.value,
          options: w.value
        }, null, 8, ["data", "options"])) : (n(), i("div", vc, [
          R.value === "loading" ? (n(), i("div", _c, t(a(s)("common.loading")), 1)) : (n(), le(it, {
            key: 1,
            title: a(s)("common.noData"),
            description: a(s)("admin.ops.charts.emptyRequest")
          }, null, 8, ["title", "description"]))
        ]))
      ])
    ]));
  }
}), yc = { class: "flex h-full min-w-0 flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, hc = {
  "data-testid": "throughput-chart-header",
  class: "mb-4 flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
}, bc = { class: "flex min-w-0 items-center gap-2 text-sm font-bold text-gray-900 dark:text-white" }, kc = {
  "data-testid": "throughput-chart-toolbar",
  class: "flex w-full min-w-0 flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-gray-400 sm:w-auto sm:justify-end"
}, $c = { class: "flex shrink-0 items-center gap-1" }, wc = ["disabled", "title"], Cc = ["disabled", "title"], Sc = ["disabled", "title"], Rc = {
  key: 0,
  class: "mb-3 flex flex-wrap gap-2"
}, Tc = ["onClick"], Dc = { class: "max-w-[180px] truncate" }, Ec = { class: "text-gray-400 dark:text-gray-500" }, qc = {
  key: 1,
  class: "mb-3 flex flex-wrap gap-2"
}, Lc = ["onClick"], zc = { class: "uppercase" }, Mc = { class: "text-gray-400 dark:text-gray-500" }, Ac = { class: "min-h-0 min-w-0 flex-1" }, Ic = {
  key: 1,
  class: "flex h-full items-center justify-center"
}, Vc = {
  key: 0,
  class: "animate-pulse text-sm text-gray-400"
}, Fc = /* @__PURE__ */ ye({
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
  setup(f, { emit: o }) {
    Rt.register(Qt, Tt, Dt, Wt, At, Kt, It, Jt);
    const s = f, { t: b } = be(), r = o, M = C(null);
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
    const R = x(() => document.documentElement.classList.contains("dark")), y = x(() => ({
      blue: "#3b82f6",
      blueAlpha: "#3b82f620",
      violet: "#7c5cfc",
      violetAlpha: "#7c5cfc20",
      grid: R.value ? "#374151" : "#f3f4f6",
      text: R.value ? "#9ca3af" : "#6b7280"
    })), w = x(() => Ct(s.points.map((p) => p.request_count))), D = x(() => !s.points.length || w.value <= 0 ? null : {
      labels: s.points.map((p) => Xt(p.bucket_start, s.timeRange)),
      datasets: [
        {
          label: "QPS",
          data: s.points.map((p) => p.qps ?? 0),
          borderColor: y.value.blue,
          backgroundColor: y.value.blueAlpha,
          fill: !0,
          tension: 0.4,
          pointRadius: 0,
          pointHitRadius: 10
        },
        {
          label: b("admin.ops.tpsK"),
          data: s.points.map((p) => (p.tps ?? 0) / 1e3),
          borderColor: y.value.violet,
          backgroundColor: y.value.violetAlpha,
          fill: !0,
          tension: 0.4,
          pointRadius: 0,
          pointHitRadius: 10,
          yAxisID: "y1"
        }
      ]
    }), c = x(() => D.value ? "ready" : s.loading ? "loading" : "empty"), v = x(() => {
      const p = y.value;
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
            backgroundColor: R.value ? "#1f2937" : "#ffffff",
            titleColor: R.value ? "#f3f4f6" : "#111827",
            bodyColor: R.value ? "#d1d5db" : "#4b5563",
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
    function U() {
      var k;
      const p = (k = M.value) == null ? void 0 : k.chart;
      p && typeof p.resetZoom == "function" && p.resetZoom();
    }
    function O() {
      var h;
      const p = (h = M.value) == null ? void 0 : h.chart;
      if (!p || typeof p.toBase64Image != "function") return;
      const k = p.toBase64Image("image/png", 1), L = document.createElement("a");
      L.href = k, L.download = `ops-throughput-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace(/[:T]/g, "-")}.png`, L.click();
    }
    return (p, k) => {
      var L, h;
      return n(), i("div", yc, [
        e("div", hc, [
          e("h3", bc, [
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
            W(" " + t(a(b)("admin.ops.throughputTrend")) + " ", 1),
            s.fullscreen ? q("", !0) : (n(), le(fe, {
              key: 0,
              content: a(b)("admin.ops.tooltips.throughputTrend")
            }, null, 8, ["content"]))
          ]),
          e("div", kc, [
            k[3] || (k[3] = e("span", { class: "flex shrink-0 items-center gap-1" }, [
              e("span", { class: "h-2 w-2 rounded-full bg-blue-500" }),
              W("QPS")
            ], -1)),
            e("span", $c, [
              k[2] || (k[2] = e("span", { class: "h-2 w-2 rounded-full bg-zo-signal-500" }, null, -1)),
              W(t(a(b)("admin.ops.tpsK")), 1)
            ]),
            s.fullscreen ? q("", !0) : (n(), i(ie, { key: 0 }, [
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
                onClick: U
              }, t(a(b)("admin.ops.charts.resetZoom")), 9, Cc),
              e("button", {
                type: "button",
                class: "inline-flex shrink-0 items-center rounded-lg border border-gray-200 bg-white px-2 py-1 text-[11px] font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-300 dark:hover:bg-dark-800",
                disabled: c.value !== "ready",
                title: a(b)("admin.ops.charts.downloadChartHint"),
                onClick: O
              }, t(a(b)("admin.ops.charts.downloadChart")), 9, Sc)
            ], 64))
          ])
        ]),
        (((L = s.topGroups) == null ? void 0 : L.length) ?? 0) > 0 ? (n(), i("div", Rc, [
          (n(!0), i(ie, null, ge(s.topGroups, (ee) => (n(), i("button", {
            key: ee.group_id,
            type: "button",
            class: "inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-[11px] font-semibold text-gray-700 hover:bg-gray-50 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-200 dark:hover:bg-dark-800",
            onClick: (ce) => r("selectGroup", ee.group_id)
          }, [
            e("span", Dc, t(ee.group_name || `#${ee.group_id}`), 1),
            e("span", Ec, t(a(Ue)(ee.request_count)), 1)
          ], 8, Tc))), 128))
        ])) : (((h = s.byPlatform) == null ? void 0 : h.length) ?? 0) > 0 ? (n(), i("div", qc, [
          (n(!0), i(ie, null, ge(s.byPlatform, (ee) => (n(), i("button", {
            key: ee.platform,
            type: "button",
            class: "inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-[11px] font-semibold text-gray-700 hover:bg-gray-50 dark:border-dark-700 dark:bg-dark-900 dark:text-gray-200 dark:hover:bg-dark-800",
            onClick: (ce) => r("selectPlatform", ee.platform)
          }, [
            e("span", zc, t(ee.platform), 1),
            e("span", Mc, t(a(Ue)(ee.request_count)), 1)
          ], 8, Lc))), 128))
        ])) : q("", !0),
        e("div", Ac, [
          c.value === "ready" && D.value ? (n(), le(a(Zt), {
            key: 0,
            ref_key: "throughputChartRef",
            ref: M,
            data: D.value,
            options: v.value
          }, null, 8, ["data", "options"])) : (n(), i("div", Ic, [
            c.value === "loading" ? (n(), i("div", Vc, t(a(b)("common.loading")), 1)) : (n(), le(it, {
              key: 1,
              title: a(b)("common.noData"),
              description: a(b)("admin.ops.charts.emptyRequest")
            }, null, 8, ["title", "description"]))
          ]))
        ])
      ]);
    };
  }
}), Oc = { class: "flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, jc = { class: "mb-4 flex shrink-0 items-center justify-between" }, Pc = { class: "flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white" }, Uc = { class: "min-h-0 flex-1" }, Nc = {
  key: 1,
  class: "flex h-full items-center justify-center"
}, Hc = {
  key: 0,
  class: "animate-pulse text-sm text-gray-400"
}, Bc = /* @__PURE__ */ ye({
  __name: "OpsSwitchRateTrendChart",
  props: {
    points: {},
    loading: { type: Boolean },
    timeRange: {},
    fullscreen: { type: Boolean }
  },
  setup(f) {
    Rt.register(Qt, Tt, Dt, Wt, At, Kt, It, Jt);
    const o = f, { t: s } = be(), b = x(() => document.documentElement.classList.contains("dark")), r = x(() => ({
      violet: "#7c5cfc",
      violetAlpha: "#7c5cfc20",
      grid: b.value ? "#374151" : "#f3f4f6",
      text: b.value ? "#9ca3af" : "#6b7280"
    })), M = x(() => Ct(o.points.map((D) => D.request_count))), R = x(() => !o.points.length || M.value <= 0 ? null : {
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
    }), y = x(() => R.value ? "ready" : o.loading ? "loading" : "empty"), w = x(() => {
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
                var U;
                const v = typeof ((U = c == null ? void 0 : c.parsed) == null ? void 0 : U.y) == "number" ? c.parsed.y : 0;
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
    return (D, c) => (n(), i("div", Oc, [
      e("div", jc, [
        e("h3", Pc, [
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
          W(" " + t(a(s)("admin.ops.switchRateTrend")) + " ", 1),
          o.fullscreen ? q("", !0) : (n(), le(fe, {
            key: 0,
            content: a(s)("admin.ops.tooltips.switchRateTrend")
          }, null, 8, ["content"]))
        ])
      ]),
      e("div", Uc, [
        y.value === "ready" && R.value ? (n(), le(a(Zt), {
          key: 0,
          data: R.value,
          options: w.value
        }, null, 8, ["data", "options"])) : (n(), i("div", Nc, [
          y.value === "loading" ? (n(), i("div", Hc, t(a(s)("common.loading")), 1)) : (n(), le(it, {
            key: 1,
            title: a(s)("common.noData"),
            description: a(s)("admin.ops.charts.emptyRequest")
          }, null, 8, ["title", "description"]))
        ]))
      ])
    ]));
  }
});
function bs(f) {
  return [
    { value: "", label: f("admin.ops.email.minSeverityAll") },
    { value: "critical", label: `${f("common.critical")} (P0)` },
    { value: "warning", label: `${f("common.warning")} (P1)` },
    { value: "info", label: `${f("common.info")} (P2/P3)` }
  ];
}
const Gc = { class: "rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, Qc = { class: "mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4" }, Wc = { class: "text-sm font-bold text-gray-900 dark:text-white" }, Kc = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, Jc = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, Zc = { class: "flex flex-wrap items-center gap-2" }, Yc = ["disabled"], Xc = {
  key: 0,
  class: "flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400"
}, e0 = {
  key: 1,
  class: "rounded-xl border border-dashed border-gray-200 p-8 text-center text-sm text-gray-500 dark:border-dark-700 dark:text-gray-400"
}, t0 = {
  key: 2,
  class: "overflow-hidden rounded-xl border border-gray-200 dark:border-dark-700"
}, s0 = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-dark-800"
}, a0 = ["onClick"], r0 = { class: "flex flex-wrap items-center gap-2" }, o0 = { class: "ml-auto text-[11px] text-gray-500 dark:text-gray-400" }, n0 = { class: "text-xs font-semibold text-gray-900 dark:text-white" }, l0 = {
  key: 0,
  class: "line-clamp-2 text-[11px] text-gray-500 dark:text-gray-400"
}, i0 = { class: "flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500 dark:text-gray-400" }, d0 = { class: "font-mono" }, u0 = { class: "inline-flex items-center gap-1" }, c0 = { class: "text-[11px] text-gray-400 dark:text-gray-500" }, p0 = {
  key: 1,
  class: "min-w-full divide-y divide-gray-200 dark:divide-dark-700"
}, m0 = { class: "sticky top-0 z-10 bg-gray-50 dark:bg-dark-900" }, g0 = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, x0 = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, v0 = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, _0 = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, f0 = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, y0 = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, h0 = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, b0 = { class: "px-4 py-3 text-right text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, k0 = { class: "divide-y divide-gray-200 bg-white dark:divide-dark-700 dark:bg-dark-800" }, $0 = ["onClick", "title"], w0 = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-600 dark:text-gray-300" }, C0 = { class: "whitespace-nowrap px-4 py-3" }, S0 = { class: "flex items-center gap-2" }, R0 = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-600 dark:text-gray-300" }, T0 = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-600 dark:text-gray-300" }, D0 = { class: "font-mono" }, E0 = { class: "min-w-[260px] px-4 py-3 text-xs text-gray-700 dark:text-gray-200" }, q0 = { class: "font-semibold truncate max-w-[360px]" }, L0 = {
  key: 0,
  class: "mt-0.5 line-clamp-2 text-[11px] text-gray-500 dark:text-gray-400"
}, z0 = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-600 dark:text-gray-300" }, M0 = { class: "whitespace-nowrap px-4 py-3 text-[11px] text-gray-500 dark:text-gray-400" }, A0 = { class: "whitespace-nowrap px-4 py-3 text-right text-xs" }, I0 = ["title"], V0 = { class: "text-[11px] font-bold text-gray-600 dark:text-gray-300" }, F0 = {
  key: 2,
  class: "flex items-center justify-center gap-2 py-3 text-xs text-gray-500 dark:text-gray-400"
}, O0 = {
  key: 3,
  class: "py-3 text-center text-xs text-gray-400"
}, j0 = {
  key: 0,
  class: "flex items-center justify-center py-10 text-sm text-gray-500 dark:text-gray-400"
}, P0 = {
  key: 1,
  class: "py-10 text-center text-sm text-gray-500 dark:text-gray-400"
}, U0 = {
  key: 2,
  class: "space-y-5"
}, N0 = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, H0 = { class: "flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between" }, B0 = { class: "flex flex-wrap items-center gap-2" }, G0 = { class: "mt-2 text-sm font-semibold text-gray-900 dark:text-white" }, Q0 = {
  key: 0,
  class: "mt-1 whitespace-pre-wrap text-xs text-gray-600 dark:text-gray-300"
}, W0 = { class: "flex flex-wrap gap-2" }, K0 = { class: "flex items-center gap-2 rounded-lg bg-white px-2 py-1 ring-1 ring-gray-200 dark:bg-dark-800 dark:ring-dark-700" }, J0 = { class: "text-[11px] font-bold text-gray-600 dark:text-gray-300" }, Z0 = ["disabled"], Y0 = ["disabled"], X0 = { class: "grid grid-cols-1 gap-4 sm:grid-cols-2" }, ep = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, tp = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, sp = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, ap = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, rp = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, op = { class: "mt-1 text-sm font-medium text-gray-900 dark:text-white" }, np = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, lp = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, ip = { class: "mt-1 flex flex-wrap items-center gap-2" }, dp = { class: "font-mono text-sm font-bold text-gray-900 dark:text-white" }, up = ["href"], cp = ["href"], pp = { class: "rounded-xl bg-gray-50 p-4 dark:bg-dark-900" }, mp = { class: "text-xs font-bold uppercase tracking-wider text-gray-400" }, gp = { class: "mt-1 text-sm text-gray-900 dark:text-white" }, xp = { key: 0 }, vp = { key: 1 }, _p = { key: 2 }, fp = { class: "rounded-xl border border-gray-200 bg-white p-4 dark:border-dark-700 dark:bg-dark-800" }, yp = { class: "mb-3 flex flex-wrap items-center justify-between gap-3" }, hp = { class: "text-sm font-bold text-gray-900 dark:text-white" }, bp = { class: "mt-0.5 text-xs text-gray-500 dark:text-gray-400" }, kp = {
  key: 0,
  class: "py-6 text-center text-xs text-gray-500 dark:text-gray-400"
}, $p = {
  key: 1,
  class: "py-6 text-center text-xs text-gray-500 dark:text-gray-400"
}, wp = {
  key: 2,
  class: "overflow-hidden rounded-lg border border-gray-100 dark:border-dark-700"
}, Cp = { class: "min-w-full divide-y divide-gray-100 dark:divide-dark-700" }, Sp = { class: "bg-gray-50 dark:bg-dark-900" }, Rp = { class: "px-3 py-2 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Tp = { class: "px-3 py-2 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Dp = { class: "px-3 py-2 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Ep = { class: "divide-y divide-gray-100 dark:divide-dark-700" }, qp = { class: "px-3 py-2 text-xs text-gray-600 dark:text-gray-300" }, Lp = { class: "px-3 py-2 text-xs" }, zp = { class: "px-3 py-2 text-xs text-gray-600 dark:text-gray-300" }, Mp = { key: 0 }, Ap = { key: 1 }, Nt = 10, Ip = /* @__PURE__ */ ye({
  __name: "OpsAlertEventsCard",
  setup(f) {
    const { t: o } = be(), s = lt(), b = Et("(min-width: 768px)"), r = C(!1), M = C(!1), R = C([]), y = C(!0);
    let w = 0;
    Ts(() => {
      w++;
    });
    const D = C(!1), c = C(null), v = C(!1), U = C(!1), O = C(!1), p = C([]), k = C("7d"), L = x(() => [
      { value: "7d", label: o("admin.ops.timeRange.7d") },
      { value: "30d", label: o("admin.ops.timeRange.30d") }
    ]), h = C("1h"), ee = x(() => [
      { value: "1h", label: o("admin.ops.timeRange.1h") },
      { value: "24h", label: o("admin.ops.timeRange.24h") },
      { value: "7d", label: o("admin.ops.timeRange.7d") }
    ]), ce = x(
      () => bs(o).filter((P) => P.value).map((P) => P.label).join(" · ")
    ), te = C("24h"), Z = x(() => [
      { value: "5m", label: o("admin.ops.timeRange.5m") },
      { value: "30m", label: o("admin.ops.timeRange.30m") },
      { value: "1h", label: o("admin.ops.timeRange.1h") },
      { value: "6h", label: o("admin.ops.timeRange.6h") },
      { value: "24h", label: o("admin.ops.timeRange.24h") },
      { value: "7d", label: o("admin.ops.timeRange.7d") },
      { value: "30d", label: o("admin.ops.timeRange.30d") }
    ]), me = C(""), Q = x(() => [
      { value: "", label: o("common.all") },
      { value: "P0", label: "P0" },
      { value: "P1", label: "P1" },
      { value: "P2", label: "P2" },
      { value: "P3", label: "P3" }
    ]), T = C(""), u = x(() => [
      { value: "", label: o("common.all") },
      { value: "firing", label: o("admin.ops.alertEvents.status.firing") },
      { value: "resolved", label: o("admin.ops.alertEvents.status.resolved") },
      { value: "manual_resolved", label: o("admin.ops.alertEvents.status.manualResolved") }
    ]), _ = C(""), V = x(() => [
      { value: "", label: o("common.all") },
      { value: "true", label: o("admin.ops.alertEvents.table.emailSent") },
      { value: "false", label: o("admin.ops.alertEvents.table.emailIgnored") }
    ]);
    function E(P = {}) {
      const A = {
        limit: Nt,
        time_range: te.value
      };
      return me.value && (A.severity = me.value), T.value && (A.status = T.value), _.value === "true" && (A.email_sent = !0), _.value === "false" && (A.email_sent = !1), { ...A, ...P };
    }
    async function S() {
      var A, I;
      const P = ++w;
      M.value = !1, r.value = !0;
      try {
        const ae = await re.listAlertEvents(E());
        if (P !== w) return;
        R.value = ae, y.value = ae.length === Nt;
      } catch (ae) {
        if (P !== w) return;
        console.error("[OpsAlertEventsCard] Failed to load alert events", ae), s.showError(((I = (A = ae == null ? void 0 : ae.response) == null ? void 0 : A.data) == null ? void 0 : I.detail) || o("admin.ops.alertEvents.loadFailed")), R.value = [], y.value = !1;
      } finally {
        P === w && (r.value = !1);
      }
    }
    async function j() {
      if (M.value || r.value || !y.value) return;
      const P = R.value[R.value.length - 1];
      if (!P) return;
      const A = w;
      M.value = !0;
      try {
        const I = await re.listAlertEvents(
          E({ before_fired_at: P.fired_at || P.created_at, before_id: P.id })
        );
        if (A !== w) return;
        if (!I.length) {
          y.value = !1;
          return;
        }
        R.value = [...R.value, ...I], I.length < Nt && (y.value = !1);
      } catch (I) {
        if (A !== w) return;
        console.error("[OpsAlertEventsCard] Failed to load more alert events", I), y.value = !1;
      } finally {
        A === w && (M.value = !1);
      }
    }
    function F(P) {
      const A = P.target;
      if (!A) return;
      A.scrollTop + A.clientHeight >= A.scrollHeight - 120 && j();
    }
    function N(P, A) {
      var ae;
      const I = (ae = P == null ? void 0 : P.dimensions) == null ? void 0 : ae[A];
      return I == null ? "" : typeof I == "string" ? I : typeof I == "number" || typeof I == "boolean" ? String(I) : "";
    }
    function X(P) {
      const A = Math.max(0, Math.floor(P)), I = Math.floor(A / 1e3);
      if (I < 60) return `${I}s`;
      const ae = Math.floor(I / 60);
      if (ae < 60) return `${ae}m`;
      const de = Math.floor(ae / 60);
      return de < 24 ? `${de}h` : `${Math.floor(de / 24)}d`;
    }
    function pe(P) {
      const A = new Date(P.fired_at || P.created_at);
      if (Number.isNaN(A.getTime())) return "-";
      const I = P.resolved_at || null, ae = String(P.status || "").trim().toLowerCase();
      if (I) {
        const ke = new Date(I);
        if (!Number.isNaN(ke.getTime())) {
          const Ee = ke.getTime() - A.getTime();
          return `${o(ae === "manual_resolved" ? "admin.ops.alertEvents.status.manualResolved" : "admin.ops.alertEvents.status.resolved")} ${X(Ee)}`;
        }
      }
      const he = Date.now() - A.getTime();
      return `${o("admin.ops.alertEvents.status.firing")} ${X(he)}`;
    }
    function G(P) {
      var he;
      const A = [], I = N(P, "platform");
      I && A.push(`platform=${I}`);
      const ae = (he = P.dimensions) == null ? void 0 : he.group_id;
      ae != null && ae !== "" && A.push(`group_id=${String(ae)}`);
      const de = N(P, "region");
      return de && A.push(`region=${de}`), A.length ? A.join(" ") : "-";
    }
    function g() {
      D.value = !1, c.value = null, p.value = [];
    }
    async function m(P) {
      var A, I;
      D.value = !0, c.value = P, v.value = !0, O.value = !0;
      try {
        const ae = await re.getAlertEvent(P.id);
        c.value = ae;
      } catch (ae) {
        console.error("[OpsAlertEventsCard] Failed to load alert detail", ae), s.showError(((I = (A = ae == null ? void 0 : ae.response) == null ? void 0 : A.data) == null ? void 0 : I.detail) || o("admin.ops.alertEvents.detail.loadFailed"));
      } finally {
        v.value = !1;
      }
      await z();
    }
    async function z() {
      var A;
      const P = c.value;
      if (!P) {
        p.value = [], O.value = !1;
        return;
      }
      O.value = !0;
      try {
        const I = N(P, "platform"), ae = (A = P.dimensions) == null ? void 0 : A.group_id, de = typeof ae == "number" ? ae : void 0, he = await re.listAlertEvents({
          limit: 20,
          time_range: k.value,
          platform: I || void 0,
          group_id: de,
          status: ""
        });
        p.value = he.filter((ke) => {
          var Ye, Xe;
          if (ke.rule_id !== P.rule_id) return !1;
          const Ee = N(ke, "platform"), Je = N(P, "platform");
          if ((Ee || "") !== (Je || "")) return !1;
          const Ze = (Ye = ke.dimensions) == null ? void 0 : Ye.group_id, He = (Xe = P.dimensions) == null ? void 0 : Xe.group_id;
          return (Ze ?? null) === (He ?? null);
        });
      } catch (I) {
        console.error("[OpsAlertEventsCard] Failed to load alert history", I), p.value = [];
      } finally {
        O.value = !1;
      }
    }
    function ne(P) {
      const A = Date.now();
      return P === "1h" ? new Date(A + 3600 * 1e3).toISOString() : P === "24h" ? new Date(A + 1440 * 60 * 1e3).toISOString() : P === "7d" ? new Date(A + 10080 * 60 * 1e3).toISOString() : new Date(A + 3600 * 1e3).toISOString();
    }
    async function ze() {
      var A, I, ae;
      const P = c.value;
      if (P && !U.value) {
        U.value = !0;
        try {
          const de = N(P, "platform"), he = (A = P.dimensions) == null ? void 0 : A.group_id, ke = typeof he == "number" ? he : null, Ee = N(P, "region") || null;
          await re.createAlertSilence({
            rule_id: P.rule_id,
            platform: de || "",
            group_id: ke ?? void 0,
            region: Ee ?? void 0,
            until: ne(h.value),
            reason: `silence from UI (${h.value})`
          }), s.showSuccess(o("admin.ops.alertEvents.detail.silenceSuccess"));
        } catch (de) {
          console.error("[OpsAlertEventsCard] Failed to silence alert", de), s.showError(((ae = (I = de == null ? void 0 : de.response) == null ? void 0 : I.data) == null ? void 0 : ae.detail) || o("admin.ops.alertEvents.detail.silenceFailed"));
        } finally {
          U.value = !1;
        }
      }
    }
    async function Ne() {
      var P, A;
      if (c.value && !U.value) {
        U.value = !0;
        try {
          await re.updateAlertEventStatus(c.value.id, "manual_resolved"), s.showSuccess(o("admin.ops.alertEvents.detail.manualResolvedSuccess"));
          const I = await re.getAlertEvent(c.value.id);
          c.value = I, await S(), await z();
        } catch (I) {
          console.error("[OpsAlertEventsCard] Failed to resolve alert", I), s.showError(((A = (P = I == null ? void 0 : I.response) == null ? void 0 : P.data) == null ? void 0 : A.detail) || o("admin.ops.alertEvents.detail.manualResolvedFailed"));
        } finally {
          U.value = !1;
        }
      }
    }
    St(() => {
      S();
    }), _e([te, me, T, _], () => {
      R.value = [], y.value = !0, S();
    }), _e(k, () => {
      D.value && z();
    });
    function Me(P) {
      const A = String(P || "").trim().toLowerCase();
      return A === "p0" || A === "critical" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300" : A === "p1" || A === "warning" ? "bg-zo-alert-100 text-zo-alert-700 dark:bg-zo-alert-900/30 dark:text-zo-alert-300" : A === "p2" || A === "info" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" : "bg-gray-100 text-gray-700 dark:bg-dark-700 dark:text-gray-300";
    }
    function Te(P) {
      const A = String(P || "").trim().toLowerCase();
      return A === "firing" ? "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-900/30 dark:text-red-300 dark:ring-red-500/30" : A === "resolved" ? "bg-zo-signal-50 text-zo-signal-700 ring-zo-signal-600/20 dark:bg-zo-signal-900/30 dark:text-zo-signal-300 dark:ring-zo-signal-500/30" : A === "manual_resolved" ? "bg-slate-50 text-slate-700 ring-slate-600/20 dark:bg-slate-900/30 dark:text-slate-300 dark:ring-slate-500/30" : "bg-gray-50 text-gray-700 ring-gray-600/20 dark:bg-gray-900/30 dark:text-gray-300 dark:ring-gray-500/30";
    }
    function De(P) {
      const A = String(P || "").trim().toLowerCase();
      return A ? A === "firing" ? o("admin.ops.alertEvents.status.firing") : A === "resolved" ? o("admin.ops.alertEvents.status.resolved") : A === "manual_resolved" ? o("admin.ops.alertEvents.status.manualResolved") : A.toUpperCase() : "-";
    }
    const je = x(() => R.value.length === 0 && !r.value);
    return (P, A) => (n(), i("div", Gc, [
      e("div", Qc, [
        e("div", null, [
          e("h3", Wc, t(a(o)("admin.ops.alertEvents.title")), 1),
          e("p", Kc, t(a(o)("admin.ops.alertEvents.description")), 1),
          e("p", Jc, t(ce.value), 1)
        ]),
        e("div", Zc, [
          B(xe, {
            "model-value": te.value,
            options: Z.value,
            class: "w-[120px]",
            onChange: A[0] || (A[0] = (I) => te.value = String(I || "24h"))
          }, null, 8, ["model-value", "options"]),
          B(xe, {
            "model-value": me.value,
            options: Q.value,
            class: "w-[88px]",
            onChange: A[1] || (A[1] = (I) => me.value = String(I || ""))
          }, null, 8, ["model-value", "options"]),
          B(xe, {
            "model-value": T.value,
            options: u.value,
            class: "w-[110px]",
            onChange: A[2] || (A[2] = (I) => T.value = String(I || ""))
          }, null, 8, ["model-value", "options"]),
          B(xe, {
            "model-value": _.value,
            options: V.value,
            class: "w-[110px]",
            onChange: A[3] || (A[3] = (I) => _.value = String(I || ""))
          }, null, 8, ["model-value", "options"]),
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
            }, [...A[6] || (A[6] = [
              e("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              }, null, -1)
            ])], 2)),
            W(" " + t(a(o)("common.refresh")), 1)
          ], 8, Yc)
        ])
      ]),
      r.value ? (n(), i("div", Xc, [
        A[7] || (A[7] = e("svg", {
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
        W(" " + t(a(o)("admin.ops.alertEvents.loading")), 1)
      ])) : je.value ? (n(), i("div", e0, t(a(o)("admin.ops.alertEvents.empty")), 1)) : (n(), i("div", t0, [
        e("div", {
          class: "max-h-[600px] overflow-y-auto",
          onScroll: F
        }, [
          a(b) ? (n(), i("table", p0, [
            e("thead", m0, [
              e("tr", null, [
                e("th", g0, t(a(o)("admin.ops.alertEvents.table.time")), 1),
                e("th", x0, t(a(o)("admin.ops.alertEvents.table.severity")), 1),
                e("th", v0, t(a(o)("admin.ops.alertEvents.table.platform")), 1),
                e("th", _0, t(a(o)("admin.ops.alertEvents.table.ruleId")), 1),
                e("th", f0, t(a(o)("admin.ops.alertEvents.table.title")), 1),
                e("th", y0, t(a(o)("admin.ops.alertEvents.table.duration")), 1),
                e("th", h0, t(a(o)("admin.ops.alertEvents.table.dimensions")), 1),
                e("th", b0, t(a(o)("admin.ops.alertEvents.table.email")), 1)
              ])
            ]),
            e("tbody", k0, [
              (n(!0), i(ie, null, ge(R.value, (I) => (n(), i("tr", {
                key: I.id,
                class: "cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-700/50",
                onClick: (ae) => m(I),
                title: I.title || ""
              }, [
                e("td", w0, t(a(Ke)(I.fired_at || I.created_at)), 1),
                e("td", C0, [
                  e("div", S0, [
                    e("span", {
                      class: J(["rounded-full px-2 py-1 text-[10px] font-bold", Me(String(I.severity || ""))])
                    }, t(I.severity || "-"), 3),
                    e("span", {
                      class: J(["inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold ring-1 ring-inset", Te(I.status)])
                    }, t(De(I.status)), 3)
                  ])
                ]),
                e("td", R0, t(N(I, "platform") || "-"), 1),
                e("td", T0, [
                  e("span", D0, "#" + t(I.rule_id), 1)
                ]),
                e("td", E0, [
                  e("div", q0, t(I.title || "-"), 1),
                  I.description ? (n(), i("div", L0, t(I.description), 1)) : q("", !0)
                ]),
                e("td", z0, t(pe(I)), 1),
                e("td", M0, t(G(I)), 1),
                e("td", A0, [
                  e("span", {
                    class: "inline-flex items-center justify-end gap-1.5",
                    title: I.email_sent ? a(o)("admin.ops.alertEvents.table.emailSent") : a(o)("admin.ops.alertEvents.table.emailIgnored")
                  }, [
                    I.email_sent ? (n(), le(Oe, {
                      key: 0,
                      name: "checkCircle",
                      size: "sm",
                      class: "text-zo-signal-600 dark:text-zo-signal-400"
                    })) : (n(), le(Oe, {
                      key: 1,
                      name: "ban",
                      size: "sm",
                      class: "text-gray-400 dark:text-gray-500"
                    })),
                    e("span", V0, t(I.email_sent ? a(o)("admin.ops.alertEvents.table.emailSent") : a(o)("admin.ops.alertEvents.table.emailIgnored")), 1)
                  ], 8, I0)
                ])
              ], 8, $0))), 128))
            ])
          ])) : (n(), i("div", s0, [
            (n(!0), i(ie, null, ge(R.value, (I) => (n(), i("div", {
              key: I.id,
              class: "cursor-pointer space-y-2 p-4 hover:bg-gray-50 dark:hover:bg-dark-700/50",
              onClick: (ae) => m(I)
            }, [
              e("div", r0, [
                e("span", {
                  class: J(["rounded-full px-2 py-1 text-[10px] font-bold", Me(String(I.severity || ""))])
                }, t(I.severity || "-"), 3),
                e("span", {
                  class: J(["inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold ring-1 ring-inset", Te(I.status)])
                }, t(De(I.status)), 3),
                e("span", o0, t(a(Ke)(I.fired_at || I.created_at)), 1)
              ]),
              e("div", n0, t(I.title || "-"), 1),
              I.description ? (n(), i("div", l0, t(I.description), 1)) : q("", !0),
              e("div", i0, [
                e("span", null, [
                  e("span", d0, "#" + t(I.rule_id), 1),
                  W(" · " + t(pe(I)), 1)
                ]),
                e("span", u0, [
                  I.email_sent ? (n(), le(Oe, {
                    key: 0,
                    name: "checkCircle",
                    size: "xs",
                    class: "text-zo-signal-600 dark:text-zo-signal-400"
                  })) : (n(), le(Oe, {
                    key: 1,
                    name: "ban",
                    size: "xs",
                    class: "text-gray-400 dark:text-gray-500"
                  })),
                  W(" " + t(I.email_sent ? a(o)("admin.ops.alertEvents.table.emailSent") : a(o)("admin.ops.alertEvents.table.emailIgnored")), 1)
                ])
              ]),
              e("div", c0, t(G(I)), 1)
            ], 8, a0))), 128))
          ])),
          M.value ? (n(), i("div", F0, [
            A[8] || (A[8] = e("svg", {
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
            W(" " + t(a(o)("admin.ops.alertEvents.loading")), 1)
          ])) : !y.value && R.value.length > 0 ? (n(), i("div", O0, " - ")) : q("", !0)
        ], 32)
      ])),
      B(st, {
        show: D.value,
        title: a(o)("admin.ops.alertEvents.detail.title"),
        width: "wide",
        "close-on-click-outside": !0,
        onClose: g
      }, {
        default: ve(() => {
          var I, ae;
          return [
            v.value ? (n(), i("div", j0, t(a(o)("admin.ops.alertEvents.detail.loading")), 1)) : c.value ? (n(), i("div", U0, [
              e("div", N0, [
                e("div", H0, [
                  e("div", null, [
                    e("div", B0, [
                      e("span", {
                        class: J(["inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold", Me(String(c.value.severity || ""))])
                      }, t(c.value.severity || "-"), 3),
                      e("span", {
                        class: J(["inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold ring-1 ring-inset", Te(c.value.status)])
                      }, t(De(c.value.status)), 3)
                    ]),
                    e("div", G0, t(c.value.title || "-"), 1),
                    c.value.description ? (n(), i("div", Q0, t(c.value.description), 1)) : q("", !0)
                  ]),
                  e("div", W0, [
                    e("div", K0, [
                      e("span", J0, t(a(o)("admin.ops.alertEvents.detail.silence")), 1),
                      B(xe, {
                        "model-value": h.value,
                        options: ee.value,
                        class: "w-[110px]",
                        onChange: A[4] || (A[4] = (de) => h.value = String(de || "1h"))
                      }, null, 8, ["model-value", "options"]),
                      e("button", {
                        type: "button",
                        class: "btn btn-secondary btn-sm",
                        disabled: U.value,
                        onClick: ze
                      }, [
                        B(Oe, {
                          name: "ban",
                          size: "sm"
                        }),
                        W(" " + t(a(o)("common.apply")), 1)
                      ], 8, Z0)
                    ]),
                    e("button", {
                      type: "button",
                      class: "btn btn-secondary btn-sm",
                      disabled: U.value,
                      onClick: Ne
                    }, [
                      B(Oe, {
                        name: "checkCircle",
                        size: "sm"
                      }),
                      W(" " + t(a(o)("admin.ops.alertEvents.detail.manualResolve")), 1)
                    ], 8, Y0)
                  ])
                ])
              ]),
              e("div", X0, [
                e("div", ep, [
                  e("div", tp, t(a(o)("admin.ops.alertEvents.detail.firedAt")), 1),
                  e("div", sp, t(a(Ke)(c.value.fired_at || c.value.created_at)), 1)
                ]),
                e("div", ap, [
                  e("div", rp, t(a(o)("admin.ops.alertEvents.detail.resolvedAt")), 1),
                  e("div", op, t(c.value.resolved_at ? a(Ke)(c.value.resolved_at) : "-"), 1)
                ]),
                e("div", np, [
                  e("div", lp, t(a(o)("admin.ops.alertEvents.detail.ruleId")), 1),
                  e("div", ip, [
                    e("div", dp, "#" + t(c.value.rule_id), 1),
                    e("a", {
                      class: "inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 text-[11px] font-bold text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50 dark:bg-dark-800 dark:text-gray-200 dark:ring-dark-700 dark:hover:bg-dark-700",
                      href: `/admin/ops?open_alert_rules=1&alert_rule_id=${c.value.rule_id}`
                    }, [
                      B(Oe, {
                        name: "externalLink",
                        size: "xs"
                      }),
                      W(" " + t(a(o)("admin.ops.alertEvents.detail.viewRule")), 1)
                    ], 8, up),
                    e("a", {
                      class: "inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 text-[11px] font-bold text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50 dark:bg-dark-800 dark:text-gray-200 dark:ring-dark-700 dark:hover:bg-dark-700",
                      href: `/admin/ops?platform=${encodeURIComponent(N(c.value, "platform") || "")}&group_id=${((I = c.value.dimensions) == null ? void 0 : I.group_id) || ""}&error_type=request&open_error_details=1`
                    }, [
                      B(Oe, {
                        name: "externalLink",
                        size: "xs"
                      }),
                      W(" " + t(a(o)("admin.ops.alertEvents.detail.viewLogs")), 1)
                    ], 8, cp)
                  ])
                ]),
                e("div", pp, [
                  e("div", mp, t(a(o)("admin.ops.alertEvents.detail.dimensions")), 1),
                  e("div", gp, [
                    N(c.value, "platform") ? (n(), i("div", xp, "platform=" + t(N(c.value, "platform")), 1)) : q("", !0),
                    (ae = c.value.dimensions) != null && ae.group_id ? (n(), i("div", vp, "group_id=" + t(c.value.dimensions.group_id), 1)) : q("", !0),
                    N(c.value, "region") ? (n(), i("div", _p, "region=" + t(N(c.value, "region")), 1)) : q("", !0)
                  ])
                ])
              ]),
              e("div", fp, [
                e("div", yp, [
                  e("div", null, [
                    e("div", hp, t(a(o)("admin.ops.alertEvents.detail.historyTitle")), 1),
                    e("div", bp, t(a(o)("admin.ops.alertEvents.detail.historyHint")), 1)
                  ]),
                  B(xe, {
                    "model-value": k.value,
                    options: L.value,
                    class: "w-[140px]",
                    onChange: A[5] || (A[5] = (de) => k.value = String(de || "7d"))
                  }, null, 8, ["model-value", "options"])
                ]),
                O.value ? (n(), i("div", kp, t(a(o)("admin.ops.alertEvents.detail.historyLoading")), 1)) : p.value.length === 0 ? (n(), i("div", $p, t(a(o)("admin.ops.alertEvents.detail.historyEmpty")), 1)) : (n(), i("div", wp, [
                  e("table", Cp, [
                    e("thead", Sp, [
                      e("tr", null, [
                        e("th", Rp, t(a(o)("admin.ops.alertEvents.table.time")), 1),
                        e("th", Tp, t(a(o)("admin.ops.alertEvents.table.status")), 1),
                        e("th", Dp, t(a(o)("admin.ops.alertEvents.table.metric")), 1)
                      ])
                    ]),
                    e("tbody", Ep, [
                      (n(!0), i(ie, null, ge(p.value, (de) => (n(), i("tr", {
                        key: de.id,
                        class: "hover:bg-gray-50 dark:hover:bg-dark-700/50"
                      }, [
                        e("td", qp, t(a(Ke)(de.fired_at || de.created_at)), 1),
                        e("td", Lp, [
                          e("span", {
                            class: J(["inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold ring-1 ring-inset", Te(de.status)])
                          }, t(De(de.status)), 3)
                        ]),
                        e("td", zp, [
                          typeof de.metric_value == "number" && typeof de.threshold_value == "number" ? (n(), i("span", Mp, t(de.metric_value.toFixed(2)) + " / " + t(de.threshold_value.toFixed(2)), 1)) : (n(), i("span", Ap, "-"))
                        ])
                      ]))), 128))
                    ])
                  ])
                ]))
              ])
            ])) : (n(), i("div", P0, t(a(o)("admin.ops.alertEvents.detail.empty")), 1))
          ];
        }),
        _: 1
      }, 8, ["show", "title"])
    ]));
  }
}), Vp = { class: "card p-4 md:p-5" }, Fp = { class: "mb-4 flex flex-wrap items-center justify-between gap-3" }, Op = { class: "text-sm font-bold text-gray-900 dark:text-white" }, jp = { class: "flex flex-wrap items-center gap-2" }, Pp = { class: "w-36" }, Up = { class: "w-36" }, Np = {
  key: 0,
  class: "w-28"
}, Hp = { class: "w-24" }, Bp = ["disabled"], Gp = ["disabled"], Qp = { class: "text-xs text-gray-500 dark:text-gray-400" }, Wp = {
  key: 0,
  class: "mb-4 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600 dark:bg-red-900/20 dark:text-red-400"
}, Kp = {
  key: 1,
  class: "py-8 text-center text-sm text-gray-500 dark:text-gray-400"
}, Jp = {
  key: 3,
  class: "space-y-3"
}, Zp = { class: "overflow-hidden rounded-xl border border-gray-200 dark:border-dark-700" }, Yp = { class: "max-h-[420px] overflow-auto" }, Xp = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-dark-800"
}, em = { class: "break-all text-xs font-medium text-gray-900 dark:text-gray-100" }, tm = { class: "grid grid-cols-2 gap-x-3 gap-y-1 text-xs" }, sm = { class: "flex items-baseline justify-between gap-2" }, am = { class: "text-gray-500 dark:text-gray-400" }, rm = { class: "text-gray-700 dark:text-gray-200" }, om = { class: "flex items-baseline justify-between gap-2" }, nm = { class: "text-gray-500 dark:text-gray-400" }, lm = { class: "text-gray-700 dark:text-gray-200" }, im = { class: "flex items-baseline justify-between gap-2" }, dm = { class: "text-gray-500 dark:text-gray-400" }, um = { class: "text-gray-700 dark:text-gray-200" }, cm = { class: "flex items-baseline justify-between gap-2" }, pm = { class: "text-gray-500 dark:text-gray-400" }, mm = { class: "text-gray-700 dark:text-gray-200" }, gm = { class: "flex items-baseline justify-between gap-2" }, xm = { class: "text-gray-500 dark:text-gray-400" }, vm = { class: "text-gray-700 dark:text-gray-200" }, _m = { class: "flex items-baseline justify-between gap-2" }, fm = { class: "text-gray-500 dark:text-gray-400" }, ym = { class: "text-gray-700 dark:text-gray-200" }, hm = {
  key: 1,
  class: "min-w-full text-left text-xs md:text-sm"
}, bm = { class: "sticky top-0 z-10 bg-white dark:bg-dark-800" }, km = { class: "border-b border-gray-200 text-gray-500 dark:border-dark-700 dark:text-gray-400" }, $m = { class: "px-2 py-2 font-semibold" }, wm = { class: "px-2 py-2 font-semibold" }, Cm = { class: "px-2 py-2 font-semibold" }, Sm = { class: "px-2 py-2 font-semibold" }, Rm = { class: "px-2 py-2 font-semibold" }, Tm = { class: "px-2 py-2 font-semibold" }, Dm = { class: "px-2 py-2 font-semibold" }, Em = { class: "px-2 py-2 font-medium" }, qm = { class: "px-2 py-2" }, Lm = { class: "px-2 py-2" }, zm = { class: "px-2 py-2" }, Mm = { class: "px-2 py-2" }, Am = { class: "px-2 py-2" }, Im = { class: "px-2 py-2" }, Vm = {
  key: 0,
  class: "mt-3 text-xs text-gray-500 dark:text-gray-400"
}, Fm = /* @__PURE__ */ ye({
  __name: "OpsOpenAITokenStatsCard",
  props: {
    platformFilter: { default: "" },
    groupIdFilter: { default: null },
    refreshToken: {}
  },
  setup(f) {
    const o = f, { t: s } = be(), b = Et("(min-width: 768px)"), r = C(!1), M = C(""), R = C(null), y = C("30d"), w = C("topn"), D = C(20), c = C(1), v = C(20), U = x(() => {
      var u;
      return ((u = R.value) == null ? void 0 : u.items) ?? [];
    }), O = x(() => {
      var u;
      return ((u = R.value) == null ? void 0 : u.total) ?? 0;
    }), p = x(() => {
      if (w.value !== "pagination") return 1;
      const u = v.value > 0 ? v.value : 20;
      return Math.max(1, Math.ceil(O.value / u));
    }), k = x(() => [
      { value: "30m", label: s("admin.ops.timeRange.30m") },
      { value: "1h", label: s("admin.ops.timeRange.1h") },
      { value: "1d", label: s("admin.ops.timeRange.1d") },
      { value: "15d", label: s("admin.ops.timeRange.15d") },
      { value: "30d", label: s("admin.ops.timeRange.30d") }
    ]), L = x(() => [
      { value: "topn", label: s("admin.ops.openaiTokenStats.viewModeTopN") },
      { value: "pagination", label: s("admin.ops.openaiTokenStats.viewModePagination") }
    ]), h = x(() => [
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
    function ce(u) {
      return typeof u != "number" || !Number.isFinite(u) ? "-" : u.toFixed(2);
    }
    function te(u) {
      return typeof u != "number" || !Number.isFinite(u) ? "-" : Ue(Math.round(u));
    }
    function Z() {
      const u = {
        time_range: y.value,
        platform: o.platformFilter || void 0,
        group_id: typeof o.groupIdFilter == "number" && o.groupIdFilter > 0 ? o.groupIdFilter : void 0
      };
      return w.value === "topn" ? u.top_n = D.value : (u.page = c.value, u.page_size = v.value), u;
    }
    async function me() {
      r.value = !0, M.value = "";
      try {
        R.value = await re.getOpenAITokenStats(Z()), w.value === "pagination" && c.value > p.value && (c.value = p.value, R.value = await re.getOpenAITokenStats(Z()));
      } catch (u) {
        console.error("[OpsOpenAITokenStatsCard] Failed to load data", u), R.value = null, M.value = (u == null ? void 0 : u.message) || s("admin.ops.openaiTokenStats.failedToLoad");
      } finally {
        r.value = !1;
      }
    }
    _e(
      () => ({
        timeRange: y.value,
        viewMode: w.value,
        topN: D.value,
        page: c.value,
        pageSize: v.value,
        platform: o.platformFilter,
        groupId: o.groupIdFilter,
        refreshToken: o.refreshToken
      }),
      (u, _) => {
        const V = !_ || u.timeRange !== _.timeRange || u.viewMode !== _.viewMode || u.pageSize !== _.pageSize || u.platform !== _.platform || u.groupId !== _.groupId;
        if (u.viewMode === "pagination" && V && u.page !== 1) {
          c.value = 1;
          return;
        }
        me();
      },
      { immediate: !0 }
    );
    function Q() {
      w.value === "pagination" && c.value > 1 && (c.value -= 1);
    }
    function T() {
      w.value === "pagination" && c.value < p.value && (c.value += 1);
    }
    return (u, _) => (n(), i("section", Vp, [
      e("div", Fp, [
        e("h3", Op, t(a(s)("admin.ops.openaiTokenStats.title")), 1),
        e("div", jp, [
          e("div", Pp, [
            B(xe, {
              modelValue: y.value,
              "onUpdate:modelValue": _[0] || (_[0] = (V) => y.value = V),
              options: k.value
            }, null, 8, ["modelValue", "options"])
          ]),
          e("div", Up, [
            B(xe, {
              modelValue: w.value,
              "onUpdate:modelValue": _[1] || (_[1] = (V) => w.value = V),
              options: L.value
            }, null, 8, ["modelValue", "options"])
          ]),
          w.value === "topn" ? (n(), i("div", Np, [
            B(xe, {
              modelValue: D.value,
              "onUpdate:modelValue": _[2] || (_[2] = (V) => D.value = V),
              options: h.value
            }, null, 8, ["modelValue", "options"])
          ])) : (n(), i(ie, { key: 1 }, [
            e("div", Hp, [
              B(xe, {
                modelValue: v.value,
                "onUpdate:modelValue": _[3] || (_[3] = (V) => v.value = V),
                options: ee.value
              }, null, 8, ["modelValue", "options"])
            ]),
            e("button", {
              class: "btn btn-secondary btn-sm",
              disabled: r.value || c.value <= 1,
              onClick: Q
            }, t(a(s)("admin.ops.openaiTokenStats.prevPage")), 9, Bp),
            e("button", {
              class: "btn btn-secondary btn-sm",
              disabled: r.value || c.value >= p.value,
              onClick: T
            }, t(a(s)("admin.ops.openaiTokenStats.nextPage")), 9, Gp),
            e("span", Qp, t(a(s)("admin.ops.openaiTokenStats.pageInfo", { page: c.value, total: p.value })), 1)
          ], 64))
        ])
      ]),
      M.value ? (n(), i("div", Wp, t(M.value), 1)) : q("", !0),
      r.value ? (n(), i("div", Kp, t(a(s)("admin.ops.loadingText")), 1)) : U.value.length === 0 ? (n(), le(it, {
        key: 2,
        title: a(s)("common.noData"),
        description: a(s)("admin.ops.openaiTokenStats.empty")
      }, null, 8, ["title", "description"])) : (n(), i("div", Jp, [
        e("div", Zp, [
          e("div", Yp, [
            a(b) ? (n(), i("table", hm, [
              e("thead", bm, [
                e("tr", km, [
                  e("th", $m, t(a(s)("admin.ops.openaiTokenStats.table.model")), 1),
                  e("th", wm, t(a(s)("admin.ops.openaiTokenStats.table.requestCount")), 1),
                  e("th", Cm, t(a(s)("admin.ops.openaiTokenStats.table.avgTokensPerSec")), 1),
                  e("th", Sm, t(a(s)("admin.ops.openaiTokenStats.table.avgFirstTokenMs")), 1),
                  e("th", Rm, t(a(s)("admin.ops.openaiTokenStats.table.totalOutputTokens")), 1),
                  e("th", Tm, t(a(s)("admin.ops.openaiTokenStats.table.avgDurationMs")), 1),
                  e("th", Dm, t(a(s)("admin.ops.openaiTokenStats.table.requestsWithFirstToken")), 1)
                ])
              ]),
              e("tbody", null, [
                (n(!0), i(ie, null, ge(U.value, (V) => (n(), i("tr", {
                  key: V.model,
                  class: "border-b border-gray-100 text-gray-700 last:border-b-0 dark:border-dark-800 dark:text-gray-200"
                }, [
                  e("td", Em, t(V.model), 1),
                  e("td", qm, t(te(V.request_count)), 1),
                  e("td", Lm, t(ce(V.avg_tokens_per_sec)), 1),
                  e("td", zm, t(ce(V.avg_first_token_ms)), 1),
                  e("td", Mm, t(te(V.total_output_tokens)), 1),
                  e("td", Am, t(te(V.avg_duration_ms)), 1),
                  e("td", Im, t(te(V.requests_with_first_token)), 1)
                ]))), 128))
              ])
            ])) : (n(), i("div", Xp, [
              (n(!0), i(ie, null, ge(U.value, (V) => (n(), i("div", {
                key: V.model,
                class: "space-y-2 p-3"
              }, [
                e("div", em, t(V.model), 1),
                e("div", tm, [
                  e("div", sm, [
                    e("span", am, t(a(s)("admin.ops.openaiTokenStats.table.requestCount")), 1),
                    e("span", rm, t(te(V.request_count)), 1)
                  ]),
                  e("div", om, [
                    e("span", nm, t(a(s)("admin.ops.openaiTokenStats.table.avgTokensPerSec")), 1),
                    e("span", lm, t(ce(V.avg_tokens_per_sec)), 1)
                  ]),
                  e("div", im, [
                    e("span", dm, t(a(s)("admin.ops.openaiTokenStats.table.avgFirstTokenMs")), 1),
                    e("span", um, t(ce(V.avg_first_token_ms)), 1)
                  ]),
                  e("div", cm, [
                    e("span", pm, t(a(s)("admin.ops.openaiTokenStats.table.totalOutputTokens")), 1),
                    e("span", mm, t(te(V.total_output_tokens)), 1)
                  ]),
                  e("div", gm, [
                    e("span", xm, t(a(s)("admin.ops.openaiTokenStats.table.avgDurationMs")), 1),
                    e("span", vm, t(te(V.avg_duration_ms)), 1)
                  ]),
                  e("div", _m, [
                    e("span", fm, t(a(s)("admin.ops.openaiTokenStats.table.requestsWithFirstToken")), 1),
                    e("span", ym, t(te(V.requests_with_first_token)), 1)
                  ])
                ])
              ]))), 128))
            ]))
          ])
        ]),
        w.value === "topn" ? (n(), i("div", Vm, t(a(s)("admin.ops.openaiTokenStats.totalModels", { total: O.value })), 1)) : q("", !0)
      ]))
    ]));
  }
}), Om = { class: "rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-dark-700 dark:bg-dark-900/60" }, jm = { class: "mb-4 flex flex-wrap items-center justify-between gap-3" }, Pm = { class: "text-sm font-bold text-gray-900 dark:text-white" }, Um = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, Nm = { class: "flex flex-wrap items-center gap-2 text-xs" }, Hm = { class: "rounded-md bg-gray-100 px-2 py-1 text-gray-700 dark:bg-dark-700 dark:text-gray-200" }, Bm = { class: "rounded-md bg-gray-100 px-2 py-1 text-gray-700 dark:bg-dark-700 dark:text-gray-200" }, Gm = { class: "rounded-md bg-zo-alert-100 px-2 py-1 text-zo-alert-700 dark:bg-zo-alert-900/30 dark:text-zo-alert-300" }, Qm = { class: "rounded-md bg-red-100 px-2 py-1 text-red-700 dark:bg-red-900/30 dark:text-red-300" }, Wm = { class: "mb-4 rounded-xl border border-gray-200 bg-gray-50 p-3 dark:border-dark-700 dark:bg-dark-800/70" }, Km = { class: "mb-2 flex items-center justify-between" }, Jm = { class: "text-xs font-semibold text-gray-700 dark:text-gray-200" }, Zm = {
  key: 0,
  class: "text-xs text-gray-500"
}, Ym = { class: "grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-6" }, Xm = { class: "text-xs text-gray-600 dark:text-gray-300" }, eg = { class: "text-xs text-gray-600 dark:text-gray-300" }, tg = { class: "text-xs text-gray-600 dark:text-gray-300" }, sg = { class: "text-xs text-gray-600 dark:text-gray-300" }, ag = { class: "text-xs text-gray-600 dark:text-gray-300" }, rg = { class: "mt-1 block text-[11px] text-gray-500 dark:text-gray-400" }, og = { class: "md:col-span-2 xl:col-span-6" }, ng = { class: "grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end" }, lg = { class: "flex flex-wrap items-center gap-x-4 gap-y-2" }, ig = { class: "inline-flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300" }, dg = { class: "inline-flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300" }, ug = { class: "inline-flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300" }, cg = { class: "flex flex-wrap items-center gap-2 lg:justify-end" }, pg = ["disabled"], mg = ["disabled"], gg = { class: "mt-2 text-xs text-gray-500 dark:text-gray-400" }, xg = {
  key: 0,
  class: "mt-2 text-xs text-red-600 dark:text-red-400"
}, vg = { class: "mb-4 grid grid-cols-1 gap-3 md:grid-cols-5" }, _g = { class: "text-xs text-gray-600 dark:text-gray-300" }, fg = { class: "text-xs text-gray-600 dark:text-gray-300" }, yg = { class: "text-xs text-gray-600 dark:text-gray-300" }, hg = { class: "text-xs text-gray-600 dark:text-gray-300" }, bg = { class: "text-xs text-gray-600 dark:text-gray-300" }, kg = ["placeholder"], $g = { class: "text-xs text-gray-600 dark:text-gray-300" }, wg = { class: "text-xs text-gray-600 dark:text-gray-300" }, Cg = { class: "text-xs text-gray-600 dark:text-gray-300" }, Sg = { class: "text-xs text-gray-600 dark:text-gray-300" }, Rg = { class: "text-xs text-gray-600 dark:text-gray-300" }, Tg = { class: "text-xs text-gray-600 dark:text-gray-300" }, Dg = { class: "text-xs text-gray-600 dark:text-gray-300" }, Eg = { class: "text-xs text-gray-600 dark:text-gray-300" }, qg = { class: "text-xs text-gray-600 dark:text-gray-300" }, Lg = ["placeholder"], zg = { class: "mb-3 flex flex-wrap gap-2" }, Mg = { class: "overflow-hidden rounded-xl border border-gray-200 dark:border-dark-700" }, Ag = {
  key: 0,
  class: "px-4 py-8 text-center text-sm text-gray-500"
}, Ig = {
  key: 1,
  class: "px-4 py-8 text-center text-sm text-gray-500"
}, Vg = {
  key: 2,
  class: "divide-y divide-gray-100 dark:divide-dark-800"
}, Fg = { class: "flex items-center justify-between gap-2" }, Og = { class: "text-xs text-gray-500 dark:text-gray-400" }, jg = ["title"], Pg = { class: "whitespace-normal break-all text-xs text-gray-700 dark:text-gray-300" }, Ug = {
  key: 3,
  class: "overflow-auto"
}, Ng = { class: "min-w-full table-fixed divide-y divide-gray-200 dark:divide-dark-700" }, Hg = { class: "bg-gray-50 dark:bg-dark-900" }, Bg = { class: "w-[170px] px-3 py-2 text-left text-[11px] font-semibold text-gray-500" }, Gg = { class: "w-[160px] px-3 py-2 text-left text-[11px] font-semibold text-gray-500" }, Qg = { class: "w-[80px] px-3 py-2 text-left text-[11px] font-semibold text-gray-500" }, Wg = { class: "px-3 py-2 text-left text-[11px] font-semibold text-gray-500" }, Kg = { class: "divide-y divide-gray-100 dark:divide-dark-800" }, Jg = { class: "px-3 py-2 text-xs text-gray-700 dark:text-gray-300" }, Zg = { class: "px-3 py-2 text-xs text-gray-700 dark:text-gray-300" }, Yg = ["title"], Xg = { class: "px-3 py-2 text-xs" }, ex = { class: "px-3 py-2 text-xs text-gray-700 dark:text-gray-300 whitespace-normal break-all" }, tx = /* @__PURE__ */ ye({
  __name: "OpsSystemLogTable",
  props: {
    platformFilter: { default: "" },
    refreshToken: { default: 0 }
  },
  setup(f) {
    const o = lt(), { t: s } = be(), b = Et("(min-width: 768px)"), r = f, M = C(!1), R = C([]), y = C(0), w = C(1), D = C(20), c = C({
      queue_depth: 0,
      queue_capacity: 0,
      dropped_count: 0,
      write_failed_count: 0,
      written_count: 0,
      avg_write_delay_ms: 0
    }), v = C(!1), U = C(!1), O = Bt({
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
    ], h = [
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
    ]), ce = (g) => {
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
      const ne = g.extra || {}, ze = Z(ne, "status_code"), Ne = Z(ne, "latency_ms"), Me = Z(ne, "method"), Te = Z(ne, "path"), De = Z(ne, "client_ip"), je = Z(ne, "protocol"), P = [];
      ze && P.push(`status=${ze}`), Ne && P.push(`latency_ms=${Ne}`), Me && P.push(`method=${Me}`), Te && P.push(`path=${Te}`), De && P.push(`ip=${De}`), je && P.push(`proto=${je}`), P.length > 0 && m.push(P.join(" "));
      const A = [];
      g.request_id && A.push(`req=${g.request_id}`), g.client_request_id && A.push(`client_req=${g.client_request_id}`), g.user_id != null && A.push(`user=${g.user_id}`), g.api_key_id != null && A.push(`key=${g.api_key_id}`), g.account_id != null && A.push(`acc=${g.account_id}`), g.platform && A.push(`platform=${g.platform}`), g.model && A.push(`model=${g.model}`), A.length > 0 && m.push(A.join(" "));
      const I = Z(ne, "errors");
      I && m.push(`errors=${I}`);
      const ae = Z(ne, "err") || Z(ne, "error");
      return ae && m.push(`error=${ae}`), m.join("  ");
    }, Q = (g) => {
      if (!g) return;
      const m = new Date(g);
      if (!Number.isNaN(m.getTime()))
        return m.toISOString();
    }, T = () => {
      const g = {
        page: w.value,
        page_size: D.value,
        time_range: p.time_range
      };
      if (p.time_range === "30d" && (g.time_range = "30d"), p.start_time && (g.start_time = Q(p.start_time)), p.end_time && (g.end_time = Q(p.end_time)), p.host.trim() && (g.host = p.host.trim()), p.level.trim() && (g.level = p.level.trim()), p.component.trim() && (g.component = p.component.trim()), p.request_id.trim() && (g.request_id = p.request_id.trim()), p.client_request_id.trim() && (g.client_request_id = p.client_request_id.trim()), p.user_id.trim()) {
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
    }, u = async () => {
      var g, m;
      M.value = !0;
      try {
        const z = await re.listSystemLogs(T());
        R.value = z.items || [], y.value = z.total || 0;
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
    }, V = async () => {
      v.value = !0;
      try {
        const g = await re.getRuntimeLogConfig();
        O.level = g.level, O.persist_access_logs = g.persist_access_logs, O.enable_sampling = g.enable_sampling, O.sampling_initial = g.sampling_initial, O.sampling_thereafter = g.sampling_thereafter, O.caller = g.caller, O.stacktrace_level = g.stacktrace_level, O.retention_days = g.retention_days;
      } catch (g) {
        console.error("[OpsSystemLogTable] Failed to load runtime log config", g);
      } finally {
        v.value = !1;
      }
    }, E = async () => {
      var g, m;
      U.value = !0;
      try {
        const z = await re.updateRuntimeLogConfig({ ...O });
        O.level = z.level, O.persist_access_logs = z.persist_access_logs, O.enable_sampling = z.enable_sampling, O.sampling_initial = z.sampling_initial, O.sampling_thereafter = z.sampling_thereafter, O.caller = z.caller, O.stacktrace_level = z.stacktrace_level, O.retention_days = z.retention_days, o.showSuccess(s("admin.ops.systemLogs.runtimeConfigActive"));
      } catch (z) {
        console.error("[OpsSystemLogTable] Failed to save runtime log config", z), o.showError(((m = (g = z == null ? void 0 : z.response) == null ? void 0 : g.data) == null ? void 0 : m.detail) || s("admin.ops.systemLogs.runtimeConfigSaveFailed"));
      } finally {
        U.value = !1;
      }
    }, S = async () => {
      var m, z;
      if (window.confirm(s("admin.ops.systemLogs.resetRuntimeConfigConfirm"))) {
        U.value = !0;
        try {
          const ne = await re.resetRuntimeLogConfig();
          O.level = ne.level, O.persist_access_logs = ne.persist_access_logs, O.enable_sampling = ne.enable_sampling, O.sampling_initial = ne.sampling_initial, O.sampling_thereafter = ne.sampling_thereafter, O.caller = ne.caller, O.stacktrace_level = ne.stacktrace_level, O.retention_days = ne.retention_days, o.showSuccess(s("admin.ops.systemLogs.runtimeConfigReset")), await _();
        } catch (ne) {
          console.error("[OpsSystemLogTable] Failed to reset runtime log config", ne), o.showError(((z = (m = ne == null ? void 0 : ne.response) == null ? void 0 : m.data) == null ? void 0 : z.detail) || s("admin.ops.systemLogs.runtimeConfigResetFailed"));
        } finally {
          U.value = !1;
        }
      }
    }, j = async () => {
      if (window.confirm(s("admin.ops.systemLogs.cleanupConfirm")))
        try {
          const m = {
            start_time: Q(p.start_time),
            end_time: Q(p.end_time),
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
          o.showSuccess(s("admin.ops.systemLogs.cleanupSuccess", { count: z.deleted || 0 })), w.value = 1, await Promise.all([u(), _()]);
        } catch (m) {
          console.error("[OpsSystemLogTable] Failed to cleanup logs", m), o.showError(
            Hs(m, s("admin.ops.systemLogs.cleanupFailed"), {
              OPS_SYSTEM_LOG_CLEANUP_FILTER_REQUIRED: s("admin.ops.systemLogs.cleanupFilterRequired")
            })
          );
        }
    }, F = () => {
      p.time_range = "1h", p.start_time = "", p.end_time = "", p.host = "", p.level = "", p.component = "", p.request_id = "", p.client_request_id = "", p.user_id = "", p.api_key_id = "", p.account_id = "", p.platform = r.platformFilter || "", p.model = "", p.q = "", w.value = 1, u();
    };
    _e(() => r.platformFilter, (g) => {
      g && !p.platform && (p.platform = g, w.value = 1, u());
    }), _e(() => r.refreshToken, () => {
      u(), _();
    });
    const N = (g) => {
      w.value = g, u();
    }, X = (g) => {
      D.value = g, w.value = 1, u();
    }, pe = () => {
      w.value = 1, u();
    }, G = x(() => R.value.length > 0);
    return St(async () => {
      r.platformFilter && (p.platform = r.platformFilter), await Promise.all([u(), _(), V()]);
    }), (g, m) => (n(), i("section", Om, [
      e("div", jm, [
        e("div", null, [
          e("h3", Pm, t(a(s)("admin.ops.systemLogs.title")), 1),
          e("p", Um, t(a(s)("admin.ops.systemLogs.description")), 1)
        ]),
        e("div", Nm, [
          e("span", Hm, t(a(s)("admin.ops.systemLogs.queue")) + " " + t(c.value.queue_depth) + "/" + t(c.value.queue_capacity), 1),
          e("span", Bm, t(a(s)("admin.ops.systemLogs.written")) + " " + t(c.value.written_count), 1),
          e("span", Gm, t(a(s)("admin.ops.systemLogs.dropped")) + " " + t(c.value.dropped_count), 1),
          e("span", Qm, t(a(s)("admin.ops.systemLogs.failed")) + " " + t(c.value.write_failed_count), 1)
        ])
      ]),
      e("div", Wm, [
        e("div", Km, [
          e("div", Jm, t(a(s)("admin.ops.systemLogs.runtimeConfig")), 1),
          v.value ? (n(), i("span", Zm, t(a(s)("common.loading")), 1)) : q("", !0)
        ]),
        e("div", Ym, [
          e("label", Xm, [
            W(t(a(s)("admin.ops.systemLogs.level")) + " ", 1),
            B(xe, {
              modelValue: O.level,
              "onUpdate:modelValue": m[0] || (m[0] = (z) => O.level = z),
              class: "mt-1",
              options: k
            }, null, 8, ["modelValue"])
          ]),
          e("label", eg, [
            W(t(a(s)("admin.ops.systemLogs.stacktraceThreshold")) + " ", 1),
            B(xe, {
              modelValue: O.stacktrace_level,
              "onUpdate:modelValue": m[1] || (m[1] = (z) => O.stacktrace_level = z),
              class: "mt-1",
              options: L
            }, null, 8, ["modelValue"])
          ]),
          e("label", tg, [
            W(t(a(s)("admin.ops.systemLogs.samplingInitial")) + " ", 1),
            oe(e("input", {
              "onUpdate:modelValue": m[2] || (m[2] = (z) => O.sampling_initial = z),
              type: "number",
              min: "1",
              class: "input mt-1"
            }, null, 512), [
              [
                ue,
                O.sampling_initial,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          e("label", sg, [
            W(t(a(s)("admin.ops.systemLogs.samplingThereafter")) + " ", 1),
            oe(e("input", {
              "onUpdate:modelValue": m[3] || (m[3] = (z) => O.sampling_thereafter = z),
              type: "number",
              min: "1",
              class: "input mt-1"
            }, null, 512), [
              [
                ue,
                O.sampling_thereafter,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          e("label", ag, [
            W(t(a(s)("admin.ops.systemLogs.retentionDays")) + " ", 1),
            oe(e("input", {
              "onUpdate:modelValue": m[4] || (m[4] = (z) => O.retention_days = z),
              type: "number",
              min: "1",
              max: "3650",
              class: "input mt-1"
            }, null, 512), [
              [
                ue,
                O.retention_days,
                void 0,
                { number: !0 }
              ]
            ]),
            e("span", rg, t(a(s)("admin.ops.systemLogs.retentionDaysHint")), 1)
          ]),
          e("div", og, [
            e("div", ng, [
              e("div", lg, [
                e("label", ig, [
                  oe(e("input", {
                    "onUpdate:modelValue": m[5] || (m[5] = (z) => O.caller = z),
                    type: "checkbox"
                  }, null, 512), [
                    [wt, O.caller]
                  ]),
                  W(" " + t(a(s)("admin.ops.systemLogs.caller")), 1)
                ]),
                e("label", dg, [
                  oe(e("input", {
                    "onUpdate:modelValue": m[6] || (m[6] = (z) => O.enable_sampling = z),
                    type: "checkbox"
                  }, null, 512), [
                    [wt, O.enable_sampling]
                  ]),
                  W(" " + t(a(s)("admin.ops.systemLogs.sampling")), 1)
                ]),
                e("label", ug, [
                  oe(e("input", {
                    "onUpdate:modelValue": m[7] || (m[7] = (z) => O.persist_access_logs = z),
                    type: "checkbox"
                  }, null, 512), [
                    [wt, O.persist_access_logs]
                  ]),
                  W(" " + t(a(s)("admin.ops.systemLogs.persistAccessLogs")), 1)
                ])
              ]),
              e("div", cg, [
                e("button", {
                  type: "button",
                  class: "btn btn-primary btn-sm",
                  disabled: U.value,
                  onClick: E
                }, t(U.value ? a(s)("common.saving") : a(s)("admin.ops.systemLogs.saveAndApply")), 9, pg),
                e("button", {
                  type: "button",
                  class: "btn btn-secondary btn-sm",
                  disabled: U.value,
                  onClick: S
                }, t(a(s)("admin.ops.systemLogs.resetDefaults")), 9, mg)
              ])
            ])
          ])
        ]),
        e("p", gg, t(a(s)("admin.ops.systemLogs.persistAccessLogsHint")), 1),
        c.value.last_error ? (n(), i("p", xg, t(a(s)("admin.ops.systemLogs.latestWriteError")) + " " + t(c.value.last_error), 1)) : q("", !0)
      ]),
      e("div", vg, [
        e("label", _g, [
          W(t(a(s)("admin.ops.systemLogs.timeRange")) + " ", 1),
          B(xe, {
            modelValue: p.time_range,
            "onUpdate:modelValue": m[8] || (m[8] = (z) => p.time_range = z),
            class: "mt-1",
            options: h
          }, null, 8, ["modelValue"])
        ]),
        e("label", fg, [
          W(t(a(s)("admin.ops.systemLogs.startTime")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[9] || (m[9] = (z) => p.start_time = z),
            type: "datetime-local",
            class: "input mt-1"
          }, null, 512), [
            [ue, p.start_time]
          ])
        ]),
        e("label", yg, [
          W(t(a(s)("admin.ops.systemLogs.endTime")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[10] || (m[10] = (z) => p.end_time = z),
            type: "datetime-local",
            class: "input mt-1"
          }, null, 512), [
            [ue, p.end_time]
          ])
        ]),
        e("label", hg, [
          W(t(a(s)("admin.ops.systemLogs.level")) + " ", 1),
          B(xe, {
            modelValue: p.level,
            "onUpdate:modelValue": m[11] || (m[11] = (z) => p.level = z),
            class: "mt-1",
            options: ee.value
          }, null, 8, ["modelValue", "options"])
        ]),
        e("label", bg, [
          W(t(a(s)("admin.ops.systemLogs.component")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[12] || (m[12] = (z) => p.component = z),
            type: "text",
            class: "input mt-1",
            placeholder: a(s)("admin.ops.systemLogs.componentPlaceholder")
          }, null, 8, kg), [
            [ue, p.component]
          ])
        ]),
        e("label", $g, [
          W(t(a(s)("admin.ops.systemLogs.host")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[13] || (m[13] = (z) => p.host = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ue, p.host]
          ])
        ]),
        e("label", wg, [
          m[22] || (m[22] = W(" request_id ", -1)),
          oe(e("input", {
            "onUpdate:modelValue": m[14] || (m[14] = (z) => p.request_id = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ue, p.request_id]
          ])
        ]),
        e("label", Cg, [
          m[23] || (m[23] = W(" client_request_id ", -1)),
          oe(e("input", {
            "onUpdate:modelValue": m[15] || (m[15] = (z) => p.client_request_id = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ue, p.client_request_id]
          ])
        ]),
        e("label", Sg, [
          m[24] || (m[24] = W(" user_id ", -1)),
          oe(e("input", {
            "onUpdate:modelValue": m[16] || (m[16] = (z) => p.user_id = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ue, p.user_id]
          ])
        ]),
        e("label", Rg, [
          W(t(a(s)("admin.ops.systemLogs.keyId")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[17] || (m[17] = (z) => p.api_key_id = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ue, p.api_key_id]
          ])
        ]),
        e("label", Tg, [
          m[25] || (m[25] = W(" account_id ", -1)),
          oe(e("input", {
            "onUpdate:modelValue": m[18] || (m[18] = (z) => p.account_id = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ue, p.account_id]
          ])
        ]),
        e("label", Dg, [
          W(t(a(s)("admin.ops.systemLogs.platform")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[19] || (m[19] = (z) => p.platform = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ue, p.platform]
          ])
        ]),
        e("label", Eg, [
          W(t(a(s)("admin.ops.systemLogs.model")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[20] || (m[20] = (z) => p.model = z),
            type: "text",
            class: "input mt-1"
          }, null, 512), [
            [ue, p.model]
          ])
        ]),
        e("label", qg, [
          W(t(a(s)("admin.ops.systemLogs.keyword")) + " ", 1),
          oe(e("input", {
            "onUpdate:modelValue": m[21] || (m[21] = (z) => p.q = z),
            type: "text",
            class: "input mt-1",
            placeholder: a(s)("admin.ops.systemLogs.keywordPlaceholder")
          }, null, 8, Lg), [
            [ue, p.q]
          ])
        ])
      ]),
      e("div", zg, [
        e("button", {
          type: "button",
          class: "btn btn-primary btn-sm",
          onClick: pe
        }, t(a(s)("admin.ops.systemLogs.search")), 1),
        e("button", {
          type: "button",
          class: "btn btn-secondary btn-sm",
          onClick: F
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
      e("div", Mg, [
        M.value ? (n(), i("div", Ag, t(a(s)("common.loading")), 1)) : G.value ? a(b) ? (n(), i("div", Ug, [
          e("table", Ng, [
            e("thead", Hg, [
              e("tr", null, [
                e("th", Bg, t(a(s)("admin.ops.systemLogs.time")), 1),
                e("th", Gg, t(a(s)("admin.ops.systemLogs.host")), 1),
                e("th", Qg, t(a(s)("admin.ops.systemLogs.level")), 1),
                e("th", Wg, t(a(s)("admin.ops.systemLogs.logDetails")), 1)
              ])
            ]),
            e("tbody", Kg, [
              (n(!0), i(ie, null, ge(R.value, (z) => (n(), i("tr", {
                key: z.id,
                class: "align-top"
              }, [
                e("td", Jg, t(te(z.created_at)), 1),
                e("td", Zg, [
                  e("span", {
                    class: "block truncate",
                    title: z.host || "-"
                  }, t(z.host || "-"), 9, Yg)
                ]),
                e("td", Xg, [
                  e("span", {
                    class: J(["inline-flex rounded-full px-2 py-0.5 font-semibold", ce(z.level)])
                  }, t(z.level), 3)
                ]),
                e("td", ex, t(me(z)), 1)
              ]))), 128))
            ])
          ])
        ])) : (n(), i("div", Vg, [
          (n(!0), i(ie, null, ge(R.value, (z) => (n(), i("div", {
            key: z.id,
            class: "space-y-1.5 p-3"
          }, [
            e("div", Fg, [
              e("span", {
                class: J(["inline-flex rounded-full px-2 py-0.5 text-xs font-semibold", ce(z.level)])
              }, t(z.level), 3),
              e("span", Og, t(te(z.created_at)), 1)
            ]),
            z.host ? (n(), i("div", {
              key: 0,
              class: "truncate text-xs text-gray-500 dark:text-gray-400",
              title: z.host
            }, t(z.host), 9, jg)) : q("", !0),
            e("div", Pg, t(me(z)), 1)
          ]))), 128))
        ])) : (n(), i("div", Ig, t(a(s)("admin.ops.systemLogs.empty")), 1)),
        B(Yt, {
          total: y.value,
          page: w.value,
          "page-size": D.value,
          "onUpdate:page": N,
          "onUpdate:pageSize": X
        }, null, 8, ["total", "page", "page-size"])
      ])
    ]));
  }
}), sx = 1e3;
let Ht = null;
async function ds(f = !1) {
  if (!f && Ht) return Ht;
  const o = /* @__PURE__ */ new Map();
  let s = 1, b = Number.POSITIVE_INFINITY;
  for (; o.size < b; ) {
    const r = await zs.list(s, sx, {
      lite: "1",
      include_scheduler_score: "0"
    });
    b = r.total || 0;
    const M = r.items || [];
    if (M.length === 0) break;
    for (const R of M) o.set(R.id, R.name);
    s++;
  }
  return Ht = o, o;
}
const ax = { class: "flex h-full min-h-0 flex-col" }, rx = { class: "mb-4 flex flex-shrink-0 items-center justify-between" }, ox = { class: "text-xs text-gray-500 dark:text-gray-400" }, nx = {
  key: 0,
  class: "flex flex-1 items-center justify-center py-16"
}, lx = { class: "flex flex-col items-center gap-3" }, ix = { class: "text-sm font-medium text-gray-500 dark:text-gray-400" }, dx = {
  key: 1,
  class: "flex min-h-0 flex-1 flex-col"
}, ux = {
  key: 0,
  class: "rounded-xl border border-dashed border-gray-200 p-10 text-center dark:border-dark-700"
}, cx = { class: "text-sm font-medium text-gray-600 dark:text-gray-300" }, px = { class: "mt-1 text-xs text-gray-400" }, mx = {
  key: 1,
  class: "flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-gray-200 dark:border-dark-700"
}, gx = { class: "min-h-0 flex-1 overflow-auto" }, xx = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-dark-800"
}, vx = { class: "flex flex-wrap items-center gap-2" }, _x = { class: "text-xs font-medium text-gray-700 dark:text-gray-200" }, fx = { class: "ml-auto text-[11px] text-gray-500 dark:text-gray-400" }, yx = { class: "break-all text-xs text-gray-600 dark:text-gray-300" }, hx = ["title"], bx = { class: "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-600 dark:text-gray-300" }, kx = {
  key: 1,
  class: "flex items-center gap-2"
}, $x = ["title"], wx = ["onClick"], Cx = ["onClick"], Sx = {
  key: 1,
  class: "min-w-full divide-y divide-gray-200 dark:divide-dark-700"
}, Rx = { class: "sticky top-0 z-10 bg-gray-50 dark:bg-dark-900" }, Tx = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Dx = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Ex = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, qx = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Lx = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, zx = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Mx = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Ax = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Ix = { class: "px-4 py-3 text-right text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Vx = { class: "divide-y divide-gray-200 bg-white dark:divide-dark-700 dark:bg-dark-800" }, Fx = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-600 dark:text-gray-300" }, Ox = { class: "whitespace-nowrap px-4 py-3" }, jx = { class: "whitespace-nowrap px-4 py-3 text-xs font-medium text-gray-700 dark:text-gray-200" }, Px = ["title"], Ux = ["title"], Nx = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-600 dark:text-gray-300" }, Hx = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-600 dark:text-gray-300" }, Bx = { class: "px-4 py-3" }, Gx = {
  key: 0,
  class: "flex items-center gap-2"
}, Qx = ["title"], Wx = ["onClick"], Kx = {
  key: 1,
  class: "text-xs text-gray-400"
}, Jx = { class: "whitespace-nowrap px-4 py-3 text-right" }, Zx = ["onClick"], Yx = {
  key: 1,
  class: "text-xs text-gray-400"
}, Xx = /* @__PURE__ */ ye({
  __name: "OpsRequestDetailsModal",
  props: {
    modelValue: { type: Boolean },
    timeRange: {},
    preset: {},
    platform: {},
    groupId: {}
  },
  emits: ["update:modelValue", "openErrorDetail"],
  setup(f, { emit: o }) {
    const s = f, b = o, { t: r } = be(), M = lt(), { copyToClipboard: R } = ms(), y = Et("(min-width: 768px)"), w = C(!1), D = C([]), c = C(0), v = C(1), U = C(10), O = C(/* @__PURE__ */ new Map()), p = () => b("update:modelValue", !1), k = x(() => s.preset.sort === "ttft_desc"), L = x(() => r(k.value ? "admin.ops.ttftLabel" : "admin.ops.requestDetails.table.duration"));
    function h(E) {
      const S = k.value ? E.first_token_ms : E.duration_ms;
      return typeof S == "number" ? `${S} ms` : "-";
    }
    const ee = x(() => {
      const E = Gt(s.timeRange);
      return E >= 60 ? r("admin.ops.requestDetails.rangeHours", { n: Math.round(E / 60) }) : r("admin.ops.requestDetails.rangeMinutes", { n: E });
    });
    function ce() {
      const E = Gt(s.timeRange), S = /* @__PURE__ */ new Date();
      return {
        start_time: new Date(S.getTime() - E * 60 * 1e3).toISOString(),
        end_time: S.toISOString()
      };
    }
    const te = async () => {
      if (s.modelValue) {
        w.value = !0;
        try {
          const E = {
            ...ce(),
            page: v.value,
            page_size: U.value,
            kind: s.preset.kind ?? "all",
            sort: s.preset.sort ?? "created_at_desc"
          }, S = (s.platform || "").trim();
          S && (E.platform = S), typeof s.groupId == "number" && s.groupId > 0 && (E.group_id = s.groupId), typeof s.preset.min_duration_ms == "number" && (E.min_duration_ms = s.preset.min_duration_ms), typeof s.preset.max_duration_ms == "number" && (E.max_duration_ms = s.preset.max_duration_ms);
          const j = await re.listRequestDetails(E);
          D.value = j.items || [], c.value = j.total || 0, _();
        } catch (E) {
          console.error("[OpsRequestDetailsModal] Failed to fetch request details", E), M.showError((E == null ? void 0 : E.message) || r("admin.ops.requestDetails.failedToLoad")), D.value = [], c.value = 0;
        } finally {
          w.value = !1;
        }
      }
    };
    _e(
      () => s.modelValue,
      (E) => {
        E && (v.value = 1, U.value = 10, te());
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
    function Z(E) {
      v.value = E, te();
    }
    function me(E) {
      U.value = E, v.value = 1, te();
    }
    async function Q(E) {
      await R(E, r("admin.ops.requestDetails.requestIdCopied")) || M.showWarning(r("admin.ops.requestDetails.copyFailed"));
    }
    function T(E) {
      E && (p(), b("openErrorDetail", E));
    }
    const u = (E) => E === "error" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300" : "bg-zo-signal-100 text-zo-signal-700 dark:bg-zo-signal-900/30 dark:text-zo-signal-300";
    async function _() {
      const E = D.value.map((S) => S.account_id).filter((S) => typeof S == "number" && S > 0);
      if (E.length !== 0)
        try {
          let S = await ds();
          E.some((j) => !S.has(j)) && (S = await ds(!0)), O.value = S;
        } catch (S) {
          console.warn("[OpsRequestDetailsModal] Failed to load account names", S);
        }
    }
    function V(E) {
      const S = E.account_id;
      return typeof S != "number" || S <= 0 ? "-" : O.value.get(S) || `#${S}`;
    }
    return (E, S) => (n(), le(st, {
      show: f.modelValue,
      title: s.preset.title || a(r)("admin.ops.requestDetails.title"),
      width: "full",
      onClose: p
    }, {
      default: ve(() => [
        e("div", ax, [
          e("div", rx, [
            e("div", ox, t(a(r)("admin.ops.requestDetails.rangeLabel", { range: ee.value })), 1),
            e("button", {
              type: "button",
              class: "btn btn-secondary btn-sm",
              onClick: te
            }, t(a(r)("common.refresh")), 1)
          ]),
          w.value ? (n(), i("div", nx, [
            e("div", lx, [
              S[0] || (S[0] = e("svg", {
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
              e("span", ix, t(a(r)("common.loading")), 1)
            ])
          ])) : (n(), i("div", dx, [
            D.value.length === 0 ? (n(), i("div", ux, [
              e("div", cx, t(a(r)("admin.ops.requestDetails.empty")), 1),
              e("div", px, t(a(r)("admin.ops.requestDetails.emptyHint")), 1)
            ])) : (n(), i("div", mx, [
              e("div", gx, [
                a(y) ? (n(), i("table", Sx, [
                  e("thead", Rx, [
                    e("tr", null, [
                      e("th", Tx, t(a(r)("admin.ops.requestDetails.table.time")), 1),
                      e("th", Dx, t(a(r)("admin.ops.requestDetails.table.kind")), 1),
                      e("th", Ex, t(a(r)("admin.ops.requestDetails.table.platform")), 1),
                      e("th", qx, t(a(r)("admin.ops.requestDetails.table.model")), 1),
                      e("th", Lx, t(a(r)("admin.ops.requestDetails.table.account")), 1),
                      e("th", zx, t(L.value), 1),
                      e("th", Mx, t(a(r)("admin.ops.requestDetails.table.status")), 1),
                      e("th", Ax, t(a(r)("admin.ops.requestDetails.table.requestId")), 1),
                      e("th", Ix, t(a(r)("admin.ops.requestDetails.table.actions")), 1)
                    ])
                  ]),
                  e("tbody", Vx, [
                    (n(!0), i(ie, null, ge(D.value, (j, F) => (n(), i("tr", {
                      key: F,
                      class: "hover:bg-gray-50 dark:hover:bg-dark-700/50"
                    }, [
                      e("td", Fx, t(a(Ke)(j.created_at)), 1),
                      e("td", Ox, [
                        e("span", {
                          class: J(["rounded-full px-2 py-1 text-[10px] font-bold", u(j.kind)])
                        }, t(j.kind === "error" ? a(r)("admin.ops.requestDetails.kind.error") : a(r)("admin.ops.requestDetails.kind.success")), 3)
                      ]),
                      e("td", jx, t((j.platform || "unknown").toUpperCase()), 1),
                      e("td", {
                        class: "max-w-[240px] truncate px-4 py-3 text-xs text-gray-600 dark:text-gray-300",
                        title: j.model || ""
                      }, t(j.model || "-"), 9, Px),
                      e("td", {
                        class: "max-w-[180px] truncate px-4 py-3 text-xs text-gray-600 dark:text-gray-300",
                        title: V(j)
                      }, t(V(j)), 9, Ux),
                      e("td", Nx, t(h(j)), 1),
                      e("td", Hx, t(j.status_code ?? "-"), 1),
                      e("td", Bx, [
                        j.request_id ? (n(), i("div", Gx, [
                          e("span", {
                            class: "max-w-[220px] truncate font-mono text-[11px] text-gray-700 dark:text-gray-200",
                            title: j.request_id
                          }, t(j.request_id), 9, Qx),
                          e("button", {
                            class: "rounded-md bg-gray-100 px-2 py-1 text-[10px] font-bold text-gray-600 hover:bg-gray-200 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
                            onClick: (N) => Q(j.request_id)
                          }, t(a(r)("admin.ops.requestDetails.copy")), 9, Wx)
                        ])) : (n(), i("span", Kx, "-"))
                      ]),
                      e("td", Jx, [
                        j.kind === "error" && j.error_id ? (n(), i("button", {
                          key: 0,
                          class: "rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-300 dark:hover:bg-red-900/30",
                          onClick: (N) => T(j.error_id)
                        }, t(a(r)("admin.ops.requestDetails.viewError")), 9, Zx)) : (n(), i("span", Yx, "-"))
                      ])
                    ]))), 128))
                  ])
                ])) : (n(), i("div", xx, [
                  (n(!0), i(ie, null, ge(D.value, (j, F) => (n(), i("div", {
                    key: F,
                    class: "space-y-2 p-4"
                  }, [
                    e("div", vx, [
                      e("span", {
                        class: J(["rounded-full px-2 py-1 text-[10px] font-bold", u(j.kind)])
                      }, t(j.kind === "error" ? a(r)("admin.ops.requestDetails.kind.error") : a(r)("admin.ops.requestDetails.kind.success")), 3),
                      e("span", _x, t((j.platform || "unknown").toUpperCase()), 1),
                      e("span", fx, t(a(Ke)(j.created_at)), 1)
                    ]),
                    e("div", yx, t(j.model || "-"), 1),
                    typeof j.account_id == "number" && j.account_id > 0 ? (n(), i("div", {
                      key: 0,
                      class: "break-all text-xs text-gray-500 dark:text-gray-400",
                      title: V(j)
                    }, t(a(r)("admin.ops.requestDetails.table.account")) + ": " + t(V(j)), 9, hx)) : q("", !0),
                    e("div", bx, [
                      e("span", null, t(L.value) + ": " + t(h(j)), 1),
                      e("span", null, t(j.status_code ?? "-"), 1)
                    ]),
                    j.request_id ? (n(), i("div", kx, [
                      e("span", {
                        class: "min-w-0 flex-1 truncate font-mono text-[11px] text-gray-700 dark:text-gray-200",
                        title: j.request_id
                      }, t(j.request_id), 9, $x),
                      e("button", {
                        class: "shrink-0 rounded-md bg-gray-100 px-2 py-1 text-[10px] font-bold text-gray-600 hover:bg-gray-200 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
                        onClick: (N) => Q(j.request_id)
                      }, t(a(r)("admin.ops.requestDetails.copy")), 9, wx)
                    ])) : q("", !0),
                    j.kind === "error" && j.error_id ? (n(), i("button", {
                      key: 2,
                      class: "w-full rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-300 dark:hover:bg-red-900/30",
                      onClick: (N) => T(j.error_id)
                    }, t(a(r)("admin.ops.requestDetails.viewError")), 9, Cx)) : q("", !0)
                  ]))), 128))
                ]))
              ]),
              B(Yt, {
                total: c.value,
                page: v.value,
                "page-size": U.value,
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
}), ev = {
  key: 0,
  class: "py-10 text-center text-sm text-gray-500"
}, tv = {
  key: 1,
  class: "space-y-6"
}, sv = {
  key: 0,
  class: "rounded-lg border border-zo-alert-200 bg-zo-alert-50 p-3 text-xs text-zo-alert-800 dark:border-zo-alert-900/50 dark:bg-zo-alert-900/20 dark:text-zo-alert-200"
}, av = { class: "font-bold" }, rv = { class: "mt-1 list-disc space-y-1 pl-4" }, ov = { class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-700/50" }, nv = { class: "mb-3 text-sm font-semibold text-gray-900 dark:text-white" }, lv = { class: "input-label" }, iv = { class: "mt-1 text-xs text-gray-500" }, dv = { class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-700/50" }, uv = { class: "mb-3 text-sm font-semibold text-gray-900 dark:text-white" }, cv = { class: "space-y-4" }, pv = { class: "flex items-center justify-between" }, mv = { class: "font-medium text-gray-900 dark:text-white" }, gv = { key: 0 }, xv = { class: "input-label" }, vv = { class: "flex gap-2" }, _v = ["placeholder"], fv = { class: "mt-2 flex flex-wrap gap-2" }, yv = ["onClick"], hv = { class: "mt-2 text-xs text-gray-500 dark:text-gray-400" }, bv = { key: 1 }, kv = { class: "input-label" }, $v = { class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-700/50" }, wv = { class: "mb-3 text-sm font-semibold text-gray-900 dark:text-white" }, Cv = { class: "space-y-4" }, Sv = { class: "flex items-center justify-between" }, Rv = { class: "font-medium text-gray-900 dark:text-white" }, Tv = { key: 0 }, Dv = { class: "input-label" }, Ev = { class: "flex gap-2" }, qv = ["placeholder"], Lv = { class: "mt-2 flex flex-wrap gap-2" }, zv = ["onClick"], Mv = { class: "mt-2 text-xs text-gray-500 dark:text-gray-400" }, Av = {
  key: 1,
  class: "grid grid-cols-1 gap-4 md:grid-cols-2"
}, Iv = { class: "flex items-center justify-between" }, Vv = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Fv = { key: 0 }, Ov = { class: "flex items-center justify-between" }, jv = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Pv = { key: 1 }, Uv = { class: "rounded-2xl bg-gray-50 p-4 dark:bg-dark-700/50" }, Nv = { class: "mb-3 text-sm font-semibold text-gray-900 dark:text-white" }, Hv = { class: "mb-4 text-xs text-gray-500 dark:text-gray-400" }, Bv = { class: "space-y-4" }, Gv = { class: "input-label" }, Qv = { class: "mt-1 text-xs text-gray-500" }, Wv = { class: "input-label" }, Kv = { class: "mt-1 text-xs text-gray-500" }, Jv = { class: "input-label" }, Zv = { class: "mt-1 text-xs text-gray-500" }, Yv = { class: "input-label" }, Xv = { class: "mt-1 text-xs text-gray-500" }, e_ = { class: "rounded-2xl bg-gray-50 dark:bg-dark-700/50" }, t_ = { class: "cursor-pointer p-4 text-sm font-semibold text-gray-900 dark:text-white" }, s_ = { class: "space-y-4 px-4 pb-4" }, a_ = { class: "space-y-3" }, r_ = { class: "text-xs font-semibold text-gray-700 dark:text-gray-300" }, o_ = { class: "flex items-center justify-between" }, n_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, l_ = { key: 0 }, i_ = { class: "input-label" }, d_ = { class: "mt-1 text-xs text-gray-500" }, u_ = { class: "grid grid-cols-1 gap-4 md:grid-cols-3" }, c_ = { class: "input-label" }, p_ = { class: "input-label" }, m_ = { class: "input-label" }, g_ = { class: "text-xs text-gray-500" }, x_ = { class: "space-y-3" }, v_ = { class: "text-xs font-semibold text-gray-700 dark:text-gray-300" }, __ = { class: "flex items-center justify-between" }, f_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, y_ = { class: "mt-1 text-xs text-gray-500" }, h_ = { class: "space-y-3" }, b_ = { class: "text-xs font-semibold text-gray-700 dark:text-gray-300" }, k_ = { class: "text-xs text-gray-500" }, $_ = { class: "grid grid-cols-1 gap-4 md:grid-cols-2" }, w_ = { class: "input-label" }, C_ = { class: "input-label" }, S_ = { class: "text-xs text-gray-500" }, R_ = { class: "space-y-3" }, T_ = { class: "text-xs font-semibold text-gray-700 dark:text-gray-300" }, D_ = { class: "flex items-center justify-between" }, E_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, q_ = { class: "mt-1 text-xs text-gray-500" }, L_ = { class: "flex items-center justify-between" }, z_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, M_ = { class: "mt-1 text-xs text-gray-500" }, A_ = { class: "flex items-center justify-between" }, I_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, V_ = { class: "mt-1 text-xs text-gray-500" }, F_ = { class: "flex items-center justify-between" }, O_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, j_ = { class: "mt-1 text-xs text-gray-500" }, P_ = { class: "space-y-3" }, U_ = { class: "text-xs font-semibold text-gray-700 dark:text-gray-300" }, N_ = { class: "flex items-center justify-between" }, H_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, B_ = { class: "mt-1 text-xs text-gray-500" }, G_ = { key: 0 }, Q_ = { class: "input-label" }, W_ = { class: "space-y-3" }, K_ = { class: "text-xs font-semibold text-gray-700 dark:text-gray-300" }, J_ = { class: "flex items-center justify-between" }, Z_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Y_ = { class: "mt-1 text-xs text-gray-500" }, X_ = { class: "flex items-center justify-between" }, ef = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, tf = { class: "mt-1 text-xs text-gray-500" }, sf = { class: "flex justify-end gap-2" }, af = ["disabled"], rf = /* @__PURE__ */ ye({
  __name: "OpsSettingsDialog",
  props: {
    show: { type: Boolean }
  },
  emits: ["close", "saved"],
  setup(f, { emit: o }) {
    const { t: s } = be(), b = lt(), r = f, M = o, R = C(!1), y = C(!1), w = C(!1), D = C(null), c = C(null), v = C(null), U = C({
      sla_percent_min: 99.5,
      ttft_p99_ms_max: 500,
      request_error_rate_percent_max: 5,
      upstream_error_rate_percent_max: 5
    });
    async function O() {
      var T, u;
      y.value = !1, R.value = !0;
      try {
        const [_, V, E, S] = await Promise.all([
          re.getAlertRuntimeSettings(),
          re.getEmailNotificationConfig(),
          re.getAdvancedSettings(),
          re.getMetricThresholds()
        ]);
        D.value = _, c.value = V, v.value = E, v.value && !v.value.openai_account_quota_auto_pause && (v.value.openai_account_quota_auto_pause = { default_threshold_5h: 0, default_threshold_7d: 0 }), S && Object.keys(S).length > 0 && (U.value = {
          sla_percent_min: S.sla_percent_min ?? 99.5,
          ttft_p99_ms_max: S.ttft_p99_ms_max ?? 500,
          request_error_rate_percent_max: S.request_error_rate_percent_max ?? 5,
          upstream_error_rate_percent_max: S.upstream_error_rate_percent_max ?? 5
        }), y.value = !0;
      } catch (_) {
        console.error("[OpsSettingsDialog] Failed to load settings", _), b.showError(((u = (T = _ == null ? void 0 : _.response) == null ? void 0 : T.data) == null ? void 0 : u.detail) || s("admin.ops.settings.loadFailed"));
      } finally {
        R.value = !1;
      }
    }
    _e(() => r.show, (T) => {
      T && O();
    });
    const p = C(""), k = C(""), L = x(() => bs(s));
    function h(T) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(T);
    }
    function ee(T) {
      if (!c.value) return;
      const u = (T === "alert" ? p.value : k.value).trim();
      if (!u) return;
      if (!h(u)) {
        b.showError(s("common.invalidEmail"));
        return;
      }
      const _ = u.toLowerCase(), V = T === "alert" ? c.value.alert.recipients : c.value.report.recipients;
      V.includes(_) || V.push(_), T === "alert" ? p.value = "" : k.value = "";
    }
    function ce(T, u) {
      if (!c.value) return;
      const _ = T === "alert" ? c.value.alert.recipients : c.value.report.recipients, V = _.indexOf(u);
      V >= 0 && _.splice(V, 1);
    }
    const te = x({
      get() {
        var u, _;
        const T = (_ = (u = v.value) == null ? void 0 : u.openai_account_quota_auto_pause) == null ? void 0 : _.default_threshold_5h;
        return T && T > 0 ? Math.round(T * 1e3) / 10 : null;
      },
      set(T) {
        var u;
        (u = v.value) != null && u.openai_account_quota_auto_pause && (v.value.openai_account_quota_auto_pause.default_threshold_5h = T != null && T > 0 ? T / 100 : 0);
      }
    }), Z = x({
      get() {
        var u, _;
        const T = (_ = (u = v.value) == null ? void 0 : u.openai_account_quota_auto_pause) == null ? void 0 : _.default_threshold_7d;
        return T && T > 0 ? Math.round(T * 1e3) / 10 : null;
      },
      set(T) {
        var u;
        (u = v.value) != null && u.openai_account_quota_auto_pause && (v.value.openai_account_quota_auto_pause.default_threshold_7d = T != null && T > 0 ? T / 100 : 0);
      }
    }), me = x(() => {
      const T = [];
      if (D.value) {
        const u = D.value.evaluation_interval_seconds;
        (!Number.isFinite(u) || u < 1 || u > 86400) && T.push(s("admin.ops.runtime.validation.evalIntervalRange"));
      }
      if (v.value) {
        const { error_log_retention_days: u, minute_metrics_retention_days: _, hourly_metrics_retention_days: V } = v.value.data_retention;
        (u < 0 || u > 365) && T.push(s("admin.ops.settings.validation.retentionDaysRange")), (_ < 0 || _ > 365) && T.push(s("admin.ops.settings.validation.retentionDaysRange")), (V < 0 || V > 365) && T.push(s("admin.ops.settings.validation.retentionDaysRange"));
        const { default_threshold_5h: E, default_threshold_7d: S } = v.value.openai_account_quota_auto_pause;
        (E < 0 || E > 1 || S < 0 || S > 1) && T.push(s("admin.ops.settings.validation.openaiQuotaAutoPauseRange"));
      }
      return U.value.sla_percent_min != null && (U.value.sla_percent_min < 0 || U.value.sla_percent_min > 100) && T.push(s("admin.ops.settings.validation.slaMinPercentRange")), U.value.ttft_p99_ms_max != null && U.value.ttft_p99_ms_max < 0 && T.push(s("admin.ops.settings.validation.ttftP99MaxRange")), U.value.request_error_rate_percent_max != null && (U.value.request_error_rate_percent_max < 0 || U.value.request_error_rate_percent_max > 100) && T.push(s("admin.ops.settings.validation.requestErrorRateMaxRange")), U.value.upstream_error_rate_percent_max != null && (U.value.upstream_error_rate_percent_max < 0 || U.value.upstream_error_rate_percent_max > 100) && T.push(s("admin.ops.settings.validation.upstreamErrorRateMaxRange")), { valid: T.length === 0, errors: T };
    });
    async function Q() {
      var T, u, _, V;
      if (!(R.value || !y.value || w.value)) {
        if (!me.value.valid) {
          b.showError(me.value.errors[0]);
          return;
        }
        w.value = !0;
        try {
          c.value && (c.value.alert.enabled && c.value.alert.recipients.length === 0 && (c.value.alert.enabled = !1), c.value.report.enabled && c.value.report.recipients.length === 0 && (c.value.report.enabled = !1)), await Promise.all([
            D.value ? re.updateAlertRuntimeSettings(D.value) : Promise.resolve(),
            c.value ? re.updateEmailNotificationConfig(c.value) : Promise.resolve(),
            v.value ? re.updateAdvancedSettings(v.value) : Promise.resolve(),
            re.updateMetricThresholds(U.value)
          ]), b.showSuccess(s("admin.ops.settings.saveSuccess")), M("saved"), M("close");
        } catch (E) {
          console.error("[OpsSettingsDialog] Failed to save settings", E), b.showError(((u = (T = E == null ? void 0 : E.response) == null ? void 0 : T.data) == null ? void 0 : u.message) || ((V = (_ = E == null ? void 0 : E.response) == null ? void 0 : _.data) == null ? void 0 : V.detail) || s("admin.ops.settings.saveFailed"));
        } finally {
          w.value = !1;
        }
      }
    }
    return (T, u) => (n(), le(st, {
      show: f.show,
      title: a(s)("admin.ops.settings.title"),
      width: "extra-wide",
      onClose: u[35] || (u[35] = (_) => M("close"))
    }, {
      footer: ve(() => [
        e("div", sf, [
          e("button", {
            class: "btn btn-secondary",
            onClick: u[34] || (u[34] = (_) => M("close"))
          }, t(a(s)("common.cancel")), 1),
          e("button", {
            class: "btn btn-primary",
            disabled: R.value || !y.value || w.value || !me.value.valid,
            onClick: Q
          }, t(w.value ? a(s)("common.saving") : a(s)("common.save")), 9, af)
        ])
      ]),
      default: ve(() => [
        R.value ? (n(), i("div", ev, t(a(s)("common.loading")), 1)) : D.value && c.value && v.value ? (n(), i("div", tv, [
          me.value.valid ? q("", !0) : (n(), i("div", sv, [
            e("div", av, t(a(s)("admin.ops.settings.validation.title")), 1),
            e("ul", rv, [
              (n(!0), i(ie, null, ge(me.value.errors, (_) => (n(), i("li", { key: _ }, t(_), 1))), 128))
            ])
          ])),
          e("div", ov, [
            e("h4", nv, t(a(s)("admin.ops.settings.dataCollection")), 1),
            e("div", null, [
              e("label", lv, t(a(s)("admin.ops.settings.evaluationInterval")), 1),
              oe(e("input", {
                "onUpdate:modelValue": u[0] || (u[0] = (_) => D.value.evaluation_interval_seconds = _),
                type: "number",
                min: "1",
                max: "86400",
                class: "input"
              }, null, 512), [
                [
                  ue,
                  D.value.evaluation_interval_seconds,
                  void 0,
                  { number: !0 }
                ]
              ]),
              e("p", iv, t(a(s)("admin.ops.settings.evaluationIntervalHint")), 1)
            ])
          ]),
          e("div", dv, [
            e("h4", uv, t(a(s)("admin.ops.settings.alertConfig")), 1),
            e("div", cv, [
              e("div", pv, [
                e("div", null, [
                  e("label", mv, t(a(s)("admin.ops.settings.enableAlert")), 1)
                ]),
                B(Le, {
                  modelValue: c.value.alert.enabled,
                  "onUpdate:modelValue": u[1] || (u[1] = (_) => c.value.alert.enabled = _)
                }, null, 8, ["modelValue"])
              ]),
              c.value.alert.enabled ? (n(), i("div", gv, [
                e("label", xv, t(a(s)("admin.ops.settings.alertRecipients")), 1),
                e("div", vv, [
                  oe(e("input", {
                    "onUpdate:modelValue": u[2] || (u[2] = (_) => p.value = _),
                    type: "email",
                    class: "input",
                    placeholder: a(s)("admin.ops.settings.emailPlaceholder"),
                    onKeydown: u[3] || (u[3] = ss($t((_) => ee("alert"), ["prevent"]), ["enter"]))
                  }, null, 40, _v), [
                    [ue, p.value]
                  ]),
                  e("button", {
                    class: "btn btn-secondary whitespace-nowrap",
                    type: "button",
                    onClick: u[4] || (u[4] = (_) => ee("alert"))
                  }, t(a(s)("common.add")), 1)
                ]),
                e("div", fv, [
                  (n(!0), i(ie, null, ge(c.value.alert.recipients, (_) => (n(), i("span", {
                    key: _,
                    class: "inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:bg-dark-700 dark:text-dark-300"
                  }, [
                    W(t(_) + " ", 1),
                    e("button", {
                      type: "button",
                      class: "text-gray-500 hover:text-gray-900 dark:text-dark-400 dark:hover:text-white",
                      onClick: (V) => ce("alert", _)
                    }, "×", 8, yv)
                  ]))), 128))
                ]),
                e("p", hv, t(a(s)("admin.ops.settings.recipientsHint")), 1)
              ])) : q("", !0),
              c.value.alert.enabled ? (n(), i("div", bv, [
                e("label", kv, t(a(s)("admin.ops.settings.minSeverity")), 1),
                B(xe, {
                  modelValue: c.value.alert.min_severity,
                  "onUpdate:modelValue": u[5] || (u[5] = (_) => c.value.alert.min_severity = _),
                  options: L.value
                }, null, 8, ["modelValue", "options"])
              ])) : q("", !0)
            ])
          ]),
          e("div", $v, [
            e("h4", wv, t(a(s)("admin.ops.settings.reportConfig")), 1),
            e("div", Cv, [
              e("div", Sv, [
                e("div", null, [
                  e("label", Rv, t(a(s)("admin.ops.settings.enableReport")), 1)
                ]),
                B(Le, {
                  modelValue: c.value.report.enabled,
                  "onUpdate:modelValue": u[6] || (u[6] = (_) => c.value.report.enabled = _)
                }, null, 8, ["modelValue"])
              ]),
              c.value.report.enabled ? (n(), i("div", Tv, [
                e("label", Dv, t(a(s)("admin.ops.settings.reportRecipients")), 1),
                e("div", Ev, [
                  oe(e("input", {
                    "onUpdate:modelValue": u[7] || (u[7] = (_) => k.value = _),
                    type: "email",
                    class: "input",
                    placeholder: a(s)("admin.ops.settings.emailPlaceholder"),
                    onKeydown: u[8] || (u[8] = ss($t((_) => ee("report"), ["prevent"]), ["enter"]))
                  }, null, 40, qv), [
                    [ue, k.value]
                  ]),
                  e("button", {
                    class: "btn btn-secondary whitespace-nowrap",
                    type: "button",
                    onClick: u[9] || (u[9] = (_) => ee("report"))
                  }, t(a(s)("common.add")), 1)
                ]),
                e("div", Lv, [
                  (n(!0), i(ie, null, ge(c.value.report.recipients, (_) => (n(), i("span", {
                    key: _,
                    class: "inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:bg-dark-700 dark:text-dark-300"
                  }, [
                    W(t(_) + " ", 1),
                    e("button", {
                      type: "button",
                      class: "text-gray-500 hover:text-gray-900 dark:text-dark-400 dark:hover:text-white",
                      onClick: (V) => ce("report", _)
                    }, "×", 8, zv)
                  ]))), 128))
                ]),
                e("p", Mv, t(a(s)("admin.ops.settings.recipientsHint")), 1)
              ])) : q("", !0),
              c.value.report.enabled ? (n(), i("div", Av, [
                e("div", Iv, [
                  e("label", Vv, t(a(s)("admin.ops.settings.dailySummary")), 1),
                  B(Le, {
                    modelValue: c.value.report.daily_summary_enabled,
                    "onUpdate:modelValue": u[10] || (u[10] = (_) => c.value.report.daily_summary_enabled = _)
                  }, null, 8, ["modelValue"])
                ]),
                c.value.report.daily_summary_enabled ? (n(), i("div", Fv, [
                  oe(e("input", {
                    "onUpdate:modelValue": u[11] || (u[11] = (_) => c.value.report.daily_summary_schedule = _),
                    type: "text",
                    class: "input",
                    placeholder: "0 9 * * *"
                  }, null, 512), [
                    [ue, c.value.report.daily_summary_schedule]
                  ])
                ])) : q("", !0),
                e("div", Ov, [
                  e("label", jv, t(a(s)("admin.ops.settings.weeklySummary")), 1),
                  B(Le, {
                    modelValue: c.value.report.weekly_summary_enabled,
                    "onUpdate:modelValue": u[12] || (u[12] = (_) => c.value.report.weekly_summary_enabled = _)
                  }, null, 8, ["modelValue"])
                ]),
                c.value.report.weekly_summary_enabled ? (n(), i("div", Pv, [
                  oe(e("input", {
                    "onUpdate:modelValue": u[13] || (u[13] = (_) => c.value.report.weekly_summary_schedule = _),
                    type: "text",
                    class: "input",
                    placeholder: "0 9 * * 1"
                  }, null, 512), [
                    [ue, c.value.report.weekly_summary_schedule]
                  ])
                ])) : q("", !0)
              ])) : q("", !0)
            ])
          ]),
          e("div", Uv, [
            e("h4", Nv, t(a(s)("admin.ops.settings.metricThresholds")), 1),
            e("p", Hv, t(a(s)("admin.ops.settings.metricThresholdsHint")), 1),
            e("div", Bv, [
              e("div", null, [
                e("label", Gv, t(a(s)("admin.ops.settings.slaMinPercent")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": u[14] || (u[14] = (_) => U.value.sla_percent_min = _),
                  type: "number",
                  min: "0",
                  max: "100",
                  step: "0.1",
                  class: "input"
                }, null, 512), [
                  [
                    ue,
                    U.value.sla_percent_min,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                e("p", Qv, t(a(s)("admin.ops.settings.slaMinPercentHint")), 1)
              ]),
              e("div", null, [
                e("label", Wv, t(a(s)("admin.ops.settings.ttftP99MaxMs")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": u[15] || (u[15] = (_) => U.value.ttft_p99_ms_max = _),
                  type: "number",
                  min: "0",
                  step: "50",
                  class: "input"
                }, null, 512), [
                  [
                    ue,
                    U.value.ttft_p99_ms_max,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                e("p", Kv, t(a(s)("admin.ops.settings.ttftP99MaxMsHint")), 1)
              ]),
              e("div", null, [
                e("label", Jv, t(a(s)("admin.ops.settings.requestErrorRateMaxPercent")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": u[16] || (u[16] = (_) => U.value.request_error_rate_percent_max = _),
                  type: "number",
                  min: "0",
                  max: "100",
                  step: "0.1",
                  class: "input"
                }, null, 512), [
                  [
                    ue,
                    U.value.request_error_rate_percent_max,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                e("p", Zv, t(a(s)("admin.ops.settings.requestErrorRateMaxPercentHint")), 1)
              ]),
              e("div", null, [
                e("label", Yv, t(a(s)("admin.ops.settings.upstreamErrorRateMaxPercent")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": u[17] || (u[17] = (_) => U.value.upstream_error_rate_percent_max = _),
                  type: "number",
                  min: "0",
                  max: "100",
                  step: "0.1",
                  class: "input"
                }, null, 512), [
                  [
                    ue,
                    U.value.upstream_error_rate_percent_max,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                e("p", Xv, t(a(s)("admin.ops.settings.upstreamErrorRateMaxPercentHint")), 1)
              ])
            ])
          ]),
          e("details", e_, [
            e("summary", t_, t(a(s)("admin.ops.settings.advancedSettings")), 1),
            e("div", s_, [
              e("div", a_, [
                e("h5", r_, t(a(s)("admin.ops.settings.dataRetention")), 1),
                e("div", o_, [
                  e("label", n_, t(a(s)("admin.ops.settings.enableCleanup")), 1),
                  B(Le, {
                    modelValue: v.value.data_retention.cleanup_enabled,
                    "onUpdate:modelValue": u[18] || (u[18] = (_) => v.value.data_retention.cleanup_enabled = _)
                  }, null, 8, ["modelValue"])
                ]),
                v.value.data_retention.cleanup_enabled ? (n(), i("div", l_, [
                  e("label", i_, t(a(s)("admin.ops.settings.cleanupSchedule")), 1),
                  oe(e("input", {
                    "onUpdate:modelValue": u[19] || (u[19] = (_) => v.value.data_retention.cleanup_schedule = _),
                    type: "text",
                    class: "input",
                    placeholder: "0 2 * * *"
                  }, null, 512), [
                    [ue, v.value.data_retention.cleanup_schedule]
                  ]),
                  e("p", d_, t(a(s)("admin.ops.settings.cleanupScheduleHint")), 1)
                ])) : q("", !0),
                e("div", u_, [
                  e("div", null, [
                    e("label", c_, t(a(s)("admin.ops.settings.errorLogRetentionDays")), 1),
                    oe(e("input", {
                      "onUpdate:modelValue": u[20] || (u[20] = (_) => v.value.data_retention.error_log_retention_days = _),
                      type: "number",
                      min: "0",
                      max: "365",
                      class: "input"
                    }, null, 512), [
                      [
                        ue,
                        v.value.data_retention.error_log_retention_days,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  e("div", null, [
                    e("label", p_, t(a(s)("admin.ops.settings.minuteMetricsRetentionDays")), 1),
                    oe(e("input", {
                      "onUpdate:modelValue": u[21] || (u[21] = (_) => v.value.data_retention.minute_metrics_retention_days = _),
                      type: "number",
                      min: "0",
                      max: "365",
                      class: "input"
                    }, null, 512), [
                      [
                        ue,
                        v.value.data_retention.minute_metrics_retention_days,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  e("div", null, [
                    e("label", m_, t(a(s)("admin.ops.settings.hourlyMetricsRetentionDays")), 1),
                    oe(e("input", {
                      "onUpdate:modelValue": u[22] || (u[22] = (_) => v.value.data_retention.hourly_metrics_retention_days = _),
                      type: "number",
                      min: "0",
                      max: "365",
                      class: "input"
                    }, null, 512), [
                      [
                        ue,
                        v.value.data_retention.hourly_metrics_retention_days,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])
                ]),
                e("p", g_, t(a(s)("admin.ops.settings.retentionDaysHint")), 1)
              ]),
              e("div", x_, [
                e("h5", v_, t(a(s)("admin.ops.settings.aggregation")), 1),
                e("div", __, [
                  e("div", null, [
                    e("label", f_, t(a(s)("admin.ops.settings.enableAggregation")), 1),
                    e("p", y_, t(a(s)("admin.ops.settings.aggregationHint")), 1)
                  ]),
                  B(Le, {
                    modelValue: v.value.aggregation.aggregation_enabled,
                    "onUpdate:modelValue": u[23] || (u[23] = (_) => v.value.aggregation.aggregation_enabled = _)
                  }, null, 8, ["modelValue"])
                ])
              ]),
              e("div", h_, [
                e("h5", b_, t(a(s)("admin.ops.settings.openaiQuotaAutoPause")), 1),
                e("p", k_, t(a(s)("admin.ops.settings.openaiQuotaAutoPauseHint")), 1),
                e("div", $_, [
                  e("div", null, [
                    e("label", w_, t(a(s)("admin.ops.settings.openaiQuotaAutoPauseDefault5h")), 1),
                    oe(e("input", {
                      "onUpdate:modelValue": u[24] || (u[24] = (_) => te.value = _),
                      type: "number",
                      min: "0",
                      max: "100",
                      step: "0.1",
                      class: "input",
                      "data-testid": "ops-quota-auto-pause-5h"
                    }, null, 512), [
                      [
                        ue,
                        te.value,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  e("div", null, [
                    e("label", C_, t(a(s)("admin.ops.settings.openaiQuotaAutoPauseDefault7d")), 1),
                    oe(e("input", {
                      "onUpdate:modelValue": u[25] || (u[25] = (_) => Z.value = _),
                      type: "number",
                      min: "0",
                      max: "100",
                      step: "0.1",
                      class: "input",
                      "data-testid": "ops-quota-auto-pause-7d"
                    }, null, 512), [
                      [
                        ue,
                        Z.value,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])
                ]),
                e("p", S_, t(a(s)("admin.ops.settings.openaiQuotaAutoPauseThresholdHint")), 1)
              ]),
              e("div", R_, [
                e("h5", T_, t(a(s)("admin.ops.settings.errorFiltering")), 1),
                e("div", D_, [
                  e("div", null, [
                    e("label", E_, t(a(s)("admin.ops.settings.ignoreCountTokensErrors")), 1),
                    e("p", q_, t(a(s)("admin.ops.settings.ignoreCountTokensErrorsHint")), 1)
                  ]),
                  B(Le, {
                    modelValue: v.value.ignore_count_tokens_errors,
                    "onUpdate:modelValue": u[26] || (u[26] = (_) => v.value.ignore_count_tokens_errors = _)
                  }, null, 8, ["modelValue"])
                ]),
                e("div", L_, [
                  e("div", null, [
                    e("label", z_, t(a(s)("admin.ops.settings.ignoreContextCanceled")), 1),
                    e("p", M_, t(a(s)("admin.ops.settings.ignoreContextCanceledHint")), 1)
                  ]),
                  B(Le, {
                    modelValue: v.value.ignore_context_canceled,
                    "onUpdate:modelValue": u[27] || (u[27] = (_) => v.value.ignore_context_canceled = _)
                  }, null, 8, ["modelValue"])
                ]),
                e("div", A_, [
                  e("div", null, [
                    e("label", I_, t(a(s)("admin.ops.settings.ignoreNoAvailableAccounts")), 1),
                    e("p", V_, t(a(s)("admin.ops.settings.ignoreNoAvailableAccountsHint")), 1)
                  ]),
                  B(Le, {
                    modelValue: v.value.ignore_no_available_accounts,
                    "onUpdate:modelValue": u[28] || (u[28] = (_) => v.value.ignore_no_available_accounts = _)
                  }, null, 8, ["modelValue"])
                ]),
                e("div", F_, [
                  e("div", null, [
                    e("label", O_, t(a(s)("admin.ops.settings.ignoreInsufficientBalanceErrors")), 1),
                    e("p", j_, t(a(s)("admin.ops.settings.ignoreInsufficientBalanceErrorsHint")), 1)
                  ]),
                  B(Le, {
                    modelValue: v.value.ignore_insufficient_balance_errors,
                    "onUpdate:modelValue": u[29] || (u[29] = (_) => v.value.ignore_insufficient_balance_errors = _)
                  }, null, 8, ["modelValue"])
                ])
              ]),
              e("div", P_, [
                e("h5", U_, t(a(s)("admin.ops.settings.autoRefresh")), 1),
                e("div", N_, [
                  e("div", null, [
                    e("label", H_, t(a(s)("admin.ops.settings.enableAutoRefresh")), 1),
                    e("p", B_, t(a(s)("admin.ops.settings.enableAutoRefreshHint")), 1)
                  ]),
                  B(Le, {
                    modelValue: v.value.auto_refresh_enabled,
                    "onUpdate:modelValue": u[30] || (u[30] = (_) => v.value.auto_refresh_enabled = _)
                  }, null, 8, ["modelValue"])
                ]),
                v.value.auto_refresh_enabled ? (n(), i("div", G_, [
                  e("label", Q_, t(a(s)("admin.ops.settings.refreshInterval")), 1),
                  B(xe, {
                    modelValue: v.value.auto_refresh_interval_seconds,
                    "onUpdate:modelValue": u[31] || (u[31] = (_) => v.value.auto_refresh_interval_seconds = _),
                    options: [
                      { value: 15, label: a(s)("admin.ops.settings.refreshInterval15s") },
                      { value: 30, label: a(s)("admin.ops.settings.refreshInterval30s") },
                      { value: 60, label: a(s)("admin.ops.settings.refreshInterval60s") }
                    ]
                  }, null, 8, ["modelValue", "options"])
                ])) : q("", !0)
              ]),
              e("div", W_, [
                e("h5", K_, t(a(s)("admin.ops.settings.dashboardCards")), 1),
                e("div", J_, [
                  e("div", null, [
                    e("label", Z_, t(a(s)("admin.ops.settings.displayAlertEvents")), 1),
                    e("p", Y_, t(a(s)("admin.ops.settings.displayAlertEventsHint")), 1)
                  ]),
                  B(Le, {
                    modelValue: v.value.display_alert_events,
                    "onUpdate:modelValue": u[32] || (u[32] = (_) => v.value.display_alert_events = _)
                  }, null, 8, ["modelValue"])
                ]),
                e("div", X_, [
                  e("div", null, [
                    e("label", ef, t(a(s)("admin.ops.settings.displayOpenAITokenStats")), 1),
                    e("p", tf, t(a(s)("admin.ops.settings.displayOpenAITokenStatsHint")), 1)
                  ]),
                  B(Le, {
                    modelValue: v.value.display_openai_token_stats,
                    "onUpdate:modelValue": u[33] || (u[33] = (_) => v.value.display_openai_token_stats = _)
                  }, null, 8, ["modelValue"])
                ])
              ])
            ])
          ])
        ])) : q("", !0)
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), of = { class: "rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-dark-800 dark:ring-dark-700" }, nf = { class: "mb-4 flex flex-wrap items-start justify-between gap-3 sm:gap-4" }, lf = { class: "text-sm font-bold text-gray-900 dark:text-white" }, df = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, uf = { class: "flex items-center gap-2" }, cf = ["disabled"], pf = ["disabled"], mf = {
  key: 0,
  class: "py-10 text-center text-sm text-gray-500 dark:text-gray-400"
}, gf = {
  key: 1,
  class: "rounded-xl border border-dashed border-gray-200 p-8 text-center text-sm text-gray-500 dark:border-dark-700 dark:text-gray-400"
}, xf = {
  key: 2,
  class: "max-h-[520px] overflow-hidden rounded-xl border border-gray-200 dark:border-dark-700"
}, vf = { class: "max-h-[520px] overflow-y-auto" }, _f = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-dark-800"
}, ff = { class: "flex items-start justify-between gap-2" }, yf = { class: "min-w-0" }, hf = { class: "text-xs font-bold text-gray-900 dark:text-white" }, bf = {
  key: 0,
  class: "mt-0.5 line-clamp-2 text-[11px] text-gray-500 dark:text-gray-400"
}, kf = { class: "shrink-0 text-xs font-bold text-gray-700 dark:text-gray-200" }, $f = { class: "text-xs text-gray-700 dark:text-gray-200" }, wf = { class: "font-mono" }, Cf = { class: "mx-1 text-gray-400" }, Sf = { class: "font-mono" }, Rf = { class: "flex items-center justify-between gap-2" }, Tf = { class: "text-xs text-gray-700 dark:text-gray-200" }, Df = { class: "flex items-center gap-2" }, Ef = ["onClick"], qf = ["onClick"], Lf = {
  key: 0,
  class: "text-[10px] text-gray-400"
}, zf = {
  key: 1,
  class: "min-w-full divide-y divide-gray-200 dark:divide-dark-700"
}, Mf = { class: "sticky top-0 z-10 bg-gray-50 dark:bg-dark-900" }, Af = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, If = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Vf = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Ff = { class: "px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, Of = { class: "px-4 py-3 text-right text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400" }, jf = { class: "divide-y divide-gray-200 bg-white dark:divide-dark-700 dark:bg-dark-800" }, Pf = { class: "px-4 py-3" }, Uf = { class: "text-xs font-bold text-gray-900 dark:text-white" }, Nf = {
  key: 0,
  class: "mt-0.5 line-clamp-2 text-[11px] text-gray-500 dark:text-gray-400"
}, Hf = {
  key: 1,
  class: "mt-1 text-[10px] text-gray-400"
}, Bf = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-700 dark:text-gray-200" }, Gf = { class: "font-mono" }, Qf = { class: "mx-1 text-gray-400" }, Wf = { class: "font-mono" }, Kf = { class: "whitespace-nowrap px-4 py-3 text-xs font-bold text-gray-700 dark:text-gray-200" }, Jf = { class: "whitespace-nowrap px-4 py-3 text-xs text-gray-700 dark:text-gray-200" }, Zf = { class: "whitespace-nowrap px-4 py-3 text-right text-xs" }, Yf = ["onClick"], Xf = ["onClick"], ey = { class: "space-y-4" }, ty = {
  key: 0,
  class: "rounded-xl bg-red-50 p-4 text-xs text-red-700 dark:bg-red-900/30 dark:text-red-300"
}, sy = { class: "font-bold" }, ay = { class: "mt-1 list-disc pl-5" }, ry = { class: "grid grid-cols-1 gap-4 md:grid-cols-2" }, oy = { class: "md:col-span-2" }, ny = { class: "input-label" }, ly = { class: "md:col-span-2" }, iy = { class: "input-label" }, dy = { class: "input-label" }, uy = {
  key: 0,
  class: "mt-1 space-y-0.5 text-xs text-gray-500 dark:text-gray-400"
}, cy = { class: "input-label" }, py = { class: "md:col-span-2" }, my = { class: "input-label" }, gy = {
  key: 0,
  class: "ml-1 text-red-500"
}, xy = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, vy = { class: "input-label" }, _y = { class: "input-label" }, fy = { class: "input-label" }, yy = { class: "input-label" }, hy = { class: "input-label" }, by = { class: "flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 dark:bg-dark-800/50 md:col-span-2" }, ky = { class: "text-xs font-bold text-gray-700 dark:text-gray-200" }, $y = { class: "flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 dark:bg-dark-800/50 md:col-span-2" }, wy = { class: "text-xs font-bold text-gray-700 dark:text-gray-200" }, Cy = { class: "flex items-center justify-end gap-2" }, Sy = ["disabled"], Ry = ["disabled"], Ty = /* @__PURE__ */ ye({
  __name: "OpsAlertRulesCard",
  setup(f) {
    const { t: o } = be(), s = lt(), b = Et("(min-width: 768px)"), r = C(!1), M = C([]);
    async function R() {
      var G, g;
      r.value = !0;
      try {
        M.value = await re.listAlertRules();
      } catch (m) {
        console.error("[OpsAlertRulesCard] Failed to load rules", m), s.showError(((g = (G = m == null ? void 0 : m.response) == null ? void 0 : G.data) == null ? void 0 : g.detail) || o("admin.ops.alertRules.loadFailed")), M.value = [];
      } finally {
        r.value = !1;
      }
    }
    St(() => {
      R(), k();
    });
    const y = x(() => [...M.value].sort((G, g) => (g.id || 0) - (G.id || 0))), w = C(!1), D = C(!1), c = C(null), v = C(null), U = /* @__PURE__ */ new Set([
      "group_available_accounts",
      "group_available_ratio",
      "group_rate_limit_ratio"
    ]);
    function O(G) {
      if (G == null || typeof G == "boolean") return null;
      const g = typeof G == "number" ? G : Number.parseInt(String(G), 10);
      return Number.isFinite(g) && g > 0 ? g : null;
    }
    const p = C([]);
    async function k() {
      try {
        const G = await cs.groups.getAll();
        p.value = G.map((g) => ({ value: g.id, label: g.name }));
      } catch (G) {
        console.error("[OpsAlertRulesCard] Failed to load groups", G), p.value = [];
      }
    }
    const L = x(() => {
      var g;
      const G = (g = v.value) == null ? void 0 : g.metric_type;
      return G ? U.has(G) : !1;
    }), h = x({
      get() {
        var G, g;
        return O((g = (G = v.value) == null ? void 0 : G.filters) == null ? void 0 : g.group_id);
      },
      set(G) {
        if (v.value) {
          if (G == null) {
            if (!v.value.filters) return;
            delete v.value.filters.group_id, Object.keys(v.value.filters).length === 0 && delete v.value.filters;
            return;
          }
          v.value.filters || (v.value.filters = {}), v.value.filters.group_id = G;
        }
      }
    }), ee = x(() => L.value ? p.value : [{ value: null, label: o("admin.ops.alertRules.form.allGroups") }, ...p.value]), ce = x(() => [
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
      const G = (g = v.value) == null ? void 0 : g.metric_type;
      return G ? ce.value.find((m) => m.type === G) ?? null : null;
    }), Z = x(() => {
      const G = (g) => {
        const m = ce.value.filter((ne) => ne.group === g);
        return m.length === 0 ? [] : [
          {
            value: `__group__${g}`,
            label: o(`admin.ops.alertRules.metricGroups.${g}`),
            disabled: !0,
            kind: "group"
          },
          ...m.map((ne) => ({ value: ne.type, label: ne.label }))
        ];
      };
      return [...G("system"), ...G("group"), ...G("account")];
    }), me = x(() => [">", ">=", "<", "<=", "==", "!="].map((g) => ({ value: g, label: g }))), Q = x(() => ["P0", "P1", "P2", "P3"].map((g) => ({ value: g, label: g }))), T = x(() => [1, 5, 60].map((g) => ({ value: g, label: `${g}m` })));
    function u() {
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
      c.value = null, v.value = u(), w.value = !0;
    }
    function V(G) {
      c.value = G.id ?? null, v.value = JSON.parse(JSON.stringify(G)), w.value = !0;
    }
    const E = x(() => {
      var m;
      const G = [], g = v.value;
      return g ? ((!g.name || !g.name.trim()) && G.push(o("admin.ops.alertRules.validation.nameRequired")), g.metric_type || G.push(o("admin.ops.alertRules.validation.metricRequired")), U.has(g.metric_type) && !O((m = g.filters) == null ? void 0 : m.group_id) && G.push(o("admin.ops.alertRules.validation.groupIdRequired")), g.operator || G.push(o("admin.ops.alertRules.validation.operatorRequired")), typeof g.threshold == "number" && Number.isFinite(g.threshold) || G.push(o("admin.ops.alertRules.validation.thresholdRequired")), typeof g.window_minutes == "number" && Number.isFinite(g.window_minutes) && [1, 5, 60].includes(g.window_minutes) || G.push(o("admin.ops.alertRules.validation.windowRange")), typeof g.sustained_minutes == "number" && Number.isInteger(g.sustained_minutes) && g.sustained_minutes >= 1 && g.sustained_minutes <= 1440 || G.push(o("admin.ops.alertRules.validation.sustainedRange")), typeof g.cooldown_minutes == "number" && Number.isInteger(g.cooldown_minutes) && g.cooldown_minutes >= 0 && g.cooldown_minutes <= 1440 || G.push(o("admin.ops.alertRules.validation.cooldownRange")), { valid: G.length === 0, errors: G }) : { valid: !0, errors: G };
    });
    async function S() {
      var G, g;
      if (v.value) {
        if (!E.value.valid) {
          s.showError(E.value.errors[0] || o("admin.ops.alertRules.validation.invalid"));
          return;
        }
        D.value = !0;
        try {
          c.value ? await re.updateAlertRule(c.value, v.value) : await re.createAlertRule(v.value), w.value = !1, v.value = null, c.value = null, await R(), s.showSuccess(o("admin.ops.alertRules.saveSuccess"));
        } catch (m) {
          console.error("[OpsAlertRulesCard] Failed to save rule", m), s.showError(((g = (G = m == null ? void 0 : m.response) == null ? void 0 : G.data) == null ? void 0 : g.detail) || o("admin.ops.alertRules.saveFailed"));
        } finally {
          D.value = !1;
        }
      }
    }
    const j = C(!1), F = C(null);
    function N(G) {
      F.value = G, j.value = !0;
    }
    async function X() {
      var G, g, m;
      if ((G = F.value) != null && G.id)
        try {
          await re.deleteAlertRule(F.value.id), j.value = !1, F.value = null, await R(), s.showSuccess(o("admin.ops.alertRules.deleteSuccess"));
        } catch (z) {
          console.error("[OpsAlertRulesCard] Failed to delete rule", z), s.showError(((m = (g = z == null ? void 0 : z.response) == null ? void 0 : g.data) == null ? void 0 : m.detail) || o("admin.ops.alertRules.deleteFailed"));
        }
    }
    function pe() {
      j.value = !1, F.value = null;
    }
    return (G, g) => (n(), i("div", of, [
      e("div", nf, [
        e("div", null, [
          e("h3", lf, t(a(o)("admin.ops.alertRules.title")), 1),
          e("p", df, t(a(o)("admin.ops.alertRules.description")), 1)
        ]),
        e("div", uf, [
          e("button", {
            class: "btn btn-sm btn-primary",
            disabled: r.value,
            onClick: _
          }, t(a(o)("admin.ops.alertRules.create")), 9, cf),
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
            }, [...g[14] || (g[14] = [
              e("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              }, null, -1)
            ])], 2)),
            W(" " + t(a(o)("common.refresh")), 1)
          ], 8, pf)
        ])
      ]),
      r.value ? (n(), i("div", mf, t(a(o)("admin.ops.alertRules.loading")), 1)) : y.value.length === 0 ? (n(), i("div", gf, t(a(o)("admin.ops.alertRules.empty")), 1)) : (n(), i("div", xf, [
        e("div", vf, [
          a(b) ? (n(), i("table", zf, [
            e("thead", Mf, [
              e("tr", null, [
                e("th", Af, t(a(o)("admin.ops.alertRules.table.name")), 1),
                e("th", If, t(a(o)("admin.ops.alertRules.table.metric")), 1),
                e("th", Vf, t(a(o)("admin.ops.alertRules.table.severity")), 1),
                e("th", Ff, t(a(o)("admin.ops.alertRules.table.enabled")), 1),
                e("th", Of, t(a(o)("admin.ops.alertRules.table.actions")), 1)
              ])
            ]),
            e("tbody", jf, [
              (n(!0), i(ie, null, ge(y.value, (m) => (n(), i("tr", {
                key: m.id,
                class: "hover:bg-gray-50 dark:hover:bg-dark-700/50"
              }, [
                e("td", Pf, [
                  e("div", Uf, t(m.name), 1),
                  m.description ? (n(), i("div", Nf, t(m.description), 1)) : q("", !0),
                  m.updated_at ? (n(), i("div", Hf, t(a(Ke)(m.updated_at)), 1)) : q("", !0)
                ]),
                e("td", Bf, [
                  e("span", Gf, t(m.metric_type), 1),
                  e("span", Qf, t(m.operator), 1),
                  e("span", Wf, t(m.threshold), 1)
                ]),
                e("td", Kf, t(m.severity), 1),
                e("td", Jf, t(m.enabled ? a(o)("common.enabled") : a(o)("common.disabled")), 1),
                e("td", Zf, [
                  e("button", {
                    class: "btn btn-sm btn-secondary",
                    onClick: (z) => V(m)
                  }, t(a(o)("common.edit")), 9, Yf),
                  e("button", {
                    class: "ml-2 btn btn-sm btn-danger",
                    onClick: (z) => N(m)
                  }, t(a(o)("common.delete")), 9, Xf)
                ])
              ]))), 128))
            ])
          ])) : (n(), i("div", _f, [
            (n(!0), i(ie, null, ge(y.value, (m) => (n(), i("div", {
              key: m.id,
              class: "space-y-2 p-4"
            }, [
              e("div", ff, [
                e("div", yf, [
                  e("div", hf, t(m.name), 1),
                  m.description ? (n(), i("div", bf, t(m.description), 1)) : q("", !0)
                ]),
                e("span", kf, t(m.severity), 1)
              ]),
              e("div", $f, [
                e("span", wf, t(m.metric_type), 1),
                e("span", Cf, t(m.operator), 1),
                e("span", Sf, t(m.threshold), 1)
              ]),
              e("div", Rf, [
                e("span", Tf, t(m.enabled ? a(o)("common.enabled") : a(o)("common.disabled")), 1),
                e("div", Df, [
                  e("button", {
                    class: "btn btn-sm btn-secondary",
                    onClick: (z) => V(m)
                  }, t(a(o)("common.edit")), 9, Ef),
                  e("button", {
                    class: "btn btn-sm btn-danger",
                    onClick: (z) => N(m)
                  }, t(a(o)("common.delete")), 9, qf)
                ])
              ]),
              m.updated_at ? (n(), i("div", Lf, t(a(Ke)(m.updated_at)), 1)) : q("", !0)
            ]))), 128))
          ]))
        ])
      ])),
      B(st, {
        show: w.value,
        title: c.value ? a(o)("admin.ops.alertRules.editTitle") : a(o)("admin.ops.alertRules.createTitle"),
        width: "wide",
        onClose: g[13] || (g[13] = (m) => w.value = !1)
      }, {
        footer: ve(() => [
          e("div", Cy, [
            e("button", {
              class: "btn btn-secondary",
              disabled: D.value,
              onClick: g[12] || (g[12] = (m) => w.value = !1)
            }, t(a(o)("common.cancel")), 9, Sy),
            e("button", {
              class: "btn btn-primary",
              disabled: D.value,
              onClick: S
            }, t(D.value ? a(o)("common.saving") : a(o)("common.save")), 9, Ry)
          ])
        ]),
        default: ve(() => [
          e("div", ey, [
            E.value.valid ? q("", !0) : (n(), i("div", ty, [
              e("div", sy, t(a(o)("admin.ops.alertRules.validation.title")), 1),
              e("ul", ay, [
                (n(!0), i(ie, null, ge(E.value.errors, (m) => (n(), i("li", { key: m }, t(m), 1))), 128))
              ])
            ])),
            e("div", ry, [
              e("div", oy, [
                e("label", ny, t(a(o)("admin.ops.alertRules.form.name")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": g[0] || (g[0] = (m) => v.value.name = m),
                  class: "input",
                  type: "text"
                }, null, 512), [
                  [ue, v.value.name]
                ])
              ]),
              e("div", ly, [
                e("label", iy, t(a(o)("admin.ops.alertRules.form.description")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": g[1] || (g[1] = (m) => v.value.description = m),
                  class: "input",
                  type: "text"
                }, null, 512), [
                  [ue, v.value.description]
                ])
              ]),
              e("div", null, [
                e("label", dy, t(a(o)("admin.ops.alertRules.form.metric")), 1),
                B(xe, {
                  modelValue: v.value.metric_type,
                  "onUpdate:modelValue": g[2] || (g[2] = (m) => v.value.metric_type = m),
                  options: Z.value
                }, null, 8, ["modelValue", "options"]),
                te.value ? (n(), i("div", uy, [
                  e("p", null, t(te.value.description), 1),
                  e("p", null, t(a(o)("admin.ops.alertRules.hints.recommended", {
                    operator: te.value.recommendedOperator,
                    threshold: te.value.recommendedThreshold,
                    unit: te.value.unit || ""
                  })), 1)
                ])) : q("", !0)
              ]),
              e("div", null, [
                e("label", cy, t(a(o)("admin.ops.alertRules.form.operator")), 1),
                B(xe, {
                  modelValue: v.value.operator,
                  "onUpdate:modelValue": g[3] || (g[3] = (m) => v.value.operator = m),
                  options: me.value
                }, null, 8, ["modelValue", "options"])
              ]),
              e("div", py, [
                e("label", my, [
                  W(t(a(o)("admin.ops.alertRules.form.groupId")) + " ", 1),
                  L.value ? (n(), i("span", gy, "*")) : q("", !0)
                ]),
                B(xe, {
                  modelValue: h.value,
                  "onUpdate:modelValue": g[4] || (g[4] = (m) => h.value = m),
                  options: ee.value,
                  searchable: "",
                  placeholder: a(o)("admin.ops.alertRules.form.groupPlaceholder"),
                  error: L.value && !h.value
                }, null, 8, ["modelValue", "options", "placeholder", "error"]),
                e("p", xy, t(L.value ? a(o)("admin.ops.alertRules.hints.groupRequired") : a(o)("admin.ops.alertRules.hints.groupOptional")), 1)
              ]),
              e("div", null, [
                e("label", vy, t(a(o)("admin.ops.alertRules.form.threshold")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": g[5] || (g[5] = (m) => v.value.threshold = m),
                  class: "input",
                  type: "number"
                }, null, 512), [
                  [
                    ue,
                    v.value.threshold,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              e("div", null, [
                e("label", _y, t(a(o)("admin.ops.alertRules.form.severity")), 1),
                B(xe, {
                  modelValue: v.value.severity,
                  "onUpdate:modelValue": g[6] || (g[6] = (m) => v.value.severity = m),
                  options: Q.value
                }, null, 8, ["modelValue", "options"])
              ]),
              e("div", null, [
                e("label", fy, t(a(o)("admin.ops.alertRules.form.window")), 1),
                B(xe, {
                  modelValue: v.value.window_minutes,
                  "onUpdate:modelValue": g[7] || (g[7] = (m) => v.value.window_minutes = m),
                  options: T.value
                }, null, 8, ["modelValue", "options"])
              ]),
              e("div", null, [
                e("label", yy, t(a(o)("admin.ops.alertRules.form.sustained")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": g[8] || (g[8] = (m) => v.value.sustained_minutes = m),
                  class: "input",
                  type: "number",
                  min: "1",
                  max: "1440"
                }, null, 512), [
                  [
                    ue,
                    v.value.sustained_minutes,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              e("div", null, [
                e("label", hy, t(a(o)("admin.ops.alertRules.form.cooldown")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": g[9] || (g[9] = (m) => v.value.cooldown_minutes = m),
                  class: "input",
                  type: "number",
                  min: "0",
                  max: "1440"
                }, null, 512), [
                  [
                    ue,
                    v.value.cooldown_minutes,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              e("div", by, [
                e("span", ky, t(a(o)("admin.ops.alertRules.form.enabled")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": g[10] || (g[10] = (m) => v.value.enabled = m),
                  type: "checkbox",
                  class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                }, null, 512), [
                  [wt, v.value.enabled]
                ])
              ]),
              e("div", $y, [
                e("span", wy, t(a(o)("admin.ops.alertRules.form.notifyEmail")), 1),
                oe(e("input", {
                  "onUpdate:modelValue": g[11] || (g[11] = (m) => v.value.notify_email = m),
                  type: "checkbox",
                  class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                }, null, 512), [
                  [wt, v.value.notify_email]
                ])
              ])
            ])
          ])
        ]),
        _: 1
      }, 8, ["show", "title"]),
      B(Ms, {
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
}), Dy = {
  key: 0,
  class: "rounded-2xl bg-red-50 p-4 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400"
}, Ey = {
  key: 3,
  class: "grid grid-cols-1 gap-6 lg:grid-cols-4"
}, qy = { class: "lg:col-span-1 min-h-[360px]" }, Ly = { class: "lg:col-span-1 h-[360px]" }, zy = { class: "lg:col-span-2 h-[360px]" }, My = {
  key: 4,
  class: "grid grid-cols-1 gap-6 md:grid-cols-3"
}, Ay = {
  key: 5,
  class: "grid grid-cols-1 gap-6"
}, us = 5, Wy = /* @__PURE__ */ ye({
  __name: "OpsDashboard",
  setup(f) {
    const o = qs(), s = Es(), b = lt(), r = ps(), { t: M } = be(), R = x(() => r.opsMonitoringEnabled), y = /* @__PURE__ */ new Set(["5m", "30m", "1h", "6h", "24h", "custom"]), w = /* @__PURE__ */ new Set(["auto", "raw", "preagg"]), D = C(!0), c = C(!1), v = C(""), U = C(/* @__PURE__ */ new Date()), O = C("1h"), p = C(""), k = C(null), L = C("auto"), h = C(null), ee = C(null), ce = `${us}h`, te = us * 60 * 60 * 1e3, Z = {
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
    }, me = C(!1), Q = C(!1), T = x(() => {
      const $ = o.query[Z.fullscreen];
      return $ === "1" || $ === "true";
    });
    function u() {
      const $ = { ...o.query };
      delete $[Z.fullscreen], s.replace({ query: $ });
    }
    function _() {
      const $ = { ...o.query, [Z.fullscreen]: "1" };
      s.replace({ query: $ });
    }
    function V($) {
      $.key === "Escape" && T.value && u();
    }
    let E = null, S = 0;
    function j($) {
      return !!$ && typeof $ == "object" && "code" in $ && $.code === "ERR_CANCELED";
    }
    function F() {
      E && (E.abort(), E = null);
    }
    const N = ($) => {
      const H = o.query[$];
      return typeof H == "string" ? H : Array.isArray(H) && typeof H[0] == "string" ? H[0] : "";
    }, X = ($) => {
      const H = N($);
      if (!H) return null;
      const K = Number.parseInt(H, 10);
      return Number.isFinite(K) ? K : null;
    }, pe = () => {
      const $ = N(Z.timeRange);
      $ && y.has($) && (O.value = $), p.value = N(Z.platform) || "";
      const H = X(Z.groupId);
      k.value = typeof H == "number" && H > 0 ? H : null;
      const K = N(Z.queryMode);
      if (K && w.has(K))
        L.value = K;
      else {
        const qe = r.opsQueryModeDefault || "auto";
        L.value = w.has(qe) ? qe : "auto";
      }
      const Qe = N(Z.openAlertRules);
      (Qe === "1" || Qe === "true") && (He.value = !0);
      const at = X(Z.alertRuleId);
      typeof at == "number" && at > 0 && (He.value = !0);
      const Ie = N(Z.openErrorDetails);
      if (Ie === "1" || Ie === "true") {
        const qe = N(Z.errorType);
        ke.value = qe === "upstream" ? "upstream" : "request", he.value = !0;
      }
    }, G = () => {
      const $ = { ...o.query };
      return Object.values(Z).forEach((H) => {
        delete $[H];
      }), O.value !== "1h" && ($[Z.timeRange] = O.value), p.value && ($[Z.platform] = p.value), typeof k.value == "number" && k.value > 0 && ($[Z.groupId] = String(k.value)), L.value !== "auto" && ($[Z.queryMode] = L.value), $;
    }, g = Us(async () => {
      if (me.value) return;
      const $ = G(), H = o.query, K = Object.keys($), Qe = Object.keys(H);
      if (!(K.length === Qe.length && K.every((qe) => String(H[qe] ?? "") === String($[qe] ?? ""))))
        try {
          Q.value = !0, await s.replace({ query: $ });
        } finally {
          Q.value = !1;
        }
    }, 250), m = C(null), z = C(null), ne = C(null), ze = C(!1), Ne = C(null), Me = C(!1), Te = C(null), De = C(!1), je = C(null), P = C(!1), A = C(null), I = C(!1), ae = C(null), de = C(!1), he = C(!1), ke = C("request"), Ee = C(!1), Je = C({
      title: "",
      kind: "all",
      sort: "created_at_desc"
    }), Ze = C(!1), He = C(!1);
    pe();
    const Ye = C(!0), Xe = C(!1), Be = C(!1), rt = C(3e4), $e = C(0), Se = C(0), { pause: qt, resume: vt } = Ps(
      () => {
        if (Be.value && R.value && !D.value) {
          if ($e.value <= 0) {
            Ae();
            return;
          }
          $e.value -= 1;
        }
      },
      1e3,
      { immediate: !1 }
    );
    async function Pe() {
      try {
        const $ = await re.getAdvancedSettings();
        Ye.value = $.display_alert_events, Xe.value = $.display_openai_token_stats, Be.value = $.auto_refresh_enabled, rt.value = $.auto_refresh_interval_seconds * 1e3, $e.value = $.auto_refresh_interval_seconds;
      } catch ($) {
        console.error("[OpsDashboard] Failed to load dashboard advanced settings", $), Ye.value = !0, Xe.value = !1, Be.value = !1, rt.value = 3e4, $e.value = 0;
      }
    }
    function _t($) {
      p.value = $ || "", k.value = null;
    }
    function ft($) {
      const H = Number.isFinite($) && $ > 0 ? $ : null;
      k.value = H;
    }
    function dt($) {
      const H = {
        title: M("admin.ops.requestDetails.title"),
        kind: "all",
        sort: "created_at_desc"
      };
      Je.value = { ...H, ...$ ?? {} }, Je.value.title || (Je.value.title = H.title), he.value = !1, de.value = !1, Ee.value = !0;
    }
    function ut($) {
      ke.value = $, Ee.value = !1, de.value = !1, he.value = !0;
    }
    function Vt($) {
      typeof $ == "string" && y.has($) && (O.value = $);
    }
    function yt($, H) {
      h.value = $, ee.value = H;
    }
    async function ht() {
      await Pe(), Mt(), Ae();
    }
    function Ft($) {
      p.value = typeof $ == "string" ? $ : "";
    }
    function bt($) {
      if ($ === null) {
        k.value = null;
        return;
      }
      if (typeof $ == "number") {
        k.value = $ > 0 ? $ : null;
        return;
      }
      if (typeof $ == "string") {
        const H = Number.parseInt($, 10);
        k.value = Number.isFinite(H) && H > 0 ? H : null;
      }
    }
    function Ot($) {
      typeof $ == "string" && w.has($) && (L.value = $);
    }
    function ct($) {
      ae.value = $, he.value = !1, Ee.value = !1, de.value = !0;
    }
    function Ge() {
      const $ = {
        platform: p.value || void 0,
        group_id: k.value ?? void 0,
        mode: L.value
      };
      return O.value === "custom" ? h.value && ee.value ? ($.start_time = h.value, $.end_time = ee.value) : $.time_range = "1h" : $.time_range = O.value, $;
    }
    function Lt() {
      const $ = {
        platform: p.value || void 0,
        group_id: k.value ?? void 0,
        mode: L.value
      }, H = /* @__PURE__ */ new Date(), K = new Date(H.getTime() - te);
      return $.start_time = K.toISOString(), $.end_time = H.toISOString(), $;
    }
    async function kt($, H) {
      if (R.value)
        try {
          const K = await re.getDashboardOverview(Ge(), { signal: H });
          if ($ !== S) return;
          m.value = K;
        } catch (K) {
          if ($ !== S || j(K)) return;
          m.value = null, b.showError((K == null ? void 0 : K.message) || M("admin.ops.failedToLoadOverview"));
        }
    }
    async function pt($, H) {
      if (R.value) {
        Me.value = !0;
        try {
          const K = await re.getThroughputTrend(Lt(), { signal: H });
          if ($ !== S) return;
          Ne.value = K;
        } catch (K) {
          if ($ !== S || j(K)) return;
          Ne.value = null, b.showError((K == null ? void 0 : K.message) || M("admin.ops.failedToLoadSwitchTrend"));
        } finally {
          $ === S && (Me.value = !1);
        }
      }
    }
    async function ot($, H) {
      if (R.value) {
        ze.value = !0;
        try {
          const K = await re.getThroughputTrend(Ge(), { signal: H });
          if ($ !== S) return;
          ne.value = K;
        } catch (K) {
          if ($ !== S || j(K)) return;
          ne.value = null, b.showError((K == null ? void 0 : K.message) || M("admin.ops.failedToLoadThroughputTrend"));
        } finally {
          $ === S && (ze.value = !1);
        }
      }
    }
    async function jt($, H) {
      if (R.value) {
        ze.value = !0, P.value = !0;
        try {
          const K = await re.getDashboardSnapshotV2(Ge(), { signal: H });
          if ($ !== S) return;
          m.value = K.overview, ne.value = K.throughput_trend, je.value = K.error_trend;
        } catch (K) {
          if ($ !== S || j(K)) return;
          await Promise.all([
            kt($, H),
            ot($, H),
            nt($, H)
          ]);
        } finally {
          $ === S && (ze.value = !1, P.value = !1);
        }
      }
    }
    async function Pt($, H) {
      if (R.value) {
        De.value = !0;
        try {
          const K = await re.getLatencyHistogram(Ge(), { signal: H });
          if ($ !== S) return;
          Te.value = K;
        } catch (K) {
          if ($ !== S || j(K)) return;
          Te.value = null, b.showError((K == null ? void 0 : K.message) || M("admin.ops.failedToLoadLatencyHistogram"));
        } finally {
          $ === S && (De.value = !1);
        }
      }
    }
    async function nt($, H) {
      if (R.value) {
        P.value = !0;
        try {
          const K = await re.getErrorTrend(Ge(), { signal: H });
          if ($ !== S) return;
          je.value = K;
        } catch (K) {
          if ($ !== S || j(K)) return;
          je.value = null, b.showError((K == null ? void 0 : K.message) || M("admin.ops.failedToLoadErrorTrend"));
        } finally {
          $ === S && (P.value = !1);
        }
      }
    }
    async function mt($, H) {
      if (R.value) {
        I.value = !0;
        try {
          const K = await re.getErrorDistribution(Ge(), { signal: H });
          if ($ !== S) return;
          A.value = K;
        } catch (K) {
          if ($ !== S || j(K)) return;
          A.value = null, b.showError((K == null ? void 0 : K.message) || M("admin.ops.failedToLoadErrorDistribution"));
        } finally {
          $ === S && (I.value = !1);
        }
      }
    }
    async function zt($, H) {
      R.value && await Promise.all([
        Pt($, H),
        mt($, H)
      ]);
    }
    function gt($) {
      return !!$ && typeof $ == "object" && "code" in $ && typeof $.code == "string" && $.code === "OPS_DISABLED";
    }
    async function Ae() {
      if (!R.value) return;
      F(), S += 1;
      const $ = S;
      E = new AbortController(), D.value = !0, v.value = "";
      try {
        if (await Promise.all([
          jt($, E.signal),
          pt($, E.signal)
        ]), $ !== S) return;
        U.value = /* @__PURE__ */ new Date(), Se.value += 1, Be.value && ($e.value = Math.floor(rt.value / 1e3)), zt($, E.signal);
      } catch (H) {
        gt(H) || (console.error("[ops] failed to fetch dashboard data", H), v.value = M("admin.ops.failedToLoadData"));
      } finally {
        $ === S && (D.value = !1, c.value = !0);
      }
    }
    _e(
      () => [O.value, p.value, k.value, L.value],
      () => {
        me.value || (R.value && Ae(), g());
      }
    ), _e(
      () => o.query,
      () => {
        if (Q.value) return;
        const $ = O.value, H = p.value, K = k.value;
        me.value = !0, pe(), me.value = !1, ($ !== O.value || H !== p.value || K !== k.value) && R.value && Ae();
      }
    ), St(async () => {
      if (window.addEventListener("keydown", V), await r.fetch(), !r.opsMonitoringEnabled) {
        await s.replace("/admin/settings");
        return;
      }
      Mt(), await Pe(), R.value && await Ae(), Be.value && vt();
    });
    async function Mt() {
      try {
        const $ = await re.getMetricThresholds();
        z.value = $ || null;
      } catch ($) {
        console.warn("[OpsDashboard] Failed to load thresholds", $), z.value = null;
      }
    }
    return Ds(() => {
      window.removeEventListener("keydown", V), F(), qt();
    }), _e(Be, ($) => {
      $ ? ($e.value = Math.floor(rt.value / 1e3), vt()) : (qt(), $e.value = 0);
    }), _e(Ze, async ($) => {
      $ || await Pe();
    }), ($, H) => {
      var K, Qe, at, Ie, qe;
      return n(), i("div", {
        class: J([T.value ? "flex min-h-screen flex-col justify-center bg-gray-50 p-4 dark:bg-dark-950 md:p-6" : "", "space-y-6 pb-12"])
      }, [
        v.value ? (n(), i("div", Dy, t(v.value), 1)) : q("", !0),
        D.value && !c.value ? (n(), le(In, {
          key: 1,
          fullscreen: T.value
        }, null, 8, ["fullscreen"])) : R.value ? (n(), le(hn, {
          key: 2,
          overview: m.value,
          platform: p.value,
          "group-id": k.value,
          "time-range": O.value,
          "query-mode": L.value,
          loading: D.value,
          "last-updated": U.value,
          thresholds: z.value,
          "auto-refresh-enabled": Be.value,
          "auto-refresh-countdown": $e.value,
          fullscreen: T.value,
          "custom-start-time": h.value,
          "custom-end-time": ee.value,
          "onUpdate:timeRange": Vt,
          "onUpdate:platform": Ft,
          "onUpdate:group": bt,
          "onUpdate:queryMode": Ot,
          "onUpdate:customTimeRange": yt,
          onRefresh: Ae,
          onOpenRequestDetails: dt,
          onOpenErrorDetails: ut,
          onOpenSettings: H[0] || (H[0] = (Re) => Ze.value = !0),
          onOpenAlertRules: H[1] || (H[1] = (Re) => He.value = !0),
          onEnterFullscreen: _,
          onExitFullscreen: u
        }, null, 8, ["overview", "platform", "group-id", "time-range", "query-mode", "loading", "last-updated", "thresholds", "auto-refresh-enabled", "auto-refresh-countdown", "fullscreen", "custom-start-time", "custom-end-time"])) : q("", !0),
        R.value && !(D.value && !c.value) ? (n(), i("div", Ey, [
          e("div", qy, [
            B(Fl, {
              "platform-filter": p.value,
              "group-id-filter": k.value,
              "refresh-token": Se.value
            }, null, 8, ["platform-filter", "group-id-filter", "refresh-token"])
          ]),
          e("div", Ly, [
            B(Bc, {
              points: ((K = Ne.value) == null ? void 0 : K.points) ?? [],
              loading: Me.value,
              "time-range": ce,
              fullscreen: T.value
            }, null, 8, ["points", "loading", "fullscreen"])
          ]),
          e("div", zy, [
            B(Fc, {
              points: ((Qe = ne.value) == null ? void 0 : Qe.points) ?? [],
              "by-platform": ((at = ne.value) == null ? void 0 : at.by_platform) ?? [],
              "top-groups": ((Ie = ne.value) == null ? void 0 : Ie.top_groups) ?? [],
              loading: ze.value,
              "time-range": O.value,
              fullscreen: T.value,
              onSelectPlatform: _t,
              onSelectGroup: ft,
              onOpenDetails: dt
            }, null, 8, ["points", "by-platform", "top-groups", "loading", "time-range", "fullscreen"])
          ])
        ])) : q("", !0),
        R.value && !(D.value && !c.value) ? (n(), i("div", My, [
          B(fc, {
            "latency-data": Te.value,
            loading: De.value
          }, null, 8, ["latency-data", "loading"]),
          B(qd, {
            data: A.value,
            loading: I.value,
            onOpenDetails: H[2] || (H[2] = (Re) => ut("request"))
          }, null, 8, ["data", "loading"]),
          B(cc, {
            points: ((qe = je.value) == null ? void 0 : qe.points) ?? [],
            loading: P.value,
            "time-range": O.value,
            onOpenRequestErrors: H[3] || (H[3] = (Re) => ut("request")),
            onOpenUpstreamErrors: H[4] || (H[4] = (Re) => ut("upstream"))
          }, null, 8, ["points", "loading", "time-range"])
        ])) : q("", !0),
        R.value && Xe.value && !(D.value && !c.value) ? (n(), i("div", Ay, [
          B(Fm, {
            "platform-filter": p.value,
            "group-id-filter": k.value,
            "refresh-token": Se.value
          }, null, 8, ["platform-filter", "group-id-filter", "refresh-token"])
        ])) : q("", !0),
        R.value && Ye.value && !(D.value && !c.value) ? (n(), le(Ip, { key: 6 })) : q("", !0),
        R.value && !(D.value && !c.value) ? (n(), le(tx, {
          key: 7,
          "platform-filter": p.value,
          "refresh-token": Se.value
        }, null, 8, ["platform-filter", "refresh-token"])) : q("", !0),
        T.value ? q("", !0) : (n(), i(ie, { key: 8 }, [
          B(rf, {
            show: Ze.value,
            onClose: H[5] || (H[5] = (Re) => Ze.value = !1),
            onSaved: ht
          }, null, 8, ["show"]),
          B(st, {
            show: He.value,
            title: a(M)("admin.ops.alertRules.title"),
            width: "extra-wide",
            onClose: H[6] || (H[6] = (Re) => He.value = !1)
          }, {
            default: ve(() => [
              B(Ty)
            ]),
            _: 1
          }, 8, ["show", "title"]),
          B(tc, {
            show: he.value,
            "time-range": O.value,
            "custom-start-time": h.value,
            "custom-end-time": ee.value,
            platform: p.value,
            "group-id": k.value,
            "error-type": ke.value,
            "onUpdate:show": H[7] || (H[7] = (Re) => he.value = Re),
            onOpenErrorDetail: ct
          }, null, 8, ["show", "time-range", "custom-start-time", "custom-end-time", "platform", "group-id", "error-type"]),
          B(_d, {
            show: de.value,
            "onUpdate:show": H[8] || (H[8] = (Re) => de.value = Re),
            "error-id": ae.value,
            "error-type": ke.value
          }, null, 8, ["show", "error-id", "error-type"]),
          B(Xx, {
            modelValue: Ee.value,
            "onUpdate:modelValue": H[9] || (H[9] = (Re) => Ee.value = Re),
            "time-range": O.value,
            preset: Je.value,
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
  Wy as default
};
