import { d as P, w as g, b as v, o as k, B as y, T as C, j as O, I as T, R as A, e as i, f as u, g as d, h as N, _ as b, n as E, P as _, z as p, q as L, x as M, a as I, s as x, C as S } from "./cnProviderAdminLeaf-Cu_XRRMi.js";
const U = "openai", V = "anthropic", B = "gemini", z = "grok", K = "antigravity", F = "kimi", G = "zhipu", H = "deepseek", $ = "minimax", q = "opencode_go", j = "ollama_cloud", W = "https://api.x.ai", ee = "grok-4.5", oe = "https://api.moonshot.cn", se = "https://open.bigmodel.cn", ae = "https://api.deepseek.com", te = "https://api.minimaxi.com", le = "https://opencode.ai/zen/go/v1", ne = "https://ollama.com", ie = "probe", de = "quota", ce = "quota_probe", re = "chat_completions", me = "responses", ue = [
  U,
  V,
  B,
  z,
  K,
  F,
  G,
  H,
  $,
  q,
  j
], Ee = "operational", fe = 60, Q = { class: "modal-header" }, X = {
  key: 0,
  class: "modal-footer"
};
let Z = 0;
const t = /* @__PURE__ */ new Set(), Oe = /* @__PURE__ */ P({
  __name: "BaseDialog",
  props: {
    show: { type: Boolean },
    title: {},
    width: { default: "normal" },
    closeOnEscape: { type: Boolean, default: !0 },
    closeOnClickOutside: { type: Boolean, default: !1 },
    showCloseButton: { type: Boolean, default: !0 },
    zIndex: { default: 50 },
    panelClass: { default: "" }
  },
  emits: ["close"],
  setup(l, { emit: D }) {
    const a = `modal-title-${++Z}`, c = I(null), r = I(null);
    let n = null;
    const s = l, m = D, w = x(() => s.zIndex !== 50 ? { zIndex: s.zIndex } : void 0), R = x(() => ({
      narrow: "max-w-md",
      normal: "max-w-lg",
      wide: "w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl",
      "extra-wide": "w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl",
      full: "w-full sm:max-w-4xl md:max-w-5xl lg:max-w-6xl xl:max-w-7xl"
    })[s.width]), h = () => {
      s.closeOnClickOutside && m("close");
    }, f = (e) => {
      s.show && s.closeOnEscape && e.key === "Escape" && [...t].pop() === a && m("close");
    };
    return g(
      () => s.show,
      async (e) => {
        if (e) {
          if (t.add(a), n = document.activeElement, document.body.classList.add("modal-open"), await S(), r.value && (r.value.scrollTop = 0), c.value) {
            const o = c.value.querySelector(
              'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            o == null || o.focus();
          }
        } else
          t.delete(a), t.size === 0 && document.body.classList.remove("modal-open"), n && typeof n.focus == "function" && n.focus(), n = null;
      },
      { immediate: !0 }
    ), v(() => {
      document.addEventListener("keydown", f);
    }), k(() => {
      document.removeEventListener("keydown", f), t.delete(a), t.size === 0 && document.body.classList.remove("modal-open");
    }), (e, o) => (i(), y(C, { to: "body" }, [
      O(A, { name: "modal" }, {
        default: T(() => [
          l.show ? (i(), u("div", {
            key: 0,
            class: "modal-overlay",
            style: M(w.value),
            "aria-labelledby": a,
            role: "dialog",
            "aria-modal": "true",
            onClick: p(h, ["self"])
          }, [
            d("div", {
              ref_key: "dialogRef",
              ref: c,
              class: L(["modal-content", "base-dialog-surface", "console-skin-dialog", R.value, l.panelClass]),
              onClick: o[1] || (o[1] = p(() => {
              }, ["stop"]))
            }, [
              d("div", Q, [
                d("h3", {
                  id: a,
                  class: "modal-title"
                }, N(l.title), 1),
                l.showCloseButton ? (i(), u("button", {
                  key: 0,
                  onClick: o[0] || (o[0] = (Y) => m("close")),
                  class: "-mr-2 rounded-lg p-2 text-gray-400 transition-colors duration-200 hover:bg-gray-100 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/20 focus-visible:ring-offset-2 dark:text-dark-500 dark:hover:bg-dark-700 dark:hover:text-dark-300 dark:focus-visible:ring-white/20 dark:focus-visible:ring-offset-dark-900",
                  "aria-label": "Close modal"
                }, [
                  O(b, {
                    name: "x",
                    size: "md"
                  })
                ])) : E("", !0)
              ]),
              d("div", {
                ref_key: "modalBodyRef",
                ref: r,
                class: "modal-body"
              }, [
                _(e.$slots, "default")
              ], 512),
              e.$slots.footer ? (i(), u("div", X, [
                _(e.$slots, "footer")
              ])) : E("", !0)
            ], 2)
          ], 4)) : E("", !0)
        ]),
        _: 3
      })
    ]));
  }
});
export {
  me as A,
  ie as C,
  ee as D,
  U as P,
  Ee as S,
  Oe as _,
  z as a,
  re as b,
  V as c,
  W as d,
  ne as e,
  le as f,
  te as g,
  ae as h,
  se as i,
  oe as j,
  K as k,
  de as l,
  j as m,
  q as n,
  $ as o,
  H as p,
  G as q,
  F as r,
  fe as s,
  ce as t,
  B as u,
  ue as v
};
