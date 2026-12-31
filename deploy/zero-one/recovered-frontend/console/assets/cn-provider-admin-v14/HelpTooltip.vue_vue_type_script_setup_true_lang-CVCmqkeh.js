import { d as S, b as $, E as D, f as E, P as L, B as V, T as R, m as j, O as A, g as w, x as P, q as z, z as W, n as q, a as M, e as C, l as F, h as K, ae as H, C as O } from "./cnProviderAdminLeaf-Cu_XRRMi.js";
const I = (e, t, a, l = {}) => {
  const u = l.viewportPadding ?? 16, i = l.gap ?? 8, d = l.maxWidth ?? 320, g = l.maxHeightRatio ?? 0.7, m = l.mobileBreakpoint ?? 768, o = l.minComfortableHeight ?? 240, c = Math.max(0, t - u * 2), s = Math.min(d, c), h = t < m ? u : Math.max(
    u,
    Math.min(e.right - s, t - s - u)
  ), x = Math.max(0, Math.floor(a * g)), v = Math.max(0, a - e.bottom - i - u), k = Math.max(0, e.top - i - u), f = v < Math.min(o, x) && k > v, b = Math.min(x, f ? k : v);
  return {
    top: f ? null : e.bottom + i,
    bottom: f ? a - e.top + i : null,
    left: h,
    width: s,
    maxHeight: b
  };
}, U = (e, t, a, l, u = "top", i = 8) => {
  const d = (o, c, s) => Math.max(i, Math.min(o, s - i - c)), g = (o, c, s) => o >= i && o + c <= s - i, m = (o, c, s, h) => g(o, s, h) ? o : g(c, s, h) ? c : d(o, s, h);
  return u === "right" ? {
    left: m(e.right + i, e.left - i - t.width, t.width, a),
    top: d((e.top + e.bottom - t.height) / 2, t.height, l)
  } : {
    left: d((e.left + e.right - t.width) / 2, t.width, a),
    top: m(e.top - i - t.height, e.bottom + i, t.height, l)
  };
}, J = /* @__PURE__ */ S({
  __name: "HelpTooltip",
  props: {
    content: {},
    trigger: { default: "hover" },
    widthClass: { default: "w-64" }
  },
  setup(e) {
    const t = e, a = M(!1), l = H("trigger"), u = H("tooltip"), i = M({ top: "0px", left: "0px" }), d = M(!1), g = M("50%");
    function m() {
      a.value = !0, O(b);
    }
    function o() {
      a.value = !1;
    }
    function c() {
      t.trigger === "hover" && m();
    }
    function s(n) {
      var r;
      t.trigger === "hover" && (n.relatedTarget instanceof Node && ((r = u.value) != null && r.contains(n.relatedTarget)) || o());
    }
    function h(n) {
      var r;
      t.trigger === "hover" && (n.relatedTarget instanceof Node && ((r = l.value) != null && r.contains(n.relatedTarget)) || o());
    }
    function x(n) {
      if (t.trigger === "click") {
        if (n.stopPropagation(), a.value) {
          o();
          return;
        }
        m();
      }
    }
    function v(n) {
      var p, y;
      if (t.trigger !== "click" || !a.value) return;
      const r = n.target;
      r && ((p = l.value) != null && p.contains(r) || (y = u.value) != null && y.contains(r) || o());
    }
    function k(n) {
      t.trigger === "click" && n.key === "Escape" && o();
    }
    function f() {
      a.value && b();
    }
    function b() {
      const n = l.value, r = u.value;
      if (!n || !r) return;
      const p = n.getBoundingClientRect(), { width: y, height: N } = r.getBoundingClientRect(), { left: B, top: T } = U(
        p,
        { width: y, height: N },
        document.documentElement.clientWidth || window.innerWidth,
        window.innerHeight
      );
      d.value = T >= p.bottom, g.value = `${p.left + p.width / 2 - B}px`, i.value = { top: `${T}px`, left: `${B}px` };
    }
    return $(() => {
      document.addEventListener("click", v, !0), document.addEventListener("keydown", k), window.addEventListener("resize", f), window.addEventListener("scroll", f, !0);
    }), D(() => {
      document.removeEventListener("click", v, !0), document.removeEventListener("keydown", k), window.removeEventListener("resize", f), window.removeEventListener("scroll", f, !0);
    }), (n, r) => (C(), E("div", {
      ref: "trigger",
      class: "group relative ml-1 inline-flex items-center align-middle",
      onMouseenter: c,
      onMouseleave: s,
      onClick: x
    }, [
      L(n.$slots, "trigger", {}, () => [
        r[0] || (r[0] = w("svg", {
          class: "h-4 w-4 cursor-help text-gray-400 transition-colors hover:text-primary-600 dark:text-gray-500 dark:hover:text-primary-400",
          fill: "none",
          viewBox: "0 0 24 24",
          stroke: "currentColor",
          "stroke-width": "2"
        }, [
          w("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          })
        ], -1))
      ]),
      (C(), V(R, { to: "body" }, [
        j(w("div", {
          ref: "tooltip",
          role: "tooltip",
          class: z([
            "fixed z-[99999] rounded-lg bg-gray-900 p-3 text-xs leading-relaxed text-white shadow-xl ring-1 ring-white/10 selection:bg-primary-200 selection:text-gray-900 before:absolute before:inset-x-0 before:h-3 dark:bg-gray-800 dark:selection:bg-primary-200 dark:selection:text-gray-900",
            d.value ? "before:bottom-full" : "before:top-full",
            t.widthClass
          ]),
          style: P(i.value),
          onMouseleave: h
        }, [
          t.trigger === "click" ? (C(), E("button", {
            key: 0,
            type: "button",
            class: "absolute right-1.5 top-1.5 rounded p-1 text-gray-300 transition-colors hover:bg-white/10 hover:text-white",
            "aria-label": "Close",
            onClick: W(o, ["stop"])
          }, [...r[1] || (r[1] = [
            w("svg", {
              class: "h-3.5 w-3.5",
              fill: "none",
              viewBox: "0 0 24 24",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [
              w("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                d: "M6 18L18 6M6 6l12 12"
              })
            ], -1)
          ])])) : q("", !0),
          L(n.$slots, "default", {}, () => [
            F(K(e.content), 1)
          ]),
          w("div", {
            class: z(["absolute h-2 w-2 -translate-x-1/2 rotate-45 bg-gray-900 dark:bg-gray-800", d.value ? "-top-1" : "-bottom-1"]),
            style: P({ left: g.value })
          }, null, 6)
        ], 38), [
          [A, a.value]
        ])
      ]))
    ], 544));
  }
});
export {
  J as _,
  I as g
};
