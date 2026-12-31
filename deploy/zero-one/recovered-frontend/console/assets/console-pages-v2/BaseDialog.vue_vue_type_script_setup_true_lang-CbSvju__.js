import { D as E, V as Re, d as re, u as pe, w as q, o as be, a as ve, c as x, b as c, Q as J, z as P, n as D, j as Y, i as B, _ as O, g as $, q as Z, T as he, s as ye, L as xe, r as C, l as y, J as Q, m as p, p as U, t as v, x as we, f as ke, v as Se, F as ze, h as Ce, e as h, E as _e } from "./consolePage-BtOkTFO0.js";
async function Fe() {
  const { data: e } = await E.get("/admin/dashboard/stats");
  return e;
}
async function Ke() {
  const { data: e } = await E.get("/admin/dashboard/realtime");
  return e;
}
async function Ne(e) {
  const { data: t } = await E.get("/admin/dashboard/trend", { params: e });
  return t;
}
async function Ue(e) {
  const { data: t } = await E.get("/admin/dashboard/models", { params: e });
  return t;
}
async function je(e) {
  const { data: t } = await E.get("/admin/dashboard/groups", { params: e });
  return t;
}
async function Nt(e) {
  const { data: t } = await E.get("/admin/dashboard/user-breakdown", {
    params: e
  });
  return t;
}
async function He(e) {
  const { data: t } = await E.get("/admin/dashboard/snapshot-v2", {
    params: e
  });
  return t;
}
async function Ge(e) {
  const { data: t } = await E.get("/admin/dashboard/api-keys-trend", {
    params: e
  });
  return t;
}
async function We(e) {
  const { data: t } = await E.get("/admin/dashboard/users-trend", {
    params: e
  });
  return t;
}
async function qe(e) {
  const { data: t } = await E.get("/admin/dashboard/users-ranking", {
    params: e
  });
  return t;
}
async function Je(e) {
  const { data: t } = await E.post("/admin/dashboard/users-usage", {
    user_ids: e
  });
  return t;
}
async function Ze(e) {
  const { data: t } = await E.post(
    "/admin/dashboard/api-keys-usage",
    {
      api_key_ids: e
    }
  );
  return t;
}
const Ut = {
  getStats: Fe,
  getRealtimeMetrics: Ke,
  getUsageTrend: Ne,
  getModelStats: Ue,
  getGroupStats: je,
  getSnapshotV2: He,
  getApiKeyUsageTrend: Ge,
  getUserUsageTrend: We,
  getUserSpendingRanking: qe,
  getBatchUsersUsage: Je,
  getBatchApiKeysUsage: Ze
}, Te = 5, Qe = 1e3, Xe = 20, ge = [10, 20, 50, 100], Ee = (e) => {
  const t = Number(e);
  return !Number.isInteger(t) || t < Te || t > Qe ? null : t;
}, Ye = (e) => {
  const t = Number(e);
  return !Number.isInteger(t) || t < Te ? null : t;
}, Ie = () => typeof window > "u" ? null : window.__APP_CONFIG__ ?? null, et = () => {
  var t;
  const e = (t = Ie()) == null ? void 0 : t.table_page_size_options;
  return Array.isArray(e) ? Array.from(
    new Set(
      e.map((o) => Ee(o)).filter((o) => o !== null)
    )
  ).sort((o, l) => o - l) : [];
}, me = (e, t) => {
  for (const o of t)
    if (o >= e)
      return o;
  return t[t.length - 1];
}, X = () => {
  var t;
  const e = Ee((t = Ie()) == null ? void 0 : t.table_default_page_size);
  return e === null ? Xe : e;
}, se = () => {
  const e = et();
  return e.length === 0 ? [...ge] : e.length > 0 ? e : [...ge];
}, j = (e) => {
  const t = Ye(e), o = X(), l = se();
  return me(t !== null ? t : o, l);
}, Pe = "table-page-size";
function jt(e = X()) {
  var t;
  if (typeof window < "u" && ((t = window.__APP_CONFIG__) == null ? void 0 : t.table_default_page_size) !== void 0)
    return j(X());
  if (typeof window < "u")
    try {
      const o = window.localStorage.getItem(Pe);
      if (o !== null) {
        const l = Number(o);
        if (Number.isFinite(l))
          return j(l);
      }
    } catch (o) {
      console.warn("Failed to read persisted page size:", o);
    }
  return j(X() || e);
}
function tt(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(Pe, String(e));
    } catch (t) {
      console.warn("Failed to persist page size:", t);
    }
}
function at(e, t = {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: !1
}, o) {
  if (!e) return "";
  const l = new Date(e);
  if (isNaN(l.getTime())) return "";
  const r = o ?? Re();
  return new Intl.DateTimeFormat(r, t).format(l);
}
function Ht(e, t, o) {
  return at(e, t, o);
}
function Gt(e) {
  const t = (e ?? "").toString().trim();
  if (!t) return "-";
  switch (t.toLowerCase().replace(/[-_\s]/g, "")) {
    case "low":
      return "Low";
    case "medium":
      return "Medium";
    case "high":
      return "High";
    case "xhigh":
    case "extrahigh":
      return "XHigh";
    case "max":
      return "Max";
    case "persistent":
      return "Persistent";
    case "none":
    case "minimal":
      return "-";
    default:
      return t.length > 1 ? t[0].toUpperCase() + t.slice(1) : t.toUpperCase();
  }
}
function Wt(e, t = 4) {
  return e.toFixed(t);
}
function qt(e, t) {
  if (e == null) return "0";
  const o = Math.abs(e);
  return o >= 1e9 ? `${(e / 1e9).toFixed(1)}B` : o >= 1e6 ? `${(e / 1e6).toFixed(1)}M` : o >= 1e3 ? `${(e / 1e3).toFixed(1)}K` : e.toString();
}
function nt(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
function Jt(e) {
  const t = nt(e);
  return t >= 1e3 ? (t / 1e3).toFixed(2) + "K" : t >= 1 ? t.toFixed(2) : t >= 0.01 ? t.toFixed(3) : t.toFixed(4);
}
const ot = ["disabled", "aria-expanded", "id", "aria-label", "aria-describedby", "onKeydown"], st = { class: "select-value" }, rt = ["onKeydown"], lt = { class: "select-icon" }, it = {
  key: 0,
  class: "select-search"
}, dt = ["placeholder", "aria-label"], ut = ["aria-selected", "aria-disabled", "onClick", "onMouseenter"], ct = {
  key: 0,
  class: "select-empty"
}, oe = 8, ft = 200, gt = 300, mt = /* @__PURE__ */ re({
  __name: "Select",
  props: {
    modelValue: { type: [String, Number, Boolean, null] },
    options: {},
    placeholder: {},
    disabled: { type: Boolean, default: !1 },
    error: { type: Boolean, default: !1 },
    searchable: { type: [Boolean, String], default: "auto" },
    searchPlaceholder: {},
    emptyText: {},
    valueKey: { default: "value" },
    labelKey: { default: "label" },
    creatable: { type: Boolean, default: !1 },
    creatablePrefix: { default: "" },
    clearable: { type: Boolean, default: !1 },
    id: {},
    ariaLabel: {},
    ariaDescribedby: {},
    remote: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "change", "search"],
  setup(e, { emit: t }) {
    const { t: o } = pe(), l = `select-${Math.random().toString(36).substring(2, 9)}`, r = e, g = t, f = C(!1), w = C(""), m = C(-1), _ = C(null), A = C(null), T = C(null), k = C(null), S = C(null), i = C("bottom"), d = C(null), u = y(() => r.placeholder ?? o("common.selectOption")), I = y(() => r.searchPlaceholder ?? o("common.searchPlaceholder")), K = y(() => r.emptyText ?? o("common.noOptionsFound"));
    let z = null;
    const ee = y(() => r.remote ? !0 : r.searchable === "auto" ? r.creatable || r.options.length > 5 : r.searchable), $e = y(() => {
      if (!d.value) return {};
      const a = d.value, n = Math.max(oe, window.innerWidth - oe), s = Math.min(
        Math.max(oe, a.left),
        n
      ), b = Math.max(0, n - s), R = Math.max(ft, a.width), Ve = Math.min(R, b), ne = {
        position: "fixed",
        left: `${s}px`,
        minWidth: `${Ve}px`,
        maxWidth: `${b}px`,
        zIndex: "100000020"
      };
      return i.value === "top" ? ne.bottom = `${window.innerHeight - a.top + 4}px` : ne.top = `${a.bottom + 4}px`, ne;
    }), V = (a) => typeof a == "object" && a !== null ? a[r.valueKey] : a, te = (a) => String(typeof a == "object" && a !== null ? a[r.labelKey] ?? "" : a ?? ""), M = (a) => typeof a == "object" && a !== null ? !!a.disabled : !1, H = (a) => typeof a == "object" && a !== null ? a.kind === "group" : !1, ae = y(() => r.options.find((a) => V(a) === r.modelValue) || null), Le = y(() => ae.value ? te(ae.value) : r.creatable && r.modelValue ? String(r.modelValue) : u.value), Be = y(
      () => r.modelValue !== null && r.modelValue !== void 0 && r.modelValue !== ""
    ), L = y(() => {
      let a = r.options;
      if (ee.value && w.value && !r.remote) {
        const n = w.value.toLowerCase();
        if (a = a.filter((s) => {
          if (te(s).toLowerCase().includes(n)) return !0;
          const b = V(s);
          return !!(typeof b == "string" && b.toLowerCase().includes(n) || s.description && String(s.description).toLowerCase().includes(n));
        }), r.creatable && w.value.trim()) {
          const s = w.value.trim(), b = r.creatablePrefix || o("common.search");
          a = [{ [r.valueKey]: s, [r.labelKey]: `${b} "${s}"`, _creatable: !0 }, ...a];
        }
      }
      return a;
    }), N = (a) => V(a) === r.modelValue, le = (a) => {
      const n = L.value;
      if (n.length === 0) return -1;
      for (let s = 0; s < n.length; s++) {
        const b = (a + s) % n.length;
        if (!M(n[b])) return b;
      }
      return -1;
    }, Me = (a) => {
      const n = L.value;
      if (n.length === 0) return -1;
      for (let s = 0; s < n.length; s++) {
        const b = (a - s + n.length) % n.length;
        if (!M(n[b])) return b;
      }
      return -1;
    }, Oe = (a, n) => {
      M(a) || H(a) || (m.value = n);
    }, G = () => {
      _.value && (d.value = _.value.getBoundingClientRect());
    }, W = () => {
      _.value && (G(), Q(() => {
        if (!k.value || !d.value) return;
        const a = k.value.offsetHeight || 240, n = window.innerHeight - d.value.bottom, s = d.value.top;
        n < a && s > a ? i.value = "top" : i.value = "bottom";
      }));
    }, Ae = () => {
      r.disabled || (f.value = !f.value);
    };
    q(() => r.disabled, (a) => {
      a && (f.value = !1);
    }), q(f, (a) => {
      if (a) {
        if (W(), L.value.length === 0)
          m.value = -1;
        else {
          const n = L.value.findIndex(N), s = n >= 0 ? n : 0;
          m.value = M(L.value[s]) ? le(s + 1) : s;
        }
        ee.value && Q(() => {
          var n;
          return (n = T.value) == null ? void 0 : n.focus();
        }), window.addEventListener("scroll", G, { capture: !0, passive: !0 }), window.addEventListener("resize", W);
      } else
        w.value = "", m.value = -1, z && (clearTimeout(z), z = null), window.removeEventListener("scroll", G, { capture: !0 }), window.removeEventListener("resize", W);
    }), q(w, (a) => {
      !r.remote || !f.value || (z && clearTimeout(z), z = setTimeout(() => {
        z = null, g("search", a.trim());
      }, gt));
    });
    const ie = (a) => {
      var s;
      const n = V(a) ?? null;
      g("update:modelValue", n), g("change", n, a), f.value = !1, (s = A.value) == null || s.focus();
    }, de = () => {
      r.disabled || (g("update:modelValue", null), g("change", null, null));
    }, ue = () => {
      f.value || (f.value = !0);
    }, De = (a) => {
      var n;
      if (!a.isComposing)
        switch (a.key) {
          case "ArrowDown":
            a.preventDefault(), m.value = le(m.value + 1), m.value >= 0 && ce();
            break;
          case "ArrowUp":
            a.preventDefault(), m.value = Me(m.value - 1), m.value >= 0 && ce();
            break;
          case "Enter":
            if (a.preventDefault(), m.value >= 0 && m.value < L.value.length) {
              const s = L.value[m.value];
              M(s) || ie(s);
            }
            break;
          case "Escape":
            a.preventDefault(), f.value = !1, (n = A.value) == null || n.focus();
            break;
          case "Tab":
            f.value = !1;
            break;
        }
    }, ce = () => {
      Q(() => {
        const a = S.value;
        if (!a) return;
        const n = a.children[m.value];
        n && (n.offsetTop < a.scrollTop ? a.scrollTop = n.offsetTop : n.offsetTop + n.offsetHeight > a.scrollTop + a.offsetHeight && (a.scrollTop = n.offsetTop + n.offsetHeight - a.offsetHeight));
      });
    }, fe = (a) => {
      var R;
      const n = a.target, s = !!n.closest(`.${l}`), b = (R = _.value) == null ? void 0 : R.contains(n);
      !s && !b && f.value && (f.value = !1);
    };
    return be(() => {
      document.addEventListener("click", fe);
    }), ve(() => {
      document.removeEventListener("click", fe), window.removeEventListener("scroll", G, { capture: !0 }), window.removeEventListener("resize", W), z && (clearTimeout(z), z = null);
    }), (a, n) => (p(), x("div", {
      class: "relative",
      ref_key: "containerRef",
      ref: _
    }, [
      c("button", {
        ref_key: "triggerRef",
        ref: A,
        type: "button",
        onClick: Ae,
        disabled: e.disabled,
        "aria-expanded": f.value,
        "aria-haspopup": !0,
        id: e.id,
        "aria-label": e.ariaLabel ?? "Select option",
        "aria-describedby": e.ariaDescribedby,
        class: D([
          "select-trigger",
          "console-skin-select-trigger",
          f.value && "select-trigger-open",
          e.error && "select-trigger-error",
          e.disabled && "select-trigger-disabled"
        ]),
        onKeydown: [
          J(P(ue, ["prevent"]), ["down"]),
          J(P(ue, ["prevent"]), ["up"])
        ]
      }, [
        c("span", st, [
          Y(a.$slots, "selected", { option: ae.value }, () => [
            U(v(Le.value), 1)
          ], !0)
        ]),
        e.clearable && Be.value && !e.disabled ? (p(), x("span", {
          key: 0,
          class: "select-clear",
          role: "button",
          tabindex: "-1",
          "aria-label": "Clear selection",
          onClick: P(de, ["stop"]),
          onMousedown: n[0] || (n[0] = P(() => {
          }, ["stop"])),
          onKeydown: J(P(de, ["stop", "prevent"]), ["enter"])
        }, [
          B(O, {
            name: "x",
            size: "sm"
          })
        ], 40, rt)) : $("", !0),
        c("span", lt, [
          B(O, {
            name: "chevronDown",
            size: "md",
            class: D(["transition-transform duration-200", f.value && "rotate-180"])
          }, null, 8, ["class"])
        ])
      ], 42, ot),
      (p(), Z(xe, { to: "body" }, [
        B(he, { name: "select-dropdown" }, {
          default: ye(() => [
            f.value ? (p(), x("div", {
              key: 0,
              ref_key: "dropdownRef",
              ref: k,
              class: D(["select-dropdown-portal console-skin-select-menu", [l]]),
              style: we($e.value),
              role: "listbox",
              onClick: n[3] || (n[3] = P(() => {
              }, ["stop"])),
              onMousedown: n[4] || (n[4] = P(() => {
              }, ["stop"])),
              onKeydown: De
            }, [
              ee.value ? (p(), x("div", it, [
                B(O, {
                  name: "search",
                  size: "sm",
                  class: "text-gray-400"
                }),
                ke(c("input", {
                  ref_key: "searchInputRef",
                  ref: T,
                  "onUpdate:modelValue": n[1] || (n[1] = (s) => w.value = s),
                  type: "text",
                  placeholder: I.value,
                  "aria-label": I.value,
                  class: "select-search-input",
                  onClick: n[2] || (n[2] = P(() => {
                  }, ["stop"]))
                }, null, 8, dt), [
                  [Se, w.value]
                ])
              ])) : $("", !0),
              c("div", {
                class: "select-options",
                ref_key: "optionsListRef",
                ref: S
              }, [
                (p(!0), x(ze, null, Ce(L.value, (s, b) => (p(), x("div", {
                  key: `${s._creatable ? "creatable" : "opt"}:${typeof V(s)}:${String(V(s) ?? "")}`,
                  role: "option",
                  "aria-selected": N(s),
                  "aria-disabled": M(s),
                  onClick: P((R) => !M(s) && ie(s), ["stop"]),
                  onMouseenter: (R) => Oe(s, b),
                  class: D([
                    "select-option",
                    H(s) && "select-option-group",
                    N(s) && "select-option-selected",
                    M(s) && !H(s) && "select-option-disabled",
                    m.value === b && !H(s) && "select-option-focused"
                  ])
                }, [
                  Y(a.$slots, "option", {
                    option: s,
                    selected: N(s)
                  }, () => [
                    s._creatable ? (p(), Z(O, {
                      key: 0,
                      name: "search",
                      size: "sm",
                      class: "flex-shrink-0 text-gray-400"
                    })) : $("", !0),
                    c("span", {
                      class: D(["select-option-label", s._creatable && "italic text-gray-500 dark:text-dark-300"])
                    }, v(te(s)), 3),
                    N(s) ? (p(), Z(O, {
                      key: 1,
                      name: "check",
                      size: "sm",
                      class: "text-primary-500",
                      "stroke-width": 2
                    })) : $("", !0)
                  ], !0)
                ], 42, ut))), 128)),
                L.value.length === 0 ? (p(), x("div", ct, v(r.loading ? h(o)("common.loading") : K.value), 1)) : $("", !0)
              ], 512)
            ], 38)) : $("", !0)
          ]),
          _: 3
        })
      ]))
    ], 512));
  }
}), pt = /* @__PURE__ */ _e(mt, [["__scopeId", "data-v-adf129b2"]]), bt = { class: "flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 dark:border-dark-700 dark:bg-dark-800 sm:px-6" }, vt = { class: "flex flex-1 items-center justify-between sm:hidden" }, ht = ["disabled"], yt = { class: "text-sm text-gray-700 dark:text-gray-300" }, xt = ["disabled"], wt = { class: "hidden sm:flex sm:flex-1 sm:items-center sm:justify-between" }, kt = { class: "flex items-center space-x-4" }, St = { class: "text-sm text-gray-700 dark:text-gray-300" }, zt = { class: "font-medium" }, Ct = { class: "font-medium" }, _t = { class: "font-medium" }, Tt = {
  key: 0,
  class: "flex items-center space-x-2"
}, Et = { class: "text-sm text-gray-700 dark:text-gray-300" }, It = { class: "page-size-select w-20" }, Pt = {
  key: 1,
  class: "flex items-center space-x-2"
}, $t = { class: "text-sm text-gray-700 dark:text-gray-300" }, Lt = ["max", "placeholder"], Bt = {
  class: "relative z-0 inline-flex -space-x-px rounded-md shadow-sm",
  "aria-label": "Pagination"
}, Mt = ["disabled", "aria-label"], Ot = ["onClick", "disabled", "aria-label", "aria-current"], At = ["disabled", "aria-label"], Dt = /* @__PURE__ */ re({
  __name: "Pagination",
  props: {
    total: {},
    totalIsLowerBound: { type: Boolean, default: !1 },
    page: {},
    pageSize: {},
    pageSizeOptions: { default: () => se() },
    showPageSizeSelector: { type: Boolean, default: !0 },
    showJump: { type: Boolean, default: !1 }
  },
  emits: ["update:page", "update:pageSize"],
  setup(e, { emit: t }) {
    const { t: o } = pe(), l = e, r = t, g = y(() => Math.ceil(l.total / l.pageSize)), f = y(() => l.total === 0 ? 0 : (l.page - 1) * l.pageSize + 1), w = y(() => {
      const i = l.page * l.pageSize;
      return i > l.total ? l.total : i;
    }), m = y(() => Array.from(
      /* @__PURE__ */ new Set([
        ...se(),
        j(l.pageSize)
      ])
    ).sort((d, u) => d - u).map((d) => ({
      value: d,
      label: String(d)
    }))), _ = C(""), A = y(() => {
      const i = [], u = g.value;
      if (u <= 7)
        for (let I = 1; I <= u; I++)
          i.push(I);
      else {
        i.push(1);
        const I = Math.max(2, l.page - 2), K = Math.min(u - 1, l.page + 2);
        I > 2 && i.push("...");
        for (let z = I; z <= K; z++)
          i.push(z);
        K < u - 1 && i.push("..."), i.push(u);
      }
      return i;
    }), T = (i) => {
      i >= 1 && i <= g.value && i !== l.page && r("update:page", i);
    }, k = (i) => {
      if (i === null || typeof i == "boolean") return;
      const d = j(typeof i == "string" ? parseInt(i, 10) : i);
      tt(d), r("update:pageSize", d);
    }, S = () => {
      const i = String(_.value).trim();
      if (!i) return;
      const d = Number.parseInt(i, 10);
      if (Number.isNaN(d)) return;
      const u = Math.min(Math.max(d, 1), g.value);
      _.value = "", T(u);
    };
    return (i, d) => (p(), x("div", bt, [
      c("div", vt, [
        c("button", {
          onClick: d[0] || (d[0] = (u) => T(e.page - 1)),
          disabled: e.page === 1,
          class: "relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-dark-600 dark:bg-dark-700 dark:text-gray-200 dark:hover:bg-dark-600"
        }, v(h(o)("pagination.previous")), 9, ht),
        c("span", yt, v(e.totalIsLowerBound ? h(o)("pagination.pageOfAtLeast", { page: e.page, total: g.value }) : h(o)("pagination.pageOf", { page: e.page, total: g.value })), 1),
        c("button", {
          onClick: d[1] || (d[1] = (u) => T(e.page + 1)),
          disabled: e.page === g.value,
          class: "relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-dark-600 dark:bg-dark-700 dark:text-gray-200 dark:hover:bg-dark-600"
        }, v(h(o)("pagination.next")), 9, xt)
      ]),
      c("div", wt, [
        c("div", kt, [
          c("p", St, [
            U(v(h(o)("pagination.showing")) + " ", 1),
            c("span", zt, v(f.value), 1),
            U(" " + v(h(o)("pagination.to")) + " ", 1),
            c("span", Ct, v(w.value), 1),
            U(" " + v(e.totalIsLowerBound ? h(o)("pagination.ofAtLeast") : h(o)("pagination.of")) + " ", 1),
            c("span", _t, v(e.total), 1),
            U(" " + v(h(o)("pagination.results")), 1)
          ]),
          e.showPageSizeSelector ? (p(), x("div", Tt, [
            c("span", Et, v(h(o)("pagination.perPage")) + ":", 1),
            c("div", It, [
              B(pt, {
                "model-value": e.pageSize,
                options: m.value,
                "onUpdate:modelValue": k
              }, null, 8, ["model-value", "options"])
            ])
          ])) : $("", !0),
          e.showJump ? (p(), x("div", Pt, [
            c("span", $t, v(h(o)("pagination.jumpTo")), 1),
            ke(c("input", {
              "onUpdate:modelValue": d[2] || (d[2] = (u) => _.value = u),
              type: "number",
              min: "1",
              max: g.value,
              class: "input w-20 text-sm",
              placeholder: h(o)("pagination.jumpPlaceholder"),
              onKeyup: J(S, ["enter"])
            }, null, 40, Lt), [
              [Se, _.value]
            ]),
            c("button", {
              type: "button",
              class: "btn btn-ghost btn-sm",
              onClick: S
            }, v(h(o)("pagination.jumpAction")), 1)
          ])) : $("", !0)
        ]),
        c("nav", Bt, [
          c("button", {
            onClick: d[3] || (d[3] = (u) => T(e.page - 1)),
            disabled: e.page === 1,
            class: "relative inline-flex items-center rounded-l-md border border-gray-300 bg-white px-2 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-dark-600 dark:bg-dark-700 dark:text-gray-400 dark:hover:bg-dark-600",
            "aria-label": h(o)("pagination.previous")
          }, [
            B(O, {
              name: "chevronLeft",
              size: "md"
            })
          ], 8, Mt),
          (p(!0), x(ze, null, Ce(A.value, (u, I) => (p(), x("button", {
            key: `${u}-${I}`,
            onClick: (K) => typeof u == "number" && T(u),
            disabled: typeof u != "number",
            class: D([
              "relative inline-flex items-center border px-4 py-2 text-sm font-medium",
              u === e.page ? "z-10 border-primary-500 bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400" : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-dark-600 dark:bg-dark-700 dark:text-gray-300 dark:hover:bg-dark-600",
              typeof u != "number" && "cursor-default"
            ]),
            "aria-label": typeof u == "number" ? h(o)("pagination.goToPage", { page: u }) : void 0,
            "aria-current": u === e.page ? "page" : void 0
          }, v(u), 11, Ot))), 128)),
          c("button", {
            onClick: d[4] || (d[4] = (u) => T(e.page + 1)),
            disabled: e.page === g.value,
            class: "relative inline-flex items-center rounded-r-md border border-gray-300 bg-white px-2 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-dark-600 dark:bg-dark-700 dark:text-gray-400 dark:hover:bg-dark-600",
            "aria-label": h(o)("pagination.next")
          }, [
            B(O, {
              name: "chevronRight",
              size: "md"
            })
          ], 8, At)
        ])
      ])
    ]));
  }
}), Zt = /* @__PURE__ */ _e(Dt, [["__scopeId", "data-v-25cdf88f"]]), Vt = { class: "modal-header" }, Rt = {
  key: 0,
  class: "modal-footer"
};
let Ft = 0;
const F = /* @__PURE__ */ new Set(), Qt = /* @__PURE__ */ re({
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
  setup(e, { emit: t }) {
    const o = `modal-title-${++Ft}`, l = C(null), r = C(null);
    let g = null;
    const f = e, w = t, m = y(() => f.zIndex !== 50 ? { zIndex: f.zIndex } : void 0), _ = y(() => ({
      narrow: "max-w-md",
      normal: "max-w-lg",
      wide: "w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl",
      "extra-wide": "w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl",
      full: "w-full sm:max-w-4xl md:max-w-5xl lg:max-w-6xl xl:max-w-7xl"
    })[f.width]), A = () => {
      f.closeOnClickOutside && w("close");
    }, T = (k) => {
      f.show && f.closeOnEscape && k.key === "Escape" && [...F].pop() === o && w("close");
    };
    return q(
      () => f.show,
      async (k) => {
        if (k) {
          if (F.add(o), g = document.activeElement, document.body.classList.add("modal-open"), await Q(), r.value && (r.value.scrollTop = 0), l.value) {
            const S = l.value.querySelector(
              'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            S == null || S.focus();
          }
        } else
          F.delete(o), F.size === 0 && document.body.classList.remove("modal-open"), g && typeof g.focus == "function" && g.focus(), g = null;
      },
      { immediate: !0 }
    ), be(() => {
      document.addEventListener("keydown", T);
    }), ve(() => {
      document.removeEventListener("keydown", T), F.delete(o), F.size === 0 && document.body.classList.remove("modal-open");
    }), (k, S) => (p(), Z(xe, { to: "body" }, [
      B(he, { name: "modal" }, {
        default: ye(() => [
          e.show ? (p(), x("div", {
            key: 0,
            class: "modal-overlay",
            style: we(m.value),
            "aria-labelledby": o,
            role: "dialog",
            "aria-modal": "true",
            onClick: P(A, ["self"])
          }, [
            c("div", {
              ref_key: "dialogRef",
              ref: l,
              class: D(["modal-content", "base-dialog-surface", "console-skin-dialog", _.value, e.panelClass]),
              onClick: S[1] || (S[1] = P(() => {
              }, ["stop"]))
            }, [
              c("div", Vt, [
                c("h3", {
                  id: o,
                  class: "modal-title"
                }, v(e.title), 1),
                e.showCloseButton ? (p(), x("button", {
                  key: 0,
                  onClick: S[0] || (S[0] = (i) => w("close")),
                  class: "-mr-2 rounded-lg p-2 text-gray-400 transition-colors duration-200 hover:bg-gray-100 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/20 focus-visible:ring-offset-2 dark:text-dark-500 dark:hover:bg-dark-700 dark:hover:text-dark-300 dark:focus-visible:ring-white/20 dark:focus-visible:ring-offset-dark-900",
                  "aria-label": "Close modal"
                }, [
                  B(O, {
                    name: "x",
                    size: "md"
                  })
                ])) : $("", !0)
              ]),
              c("div", {
                ref_key: "modalBodyRef",
                ref: r,
                class: "modal-body"
              }, [
                Y(k.$slots, "default")
              ], 512),
              k.$slots.footer ? (p(), x("div", Rt, [
                Y(k.$slots, "footer")
              ])) : $("", !0)
            ], 2)
          ], 4)) : $("", !0)
        ]),
        _: 3
      })
    ]));
  }
});
export {
  Zt as P,
  pt as S,
  Qt as _,
  Wt as a,
  Ht as b,
  jt as c,
  Gt as d,
  Jt as e,
  qt as f,
  Nt as g,
  Ut as h,
  nt as t
};
