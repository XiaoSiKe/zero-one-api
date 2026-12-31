import { D as x, d as fe, u as be, w as We, q as J, e as d, s as D, m as g, c as v, b as s, t as n, n as ee, g as R, r as c, i as k, l as b, z as Ht, y as Yt, A as ue, o as Jt, a as Wt, F as Ge, h as Qt, _ as je } from "./consolePage-BtOkTFO0.js";
import { _ as Xt, b as Qe, P as Xe, c as Zt, S as z, d as ea } from "./BaseDialog.vue_vue_type_script_setup_true_lang-CbSvju__.js";
import { _ as ta, D as aa, a as sa, b as la, s as oa, n as na, k as ra, l as ia, m as ua, c as da, d as ca, e as ga, f as pa, g as ma, h as va, i as _a, o as ya, j as fa, p as ba, C as ka, r as ha } from "./EndpointDistributionChart.vue_vue_type_script_setup_true_lang-ZGVDPC_2.js";
async function xa(o = 1, t = 10, i, _) {
  const { data: p } = await x.get("/keys", {
    params: { page: o, page_size: t, ...i },
    signal: _ == null ? void 0 : _.signal
  });
  return p;
}
async function wa(o) {
  const { data: t } = await x.get(`/keys/${o}`);
  return t;
}
async function Sa(o, t, i, _, p, m, S, u) {
  const y = { name: o };
  t !== void 0 && (y.group_id = t), i && (y.custom_key = i), _ && _.length > 0 && (y.ip_whitelist = _), p && p.length > 0 && (y.ip_blacklist = p), m !== void 0 && m > 0 && (y.quota = m), S !== void 0 && S > 0 && (y.expires_in_days = S), u != null && u.rate_limit_5h && u.rate_limit_5h > 0 && (y.rate_limit_5h = u.rate_limit_5h), u != null && u.rate_limit_1d && u.rate_limit_1d > 0 && (y.rate_limit_1d = u.rate_limit_1d), u != null && u.rate_limit_7d && u.rate_limit_7d > 0 && (y.rate_limit_7d = u.rate_limit_7d);
  const { data: F } = await x.post("/keys", y);
  return F;
}
async function ke(o, t) {
  const { data: i } = await x.put(`/keys/${o}`, t);
  return i;
}
async function Ca(o, t) {
  const i = [...new Set(o)], _ = { succeededIds: [], failures: [] };
  for (let p = 0; p < i.length; p += 5) {
    const m = i.slice(p, p + 5);
    (await Promise.allSettled(m.map((u) => ke(u, t)))).forEach((u, y) => {
      u.status === "fulfilled" ? _.succeededIds.push(m[y]) : _.failures.push({ id: m[y], error: u.reason });
    });
  }
  return _;
}
async function $a(o) {
  const { data: t } = await x.delete(`/keys/${o}`);
  return t;
}
async function Ea(o, t) {
  return ke(o, { status: t });
}
const He = {
  list: xa,
  getById: wa,
  create: Sa,
  update: ke,
  bulkUpdate: Ca,
  delete: $a,
  toggleStatus: Ea
};
async function Va(o = 1, t = 20, i) {
  const _ = {
    page: o,
    page_size: t
  };
  i !== void 0 && (_.api_key_id = i);
  const { data: p } = await x.get("/usage", {
    params: _
  });
  return p;
}
async function Ta(o, t = {}) {
  const { data: i } = await x.get("/usage", {
    ...t,
    params: o
  });
  return i;
}
async function Da(o = "today", t) {
  const i = typeof o == "string" ? { period: o } : { ...o };
  t !== void 0 && (i.api_key_id = t);
  const { data: _ } = await x.get("/usage/stats", {
    params: i
  });
  return _;
}
async function Ua(o, t, i) {
  const _ = {
    start_date: o,
    end_date: t
  };
  i !== void 0 && (_.api_key_id = i);
  const { data: p } = await x.get("/usage/stats", {
    params: _
  });
  return p;
}
async function Ra(o, t, i) {
  const _ = {
    start_date: o,
    end_date: t,
    page: 1,
    page_size: 100
  };
  i !== void 0 && (_.api_key_id = i);
  const { data: p } = await x.get("/usage", {
    params: _
  });
  return p;
}
async function Ma(o) {
  const { data: t } = await x.get(`/usage/${o}`);
  return t;
}
async function qa() {
  const { data: o } = await x.get("/usage/dashboard/stats");
  return o;
}
async function Fa(o) {
  const { data: t } = await x.get("/usage/dashboard/trend", { params: o });
  return t;
}
async function za(o) {
  const { data: t } = await x.get("/usage/dashboard/models", { params: o });
  return t;
}
async function Ba(o, t = 30) {
  const { data: i } = await x.get(
    `/user/api-keys/${o}/usage/daily`,
    { params: { days: t } }
  );
  return i;
}
async function Ia(o) {
  const { data: t } = await x.get(
    "/usage/dashboard/snapshot-v2",
    { params: o }
  );
  return t;
}
async function Oa(o, t) {
  const { data: i } = await x.post(
    "/usage/dashboard/api-keys-usage",
    {
      api_key_ids: o
    },
    {
      signal: t == null ? void 0 : t.signal
    }
  );
  return i;
}
async function Aa(o) {
  const { data: t } = await x.get("/usage/errors", {
    params: o
  });
  return t;
}
async function Ze(o) {
  const { data: t } = await x.get(`/usage/errors/${o}`);
  return t;
}
const Y = {
  list: Va,
  query: Ta,
  getStats: Da,
  getStatsByDateRange: Ua,
  getByDateRange: Ra,
  getById: Ma,
  // Dashboard
  getDashboardStats: qa,
  getDashboardTrend: Fa,
  getDashboardModels: za,
  getMyApiKeyDailyUsage: Ba,
  getDashboardSnapshotV2: Ia,
  getDashboardApiKeysUsage: Oa,
  // Error requests
  listMyErrorRequests: Aa,
  getMyErrorDetail: Ze
};
async function Pa() {
  const { data: o } = await x.get("/groups/available");
  return o;
}
async function Na() {
  const { data: o } = await x.get("/groups/rates");
  return o || {};
}
const Ka = {
  getAvailable: Pa,
  getUserGroupRates: Na
}, La = {
  key: 0,
  class: "flex justify-center py-10"
}, Ga = {
  key: 1,
  class: "py-8 text-center text-sm text-red-500"
}, ja = {
  key: 2,
  class: "space-y-4 text-sm"
}, Ha = { class: "grid grid-cols-2 gap-x-6 gap-y-3" }, Ya = { class: "font-medium text-gray-500 dark:text-dark-400" }, Ja = { class: "mt-0.5 text-gray-900 dark:text-dark-100" }, Wa = { class: "font-medium text-gray-500 dark:text-dark-400" }, Qa = { class: "mt-0.5 text-gray-900 dark:text-dark-100" }, Xa = { class: "font-medium text-gray-500 dark:text-dark-400" }, Za = { class: "mt-0.5 text-gray-900 dark:text-dark-100" }, es = { class: "font-medium text-gray-500 dark:text-dark-400" }, ts = { class: "mt-0.5" }, as = { class: "font-medium text-gray-500 dark:text-dark-400" }, ss = { class: "mt-0.5 text-gray-900 dark:text-dark-100" }, ls = { class: "font-medium text-gray-500 dark:text-dark-400" }, os = { class: "mt-0.5 text-gray-900 dark:text-dark-100" }, ns = { key: 0 }, rs = { class: "font-medium text-gray-500 dark:text-dark-400" }, is = { class: "mt-0.5 text-gray-900 dark:text-dark-100" }, us = { key: 0 }, ds = { class: "font-medium text-gray-500 dark:text-dark-400" }, cs = { class: "mt-0.5 text-gray-900 dark:text-dark-100 break-all" }, gs = { key: 1 }, ps = { class: "font-medium text-gray-500 dark:text-dark-400" }, ms = { class: "mt-1 overflow-auto max-h-[40vh] whitespace-pre-wrap break-all rounded-lg bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-dark-700 p-3 text-xs text-gray-800 dark:text-dark-200" }, vs = /* @__PURE__ */ fe({
  __name: "UserErrorDetailModal",
  props: {
    show: { type: Boolean },
    errorId: {}
  },
  emits: ["update:show"],
  setup(o, { emit: t }) {
    const i = o, _ = t, { t: p } = be(), m = c(!1), S = c(!1), u = c(null);
    We(
      () => [i.show, i.errorId],
      ([$, E]) => {
        $ && E != null ? y(E) : $ || (u.value = null, S.value = !1);
      }
    );
    async function y($) {
      m.value = !0, S.value = !1, u.value = null;
      try {
        u.value = await Ze($);
      } catch (E) {
        console.error("[UserErrorDetailModal] Failed to load error detail:", E), S.value = !0;
      } finally {
        m.value = !1;
      }
    }
    function F($) {
      return $ >= 500 ? "badge-danger" : $ === 429 ? "badge-warning" : "badge-gray";
    }
    return ($, E) => (g(), J(Xt, {
      show: o.show,
      title: d(p)("usage.errors.detail.title"),
      width: "wide",
      onClose: E[0] || (E[0] = (N) => _("update:show", !1))
    }, {
      default: D(() => [
        m.value ? (g(), v("div", La, [...E[1] || (E[1] = [
          s("svg", {
            class: "h-7 w-7 animate-spin text-primary-500",
            fill: "none",
            viewBox: "0 0 24 24"
          }, [
            s("circle", {
              class: "opacity-25",
              cx: "12",
              cy: "12",
              r: "10",
              stroke: "currentColor",
              "stroke-width": "4"
            }),
            s("path", {
              class: "opacity-75",
              fill: "currentColor",
              d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            })
          ], -1)
        ])])) : S.value ? (g(), v("div", Ga, n(d(p)("usage.errors.detail.loadFailed")), 1)) : u.value ? (g(), v("div", ja, [
          s("div", Ha, [
            s("div", null, [
              s("span", Ya, n(d(p)("usage.errors.time")), 1),
              s("p", Ja, n(d(Qe)(u.value.created_at)), 1)
            ]),
            s("div", null, [
              s("span", Wa, n(d(p)("usage.errors.model")), 1),
              s("p", Qa, n(u.value.model || "-"), 1)
            ]),
            s("div", null, [
              s("span", Xa, n(d(p)("usage.errors.endpoint")), 1),
              s("p", Za, n(u.value.inbound_endpoint || "-"), 1)
            ]),
            s("div", null, [
              s("span", es, n(d(p)("usage.errors.status")), 1),
              s("p", ts, [
                s("span", {
                  class: ee(["badge", F(u.value.status_code)])
                }, n(u.value.status_code || "-"), 3)
              ])
            ]),
            s("div", null, [
              s("span", as, n(d(p)("usage.errors.category")), 1),
              s("p", ss, n(d(p)("usage.errors.categories." + u.value.category)), 1)
            ]),
            s("div", null, [
              s("span", ls, n(d(p)("usage.errors.platform")), 1),
              s("p", os, n(u.value.platform || "-"), 1)
            ]),
            u.value.upstream_status_code != null ? (g(), v("div", ns, [
              s("span", rs, n(d(p)("usage.errors.detail.upstreamStatus")), 1),
              s("p", is, n(u.value.upstream_status_code), 1)
            ])) : R("", !0)
          ]),
          u.value.message ? (g(), v("div", us, [
            s("span", ds, n(d(p)("usage.errors.message")), 1),
            s("p", cs, n(u.value.message), 1)
          ])) : R("", !0),
          u.value.error_body ? (g(), v("div", gs, [
            s("span", ps, n(d(p)("usage.errors.detail.responseBody")), 1),
            s("pre", ms, n(u.value.error_body), 1)
          ])) : R("", !0)
        ])) : R("", !0)
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), _s = { class: "flex min-h-0 flex-1 flex-col" }, ys = { class: "card flex min-h-0 flex-1 flex-col overflow-hidden" }, fs = {
  key: 0,
  class: "text-sm font-medium text-gray-900 dark:text-white"
}, bs = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, ks = { class: "text-sm" }, hs = { class: "text-gray-900 dark:text-white" }, xs = {
  key: 0,
  class: "ml-1 inline-flex items-center rounded px-1 py-px text-[10px] font-medium leading-tight bg-rose-100 text-rose-600 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/20 dark:text-rose-400 dark:ring-rose-500/30"
}, ws = { class: "max-w-[320px] text-xs" }, Ss = { class: "break-all text-gray-700 dark:text-gray-300" }, Cs = { class: "font-medium text-gray-500 dark:text-gray-400" }, $s = { class: "ml-1" }, Es = { class: "text-sm text-gray-900 dark:text-white" }, Vs = ["title"], Ts = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Ds = {
  key: 0,
  class: "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200"
}, Us = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Rs = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Ms = { class: "text-sm text-gray-900 dark:text-white" }, qs = { key: 0 }, Fs = { class: "text-sm font-mono text-gray-600 dark:text-gray-400" }, zs = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, Bs = { class: "text-sm text-gray-600 dark:text-gray-400" }, Is = ["title"], Os = {
  key: 1,
  class: "text-sm text-gray-400 dark:text-gray-500"
}, As = { class: "flex-shrink-0" }, Ps = /* @__PURE__ */ fe({
  __name: "UserErrorRequestsTable",
  props: {
    rows: {},
    total: {},
    loading: { type: Boolean },
    page: {},
    pageSize: {},
    visibleColumnKeys: {}
  },
  emits: ["update:page", "update:pageSize", "ipGeoBatchFailed", "sort"],
  setup(o, { emit: t }) {
    const i = o, _ = t;
    function p(C, h) {
      _("sort", ua(C), h);
    }
    const { t: m } = be(), S = b(() => [
      { key: "key_name", label: m("usage.errors.keyName") },
      { key: "model", label: m("usage.errors.model"), sortable: !0 },
      { key: "endpoint", label: m("usage.errors.endpoint") },
      { key: "client_ip", label: "IP" },
      { key: "group", label: m("admin.usage.group") },
      { key: "type", label: m("usage.type") },
      { key: "platform", label: m("usage.errors.platform") },
      { key: "category", label: m("usage.errors.category") },
      { key: "status", label: m("usage.errors.status"), sortable: !0 },
      { key: "message", label: m("usage.errors.message") },
      { key: "created_at", label: m("usage.errors.time"), sortable: !0 },
      { key: "user_agent", label: m("usage.userAgent") }
    ]), u = b(
      () => i.visibleColumnKeys ? S.value.filter((C) => i.visibleColumnKeys.includes(C.key)) : S.value
    );
    function y(C) {
      const h = na(C.request_type, C.stream);
      return h ? { label: m(ia(h)), className: ra(h) } : null;
    }
    const F = c(!1), $ = c(null);
    function E(C) {
      $.value = C, F.value = !0;
    }
    const N = oa;
    return (C, h) => (g(), v("div", _s, [
      s("div", ys, [
        k(ta, {
          ips: o.rows.map((r) => r.client_ip),
          onFailed: h[0] || (h[0] = (r) => _("ipGeoBatchFailed"))
        }, null, 8, ["ips"]),
        k(aa, {
          columns: u.value,
          data: o.rows,
          loading: o.loading,
          "clickable-rows": "",
          "server-side-sort": "",
          "default-sort-key": "created_at",
          "default-sort-order": "desc",
          onSort: p,
          onRowClick: h[2] || (h[2] = (r) => E(r.id))
        }, {
          "cell-model": D(({ row: r }) => [
            r.model ? (g(), v("span", fs, n(r.model), 1)) : (g(), v("span", bs, "-"))
          ]),
          "cell-key_name": D(({ row: r }) => [
            s("div", ks, [
              s("span", hs, n(r.key_name || "-"), 1),
              r.key_deleted ? (g(), v("span", xs, n(d(m)("usage.errors.keyDeleted")), 1)) : R("", !0)
            ])
          ]),
          "cell-endpoint": D(({ row: r }) => {
            var K;
            return [
              s("div", ws, [
                s("div", Ss, [
                  s("span", Cs, n(d(m)("usage.inbound")) + ":", 1),
                  s("span", $s, n(((K = r.inbound_endpoint) == null ? void 0 : K.trim()) || "-"), 1)
                ])
              ])
            ];
          }),
          "cell-status": D(({ row: r }) => [
            s("span", {
              class: ee(["inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", d(N)(r.status_code)])
            }, n(r.status_code || "-"), 3)
          ]),
          "cell-category": D(({ row: r }) => [
            s("span", Es, n(d(m)("usage.errors.categories." + r.category)), 1)
          ]),
          "cell-message": D(({ row: r }) => [
            r.message ? (g(), v("span", {
              key: 0,
              class: "block max-w-[280px] truncate text-sm text-gray-600 dark:text-gray-400",
              title: r.message
            }, n(r.message), 9, Vs)) : (g(), v("span", Ts, "-"))
          ]),
          "cell-group": D(({ row: r }) => [
            r.group_name ? (g(), v("span", Ds, n(r.group_name), 1)) : (g(), v("span", Us, "-"))
          ]),
          "cell-type": D(({ row: r }) => [
            y(r) ? (g(), v("span", {
              key: 0,
              class: ee(["inline-flex items-center rounded px-2 py-0.5 text-xs font-medium", y(r).className])
            }, n(y(r).label), 3)) : (g(), v("span", Rs, "-"))
          ]),
          "cell-platform": D(({ row: r }) => [
            s("span", Ms, n(r.platform || "-"), 1)
          ]),
          "cell-client_ip": D(({ row: r }) => [
            s("div", {
              onClick: h[1] || (h[1] = Ht(() => {
              }, ["stop"]))
            }, [
              r.client_ip ? (g(), v("div", qs, [
                s("span", Fs, n(r.client_ip), 1),
                k(la, {
                  ip: r.client_ip
                }, null, 8, ["ip"])
              ])) : (g(), v("span", zs, "-"))
            ])
          ]),
          "cell-created_at": D(({ row: r }) => [
            s("span", Bs, n(d(Qe)(r.created_at)), 1)
          ]),
          "cell-user_agent": D(({ row: r }) => [
            r.user_agent ? (g(), v("span", {
              key: 0,
              class: "block max-w-[320px] truncate text-sm text-gray-600 dark:text-gray-400",
              title: r.user_agent
            }, n(r.user_agent), 9, Is)) : (g(), v("span", Os, "-"))
          ]),
          empty: D(() => [
            k(sa, {
              message: d(m)("usage.errors.empty")
            }, null, 8, ["message"])
          ]),
          _: 1
        }, 8, ["columns", "data", "loading"])
      ]),
      s("div", As, [
        o.total > 0 ? (g(), J(Xe, {
          key: 0,
          page: o.page,
          "page-size": o.pageSize,
          total: o.total,
          "onUpdate:page": h[3] || (h[3] = (r) => C.$emit("update:page", r)),
          "onUpdate:pageSize": h[4] || (h[4] = (r) => C.$emit("update:pageSize", r))
        }, null, 8, ["page", "page-size", "total"])) : R("", !0)
      ]),
      k(vs, {
        show: F.value,
        "onUpdate:show": h[5] || (h[5] = (r) => F.value = r),
        "error-id": $.value
      }, null, 8, ["show", "error-id"])
    ]));
  }
});
const Ns = {
  subscription: {
    key: "subscription_enabled",
    mode: "opt-out",
    label: "Subscription"
  }
};
function Ks(o, t) {
  const i = o == null ? void 0 : o[t.key];
  return typeof i == "boolean" ? i : t.mode === "opt-out";
}
const Ls = { class: "space-y-6" }, Gs = {
  key: 1,
  class: "card p-4 text-sm text-gray-500",
  role: "status"
}, js = { class: "space-y-4" }, Hs = { class: "card console-card-motion-glow-only p-4" }, Ys = { class: "flex flex-wrap items-center gap-4" }, Js = { class: "flex items-center gap-2" }, Ws = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Qs = { class: "ml-auto flex items-center gap-2" }, Xs = { class: "text-sm font-medium text-gray-700 dark:text-gray-300" }, Zs = { class: "w-28" }, el = { class: "grid grid-cols-1 gap-6 lg:grid-cols-2" }, tl = { class: "grid grid-cols-1 gap-6 lg:grid-cols-2" }, al = { class: "card console-card-motion-glow-only p-6" }, sl = { class: "flex flex-wrap items-end justify-between gap-4" }, ll = {
  key: 0,
  class: "flex flex-1 flex-wrap items-end gap-4"
}, ol = { class: "w-full sm:w-auto sm:min-w-[220px]" }, nl = { class: "input-label" }, rl = { class: "w-full sm:w-auto sm:min-w-[220px]" }, il = { class: "input-label" }, ul = { class: "w-full sm:w-auto sm:min-w-[200px]" }, dl = { class: "input-label" }, cl = { class: "w-full sm:w-auto sm:min-w-[180px]" }, gl = { class: "input-label" }, pl = {
  key: 1,
  class: "flex flex-1 flex-wrap items-end gap-4"
}, ml = { class: "w-full sm:w-auto sm:min-w-[220px]" }, vl = { class: "input-label" }, _l = { class: "w-full sm:w-auto sm:min-w-[220px]" }, yl = { class: "input-label" }, fl = { class: "w-full sm:w-auto sm:min-w-[200px]" }, bl = { class: "input-label" }, kl = { class: "w-full sm:w-auto sm:min-w-[180px]" }, hl = { class: "input-label" }, xl = {
  key: 0,
  class: "w-full sm:w-auto sm:min-w-[200px]"
}, wl = { class: "input-label" }, Sl = { class: "w-full sm:w-auto sm:min-w-[200px]" }, Cl = { class: "input-label" }, $l = { class: "flex w-full flex-wrap items-center justify-end gap-3 sm:w-auto" }, El = ["disabled"], Vl = ["title"], Tl = { class: "hidden md:inline" }, Dl = {
  key: 0,
  class: "absolute right-0 top-full z-50 mt-1 max-h-80 w-48 overflow-y-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-dark-600 dark:bg-dark-800"
}, Ul = ["onClick"], Rl = ["disabled"], Ml = {
  key: 2,
  class: "flex gap-2 border-b border-gray-200 dark:border-dark-700"
}, Ye = "user-usage-hidden-columns", Je = "user-usage-error-hidden-columns", Bl = /* @__PURE__ */ fe({
  __name: "UsageView",
  setup(o) {
    const { t } = be(), i = Yt(), _ = b(
      () => Ks(i.cachedPublicSettings, Ns.subscription)
    ), p = c(null), m = c([]), S = c([]), u = c([]), y = c([]), F = c([]), $ = c([]), E = c([]), N = c(!1), C = c(!1), h = c(!1), r = c(!1), K = c(!1), j = c([]), W = c(!1), L = c(1), de = c(20), he = c("created_at"), xe = c("desc"), te = c(0), U = c({
      model: "",
      category: "",
      api_key_id: null,
      status_code: null
    }), et = b(() => [
      { value: null, label: t("usage.errors.allKeys") },
      ...pe.value.map((e) => ({ value: e.id, label: e.name }))
    ]), tt = b(() => {
      const e = /* @__PURE__ */ new Set(), a = [];
      for (const l of j.value)
        l.model && !e.has(l.model) && (e.add(l.model), a.push({ value: l.model, label: l.model }));
      return a;
    }), at = ["auth", "rate_limit", "quota", "invalid_request", "service_unavailable", "upstream", "internal", "cyber"], st = b(() => [
      { value: "", label: t("usage.errors.allCategories") },
      ...at.map((e) => ({ value: e, label: t("usage.errors.categories." + e) }))
    ]), lt = b(() => [
      { value: null, label: t("usage.errors.allStatuses") },
      ...ka.map((e) => ({ value: e, label: String(e) }))
    ]), Q = () => {
      L.value = 1, G();
    };
    let I = null, ae = 0, se = 0, H = 0, le = 0;
    const we = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, Se = () => {
      const e = /* @__PURE__ */ new Date(), a = new Date(e.getTime() - 1440 * 60 * 1e3);
      return { start: we(a), end: we(e) };
    }, ce = (e, a) => {
      const l = (/* @__PURE__ */ new Date(`${e}T00:00:00`)).getTime(), B = (/* @__PURE__ */ new Date(`${a}T00:00:00`)).getTime();
      return Math.ceil((B - l) / (1e3 * 60 * 60 * 24)) <= 1 ? "hour" : "day";
    }, Ce = Se(), M = c(Ce.start), q = c(Ce.end), X = c(ce(M.value, q.value)), $e = c("tokens"), Ee = c("tokens"), Ve = c("tokens"), ge = c("inbound"), V = c("usage"), Te = b(() => {
      var e;
      return ((e = i.cachedPublicSettings) == null ? void 0 : e.allow_user_view_error_requests) ?? !1;
    }), w = c({
      start_date: M.value,
      end_date: q.value,
      request_type: void 0,
      billing_type: null,
      billing_mode: null
    }), T = ue({
      page: 1,
      page_size: Zt(),
      total: 0
    }), oe = ue({
      sort_by: "created_at",
      sort_order: "desc"
    }), ot = b(() => [
      { value: "day", label: t("admin.dashboard.day") },
      { value: "hour", label: t("admin.dashboard.hour") }
    ]), nt = b(() => [
      { value: null, label: t("admin.usage.allTypes") },
      { value: "ws_v2", label: t("usage.ws") },
      { value: "live", label: t("usage.live") },
      { value: "stream", label: t("usage.stream") },
      { value: "sync", label: t("usage.sync") }
    ]), rt = b(() => [
      { value: null, label: t("admin.usage.allBillingTypes") },
      { value: 0, label: t("admin.usage.billingTypeBalance") },
      { value: 1, label: t("admin.usage.billingTypeSubscription") }
    ]), it = b(() => [
      { value: null, label: t("admin.usage.allBillingModes") },
      { value: "token", label: t("admin.usage.billingModeToken") },
      { value: "token_search", label: t("admin.usage.billingModeTokenSearch") },
      { value: "per_request", label: t("admin.usage.billingModePerRequest") },
      { value: "image", label: t("admin.usage.billingModeImage") },
      { value: "video", label: t("admin.usage.billingModeVideo") }
    ]), pe = c([]), De = c([]), me = c([]), ut = b(() => [
      { value: null, label: t("usage.allApiKeys") },
      ...pe.value.map((e) => ({ value: e.id, label: e.name }))
    ]), dt = b(() => [
      { value: null, label: t("admin.usage.allGroups") },
      ...De.value.map((e) => ({ value: e.id, label: e.name }))
    ]), ct = b(() => [
      { value: null, label: t("admin.usage.allModels") },
      ...me.value.map((e) => ({ value: e, label: e }))
    ]), ne = b(() => {
      const e = w.value.request_type, a = e ? ha(e) : w.value.stream;
      return {
        ...w.value,
        start_date: M.value,
        end_date: q.value,
        stream: a === null ? void 0 : a
      };
    }), Ue = (e, a) => ({
      page: e,
      page_size: a,
      ...ne.value,
      sort_by: oe.sort_by,
      sort_order: oe.sort_order
    }), Z = async () => {
      I == null || I.abort();
      const e = new AbortController();
      I = e, N.value = !0;
      try {
        const a = await Y.query(Ue(T.page, T.page_size), {
          signal: e.signal
        });
        e.signal.aborted || (m.value = a.items, T.total = a.total);
      } catch (a) {
        (a == null ? void 0 : a.name) !== "AbortError" && (a == null ? void 0 : a.code) !== "ERR_CANCELED" && i.showError(t("usage.failedToLoad"));
      } finally {
        I === e && (N.value = !1);
      }
    }, Re = async () => {
      const e = ++se;
      p.value = null, r.value = !0;
      try {
        const a = await Y.getStats(ne.value);
        if (e !== se) return;
        p.value = a, F.value = a.endpoints || [], $.value = [], E.value = [];
      } catch (a) {
        if (e !== se) return;
        console.error("Failed to load usage stats:", a), F.value = [], $.value = [], E.value = [];
      } finally {
        e === se && (r.value = !1);
      }
    }, Me = async () => {
      const e = ++le;
      h.value = !0;
      try {
        const a = await Y.getDashboardModels({
          ...ne.value,
          model_source: "requested"
        });
        if (e !== le) return;
        u.value = a.models || [], gt(a.models || []);
      } catch (a) {
        if (e !== le) return;
        console.error("Failed to load model stats:", a), u.value = [];
      } finally {
        e === le && (h.value = !1);
      }
    }, ve = async () => {
      const e = ++ae;
      C.value = !0;
      try {
        const a = await Y.getDashboardSnapshotV2({
          ...ne.value,
          granularity: X.value,
          include_trend: !0,
          include_model_stats: !1,
          include_group_stats: !0
        });
        if (e !== ae) return;
        S.value = a.trend || [], y.value = a.groups || [];
      } catch (a) {
        if (e !== ae) return;
        console.error("Failed to load chart data:", a), S.value = [], y.value = [];
      } finally {
        e === ae && (C.value = !1);
      }
    }, gt = (e) => {
      const a = w.value.model, l = new Set(me.value);
      e.forEach((B) => {
        B.model && l.add(B.model);
      }), a && l.add(a), me.value = Array.from(l).sort();
    }, O = () => {
      T.page = 1, Z(), Re(), Me(), ve(), zt();
    }, qe = () => {
      Z(), Re(), Me(), ve(), V.value === "errors" && G();
    }, pt = () => {
      const e = Se();
      M.value = e.start, q.value = e.end, w.value = {
        start_date: e.start,
        end_date: e.end,
        request_type: void 0,
        billing_type: null,
        billing_mode: null
      }, X.value = ce(e.start, e.end), O(), V.value === "errors" && (U.value = { model: "", category: "", api_key_id: null, status_code: null }, Q());
    }, mt = (e) => {
      M.value = e.startDate, q.value = e.endDate, w.value.start_date = e.startDate, w.value.end_date = e.endDate, X.value = ce(e.startDate, e.endDate), O();
    }, vt = (e) => {
      T.page = e, Z();
    }, _t = (e) => {
      T.page_size = e, T.page = 1, Z();
    }, yt = (e, a) => {
      oe.sort_by = e, oe.sort_order = a, T.page = 1, Z();
    }, Fe = () => {
      i.showError(t("usage.ipGeo.batchFailed"));
    }, ft = (e) => {
      const a = fa(e);
      return a === "cyber" ? "Cyber" : a === "live" ? "Live" : a === "ws_v2" ? "WS" : a === "stream" ? "Stream" : a === "sync" ? "Sync" : "Unknown";
    }, bt = (e) => ba(e), ze = (e) => {
      if (e == null) return "";
      const a = String(e), l = a.replace(/"/g, '""');
      return /^[=+\-@\t\r]/.test(a) ? `"'${l}"` : /[,"\n\r]/.test(a) ? `"${l}"` : a;
    }, kt = async () => {
      if (T.total === 0) {
        i.showWarning(t("usage.noDataToExport"));
        return;
      }
      K.value = !0, i.showInfo(t("usage.preparingExport"));
      try {
        const e = [], l = Math.ceil(T.total / 100), B = Ue(1, 100), Pt = M.value, Nt = q.value;
        for (let f = 1; f <= l; f++) {
          const ie = await Y.query({ ...B, page: f });
          e.push(...ie.items);
        }
        if (e.length === 0) {
          i.showWarning(t("usage.noDataToExport"));
          return;
        }
        const Kt = [
          "Time",
          "API Key Name",
          "Model",
          "Reasoning Effort",
          "Inbound Endpoint",
          "IP Address",
          "Type",
          "Billing Mode",
          "Input Tokens",
          "Output Tokens",
          "Cache Read Tokens",
          "Cache Creation Tokens",
          "Rate Multiplier",
          "Billed Cost",
          "Original Cost",
          "First Token (ms)",
          "Duration (ms)"
        ], Lt = e.map((f) => {
          var ie;
          return [
            f.created_at,
            ((ie = f.api_key) == null ? void 0 : ie.name) || "",
            f.model,
            ea(f.reasoning_effort),
            f.inbound_endpoint || "",
            f.ip_address || "",
            ft(f),
            ya(bt(f), t),
            f.input_tokens,
            f.output_tokens,
            f.cache_read_tokens,
            f.cache_creation_tokens,
            f.rate_multiplier,
            f.actual_cost.toFixed(8),
            f.total_cost.toFixed(8),
            f.first_token_ms ?? "",
            f.duration_ms ?? ""
          ].map(ze);
        }), Gt = [
          Kt.map(ze).join(","),
          ...Lt.map((f) => f.join(","))
        ].join(`
`), jt = new Blob(["\uFEFF" + Gt], { type: "text/csv;charset=utf-8;" }), Le = window.URL.createObjectURL(jt), ye = document.createElement("a");
        ye.href = Le, ye.download = `usage_${Pt}_to_${Nt}.csv`, ye.click(), window.URL.revokeObjectURL(Le), i.showSuccess(t("usage.exportSuccess"));
      } catch (e) {
        console.error("CSV Export failed:", e), i.showError(t("usage.exportFailed"));
      } finally {
        K.value = !1;
      }
    }, Be = ["created_at"], Ie = ["user_agent"], Oe = b(() => [
      { key: "api_key", label: t("usage.apiKeyFilter"), sortable: !1 },
      { key: "model", label: t("usage.model"), sortable: !0 },
      { key: "reasoning_effort", label: t("usage.reasoningEffort"), sortable: !1 },
      { key: "endpoint", label: t("usage.endpoint"), sortable: !1 },
      { key: "ip_address", label: "IP", sortable: !1 },
      { key: "group", label: t("admin.usage.group"), sortable: !1 },
      { key: "stream", label: t("usage.type"), sortable: !1 },
      { key: "billing_mode", label: t("admin.usage.billingMode"), sortable: !1 },
      { key: "tokens", label: t("usage.tokens"), sortable: !1 },
      { key: "cost", label: t("usage.cost"), sortable: !1 },
      { key: "latency", label: t("usage.latency"), sortable: !1 },
      { key: "created_at", label: t("usage.time"), sortable: !0 },
      { key: "user_agent", label: t("usage.userAgent"), sortable: !1 }
    ]), A = ue(/* @__PURE__ */ new Set()), ht = b(() => Oe.value.filter((e) => !Be.includes(e.key))), xt = b(
      () => Oe.value.filter((e) => Be.includes(e.key) || !A.has(e.key))
    ), wt = (e) => !A.has(e), St = (e) => {
      A.has(e) ? A.delete(e) : A.add(e), localStorage.setItem(Ye, JSON.stringify([...A]));
    }, Ct = () => {
      try {
        const e = localStorage.getItem(Ye);
        (e ? JSON.parse(e) : Ie).forEach((l) => A.add(l));
      } catch {
        Ie.forEach((e) => A.add(e));
      }
    }, Ae = ["status", "created_at"], Pe = ["user_agent"], Ne = b(() => [
      { key: "key_name", label: t("usage.errors.keyName") },
      { key: "model", label: t("usage.errors.model") },
      { key: "endpoint", label: t("usage.errors.endpoint") },
      { key: "client_ip", label: "IP" },
      { key: "group", label: t("admin.usage.group") },
      { key: "type", label: t("usage.type") },
      { key: "platform", label: t("usage.errors.platform") },
      { key: "category", label: t("usage.errors.category") },
      { key: "status", label: t("usage.errors.status") },
      { key: "message", label: t("usage.errors.message") },
      { key: "created_at", label: t("usage.errors.time") },
      { key: "user_agent", label: t("usage.userAgent") }
    ]), P = ue(/* @__PURE__ */ new Set()), $t = b(
      () => Ne.value.filter((e) => !Ae.includes(e.key))
    ), Et = b(
      () => Ne.value.filter((e) => Ae.includes(e.key) || !P.has(e.key)).map((e) => e.key)
    ), Vt = (e) => !P.has(e), Tt = (e) => {
      P.has(e) ? P.delete(e) : P.add(e), localStorage.setItem(Je, JSON.stringify([...P]));
    }, Dt = () => {
      try {
        const e = localStorage.getItem(Je);
        (e ? JSON.parse(e) : Pe).forEach((l) => P.add(l));
      } catch {
        Pe.forEach((e) => P.add(e));
      }
    }, Ut = b(
      () => V.value === "errors" ? $t.value : ht.value
    ), Rt = (e) => V.value === "errors" ? Vt(e) : wt(e), Mt = (e) => {
      V.value === "errors" ? Tt(e) : St(e);
    }, re = c(!1), _e = c(null), Ke = (e) => {
      _e.value && !_e.value.contains(e.target) && (re.value = !1);
    }, qt = async () => {
      const e = await He.list(1, 100), a = [...e.items];
      for (let l = 2; l <= e.pages && a.length > 0; l++) {
        const B = await He.list(l, 100);
        if (B.items.length === 0) break;
        a.push(...B.items);
      }
      return a;
    }, Ft = async () => {
      try {
        const [e, a] = await Promise.all([
          qt(),
          Ka.getAvailable()
        ]);
        pe.value = e, De.value = a;
      } catch (e) {
        console.error("Failed to load usage filter options:", e);
      }
    }, zt = () => {
      L.value = 1, V.value === "errors" ? G() : (++H, W.value = !1, j.value = [], te.value = 0);
    }, G = async () => {
      const e = ++H;
      W.value = !0;
      try {
        const a = await Y.listMyErrorRequests({
          page: L.value,
          page_size: de.value,
          start_date: M.value,
          end_date: q.value,
          model: (U.value.model ?? "").trim() || void 0,
          category: U.value.category || void 0,
          api_key_id: U.value.api_key_id ?? void 0,
          status_code: U.value.status_code ?? void 0,
          sort_by: he.value,
          sort_order: xe.value
        });
        if (e !== H) return;
        j.value = a.items, te.value = a.total;
      } catch (a) {
        if (e !== H) return;
        j.value = [], te.value = 0, console.error("[UsageView] loadErrors failed:", a), i.showError(t("usage.errors.failedToLoad"));
      } finally {
        e === H && (W.value = !1);
      }
    }, Bt = (e, a) => {
      he.value = e, xe.value = a, L.value = 1, G();
    }, It = (e) => {
      L.value = e, G();
    }, Ot = (e) => {
      de.value = e, L.value = 1, G();
    }, At = () => {
      V.value = "errors", j.value.length === 0 && G();
    };
    return Jt(() => {
      Ct(), Dt(), document.addEventListener("click", Ke), Ft(), qe();
    }), Wt(() => {
      ++H, I == null || I.abort(), document.removeEventListener("click", Ke);
    }), We(ge, () => {
    }), (e, a) => (g(), v("div", Ls, [
      p.value ? (g(), J(da, {
        key: 0,
        stats: p.value,
        "show-account-cost": !1,
        "strike-standard-cost": !0
      }, null, 8, ["stats"])) : (g(), v("p", Gs, n(r.value ? d(t)("common.loading") : d(t)("usage.statsUnavailable")), 1)),
      s("div", js, [
        s("div", Hs, [
          s("div", Ys, [
            s("div", Js, [
              s("span", Ws, n(d(t)("admin.dashboard.timeRange")) + ":", 1),
              k(ca, {
                "start-date": M.value,
                "onUpdate:startDate": a[0] || (a[0] = (l) => M.value = l),
                "end-date": q.value,
                "onUpdate:endDate": a[1] || (a[1] = (l) => q.value = l),
                onChange: mt
              }, null, 8, ["start-date", "end-date"])
            ]),
            s("div", Qs, [
              s("span", Xs, n(d(t)("admin.dashboard.granularity")) + ":", 1),
              s("div", Zs, [
                k(z, {
                  modelValue: X.value,
                  "onUpdate:modelValue": a[2] || (a[2] = (l) => X.value = l),
                  options: ot.value,
                  onChange: ve
                }, null, 8, ["modelValue", "options"])
              ])
            ])
          ])
        ]),
        s("div", el, [
          k(ga, {
            metric: $e.value,
            "onUpdate:metric": a[3] || (a[3] = (l) => $e.value = l),
            "model-stats": u.value,
            loading: h.value,
            "show-source-toggle": !1,
            "show-metric-toggle": !0,
            "enable-breakdown": !1,
            "show-account-cost": !1,
            "start-date": M.value,
            "end-date": q.value
          }, null, 8, ["metric", "model-stats", "loading", "start-date", "end-date"]),
          k(pa, {
            metric: Ee.value,
            "onUpdate:metric": a[4] || (a[4] = (l) => Ee.value = l),
            "group-stats": y.value,
            loading: C.value,
            "show-metric-toggle": !0,
            "enable-breakdown": !1,
            "show-account-cost": !1,
            "start-date": M.value,
            "end-date": q.value
          }, null, 8, ["metric", "group-stats", "loading", "start-date", "end-date"])
        ]),
        s("div", tl, [
          k(ma, {
            source: ge.value,
            "onUpdate:source": a[5] || (a[5] = (l) => ge.value = l),
            metric: Ve.value,
            "onUpdate:metric": a[6] || (a[6] = (l) => Ve.value = l),
            "endpoint-stats": F.value,
            "upstream-endpoint-stats": $.value,
            "endpoint-path-stats": E.value,
            loading: r.value,
            "show-source-toggle": !1,
            "show-metric-toggle": !0,
            "enable-breakdown": !1,
            "show-account-cost": !1,
            title: d(t)("usage.endpointDistribution"),
            "start-date": M.value,
            "end-date": q.value
          }, null, 8, ["source", "metric", "endpoint-stats", "upstream-endpoint-stats", "endpoint-path-stats", "loading", "title", "start-date", "end-date"]),
          k(va, {
            "trend-data": S.value,
            loading: C.value
          }, null, 8, ["trend-data", "loading"])
        ])
      ]),
      s("div", al, [
        s("div", sl, [
          V.value === "errors" ? (g(), v("div", ll, [
            s("div", ol, [
              s("label", nl, n(d(t)("usage.errors.keyName")), 1),
              k(z, {
                modelValue: U.value.api_key_id,
                "onUpdate:modelValue": a[7] || (a[7] = (l) => U.value.api_key_id = l),
                options: et.value,
                onChange: Q
              }, null, 8, ["modelValue", "options"])
            ]),
            s("div", rl, [
              s("label", il, n(d(t)("usage.errors.model")), 1),
              k(z, {
                modelValue: U.value.model,
                "onUpdate:modelValue": a[8] || (a[8] = (l) => U.value.model = l),
                options: tt.value,
                searchable: "",
                creatable: "",
                clearable: "",
                placeholder: d(t)("usage.errors.modelPlaceholder"),
                onChange: Q
              }, null, 8, ["modelValue", "options", "placeholder"])
            ]),
            s("div", ul, [
              s("label", dl, n(d(t)("usage.errors.category")), 1),
              k(z, {
                modelValue: U.value.category,
                "onUpdate:modelValue": a[9] || (a[9] = (l) => U.value.category = l),
                options: st.value,
                onChange: Q
              }, null, 8, ["modelValue", "options"])
            ]),
            s("div", cl, [
              s("label", gl, n(d(t)("usage.errors.status")), 1),
              k(z, {
                modelValue: U.value.status_code,
                "onUpdate:modelValue": a[10] || (a[10] = (l) => U.value.status_code = l),
                options: lt.value,
                onChange: Q
              }, null, 8, ["modelValue", "options"])
            ])
          ])) : (g(), v("div", pl, [
            s("div", ml, [
              s("label", vl, n(d(t)("usage.apiKeyFilter")), 1),
              k(z, {
                modelValue: w.value.api_key_id,
                "onUpdate:modelValue": a[11] || (a[11] = (l) => w.value.api_key_id = l),
                options: ut.value,
                onChange: O
              }, null, 8, ["modelValue", "options"])
            ]),
            s("div", _l, [
              s("label", yl, n(d(t)("usage.model")), 1),
              k(z, {
                modelValue: w.value.model,
                "onUpdate:modelValue": a[12] || (a[12] = (l) => w.value.model = l),
                options: ct.value,
                searchable: "",
                onChange: O
              }, null, 8, ["modelValue", "options"])
            ]),
            s("div", fl, [
              s("label", bl, n(d(t)("admin.usage.group")), 1),
              k(z, {
                modelValue: w.value.group_id,
                "onUpdate:modelValue": a[13] || (a[13] = (l) => w.value.group_id = l),
                options: dt.value,
                searchable: "",
                onChange: O
              }, null, 8, ["modelValue", "options"])
            ]),
            s("div", kl, [
              s("label", hl, n(d(t)("usage.type")), 1),
              k(z, {
                modelValue: w.value.request_type,
                "onUpdate:modelValue": a[14] || (a[14] = (l) => w.value.request_type = l),
                options: nt.value,
                onChange: O
              }, null, 8, ["modelValue", "options"])
            ]),
            _.value ? (g(), v("div", xl, [
              s("label", wl, n(d(t)("admin.usage.billingType")), 1),
              k(z, {
                modelValue: w.value.billing_type,
                "onUpdate:modelValue": a[15] || (a[15] = (l) => w.value.billing_type = l),
                options: rt.value,
                onChange: O
              }, null, 8, ["modelValue", "options"])
            ])) : R("", !0),
            s("div", Sl, [
              s("label", Cl, n(d(t)("admin.usage.billingMode")), 1),
              k(z, {
                modelValue: w.value.billing_mode,
                "onUpdate:modelValue": a[16] || (a[16] = (l) => w.value.billing_mode = l),
                options: it.value,
                onChange: O
              }, null, 8, ["modelValue", "options"])
            ])
          ])),
          s("div", $l, [
            s("button", {
              type: "button",
              onClick: qe,
              disabled: V.value === "errors" ? W.value : N.value,
              class: "btn btn-secondary"
            }, n(d(t)("common.refresh")), 9, El),
            s("button", {
              type: "button",
              onClick: pt,
              class: "btn btn-secondary"
            }, n(d(t)("common.reset")), 1),
            s("div", {
              class: "relative",
              ref_key: "columnDropdownRef",
              ref: _e
            }, [
              s("button", {
                type: "button",
                onClick: a[17] || (a[17] = (l) => re.value = !re.value),
                class: "btn btn-secondary px-2 md:px-3",
                title: d(t)("admin.users.columnSettings")
              }, [
                k(je, {
                  name: "grid",
                  size: "sm"
                }),
                s("span", Tl, n(d(t)("admin.users.columnSettings")), 1)
              ], 8, Vl),
              re.value ? (g(), v("div", Dl, [
                (g(!0), v(Ge, null, Qt(Ut.value, (l) => (g(), v("button", {
                  key: l.key,
                  type: "button",
                  onClick: (B) => Mt(l.key),
                  class: "flex w-full items-center justify-between px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700"
                }, [
                  s("span", null, n(l.label), 1),
                  Rt(l.key) ? (g(), J(je, {
                    key: 0,
                    name: "check",
                    size: "sm",
                    class: "text-primary-500"
                  })) : R("", !0)
                ], 8, Ul))), 128))
              ])) : R("", !0)
            ], 512),
            V.value !== "errors" ? (g(), v("button", {
              key: 0,
              type: "button",
              onClick: kt,
              disabled: K.value,
              class: "btn btn-primary"
            }, n(K.value ? d(t)("usage.exporting") : d(t)("usage.exportCsv")), 9, Rl)) : R("", !0)
          ])
        ])
      ]),
      Te.value ? (g(), v("div", Ml, [
        s("button", {
          class: ee(["tab", { "tab-active": V.value === "usage" }]),
          onClick: a[18] || (a[18] = (l) => V.value = "usage")
        }, n(d(t)("usage.tabs.usage")), 3),
        s("button", {
          class: ee(["tab", { "tab-active": V.value === "errors" }]),
          onClick: At
        }, n(d(t)("usage.tabs.errors")), 3)
      ])) : R("", !0),
      V.value === "usage" ? (g(), v(Ge, { key: 3 }, [
        k(_a, {
          data: m.value,
          loading: N.value,
          columns: xt.value,
          "server-side-sort": !0,
          "show-account-billing": !1,
          "show-upstream-endpoint": !1,
          "default-sort-key": "created_at",
          "default-sort-order": "desc",
          onSort: yt,
          onIpGeoBatchFailed: Fe
        }, null, 8, ["data", "loading", "columns"]),
        T.total > 0 ? (g(), J(Xe, {
          key: 0,
          page: T.page,
          total: T.total,
          "page-size": T.page_size,
          "onUpdate:page": vt,
          "onUpdate:pageSize": _t
        }, null, 8, ["page", "total", "page-size"])) : R("", !0)
      ], 64)) : Te.value ? (g(), J(Ps, {
        key: 4,
        rows: j.value,
        total: te.value,
        loading: W.value,
        page: L.value,
        "page-size": de.value,
        "visible-column-keys": Et.value,
        onSort: Bt,
        "onUpdate:page": It,
        "onUpdate:pageSize": Ot,
        onIpGeoBatchFailed: Fe
      }, null, 8, ["rows", "total", "loading", "page", "page-size", "visible-column-keys"])) : R("", !0)
    ]));
  }
});
export {
  Bl as default
};
