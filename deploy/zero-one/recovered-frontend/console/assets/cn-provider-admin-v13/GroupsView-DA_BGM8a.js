import { d as Ne, c as ot, u as ha, w as ye, o as ka, B as ne, I as W, i as r, e as u, f as c, g as e, q as N, j as h, l as H, h as l, m as R, v as O, F as Q, p as ee, n as x, _ as T, a as k, s as M, y as xo, b as ho, E as Js, V as so, W as ro, C as Zs, P as er, z as fa, k as tr, r as Pe, J as be, A as lo } from "./cnProviderAdminLeaf-B5ZOg-y8.js";
import { u as ar } from "./onboarding-d0qECiQg.js";
import { b as Y, S as re, _ as io, G as no, C as or } from "./ConfirmDialog.vue_vue_type_script_setup_true_lang-DrCv4tC5.js";
import { T as sr } from "./TablePageLayout-DrdHq-1F.js";
import { P as wa, g as rr, D as lr } from "./Pagination-B97msrUq.js";
import { _ as ma } from "./Toggle.vue_vue_type_script_setup_true_lang-BQTPDprL.js";
import { _ as kt } from "./BaseDialog.vue_vue_type_script_setup_true_lang-BWM-k6VN.js";
import { _ as ir } from "./EmptyState.vue_vue_type_script_setup_true_lang-BM_yN_Ih.js";
import { _ as Bt } from "./PlatformIcon.vue_vue_type_script_setup_true_lang-CZY2PGj8.js";
import { a as at } from "./platformColors-BqnWn72z.js";
import { u as nr, P as dr } from "./useKeyedDebouncedSearch-AOubzsPQ.js";
import { c as uo, f as ur, t as pr, m as Je, a as cr, p as Ze } from "./ModelTagInput.vue_vue_type_script_setup_true_lang-DtZq6bJL.js";
import { l as mr } from "./vue-draggable-plus-ur4MT7Su.js";
import { c as qt } from "./stableObjectKey-BMHEGo9U.js";
import { a as _r } from "./apiError-CZ75-ey5.js";
const gr = {
  key: 0,
  class: "space-y-4"
}, vr = { class: "flex flex-wrap items-center gap-3 rounded-lg bg-gray-50 px-4 py-2.5 text-sm dark:bg-dark-700" }, fr = { class: "font-medium text-gray-900 dark:text-white" }, br = { class: "text-gray-600 dark:text-gray-400" }, yr = { class: "rounded-lg border border-gray-200 p-3 dark:border-dark-600" }, xr = { class: "mb-2 text-sm font-medium text-gray-700 dark:text-gray-300" }, hr = { class: "flex items-end gap-2" }, kr = { class: "relative flex-1" }, wr = ["placeholder"], Cr = {
  key: 0,
  class: "absolute left-0 right-0 top-full z-10 mt-1 max-h-48 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg dark:border-dark-500 dark:bg-dark-700"
}, Mr = ["onClick"], $r = { class: "text-gray-400" }, Rr = { class: "text-gray-900 dark:text-white" }, Pr = {
  key: 0,
  class: "text-xs text-gray-400"
}, Er = { class: "w-24" }, Sr = ["disabled"], zr = {
  key: 0,
  class: "mt-3 flex items-center gap-3 border-t border-gray-100 pt-3 dark:border-dark-600"
}, Vr = { class: "text-xs font-medium text-gray-500 dark:text-gray-400" }, Ur = { class: "flex items-center gap-1.5" }, Fr = ["disabled"], Ar = { class: "ml-auto" }, Tr = {
  key: 0,
  class: "flex justify-center py-6"
}, Or = { key: 1 }, Lr = { class: "mb-2 text-sm font-medium text-gray-700 dark:text-gray-300" }, Gr = {
  key: 0,
  class: "py-6 text-center text-sm text-gray-400 dark:text-gray-500"
}, qr = { key: 1 }, Dr = { class: "overflow-hidden rounded-lg border border-gray-200 dark:border-dark-600" }, Nr = { class: "max-h-[420px] overflow-auto" }, Ir = { class: "w-full min-w-max text-sm" }, jr = { class: "sticky top-0 z-[1]" }, Hr = { class: "border-b border-gray-200 bg-gray-50 dark:border-dark-600 dark:bg-dark-700" }, Kr = { class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400" }, Br = { class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400" }, Wr = { class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400" }, Yr = { class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400" }, Qr = { class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400" }, Xr = {
  key: 0,
  class: "px-3 py-2 text-left text-xs font-medium text-primary-600 dark:text-primary-400"
}, Jr = { class: "divide-y divide-gray-100 dark:divide-dark-600" }, Zr = { class: "px-3 py-2 text-gray-600 dark:text-gray-400" }, el = { class: "whitespace-nowrap px-3 py-2 text-gray-400 dark:text-gray-500" }, tl = { class: "whitespace-nowrap px-3 py-2 text-gray-900 dark:text-white" }, al = ["title"], ol = { class: "whitespace-nowrap px-3 py-2" }, sl = { class: "whitespace-nowrap px-3 py-2" }, rl = ["value", "placeholder", "onChange"], ll = {
  key: 0,
  class: "whitespace-nowrap px-3 py-2 font-medium text-primary-600 dark:text-primary-400"
}, il = { class: "px-2 py-2" }, nl = ["onClick"], dl = { class: "flex items-center gap-3 border-t border-gray-200 pt-4 dark:border-dark-600" }, ul = { class: "text-xs text-zo-alert-600 dark:text-zo-alert-400" }, pl = { class: "ml-auto flex items-center gap-3" }, cl = ["disabled"], ml = /* @__PURE__ */ Ne({
  __name: "GroupRateMultipliersModal",
  props: {
    show: { type: Boolean },
    group: {}
  },
  emits: ["close", "success"],
  setup(d, { emit: f }) {
    const _ = d, y = f, { t: g } = ot(), s = ha(), $ = k(!1), F = k(!1), S = k([]), w = k([]), K = k(""), X = k([]), J = k(!1), Z = k(null), G = k(null), B = k(1), te = k(10), P = k(null);
    let j, L = 0;
    const ae = M(() => {
      var C;
      switch ((C = _.group) == null ? void 0 : C.platform) {
        case "anthropic":
          return "text-zo-alert-700 dark:text-zo-alert-400";
        case "openai":
          return "text-zo-signal-700 dark:text-zo-signal-400";
        case "antigravity":
          return "text-purple-700 dark:text-purple-400";
        default:
          return "text-blue-700 dark:text-blue-400";
      }
    }), xe = M(() => P.value != null && P.value > 0 && P.value !== 1), _e = (C) => {
      var V;
      const E = C ?? ((V = _.group) == null ? void 0 : V.rate_multiplier) ?? 1;
      return P.value ? parseFloat((E * P.value).toFixed(6)) : E;
    }, he = M(() => {
      if (w.value.length !== S.value.length) return !0;
      const C = new Map(S.value.map((E) => [E.user_id, E.rate_multiplier ?? null]));
      return w.value.some((E) => C.get(E.user_id) !== (E.rate_multiplier ?? null));
    }), ge = M(() => {
      const C = (B.value - 1) * te.value;
      return w.value.slice(C, C + te.value);
    }), ke = (C) => C.map((E) => ({ ...E })), Ee = async () => {
      if (!_.group) return;
      const C = L;
      $.value = !0, S.value = [], w.value = [];
      try {
        const E = await Y.groups.getGroupRateMultipliers(_.group.id);
        if (C !== L) return;
        S.value = E.filter((V) => V.rate_multiplier != null), w.value = ke(S.value), ve();
      } catch (E) {
        if (C !== L) return;
        s.showError(g("admin.groups.failedToLoad")), console.error("Error loading group rate multipliers:", E);
      } finally {
        C === L && ($.value = !1);
      }
    }, ve = () => {
      const C = Math.max(1, Math.ceil(w.value.length / te.value));
      B.value > C && (B.value = C);
    };
    ye([() => _.show, () => {
      var C;
      return (C = _.group) == null ? void 0 : C.id;
    }], ([C]) => {
      L++, C && _.group && (B.value = 1, P.value = null, K.value = "", X.value = [], Z.value = null, G.value = null, Ee());
    });
    const we = (C) => {
      te.value = C, B.value = 1;
    }, st = () => {
      if (clearTimeout(j), Z.value = null, !K.value.trim()) {
        X.value = [], J.value = !1;
        return;
      }
      j = setTimeout(async () => {
        try {
          const C = await Y.users.list(1, 10, { search: K.value.trim() });
          X.value = C.items, J.value = !0;
        } catch {
          X.value = [];
        }
      }, 300);
    }, Ae = (C) => {
      Z.value = C, K.value = C.email, J.value = !1, X.value = [];
    }, Ce = () => {
      if (!Z.value || !G.value) return;
      const C = Z.value, E = w.value.findIndex((se) => se.user_id === C.id), V = {
        user_id: C.id,
        user_name: C.username || "",
        user_email: C.email,
        user_notes: C.notes || "",
        user_status: C.status || "active",
        rate_multiplier: G.value,
        rpm_override: null
      };
      E >= 0 ? w.value[E] = V : w.value.push(V), K.value = "", Z.value = null, G.value = null, ve();
    }, rt = (C, E) => {
      const V = w.value.find((pe) => pe.user_id === C);
      if (!V) return;
      if (E.trim() === "") {
        V.rate_multiplier = null;
        return;
      }
      const se = parseFloat(E);
      !Number.isFinite(se) || se <= 0 || (V.rate_multiplier = se);
    }, lt = (C) => {
      w.value = w.value.filter((E) => E.user_id !== C), ve();
    }, it = () => {
      if (!(!P.value || P.value <= 0)) {
        for (const C of w.value)
          C.rate_multiplier != null && (C.rate_multiplier = parseFloat((C.rate_multiplier * P.value).toFixed(6)));
        P.value = null;
      }
    }, Ie = () => {
      w.value = [];
    }, je = () => {
      w.value = ke(S.value), P.value = null, ve();
    }, z = async () => {
      if (_.group) {
        F.value = !0;
        try {
          const C = w.value.filter((E) => E.rate_multiplier != null).map((E) => ({
            user_id: E.user_id,
            rate_multiplier: E.rate_multiplier
          }));
          await Y.groups.batchSetGroupRateMultipliers(_.group.id, C), s.showSuccess(g("admin.groups.rateSaved")), y("success"), y("close");
        } catch (C) {
          s.showError(g("admin.groups.failedToSave")), console.error("Error saving rate multipliers:", C);
        } finally {
          F.value = !1;
        }
      }
    }, A = () => {
      he.value && (w.value = ke(S.value)), y("close");
    }, D = () => {
      J.value = !1;
    };
    return typeof document < "u" && document.addEventListener("click", D), ka(() => {
      L++, clearTimeout(j), document.removeEventListener("click", D);
    }), (C, E) => (u(), ne(kt, {
      show: d.show,
      title: r(g)("admin.groups.rateMultipliersTitle"),
      width: "wide",
      onClose: A
    }, {
      default: W(() => [
        d.group ? (u(), c("div", gr, [
          e("div", vr, [
            e("span", {
              class: N(["inline-flex items-center gap-1.5", ae.value])
            }, [
              h(Bt, {
                platform: d.group.platform,
                size: "sm"
              }, null, 8, ["platform"]),
              H(" " + l(r(g)("admin.groups.platforms." + d.group.platform, r(at)(d.group.platform))), 1)
            ], 2),
            E[5] || (E[5] = e("span", { class: "text-gray-400" }, "|", -1)),
            e("span", fr, l(d.group.name), 1),
            E[6] || (E[6] = e("span", { class: "text-gray-400" }, "|", -1)),
            e("span", br, l(r(g)("admin.groups.columns.rateMultiplier")) + ": " + l(d.group.rate_multiplier) + "x ", 1)
          ]),
          e("div", yr, [
            e("h4", xr, l(r(g)("admin.groups.addUserRate")), 1),
            e("div", hr, [
              e("div", kr, [
                R(e("input", {
                  "onUpdate:modelValue": E[0] || (E[0] = (V) => K.value = V),
                  type: "text",
                  autocomplete: "off",
                  class: "input w-full",
                  placeholder: r(g)("admin.groups.searchUserPlaceholder"),
                  onInput: st,
                  onFocus: E[1] || (E[1] = (V) => J.value = !0)
                }, null, 40, wr), [
                  [O, K.value]
                ]),
                J.value && X.value.length > 0 ? (u(), c("div", Cr, [
                  (u(!0), c(Q, null, ee(X.value, (V) => (u(), c("button", {
                    key: V.id,
                    type: "button",
                    class: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm hover:bg-gray-50 dark:hover:bg-dark-600",
                    onClick: (se) => Ae(V)
                  }, [
                    e("span", $r, "#" + l(V.id), 1),
                    e("span", Rr, l(V.username || V.email), 1),
                    V.username ? (u(), c("span", Pr, l(V.email), 1)) : x("", !0)
                  ], 8, Mr))), 128))
                ])) : x("", !0)
              ]),
              e("div", Er, [
                R(e("input", {
                  "onUpdate:modelValue": E[2] || (E[2] = (V) => G.value = V),
                  type: "number",
                  step: "0.001",
                  min: "0",
                  autocomplete: "off",
                  class: "hide-spinner input w-full",
                  placeholder: "1.0"
                }, null, 512), [
                  [
                    O,
                    G.value,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              e("button", {
                type: "button",
                class: "btn btn-primary shrink-0",
                disabled: !Z.value || !G.value,
                onClick: Ce
              }, l(r(g)("common.add")), 9, Sr)
            ]),
            w.value.length > 0 ? (u(), c("div", zr, [
              e("span", Vr, l(r(g)("admin.groups.batchAdjust")), 1),
              e("div", Ur, [
                E[7] || (E[7] = e("span", { class: "text-xs text-gray-400" }, "×", -1)),
                R(e("input", {
                  "onUpdate:modelValue": E[3] || (E[3] = (V) => P.value = V),
                  type: "number",
                  step: "0.1",
                  min: "0",
                  autocomplete: "off",
                  class: "hide-spinner w-20 rounded border border-gray-200 bg-white px-2 py-1 text-center text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500/20 dark:border-dark-500 dark:bg-dark-700 dark:focus:border-primary-500",
                  placeholder: "0.5"
                }, null, 512), [
                  [
                    O,
                    P.value,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                e("button", {
                  type: "button",
                  class: "btn btn-primary btn-sm shrink-0 px-2.5 py-1 text-xs",
                  disabled: !P.value || P.value <= 0,
                  onClick: it
                }, l(r(g)("admin.groups.applyMultiplier")), 9, Fr)
              ]),
              e("div", Ar, [
                e("button", {
                  type: "button",
                  class: "rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-100 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40",
                  onClick: Ie
                }, l(r(g)("admin.groups.clearAll")), 1)
              ])
            ])) : x("", !0)
          ]),
          $.value ? (u(), c("div", Tr, [...E[8] || (E[8] = [
            e("svg", {
              class: "h-6 w-6 animate-spin text-primary-500",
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
          ])])) : (u(), c("div", Or, [
            e("h4", Lr, l(r(g)("admin.groups.rateMultipliers")) + " (" + l(w.value.length) + ") ", 1),
            w.value.length === 0 ? (u(), c("div", Gr, l(r(g)("admin.groups.noRateMultipliers")), 1)) : (u(), c("div", qr, [
              e("div", Dr, [
                e("div", Nr, [
                  e("table", Ir, [
                    e("thead", jr, [
                      e("tr", Hr, [
                        e("th", Kr, l(r(g)("admin.groups.columns.userEmail")), 1),
                        E[9] || (E[9] = e("th", { class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400" }, "ID", -1)),
                        e("th", Br, l(r(g)("admin.groups.columns.userName")), 1),
                        e("th", Wr, l(r(g)("admin.groups.columns.userNotes")), 1),
                        e("th", Yr, l(r(g)("admin.groups.columns.userStatus")), 1),
                        e("th", Qr, l(r(g)("admin.groups.columns.rateMultiplier")), 1),
                        xe.value ? (u(), c("th", Xr, l(r(g)("admin.groups.finalRate")), 1)) : x("", !0),
                        E[10] || (E[10] = e("th", { class: "w-10 px-2 py-2" }, null, -1))
                      ])
                    ]),
                    e("tbody", Jr, [
                      (u(!0), c(Q, null, ee(ge.value, (V) => {
                        var se;
                        return u(), c("tr", {
                          key: V.user_id,
                          class: "hover:bg-gray-50 dark:hover:bg-dark-700/50"
                        }, [
                          e("td", Zr, l(V.user_email), 1),
                          e("td", el, l(V.user_id), 1),
                          e("td", tl, l(V.user_name || "-"), 1),
                          e("td", {
                            class: "max-w-[160px] truncate px-3 py-2 text-gray-500 dark:text-gray-400",
                            title: V.user_notes
                          }, l(V.user_notes || "-"), 9, al),
                          e("td", ol, [
                            e("span", {
                              class: N([
                                "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                                V.user_status === "active" ? "bg-zo-signal-100 text-zo-signal-700 dark:bg-zo-signal-900/30 dark:text-zo-signal-400" : "bg-gray-100 text-gray-600 dark:bg-dark-600 dark:text-gray-400"
                              ])
                            }, l(V.user_status), 3)
                          ]),
                          e("td", sl, [
                            e("input", {
                              type: "number",
                              step: "0.001",
                              min: "0.001",
                              autocomplete: "off",
                              value: V.rate_multiplier ?? "",
                              placeholder: String(((se = _.group) == null ? void 0 : se.rate_multiplier) ?? 1),
                              class: "hide-spinner w-20 rounded border border-gray-200 bg-white px-2 py-1 text-center text-sm font-medium transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500/20 dark:border-dark-500 dark:bg-dark-700 dark:focus:border-primary-500",
                              onChange: (pe) => rt(V.user_id, pe.target.value)
                            }, null, 40, rl)
                          ]),
                          xe.value ? (u(), c("td", ll, l(_e(V.rate_multiplier)), 1)) : x("", !0),
                          e("td", il, [
                            e("button", {
                              type: "button",
                              class: "rounded p-1 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400",
                              onClick: (pe) => lt(V.user_id)
                            }, [
                              h(T, {
                                name: "trash",
                                size: "sm"
                              })
                            ], 8, nl)
                          ])
                        ]);
                      }), 128))
                    ])
                  ])
                ])
              ]),
              h(wa, {
                total: w.value.length,
                page: B.value,
                "page-size": te.value,
                "onUpdate:page": E[4] || (E[4] = (V) => B.value = V),
                "onUpdate:pageSize": we
              }, null, 8, ["total", "page", "page-size"])
            ]))
          ])),
          e("div", dl, [
            he.value ? (u(), c(Q, { key: 0 }, [
              e("span", ul, l(r(g)("admin.groups.unsavedChanges")), 1),
              e("button", {
                type: "button",
                class: "text-xs font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
                onClick: je
              }, l(r(g)("admin.groups.revertChanges")), 1)
            ], 64)) : x("", !0),
            e("div", pl, [
              e("button", {
                type: "button",
                class: "btn btn-sm px-4 py-1.5",
                onClick: A
              }, l(r(g)("common.close")), 1),
              he.value ? (u(), c("button", {
                key: 0,
                type: "button",
                class: "btn btn-primary btn-sm px-4 py-1.5",
                disabled: F.value,
                onClick: z
              }, [
                F.value ? (u(), ne(T, {
                  key: 0,
                  name: "refresh",
                  size: "sm",
                  class: "mr-1 animate-spin"
                })) : x("", !0),
                H(" " + l(r(g)("common.save")), 1)
              ], 8, cl)) : x("", !0)
            ])
          ])
        ])) : x("", !0)
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), _l = /* @__PURE__ */ xo(ml, [["__scopeId", "data-v-6a0565b7"]]), gl = {
  key: 0,
  class: "space-y-4"
}, vl = { class: "flex flex-wrap items-center gap-3 rounded-lg bg-gray-50 px-4 py-2.5 text-sm dark:bg-dark-700" }, fl = { class: "font-medium text-gray-900 dark:text-white" }, bl = { class: "text-gray-600 dark:text-gray-400" }, yl = { class: "rounded-lg border border-gray-200 p-3 dark:border-dark-600" }, xl = { class: "mb-2 text-sm font-medium text-gray-700 dark:text-gray-300" }, hl = { class: "flex items-end gap-2" }, kl = { class: "relative flex-1" }, wl = ["placeholder"], Cl = {
  key: 0,
  class: "absolute left-0 right-0 top-full z-10 mt-1 max-h-48 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg dark:border-dark-500 dark:bg-dark-700"
}, Ml = ["onClick"], $l = { class: "text-gray-400" }, Rl = { class: "text-gray-900 dark:text-white" }, Pl = {
  key: 0,
  class: "text-xs text-gray-400"
}, El = { class: "w-24" }, Sl = ["disabled"], zl = {
  key: 0,
  class: "mt-3 flex items-center justify-end border-t border-gray-100 pt-3 dark:border-dark-600"
}, Vl = ["disabled"], Ul = {
  key: 0,
  class: "flex justify-center py-6"
}, Fl = { key: 1 }, Al = { class: "mb-2 text-sm font-medium text-gray-700 dark:text-gray-300" }, Tl = {
  key: 0,
  class: "py-6 text-center text-sm text-gray-400 dark:text-gray-500"
}, Ol = { key: 1 }, Ll = { class: "overflow-hidden rounded-lg border border-gray-200 dark:border-dark-600" }, Gl = { class: "max-h-[420px] overflow-auto" }, ql = { class: "w-full min-w-max text-sm" }, Dl = { class: "sticky top-0 z-[1]" }, Nl = { class: "border-b border-gray-200 bg-gray-50 dark:border-dark-600 dark:bg-dark-700" }, Il = { class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400" }, jl = { class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400" }, Hl = { class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400" }, Kl = { class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400" }, Bl = ["title"], Wl = { class: "divide-y divide-gray-100 dark:divide-dark-600" }, Yl = { class: "px-3 py-2 text-gray-600 dark:text-gray-400" }, Ql = { class: "whitespace-nowrap px-3 py-2 text-gray-400 dark:text-gray-500" }, Xl = { class: "whitespace-nowrap px-3 py-2 text-gray-900 dark:text-white" }, Jl = ["title"], Zl = { class: "whitespace-nowrap px-3 py-2" }, ei = { class: "whitespace-nowrap px-3 py-2" }, ti = ["value", "onChange"], ai = { class: "px-2 py-2" }, oi = ["onClick"], si = { class: "flex items-center gap-3 border-t border-gray-200 pt-4 dark:border-dark-600" }, ri = { class: "text-xs text-zo-alert-600 dark:text-zo-alert-400" }, li = { class: "ml-auto flex items-center gap-3" }, ii = ["disabled"], ni = /* @__PURE__ */ Ne({
  __name: "GroupRPMOverridesModal",
  props: {
    show: { type: Boolean },
    group: {}
  },
  emits: ["close", "success"],
  setup(d, { emit: f }) {
    const _ = d, y = f, { t: g } = ot(), s = ha(), $ = k(!1), F = k(!1), S = k([]), w = k([]), K = k(""), X = k([]), J = k(!1), Z = k(null), G = k(null), B = k(1), te = k(10);
    let P, j = 0;
    const L = M(() => {
      var z;
      switch ((z = _.group) == null ? void 0 : z.platform) {
        case "anthropic":
          return "text-zo-alert-700 dark:text-zo-alert-400";
        case "openai":
          return "text-zo-signal-700 dark:text-zo-signal-400";
        case "antigravity":
          return "text-purple-700 dark:text-purple-400";
        default:
          return "text-blue-700 dark:text-blue-400";
      }
    }), ae = M(() => {
      if (w.value.length !== S.value.length) return !0;
      const z = new Map(S.value.map((A) => [A.user_id, A.rpm_override]));
      return w.value.some((A) => z.get(A.user_id) !== A.rpm_override);
    }), xe = M(() => {
      const z = (B.value - 1) * te.value;
      return w.value.slice(z, z + te.value);
    }), _e = (z) => z.map((A) => ({ ...A })), he = async () => {
      if (!_.group) return;
      const z = j;
      $.value = !0, S.value = [], w.value = [];
      try {
        const A = await Y.groups.getGroupRPMOverrides(_.group.id);
        if (z !== j) return;
        S.value = A, w.value = _e(S.value), ge();
      } catch (A) {
        if (z !== j) return;
        s.showError(g("admin.groups.failedToLoad")), console.error("Error loading RPM overrides:", A);
      } finally {
        z === j && ($.value = !1);
      }
    }, ge = () => {
      const z = Math.max(1, Math.ceil(w.value.length / te.value));
      B.value > z && (B.value = z);
    };
    ye([() => _.show, () => {
      var z;
      return (z = _.group) == null ? void 0 : z.id;
    }], ([z]) => {
      j++, z && _.group && (B.value = 1, K.value = "", X.value = [], Z.value = null, G.value = null, he());
    });
    const ke = (z) => {
      te.value = z, B.value = 1;
    }, Ee = () => {
      if (clearTimeout(P), Z.value = null, !K.value.trim()) {
        X.value = [], J.value = !1;
        return;
      }
      P = setTimeout(async () => {
        try {
          const z = await Y.users.list(1, 10, { search: K.value.trim() });
          X.value = z.items, J.value = !0;
        } catch {
          X.value = [];
        }
      }, 300);
    }, ve = (z) => {
      Z.value = z, K.value = z.email, J.value = !1, X.value = [];
    }, we = () => {
      if (!Z.value || G.value == null || G.value < 0) return;
      const z = Z.value, A = w.value.findIndex((C) => C.user_id === z.id), D = {
        user_id: z.id,
        user_name: z.username || "",
        user_email: z.email,
        user_notes: z.notes || "",
        user_status: z.status || "active",
        rpm_override: G.value
      };
      A >= 0 ? w.value[A] = D : w.value.push(D), K.value = "", Z.value = null, G.value = null, ge();
    }, st = (z, A) => {
      if (!A.trim()) return;
      const D = Number(A);
      if (!Number.isInteger(D) || D < 0) return;
      const C = w.value.find((E) => E.user_id === z);
      C && (C.rpm_override = D);
    }, Ae = (z) => {
      w.value = w.value.filter((A) => A.user_id !== z), ge();
    }, Ce = k(!1), rt = async () => {
      if (!(!_.group || Ce.value)) {
        Ce.value = !0;
        try {
          await Y.groups.clearGroupRPMOverrides(_.group.id), w.value = [], S.value = [], s.showSuccess(g("admin.groups.rpmSaved"));
        } catch (z) {
          s.showError(g("admin.groups.failedToSave")), console.error("Error clearing RPM overrides:", z);
        } finally {
          Ce.value = !1;
        }
      }
    }, lt = () => {
      w.value = _e(S.value), ge();
    }, it = async () => {
      if (_.group) {
        F.value = !0;
        try {
          const z = w.value.map((A) => ({
            user_id: A.user_id,
            rpm_override: A.rpm_override
          }));
          await Y.groups.batchSetGroupRPMOverrides(_.group.id, z), s.showSuccess(g("admin.groups.rpmSaved")), y("success"), y("close");
        } catch (z) {
          s.showError(g("admin.groups.failedToSave")), console.error("Error saving RPM overrides:", z);
        } finally {
          F.value = !1;
        }
      }
    }, Ie = () => {
      ae.value && (w.value = _e(S.value)), y("close");
    }, je = () => {
      J.value = !1;
    };
    return typeof document < "u" && document.addEventListener("click", je), ka(() => {
      j++, clearTimeout(P), typeof document < "u" && document.removeEventListener("click", je);
    }), (z, A) => (u(), ne(kt, {
      show: d.show,
      title: r(g)("admin.groups.rpmOverridesTitle"),
      width: "wide",
      onClose: Ie
    }, {
      default: W(() => [
        d.group ? (u(), c("div", gl, [
          e("div", vl, [
            e("span", {
              class: N(["inline-flex items-center gap-1.5", L.value])
            }, [
              h(Bt, {
                platform: d.group.platform,
                size: "sm"
              }, null, 8, ["platform"]),
              H(" " + l(r(g)("admin.groups.platforms." + d.group.platform, r(at)(d.group.platform))), 1)
            ], 2),
            A[4] || (A[4] = e("span", { class: "text-gray-400" }, "|", -1)),
            e("span", fl, l(d.group.name), 1),
            A[5] || (A[5] = e("span", { class: "text-gray-400" }, "|", -1)),
            e("span", bl, l(r(g)("admin.groups.groupRpmDefault")) + ": " + l(d.group.rpm_limit || 0), 1)
          ]),
          e("div", yl, [
            e("h4", xl, l(r(g)("admin.groups.addUserRpm")), 1),
            e("div", hl, [
              e("div", kl, [
                R(e("input", {
                  "onUpdate:modelValue": A[0] || (A[0] = (D) => K.value = D),
                  type: "text",
                  autocomplete: "off",
                  class: "input w-full",
                  placeholder: r(g)("admin.groups.searchUserPlaceholder"),
                  onInput: Ee,
                  onFocus: A[1] || (A[1] = (D) => J.value = !0)
                }, null, 40, wl), [
                  [O, K.value]
                ]),
                J.value && X.value.length > 0 ? (u(), c("div", Cl, [
                  (u(!0), c(Q, null, ee(X.value, (D) => (u(), c("button", {
                    key: D.id,
                    type: "button",
                    class: "flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm hover:bg-gray-50 dark:hover:bg-dark-600",
                    onClick: (C) => ve(D)
                  }, [
                    e("span", $l, "#" + l(D.id), 1),
                    e("span", Rl, l(D.username || D.email), 1),
                    D.username ? (u(), c("span", Pl, l(D.email), 1)) : x("", !0)
                  ], 8, Ml))), 128))
                ])) : x("", !0)
              ]),
              e("div", El, [
                R(e("input", {
                  "onUpdate:modelValue": A[2] || (A[2] = (D) => G.value = D),
                  type: "number",
                  step: "1",
                  min: "0",
                  autocomplete: "off",
                  class: "hide-spinner input w-full",
                  placeholder: "100"
                }, null, 512), [
                  [
                    O,
                    G.value,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              e("button", {
                type: "button",
                class: "btn btn-primary shrink-0",
                disabled: !Z.value || G.value == null || G.value < 0,
                onClick: we
              }, l(r(g)("common.add")), 9, Sl)
            ]),
            w.value.length > 0 ? (u(), c("div", zl, [
              e("button", {
                type: "button",
                disabled: Ce.value,
                class: "rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-100 disabled:opacity-50 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40",
                onClick: rt
              }, [
                Ce.value ? (u(), ne(T, {
                  key: 0,
                  name: "refresh",
                  size: "sm",
                  class: "mr-1 inline animate-spin"
                })) : x("", !0),
                H(" " + l(r(g)("admin.groups.clearAll")), 1)
              ], 8, Vl)
            ])) : x("", !0)
          ]),
          $.value ? (u(), c("div", Ul, [...A[6] || (A[6] = [
            e("svg", {
              class: "h-6 w-6 animate-spin text-primary-500",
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
          ])])) : (u(), c("div", Fl, [
            e("h4", Al, l(r(g)("admin.groups.rpmOverrides")) + " (" + l(w.value.length) + ") ", 1),
            w.value.length === 0 ? (u(), c("div", Tl, l(r(g)("admin.groups.noRpmOverrides")), 1)) : (u(), c("div", Ol, [
              e("div", Ll, [
                e("div", Gl, [
                  e("table", ql, [
                    e("thead", Dl, [
                      e("tr", Nl, [
                        e("th", Il, l(r(g)("admin.groups.columns.userEmail")), 1),
                        A[7] || (A[7] = e("th", { class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400" }, "ID", -1)),
                        e("th", jl, l(r(g)("admin.groups.columns.userName")), 1),
                        e("th", Hl, l(r(g)("admin.groups.columns.userNotes")), 1),
                        e("th", Kl, l(r(g)("admin.groups.columns.userStatus")), 1),
                        e("th", {
                          class: "px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400",
                          title: r(g)("admin.groups.columns.rpmOverrideHint")
                        }, l(r(g)("admin.groups.columns.rpmOverride")), 9, Bl),
                        A[8] || (A[8] = e("th", { class: "w-10 px-2 py-2" }, null, -1))
                      ])
                    ]),
                    e("tbody", Wl, [
                      (u(!0), c(Q, null, ee(xe.value, (D) => (u(), c("tr", {
                        key: D.user_id,
                        class: "hover:bg-gray-50 dark:hover:bg-dark-700/50"
                      }, [
                        e("td", Yl, l(D.user_email), 1),
                        e("td", Ql, l(D.user_id), 1),
                        e("td", Xl, l(D.user_name || "-"), 1),
                        e("td", {
                          class: "max-w-[160px] truncate px-3 py-2 text-gray-500 dark:text-gray-400",
                          title: D.user_notes
                        }, l(D.user_notes || "-"), 9, Jl),
                        e("td", Zl, [
                          e("span", {
                            class: N([
                              "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                              D.user_status === "active" ? "bg-zo-signal-100 text-zo-signal-700 dark:bg-zo-signal-900/30 dark:text-zo-signal-400" : "bg-gray-100 text-gray-600 dark:bg-dark-600 dark:text-gray-400"
                            ])
                          }, l(D.user_status), 3)
                        ]),
                        e("td", ei, [
                          e("input", {
                            type: "number",
                            step: "1",
                            min: "0",
                            autocomplete: "off",
                            value: D.rpm_override,
                            class: "hide-spinner w-20 rounded border border-gray-200 bg-white px-2 py-1 text-center text-sm font-medium transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500/20 dark:border-dark-500 dark:bg-dark-700 dark:focus:border-primary-500",
                            onChange: (C) => st(D.user_id, C.target.value)
                          }, null, 40, ti)
                        ]),
                        e("td", ai, [
                          e("button", {
                            type: "button",
                            class: "rounded p-1 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400",
                            onClick: (C) => Ae(D.user_id)
                          }, [
                            h(T, {
                              name: "trash",
                              size: "sm"
                            })
                          ], 8, oi)
                        ])
                      ]))), 128))
                    ])
                  ])
                ])
              ]),
              h(wa, {
                total: w.value.length,
                page: B.value,
                "page-size": te.value,
                "onUpdate:page": A[3] || (A[3] = (D) => B.value = D),
                "onUpdate:pageSize": ke
              }, null, 8, ["total", "page", "page-size"])
            ]))
          ])),
          e("div", si, [
            ae.value ? (u(), c(Q, { key: 0 }, [
              e("span", ri, l(r(g)("admin.groups.unsavedChanges")), 1),
              e("button", {
                type: "button",
                class: "text-xs font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300",
                onClick: lt
              }, l(r(g)("admin.groups.revertChanges")), 1)
            ], 64)) : x("", !0),
            e("div", li, [
              e("button", {
                type: "button",
                class: "btn btn-sm px-4 py-1.5",
                onClick: Ie
              }, l(r(g)("common.close")), 1),
              ae.value ? (u(), c("button", {
                key: 0,
                type: "button",
                class: "btn btn-primary btn-sm px-4 py-1.5",
                disabled: F.value,
                onClick: it
              }, [
                F.value ? (u(), ne(T, {
                  key: 0,
                  name: "refresh",
                  size: "sm",
                  class: "mr-1 animate-spin"
                })) : x("", !0),
                H(" " + l(r(g)("common.save")), 1)
              ], 8, ii)) : x("", !0)
            ])
          ])
        ])) : x("", !0)
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), di = /* @__PURE__ */ xo(ni, [["__scopeId", "data-v-6d2da88a"]]), ui = { class: "mb-1.5 flex items-center justify-between gap-3" }, pi = { class: "input-label mb-0" }, ci = ["aria-expanded"], mi = {
  key: 0,
  class: "dropdown right-0 mt-1 min-w-[10rem]"
}, _i = ["data-locale", "onClick"], gi = ["value", "required", "placeholder"], vi = ["value", "required", "placeholder"], po = /* @__PURE__ */ Ne({
  inheritAttrs: !1,
  __name: "GroupI18nField",
  props: {
    label: {},
    modelValue: {},
    i18n: {},
    field: {},
    multiline: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    placeholder: { default: "" }
  },
  emits: ["update:modelValue", "update:i18n"],
  setup(d, { emit: f }) {
    const _ = d, y = f, { t: g } = ot(), s = k(""), $ = M(() => [
      {
        code: "",
        label: g("admin.groups.i18nField.default"),
        active: s.value === ""
      },
      ...ro.map((P) => {
        var j;
        return {
          code: P.code,
          label: g(
            (j = _.i18n[P.code]) != null && j[_.field] ? "admin.groups.i18nField.edit" : "admin.groups.i18nField.add",
            { language: P.name }
          ),
          active: s.value === P.code
        };
      })
    ]), F = M(
      () => {
        var P;
        return ((P = ro.find((j) => j.code === s.value)) == null ? void 0 : P.name) ?? "";
      }
    ), S = M(
      () => F.value || g("admin.groups.i18nField.default")
    ), w = M(
      () => {
        var P;
        return s.value ? ((P = _.i18n[s.value]) == null ? void 0 : P[_.field]) ?? "" : _.modelValue;
      }
    ), K = M(
      () => s.value ? g("admin.groups.i18nField.placeholder", { language: F.value }) : _.placeholder
    );
    function X(P) {
      const j = P.target.value;
      if (!s.value) {
        y("update:modelValue", j);
        return;
      }
      y("update:i18n", {
        ..._.i18n,
        [s.value]: { ..._.i18n[s.value], [_.field]: j }
      });
    }
    const J = k(null);
    async function Z(P) {
      var j;
      G.value = !1, s.value = P, await Zs(), (j = J.value) == null || j.focus();
    }
    const G = k(!1), B = k(null);
    function te(P) {
      B.value && !B.value.contains(P.target) && (G.value = !1);
    }
    return ho(() => {
      document.addEventListener("click", te);
    }), Js(() => {
      document.removeEventListener("click", te);
    }), (P, j) => (u(), c("div", null, [
      e("div", ui, [
        e("label", pi, l(d.label), 1),
        e("div", {
          ref_key: "menuRef",
          ref: B,
          class: "relative"
        }, [
          e("button", {
            type: "button",
            "data-testid": "group-i18n-menu",
            class: N([
              "flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium transition-colors",
              s.value ? "bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400" : "text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-dark-400 dark:hover:bg-dark-700 dark:hover:text-gray-200"
            ]),
            "aria-expanded": G.value,
            onClick: j[0] || (j[0] = (L) => G.value = !G.value)
          }, [
            h(T, {
              name: "globe",
              size: "sm"
            }),
            e("span", null, l(S.value), 1),
            h(T, {
              name: "chevronDown",
              size: "xs",
              class: N(["transition-transform duration-200", { "rotate-180": G.value }])
            }, null, 8, ["class"])
          ], 10, ci),
          G.value ? (u(), c("div", mi, [
            (u(!0), c(Q, null, ee($.value, (L) => (u(), c("button", {
              key: L.code,
              type: "button",
              "data-locale": L.code || "default",
              class: N(["dropdown-item w-full whitespace-nowrap text-left", {
                "bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400": L.active
              }]),
              onClick: (ae) => Z(L.code)
            }, [
              e("span", null, l(L.label), 1),
              L.active ? (u(), ne(T, {
                key: 0,
                name: "check",
                size: "sm",
                class: "ml-auto text-primary-500"
              })) : x("", !0)
            ], 10, _i))), 128))
          ])) : x("", !0)
        ], 512)
      ]),
      d.multiline ? (u(), c("textarea", so({ key: 0 }, P.$attrs, {
        ref_key: "controlRef",
        ref: J,
        class: "input",
        value: w.value,
        required: d.required && !s.value,
        placeholder: K.value,
        onInput: X
      }), null, 16, gi)) : (u(), c("input", so({ key: 1 }, P.$attrs, {
        ref_key: "controlRef",
        ref: J,
        type: "text",
        class: "input",
        value: w.value,
        required: d.required && !s.value,
        placeholder: K.value,
        onInput: X
      }), null, 16, vi))
    ]));
  }
}), fi = ["id"], bi = { class: "flex justify-end gap-3 pt-4" }, yi = ["form", "disabled"], xi = {
  key: 0,
  class: "-ml-1 mr-2 h-4 w-4 animate-spin",
  fill: "none",
  viewBox: "0 0 24 24"
}, hi = /* @__PURE__ */ Ne({
  __name: "GroupEditorDialog",
  props: {
    mode: {},
    show: { type: Boolean },
    title: {},
    ready: { type: Boolean, default: !0 },
    submitting: { type: Boolean }
  },
  emits: ["close", "submit"],
  setup(d, { emit: f }) {
    const _ = d, y = f, { t: g } = ot(), s = M(() => `${_.mode}-group-form`), $ = M(() => g(_.mode === "edit" ? "admin.groups.updating" : "admin.groups.creating")), F = M(() => g(_.mode === "edit" ? "common.update" : "common.create"));
    return (S, w) => (u(), ne(kt, {
      show: d.show,
      title: d.title,
      width: "normal",
      onClose: w[2] || (w[2] = (K) => y("close"))
    }, {
      footer: W(() => [
        e("div", bi, [
          e("button", {
            type: "button",
            class: "btn btn-secondary",
            onClick: w[1] || (w[1] = (K) => y("close"))
          }, l(r(g)("common.cancel")), 1),
          e("button", {
            type: "submit",
            form: s.value,
            disabled: d.submitting,
            class: "btn btn-primary",
            "data-tour": "group-form-submit"
          }, [
            d.submitting ? (u(), c("svg", xi, [...w[3] || (w[3] = [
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
            ])])) : x("", !0),
            H(" " + l(d.submitting ? $.value : F.value), 1)
          ], 8, yi)
        ])
      ]),
      default: W(() => [
        d.ready ? (u(), c("form", {
          key: 0,
          id: s.value,
          class: "space-y-5",
          onSubmit: w[0] || (w[0] = fa((K) => y("submit"), ["prevent"]))
        }, [
          er(S.$slots, "default")
        ], 40, fi)) : x("", !0)
      ]),
      _: 3
    }, 8, ["show", "title"]));
  }
}), ki = { class: "flex flex-col gap-1" }, wi = { class: "flex items-center gap-1" }, Ci = { class: "font-mono" }, Mi = { class: "font-mono" }, $i = {
  key: 0,
  class: "flex items-center gap-1"
}, Ri = { class: "font-mono" }, Pi = { class: "font-mono" }, Ei = {
  key: 1,
  class: "flex items-center gap-1"
}, Si = { class: "font-mono" }, zi = { class: "font-mono" }, Vi = /* @__PURE__ */ Ne({
  __name: "GroupCapacityBadge",
  props: {
    concurrencyUsed: { default: 0 },
    concurrencyMax: { default: 0 },
    sessionsUsed: { default: 0 },
    sessionsMax: { default: 0 },
    rpmUsed: { default: 0 },
    rpmMax: { default: 0 }
  },
  setup(d) {
    function f(_, y) {
      return y > 0 && _ >= y ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" : _ > 0 ? "bg-zo-alert-100 text-zo-alert-700 dark:bg-zo-alert-900/30 dark:text-zo-alert-400" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400";
    }
    return (_, y) => (u(), c("div", ki, [
      e("div", wi, [
        e("span", {
          class: N([
            "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium",
            f(d.concurrencyUsed, d.concurrencyMax)
          ])
        }, [
          y[0] || (y[0] = e("svg", {
            class: "h-2.5 w-2.5",
            fill: "none",
            viewBox: "0 0 24 24",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [
            e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              d: "M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
            })
          ], -1)),
          e("span", Ci, l(d.concurrencyUsed), 1),
          y[1] || (y[1] = e("span", { class: "text-gray-400 dark:text-gray-500" }, "/", -1)),
          e("span", Mi, l(d.concurrencyMax), 1)
        ], 2)
      ]),
      d.sessionsMax > 0 ? (u(), c("div", $i, [
        e("span", {
          class: N([
            "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium",
            f(d.sessionsUsed, d.sessionsMax)
          ])
        }, [
          y[2] || (y[2] = e("svg", {
            class: "h-2.5 w-2.5",
            fill: "none",
            viewBox: "0 0 24 24",
            stroke: "currentColor",
            "stroke-width": "2"
          }, [
            e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              d: "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
            })
          ], -1)),
          e("span", Ri, l(d.sessionsUsed), 1),
          y[3] || (y[3] = e("span", { class: "text-gray-400 dark:text-gray-500" }, "/", -1)),
          e("span", Pi, l(d.sessionsMax), 1)
        ], 2)
      ])) : x("", !0),
      d.rpmMax > 0 ? (u(), c("div", Ei, [
        e("span", {
          class: N([
            "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium",
            f(d.rpmUsed, d.rpmMax)
          ])
        }, [
          y[4] || (y[4] = e("svg", {
            class: "h-2.5 w-2.5",
            fill: "none",
            viewBox: "0 0 24 24",
            "stroke-width": "1.5",
            stroke: "currentColor"
          }, [
            e("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              d: "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            })
          ], -1)),
          e("span", Si, l(d.rpmUsed), 1),
          y[5] || (y[5] = e("span", { class: "text-gray-400 dark:text-gray-500" }, "/", -1)),
          e("span", zi, l(d.rpmMax), 1)
        ], 2)
      ])) : x("", !0)
    ]));
  }
}), Ui = [
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh",
  "max"
], ko = (d) => Ht(d) ? Ui : [];
function Ht(d) {
  return d === "openai" || d === "composite";
}
function Fi(d) {
  return ko(d).map((f) => ({
    value: f,
    label: f
  }));
}
function De(d, f) {
  const _ = (f == null ? void 0 : f.trim().toLowerCase()) ?? "";
  return ko(d).some(
    (y) => y === _
  ) ? _ : "";
}
let co = 0;
function wo(d = {}) {
  return co += 1, {
    id: `reasoning-effort-mapping-${co}`,
    from: d.from ?? "",
    to: d.to ?? ""
  };
}
function _a(d, f = "openai") {
  return (d ?? []).flatMap((_) => {
    const y = De(f, _.from), g = De(f, _.to);
    return y && g ? [wo({ from: y, to: g })] : [];
  });
}
function Dt(d) {
  return d.map((f) => ({
    from: f.from.trim(),
    to: f.to.trim()
  }));
}
function Ai(d, f = "openai") {
  const _ = {}, y = /* @__PURE__ */ new Map();
  return d.forEach((g) => {
    const s = g.from.trim(), $ = g.to.trim();
    if (!s)
      _[g.id] = { ..._[g.id], from: "fromRequired" };
    else if (!De(f, s))
      _[g.id] = { ..._[g.id], from: "unsupportedFrom" };
    else {
      const F = s.toLowerCase();
      y.set(F, [...y.get(F) ?? [], g]);
    }
    $ ? De(f, $) || (_[g.id] = { ..._[g.id], to: "unsupportedTo" }) : _[g.id] = { ..._[g.id], to: "toRequired" };
  }), y.forEach((g) => {
    g.length < 2 || g.forEach((s) => {
      _[s.id] = { ..._[s.id], from: "duplicateFrom" };
    });
  }), _;
}
const Ti = { class: "space-y-4" }, Oi = ["for"], Li = { class: "input-hint" }, Gi = { class: "border-t border-gray-200 pt-4 dark:border-dark-600" }, qi = { class: "mb-3 flex items-center justify-between gap-3" }, Di = { class: "input-label mb-0" }, Ni = {
  key: 0,
  class: "space-y-2"
}, Ii = { class: "grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto] md:items-start" }, ji = ["for"], Hi = ["id"], Ki = { class: "hidden pt-8 text-gray-400 md:block dark:text-dark-400" }, Bi = ["for"], Wi = ["id"], Yi = ["title", "aria-label", "onClick"], Qi = /* @__PURE__ */ Ne({
  __name: "ReasoningEffortPolicyFields",
  props: {
    idPrefix: {},
    platform: {},
    maxEffort: {},
    mappings: {}
  },
  emits: ["update:maxEffort", "update:mappings"],
  setup(d, { expose: f, emit: _ }) {
    const y = d, g = _, { t: s } = ot(), $ = k(!1), F = M(
      () => Fi(y.platform)
    ), S = M(
      () => Ai(y.mappings, y.platform)
    ), w = (P) => P == null ? "" : String(P), K = (P) => {
      g("update:maxEffort", w(P));
    }, X = (P, j, L) => {
      g(
        "update:mappings",
        y.mappings.map(
          (ae) => ae.id === P ? { ...ae, [j]: w(L) } : ae
        )
      );
    }, J = () => {
      g("update:mappings", [
        ...y.mappings,
        wo()
      ]);
    }, Z = (P) => {
      g(
        "update:mappings",
        y.mappings.filter((j) => j.id !== P)
      );
    }, G = (P) => P ? s(`admin.groups.form.${P}`) : "";
    return f({ validate: () => ($.value = !0, Object.keys(S.value).length === 0), resetValidation: () => {
      $.value = !1;
    } }), (P, j) => (u(), c("div", Ti, [
      e("div", null, [
        e("label", {
          for: `${d.idPrefix}-max-effort`,
          class: "input-label"
        }, l(r(s)("admin.groups.form.maxReasoningEffort")), 9, Oi),
        h(re, {
          id: `${d.idPrefix}-max-effort`,
          "model-value": d.maxEffort,
          options: F.value,
          placeholder: r(s)("admin.groups.form.maxReasoningEffortUnlimited"),
          "aria-label": r(s)("admin.groups.form.maxReasoningEffort"),
          searchable: !1,
          clearable: "",
          "onUpdate:modelValue": K
        }, null, 8, ["id", "model-value", "options", "placeholder", "aria-label"]),
        e("p", Li, l(r(s)("admin.groups.form.maxReasoningEffortHint")), 1)
      ]),
      e("div", Gi, [
        e("div", qi, [
          e("label", Di, l(r(s)("admin.groups.form.reasoningEffortMappings")), 1),
          e("button", {
            type: "button",
            class: "inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-primary-600 transition-colors hover:bg-primary-50 hover:text-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500/30 dark:text-primary-400 dark:hover:bg-primary-900/20 dark:hover:text-primary-300",
            onClick: J
          }, [
            h(T, {
              name: "plus",
              size: "sm"
            }),
            H(" " + l(r(s)("admin.groups.form.addReasoningEffortMapping")), 1)
          ])
        ]),
        d.mappings.length > 0 ? (u(), c("div", Ni, [
          (u(!0), c(Q, null, ee(d.mappings, (L) => {
            var ae, xe, _e, he, ge, ke, Ee, ve;
            return u(), c("div", {
              key: L.id,
              class: "rounded-lg border border-gray-200 bg-gray-50/40 p-3 dark:border-dark-600 dark:bg-dark-800/40"
            }, [
              e("div", Ii, [
                e("div", null, [
                  e("label", {
                    for: `${d.idPrefix}-${L.id}-from`,
                    class: "input-label"
                  }, l(r(s)("admin.groups.form.reasoningEffortFrom")), 9, ji),
                  h(re, {
                    id: `${d.idPrefix}-${L.id}-from`,
                    "model-value": L.from,
                    options: F.value,
                    placeholder: r(s)("admin.groups.form.reasoningEffortFromPlaceholder"),
                    error: $.value && !!((ae = S.value[L.id]) != null && ae.from),
                    "aria-label": r(s)("admin.groups.form.reasoningEffortFrom"),
                    "aria-describedby": $.value && ((xe = S.value[L.id]) != null && xe.from) ? `${d.idPrefix}-${L.id}-from-error` : void 0,
                    searchable: !1,
                    clearable: "",
                    "onUpdate:modelValue": (we) => X(L.id, "from", we)
                  }, null, 8, ["id", "model-value", "options", "placeholder", "error", "aria-label", "aria-describedby", "onUpdate:modelValue"]),
                  $.value && ((_e = S.value[L.id]) != null && _e.from) ? (u(), c("p", {
                    key: 0,
                    id: `${d.idPrefix}-${L.id}-from-error`,
                    class: "mt-1 text-xs text-red-600 dark:text-red-400",
                    role: "alert"
                  }, l(G((he = S.value[L.id]) == null ? void 0 : he.from)), 9, Hi)) : x("", !0)
                ]),
                e("div", Ki, [
                  h(T, {
                    name: "arrowRight",
                    size: "sm"
                  })
                ]),
                e("div", null, [
                  e("label", {
                    for: `${d.idPrefix}-${L.id}-to`,
                    class: "input-label"
                  }, l(r(s)("admin.groups.form.reasoningEffortTo")), 9, Bi),
                  h(re, {
                    id: `${d.idPrefix}-${L.id}-to`,
                    "model-value": L.to,
                    options: F.value,
                    placeholder: r(s)("admin.groups.form.reasoningEffortToPlaceholder"),
                    error: $.value && !!((ge = S.value[L.id]) != null && ge.to),
                    "aria-label": r(s)("admin.groups.form.reasoningEffortTo"),
                    "aria-describedby": $.value && ((ke = S.value[L.id]) != null && ke.to) ? `${d.idPrefix}-${L.id}-to-error` : void 0,
                    searchable: !1,
                    clearable: "",
                    "onUpdate:modelValue": (we) => X(L.id, "to", we)
                  }, null, 8, ["id", "model-value", "options", "placeholder", "error", "aria-label", "aria-describedby", "onUpdate:modelValue"]),
                  $.value && ((Ee = S.value[L.id]) != null && Ee.to) ? (u(), c("p", {
                    key: 0,
                    id: `${d.idPrefix}-${L.id}-to-error`,
                    class: "mt-1 text-xs text-red-600 dark:text-red-400",
                    role: "alert"
                  }, l(G((ve = S.value[L.id]) == null ? void 0 : ve.to)), 9, Wi)) : x("", !0)
                ]),
                e("button", {
                  type: "button",
                  class: "flex h-11 w-11 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30 md:mt-6 dark:hover:bg-red-900/20 dark:hover:text-red-400",
                  title: r(s)("admin.groups.form.removeReasoningEffortMapping"),
                  "aria-label": r(s)("admin.groups.form.removeReasoningEffortMapping"),
                  onClick: (we) => Z(L.id)
                }, [
                  h(T, {
                    name: "trash",
                    size: "sm"
                  })
                ], 8, Yi)
              ])
            ]);
          }), 128))
        ])) : x("", !0)
      ])
    ]));
  }
});
function Wt() {
  return {
    allow_messages_dispatch: !1,
    opus_mapped_model: "gpt-5.4",
    sonnet_mapped_model: "gpt-5.3-codex",
    haiku_mapped_model: "gpt-5.4-mini",
    exact_model_mappings: []
  };
}
function Xi(d) {
  var y, g, s;
  const f = Wt(), _ = Object.entries((d == null ? void 0 : d.exact_model_mappings) || {}).sort(([$], [F]) => $.localeCompare(F)).map(([$, F]) => ({ claude_model: $, target_model: F }));
  return {
    allow_messages_dispatch: !1,
    opus_mapped_model: ((y = d == null ? void 0 : d.opus_mapped_model) == null ? void 0 : y.trim()) || f.opus_mapped_model,
    sonnet_mapped_model: ((g = d == null ? void 0 : d.sonnet_mapped_model) == null ? void 0 : g.trim()) || f.sonnet_mapped_model,
    haiku_mapped_model: ((s = d == null ? void 0 : d.haiku_mapped_model) == null ? void 0 : s.trim()) || f.haiku_mapped_model,
    exact_model_mappings: _
  };
}
function mo(d) {
  const f = Object.fromEntries(
    d.exact_model_mappings.map((_) => [_.claude_model.trim(), _.target_model.trim()]).filter(([_, y]) => _ && y)
  );
  return {
    opus_mapped_model: d.opus_mapped_model.trim(),
    sonnet_mapped_model: d.sonnet_mapped_model.trim(),
    haiku_mapped_model: d.haiku_mapped_model.trim(),
    exact_model_mappings: f
  };
}
function Nt(d) {
  const f = Wt();
  d.allow_messages_dispatch = f.allow_messages_dispatch, d.opus_mapped_model = f.opus_mapped_model, d.sonnet_mapped_model = f.sonnet_mapped_model, d.haiku_mapped_model = f.haiku_mapped_model, d.exact_model_mappings = [];
}
const ga = (d) => ({
  enabled: (d == null ? void 0 : d.enabled) ?? !1,
  savedModels: ba((d == null ? void 0 : d.models) ?? []),
  items: []
}), Ji = (d, f) => {
  const _ = ba(f), y = new Set(
    d.items.filter((S) => S.selected).map((S) => S.id)
  ), g = new Set(d.items.map((S) => S.id)), s = new Set(d.savedModels), $ = d.items.length > 0, F = ba([
    ...d.items.map((S) => S.id),
    ...d.savedModels,
    ..._
  ]);
  d.items = F.map((S) => {
    const w = $ ? y.has(S) : d.savedModels.length > 0 ? s.has(S) : _.includes(S);
    return {
      id: S,
      selected: w && (g.has(S) || s.has(S) || d.savedModels.length === 0)
    };
  });
}, Zi = (d) => {
  d.items.forEach((f) => {
    f.selected = !0;
  });
}, en = (d) => {
  d.items.forEach((f) => {
    f.selected = !f.selected;
  });
}, _o = (d, f, _) => {
  if (f === _ || f < 0 || _ < 0 || f >= d.items.length || _ >= d.items.length)
    return;
  const [y] = d.items.splice(f, 1);
  d.items.splice(_, 0, y);
}, tn = (d, f) => {
  const _ = f.trim();
  return _ ? _.slice(0, -1).includes("*") ? "invalid_wildcard" : d.items.some((y) => y.id.toLowerCase() === _.toLowerCase()) || d.savedModels.some((y) => y.toLowerCase() === _.toLowerCase()) ? "duplicate" : (d.items.push({ id: _, selected: !0 }), null) : "empty";
}, It = (d) => ({
  enabled: d.enabled,
  models: d.items.length > 0 ? d.items.filter((f) => f.selected).map((f) => f.id) : [...d.savedModels]
}), ba = (d) => {
  const f = /* @__PURE__ */ new Set(), _ = [];
  for (const y of d) {
    const g = y.trim();
    !g || f.has(g) || (f.add(g), _.push(g));
  }
  return _;
}, an = () => {
  let d = 0;
  const f = {};
  return {
    next(_) {
      return d += 1, f[_.mode] = {
        id: d,
        request: { ..._ }
      }, d;
    },
    isCurrent(_, y) {
      const g = f[y.mode];
      return (g == null ? void 0 : g.id) === _ && g.request.groupID === y.groupID && g.request.platform === y.platform;
    }
  };
}, go = (d, f) => d !== "antigravity" ? [] : f ?? [], ya = (d) => {
  const f = Number(d);
  return !Number.isFinite(f) || f <= 0 ? 0 : Math.round(f * 100) / 1e4;
}, on = (d) => {
  const f = Number(d);
  return !Number.isFinite(f) || f <= 0 ? 0 : Math.round(f * 1e6) / 1e4;
}, tt = (d) => ["openai", "anthropic", "gemini", "grok", "antigravity"].includes(d), sn = (d) => {
  if (!tt(d.platform) || !d.profit_control_enabled)
    return null;
  const f = Number(d.profit_min_margin_percent || 0), _ = Number(d.profit_safety_buffer_percent || 0);
  if (!Number.isFinite(f) || f < 0)
    return "marginRangeError";
  if (!Number.isFinite(_) || _ < 0)
    return "bufferRangeError";
  const y = ya(f), g = ya(_);
  return y >= 1 ? "marginRangeError" : g >= 1 ? "bufferRangeError" : y + g >= 1 ? "sumTooHigh" : null;
}, rn = /* @__PURE__ */ new Set([
  "antigravity",
  "composite",
  "gemini",
  "grok",
  "openai"
]), ln = (d) => rn.has(d), nn = /* @__PURE__ */ new Set(["antigravity", "gemini", "grok"]), dn = (d) => nn.has(d), un = (d) => d === "grok", qe = (d, f) => `admin.groups.imagePricing.${f}`, et = (d) => `admin.groups.videoPricing.${d}`, vo = {
  default: {
    image_price_1k: "0.134",
    image_price_2k: "0.201",
    image_price_4k: "0.268",
    image_price_8k: ""
  },
  grok: {
    image_price_1k: "0.02",
    image_price_2k: "0.02",
    image_price_4k: "0.02",
    image_price_8k: ""
  }
}, pn = {
  grok: {
    video_price_480p: "0.05",
    video_price_720p: "0.07",
    video_price_1080p: "0.25"
  }
}, ht = (d, f) => (vo[d] ?? vo.default)[f], Kt = (d, f) => {
  const _ = pn[d];
  return (_ == null ? void 0 : _[f]) ?? "";
}, cn = (d, f) => {
  const _ = ht(d, f);
  if (_ === "")
    return null;
  const y = Number(_);
  return Number.isFinite(y) ? y : null;
}, mn = (d, f) => {
  const _ = Kt(d, f);
  if (_ === "")
    return null;
  const y = Number(_);
  return Number.isFinite(y) ? y : null;
}, Co = [
  { key: "480p", label: "480p" },
  { key: "720p", label: "720p" },
  { key: "1080p", label: "1080p" }
], xa = [
  { key: "grok-imagine-video", label: "grok-imagine-video" },
  { key: "grok-imagine-video-1.5", label: "grok-imagine-video-1.5" }
];
function Ca(d) {
  return d.trim().toLowerCase();
}
function Mo(d) {
  if (d == null || d === "") return null;
  const f = Number(d);
  return Number.isFinite(f) && f >= 0 ? f : null;
}
function fo() {
  return Object.fromEntries(Co.map(({ key: d }) => [d, null]));
}
function xt(d) {
  const f = {};
  for (const [_, y] of Object.entries(d ?? {})) {
    const g = Ca(_);
    if (!(!g || !y || typeof y != "object")) {
      f[g] = fo();
      for (const [s, $] of Object.entries(y)) {
        const F = Mo($);
        F !== null && (f[g][s.trim().toLowerCase()] = F);
      }
    }
  }
  for (const { key: _ } of xa)
    f[_] ?? (f[_] = fo());
  return f;
}
function bo(d) {
  const f = {};
  for (const [_, y] of Object.entries(d)) {
    const g = Ca(_);
    if (!g || !y || typeof y != "object") continue;
    const s = {};
    for (const [$, F] of Object.entries(y)) {
      const S = $.trim().toLowerCase(), w = Mo(F);
      S && w !== null && (s[S] = w);
    }
    Object.keys(s).length > 0 && (f[g] = s);
  }
  return f;
}
function _n(d) {
  const f = new Set(xa.map(({ key: y }) => y)), _ = Object.keys(d).map(Ca).filter((y) => y && !f.has(y)).sort().map((y) => ({ key: y, label: y }));
  return [...xa, ..._];
}
const gn = { class: "flex flex-col justify-between gap-4 lg:flex-row lg:items-start" }, vn = { class: "flex flex-1 flex-wrap items-center gap-3" }, fn = { class: "relative w-full sm:w-64" }, bn = ["placeholder"], yn = { class: "flex w-full flex-shrink-0 flex-wrap items-center justify-end gap-3 lg:w-auto" }, xn = ["disabled", "title"], hn = ["title"], kn = { class: "hidden md:inline" }, wn = {
  key: 0,
  class: "absolute right-0 top-full z-50 mt-1 max-h-80 w-48 overflow-y-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-dark-600 dark:bg-dark-800"
}, Cn = ["onClick"], Mn = ["title"], $n = { class: "font-medium text-gray-900 dark:text-white" }, Rn = { class: "font-mono text-xs text-gray-500 dark:text-gray-400" }, Pn = { class: "space-y-1" }, En = {
  key: 0,
  class: "space-y-0.5 text-xs text-gray-500 dark:text-gray-400"
}, Sn = {
  key: 0,
  class: "flex flex-wrap items-center gap-x-1 gap-y-0.5"
}, zn = {
  key: 0,
  class: "whitespace-nowrap"
}, Vn = {
  key: 0,
  class: "font-medium text-gray-400 dark:text-gray-500"
}, Un = { class: "text-gray-400 dark:text-gray-500" }, Fn = {
  key: 1,
  class: "mx-1 text-gray-300 dark:text-gray-600"
}, An = {
  key: 2,
  class: "whitespace-nowrap"
}, Tn = {
  key: 3,
  class: "mx-1 text-gray-300 dark:text-gray-600"
}, On = {
  key: 4,
  class: "whitespace-nowrap"
}, Ln = {
  key: 1,
  class: "text-gray-400 dark:text-gray-500"
}, Gn = { class: "text-gray-400 dark:text-gray-500" }, qn = { class: "ml-1 font-medium text-gray-600 dark:text-gray-300" }, Dn = { class: "text-sm text-gray-700 dark:text-gray-300" }, Nn = { class: "space-y-0.5 text-xs" }, In = { class: "text-gray-500 dark:text-gray-400" }, jn = { class: "ml-1 font-medium text-zo-signal-600 dark:text-zo-signal-400" }, Hn = { class: "ml-1 inline-flex items-center rounded bg-gray-100 px-1.5 py-0.5 font-medium text-gray-800 dark:bg-dark-600 dark:text-gray-300" }, Kn = { key: 0 }, Bn = { class: "text-gray-500 dark:text-gray-400" }, Wn = { class: "ml-1 font-medium text-zo-alert-600 dark:text-zo-alert-400" }, Yn = { class: "ml-1 inline-flex items-center rounded bg-gray-100 px-1.5 py-0.5 font-medium text-gray-800 dark:bg-dark-600 dark:text-gray-300" }, Qn = { class: "text-gray-500 dark:text-gray-400" }, Xn = { class: "ml-1 font-medium text-gray-700 dark:text-gray-300" }, Jn = { class: "ml-1 inline-flex items-center rounded bg-gray-100 px-1.5 py-0.5 font-medium text-gray-800 dark:bg-dark-600 dark:text-gray-300" }, Zn = {
  key: 1,
  class: "text-xs text-gray-400"
}, ed = {
  key: 0,
  class: "text-xs text-gray-400"
}, td = {
  key: 1,
  class: "space-y-0.5 text-xs"
}, ad = { class: "text-gray-500 dark:text-gray-400" }, od = { class: "text-gray-400 dark:text-gray-500" }, sd = { class: "ml-1 font-medium text-gray-700 dark:text-gray-300" }, rd = { class: "text-gray-500 dark:text-gray-400" }, ld = { class: "text-gray-400 dark:text-gray-500" }, id = { class: "ml-1 font-medium text-gray-700 dark:text-gray-300" }, nd = { class: "text-gray-500 dark:text-gray-400" }, dd = { class: "text-gray-400 dark:text-gray-500" }, ud = { class: "ml-1 font-medium text-gray-700 dark:text-gray-300" }, pd = { class: "flex items-center gap-1" }, cd = ["onClick"], md = { class: "text-xs" }, _d = ["title", "disabled", "onClick"], gd = { class: "text-xs" }, vd = ["onClick"], fd = { class: "text-xs" }, bd = ["onClick"], yd = { class: "text-xs" }, xd = ["onClick"], hd = { class: "text-xs" }, kd = ["onClick"], wd = { class: "text-xs" }, Cd = { class: "input-label" }, Md = { class: "input-hint" }, $d = { key: 0 }, Rd = { class: "mb-1.5 flex items-center gap-1" }, Pd = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Ed = { class: "group relative inline-flex" }, Sd = { class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100" }, zd = { class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800" }, Vd = { class: "text-xs leading-relaxed text-gray-300" }, Ud = {
  key: 0,
  class: "flex flex-wrap gap-1.5 mb-2"
}, Fd = ["onClick"], Ad = { value: "" }, Td = ["value", "disabled"], Od = { class: "input-hint" }, Ld = { class: "input-label" }, Gd = {
  key: 0,
  class: "input-hint"
}, qd = { class: "input-label" }, Dd = ["placeholder"], Nd = { class: "input-hint" }, Id = ["data-tour"], jd = { class: "mb-1.5 flex items-center gap-1" }, Hd = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Kd = { class: "group relative inline-flex" }, Bd = { class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100" }, Wd = { class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800" }, Yd = { class: "mb-2 text-xs font-medium" }, Qd = { class: "mb-2 text-xs leading-relaxed text-gray-300" }, Xd = { class: "rounded bg-gray-800 p-2 dark:bg-gray-700" }, Jd = { class: "text-xs leading-relaxed text-gray-300" }, Zd = { class: "inline-flex items-center gap-1 text-primary-400" }, eu = { class: "flex items-center gap-3" }, tu = { class: "text-sm text-gray-500 dark:text-gray-400" }, au = { key: 3 }, ou = { class: "input-label" }, su = { class: "mt-4 border-t pt-4" }, ru = { class: "input-label" }, lu = { class: "input-hint" }, iu = {
  key: 0,
  class: "space-y-4 border-l-2 border-primary-200 pl-4 dark:border-primary-800"
}, nu = { class: "input-label" }, du = ["placeholder"], uu = { class: "input-label" }, pu = ["placeholder"], cu = { class: "input-label" }, mu = ["placeholder"], _u = { class: "border-t pt-4" }, gu = { class: "mb-3 flex items-center justify-between gap-3" }, vu = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, fu = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, bu = {
  key: 0,
  class: "overflow-hidden rounded-lg border border-gray-200 bg-gray-50/50 dark:border-dark-600 dark:bg-dark-800/40"
}, yu = {
  key: 0,
  class: "flex items-center justify-between gap-2 border-b border-gray-200 bg-gray-50 px-3 py-2 text-xs dark:border-dark-600 dark:bg-dark-800"
}, xu = { class: "text-gray-500 dark:text-gray-400" }, hu = { class: "flex items-center gap-1.5" }, ku = { class: "max-h-64 space-y-2 overflow-y-auto p-2" }, wu = {
  key: 0,
  class: "text-xs text-gray-500 dark:text-gray-400"
}, Cu = {
  key: 1,
  class: "text-xs text-gray-500 dark:text-gray-400"
}, Mu = ["onUpdate:modelValue"], $u = { class: "min-w-0 flex-1 break-all text-sm text-gray-700 dark:text-gray-300" }, Ru = {
  key: 0,
  class: "ml-1 rounded bg-primary-50 px-1.5 py-0.5 text-[10px] font-medium text-primary-600 dark:bg-primary-900/30 dark:text-primary-400"
}, Pu = ["disabled", "onClick"], Eu = ["disabled", "onClick"], Su = { class: "border-t border-gray-200 px-3 py-2 dark:border-dark-600" }, zu = { class: "flex items-center gap-2" }, Vu = ["placeholder", "onKeydown"], Uu = {
  key: 0,
  class: "mt-1 text-xs text-red-500"
}, Fu = {
  key: 4,
  class: "border-t pt-4"
}, Au = { class: "block mb-2 font-medium text-gray-700 dark:text-gray-300" }, Tu = { class: "text-xs text-gray-500 dark:text-gray-400 mb-3" }, Ou = { class: "mb-4 grid grid-cols-1 gap-3 md:grid-cols-2" }, Lu = { class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300" }, Gu = { class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300" }, qu = {
  key: 0,
  class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
}, Du = {
  key: 0,
  class: "mb-4"
}, Nu = { class: "input-label" }, Iu = { class: "grid grid-cols-2 gap-3 sm:grid-cols-4" }, ju = ["placeholder"], Hu = ["placeholder"], Ku = ["placeholder"], Bu = ["placeholder"], Wu = { class: "mt-3 text-xs text-gray-500 dark:text-gray-400" }, Yu = { class: "mt-2 rounded-lg bg-gray-50 p-3 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300" }, Qu = { class: "mb-1 font-medium" }, Xu = { class: "grid grid-cols-2 gap-2 sm:grid-cols-4" }, Ju = {
  key: 1,
  class: "mt-4 border-t border-dashed border-gray-200 pt-4 dark:border-dark-700"
}, Zu = { class: "flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300" }, ep = { class: "mt-2 text-xs text-gray-500 dark:text-gray-400" }, tp = {
  key: 0,
  class: "mt-3 grid grid-cols-1 gap-3 md:grid-cols-2"
}, ap = { class: "input-label" }, op = { class: "input-label" }, sp = {
  key: 2,
  class: "mt-4 border-t border-dashed border-gray-200 pt-4 text-xs text-gray-500 dark:border-dark-700 dark:text-gray-400"
}, rp = {
  key: 5,
  class: "border-t pt-4"
}, lp = { class: "block mb-2 font-medium text-gray-700 dark:text-gray-300" }, ip = { class: "text-xs text-gray-500 dark:text-gray-400 mb-3" }, np = { class: "mb-4" }, dp = { class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300" }, up = {
  key: 0,
  class: "mb-4"
}, pp = { class: "input-label" }, cp = { class: "grid grid-cols-3 gap-3" }, mp = ["placeholder"], _p = ["placeholder"], gp = ["placeholder"], vp = {
  class: "mt-4 border-t border-dashed border-gray-200 pt-4 dark:border-dark-700",
  "data-testid": "create-grok-video-model-prices"
}, fp = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, bp = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, yp = { class: "mt-3 space-y-3" }, xp = { class: "min-w-0 pb-1 font-mono text-xs text-gray-700 dark:text-gray-300" }, hp = { class: "mb-1 block text-xs text-gray-500 dark:text-gray-400" }, kp = ["onUpdate:modelValue", "data-testid"], wp = { class: "mt-3 text-xs text-gray-500 dark:text-gray-400" }, Cp = { class: "mt-2 rounded-lg bg-gray-50 p-3 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300" }, Mp = { class: "mb-1 font-medium" }, $p = { class: "grid grid-cols-3 gap-2" }, Rp = {
  key: 6,
  class: "border-t pt-4"
}, Pp = { class: "mb-4 grid grid-cols-1 gap-3 md:grid-cols-2" }, Ep = { class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300" }, Sp = {
  key: 0,
  class: "mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3"
}, zp = { class: "input-label" }, Vp = { class: "input-label" }, Up = { class: "input-label" }, Fp = ["title"], Ap = {
  key: 7,
  class: "border-t pt-4"
}, Tp = { class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300" }, Op = { class: "mb-3 mt-1.5 text-xs text-gray-500 dark:text-gray-400" }, Lp = {
  key: 0,
  class: "mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2"
}, Gp = { class: "input-label" }, qp = ["title"], Dp = { class: "input-label" }, Np = ["title"], Ip = {
  key: 8,
  class: "border-t pt-4"
}, jp = { class: "mb-1.5 flex items-center gap-1" }, Hp = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Kp = { class: "group relative inline-flex" }, Bp = { class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100" }, Wp = { class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800" }, Yp = { class: "text-xs leading-relaxed text-gray-300" }, Qp = { class: "space-y-2" }, Xp = { class: "flex items-center gap-2 cursor-pointer" }, Jp = ["checked"], Zp = { class: "text-sm text-gray-700 dark:text-gray-300" }, ec = { class: "flex items-center gap-2 cursor-pointer" }, tc = ["checked"], ac = { class: "text-sm text-gray-700 dark:text-gray-300" }, oc = { class: "flex items-center gap-2 cursor-pointer" }, sc = ["checked"], rc = { class: "text-sm text-gray-700 dark:text-gray-300" }, lc = { class: "mt-2 text-xs text-gray-500 dark:text-gray-400" }, ic = {
  key: 9,
  class: "border-t pt-4"
}, nc = { class: "mb-1.5 flex items-center gap-1" }, dc = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, uc = { class: "group relative inline-flex" }, pc = { class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100" }, cc = { class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800" }, mc = { class: "text-xs leading-relaxed text-gray-300" }, _c = { class: "flex items-center gap-3" }, gc = { class: "text-sm text-gray-500 dark:text-gray-400" }, vc = {
  key: 10,
  class: "border-t pt-4"
}, fc = { class: "mb-1.5 flex items-center gap-1" }, bc = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, yc = { class: "group relative inline-flex" }, xc = { class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-72 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100" }, hc = { class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800" }, kc = { class: "text-xs leading-relaxed text-gray-300" }, wc = { class: "flex items-center gap-3" }, Cc = { class: "text-sm text-gray-500 dark:text-gray-400" }, Mc = {
  key: 0,
  class: "mt-3"
}, $c = { class: "input-label" }, Rc = { class: "input-hint" }, Pc = {
  key: 11,
  class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
}, Ec = { class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3" }, Sc = { class: "input-label" }, zc = { class: "input-hint" }, Vc = { class: "mt-2 rounded-lg bg-gray-50 p-3 text-xs text-gray-600 dark:bg-dark-700 dark:text-gray-300" }, Uc = { class: "border-t border-gray-200 pt-4 mt-4 dark:border-dark-400" }, Fc = { class: "flex items-start justify-between gap-4" }, Ac = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Tc = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, Oc = { class: "mt-3 flex items-start gap-2" }, Lc = { class: "block text-sm text-gray-700 dark:text-gray-300" }, Gc = { class: "block text-xs text-gray-500" }, qc = { class: "mt-3 space-y-2" }, Dc = {
  key: 12,
  class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
}, Nc = { class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, Ic = { class: "text-xs text-gray-500 dark:text-gray-400 mb-3" }, jc = { class: "grid grid-cols-1 gap-3 md:grid-cols-3" }, Hc = { class: "input-label" }, Kc = ["placeholder"], Bc = { key: 0 }, Wc = { class: "input-label" }, Yc = ["placeholder"], Qc = { key: 1 }, Xc = { class: "input-label" }, Jc = ["placeholder"], Zc = { key: 2 }, em = { class: "input-label" }, tm = ["placeholder"], am = {
  key: 13,
  class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
}, om = { class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3" }, sm = { class: "flex items-center justify-between gap-4" }, rm = { class: "text-sm text-gray-600 dark:text-gray-400" }, lm = { class: "text-xs text-gray-500 dark:text-gray-400 mt-1" }, im = { class: "flex items-center justify-between gap-4 mt-4" }, nm = { class: "text-sm text-gray-600 dark:text-gray-400" }, dm = { class: "text-xs text-gray-500 dark:text-gray-400 mt-1" }, um = { class: "flex items-center justify-between gap-4 mt-4" }, pm = { class: "text-sm text-gray-600 dark:text-gray-400" }, cm = { class: "text-xs text-gray-500 dark:text-gray-400 mt-1" }, mm = {
  key: 14,
  class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
}, _m = { class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3" }, gm = { class: "flex items-center justify-between" }, vm = { class: "text-sm text-gray-600 dark:text-gray-400" }, fm = { class: "text-xs text-gray-500 dark:text-gray-400 mt-1" }, bm = {
  key: 15,
  class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4"
}, ym = { class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3" }, xm = { class: "flex items-center justify-between" }, hm = { class: "text-sm text-gray-600 dark:text-gray-400" }, km = { class: "text-xs text-gray-500 dark:text-gray-400 mt-1" }, wm = {
  key: 0,
  class: "mt-3"
}, Cm = { class: "relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-dark-600 dark:bg-dark-800" }, Mm = { class: "border-b border-gray-100 bg-gray-50/80 px-4 py-3 dark:border-dark-700 dark:bg-dark-700/50" }, $m = { class: "flex items-center gap-2" }, Rm = { class: "text-sm font-medium text-gray-900 dark:text-white" }, Pm = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, Em = { class: "p-4" }, Sm = { class: "grid gap-4 md:grid-cols-3" }, zm = { class: "input-label" }, Vm = ["placeholder"], Um = { class: "input-label" }, Fm = ["placeholder"], Am = { class: "input-label" }, Tm = ["placeholder"], Om = { class: "mt-5 relative overflow-hidden rounded-xl border border-primary-200 bg-white shadow-sm dark:border-primary-900/50 dark:bg-dark-800" }, Lm = { class: "border-b border-primary-100 bg-primary-50/80 px-4 py-3 dark:border-primary-900/40 dark:bg-primary-900/20" }, Gm = { class: "flex items-start justify-between gap-3" }, qm = { class: "flex items-center gap-2" }, Dm = { class: "text-sm font-medium text-primary-900 dark:text-primary-100" }, Nm = { class: "mt-1 text-xs text-primary-600/90 dark:text-primary-400/90" }, Im = { class: "p-4 bg-gray-50/30 dark:bg-dark-800/30" }, jm = {
  key: 0,
  class: "flex items-center justify-between gap-3 rounded-xl border-2 border-dashed border-primary-200 bg-white px-5 py-4 text-sm text-primary-700 transition-colors hover:border-primary-300 dark:border-primary-900/40 dark:bg-dark-800 dark:text-primary-300 dark:hover:border-primary-800"
}, Hm = {
  key: 1,
  class: "space-y-3"
}, Km = { class: "flex items-center gap-4" }, Bm = { class: "grid flex-1 gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-start" }, Wm = { class: "input-label" }, Ym = ["onUpdate:modelValue", "placeholder"], Qm = { class: "hidden md:flex md:justify-center md:pt-7 text-primary-300 dark:text-primary-700" }, Xm = { class: "input-label" }, Jm = ["onUpdate:modelValue", "placeholder"], Zm = ["onClick", "title"], e_ = {
  key: 16,
  class: "flex items-center gap-3"
}, t_ = { class: "input-hint block" }, a_ = {
  key: 17,
  class: "border-t border-gray-200 dark:border-dark-400 pt-4 mt-4 space-y-4"
}, o_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300 mb-3" }, s_ = { class: "flex items-center justify-between" }, r_ = { class: "text-sm text-gray-600 dark:text-gray-400" }, l_ = { class: "text-xs text-gray-500 dark:text-gray-400 mt-0.5" }, i_ = { class: "flex items-center justify-between" }, n_ = { class: "text-sm text-gray-600 dark:text-gray-400" }, d_ = { class: "text-xs text-gray-500 dark:text-gray-400 mt-0.5" }, u_ = {
  key: 18,
  class: "border-t pt-4"
}, p_ = { class: "input-label" }, c_ = { class: "input-hint" }, m_ = {
  key: 19,
  class: "border-t pt-4"
}, __ = { class: "mb-1.5 flex items-center gap-1" }, g_ = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, v_ = { class: "group relative inline-flex" }, f_ = { class: "pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-80 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:opacity-100" }, b_ = { class: "rounded-lg bg-gray-900 p-3 text-white shadow-lg dark:bg-gray-800" }, y_ = { class: "text-xs leading-relaxed text-gray-300" }, x_ = { class: "flex items-center gap-3 mb-3" }, h_ = { class: "text-sm text-gray-500 dark:text-gray-400" }, k_ = {
  key: 0,
  class: "text-xs text-gray-500 dark:text-gray-400 mb-3"
}, w_ = {
  key: 1,
  class: "text-xs text-gray-500 dark:text-gray-400 mb-3"
}, C_ = {
  key: 2,
  class: "space-y-3"
}, M_ = { class: "flex items-start gap-3" }, $_ = { class: "flex-1 space-y-2" }, R_ = { class: "input-label text-xs" }, P_ = ["onUpdate:modelValue", "placeholder"], E_ = { class: "input-label text-xs" }, S_ = {
  key: 0,
  class: "flex flex-wrap gap-1.5 mb-2"
}, z_ = ["onClick"], V_ = { class: "relative account-search-container" }, U_ = ["onUpdate:modelValue", "placeholder", "onInput", "onFocus"], F_ = {
  key: 0,
  class: "absolute z-50 mt-1 max-h-48 w-full overflow-auto rounded-lg border bg-white shadow-lg dark:border-dark-600 dark:bg-dark-800"
}, A_ = ["onClick", "disabled"], T_ = { class: "ml-2 text-xs text-gray-400" }, O_ = { class: "text-xs text-gray-400 mt-1" }, L_ = ["onClick", "title"], G_ = { class: "space-y-4" }, q_ = { class: "text-sm text-gray-500 dark:text-gray-400" }, D_ = { class: "text-gray-400" }, N_ = { class: "flex-1" }, I_ = { class: "font-medium text-gray-900 dark:text-white" }, j_ = { class: "text-xs text-gray-500 dark:text-gray-400" }, H_ = { class: "text-sm text-gray-400" }, K_ = { class: "flex justify-end gap-3 pt-4" }, B_ = ["disabled"], W_ = {
  key: 0,
  class: "-ml-1 mr-2 h-4 w-4 animate-spin",
  fill: "none",
  viewBox: "0 0 24 24"
}, Y_ = { class: "grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]" }, Q_ = { class: "min-w-0" }, X_ = { class: "mb-3 flex items-center justify-between gap-3" }, J_ = { class: "text-sm font-semibold text-gray-900 dark:text-white" }, Z_ = ["disabled"], e0 = { class: "overflow-hidden rounded-lg border border-gray-200 dark:border-dark-600" }, t0 = {
  key: 0,
  class: "flex h-36 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
}, a0 = {
  key: 1,
  class: "flex h-36 items-center justify-center text-sm text-gray-500 dark:text-gray-400"
}, o0 = {
  key: 2,
  class: "overflow-x-auto"
}, s0 = { class: "min-w-full divide-y divide-gray-200 text-sm dark:divide-dark-600" }, r0 = { class: "bg-gray-50 text-left text-xs font-medium uppercase tracking-wide text-gray-500 dark:bg-dark-800 dark:text-gray-400" }, l0 = { class: "px-3 py-2" }, i0 = { class: "px-3 py-2" }, n0 = { class: "px-3 py-2" }, d0 = { class: "px-3 py-2 text-right" }, u0 = { class: "divide-y divide-gray-100 bg-white dark:divide-dark-700 dark:bg-dark-900" }, p0 = { class: "max-w-[15rem] px-3 py-2" }, c0 = { class: "break-all font-medium text-gray-900 dark:text-white" }, m0 = { class: "mt-1 flex flex-wrap items-center gap-1.5" }, _0 = { class: "badge badge-gray" }, g0 = {
  key: 0,
  class: "badge badge-danger"
}, v0 = { class: "px-3 py-2" }, f0 = { class: "flex items-center gap-1.5 text-gray-900 dark:text-white" }, b0 = { class: "mt-1 break-all text-xs text-gray-500 dark:text-gray-400" }, y0 = { class: "px-3 py-2" }, x0 = { class: "text-gray-700 dark:text-gray-300" }, h0 = { class: "text-xs text-gray-500 dark:text-gray-400" }, k0 = { class: "px-3 py-2" }, w0 = { class: "flex justify-end gap-1" }, C0 = ["title", "onClick"], M0 = ["title", "onClick"], $0 = { class: "space-y-5" }, R0 = { class: "flex items-center justify-between gap-3" }, P0 = { class: "text-sm font-semibold text-gray-900 dark:text-white" }, E0 = { class: "input-label" }, S0 = { class: "grid grid-cols-1 gap-3 sm:grid-cols-2" }, z0 = { class: "input-label" }, V0 = { class: "input-label" }, U0 = { class: "grid grid-cols-1 gap-3 sm:grid-cols-2" }, F0 = { class: "input-label" }, A0 = { class: "input-label" }, T0 = { class: "input-label" }, O0 = { class: "mt-1 text-xs text-gray-500 dark:text-gray-400" }, L0 = { class: "input-label" }, G0 = { class: "flex items-center justify-between gap-3" }, q0 = { class: "flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300" }, D0 = ["disabled"], N0 = { class: "border-t border-gray-200 pt-4 dark:border-dark-600" }, I0 = { class: "mb-3 text-sm font-semibold text-gray-900 dark:text-white" }, j0 = { class: "space-y-3" }, H0 = { class: "flex gap-2" }, K0 = ["disabled"], B0 = {
  key: 0,
  class: "rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm dark:border-dark-600 dark:bg-dark-800"
}, W0 = { class: "mb-2 flex items-center gap-2" }, Y0 = { class: "badge badge-gray" }, Q0 = {
  key: 0,
  class: "space-y-1 text-gray-700 dark:text-gray-300"
}, X0 = { key: 0 }, J0 = { key: 1 }, Z0 = { class: "break-all" }, eg = {
  key: 1,
  class: "text-gray-500 dark:text-gray-400"
}, tg = { class: "flex justify-end pt-4" }, yo = "group-hidden-columns", va = "group-column-settings-version", jt = 2, ag = 0.01, bg = /* @__PURE__ */ Ne({
  __name: "GroupsView",
  setup(d) {
    const f = () => ({
      models: [],
      billing_mode: "token",
      input_price: null,
      output_price: null,
      cache_write_price: null,
      cache_read_price: null,
      image_input_price: null,
      image_output_price: null,
      per_request_price: null,
      intervals: [],
      time_pricing: uo()
    }), _ = (a) => a.push(f()), y = (a) => (a || []).map((o) => ({
      models: o.models || [],
      billing_mode: o.billing_mode || "token",
      input_price: Ze(o.input_price),
      output_price: Ze(o.output_price),
      cache_write_price: Ze(o.cache_write_price),
      cache_read_price: Ze(o.cache_read_price),
      image_input_price: Ze(o.image_input_price),
      image_output_price: Ze(o.image_output_price),
      per_request_price: o.per_request_price,
      intervals: cr(o.intervals || []),
      time_pricing: uo()
    })), g = (a, o) => a.filter((t) => t.models.length > 0).map((t) => ({
      platform: o,
      models: t.models,
      billing_mode: t.billing_mode,
      input_price: Je(t.input_price),
      output_price: Je(t.output_price),
      cache_write_price: Je(t.cache_write_price),
      cache_read_price: Je(t.cache_read_price),
      image_input_price: Je(t.image_input_price),
      image_output_price: Je(t.image_output_price),
      per_request_price: pr(t.per_request_price),
      intervals: t.billing_mode === "token" ? [] : ur(t.intervals || []),
      time_pricing: null
    })), { t: s } = ot(), $ = ha(), F = tr(), S = ar(), w = /* @__PURE__ */ new Set(["name", "actions"]), K = ["id"], X = {
      2: ["id"]
    }, J = M(() => {
      const a = [
        { key: "name", label: s("admin.groups.columns.name"), sortable: !0 },
        { key: "id", label: s("admin.groups.columns.id"), sortable: !0 },
        { key: "platform", label: s("admin.groups.columns.platform"), sortable: !0 },
        { key: "account_count", label: s("admin.groups.columns.accounts"), sortable: !0 },
        { key: "status", label: s("admin.groups.columns.status"), sortable: !0 },
        { key: "actions", label: s("admin.groups.columns.actions"), sortable: !1 }
      ];
      return F.isSimpleMode ? a : [
        ...a.slice(0, 3),
        {
          key: "billing_type",
          label: s("admin.groups.columns.billingType"),
          sortable: !0
        },
        {
          key: "rate_multiplier",
          label: s("admin.groups.columns.rateMultiplier"),
          sortable: !0
        },
        {
          key: "is_exclusive",
          label: s("admin.groups.columns.type"),
          sortable: !0
        },
        a[3],
        {
          key: "capacity",
          label: s("admin.groups.columns.capacity"),
          sortable: !1
        },
        { key: "usage", label: s("admin.groups.columns.usage"), sortable: !1 },
        a[4],
        a[5]
      ];
    }), Z = M(
      () => J.value.filter((a) => !w.has(a.key))
    ), G = Pe(/* @__PURE__ */ new Set()), B = k(!1), te = k(null), P = () => new Set(Z.value.map((a) => a.key)), j = () => {
      G.clear();
      try {
        const a = localStorage.getItem(yo), o = P();
        if (a) {
          const t = JSON.parse(a);
          Array.isArray(t) && t.filter(
            (v) => typeof v == "string" && o.has(v)
          ).forEach((v) => G.add(v));
          const n = Number(
            localStorage.getItem(va) ?? "1"
          );
          if (n < jt) {
            let v = !1;
            for (let b = n + 1; b <= jt; b++)
              for (const I of X[b] ?? [])
                o.has(I) && !G.has(I) && (G.add(I), v = !0);
            v ? L() : localStorage.setItem(
              va,
              String(jt)
            );
          }
        } else
          K.forEach((t) => {
            o.has(t) && G.add(t);
          }), L();
      } catch (a) {
        console.error("Failed to load group column settings:", a), K.forEach((o) => G.add(o));
      }
    }, L = () => {
      try {
        const a = P(), o = [...G].filter((t) => a.has(t));
        localStorage.setItem(yo, JSON.stringify(o)), localStorage.setItem(
          va,
          String(jt)
        );
      } catch (a) {
        console.error("Failed to save group column settings:", a);
      }
    }, ae = (a) => !G.has(a), xe = M(
      () => !F.isSimpleMode && (ae("usage") || ae("billing_type"))
    ), _e = M(() => !F.isSimpleMode && ae("capacity")), he = (a) => {
      if (!P().has(a)) return;
      const t = G.has(a);
      t ? G.delete(a) : G.add(a), L(), t && (a === "usage" || a === "billing_type") && Ka(), t && a === "capacity" && Ba();
    }, ge = M(
      () => J.value.filter(
        (a) => w.has(a.key) || !G.has(a.key)
      )
    );
    typeof window < "u" && j();
    const ke = M(() => [
      { value: "", label: s("admin.groups.allStatus") },
      { value: "active", label: s("admin.accounts.status.active") },
      { value: "inactive", label: s("admin.accounts.status.inactive") }
    ]), Ee = M(() => [
      { value: "", label: s("admin.groups.allGroups") },
      { value: "true", label: s("admin.groups.exclusive") },
      { value: "false", label: s("admin.groups.nonExclusive") }
    ]), ve = M(
      () => no.filter((a) => !F.isSimpleMode || a.value !== "composite")
    ), we = M(() => [
      { value: "", label: s("admin.groups.allPlatforms") },
      ...no
    ]), st = M(() => [
      ...or
    ]), Ae = M(() => [
      { value: "any", label: s("admin.groups.compositeRoutes.endpoints.any") },
      {
        value: "messages",
        label: s("admin.groups.compositeRoutes.endpoints.messages")
      },
      {
        value: "count_tokens",
        label: s("admin.groups.compositeRoutes.endpoints.countTokens")
      },
      {
        value: "responses",
        label: s("admin.groups.compositeRoutes.endpoints.responses")
      },
      {
        value: "chat_completions",
        label: s("admin.groups.compositeRoutes.endpoints.chatCompletions")
      },
      {
        value: "embeddings",
        label: s("admin.groups.compositeRoutes.endpoints.embeddings")
      },
      { value: "images", label: s("admin.groups.compositeRoutes.endpoints.images") },
      { value: "gemini", label: s("admin.groups.compositeRoutes.endpoints.gemini") }
    ]), Ce = M(() => [
      { value: "exact", label: s("admin.groups.compositeRoutes.match.exact") },
      { value: "prefix", label: s("admin.groups.compositeRoutes.match.prefix") }
    ]), rt = M(() => [
      { value: "active", label: s("admin.accounts.status.active") },
      { value: "inactive", label: s("admin.accounts.status.inactive") }
    ]), lt = M(() => [
      { value: "standard", label: s("admin.groups.subscription.standard") },
      { value: "subscription", label: s("admin.groups.subscription.subscription") }
    ]), it = M(() => {
      const a = [
        { value: null, label: s("admin.groups.claudeCode.noFallback") }
      ];
      return V.value.filter(
        (t) => t.platform === "anthropic" && !t.claude_code_only && t.status === "active"
      ).forEach((t) => {
        a.push({ value: t.id, label: t.name });
      }), a;
    }), Ie = M(() => {
      var n;
      const a = [
        { value: null, label: s("admin.groups.claudeCode.noFallback") }
      ], o = (n = le.value) == null ? void 0 : n.id;
      return V.value.filter(
        (v) => v.platform === "anthropic" && !v.claude_code_only && v.status === "active" && v.id !== o
      ).forEach((v) => {
        a.push({ value: v.id, label: v.name });
      }), a;
    }), je = M(() => {
      const a = [
        { value: null, label: s("admin.groups.invalidRequestFallback.noFallback") }
      ];
      return V.value.filter(
        (t) => t.platform === "anthropic" && t.status === "active" && t.subscription_type !== "subscription" && t.fallback_group_id_on_invalid_request === null
      ).forEach((t) => {
        a.push({ value: t.id, label: t.name });
      }), a;
    }), z = M(() => {
      var n;
      const a = [
        { value: null, label: s("admin.groups.invalidRequestFallback.noFallback") }
      ], o = (n = le.value) == null ? void 0 : n.id;
      return V.value.filter(
        (v) => v.platform === "anthropic" && v.status === "active" && v.subscription_type !== "subscription" && v.fallback_group_id_on_invalid_request === null && v.id !== o
      ).forEach((v) => {
        a.push({ value: v.id, label: v.name });
      }), a;
    }), A = (a, o) => a === "composite" || o === a, D = (a) => {
      const o = a.account_count || 0, t = s("admin.groups.platforms." + a.platform, at(a.platform));
      return `${a.name} - ${t} (${s("admin.groups.accountsCount", { count: o })})`;
    }, C = M(() => V.value.filter(
      (o) => A(m.platform, o.platform) && (o.account_count || 0) > 0
    ).map((o) => ({
      value: o.id,
      label: D(o)
    }))), E = M(() => {
      var t;
      const a = (t = le.value) == null ? void 0 : t.id;
      return V.value.filter(
        (n) => A(p.platform, n.platform) && (n.account_count || 0) > 0 && n.id !== a
      ).map((n) => ({
        value: n.id,
        label: D(n)
      }));
    }), V = k([]), se = k(!1), pe = k(/* @__PURE__ */ new Map()), Te = k(!1), Se = k(/* @__PURE__ */ new Map()), Yt = k(""), Me = Pe({
      platform: "",
      status: "",
      is_exclusive: ""
    }), de = Pe({
      page: 1,
      page_size: rr(),
      total: 0,
      pages: 0
    }), wt = Pe({
      sort_by: "sort_order",
      sort_order: "asc"
    });
    let Ct = null;
    const Qt = k(!1), Mt = k(!1), $t = k(!1), He = k(null), $o = M(
      () => He.value !== null
    ), Rt = k(null);
    let Pt = null;
    const Xt = k(!1), nt = k(!1), dt = k(!1), ut = k(!1), le = k(null), ze = k(null), Ke = Pe(/* @__PURE__ */ new Set()), Jt = k(!1), Ma = k(null), Zt = k(!1), $a = k(null), Be = k([]), ea = k(!1), ue = k(null), Et = k([]), pt = k(!1), St = k(!1), Ve = k(null), We = k(""), zt = k("any"), ta = k(!1), ie = k(null), q = Pe({
      public_model: "",
      match_type: "exact",
      target_platform: "openai",
      upstream_model: "",
      endpoint: "any",
      priority: 100,
      enabled: !0,
      notes: ""
    }), aa = Wt(), oa = Wt(), $e = Pe(ga()), fe = Pe(ga()), Ra = k(!1), Pa = k(!1), ct = k(null), mt = k(null), Vt = an(), Ro = M(
      () => $e.items.filter((a) => a.selected).length
    ), Po = M(
      () => fe.items.filter((a) => a.selected).length
    ), Ut = k(""), Ft = k(""), sa = k(null), ra = k(null), Ea = (a, o, t) => {
      const n = tn(a, o.value);
      if (n) {
        t.value = `admin.groups.modelAllowlist.errors.${n}`;
        return;
      }
      o.value = "", t.value = null;
    }, Eo = () => Ea($e, Ut, sa), So = () => Ea(fe, Ft, ra), m = Pe({
      name: "",
      description: "",
      i18n: {},
      platform: "anthropic",
      rate_multiplier: 1,
      is_exclusive: !1,
      status: "active",
      subscription_type: "standard",
      daily_limit_usd: null,
      weekly_limit_usd: null,
      monthly_limit_usd: null,
      long_context_pricing_enabled: !0,
      force_openai_fast: !1,
      force_openai_ultrafast: !1,
      free_openai_fast: !1,
      model_pricing: [],
      // 图片生成计费配置
      allow_image_generation: !1,
      allow_batch_image_generation: !1,
      image_count_billing: !1,
      image_rate_independent: !1,
      image_rate_multiplier: 1,
      batch_image_discount_multiplier: 0.5,
      batch_image_hold_multiplier: 0.6,
      image_price_1k: null,
      image_price_2k: null,
      image_price_4k: null,
      image_price_8k: null,
      // 视频生成计费配置（仅 Grok 平台）
      video_rate_independent: !1,
      video_rate_multiplier: 1,
      video_price_480p: null,
      video_price_720p: null,
      video_price_1080p: null,
      video_model_prices: xt(),
      // Codex 网页搜索按次计费（仅 openai 平台使用）；null = 使用默认价 0.01
      web_search_price_per_call: null,
      search_price_per_1k: null,
      audio_realtime_price_per_min: null,
      audio_tts_price_per_million_chars: null,
      audio_stt_price_per_hour: null,
      // 高峰时段倍率配置
      peak_rate_enabled: !1,
      peak_start: "",
      peak_end: "",
      peak_rate_multiplier: 1,
      // 分组利润控制（五个 token 平台）；界面按百分比输入，提交时转小数
      profit_control_enabled: !1,
      profit_min_margin_percent: 0,
      profit_safety_buffer_percent: 0,
      // Claude Code 客户端限制（仅 anthropic 平台使用）
      claude_code_only: !1,
      fallback_group_id: null,
      fallback_group_id_on_invalid_request: null,
      // OpenAI Messages 调度配置（仅 openai 平台使用）
      allow_messages_dispatch: !1,
      allow_live: !1,
      default_mapped_model: "",
      opus_mapped_model: aa.opus_mapped_model,
      sonnet_mapped_model: aa.sonnet_mapped_model,
      haiku_mapped_model: aa.haiku_mapped_model,
      exact_model_mappings: [],
      // 账号过滤控制（OpenAI/Antigravity 平台）
      require_oauth_only: !1,
      require_privacy_set: !1,
      // 模型路由开关
      model_routing_enabled: !1,
      // 支持的模型系列（仅 antigravity 平台）
      supported_model_scopes: ["claude", "gemini_text", "gemini_image"],
      // MCP XML 协议注入开关（仅 antigravity 平台）
      mcp_xml_inject: !0,
      // 从分组复制账号
      copy_accounts_from_group_ids: [],
      // 分组级 RPM 限制（每用户每分钟最大请求数；0 = 不限制）
      rpm_limit: 0,
      max_reasoning_effort: "",
      reasoning_effort_mappings: []
    }), Oe = k([]), Ue = k([]), Sa = qt("create-rule"), za = qt("edit-rule"), zo = qt(
      "create-messages-dispatch-row"
    ), Vo = qt(
      "edit-messages-dispatch-row"
    ), Uo = (a) => Sa(a), Fo = (a) => za(a), Ao = (a) => zo(a), To = (a) => Vo(a), At = (a) => `create-${Sa(a)}`, Tt = (a) => `edit-${za(a)}`, la = (a, o = !1) => o ? Tt(a) : At(a), Ye = k({}), Le = k({}), Ge = k({}), Va = (a) => {
      delete Ye.value[a], delete Le.value[a], delete Ge.value[a];
    }, ia = () => {
      Ye.value = {}, Le.value = {}, Ge.value = {};
    }, Qe = nr({
      delay: 300,
      search: async (a, { signal: o }) => (await Y.accounts.list(
        1,
        20,
        {
          search: a,
          platform: "anthropic"
        },
        { signal: o }
      )).items.map((n) => ({ id: n.id, name: n.name })),
      onSuccess: (a, o) => {
        Le.value[a] = o;
      },
      onError: (a) => {
        Le.value[a] = [];
      }
    }), Ua = (a) => {
      Qe.trigger(a, Ye.value[a] || "");
    }, Oo = (a, o = !1) => {
      Ua(la(a, o));
    }, Lo = (a, o, t = !1) => {
      if (!a) return;
      a.accounts.some((v) => v.id === o.id) || a.accounts.push(o);
      const n = la(a, t);
      Ye.value[n] = "", Ge.value[n] = !1;
    }, Go = (a, o, t = !1) => {
      a && (a.accounts = a.accounts.filter((n) => n.id !== o));
    }, qo = (a) => {
      const o = m.supported_model_scopes.indexOf(a);
      o === -1 ? m.supported_model_scopes.push(a) : m.supported_model_scopes.splice(o, 1);
    }, Do = (a) => {
      const o = p.supported_model_scopes.indexOf(a);
      o === -1 ? p.supported_model_scopes.push(a) : p.supported_model_scopes.splice(o, 1);
    }, No = (a, o = !1) => {
      var n;
      const t = la(a, o);
      Ge.value[t] = !0, (n = Le.value[t]) != null && n.length || Ua(t);
    }, Io = () => {
      Oe.value.push({ pattern: "", accounts: [] });
    }, jo = (a) => {
      const o = Oe.value.indexOf(a);
      if (o === -1) return;
      const t = At(a);
      Qe.clearKey(t), Va(t), Oe.value.splice(o, 1);
    }, Ho = () => {
      Ue.value.push({ pattern: "", accounts: [] });
    }, Ko = (a) => {
      const o = Ue.value.indexOf(a);
      if (o === -1) return;
      const t = Tt(a);
      Qe.clearKey(t), Va(t), Ue.value.splice(o, 1);
    }, _t = (a, o) => {
      const t = ga(o);
      a.enabled = t.enabled, a.savedModels = t.savedModels, a.items = t.items;
    }, gt = async (a, o, t) => {
      if (F.isSimpleMode) return;
      const n = { mode: a, groupID: o, platform: t }, v = Vt.next(n), b = a === "create" ? $e : fe, I = a === "create" ? Ra : Pa;
      I.value = !0;
      try {
        const me = await Y.groups.getModelAllowlistCandidates(o, t);
        if (!Vt.isCurrent(v, n))
          return;
        Ji(b, me);
      } catch (me) {
        if (!Vt.isCurrent(v, n))
          return;
        console.error("Error loading group models list candidates:", me);
      } finally {
        Vt.isCurrent(v, n) && (I.value = !1);
      }
    }, Bo = (a, o) => {
      _o($e, a, o);
    }, Wo = (a, o) => {
      _o(fe, a, o);
    }, Fa = (a) => {
      const o = {};
      let t = !1;
      for (const n of a) {
        const v = n.pattern.trim();
        if (!v) continue;
        const b = n.accounts.map((I) => I.id).filter((I) => I > 0);
        b.length > 0 && (o[v] = b, t = !0);
      }
      return t ? o : null;
    }, Yo = async (a) => {
      if (!a) return [];
      const o = [];
      for (const [t, n] of Object.entries(a)) {
        const v = [];
        for (const b of n)
          try {
            const I = await Y.accounts.getById(b);
            v.push({ id: I.id, name: I.name });
          } catch {
            v.push({ id: b, name: `#${b}` });
          }
        o.push({ pattern: t, accounts: v });
      }
      return o;
    }, p = Pe({
      name: "",
      description: "",
      i18n: {},
      platform: "anthropic",
      rate_multiplier: 1,
      is_exclusive: !1,
      status: "active",
      subscription_type: "standard",
      daily_limit_usd: null,
      weekly_limit_usd: null,
      monthly_limit_usd: null,
      long_context_pricing_enabled: !0,
      force_openai_fast: !1,
      force_openai_ultrafast: !1,
      free_openai_fast: !1,
      model_pricing: [],
      // 图片生成计费配置
      allow_image_generation: !1,
      allow_batch_image_generation: !1,
      image_count_billing: !1,
      image_rate_independent: !1,
      image_rate_multiplier: 1,
      batch_image_discount_multiplier: 0.5,
      batch_image_hold_multiplier: 0.6,
      image_price_1k: null,
      image_price_2k: null,
      image_price_4k: null,
      image_price_8k: null,
      // 视频生成计费配置（仅 Grok 平台）
      video_rate_independent: !1,
      video_rate_multiplier: 1,
      video_price_480p: null,
      video_price_720p: null,
      video_price_1080p: null,
      video_model_prices: xt(),
      // Codex 网页搜索按次计费（仅 openai 平台使用）；null = 使用默认价 0.01
      web_search_price_per_call: null,
      search_price_per_1k: null,
      audio_realtime_price_per_min: null,
      audio_tts_price_per_million_chars: null,
      audio_stt_price_per_hour: null,
      // 高峰时段倍率配置
      peak_rate_enabled: !1,
      peak_start: "",
      peak_end: "",
      peak_rate_multiplier: 1,
      // 分组利润控制（五个 token 平台）；界面按百分比输入，提交时转小数
      profit_control_enabled: !1,
      profit_min_margin_percent: 0,
      profit_safety_buffer_percent: 0,
      // Claude Code 客户端限制（仅 anthropic 平台使用）
      claude_code_only: !1,
      fallback_group_id: null,
      fallback_group_id_on_invalid_request: null,
      // OpenAI Messages 调度配置（仅 openai 平台使用）
      allow_messages_dispatch: !1,
      allow_live: !1,
      default_mapped_model: "",
      opus_mapped_model: oa.opus_mapped_model,
      sonnet_mapped_model: oa.sonnet_mapped_model,
      haiku_mapped_model: oa.haiku_mapped_model,
      exact_model_mappings: [],
      // 账号过滤控制（OpenAI/Antigravity 平台）
      require_oauth_only: !1,
      require_privacy_set: !1,
      // 模型路由开关
      model_routing_enabled: !1,
      // 支持的模型系列（仅 antigravity 平台）
      supported_model_scopes: ["claude", "gemini_text", "gemini_image"],
      // MCP XML 协议注入开关（仅 antigravity 平台）
      mcp_xml_inject: !0,
      // 从分组复制账号
      copy_accounts_from_group_ids: [],
      // 分组级 RPM 限制（每用户每分钟最大请求数；0 = 不限制）
      rpm_limit: 0,
      max_reasoning_effort: "",
      reasoning_effort_mappings: []
    }), Qo = [
      { key: "image_price_1k", label: "1K", optional: !1 },
      { key: "image_price_2k", label: "2K", optional: !1 },
      { key: "image_price_4k", label: "4K", optional: !1 },
      { key: "image_price_8k", label: "8K", optional: !0 }
    ], Xo = [
      { key: "video_price_480p", label: "480p" },
      { key: "video_price_720p", label: "720p" },
      { key: "video_price_1080p", label: "1080p" }
    ], vt = (a, o = 0) => {
      if (a == null || a === "")
        return o;
      const t = Number(a);
      return Number.isFinite(t) ? t : o;
    }, na = (a) => {
      if (a == null || a === "")
        return null;
      const o = Number(a);
      return Number.isFinite(o) && o >= 0 ? o : null;
    }, Aa = (a) => {
      if (a == null || a === "")
        return s("admin.groups.imagePricing.notConfigured");
      const o = Number(a);
      return !Number.isFinite(o) || o < 0 ? s("admin.groups.imagePricing.notConfigured") : `$${o.toFixed(6).replace(/0+$/, "").replace(/\.$/, "")}`;
    }, Jo = (a) => {
      if (a == null || a === "")
        return s("admin.groups.videoPricing.notConfigured");
      const o = Number(a);
      return !Number.isFinite(o) || o < 0 ? s("admin.groups.videoPricing.notConfigured") : `$${o.toFixed(6).replace(/0+$/, "").replace(/\.$/, "")}`;
    }, Ta = (a) => {
      const t = a.image_rate_independent ? vt(a.image_rate_multiplier, 1) : vt(a.rate_multiplier, 1);
      return Qo.flatMap((n) => {
        const v = na(a[n.key]) ?? cn(a.platform, n.key);
        return n.optional && v === null ? [] : [
          {
            label: n.label,
            value: v !== null ? Aa(v * t) : s("admin.groups.imagePricing.notConfigured")
          }
        ];
      });
    }, Oa = (a) => {
      const o = a.video_rate_independent ? vt(a.video_rate_multiplier, 1) : vt(a.rate_multiplier, 1);
      return Xo.map((t) => {
        const n = na(a[t.key]) ?? mn(a.platform, t.key);
        return {
          label: t.label,
          value: n !== null ? Jo(n * o) : s("admin.groups.videoPricing.notConfigured")
        };
      });
    }, Zo = M(
      () => Ta(m)
    ), es = M(
      () => Ta(p)
    ), ts = M(
      () => Oa(m)
    ), as = M(
      () => Oa(p)
    ), La = (a) => {
      const o = na(a.web_search_price_per_call) ?? ag, t = vt(a.rate_multiplier, 1);
      return Aa(o * t);
    }, os = M(
      () => La(m)
    ), ss = M(
      () => La(p)
    ), U = M(
      () => Mt.value ? "edit" : "create"
    ), i = M(
      () => U.value === "edit" ? p : m
    ), da = M(
      () => U.value === "edit" ? E.value : C.value
    ), rs = M(
      () => U.value === "edit" ? Ie.value : it.value
    ), ls = M(
      () => U.value === "edit" ? z.value : je.value
    ), ce = M(
      () => U.value === "edit" ? fe : $e
    ), Ga = M(
      () => U.value === "edit" ? Pa.value : Ra.value
    ), is = M(
      () => U.value === "edit" ? Po.value : Ro.value
    ), qa = M({
      get: () => U.value === "edit" ? Ft.value : Ut.value,
      set: (a) => {
        U.value === "edit" ? Ft.value = a : Ut.value = a;
      }
    }), Da = M(
      () => U.value === "edit" ? ra.value : sa.value
    ), ns = M(
      () => U.value === "edit" ? es.value : Zo.value
    ), ds = M(
      () => U.value === "edit" ? as.value : ts.value
    ), us = M(
      () => U.value === "edit" ? ss.value : os.value
    ), ps = M(
      () => U.value === "edit" ? Ue.value : Oe.value
    ), cs = (a) => {
      const o = a;
      U.value === "edit" ? mt.value = o : ct.value = o;
    }, Na = () => U.value === "edit" ? So() : Eo(), Ia = (a, o) => U.value === "edit" ? Wo(a, o) : Bo(a, o), ua = (a) => U.value === "edit" ? Do(a) : qo(a), ja = () => U.value === "edit" ? As() : Us(), ms = (a) => U.value === "edit" ? Ts(a) : Fs(a), _s = (a) => U.value === "edit" ? To(a) : Ao(a), gs = (a) => U.value === "edit" ? Fo(a) : Uo(a), ft = (a) => U.value === "edit" ? Tt(a) : At(a), vs = () => U.value === "edit" ? Ho() : Io(), fs = (a) => U.value === "edit" ? Ko(a) : jo(a), bs = () => U.value === "edit" ? Za() : Qa(), ys = () => U.value === "edit" ? Vs() : Ss(), xs = () => {
      U.value === "create" && (m.copy_accounts_from_group_ids = []);
    }, Fe = (a) => {
      (a.platform !== "gemini" || !a.allow_image_generation) && (a.allow_batch_image_generation = !1), a.allow_batch_image_generation || (a.batch_image_discount_multiplier = 0.5, a.batch_image_hold_multiplier = 0.6), (!a.allow_image_generation || a.platform !== "composite" && a.platform !== "openai") && (a.image_count_billing = !1);
    }, hs = M(() => ze.value ? ze.value.subscription_type === "subscription" ? s("admin.groups.deleteConfirmSubscription", {
      name: ze.value.name
    }) : s("admin.groups.deleteConfirm", { name: ze.value.name }) : ""), Ha = async () => Rt.value ? Rt.value : (Pt || (Pt = Y.groups.getLiveCapability().catch(() => ({ supported: !1 })).finally(() => {
      Pt = null;
    })), Rt.value = await Pt, Rt.value ?? { supported: !1 }), ks = async (a) => {
      const o = m;
      if (o.allow_live) {
        o.allow_live = !1;
        return;
      }
      if ((await Ha()).supported) {
        o.allow_live = !0;
        return;
      }
      He.value = a;
    }, ws = () => {
      He.value === "create" && (m.allow_live = !0), He.value === "edit" && (p.allow_live = !0), He.value = null;
    }, Cs = () => {
      He.value = null;
    }, oe = async () => {
      Ct && Ct.abort();
      const a = new AbortController();
      Ct = a;
      const { signal: o } = a;
      se.value = !0;
      try {
        const t = await Y.groups.list(
          de.page,
          de.page_size,
          {
            platform: Me.platform || void 0,
            status: Me.status,
            is_exclusive: !F.isSimpleMode && Me.is_exclusive ? Me.is_exclusive === "true" : void 0,
            search: Yt.value.trim() || void 0,
            sort_by: wt.sort_by,
            sort_order: wt.sort_order
          },
          { signal: o }
        );
        if (o.aborted) return;
        V.value = t.items, de.total = t.total, de.pages = t.pages, xe.value ? Ka() : Te.value = !1, _e.value && Ba();
      } catch (t) {
        if (o.aborted || (t == null ? void 0 : t.name) === "AbortError" || (t == null ? void 0 : t.code) === "ERR_CANCELED")
          return;
        $.showError(s("admin.groups.failedToLoad")), console.error("Error loading groups:", t);
      } finally {
        Ct === a && !o.aborted && (se.value = !1);
      }
    }, Ot = (a) => a >= 1e3 ? a.toFixed(0) : a >= 100 ? a.toFixed(1) : a.toFixed(2), bt = (a) => `$${Ot(a ?? 0)}`, Ms = (a, o) => {
      if (!o || o <= 0)
        return "font-medium text-gray-700 dark:text-gray-300";
      const t = a / o;
      return t >= 1 ? "font-semibold text-red-600 dark:text-red-400" : t >= 0.8 ? "font-semibold text-zo-alert-600 dark:text-zo-alert-400" : "font-medium text-gray-700 dark:text-gray-300";
    }, Ka = async () => {
      if (!xe.value) {
        Te.value = !1;
        return;
      }
      Te.value = !0;
      try {
        const a = await Y.groups.getUsageSummary(), o = /* @__PURE__ */ new Map();
        for (const t of a)
          o.set(t.group_id, {
            today_cost: t.today_cost,
            yesterday_cost: t.yesterday_cost,
            total_cost: t.total_cost
          });
        pe.value = o;
      } catch (a) {
        console.error("Error loading group usage summary:", a);
      } finally {
        Te.value = !1;
      }
    }, Ba = async () => {
      if (_e.value)
        try {
          const a = await Y.groups.getCapacitySummary(), o = /* @__PURE__ */ new Map();
          for (const t of a)
            o.set(t.group_id, {
              concurrencyUsed: t.concurrency_used,
              concurrencyMax: t.concurrency_max,
              sessionsUsed: t.sessions_used,
              sessionsMax: t.sessions_max,
              rpmUsed: t.rpm_used,
              rpmMax: t.rpm_max
            });
          Se.value = o;
        } catch (a) {
          console.error("Error loading group capacity summary:", a);
        }
    };
    let Wa;
    const $s = () => {
      clearTimeout(Wa), Wa = setTimeout(() => {
        de.page = 1, oe();
      }, 300);
    }, Rs = (a) => {
      de.page = a, oe();
    }, Ps = (a) => {
      de.page_size = a, de.page = 1, oe();
    }, Es = (a, o) => {
      wt.sort_by = a, wt.sort_order = o, de.page = 1, oe();
    }, Ya = () => {
      Qt.value = !0, gt("create", 0, m.platform);
    }, Qa = () => {
      var a;
      Qt.value = !1, Oe.value.forEach((o) => {
        Qe.clearKey(At(o));
      }), ia(), m.name = "", m.description = "", m.i18n = {}, m.platform = "anthropic", m.rate_multiplier = 1, m.is_exclusive = !1, m.subscription_type = "standard", m.daily_limit_usd = null, m.weekly_limit_usd = null, m.monthly_limit_usd = null, m.allow_image_generation = !1, m.allow_batch_image_generation = !1, m.image_count_billing = !1, m.image_rate_independent = !1, m.image_rate_multiplier = 1, m.batch_image_discount_multiplier = 0.5, m.batch_image_hold_multiplier = 0.6, m.image_price_1k = null, m.image_price_2k = null, m.image_price_4k = null, m.image_price_8k = null, m.video_rate_independent = !1, m.video_rate_multiplier = 1, m.video_price_480p = null, m.video_price_720p = null, m.video_price_1080p = null, m.video_model_prices = xt(), m.force_openai_fast = !1, m.force_openai_ultrafast = !1, m.free_openai_fast = !1, m.long_context_pricing_enabled = !0, m.model_pricing = [], m.web_search_price_per_call = null, m.search_price_per_1k = null, m.audio_realtime_price_per_min = null, m.audio_tts_price_per_million_chars = null, m.audio_stt_price_per_hour = null, m.peak_rate_enabled = !1, m.peak_start = "", m.peak_end = "", m.peak_rate_multiplier = 1, m.profit_control_enabled = !1, m.profit_min_margin_percent = 0, m.profit_safety_buffer_percent = 0, m.claude_code_only = !1, m.fallback_group_id = null, m.fallback_group_id_on_invalid_request = null, Nt(m), m.allow_live = !1, m.require_oauth_only = !1, m.require_privacy_set = !1, m.supported_model_scopes = ["claude", "gemini_text", "gemini_image"], m.mcp_xml_inject = !0, m.copy_accounts_from_group_ids = [], m.rpm_limit = 0, m.max_reasoning_effort = "", m.reasoning_effort_mappings = [], (a = ct.value) == null || a.resetValidation(), _t($e), Ut.value = "", sa.value = null, Oe.value = [];
    }, Xe = (a) => {
      if (a == null)
        return null;
      if (typeof a == "string") {
        const o = a.trim();
        if (!o)
          return null;
        const t = Number(o);
        return Number.isFinite(t) && t > 0 ? t : null;
      }
      return Number.isFinite(a) && a > 0 ? a : null;
    }, Re = (a) => {
      if (a == null || a === "")
        return 1;
      const o = Number(a);
      return Number.isFinite(o) && o >= 0 ? o : 1;
    }, Lt = ya, Xa = on, Ja = (a) => {
      const o = sn(a);
      return o ? ($.showError(s(`admin.groups.profitControl.${o}`)), !1) : !0;
    }, Ss = async () => {
      var a, o;
      if (!m.name.trim()) {
        $.showError(s("admin.groups.nameRequired"));
        return;
      }
      if (!(Ht(m.platform) && ct.value && !ct.value.validate()) && Ja(m)) {
        if ($e.enabled && It($e).models.length === 0) {
          $.showError(s("admin.groups.modelAllowlist.emptySelectionError"));
          return;
        }
        nt.value = !0;
        try {
          const {
            video_model_prices: t,
            ...n
          } = m, v = bo(
            m.video_model_prices
          ), b = {
            ...n,
            model_pricing: g(
              m.model_pricing,
              m.platform
            ),
            daily_limit_usd: Xe(
              m.daily_limit_usd
            ),
            weekly_limit_usd: Xe(
              m.weekly_limit_usd
            ),
            monthly_limit_usd: Xe(
              m.monthly_limit_usd
            ),
            ...Object.keys(v).length > 0 ? { video_model_prices: v } : {},
            model_routing: Fa(
              Oe.value
            ),
            model_allowlist: It($e),
            supported_model_scopes: go(
              m.platform,
              m.supported_model_scopes
            ),
            messages_dispatch_model_config: m.platform === "openai" ? mo({
              allow_messages_dispatch: m.allow_messages_dispatch,
              opus_mapped_model: m.opus_mapped_model,
              sonnet_mapped_model: m.sonnet_mapped_model,
              haiku_mapped_model: m.haiku_mapped_model,
              exact_model_mappings: m.exact_model_mappings
            }) : void 0,
            reasoning_effort_mappings: Dt(
              m.reasoning_effort_mappings
            ),
            // 利润控制：界面百分比转小数提交；仅五个 token 平台可启用
            profit_control_enabled: tt(m.platform) && m.profit_control_enabled,
            profit_min_margin: Lt(m.profit_min_margin_percent),
            profit_safety_buffer: Lt(
              m.profit_safety_buffer_percent
            )
          };
          delete b.profit_min_margin_percent, delete b.profit_safety_buffer_percent;
          const I = (oo) => oo === "" ? null : oo;
          b.daily_limit_usd = I(b.daily_limit_usd), b.weekly_limit_usd = I(b.weekly_limit_usd), b.monthly_limit_usd = I(b.monthly_limit_usd), b.image_rate_multiplier = Re(
            b.image_rate_multiplier
          ), Fe(b), b.batch_image_discount_multiplier = Re(
            b.batch_image_discount_multiplier
          ), b.batch_image_hold_multiplier = Re(
            b.batch_image_hold_multiplier
          ), b.video_rate_multiplier = Re(
            b.video_rate_multiplier
          ), b.image_price_1k = I(b.image_price_1k), b.image_price_2k = I(b.image_price_2k), b.image_price_4k = I(b.image_price_4k), b.image_price_8k = I(b.image_price_8k), b.video_price_480p = I(b.video_price_480p), b.video_price_720p = I(b.video_price_720p), b.video_price_1080p = I(b.video_price_1080p), b.search_price_per_1k = I(
            b.search_price_per_1k
          ), b.audio_realtime_price_per_min = I(
            b.audio_realtime_price_per_min
          ), b.audio_tts_price_per_million_chars = I(
            b.audio_tts_price_per_million_chars
          ), b.audio_stt_price_per_hour = I(
            b.audio_stt_price_per_hour
          ), b.web_search_price_per_call = I(
            b.web_search_price_per_call
          ), b.peak_rate_enabled = m.peak_rate_enabled, b.peak_start = m.peak_start, b.peak_end = m.peak_end, b.peak_rate_multiplier = Re(
            m.peak_rate_multiplier
          );
          const me = F.isSimpleMode ? { name: m.name, description: m.description, i18n: m.i18n, platform: m.platform } : b;
          await Y.groups.create(me), $.showSuccess(s("admin.groups.groupCreated")), Qa(), oe(), S.isCurrentStep('[data-tour="group-form-submit"]') && S.nextStep(500);
        } catch (t) {
          $.showError(
            ((o = (a = t.response) == null ? void 0 : a.data) == null ? void 0 : o.detail) || s("admin.groups.failedToCreate")
          ), console.error("Error creating group:", t);
        } finally {
          nt.value = !1;
        }
      }
    }, zs = async (a) => {
      var t;
      le.value = a, ut.value = ((t = a.codex_models_manifest_config) == null ? void 0 : t.keep_hidden_auto_modes) ?? !1, p.name = a.name, p.description = a.description || "", p.i18n = Object.fromEntries(Object.entries(a.i18n ?? {}).map(([n, v]) => [n, { ...v }])), p.platform = a.platform, p.rate_multiplier = a.rate_multiplier, p.is_exclusive = a.is_exclusive, p.status = a.status, p.subscription_type = a.subscription_type || "standard", p.daily_limit_usd = a.daily_limit_usd, p.weekly_limit_usd = a.weekly_limit_usd, p.monthly_limit_usd = a.monthly_limit_usd, p.force_openai_fast = a.force_openai_fast ?? !1, p.force_openai_ultrafast = a.force_openai_ultrafast ?? !1, p.free_openai_fast = a.free_openai_fast ?? !1, p.long_context_pricing_enabled = a.long_context_pricing_enabled ?? !0, p.model_pricing = y(a.model_pricing), p.allow_image_generation = a.allow_image_generation ?? !1, p.allow_batch_image_generation = a.allow_batch_image_generation ?? !1, p.image_count_billing = a.image_count_billing ?? !1, p.image_rate_independent = a.image_rate_independent ?? !1, p.image_rate_multiplier = a.image_rate_multiplier ?? 1, p.batch_image_discount_multiplier = a.batch_image_discount_multiplier ?? 0.5, p.batch_image_hold_multiplier = a.batch_image_hold_multiplier ?? 0.6, p.image_price_1k = a.image_price_1k, p.image_price_2k = a.image_price_2k, p.image_price_4k = a.image_price_4k, p.image_price_8k = a.image_price_8k, p.video_rate_independent = a.video_rate_independent ?? !1, p.video_rate_multiplier = a.video_rate_multiplier ?? 1, p.video_price_480p = a.video_price_480p, p.video_price_720p = a.video_price_720p, p.video_price_1080p = a.video_price_1080p, p.video_model_prices = xt(
        a.video_model_prices
      ), p.web_search_price_per_call = a.web_search_price_per_call ?? null, p.search_price_per_1k = a.search_price_per_1k ?? null, p.audio_realtime_price_per_min = a.audio_realtime_price_per_min ?? null, p.audio_tts_price_per_million_chars = a.audio_tts_price_per_million_chars ?? null, p.audio_stt_price_per_hour = a.audio_stt_price_per_hour ?? null, p.peak_rate_enabled = a.peak_rate_enabled ?? !1, p.peak_start = a.peak_start ?? "", p.peak_end = a.peak_end ?? "", p.peak_rate_multiplier = a.peak_rate_multiplier ?? 1, p.profit_control_enabled = a.profit_control_enabled ?? !1, p.profit_min_margin_percent = Xa(
        a.profit_min_margin ?? 0
      ), p.profit_safety_buffer_percent = Xa(
        a.profit_safety_buffer ?? 0
      ), p.claude_code_only = a.claude_code_only || !1, p.fallback_group_id = a.fallback_group_id, p.fallback_group_id_on_invalid_request = a.fallback_group_id_on_invalid_request;
      const o = Xi(
        a.messages_dispatch_model_config
      );
      p.allow_messages_dispatch = a.allow_messages_dispatch || o.allow_messages_dispatch, p.allow_live = a.allow_live ?? !1, p.opus_mapped_model = o.opus_mapped_model, p.sonnet_mapped_model = o.sonnet_mapped_model, p.haiku_mapped_model = o.haiku_mapped_model, p.exact_model_mappings = o.exact_model_mappings, p.require_oauth_only = a.require_oauth_only ?? !1, p.require_privacy_set = a.require_privacy_set ?? !1, p.model_routing_enabled = a.model_routing_enabled || !1, p.supported_model_scopes = a.supported_model_scopes || [
        "claude",
        "gemini_text",
        "gemini_image"
      ], p.mcp_xml_inject = a.mcp_xml_inject ?? !0, p.copy_accounts_from_group_ids = [], p.rpm_limit = a.rpm_limit ?? 0, p.max_reasoning_effort = De(
        a.platform,
        a.max_reasoning_effort
      ), p.reasoning_effort_mappings = _a(
        a.reasoning_effort_mappings,
        a.platform
      ), _t(fe, a.model_allowlist), Ue.value = await Yo(
        a.model_routing
      ), gt("edit", a.id, a.platform), Mt.value = !0;
    }, Za = () => {
      var a;
      Ue.value.forEach((o) => {
        Qe.clearKey(Tt(o));
      }), ia(), Mt.value = !1, le.value = null, p.max_reasoning_effort = "", p.reasoning_effort_mappings = [], (a = mt.value) == null || a.resetValidation(), Ue.value = [], p.copy_accounts_from_group_ids = [], p.peak_rate_enabled = !1, p.peak_start = "", p.peak_end = "", p.peak_rate_multiplier = 1, p.profit_control_enabled = !1, p.profit_min_margin_percent = 0, p.profit_safety_buffer_percent = 0, p.video_rate_independent = !1, p.video_rate_multiplier = 1, p.video_price_480p = null, p.video_price_720p = null, p.video_price_1080p = null, p.video_model_prices = xt(), p.force_openai_fast = !1, p.force_openai_ultrafast = !1, p.free_openai_fast = !1, p.long_context_pricing_enabled = !0, p.model_pricing = [], p.web_search_price_per_call = null, p.search_price_per_1k = null, p.audio_realtime_price_per_min = null, p.audio_tts_price_per_million_chars = null, p.audio_stt_price_per_hour = null, Nt(p), p.allow_live = !1, _t(fe), Ft.value = "", ra.value = null;
    }, Vs = async () => {
      var a, o, t;
      if (le.value) {
        if (!p.name.trim()) {
          $.showError(s("admin.groups.nameRequired"));
          return;
        }
        if (!(Ht(p.platform) && mt.value && !mt.value.validate()) && Ja(p)) {
          if (fe.enabled && It(fe).models.length === 0) {
            $.showError(s("admin.groups.modelAllowlist.emptySelectionError"));
            return;
          }
          nt.value = !0;
          try {
            const n = {
              ...p,
              ...p.platform === "openai" && ut.value !== (((a = le.value.codex_models_manifest_config) == null ? void 0 : a.keep_hidden_auto_modes) ?? !1) ? { codex_models_manifest_config: {
                enabled: !1,
                account_ids: [],
                fallback_to_scheduler: !1,
                ...le.value.codex_models_manifest_config,
                keep_hidden_auto_modes: ut.value
              } } : {},
              model_pricing: g(
                p.model_pricing,
                p.platform
              ),
              daily_limit_usd: Xe(
                p.daily_limit_usd
              ),
              weekly_limit_usd: Xe(
                p.weekly_limit_usd
              ),
              monthly_limit_usd: Xe(
                p.monthly_limit_usd
              ),
              video_model_prices: bo(
                p.video_model_prices
              ),
              fallback_group_id: p.fallback_group_id === null ? 0 : p.fallback_group_id,
              fallback_group_id_on_invalid_request: p.fallback_group_id_on_invalid_request === null ? 0 : p.fallback_group_id_on_invalid_request,
              model_routing: Fa(
                Ue.value
              ),
              model_allowlist: It(fe),
              supported_model_scopes: go(
                p.platform,
                p.supported_model_scopes
              ),
              messages_dispatch_model_config: p.platform === "openai" ? mo({
                allow_messages_dispatch: p.allow_messages_dispatch,
                opus_mapped_model: p.opus_mapped_model,
                sonnet_mapped_model: p.sonnet_mapped_model,
                haiku_mapped_model: p.haiku_mapped_model,
                exact_model_mappings: p.exact_model_mappings
              }) : void 0,
              reasoning_effort_mappings: Dt(
                p.reasoning_effort_mappings
              ),
              // 利润控制：界面百分比转小数提交；仅五个 token 平台可启用
              profit_control_enabled: tt(p.platform) && p.profit_control_enabled,
              profit_min_margin: Lt(p.profit_min_margin_percent),
              profit_safety_buffer: Lt(
                p.profit_safety_buffer_percent
              )
            };
            delete n.profit_min_margin_percent, delete n.profit_safety_buffer_percent;
            const v = (me) => me === "" ? null : me;
            n.daily_limit_usd = v(n.daily_limit_usd), n.weekly_limit_usd = v(n.weekly_limit_usd), n.monthly_limit_usd = v(n.monthly_limit_usd), n.image_rate_multiplier = Re(
              n.image_rate_multiplier
            ), Fe(n), n.batch_image_discount_multiplier = Re(
              n.batch_image_discount_multiplier
            ), n.batch_image_hold_multiplier = Re(
              n.batch_image_hold_multiplier
            ), n.video_rate_multiplier = Re(
              n.video_rate_multiplier
            );
            const b = (me) => me === "" || me === null ? -1 : me;
            n.image_price_1k = b(n.image_price_1k), n.image_price_2k = b(n.image_price_2k), n.image_price_4k = b(n.image_price_4k), n.image_price_8k = b(n.image_price_8k), n.video_price_480p = b(n.video_price_480p), n.video_price_720p = b(n.video_price_720p), n.video_price_1080p = b(n.video_price_1080p), n.search_price_per_1k = b(
              n.search_price_per_1k
            ), n.audio_realtime_price_per_min = b(
              n.audio_realtime_price_per_min
            ), n.audio_tts_price_per_million_chars = b(
              n.audio_tts_price_per_million_chars
            ), n.audio_stt_price_per_hour = b(
              n.audio_stt_price_per_hour
            ), n.web_search_price_per_call = b(
              n.web_search_price_per_call
            ), n.peak_rate_enabled = p.peak_rate_enabled, n.peak_start = p.peak_start, n.peak_end = p.peak_end, n.peak_rate_multiplier = Re(
              p.peak_rate_multiplier
            );
            const I = F.isSimpleMode ? { name: p.name, description: p.description, i18n: p.i18n } : n;
            await Y.groups.update(le.value.id, I), $.showSuccess(s("admin.groups.groupUpdated")), Za(), oe();
          } catch (n) {
            $.showError(
              ((t = (o = n.response) == null ? void 0 : o.data) == null ? void 0 : t.detail) || s("admin.groups.failedToUpdate")
            ), console.error("Error updating group:", n);
          } finally {
            nt.value = !1;
          }
        }
      }
    }, Us = () => {
      m.exact_model_mappings.push({ claude_model: "", target_model: "" });
    }, Fs = (a) => {
      const o = m.exact_model_mappings.indexOf(a);
      o !== -1 && m.exact_model_mappings.splice(o, 1);
    }, As = () => {
      p.exact_model_mappings.push({ claude_model: "", target_model: "" });
    }, Ts = (a) => {
      const o = p.exact_model_mappings.indexOf(a);
      o !== -1 && p.exact_model_mappings.splice(o, 1);
    }, Os = (a) => {
      Ma.value = a, Jt.value = !0;
    }, Ls = (a) => {
      $a.value = a, Zt.value = !0;
    }, Gs = async (a) => {
      if (!Ke.has(a.id)) {
        Ke.add(a.id);
        try {
          const o = await Y.groups.duplicate(a.id);
          $.showSuccess(
            s("admin.groups.duplicateSuccess", { name: o.name })
          ), await oe();
        } catch (o) {
          $.showError(
            _r(o, s("admin.groups.duplicateFailed"))
          );
        } finally {
          Ke.delete(a.id);
        }
      }
    }, qs = (a) => {
      var o;
      return ((o = Ce.value.find((t) => t.value === a)) == null ? void 0 : o.label) || a;
    }, Ds = (a) => {
      var o;
      return ((o = Ae.value.find((t) => t.value === a)) == null ? void 0 : o.label) || a;
    }, pa = (a) => a ? s(`admin.groups.platforms.${a}`, at(a)) : "—", Ns = (a) => a === "route" ? s("admin.groups.compositeRoutes.sources.route") : a === "account_model" ? s("admin.groups.compositeRoutes.sources.accountModel") : a === "account_pool" ? s("admin.groups.compositeRoutes.sources.accountPool") : a === "detector" ? s("admin.groups.compositeRoutes.sources.detector") : a || "—", yt = () => {
      Ve.value = null, q.public_model = "", q.match_type = "exact", q.target_platform = "openai", q.upstream_model = "", q.endpoint = "any", q.priority = 100, q.enabled = !0, q.notes = "";
    }, Is = () => ({
      public_model: q.public_model.trim(),
      match_type: q.match_type,
      target_platform: q.target_platform,
      upstream_model: q.upstream_model.trim(),
      endpoint: q.endpoint,
      priority: Number(q.priority) || 100,
      enabled: q.enabled,
      notes: q.notes.trim()
    }), Gt = async () => {
      var a, o, t, n;
      if (ue.value) {
        pt.value = !0;
        try {
          const v = await Y.groups.listCompositeRoutes(
            ue.value.id
          );
          Et.value = v.sort((b, I) => b.priority !== I.priority ? b.priority - I.priority : b.id - I.id);
        } catch (v) {
          $.showError(
            ((o = (a = v.response) == null ? void 0 : a.data) == null ? void 0 : o.detail) || ((n = (t = v.response) == null ? void 0 : t.data) == null ? void 0 : n.message) || s("admin.groups.compositeRoutes.failedToLoad")
          ), console.error("Error loading composite routes:", v);
        } finally {
          pt.value = !1;
        }
      }
    }, js = async (a) => {
      ue.value = a, We.value = "", zt.value = "any", ie.value = null, yt(), ea.value = !0, await Gt();
    }, eo = () => {
      ea.value = !1, ue.value = null, Et.value = [], ie.value = null, yt();
    }, Hs = (a) => {
      Ve.value = a.id, q.public_model = a.public_model, q.match_type = a.match_type, q.target_platform = a.target_platform, q.upstream_model = a.upstream_model, q.endpoint = a.endpoint, q.priority = a.priority || 100, q.enabled = a.enabled, q.notes = a.notes || "";
    }, Ks = async () => {
      var a, o, t, n;
      if (ue.value) {
        if (!q.public_model.trim()) {
          $.showError(s("admin.groups.compositeRoutes.publicModelRequired"));
          return;
        }
        St.value = !0;
        try {
          const v = Is();
          Ve.value ? (await Y.groups.updateCompositeRoute(
            ue.value.id,
            Ve.value,
            v
          ), $.showSuccess(s("admin.groups.compositeRoutes.routeUpdated"))) : (await Y.groups.createCompositeRoute(
            ue.value.id,
            v
          ), $.showSuccess(s("admin.groups.compositeRoutes.routeCreated"))), yt(), await Gt();
        } catch (v) {
          $.showError(
            ((o = (a = v.response) == null ? void 0 : a.data) == null ? void 0 : o.detail) || ((n = (t = v.response) == null ? void 0 : t.data) == null ? void 0 : n.message) || s("admin.groups.compositeRoutes.failedToSave")
          ), console.error("Error saving composite route:", v);
        } finally {
          St.value = !1;
        }
      }
    }, Bs = async (a) => {
      var o, t, n, v;
      if (ue.value && window.confirm(s("admin.groups.compositeRoutes.deleteConfirm")))
        try {
          await Y.groups.deleteCompositeRoute(
            ue.value.id,
            a.id
          ), Ve.value === a.id && yt(), $.showSuccess(s("admin.groups.compositeRoutes.routeDeleted")), await Gt();
        } catch (b) {
          $.showError(
            ((t = (o = b.response) == null ? void 0 : o.data) == null ? void 0 : t.detail) || ((v = (n = b.response) == null ? void 0 : n.data) == null ? void 0 : v.message) || s("admin.groups.compositeRoutes.failedToDelete")
          ), console.error("Error deleting composite route:", b);
        }
    }, to = async () => {
      var a, o, t, n;
      if (!(!ue.value || !We.value.trim())) {
        ta.value = !0;
        try {
          ie.value = await Y.groups.previewCompositeRoute(
            ue.value.id,
            {
              model: We.value.trim(),
              endpoint: zt.value
            }
          );
        } catch (v) {
          $.showError(
            ((o = (a = v.response) == null ? void 0 : a.data) == null ? void 0 : o.detail) || ((n = (t = v.response) == null ? void 0 : t.data) == null ? void 0 : n.message) || s("admin.groups.compositeRoutes.failedToPreview")
          ), console.error("Error previewing composite route:", v);
        } finally {
          ta.value = !1;
        }
      }
    }, Ws = (a) => {
      ze.value = a, $t.value = !0;
    }, Ys = async () => {
      var a, o;
      if (ze.value)
        try {
          await Y.groups.delete(ze.value.id), $.showSuccess(s("admin.groups.groupDeleted")), $t.value = !1, ze.value = null, oe();
        } catch (t) {
          $.showError(
            ((o = (a = t.response) == null ? void 0 : a.data) == null ? void 0 : o.detail) || s("admin.groups.failedToDelete")
          ), console.error("Error deleting group:", t);
        }
    };
    ye(
      () => m.subscription_type,
      (a) => {
        a === "subscription" ? (m.is_exclusive = !0, m.fallback_group_id_on_invalid_request = null) : (m.peak_rate_enabled = !1, m.peak_start = "", m.peak_end = "", m.peak_rate_multiplier = 1);
      }
    ), ye(
      () => p.subscription_type,
      (a) => {
        a !== "subscription" && (p.peak_rate_enabled = !1, p.peak_start = "", p.peak_end = "", p.peak_rate_multiplier = 1);
      }
    ), ye(
      () => m.platform,
      (a) => {
        var o;
        ["anthropic", "antigravity"].includes(a) || (m.fallback_group_id_on_invalid_request = null), a !== "openai" && (Nt(m), m.allow_live = !1), tt(a) || (m.profit_control_enabled = !1, m.profit_min_margin_percent = 0, m.profit_safety_buffer_percent = 0), m.max_reasoning_effort = De(
          a,
          m.max_reasoning_effort
        ), m.reasoning_effort_mappings = _a(
          Dt(m.reasoning_effort_mappings),
          a
        ), (o = ct.value) == null || o.resetValidation(), ["openai", "antigravity", "anthropic", "gemini"].includes(a) || (m.require_oauth_only = !1, m.require_privacy_set = !1), m.allow_image_generation = dn(a), Fe(m), _t($e), gt("create", 0, a);
      }
    ), ye(
      () => m.allow_image_generation,
      () => {
        Fe(m);
      }
    ), ye(
      () => m.allow_batch_image_generation,
      () => {
        Fe(m);
      }
    ), ye(
      () => p.platform,
      (a) => {
        var o;
        ["anthropic", "antigravity"].includes(a) || (p.fallback_group_id_on_invalid_request = null), a !== "openai" && (Nt(p), p.allow_live = !1), tt(a) || (p.profit_control_enabled = !1, p.profit_min_margin_percent = 0, p.profit_safety_buffer_percent = 0), p.max_reasoning_effort = De(
          a,
          p.max_reasoning_effort
        ), p.reasoning_effort_mappings = _a(
          Dt(p.reasoning_effort_mappings),
          a
        ), (o = mt.value) == null || o.resetValidation(), ["openai", "antigravity", "anthropic", "gemini"].includes(a) || (p.require_oauth_only = !1, p.require_privacy_set = !1), Fe(p), le.value && (_t(fe, p.platform === le.value.platform ? le.value.model_allowlist : void 0), gt("edit", le.value.id, a));
      }
    ), ye(
      () => p.allow_image_generation,
      () => {
        Fe(p);
      }
    ), ye(
      () => p.allow_batch_image_generation,
      () => {
        Fe(p);
      }
    ), ye(
      () => p.platform,
      (a) => {
        ["anthropic", "antigravity"].includes(a) || (p.fallback_group_id_on_invalid_request = null), a !== "openai" && (p.allow_messages_dispatch = !1, p.allow_live = !1, p.default_mapped_model = "");
      }
    );
    const ao = (a) => {
      const o = a.target;
      o.closest(".account-search-container") || Object.keys(Ge.value).forEach((t) => {
        Ge.value[t] = !1;
      }), te.value && !te.value.contains(o) && (B.value = !1);
    }, Qs = async () => {
      try {
        const a = await Y.groups.getAll();
        Be.value = [...a].sort(
          (o, t) => o.sort_order - t.sort_order
        ), Xt.value = !0;
      } catch (a) {
        $.showError(s("admin.groups.failedToLoad")), console.error("Error loading groups for sorting:", a);
      }
    }, ca = () => {
      Xt.value = !1, Be.value = [];
    }, Xs = async () => {
      var a, o;
      dt.value = !0;
      try {
        const t = Be.value.map((n, v) => ({
          id: n.id,
          sort_order: v * 10
        }));
        await Y.groups.updateSortOrder(t), $.showSuccess(s("admin.groups.sortOrderUpdated")), ca(), oe();
      } catch (t) {
        $.showError(
          ((o = (a = t.response) == null ? void 0 : a.data) == null ? void 0 : o.detail) || s("admin.groups.failedToUpdateSortOrder")
        ), console.error("Error updating sort order:", t);
      } finally {
        dt.value = !1;
      }
    };
    return ho(() => {
      oe(), F.isSimpleMode || (Ha(), gt("create", 0, m.platform)), document.addEventListener("click", ao);
    }), ka(() => {
      document.removeEventListener("click", ao), Qe.clearAll(), ia();
    }), (a, o) => (u(), c(Q, null, [
      h(sr, null, {
        filters: W(() => [
          e("div", gn, [
            e("div", vn, [
              e("div", fn, [
                h(T, {
                  name: "search",
                  size: "md",
                  class: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                }),
                R(e("input", {
                  "onUpdate:modelValue": o[0] || (o[0] = (t) => Yt.value = t),
                  type: "text",
                  placeholder: r(s)("admin.groups.searchGroups"),
                  class: "input pl-10",
                  onInput: $s
                }, null, 40, bn), [
                  [O, Yt.value]
                ])
              ]),
              h(re, {
                modelValue: Me.platform,
                "onUpdate:modelValue": o[1] || (o[1] = (t) => Me.platform = t),
                options: we.value,
                placeholder: r(s)("admin.groups.allPlatforms"),
                class: "w-44",
                onChange: oe
              }, null, 8, ["modelValue", "options", "placeholder"]),
              h(re, {
                modelValue: Me.status,
                "onUpdate:modelValue": o[2] || (o[2] = (t) => Me.status = t),
                options: ke.value,
                placeholder: r(s)("admin.groups.allStatus"),
                class: "w-40",
                onChange: oe
              }, null, 8, ["modelValue", "options", "placeholder"]),
              r(F).isSimpleMode ? x("", !0) : (u(), ne(re, {
                key: 0,
                modelValue: Me.is_exclusive,
                "onUpdate:modelValue": o[3] || (o[3] = (t) => Me.is_exclusive = t),
                options: Ee.value,
                placeholder: r(s)("admin.groups.allGroups"),
                class: "w-44",
                onChange: oe
              }, null, 8, ["modelValue", "options", "placeholder"]))
            ]),
            e("div", yn, [
              e("button", {
                onClick: oe,
                disabled: se.value,
                class: "btn btn-secondary",
                title: r(s)("common.refresh")
              }, [
                h(T, {
                  name: "refresh",
                  size: "md",
                  class: N(se.value ? "animate-spin" : "")
                }, null, 8, ["class"])
              ], 8, xn),
              e("div", {
                class: "relative",
                ref_key: "columnDropdownRef",
                ref: te
              }, [
                e("button", {
                  onClick: o[4] || (o[4] = (t) => B.value = !B.value),
                  class: "btn btn-secondary",
                  title: r(s)("admin.groups.columnSettings")
                }, [
                  h(T, {
                    name: "grid",
                    size: "md",
                    class: "mr-2"
                  }),
                  e("span", kn, l(r(s)("admin.groups.columnSettings")), 1)
                ], 8, hn),
                B.value ? (u(), c("div", wn, [
                  (u(!0), c(Q, null, ee(Z.value, (t) => (u(), c("button", {
                    key: t.key,
                    onClick: (n) => he(t.key),
                    class: "flex w-full items-center justify-between px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700"
                  }, [
                    e("span", null, l(t.label), 1),
                    ae(t.key) ? (u(), ne(T, {
                      key: 0,
                      name: "check",
                      size: "sm",
                      class: "text-primary-500",
                      "stroke-width": 2
                    })) : x("", !0)
                  ], 8, Cn))), 128))
                ])) : x("", !0)
              ], 512),
              r(F).isSimpleMode ? x("", !0) : (u(), c("button", {
                key: 0,
                onClick: Qs,
                class: "btn btn-secondary",
                title: r(s)("admin.groups.sortOrder")
              }, [
                h(T, {
                  name: "arrowsUpDown",
                  size: "md",
                  class: "mr-2"
                }),
                H(" " + l(r(s)("admin.groups.sortOrder")), 1)
              ], 8, Mn)),
              e("button", {
                onClick: Ya,
                class: "btn btn-primary",
                "data-tour": "groups-create-btn"
              }, [
                h(T, {
                  name: "plus",
                  size: "md",
                  class: "mr-2"
                }),
                H(" " + l(r(s)("admin.groups.createGroup")), 1)
              ])
            ])
          ])
        ]),
        table: W(() => [
          h(lr, {
            columns: ge.value,
            data: V.value,
            loading: se.value,
            "server-side-sort": !0,
            "default-sort-key": "sort_order",
            "default-sort-order": "asc",
            onSort: Es
          }, {
            "cell-name": W(({ value: t }) => [
              e("span", $n, l(t), 1)
            ]),
            "cell-id": W(({ value: t }) => [
              e("span", Rn, "#" + l(t), 1)
            ]),
            "cell-platform": W(({ value: t }) => [
              e("span", {
                class: N([
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
                  t === "anthropic" ? "bg-zo-alert-100 text-zo-alert-700 dark:bg-zo-alert-900/30 dark:text-zo-alert-400" : t === "openai" ? "bg-zo-signal-100 text-zo-signal-700 dark:bg-zo-signal-900/30 dark:text-zo-signal-400" : t === "antigravity" ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" : t === "grok" ? "bg-zinc-200 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-100" : t === "kimi" ? "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400" : t === "zhipu" ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400" : t === "deepseek" ? "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400" : t === "minimax" ? "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400" : t === "opencode_go" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : t === "ollama_cloud" ? "bg-stone-100 text-stone-800 dark:bg-stone-900/30 dark:text-stone-300" : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                ])
              }, [
                h(Bt, {
                  platform: t,
                  size: "xs"
                }, null, 8, ["platform"]),
                H(" " + l(r(s)("admin.groups.platforms." + t, r(at)(t))), 1)
              ], 2)
            ]),
            "cell-billing_type": W(({ row: t }) => {
              var n, v, b;
              return [
                e("div", Pn, [
                  e("span", {
                    class: N([
                      "inline-block rounded-full px-2 py-0.5 text-xs font-medium",
                      t.subscription_type === "subscription" ? "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400" : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                    ])
                  }, l(t.subscription_type === "subscription" ? r(s)("admin.groups.subscription.subscription") : r(s)("admin.groups.subscription.standard")), 3),
                  t.subscription_type === "subscription" ? (u(), c("div", En, [
                    t.daily_limit_usd || t.weekly_limit_usd || t.monthly_limit_usd ? (u(), c("div", Sn, [
                      t.daily_limit_usd ? (u(), c("span", zn, [
                        Te.value ? (u(), c("span", Vn, "—")) : (u(), c("span", {
                          key: 1,
                          class: N(
                            Ms(
                              ((n = pe.value.get(t.id)) == null ? void 0 : n.today_cost) ?? 0,
                              t.daily_limit_usd
                            )
                          )
                        }, l(bt(((v = pe.value.get(t.id)) == null ? void 0 : v.today_cost) ?? 0)), 3)),
                        e("span", Un, " / " + l(bt(t.daily_limit_usd)) + "/" + l(r(s)("admin.groups.limitDay")), 1)
                      ])) : x("", !0),
                      t.daily_limit_usd && (t.weekly_limit_usd || t.monthly_limit_usd) ? (u(), c("span", Fn, "·")) : x("", !0),
                      t.weekly_limit_usd ? (u(), c("span", An, l(bt(t.weekly_limit_usd)) + "/" + l(r(s)("admin.groups.limitWeek")), 1)) : x("", !0),
                      t.weekly_limit_usd && t.monthly_limit_usd ? (u(), c("span", Tn, "·")) : x("", !0),
                      t.monthly_limit_usd ? (u(), c("span", On, l(bt(t.monthly_limit_usd)) + "/" + l(r(s)("admin.groups.limitMonth")), 1)) : x("", !0)
                    ])) : (u(), c("span", Ln, l(r(s)("admin.groups.subscription.noLimit")), 1)),
                    e("div", Gn, [
                      H(l(r(s)("admin.groups.usageTotal")) + " ", 1),
                      e("span", qn, l(Te.value ? "—" : bt(((b = pe.value.get(t.id)) == null ? void 0 : b.total_cost) ?? 0)), 1)
                    ])
                  ])) : x("", !0)
                ])
              ];
            }),
            "cell-rate_multiplier": W(({ value: t }) => [
              e("span", Dn, l(t) + "x", 1)
            ]),
            "cell-is_exclusive": W(({ value: t }) => [
              e("span", {
                class: N(["badge", t ? "badge-primary" : "badge-gray"])
              }, l(t ? r(s)("admin.groups.exclusive") : r(s)("admin.groups.public")), 3)
            ]),
            "cell-account_count": W(({ row: t }) => [
              e("div", Nn, [
                e("div", null, [
                  e("span", In, l(r(s)("admin.groups.accountsAvailable")), 1),
                  e("span", jn, l(t.active_account_count || 0), 1),
                  e("span", Hn, l(r(s)("admin.groups.accountsUnit")), 1)
                ]),
                t.rate_limited_account_count ? (u(), c("div", Kn, [
                  e("span", Bn, l(r(s)("admin.groups.accountsRateLimited")), 1),
                  e("span", Wn, l(t.rate_limited_account_count), 1),
                  e("span", Yn, l(r(s)("admin.groups.accountsUnit")), 1)
                ])) : x("", !0),
                e("div", null, [
                  e("span", Qn, l(r(s)("admin.groups.accountsTotal")), 1),
                  e("span", Xn, l(t.account_count || 0), 1),
                  e("span", Jn, l(r(s)("admin.groups.accountsUnit")), 1)
                ])
              ])
            ]),
            "cell-capacity": W(({ row: t }) => [
              Se.value.get(t.id) ? (u(), ne(Vi, {
                key: 0,
                "concurrency-used": Se.value.get(t.id).concurrencyUsed,
                "concurrency-max": Se.value.get(t.id).concurrencyMax,
                "sessions-used": Se.value.get(t.id).sessionsUsed,
                "sessions-max": Se.value.get(t.id).sessionsMax,
                "rpm-used": Se.value.get(t.id).rpmUsed,
                "rpm-max": Se.value.get(t.id).rpmMax
              }, null, 8, ["concurrency-used", "concurrency-max", "sessions-used", "sessions-max", "rpm-used", "rpm-max"])) : (u(), c("span", Zn, "—"))
            ]),
            "cell-usage": W(({ row: t }) => {
              var n, v, b;
              return [
                Te.value ? (u(), c("div", ed, "—")) : (u(), c("div", td, [
                  e("div", ad, [
                    e("span", od, l(r(s)("admin.groups.usageToday")), 1),
                    e("span", sd, "$" + l(Ot(((n = pe.value.get(t.id)) == null ? void 0 : n.today_cost) ?? 0)), 1)
                  ]),
                  e("div", rd, [
                    e("span", ld, l(r(s)("admin.groups.usageYesterday")), 1),
                    e("span", id, "$" + l(Ot(((v = pe.value.get(t.id)) == null ? void 0 : v.yesterday_cost) ?? 0)), 1)
                  ]),
                  e("div", nd, [
                    e("span", dd, l(r(s)("admin.groups.usageTotal")), 1),
                    e("span", ud, "$" + l(Ot(((b = pe.value.get(t.id)) == null ? void 0 : b.total_cost) ?? 0)), 1)
                  ])
                ]))
              ];
            }),
            "cell-status": W(({ value: t }) => [
              e("span", {
                class: N([
                  "badge",
                  t === "active" ? "badge-success" : "badge-danger"
                ])
              }, l(r(s)("admin.accounts.status." + t)), 3)
            ]),
            "cell-actions": W(({ row: t }) => [
              e("div", pd, [
                e("button", {
                  onClick: (n) => zs(t),
                  class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-primary-600 dark:hover:bg-dark-700 dark:hover:text-primary-400"
                }, [
                  h(T, {
                    name: "edit",
                    size: "sm"
                  }),
                  e("span", md, l(r(s)("common.edit")), 1)
                ], 8, cd),
                r(F).isSimpleMode ? x("", !0) : (u(), c("button", {
                  key: 0,
                  "data-testid": "group-duplicate",
                  title: Ke.has(t.id) ? r(s)("admin.groups.duplicating") : r(s)("admin.groups.duplicate"),
                  disabled: Ke.has(t.id),
                  onClick: (n) => Gs(t),
                  class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-primary-600 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-dark-700 dark:hover:text-primary-400"
                }, [
                  h(T, {
                    name: "copy",
                    size: "sm"
                  }),
                  e("span", gd, l(Ke.has(t.id) ? r(s)("admin.groups.duplicating") : r(s)("admin.groups.duplicate")), 1)
                ], 8, _d)),
                !r(F).isSimpleMode && t.platform === "composite" ? (u(), c("button", {
                  key: 1,
                  onClick: (n) => js(t),
                  class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-cyan-600 dark:hover:bg-dark-700 dark:hover:text-cyan-400"
                }, [
                  h(T, {
                    name: "swap",
                    size: "sm"
                  }),
                  e("span", fd, l(r(s)("admin.groups.compositeRoutes.action")), 1)
                ], 8, vd)) : x("", !0),
                r(F).isSimpleMode ? x("", !0) : (u(), c("button", {
                  key: 2,
                  onClick: (n) => Os(t),
                  class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-purple-600 dark:hover:bg-dark-700 dark:hover:text-purple-400"
                }, [
                  h(T, {
                    name: "dollar",
                    size: "sm"
                  }),
                  e("span", yd, l(r(s)("admin.groups.rateMultipliers")), 1)
                ], 8, bd)),
                r(F).isSimpleMode ? x("", !0) : (u(), c("button", {
                  key: 3,
                  onClick: (n) => Ls(t),
                  class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-zo-alert-600 dark:hover:bg-dark-700 dark:hover:text-zo-alert-400"
                }, [
                  h(T, {
                    name: "bolt",
                    size: "sm"
                  }),
                  e("span", hd, l(r(s)("admin.groups.rpmOverrides")), 1)
                ], 8, xd)),
                e("button", {
                  onClick: (n) => Ws(t),
                  class: "flex flex-col items-center gap-0.5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                }, [
                  h(T, {
                    name: "trash",
                    size: "sm"
                  }),
                  e("span", wd, l(r(s)("common.delete")), 1)
                ], 8, kd)
              ])
            ]),
            empty: W(() => [
              h(ir, {
                title: r(s)("admin.groups.noGroupsYet"),
                description: r(s)("admin.groups.createFirstGroup"),
                "action-text": r(s)("admin.groups.createGroup"),
                onAction: Ya
              }, null, 8, ["title", "description", "action-text"])
            ]),
            _: 1
          }, 8, ["columns", "data", "loading"])
        ]),
        pagination: W(() => [
          de.total > 0 ? (u(), ne(wa, {
            key: 0,
            page: de.page,
            total: de.total,
            "page-size": de.page_size,
            "onUpdate:page": Rs,
            "onUpdate:pageSize": Ps
          }, null, 8, ["page", "total", "page-size"])) : x("", !0)
        ]),
        _: 1
      }),
      h(hi, {
        show: Qt.value || Mt.value,
        mode: U.value,
        title: r(s)(U.value === "edit" ? "admin.groups.editGroup" : "admin.groups.createGroup"),
        ready: U.value === "create" || !!le.value,
        submitting: nt.value,
        onClose: bs,
        onSubmit: ys
      }, {
        default: W(() => [
          e("div", null, [
            h(po, {
              modelValue: i.value.name,
              "onUpdate:modelValue": o[5] || (o[5] = (t) => i.value.name = t),
              i18n: i.value.i18n,
              "onUpdate:i18n": o[6] || (o[6] = (t) => i.value.i18n = t),
              label: r(s)("admin.groups.form.name"),
              field: "name",
              required: "",
              placeholder: U.value === "create" ? r(s)("admin.groups.enterGroupName") : void 0,
              "data-tour": U.value === "edit" ? "edit-group-form-name" : "group-form-name"
            }, null, 8, ["modelValue", "i18n", "label", "placeholder", "data-tour"])
          ]),
          e("div", null, [
            h(po, {
              modelValue: i.value.description,
              "onUpdate:modelValue": o[7] || (o[7] = (t) => i.value.description = t),
              i18n: i.value.i18n,
              "onUpdate:i18n": o[8] || (o[8] = (t) => i.value.i18n = t),
              label: r(s)("admin.groups.form.description"),
              field: "description",
              multiline: "",
              rows: "3",
              placeholder: U.value === "create" ? r(s)("admin.groups.optionalDescription") : void 0
            }, null, 8, ["modelValue", "i18n", "label", "placeholder"])
          ]),
          e("div", null, [
            e("label", Cd, l(r(s)("admin.groups.form.platform")), 1),
            h(re, {
              modelValue: i.value.platform,
              "onUpdate:modelValue": o[9] || (o[9] = (t) => i.value.platform = t),
              options: ve.value,
              disabled: U.value === "edit",
              "data-tour": "group-form-platform",
              onChange: xs
            }, null, 8, ["modelValue", "options", "disabled"]),
            e("p", Md, l(r(s)(U.value === "edit" ? "admin.groups.platformNotEditable" : "admin.groups.platformHint")), 1)
          ]),
          r(F).isSimpleMode ? x("", !0) : (u(), c(Q, { key: 0 }, [
            da.value.length > 0 ? (u(), c("div", $d, [
              e("div", Rd, [
                e("label", Pd, l(r(s)("admin.groups.copyAccounts.title")), 1),
                e("div", Ed, [
                  h(T, {
                    name: "questionCircle",
                    size: "sm",
                    "stroke-width": 2,
                    class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
                  }),
                  e("div", Sd, [
                    e("div", zd, [
                      e("p", Vd, l(r(s)(U.value === "edit" ? "admin.groups.copyAccounts.tooltipEdit" : "admin.groups.copyAccounts.tooltip")), 1),
                      o[88] || (o[88] = e("div", { class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800" }, null, -1))
                    ])
                  ])
                ])
              ]),
              i.value.copy_accounts_from_group_ids.length > 0 ? (u(), c("div", Ud, [
                (u(!0), c(Q, null, ee(i.value.copy_accounts_from_group_ids, (t) => {
                  var n;
                  return u(), c("span", {
                    key: t,
                    class: "inline-flex items-center gap-1 rounded-full bg-primary-100 px-2.5 py-1 text-xs font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
                  }, [
                    H(l(((n = da.value.find((v) => v.value === t)) == null ? void 0 : n.label) || `#${t}`) + " ", 1),
                    e("button", {
                      type: "button",
                      onClick: (v) => i.value.copy_accounts_from_group_ids = i.value.copy_accounts_from_group_ids.filter(
                        (b) => b !== t
                      ),
                      class: "ml-0.5 text-primary-500 hover:text-primary-700 dark:hover:text-primary-200"
                    }, [
                      h(T, {
                        name: "x",
                        size: "xs"
                      })
                    ], 8, Fd)
                  ]);
                }), 128))
              ])) : x("", !0),
              e("select", {
                class: "input",
                onChange: o[10] || (o[10] = (t) => {
                  const n = Number(t.target.value);
                  n && !i.value.copy_accounts_from_group_ids.includes(n) && i.value.copy_accounts_from_group_ids.push(n), t.target.value = "";
                })
              }, [
                e("option", Ad, l(r(s)("admin.groups.copyAccounts.selectPlaceholder")), 1),
                (u(!0), c(Q, null, ee(da.value, (t) => (u(), c("option", {
                  key: t.value,
                  value: t.value,
                  disabled: i.value.copy_accounts_from_group_ids.includes(t.value)
                }, l(t.label), 9, Td))), 128))
              ], 32),
              e("p", Od, l(r(s)(U.value === "edit" ? "admin.groups.copyAccounts.hintEdit" : "admin.groups.copyAccounts.hint")), 1)
            ])) : x("", !0),
            e("div", null, [
              e("label", Ld, l(r(s)("admin.groups.form.rateMultiplier")), 1),
              R(e("input", {
                "onUpdate:modelValue": o[11] || (o[11] = (t) => i.value.rate_multiplier = t),
                type: "number",
                step: "0.001",
                min: "0.001",
                required: "",
                class: "input",
                "data-tour": "group-form-multiplier"
              }, null, 512), [
                [
                  O,
                  i.value.rate_multiplier,
                  void 0,
                  { number: !0 }
                ]
              ]),
              U.value === "create" ? (u(), c("p", Gd, l(r(s)("admin.groups.rateMultiplierHint")), 1)) : x("", !0)
            ]),
            e("div", null, [
              e("label", qd, l(r(s)("admin.groups.form.rpmLimit")), 1),
              R(e("input", {
                "onUpdate:modelValue": o[12] || (o[12] = (t) => i.value.rpm_limit = t),
                type: "number",
                min: "0",
                step: "1",
                class: "input",
                placeholder: r(s)("admin.groups.form.rpmLimitPlaceholder")
              }, null, 8, Dd), [
                [
                  O,
                  i.value.rpm_limit,
                  void 0,
                  { number: !0 }
                ]
              ]),
              e("p", Nd, l(r(s)("admin.groups.form.rpmLimitHint")), 1)
            ]),
            r(Ht)(i.value.platform) ? (u(), ne(Qi, {
              key: 1,
              ref: cs,
              "id-prefix": "create-group-reasoning",
              platform: i.value.platform,
              "max-effort": i.value.max_reasoning_effort,
              "onUpdate:maxEffort": o[13] || (o[13] = (t) => i.value.max_reasoning_effort = t),
              mappings: i.value.reasoning_effort_mappings,
              "onUpdate:mappings": o[14] || (o[14] = (t) => i.value.reasoning_effort_mappings = t)
            }, null, 8, ["platform", "max-effort", "mappings"])) : x("", !0),
            i.value.subscription_type !== "subscription" ? (u(), c("div", {
              key: 2,
              "data-tour": U.value === "create" ? "group-form-exclusive" : void 0
            }, [
              e("div", jd, [
                e("label", Hd, l(r(s)("admin.groups.form.exclusive")), 1),
                e("div", Kd, [
                  h(T, {
                    name: "questionCircle",
                    size: "sm",
                    "stroke-width": 2,
                    class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
                  }),
                  e("div", Bd, [
                    e("div", Wd, [
                      e("p", Yd, l(r(s)("admin.groups.exclusiveTooltip.title")), 1),
                      e("p", Qd, l(r(s)("admin.groups.exclusiveTooltip.description")), 1),
                      e("div", Xd, [
                        e("p", Jd, [
                          e("span", Zd, [
                            h(T, {
                              name: "lightbulb",
                              size: "xs"
                            }),
                            H(" " + l(r(s)("admin.groups.exclusiveTooltip.example")), 1)
                          ]),
                          H(" " + l(r(s)("admin.groups.exclusiveTooltip.exampleContent")), 1)
                        ])
                      ]),
                      o[89] || (o[89] = e("div", { class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800" }, null, -1))
                    ])
                  ])
                ])
              ]),
              e("div", eu, [
                e("button", {
                  type: "button",
                  onClick: o[15] || (o[15] = (t) => i.value.is_exclusive = !i.value.is_exclusive),
                  class: N([
                    "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                    i.value.is_exclusive ? "bg-primary-500" : "bg-gray-300 dark:bg-dark-600"
                  ])
                }, [
                  e("span", {
                    class: N([
                      "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform",
                      i.value.is_exclusive ? "translate-x-6" : "translate-x-1"
                    ])
                  }, null, 2)
                ], 2),
                e("span", tu, l(i.value.is_exclusive ? r(s)("admin.groups.exclusive") : r(s)("admin.groups.public")), 1)
              ])
            ], 8, Id)) : x("", !0),
            U.value === "edit" ? (u(), c("div", au, [
              e("label", ou, l(r(s)("admin.groups.form.status")), 1),
              h(re, {
                modelValue: i.value.status,
                "onUpdate:modelValue": o[16] || (o[16] = (t) => i.value.status = t),
                options: rt.value
              }, null, 8, ["modelValue", "options"])
            ])) : x("", !0),
            e("div", su, [
              e("div", null, [
                e("label", ru, l(r(s)("admin.groups.subscription.type")), 1),
                h(re, {
                  modelValue: i.value.subscription_type,
                  "onUpdate:modelValue": o[17] || (o[17] = (t) => i.value.subscription_type = t),
                  options: lt.value,
                  disabled: U.value === "edit"
                }, null, 8, ["modelValue", "options", "disabled"]),
                e("p", lu, l(r(s)(U.value === "edit" ? "admin.groups.subscription.typeNotEditable" : "admin.groups.subscription.typeHint")), 1)
              ]),
              i.value.subscription_type === "subscription" ? (u(), c("div", iu, [
                e("div", null, [
                  e("label", nu, l(r(s)("admin.groups.subscription.dailyLimit")), 1),
                  R(e("input", {
                    "onUpdate:modelValue": o[18] || (o[18] = (t) => i.value.daily_limit_usd = t),
                    type: "number",
                    step: "0.01",
                    min: "0",
                    class: "input",
                    placeholder: r(s)("admin.groups.subscription.noLimit")
                  }, null, 8, du), [
                    [
                      O,
                      i.value.daily_limit_usd,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("div", null, [
                  e("label", uu, l(r(s)("admin.groups.subscription.weeklyLimit")), 1),
                  R(e("input", {
                    "onUpdate:modelValue": o[19] || (o[19] = (t) => i.value.weekly_limit_usd = t),
                    type: "number",
                    step: "0.01",
                    min: "0",
                    class: "input",
                    placeholder: r(s)("admin.groups.subscription.noLimit")
                  }, null, 8, pu), [
                    [
                      O,
                      i.value.weekly_limit_usd,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("div", null, [
                  e("label", cu, l(r(s)("admin.groups.subscription.monthlyLimit")), 1),
                  R(e("input", {
                    "onUpdate:modelValue": o[20] || (o[20] = (t) => i.value.monthly_limit_usd = t),
                    type: "number",
                    step: "0.01",
                    min: "0",
                    class: "input",
                    placeholder: r(s)("admin.groups.subscription.noLimit")
                  }, null, 8, mu), [
                    [
                      O,
                      i.value.monthly_limit_usd,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ])
              ])) : x("", !0)
            ]),
            e("div", _u, [
              e("div", gu, [
                e("div", null, [
                  e("label", vu, l(r(s)("admin.groups.modelAllowlist.title")), 1),
                  e("p", fu, l(r(s)("admin.groups.modelAllowlist.hint")), 1)
                ]),
                e("button", {
                  type: "button",
                  onClick: o[21] || (o[21] = (t) => ce.value.enabled = !ce.value.enabled),
                  class: N([
                    "relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors",
                    ce.value.enabled ? "bg-primary-500" : "bg-gray-300 dark:bg-dark-600"
                  ])
                }, [
                  e("span", {
                    class: N([
                      "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform",
                      ce.value.enabled ? "translate-x-6" : "translate-x-1"
                    ])
                  }, null, 2)
                ], 2)
              ]),
              ce.value.enabled ? (u(), c("div", bu, [
                !Ga.value && ce.value.items.length > 0 ? (u(), c("div", yu, [
                  e("span", xu, l(r(s)("admin.groups.modelAllowlist.selectedSummary", {
                    selected: is.value,
                    total: ce.value.items.length
                  })), 1),
                  e("div", hu, [
                    e("button", {
                      type: "button",
                      class: "rounded px-2 py-1 font-medium text-primary-600 transition-colors hover:bg-primary-50 dark:text-primary-400 dark:hover:bg-primary-900/20",
                      onClick: o[22] || (o[22] = (t) => r(Zi)(ce.value))
                    }, l(r(s)("admin.groups.modelAllowlist.selectAll")), 1),
                    e("button", {
                      type: "button",
                      class: "rounded px-2 py-1 font-medium text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700",
                      onClick: o[23] || (o[23] = (t) => r(en)(ce.value))
                    }, l(r(s)("admin.groups.modelAllowlist.invertSelection")), 1)
                  ])
                ])) : x("", !0),
                e("div", ku, [
                  Ga.value ? (u(), c("p", wu, l(r(s)("admin.groups.modelAllowlist.loading")), 1)) : ce.value.items.length === 0 ? (u(), c("p", Cu, l(r(s)("admin.groups.modelAllowlist.empty")), 1)) : x("", !0),
                  (u(!0), c(Q, null, ee(ce.value.items, (t, n) => (u(), c("div", {
                    key: t.id,
                    class: "flex items-center gap-2 rounded border border-gray-200 bg-white px-3 py-2 dark:border-dark-600 dark:bg-dark-800"
                  }, [
                    R(e("input", {
                      "onUpdate:modelValue": (v) => t.selected = v,
                      type: "checkbox",
                      class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    }, null, 8, Mu), [
                      [be, t.selected]
                    ]),
                    e("span", $u, [
                      H(l(t.id) + " ", 1),
                      t.id.endsWith("*") ? (u(), c("span", Ru, l(r(s)("admin.groups.modelAllowlist.wildcardTag")), 1)) : x("", !0)
                    ]),
                    e("button", {
                      type: "button",
                      disabled: n === 0,
                      class: "rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40 dark:hover:bg-dark-600 dark:hover:text-gray-200",
                      onClick: (v) => Ia(n, n - 1)
                    }, [
                      h(T, {
                        name: "arrowUp",
                        size: "sm"
                      })
                    ], 8, Pu),
                    e("button", {
                      type: "button",
                      disabled: n === ce.value.items.length - 1,
                      class: "rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40 dark:hover:bg-dark-600 dark:hover:text-gray-200",
                      onClick: (v) => Ia(n, n + 1)
                    }, [
                      h(T, {
                        name: "arrowDown",
                        size: "sm"
                      })
                    ], 8, Eu)
                  ]))), 128))
                ]),
                e("div", Su, [
                  e("div", zu, [
                    R(e("input", {
                      "onUpdate:modelValue": o[24] || (o[24] = (t) => qa.value = t),
                      type: "text",
                      placeholder: r(s)("admin.groups.modelAllowlist.customPlaceholder"),
                      class: "min-w-0 flex-1 rounded border border-gray-300 bg-white px-2 py-1.5 text-sm text-gray-700 focus:border-primary-500 focus:outline-none dark:border-dark-500 dark:bg-dark-700 dark:text-gray-200",
                      onKeydown: lo(fa(Na, ["prevent"]), ["enter"])
                    }, null, 40, Vu), [
                      [O, qa.value]
                    ]),
                    e("button", {
                      type: "button",
                      class: "rounded bg-primary-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-primary-700",
                      onClick: Na
                    }, l(r(s)("admin.groups.modelAllowlist.addCustom")), 1)
                  ]),
                  Da.value ? (u(), c("p", Uu, l(r(s)(Da.value)), 1)) : x("", !0)
                ])
              ])) : x("", !0)
            ]),
            r(ln)(i.value.platform) ? (u(), c("div", Fu, [
              e("label", Au, l(r(s)(r(qe)(i.value.platform, "title"))), 1),
              e("p", Tu, l(r(s)(r(qe)(i.value.platform, "description"))), 1),
              e("div", Ou, [
                e("label", Lu, [
                  R(e("input", {
                    "onUpdate:modelValue": o[25] || (o[25] = (t) => i.value.allow_image_generation = t),
                    type: "checkbox",
                    class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  }, null, 512), [
                    [be, i.value.allow_image_generation]
                  ]),
                  H(" " + l(r(s)(r(qe)(i.value.platform, "allowImageGeneration"))), 1)
                ]),
                e("label", Gu, [
                  R(e("input", {
                    "onUpdate:modelValue": o[26] || (o[26] = (t) => i.value.image_rate_independent = t),
                    type: "checkbox",
                    class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  }, null, 512), [
                    [be, i.value.image_rate_independent]
                  ]),
                  H(" " + l(r(s)(r(qe)(i.value.platform, "independentMultiplier"))), 1)
                ]),
                i.value.allow_image_generation && (i.value.platform === "composite" || i.value.platform === "openai") ? (u(), c("label", qu, [
                  R(e("input", {
                    "onUpdate:modelValue": o[27] || (o[27] = (t) => i.value.image_count_billing = t),
                    type: "checkbox",
                    class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  }, null, 512), [
                    [be, i.value.image_count_billing]
                  ]),
                  H(" " + l(r(s)("admin.groups.imagePricing.perImageBilling")), 1)
                ])) : x("", !0)
              ]),
              i.value.image_rate_independent ? (u(), c("div", Du, [
                e("label", Nu, l(r(s)(r(qe)(i.value.platform, "imageMultiplier"))), 1),
                R(e("input", {
                  "onUpdate:modelValue": o[28] || (o[28] = (t) => i.value.image_rate_multiplier = t),
                  type: "number",
                  step: "0.0001",
                  min: "0",
                  class: "input",
                  placeholder: "1"
                }, null, 512), [
                  [
                    O,
                    i.value.image_rate_multiplier,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ])) : x("", !0),
              e("div", Iu, [
                e("div", null, [
                  o[90] || (o[90] = e("label", { class: "input-label" }, "1K ($)", -1)),
                  R(e("input", {
                    "onUpdate:modelValue": o[29] || (o[29] = (t) => i.value.image_price_1k = t),
                    type: "number",
                    step: "0.001",
                    min: "0",
                    class: "input",
                    placeholder: r(ht)(i.value.platform, "image_price_1k")
                  }, null, 8, ju), [
                    [
                      O,
                      i.value.image_price_1k,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("div", null, [
                  o[91] || (o[91] = e("label", { class: "input-label" }, "2K ($)", -1)),
                  R(e("input", {
                    "onUpdate:modelValue": o[30] || (o[30] = (t) => i.value.image_price_2k = t),
                    type: "number",
                    step: "0.001",
                    min: "0",
                    class: "input",
                    placeholder: r(ht)(i.value.platform, "image_price_2k")
                  }, null, 8, Hu), [
                    [
                      O,
                      i.value.image_price_2k,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("div", null, [
                  o[92] || (o[92] = e("label", { class: "input-label" }, "4K ($)", -1)),
                  R(e("input", {
                    "onUpdate:modelValue": o[31] || (o[31] = (t) => i.value.image_price_4k = t),
                    type: "number",
                    step: "0.001",
                    min: "0",
                    class: "input",
                    placeholder: r(ht)(i.value.platform, "image_price_4k")
                  }, null, 8, Ku), [
                    [
                      O,
                      i.value.image_price_4k,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("div", null, [
                  o[93] || (o[93] = e("label", { class: "input-label" }, "8K ($)", -1)),
                  R(e("input", {
                    "onUpdate:modelValue": o[32] || (o[32] = (t) => i.value.image_price_8k = t),
                    "data-testid": "group-image-price-8k",
                    type: "number",
                    step: "0.001",
                    min: "0",
                    class: "input",
                    placeholder: r(ht)(i.value.platform, "image_price_8k")
                  }, null, 8, Bu), [
                    [
                      O,
                      i.value.image_price_8k,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ])
              ]),
              e("p", Wu, l(r(s)(r(qe)(i.value.platform, "modeHint"))), 1),
              e("div", Yu, [
                e("div", Qu, l(r(s)(r(qe)(i.value.platform, "finalPricePreview"))), 1),
                e("div", Xu, [
                  (u(!0), c(Q, null, ee(ns.value, (t) => (u(), c("div", {
                    key: t.label
                  }, l(t.label) + ": " + l(t.value), 1))), 128))
                ])
              ]),
              i.value.platform === "gemini" && i.value.allow_image_generation ? (u(), c("div", Ju, [
                e("label", Zu, [
                  R(e("input", {
                    "onUpdate:modelValue": o[33] || (o[33] = (t) => i.value.allow_batch_image_generation = t),
                    type: "checkbox",
                    class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  }, null, 512), [
                    [be, i.value.allow_batch_image_generation]
                  ]),
                  H(" " + l(r(s)("admin.groups.imagePricing.allowBatchImageGeneration")), 1)
                ]),
                e("p", ep, l(r(s)("admin.groups.imagePricing.batchSectionHint")), 1),
                i.value.allow_batch_image_generation ? (u(), c("div", tp, [
                  e("div", null, [
                    e("label", ap, l(r(s)("admin.groups.imagePricing.batchDiscountMultiplier")), 1),
                    R(e("input", {
                      "onUpdate:modelValue": o[34] || (o[34] = (t) => i.value.batch_image_discount_multiplier = t),
                      type: "number",
                      step: "0.0001",
                      min: "0",
                      class: "input",
                      placeholder: "0.5"
                    }, null, 512), [
                      [
                        O,
                        i.value.batch_image_discount_multiplier,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  e("div", null, [
                    e("label", op, l(r(s)("admin.groups.imagePricing.batchHoldMultiplier")), 1),
                    R(e("input", {
                      "onUpdate:modelValue": o[35] || (o[35] = (t) => i.value.batch_image_hold_multiplier = t),
                      type: "number",
                      step: "0.0001",
                      min: "0",
                      class: "input",
                      placeholder: "0.6"
                    }, null, 512), [
                      [
                        O,
                        i.value.batch_image_hold_multiplier,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])
                ])) : x("", !0)
              ])) : i.value.platform !== "gemini" ? (u(), c("p", sp, l(r(s)("admin.groups.imagePricing.batchGeminiOnlyHint")), 1)) : x("", !0)
            ])) : x("", !0),
            r(un)(i.value.platform) ? (u(), c("div", rp, [
              e("label", lp, l(r(s)(r(et)("title"))), 1),
              e("p", ip, l(r(s)(r(et)("description"))), 1),
              e("div", np, [
                e("label", dp, [
                  R(e("input", {
                    "onUpdate:modelValue": o[36] || (o[36] = (t) => i.value.video_rate_independent = t),
                    type: "checkbox",
                    class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  }, null, 512), [
                    [be, i.value.video_rate_independent]
                  ]),
                  H(" " + l(r(s)(r(et)("independentMultiplier"))), 1)
                ])
              ]),
              i.value.video_rate_independent ? (u(), c("div", up, [
                e("label", pp, l(r(s)(r(et)("videoMultiplier"))), 1),
                R(e("input", {
                  "onUpdate:modelValue": o[37] || (o[37] = (t) => i.value.video_rate_multiplier = t),
                  type: "number",
                  step: "0.0001",
                  min: "0",
                  class: "input",
                  placeholder: "1"
                }, null, 512), [
                  [
                    O,
                    i.value.video_rate_multiplier,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ])) : x("", !0),
              e("div", cp, [
                e("div", null, [
                  o[94] || (o[94] = e("label", { class: "input-label" }, "480p ($/s)", -1)),
                  R(e("input", {
                    "onUpdate:modelValue": o[38] || (o[38] = (t) => i.value.video_price_480p = t),
                    type: "number",
                    step: "0.001",
                    min: "0",
                    class: "input",
                    placeholder: r(Kt)(i.value.platform, "video_price_480p")
                  }, null, 8, mp), [
                    [
                      O,
                      i.value.video_price_480p,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("div", null, [
                  o[95] || (o[95] = e("label", { class: "input-label" }, "720p ($/s)", -1)),
                  R(e("input", {
                    "onUpdate:modelValue": o[39] || (o[39] = (t) => i.value.video_price_720p = t),
                    type: "number",
                    step: "0.001",
                    min: "0",
                    class: "input",
                    placeholder: r(Kt)(i.value.platform, "video_price_720p")
                  }, null, 8, _p), [
                    [
                      O,
                      i.value.video_price_720p,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("div", null, [
                  o[96] || (o[96] = e("label", { class: "input-label" }, "1080p ($/s)", -1)),
                  R(e("input", {
                    "onUpdate:modelValue": o[40] || (o[40] = (t) => i.value.video_price_1080p = t),
                    type: "number",
                    step: "0.001",
                    min: "0",
                    class: "input",
                    placeholder: r(Kt)(i.value.platform, "video_price_1080p")
                  }, null, 8, gp), [
                    [
                      O,
                      i.value.video_price_1080p,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ])
              ]),
              e("div", vp, [
                e("p", fp, l(r(s)("admin.groups.videoPricing.modelOverridesTitle")), 1),
                e("p", bp, l(r(s)("admin.groups.videoPricing.modelOverridesDescription")), 1),
                e("div", yp, [
                  (u(!0), c(Q, null, ee(r(_n)(i.value.video_model_prices), (t) => (u(), c("div", {
                    key: t.key,
                    class: "grid gap-2 sm:grid-cols-[minmax(0,1fr)_repeat(3,minmax(0,7rem))] sm:items-end"
                  }, [
                    e("div", xp, l(t.label), 1),
                    (u(!0), c(Q, null, ee(r(Co), (n) => (u(), c("label", {
                      key: n.key,
                      class: "block"
                    }, [
                      e("span", hp, l(n.label) + " ($/s) ", 1),
                      R(e("input", {
                        "onUpdate:modelValue": (v) => i.value.video_model_prices[t.key][n.key] = v,
                        type: "number",
                        step: "0.001",
                        min: "0",
                        class: "input",
                        "data-testid": `create-grok-video-price-${t.key}-${n.key}`
                      }, null, 8, kp), [
                        [
                          O,
                          i.value.video_model_prices[t.key][n.key],
                          void 0,
                          { number: !0 }
                        ]
                      ])
                    ]))), 128))
                  ]))), 128))
                ])
              ]),
              e("p", wp, l(r(s)(r(et)("modeHint"))), 1),
              e("div", Cp, [
                e("div", Mp, l(r(s)(r(et)("finalPricePreview"))), 1),
                e("div", $p, [
                  (u(!0), c(Q, null, ee(ds.value, (t) => (u(), c("div", {
                    key: t.label
                  }, l(t.label) + ": " + l(t.value), 1))), 128))
                ])
              ])
            ])) : x("", !0),
            i.value.subscription_type === "subscription" ? (u(), c("div", Rp, [
              e("div", Pp, [
                e("label", Ep, [
                  R(e("input", {
                    "onUpdate:modelValue": o[41] || (o[41] = (t) => i.value.peak_rate_enabled = t),
                    type: "checkbox",
                    class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  }, null, 512), [
                    [be, i.value.peak_rate_enabled]
                  ]),
                  e("span", null, l(r(s)("admin.groups.peakRate.enable")), 1)
                ])
              ]),
              i.value.peak_rate_enabled ? (u(), c("div", Sp, [
                e("div", null, [
                  e("label", zp, l(r(s)("admin.groups.peakRate.peakStart")), 1),
                  R(e("input", {
                    "onUpdate:modelValue": o[42] || (o[42] = (t) => i.value.peak_start = t),
                    type: "time",
                    class: "input"
                  }, null, 512), [
                    [O, i.value.peak_start]
                  ])
                ]),
                e("div", null, [
                  e("label", Vp, l(r(s)("admin.groups.peakRate.peakEnd")), 1),
                  R(e("input", {
                    "onUpdate:modelValue": o[43] || (o[43] = (t) => i.value.peak_end = t),
                    type: "time",
                    class: "input"
                  }, null, 512), [
                    [O, i.value.peak_end]
                  ])
                ]),
                e("div", null, [
                  e("label", Up, l(r(s)("admin.groups.peakRate.peakMultiplier")), 1),
                  R(e("input", {
                    "onUpdate:modelValue": o[44] || (o[44] = (t) => i.value.peak_rate_multiplier = t),
                    type: "number",
                    step: "0.001",
                    min: "0",
                    class: "input",
                    placeholder: "1",
                    title: r(s)("admin.groups.peakRate.multiplierHint")
                  }, null, 8, Fp), [
                    [
                      O,
                      i.value.peak_rate_multiplier,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ])
              ])) : x("", !0)
            ])) : x("", !0),
            r(tt)(i.value.platform) ? (u(), c("div", Ap, [
              e("label", Tp, [
                R(e("input", {
                  "onUpdate:modelValue": o[45] || (o[45] = (t) => i.value.profit_control_enabled = t),
                  type: "checkbox",
                  class: "rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                }, null, 512), [
                  [be, i.value.profit_control_enabled]
                ]),
                e("span", null, l(r(s)("admin.groups.profitControl.enable")), 1)
              ]),
              e("p", Op, l(i.value.profit_control_enabled ? r(s)("admin.groups.profitControl.enabledHint") : r(s)("admin.groups.profitControl.disabledHint")), 1),
              i.value.profit_control_enabled ? (u(), c("div", Lp, [
                e("div", null, [
                  e("label", Gp, l(r(s)("admin.groups.profitControl.minMargin")), 1),
                  R(e("input", {
                    "onUpdate:modelValue": o[46] || (o[46] = (t) => i.value.profit_min_margin_percent = t),
                    type: "number",
                    step: "0.1",
                    min: "0",
                    max: "99.99",
                    class: "input",
                    placeholder: "0",
                    title: r(s)("admin.groups.profitControl.minMarginHint")
                  }, null, 8, qp), [
                    [
                      O,
                      i.value.profit_min_margin_percent,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                e("div", null, [
                  e("label", Dp, l(r(s)("admin.groups.profitControl.safetyBuffer")), 1),
                  R(e("input", {
                    "onUpdate:modelValue": o[47] || (o[47] = (t) => i.value.profit_safety_buffer_percent = t),
                    type: "number",
                    step: "0.1",
                    min: "0",
                    max: "99.99",
                    class: "input",
                    placeholder: "0",
                    title: r(s)("admin.groups.profitControl.safetyBufferHint")
                  }, null, 8, Np), [
                    [
                      O,
                      i.value.profit_safety_buffer_percent,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ])
              ])) : x("", !0)
            ])) : x("", !0),
            i.value.platform === "antigravity" ? (u(), c("div", Ip, [
              e("div", jp, [
                e("label", Hp, l(r(s)("admin.groups.supportedScopes.title")), 1),
                e("div", Kp, [
                  h(T, {
                    name: "questionCircle",
                    size: "sm",
                    "stroke-width": 2,
                    class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
                  }),
                  e("div", Bp, [
                    e("div", Wp, [
                      e("p", Yp, l(r(s)("admin.groups.supportedScopes.tooltip")), 1),
                      o[97] || (o[97] = e("div", { class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800" }, null, -1))
                    ])
                  ])
                ])
              ]),
              e("div", Qp, [
                e("label", Xp, [
                  e("input", {
                    type: "checkbox",
                    checked: i.value.supported_model_scopes.includes("claude"),
                    onChange: o[48] || (o[48] = (t) => ua("claude")),
                    class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-700"
                  }, null, 40, Jp),
                  e("span", Zp, l(r(s)("admin.groups.supportedScopes.claude")), 1)
                ]),
                e("label", ec, [
                  e("input", {
                    type: "checkbox",
                    checked: i.value.supported_model_scopes.includes("gemini_text"),
                    onChange: o[49] || (o[49] = (t) => ua("gemini_text")),
                    class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-700"
                  }, null, 40, tc),
                  e("span", ac, l(r(s)("admin.groups.supportedScopes.geminiText")), 1)
                ]),
                e("label", oc, [
                  e("input", {
                    type: "checkbox",
                    checked: i.value.supported_model_scopes.includes("gemini_image"),
                    onChange: o[50] || (o[50] = (t) => ua("gemini_image")),
                    class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-700"
                  }, null, 40, sc),
                  e("span", rc, l(r(s)("admin.groups.supportedScopes.geminiImage")), 1)
                ])
              ]),
              e("p", lc, l(r(s)("admin.groups.supportedScopes.hint")), 1)
            ])) : x("", !0),
            i.value.platform === "antigravity" ? (u(), c("div", ic, [
              e("div", nc, [
                e("label", dc, l(r(s)("admin.groups.mcpXml.title")), 1),
                e("div", uc, [
                  h(T, {
                    name: "questionCircle",
                    size: "sm",
                    "stroke-width": 2,
                    class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
                  }),
                  e("div", pc, [
                    e("div", cc, [
                      e("p", mc, l(r(s)("admin.groups.mcpXml.tooltip")), 1),
                      o[98] || (o[98] = e("div", { class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800" }, null, -1))
                    ])
                  ])
                ])
              ]),
              e("div", _c, [
                e("button", {
                  type: "button",
                  onClick: o[51] || (o[51] = (t) => i.value.mcp_xml_inject = !i.value.mcp_xml_inject),
                  class: N([
                    "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                    i.value.mcp_xml_inject ? "bg-primary-500" : "bg-gray-300 dark:bg-dark-600"
                  ])
                }, [
                  e("span", {
                    class: N([
                      "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform",
                      i.value.mcp_xml_inject ? "translate-x-6" : "translate-x-1"
                    ])
                  }, null, 2)
                ], 2),
                e("span", gc, l(i.value.mcp_xml_inject ? r(s)("admin.groups.mcpXml.enabled") : r(s)("admin.groups.mcpXml.disabled")), 1)
              ])
            ])) : x("", !0),
            i.value.platform === "anthropic" ? (u(), c("div", vc, [
              e("div", fc, [
                e("label", bc, l(r(s)("admin.groups.claudeCode.title")), 1),
                e("div", yc, [
                  h(T, {
                    name: "questionCircle",
                    size: "sm",
                    "stroke-width": 2,
                    class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
                  }),
                  e("div", xc, [
                    e("div", hc, [
                      e("p", kc, l(r(s)("admin.groups.claudeCode.tooltip")), 1),
                      o[99] || (o[99] = e("div", { class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800" }, null, -1))
                    ])
                  ])
                ])
              ]),
              e("div", wc, [
                e("button", {
                  type: "button",
                  onClick: o[52] || (o[52] = (t) => i.value.claude_code_only = !i.value.claude_code_only),
                  class: N([
                    "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                    i.value.claude_code_only ? "bg-primary-500" : "bg-gray-300 dark:bg-dark-600"
                  ])
                }, [
                  e("span", {
                    class: N([
                      "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform",
                      i.value.claude_code_only ? "translate-x-6" : "translate-x-1"
                    ])
                  }, null, 2)
                ], 2),
                e("span", Cc, l(i.value.claude_code_only ? r(s)("admin.groups.claudeCode.enabled") : r(s)("admin.groups.claudeCode.disabled")), 1)
              ]),
              i.value.claude_code_only ? (u(), c("div", Mc, [
                e("label", $c, l(r(s)("admin.groups.claudeCode.fallbackGroup")), 1),
                h(re, {
                  modelValue: i.value.fallback_group_id,
                  "onUpdate:modelValue": o[53] || (o[53] = (t) => i.value.fallback_group_id = t),
                  options: rs.value,
                  placeholder: r(s)("admin.groups.claudeCode.noFallback")
                }, null, 8, ["modelValue", "options", "placeholder"]),
                e("p", Rc, l(r(s)("admin.groups.claudeCode.fallbackHint")), 1)
              ])) : x("", !0)
            ])) : x("", !0),
            i.value.platform === "openai" ? (u(), c("div", Pc, [
              e("h4", Ec, l(r(s)("admin.groups.webSearchPricing.title")), 1),
              e("div", null, [
                e("label", Sc, l(r(s)("admin.groups.webSearchPricing.pricePerCall")), 1),
                R(e("input", {
                  "onUpdate:modelValue": o[54] || (o[54] = (t) => i.value.web_search_price_per_call = t),
                  type: "number",
                  step: "0.001",
                  min: "0",
                  placeholder: "0.01",
                  class: "input"
                }, null, 512), [
                  [
                    O,
                    i.value.web_search_price_per_call,
                    void 0,
                    { number: !0 }
                  ]
                ]),
                e("p", zc, l(r(s)("admin.groups.webSearchPricing.pricePerCallHint")), 1),
                e("div", Vc, l(r(s)("admin.groups.webSearchPricing.finalPricePreview", {
                  price: us.value
                })), 1)
              ])
            ])) : x("", !0),
            e("div", Uc, [
              e("div", Fc, [
                e("div", null, [
                  e("h4", Ac, l(r(s)("admin.groups.modelPricing.title")), 1),
                  e("p", Tc, l(r(s)("admin.groups.modelPricing.description")), 1)
                ]),
                e("button", {
                  type: "button",
                  class: "btn btn-secondary",
                  onClick: o[55] || (o[55] = (t) => _(i.value.model_pricing))
                }, [
                  h(T, {
                    name: "plus",
                    size: "sm",
                    class: "mr-1"
                  }),
                  H(l(r(s)("admin.groups.modelPricing.add")), 1)
                ])
              ]),
              e("label", Oc, [
                R(e("input", {
                  "onUpdate:modelValue": o[56] || (o[56] = (t) => i.value.long_context_pricing_enabled = t),
                  type: "checkbox",
                  class: "mt-0.5"
                }, null, 512), [
                  [be, i.value.long_context_pricing_enabled]
                ]),
                e("span", null, [
                  e("span", Lc, l(r(s)("admin.groups.modelPricing.longContext")), 1),
                  e("span", Gc, l(r(s)("admin.groups.modelPricing.longContextHint")), 1)
                ])
              ]),
              e("div", qc, [
                (u(!0), c(Q, null, ee(i.value.model_pricing, (t, n) => (u(), ne(dr, {
                  key: n,
                  entry: t,
                  platform: i.value.platform,
                  "hide-token-intervals": "",
                  onUpdate: (v) => i.value.model_pricing[n] = v,
                  onRemove: (v) => i.value.model_pricing.splice(n, 1)
                }, null, 8, ["entry", "platform", "onUpdate", "onRemove"]))), 128))
              ])
            ]),
            ["gemini", "grok"].includes(i.value.platform) ? (u(), c("div", Dc, [
              e("h4", Nc, l(r(s)(i.value.platform === "gemini" ? "admin.groups.geminiGroundingPricing.title" : "admin.groups.explicitPricing.title")), 1),
              e("p", Ic, l(r(s)(i.value.platform === "gemini" ? "admin.groups.geminiGroundingPricing.description" : "admin.groups.explicitPricing.description")), 1),
              e("div", jc, [
                e("div", null, [
                  e("label", Hc, l(r(s)(i.value.platform === "gemini" ? "admin.groups.geminiGroundingPricing.price" : "admin.groups.explicitPricing.searchPricePer1k")), 1),
                  R(e("input", {
                    "onUpdate:modelValue": o[57] || (o[57] = (t) => i.value.search_price_per_1k = t),
                    type: "number",
                    step: "0.000001",
                    min: "0",
                    class: "input",
                    placeholder: r(s)("admin.groups.explicitPricing.pricePlaceholder"),
                    "data-testid": "create-search-price"
                  }, null, 8, Kc), [
                    [
                      O,
                      i.value.search_price_per_1k,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                i.value.platform === "grok" ? (u(), c("div", Bc, [
                  e("label", Wc, l(r(s)("admin.groups.voicePricing.audioRealtimePerMin")), 1),
                  R(e("input", {
                    "onUpdate:modelValue": o[58] || (o[58] = (t) => i.value.audio_realtime_price_per_min = t),
                    type: "number",
                    step: "0.000001",
                    min: "0",
                    class: "input",
                    placeholder: r(s)("admin.groups.voicePricing.pricePlaceholder"),
                    "data-testid": "create-audio-realtime-price"
                  }, null, 8, Yc), [
                    [
                      O,
                      i.value.audio_realtime_price_per_min,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ])) : x("", !0),
                i.value.platform === "grok" ? (u(), c("div", Qc, [
                  e("label", Xc, l(r(s)("admin.groups.voicePricing.audioTtsPerMillionChars")), 1),
                  R(e("input", {
                    "onUpdate:modelValue": o[59] || (o[59] = (t) => i.value.audio_tts_price_per_million_chars = t),
                    type: "number",
                    step: "0.000001",
                    min: "0",
                    class: "input",
                    placeholder: r(s)("admin.groups.voicePricing.pricePlaceholder"),
                    "data-testid": "create-audio-tts-price"
                  }, null, 8, Jc), [
                    [
                      O,
                      i.value.audio_tts_price_per_million_chars,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ])) : x("", !0),
                i.value.platform === "grok" ? (u(), c("div", Zc, [
                  e("label", em, l(r(s)("admin.groups.voicePricing.audioSttPerHour")), 1),
                  R(e("input", {
                    "onUpdate:modelValue": o[60] || (o[60] = (t) => i.value.audio_stt_price_per_hour = t),
                    type: "number",
                    step: "0.000001",
                    min: "0",
                    class: "input",
                    placeholder: r(s)("admin.groups.voicePricing.pricePlaceholder"),
                    "data-testid": "create-audio-stt-price"
                  }, null, 8, tm), [
                    [
                      O,
                      i.value.audio_stt_price_per_hour,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ])) : x("", !0)
              ])
            ])) : x("", !0),
            i.value.platform === "openai" || i.value.platform === "composite" ? (u(), c("div", am, [
              e("h4", om, l(r(s)("admin.groups.openaiFast.title")), 1),
              e("div", sm, [
                e("label", rm, l(r(s)("admin.groups.openaiFast.force")), 1),
                h(ma, {
                  "data-testid": `${U.value}-force-openai-fast`,
                  "aria-label": r(s)("admin.groups.openaiFast.force"),
                  modelValue: i.value.force_openai_fast,
                  "onUpdate:modelValue": o[61] || (o[61] = (t) => i.value.force_openai_fast = t)
                }, null, 8, ["data-testid", "aria-label", "modelValue"])
              ]),
              e("p", lm, l(r(s)("admin.groups.openaiFast.hint")), 1),
              e("div", im, [
                e("label", nm, l(r(s)("admin.groups.openaiFast.forceUltrafast")), 1),
                h(ma, {
                  "data-testid": `${U.value}-force-openai-ultrafast`,
                  "aria-label": r(s)("admin.groups.openaiFast.forceUltrafast"),
                  modelValue: i.value.force_openai_ultrafast,
                  "onUpdate:modelValue": o[62] || (o[62] = (t) => i.value.force_openai_ultrafast = t)
                }, null, 8, ["data-testid", "aria-label", "modelValue"])
              ]),
              e("p", dm, l(r(s)("admin.groups.openaiFast.ultrafastHint")), 1),
              e("div", um, [
                e("label", pm, l(r(s)("admin.groups.openaiFast.free")), 1),
                h(ma, {
                  "data-testid": "create-free-openai-fast",
                  "aria-label": r(s)("admin.groups.openaiFast.free"),
                  modelValue: i.value.free_openai_fast,
                  "onUpdate:modelValue": o[63] || (o[63] = (t) => i.value.free_openai_fast = t)
                }, null, 8, ["aria-label", "modelValue"])
              ]),
              e("p", cm, l(r(s)("admin.groups.openaiFast.freeHint")), 1)
            ])) : x("", !0),
            i.value.platform === "openai" ? (u(), c("div", mm, [
              e("h4", _m, l(r(s)("admin.groups.openaiLive.title")), 1),
              e("div", gm, [
                e("label", vm, l(r(s)("admin.groups.openaiLive.allow")), 1),
                e("button", {
                  type: "button",
                  onClick: o[64] || (o[64] = (t) => ks("create")),
                  class: N([
                    "relative inline-flex h-6 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                    i.value.allow_live ? "bg-primary-500" : "bg-gray-300 dark:bg-dark-600"
                  ])
                }, [
                  e("span", {
                    class: N(["pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out", i.value.allow_live ? "translate-x-6" : "translate-x-1"])
                  }, null, 2)
                ], 2)
              ]),
              e("p", fm, l(r(s)("admin.groups.openaiLive.hint")), 1)
            ])) : x("", !0),
            i.value.platform === "openai" ? (u(), c("div", bm, [
              e("h4", ym, l(r(s)("admin.groups.openaiMessages.title")), 1),
              e("div", xm, [
                e("label", hm, l(r(s)("admin.groups.openaiMessages.allowDispatch")), 1),
                e("button", {
                  type: "button",
                  onClick: o[65] || (o[65] = (t) => i.value.allow_messages_dispatch = !i.value.allow_messages_dispatch),
                  class: N([
                    "relative inline-flex h-6 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                    i.value.allow_messages_dispatch ? "bg-primary-500" : "bg-gray-300 dark:bg-dark-600"
                  ])
                }, [
                  e("span", {
                    class: N([
                      "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                      i.value.allow_messages_dispatch ? "translate-x-6" : "translate-x-1"
                    ])
                  }, null, 2)
                ], 2)
              ]),
              e("p", km, l(r(s)("admin.groups.openaiMessages.allowDispatchHint")), 1),
              i.value.allow_messages_dispatch ? (u(), c("div", wm, [
                e("div", Cm, [
                  e("div", Mm, [
                    e("div", $m, [
                      o[100] || (o[100] = e("div", { class: "h-2 w-2 rounded-full bg-blue-500" }, null, -1)),
                      e("label", Rm, l(r(s)("admin.groups.openaiMessages.familyMappingTitle")), 1)
                    ]),
                    e("p", Pm, l(r(s)("admin.groups.openaiMessages.familyMappingHint")), 1)
                  ]),
                  e("div", Em, [
                    e("div", Sm, [
                      e("div", null, [
                        e("label", zm, l(r(s)("admin.groups.openaiMessages.opusModel")), 1),
                        R(e("input", {
                          "onUpdate:modelValue": o[66] || (o[66] = (t) => i.value.opus_mapped_model = t),
                          type: "text",
                          placeholder: r(s)("admin.groups.openaiMessages.opusModelPlaceholder"),
                          class: "input"
                        }, null, 8, Vm), [
                          [O, i.value.opus_mapped_model]
                        ])
                      ]),
                      e("div", null, [
                        e("label", Um, l(r(s)("admin.groups.openaiMessages.sonnetModel")), 1),
                        R(e("input", {
                          "onUpdate:modelValue": o[67] || (o[67] = (t) => i.value.sonnet_mapped_model = t),
                          type: "text",
                          placeholder: r(s)("admin.groups.openaiMessages.sonnetModelPlaceholder"),
                          class: "input"
                        }, null, 8, Fm), [
                          [O, i.value.sonnet_mapped_model]
                        ])
                      ]),
                      e("div", null, [
                        e("label", Am, l(r(s)("admin.groups.openaiMessages.haikuModel")), 1),
                        R(e("input", {
                          "onUpdate:modelValue": o[68] || (o[68] = (t) => i.value.haiku_mapped_model = t),
                          type: "text",
                          placeholder: r(s)("admin.groups.openaiMessages.haikuModelPlaceholder"),
                          class: "input"
                        }, null, 8, Tm), [
                          [O, i.value.haiku_mapped_model]
                        ])
                      ])
                    ])
                  ])
                ]),
                e("div", Om, [
                  e("div", Lm, [
                    e("div", Gm, [
                      e("div", null, [
                        e("div", qm, [
                          o[101] || (o[101] = e("div", { class: "h-2 w-2 rounded-full bg-primary-500" }, null, -1)),
                          e("label", Dm, l(r(s)("admin.groups.openaiMessages.exactMappingTitle")), 1)
                        ]),
                        e("p", Nm, l(r(s)("admin.groups.openaiMessages.exactMappingHint")), 1)
                      ])
                    ])
                  ]),
                  e("div", Im, [
                    i.value.exact_model_mappings.length === 0 ? (u(), c("div", jm, [
                      e("span", null, l(r(s)("admin.groups.openaiMessages.noExactMappings")), 1),
                      e("button", {
                        type: "button",
                        onClick: ja,
                        class: "flex items-center gap-1.5 text-sm font-medium text-primary-600 transition-colors hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                      }, [
                        h(T, {
                          name: "plus",
                          size: "sm"
                        }),
                        H(" " + l(r(s)("admin.groups.openaiMessages.addExactMapping")), 1)
                      ])
                    ])) : (u(), c("div", Hm, [
                      (u(!0), c(Q, null, ee(i.value.exact_model_mappings, (t) => (u(), c("div", {
                        key: _s(t),
                        class: "group relative rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-primary-300 hover:shadow-md dark:border-dark-600 dark:bg-dark-700 dark:hover:border-primary-700"
                      }, [
                        e("div", Km, [
                          e("div", Bm, [
                            e("div", null, [
                              e("label", Wm, l(r(s)("admin.groups.openaiMessages.claudeModel")), 1),
                              R(e("input", {
                                "onUpdate:modelValue": (n) => t.claude_model = n,
                                type: "text",
                                placeholder: r(s)(
                                  "admin.groups.openaiMessages.claudeModelPlaceholder"
                                ),
                                class: "input bg-gray-50 focus:bg-white dark:bg-dark-800 dark:focus:bg-dark-900"
                              }, null, 8, Ym), [
                                [O, t.claude_model]
                              ])
                            ]),
                            e("div", Qm, [
                              h(T, {
                                name: "arrowRight",
                                size: "sm",
                                class: "transition-transform group-hover:translate-x-1"
                              })
                            ]),
                            e("div", null, [
                              e("label", Xm, l(r(s)("admin.groups.openaiMessages.targetModel")), 1),
                              R(e("input", {
                                "onUpdate:modelValue": (n) => t.target_model = n,
                                type: "text",
                                placeholder: r(s)(
                                  "admin.groups.openaiMessages.targetModelPlaceholder"
                                ),
                                class: "input bg-gray-50 focus:bg-white dark:bg-dark-800 dark:focus:bg-dark-900"
                              }, null, 8, Jm), [
                                [O, t.target_model]
                              ])
                            ])
                          ]),
                          e("button", {
                            type: "button",
                            onClick: (n) => ms(t),
                            class: "mt-6 flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400",
                            title: r(s)("admin.groups.openaiMessages.removeExactMapping")
                          }, [
                            h(T, {
                              name: "trash",
                              size: "sm"
                            })
                          ], 8, Zm)
                        ])
                      ]))), 128)),
                      e("button", {
                        type: "button",
                        onClick: ja,
                        class: "flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-white py-3 text-sm font-medium text-gray-500 transition-all hover:border-primary-300 hover:bg-primary-50/50 hover:text-primary-600 dark:border-dark-600 dark:bg-dark-800 dark:text-gray-400 dark:hover:border-primary-800 dark:hover:bg-primary-900/20 dark:hover:text-primary-400"
                      }, [
                        h(T, {
                          name: "plus",
                          size: "sm"
                        }),
                        H(" " + l(r(s)("admin.groups.openaiMessages.addExactMapping")), 1)
                      ])
                    ]))
                  ])
                ])
              ])) : x("", !0)
            ])) : x("", !0),
            U.value === "edit" && i.value.platform === "openai" ? (u(), c("label", e_, [
              R(e("input", {
                "onUpdate:modelValue": o[69] || (o[69] = (t) => ut.value = t),
                type: "checkbox",
                "data-testid": "keep-hidden-auto-modes"
              }, null, 512), [
                [be, ut.value]
              ]),
              e("span", null, [
                H(l(r(s)("admin.groups.codexModelsManifest.keepHiddenAutoModes")) + " ", 1),
                e("span", t_, l(r(s)("admin.groups.codexModelsManifest.keepHiddenAutoModesHint")), 1)
              ])
            ])) : x("", !0),
            ["openai", "antigravity", "anthropic", "gemini"].includes(
              i.value.platform
            ) ? (u(), c("div", a_, [
              e("h4", o_, l(r(s)("admin.groups.accountFilters.title")), 1),
              e("div", s_, [
                e("div", null, [
                  e("label", r_, l(r(s)("admin.groups.accountFilters.oauthOnly")), 1),
                  e("p", l_, l(i.value.require_oauth_only ? r(s)("admin.groups.accountFilters.oauthOnlyEnabled") : r(s)("admin.groups.accountFilters.disabled")), 1)
                ]),
                e("button", {
                  type: "button",
                  onClick: o[70] || (o[70] = (t) => i.value.require_oauth_only = !i.value.require_oauth_only),
                  class: N([
                    "relative inline-flex h-6 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                    i.value.require_oauth_only ? "bg-primary-500" : "bg-gray-300 dark:bg-dark-600"
                  ])
                }, [
                  e("span", {
                    class: N([
                      "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                      i.value.require_oauth_only ? "translate-x-6" : "translate-x-1"
                    ])
                  }, null, 2)
                ], 2)
              ]),
              e("div", i_, [
                e("div", null, [
                  e("label", n_, l(r(s)("admin.groups.accountFilters.privacySetOnly")), 1),
                  e("p", d_, l(i.value.require_privacy_set ? r(s)("admin.groups.accountFilters.privacySetOnlyEnabled") : r(s)("admin.groups.accountFilters.disabled")), 1)
                ]),
                e("button", {
                  type: "button",
                  onClick: o[71] || (o[71] = (t) => i.value.require_privacy_set = !i.value.require_privacy_set),
                  class: N([
                    "relative inline-flex h-6 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                    i.value.require_privacy_set ? "bg-primary-500" : "bg-gray-300 dark:bg-dark-600"
                  ])
                }, [
                  e("span", {
                    class: N([
                      "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                      i.value.require_privacy_set ? "translate-x-6" : "translate-x-1"
                    ])
                  }, null, 2)
                ], 2)
              ])
            ])) : x("", !0),
            ["anthropic", "antigravity"].includes(i.value.platform) && i.value.subscription_type !== "subscription" ? (u(), c("div", u_, [
              e("label", p_, l(r(s)("admin.groups.invalidRequestFallback.title")), 1),
              h(re, {
                modelValue: i.value.fallback_group_id_on_invalid_request,
                "onUpdate:modelValue": o[72] || (o[72] = (t) => i.value.fallback_group_id_on_invalid_request = t),
                options: ls.value,
                placeholder: r(s)("admin.groups.invalidRequestFallback.noFallback")
              }, null, 8, ["modelValue", "options", "placeholder"]),
              e("p", c_, l(r(s)("admin.groups.invalidRequestFallback.hint")), 1)
            ])) : x("", !0),
            i.value.platform === "anthropic" ? (u(), c("div", m_, [
              e("div", __, [
                e("label", g_, l(r(s)("admin.groups.modelRouting.title")), 1),
                e("div", v_, [
                  h(T, {
                    name: "questionCircle",
                    size: "sm",
                    "stroke-width": 2,
                    class: "cursor-help text-gray-400 transition-colors hover:text-primary-500 dark:text-gray-500 dark:hover:text-primary-400"
                  }),
                  e("div", f_, [
                    e("div", b_, [
                      e("p", y_, l(r(s)("admin.groups.modelRouting.tooltip")), 1),
                      o[102] || (o[102] = e("div", { class: "absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 bg-gray-900 dark:bg-gray-800" }, null, -1))
                    ])
                  ])
                ])
              ]),
              e("div", x_, [
                e("button", {
                  type: "button",
                  onClick: o[73] || (o[73] = (t) => i.value.model_routing_enabled = !i.value.model_routing_enabled),
                  class: N([
                    "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                    i.value.model_routing_enabled ? "bg-primary-500" : "bg-gray-300 dark:bg-dark-600"
                  ])
                }, [
                  e("span", {
                    class: N([
                      "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform",
                      i.value.model_routing_enabled ? "translate-x-6" : "translate-x-1"
                    ])
                  }, null, 2)
                ], 2),
                e("span", h_, l(i.value.model_routing_enabled ? r(s)("admin.groups.modelRouting.enabled") : r(s)("admin.groups.modelRouting.disabled")), 1)
              ]),
              i.value.model_routing_enabled ? (u(), c("p", w_, l(r(s)("admin.groups.modelRouting.noRulesHint")), 1)) : (u(), c("p", k_, l(r(s)("admin.groups.modelRouting.disabledHint")), 1)),
              i.value.model_routing_enabled ? (u(), c("div", C_, [
                (u(!0), c(Q, null, ee(ps.value, (t) => {
                  var n;
                  return u(), c("div", {
                    key: gs(t),
                    class: "rounded-lg border border-gray-200 p-3 dark:border-dark-600"
                  }, [
                    e("div", M_, [
                      e("div", $_, [
                        e("div", null, [
                          e("label", R_, l(r(s)("admin.groups.modelRouting.modelPattern")), 1),
                          R(e("input", {
                            "onUpdate:modelValue": (v) => t.pattern = v,
                            type: "text",
                            class: "input text-sm",
                            placeholder: r(s)("admin.groups.modelRouting.modelPatternPlaceholder")
                          }, null, 8, P_), [
                            [O, t.pattern]
                          ])
                        ]),
                        e("div", null, [
                          e("label", E_, l(r(s)("admin.groups.modelRouting.accounts")), 1),
                          t.accounts.length > 0 ? (u(), c("div", S_, [
                            (u(!0), c(Q, null, ee(t.accounts, (v) => (u(), c("span", {
                              key: v.id,
                              class: "inline-flex items-center gap-1 rounded-full bg-primary-100 px-2.5 py-1 text-xs font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
                            }, [
                              H(l(v.name) + " ", 1),
                              e("button", {
                                type: "button",
                                onClick: (b) => Go(t, v.id, U.value === "edit"),
                                class: "ml-0.5 text-primary-500 hover:text-primary-700 dark:hover:text-primary-200"
                              }, [
                                h(T, {
                                  name: "x",
                                  size: "xs"
                                })
                              ], 8, z_)
                            ]))), 128))
                          ])) : x("", !0),
                          e("div", V_, [
                            R(e("input", {
                              "onUpdate:modelValue": (v) => Ye.value[ft(t)] = v,
                              type: "text",
                              class: "input text-sm",
                              placeholder: r(s)(
                                "admin.groups.modelRouting.searchAccountPlaceholder"
                              ),
                              onInput: (v) => Oo(t, U.value === "edit"),
                              onFocus: (v) => No(t, U.value === "edit")
                            }, null, 40, U_), [
                              [
                                O,
                                Ye.value[ft(t)]
                              ]
                            ]),
                            Ge.value[ft(t)] && ((n = Le.value[ft(t)]) == null ? void 0 : n.length) > 0 ? (u(), c("div", F_, [
                              (u(!0), c(Q, null, ee(Le.value[ft(t)], (v) => (u(), c("button", {
                                key: v.id,
                                type: "button",
                                onClick: (b) => Lo(t, v, U.value === "edit"),
                                class: N(["w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-dark-700", {
                                  "opacity-50": t.accounts.some(
                                    (b) => b.id === v.id
                                  )
                                }]),
                                disabled: t.accounts.some((b) => b.id === v.id)
                              }, [
                                e("span", null, l(v.name), 1),
                                e("span", T_, "#" + l(v.id), 1)
                              ], 10, A_))), 128))
                            ])) : x("", !0)
                          ]),
                          e("p", O_, l(r(s)("admin.groups.modelRouting.accountsHint")), 1)
                        ])
                      ]),
                      e("button", {
                        type: "button",
                        onClick: (v) => fs(t),
                        class: "mt-5 p-1.5 text-gray-400 hover:text-red-500 transition-colors",
                        title: r(s)("admin.groups.modelRouting.removeRule")
                      }, [
                        h(T, {
                          name: "trash",
                          size: "sm"
                        })
                      ], 8, L_)
                    ])
                  ]);
                }), 128))
              ])) : x("", !0),
              i.value.model_routing_enabled ? (u(), c("button", {
                key: 3,
                type: "button",
                onClick: vs,
                class: "mt-3 flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
              }, [
                h(T, {
                  name: "plus",
                  size: "sm"
                }),
                H(" " + l(r(s)("admin.groups.modelRouting.addRule")), 1)
              ])) : x("", !0)
            ])) : x("", !0)
          ], 64))
        ]),
        _: 1
      }, 8, ["show", "mode", "title", "ready", "submitting"]),
      h(io, {
        show: $t.value,
        title: r(s)("admin.groups.deleteGroup"),
        message: hs.value,
        "confirm-text": r(s)("common.delete"),
        "cancel-text": r(s)("common.cancel"),
        danger: !0,
        onConfirm: Ys,
        onCancel: o[74] || (o[74] = (t) => $t.value = !1)
      }, null, 8, ["show", "title", "message", "confirm-text", "cancel-text"]),
      h(io, {
        show: $o.value,
        title: r(s)("admin.groups.openaiLive.unsupportedTitle"),
        message: r(s)("admin.groups.openaiLive.unsupportedMessage"),
        "confirm-text": r(s)("admin.groups.openaiLive.enableAnyway"),
        "cancel-text": r(s)("common.cancel"),
        danger: !0,
        onConfirm: ws,
        onCancel: Cs
      }, null, 8, ["show", "title", "message", "confirm-text", "cancel-text"]),
      h(kt, {
        show: Xt.value,
        title: r(s)("admin.groups.sortOrder"),
        width: "normal",
        onClose: ca
      }, {
        footer: W(() => [
          e("div", K_, [
            e("button", {
              onClick: ca,
              type: "button",
              class: "btn btn-secondary"
            }, l(r(s)("common.cancel")), 1),
            e("button", {
              onClick: Xs,
              disabled: dt.value,
              class: "btn btn-primary"
            }, [
              dt.value ? (u(), c("svg", W_, [...o[103] || (o[103] = [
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
              ])])) : x("", !0),
              H(" " + l(dt.value ? r(s)("common.saving") : r(s)("common.save")), 1)
            ], 8, B_)
          ])
        ]),
        default: W(() => [
          e("div", G_, [
            e("p", q_, l(r(s)("admin.groups.sortOrderHint")), 1),
            h(r(mr), {
              modelValue: Be.value,
              "onUpdate:modelValue": o[75] || (o[75] = (t) => Be.value = t),
              animation: 200,
              class: "space-y-2"
            }, {
              default: W(() => [
                (u(!0), c(Q, null, ee(Be.value, (t) => (u(), c("div", {
                  key: t.id,
                  class: "flex cursor-grab items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 transition-shadow hover:shadow-md active:cursor-grabbing dark:border-dark-600 dark:bg-dark-700"
                }, [
                  e("div", D_, [
                    h(T, {
                      name: "menu",
                      size: "md"
                    })
                  ]),
                  e("div", N_, [
                    e("div", I_, l(t.name), 1),
                    e("div", j_, [
                      e("span", {
                        class: N([
                          "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                          t.platform === "anthropic" ? "bg-zo-alert-100 text-zo-alert-700 dark:bg-zo-alert-900/30 dark:text-zo-alert-400" : t.platform === "openai" ? "bg-zo-signal-100 text-zo-signal-700 dark:bg-zo-signal-900/30 dark:text-zo-signal-400" : t.platform === "antigravity" ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" : t.platform === "grok" ? "bg-zinc-200 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-100" : t.platform === "kimi" ? "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400" : t.platform === "zhipu" ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400" : t.platform === "deepseek" ? "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400" : t.platform === "minimax" ? "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400" : t.platform === "opencode_go" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" : t.platform === "ollama_cloud" ? "bg-stone-100 text-stone-800 dark:bg-stone-900/30 dark:text-stone-300" : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                        ])
                      }, l(r(s)("admin.groups.platforms." + t.platform, r(at)(t.platform))), 3)
                    ])
                  ]),
                  e("div", H_, "#" + l(t.id), 1)
                ]))), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ])
        ]),
        _: 1
      }, 8, ["show", "title"]),
      h(kt, {
        show: ea.value,
        title: ue.value ? r(s)("admin.groups.compositeRoutes.titleWithGroup", {
          name: ue.value.name
        }) : r(s)("admin.groups.compositeRoutes.title"),
        width: "wide",
        onClose: eo
      }, {
        footer: W(() => [
          e("div", tg, [
            e("button", {
              type: "button",
              class: "btn btn-secondary",
              onClick: eo
            }, l(r(s)("common.close")), 1)
          ])
        ]),
        default: W(() => {
          var t;
          return [
            e("div", Y_, [
              e("section", Q_, [
                e("div", X_, [
                  e("h3", J_, l(r(s)("admin.groups.compositeRoutes.routes")), 1),
                  e("button", {
                    type: "button",
                    class: "btn btn-secondary btn-sm",
                    disabled: pt.value,
                    onClick: Gt
                  }, [
                    h(T, {
                      name: "refresh",
                      size: "sm",
                      class: N(pt.value ? "animate-spin" : "")
                    }, null, 8, ["class"])
                  ], 8, Z_)
                ]),
                e("div", e0, [
                  pt.value ? (u(), c("div", t0, l(r(s)("common.loading")), 1)) : Et.value.length === 0 ? (u(), c("div", a0, l(r(s)("admin.groups.compositeRoutes.empty")), 1)) : (u(), c("div", o0, [
                    e("table", s0, [
                      e("thead", r0, [
                        e("tr", null, [
                          e("th", l0, l(r(s)("admin.groups.compositeRoutes.publicModel")), 1),
                          e("th", i0, l(r(s)("admin.groups.compositeRoutes.target")), 1),
                          e("th", n0, l(r(s)("admin.groups.compositeRoutes.scope")), 1),
                          e("th", d0, l(r(s)("admin.groups.columns.actions")), 1)
                        ])
                      ]),
                      e("tbody", u0, [
                        (u(!0), c(Q, null, ee(Et.value, (n) => (u(), c("tr", {
                          key: n.id,
                          class: N(!n.enabled && "opacity-60")
                        }, [
                          e("td", p0, [
                            e("div", c0, l(n.public_model), 1),
                            e("div", m0, [
                              e("span", _0, l(qs(n.match_type)), 1),
                              n.enabled ? x("", !0) : (u(), c("span", g0, l(r(s)("admin.accounts.status.inactive")), 1))
                            ])
                          ]),
                          e("td", v0, [
                            e("div", f0, [
                              h(Bt, {
                                platform: n.target_platform,
                                size: "xs"
                              }, null, 8, ["platform"]),
                              e("span", null, l(pa(n.target_platform)), 1)
                            ]),
                            e("div", b0, l(n.upstream_model || n.public_model), 1)
                          ]),
                          e("td", y0, [
                            e("div", x0, l(Ds(n.endpoint)), 1),
                            e("div", h0, l(r(s)("admin.groups.compositeRoutes.priority")) + ": " + l(n.priority), 1)
                          ]),
                          e("td", k0, [
                            e("div", w0, [
                              e("button", {
                                type: "button",
                                class: "rounded p-1.5 text-gray-500 hover:bg-gray-100 hover:text-primary-600 dark:hover:bg-dark-700 dark:hover:text-primary-400",
                                title: r(s)("common.edit"),
                                onClick: (v) => Hs(n)
                              }, [
                                h(T, {
                                  name: "edit",
                                  size: "sm"
                                })
                              ], 8, C0),
                              e("button", {
                                type: "button",
                                class: "rounded p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400",
                                title: r(s)("common.delete"),
                                onClick: (v) => Bs(n)
                              }, [
                                h(T, {
                                  name: "trash",
                                  size: "sm"
                                })
                              ], 8, M0)
                            ])
                          ])
                        ], 2))), 128))
                      ])
                    ])
                  ]))
                ])
              ]),
              e("section", $0, [
                e("form", {
                  class: "space-y-3",
                  onSubmit: fa(Ks, ["prevent"])
                }, [
                  e("div", R0, [
                    e("h3", P0, l(Ve.value ? r(s)("admin.groups.compositeRoutes.editRoute") : r(s)("admin.groups.compositeRoutes.addRoute")), 1),
                    Ve.value ? (u(), c("button", {
                      key: 0,
                      type: "button",
                      class: "text-xs font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200",
                      onClick: yt
                    }, l(r(s)("common.cancel")), 1)) : x("", !0)
                  ]),
                  e("div", null, [
                    e("label", E0, l(r(s)("admin.groups.compositeRoutes.publicModel")), 1),
                    R(e("input", {
                      "onUpdate:modelValue": o[76] || (o[76] = (n) => q.public_model = n),
                      type: "text",
                      class: "input",
                      required: "",
                      placeholder: "openrouter/gpt-5"
                    }, null, 512), [
                      [
                        O,
                        q.public_model,
                        void 0,
                        { trim: !0 }
                      ]
                    ])
                  ]),
                  e("div", S0, [
                    e("div", null, [
                      e("label", z0, l(r(s)("admin.groups.compositeRoutes.matchType")), 1),
                      h(re, {
                        modelValue: q.match_type,
                        "onUpdate:modelValue": o[77] || (o[77] = (n) => q.match_type = n),
                        options: Ce.value
                      }, null, 8, ["modelValue", "options"])
                    ]),
                    e("div", null, [
                      e("label", V0, l(r(s)("admin.groups.compositeRoutes.endpoint")), 1),
                      h(re, {
                        modelValue: q.endpoint,
                        "onUpdate:modelValue": o[78] || (o[78] = (n) => q.endpoint = n),
                        options: Ae.value
                      }, null, 8, ["modelValue", "options"])
                    ])
                  ]),
                  e("div", U0, [
                    e("div", null, [
                      e("label", F0, l(r(s)("admin.groups.compositeRoutes.targetPlatform")), 1),
                      h(re, {
                        modelValue: q.target_platform,
                        "onUpdate:modelValue": o[79] || (o[79] = (n) => q.target_platform = n),
                        options: st.value
                      }, null, 8, ["modelValue", "options"])
                    ]),
                    e("div", null, [
                      e("label", A0, l(r(s)("admin.groups.compositeRoutes.priority")), 1),
                      R(e("input", {
                        "onUpdate:modelValue": o[80] || (o[80] = (n) => q.priority = n),
                        type: "number",
                        min: "1",
                        step: "1",
                        class: "input"
                      }, null, 512), [
                        [
                          O,
                          q.priority,
                          void 0,
                          { number: !0 }
                        ]
                      ])
                    ])
                  ]),
                  e("div", null, [
                    e("label", T0, l(r(s)("admin.groups.compositeRoutes.upstreamModel")), 1),
                    R(e("input", {
                      "onUpdate:modelValue": o[81] || (o[81] = (n) => q.upstream_model = n),
                      type: "text",
                      class: "input",
                      placeholder: "gpt-5"
                    }, null, 512), [
                      [
                        O,
                        q.upstream_model,
                        void 0,
                        { trim: !0 }
                      ]
                    ]),
                    e("p", O0, l(r(s)("admin.groups.compositeRoutes.upstreamModelHint")), 1)
                  ]),
                  e("div", null, [
                    e("label", L0, l(r(s)("admin.groups.compositeRoutes.notes")), 1),
                    R(e("textarea", {
                      "onUpdate:modelValue": o[82] || (o[82] = (n) => q.notes = n),
                      rows: "2",
                      class: "input"
                    }, null, 512), [
                      [
                        O,
                        q.notes,
                        void 0,
                        { trim: !0 }
                      ]
                    ])
                  ]),
                  e("div", G0, [
                    e("label", q0, [
                      R(e("input", {
                        "onUpdate:modelValue": o[83] || (o[83] = (n) => q.enabled = n),
                        type: "checkbox",
                        class: "h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-dark-600 dark:bg-dark-700"
                      }, null, 512), [
                        [be, q.enabled]
                      ]),
                      H(" " + l(r(s)("admin.groups.compositeRoutes.enabled")), 1)
                    ]),
                    e("button", {
                      type: "submit",
                      class: "btn btn-primary",
                      disabled: St.value
                    }, [
                      St.value ? x("", !0) : (u(), ne(T, {
                        key: 0,
                        name: "check",
                        size: "sm",
                        class: "mr-2"
                      })),
                      H(" " + l(Ve.value ? r(s)("common.update") : r(s)("common.create")), 1)
                    ], 8, D0)
                  ])
                ], 32),
                e("div", N0, [
                  e("h3", I0, l(r(s)("admin.groups.compositeRoutes.preview")), 1),
                  e("div", j0, [
                    R(e("input", {
                      "onUpdate:modelValue": o[84] || (o[84] = (n) => We.value = n),
                      type: "text",
                      class: "input",
                      placeholder: "openrouter/gpt-5",
                      onKeyup: lo(to, ["enter"])
                    }, null, 544), [
                      [
                        O,
                        We.value,
                        void 0,
                        { trim: !0 }
                      ]
                    ]),
                    e("div", H0, [
                      h(re, {
                        modelValue: zt.value,
                        "onUpdate:modelValue": o[85] || (o[85] = (n) => zt.value = n),
                        options: Ae.value,
                        class: "min-w-0 flex-1"
                      }, null, 8, ["modelValue", "options"]),
                      e("button", {
                        type: "button",
                        class: "btn btn-secondary",
                        disabled: ta.value || !We.value,
                        onClick: to
                      }, [
                        h(T, {
                          name: "play",
                          size: "sm"
                        })
                      ], 8, K0)
                    ]),
                    ie.value ? (u(), c("div", B0, [
                      e("div", W0, [
                        e("span", {
                          class: N([
                            "badge",
                            ie.value.matched ? "badge-success" : "badge-danger"
                          ])
                        }, l(ie.value.matched ? r(s)("admin.groups.compositeRoutes.matched") : r(s)("admin.groups.compositeRoutes.notMatched")), 3),
                        e("span", Y0, l(Ns(
                          ie.value.source
                        )), 1)
                      ]),
                      ie.value.matched ? (u(), c("div", Q0, [
                        (t = ie.value.candidate_platforms) != null && t.length ? (u(), c("div", X0, l(r(s)("admin.groups.compositeRoutes.candidatePlatforms")) + ": " + l(ie.value.candidate_platforms.map((n) => pa(n)).join(", ")), 1)) : (u(), c("div", J0, l(r(s)("admin.groups.compositeRoutes.targetPlatform")) + ": " + l(pa(
                          ie.value.target_platform
                        )), 1)),
                        e("div", Z0, l(r(s)("admin.groups.compositeRoutes.upstreamModel")) + ": " + l(ie.value.upstream_model || ie.value.public_model), 1)
                      ])) : (u(), c("div", eg, l(ie.value.reason), 1))
                    ])) : x("", !0)
                  ])
                ])
              ])
            ])
          ];
        }),
        _: 1
      }, 8, ["show", "title"]),
      h(_l, {
        show: Jt.value,
        group: Ma.value,
        onClose: o[86] || (o[86] = (t) => Jt.value = !1),
        onSuccess: oe
      }, null, 8, ["show", "group"]),
      h(di, {
        show: Zt.value,
        group: $a.value,
        onClose: o[87] || (o[87] = (t) => Zt.value = !1),
        onSuccess: oe
      }, null, 8, ["show", "group"])
    ], 64));
  }
});
export {
  bg as default
};
