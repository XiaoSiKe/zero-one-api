import { D as m, W as ue, r as k, l as E, d as ie, u as le, c as p, n as ke, t as u, m as f, X as xe, o as we, Y as Se, b as a, F as Te, e as y, g as T, i as Ae, C as Ee, Z as Ie } from "./consolePage-BOXbRPue.js";
const D = {
  /** Get payment configuration (enabled types, limits, etc.) */
  getConfig() {
    return m.get("/payment/config");
  },
  /** Get available subscription plans */
  getPlans() {
    return m.get("/payment/plans");
  },
  /** Get all checkout page data in a single call */
  getCheckoutInfo() {
    return m.get("/payment/checkout-info");
  },
  /** Get payment method limits and fee rates */
  getLimits() {
    return m.get("/payment/limits");
  },
  /** Create a new payment order */
  createOrder(r) {
    return m.post("/payment/orders", r);
  },
  /** Get current user's orders */
  getMyOrders(r) {
    return m.get("/payment/orders/my", { params: r });
  },
  /** Get a specific order by ID */
  getOrder(r) {
    return m.get(`/payment/orders/${r}`);
  },
  /** Cancel a pending order */
  cancelOrder(r) {
    return m.post(`/payment/orders/${r}/cancel`);
  },
  /** Verify order payment status with upstream provider */
  verifyOrder(r) {
    return m.post("/payment/orders/verify", { out_trade_no: r });
  },
  /** Legacy-compatible public order lookup by out_trade_no */
  verifyOrderPublic(r) {
    return m.post("/payment/public/orders/verify", { out_trade_no: r });
  },
  /** Resolve an order from a signed resume token without auth */
  resolveOrderPublicByResumeToken(r) {
    return m.post("/payment/public/orders/resolve", { resume_token: r });
  },
  /** Request a refund for a completed order */
  requestRefund(r, o) {
    return m.post(`/payment/orders/${r}/refund-request`, o);
  },
  /** Get provider instance IDs that allow user refund */
  getRefundEligibleProviders() {
    return m.get("/payment/orders/refund-eligible-providers");
  }
};
async function Ne() {
  return (await m.get("/subscriptions")).data;
}
async function Re() {
  return (await m.get("/subscriptions/active")).data;
}
async function Ce() {
  return (await m.get("/subscriptions/progress")).data;
}
async function Pe() {
  return (await m.get("/subscriptions/summary")).data;
}
async function De(r) {
  return (await m.get(
    `/subscriptions/${r}/progress`
  )).data;
}
const Fe = {
  getMySubscriptions: Ne,
  getActiveSubscriptions: Re,
  getSubscriptionsProgress: Ce,
  getSubscriptionSummary: Pe,
  getSubscriptionProgress: De
}, ze = 6e4;
let B = 0;
const Me = ue("subscriptions", () => {
  const r = k([]), o = k(!1), t = k(!1), i = k(null);
  let l = null, g = null;
  const b = E(() => r.value.length > 0);
  async function N(c = !1) {
    const x = Date.now();
    if (!c && t.value && i.value && x - i.value < ze)
      return r.value;
    if (l && !c)
      return l;
    const A = ++B;
    o.value = !0;
    const v = Fe.getActiveSubscriptions().then((I) => (A === B && (r.value = I, t.value = !0, i.value = Date.now()), I)).catch((I) => {
      throw console.error("Failed to fetch active subscriptions:", I), I;
    }).finally(() => {
      l === v && (o.value = !1, l = null);
    });
    return l = v, l;
  }
  function s() {
    g || (g = setInterval(() => {
      N(!0).catch((c) => {
        console.error("Subscription polling failed:", c);
      });
    }, 300 * 1e3));
  }
  function R() {
    g && (clearInterval(g), g = null);
  }
  function C() {
    B++, l = null, o.value = !1, r.value = [], t.value = !1, i.value = null, R();
  }
  function h() {
    i.value = null;
  }
  return {
    // State
    activeSubscriptions: r,
    loading: o,
    hasActiveSubscriptions: b,
    // Actions
    fetchActiveSubscriptions: N,
    startPolling: s,
    stopPolling: R,
    clear: C,
    invalidateCache: h
  };
}), Oe = ue("payment", () => {
  const r = k(null), o = k(null), t = k([]), i = k(!1), l = k(!1);
  let g = null;
  async function b(c = !1) {
    return l.value && !c ? r.value : g || (g = N(), g);
  }
  async function N() {
    i.value = !0;
    try {
      const c = await D.getConfig();
      return r.value = c.data, l.value = !0, r.value;
    } catch (c) {
      return console.error("[payment] Failed to fetch config:", c), null;
    } finally {
      i.value = !1, g = null;
    }
  }
  async function s() {
    try {
      const c = await D.getPlans();
      return t.value = (c.data || []).map((x) => ({
        ...x,
        features: typeof x.features == "string" ? x.features.split(`
`).map((A) => A.trim()).filter(Boolean) : x.features || []
      })), t.value;
    } catch (c) {
      return console.error("[payment] Failed to fetch plans:", c), [];
    }
  }
  async function R(c) {
    return (await D.createOrder(c)).data;
  }
  async function C(c) {
    var x;
    try {
      const v = (await D.getOrder(c)).data;
      return ((x = o.value) == null ? void 0 : x.id) === c && (o.value = v), v;
    } catch (A) {
      return console.error("[payment] Failed to poll order status:", A), null;
    }
  }
  function h() {
    o.value = null;
  }
  return {
    config: r,
    currentOrder: o,
    plans: t,
    configLoading: i,
    configLoaded: l,
    fetchConfig: b,
    fetchPlans: s,
    createOrder: R,
    pollOrderStatus: C,
    clearCurrentOrder: h
  };
}), Le = /* @__PURE__ */ ie({
  __name: "OrderStatusBadge",
  props: {
    status: {}
  },
  setup(r) {
    const o = r, { t } = le(), i = {
      PENDING: { key: "payment.status.pending", class: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900/30 dark:text-zo-alert-400" },
      PAID: { key: "payment.status.paid", class: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
      RECHARGING: { key: "payment.status.recharging", class: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
      COMPLETED: { key: "payment.status.completed", class: "bg-zo-signal-100 text-zo-signal-800 dark:bg-zo-signal-900/30 dark:text-zo-signal-400" },
      EXPIRED: { key: "payment.status.expired", class: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400" },
      CANCELLED: { key: "payment.status.cancelled", class: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400" },
      FAILED: { key: "payment.status.failed", class: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" },
      REFUND_REQUESTED: { key: "payment.status.refund_requested", class: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900/30 dark:text-zo-alert-400" },
      REFUNDING: { key: "payment.status.refunding", class: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900/30 dark:text-zo-alert-400" },
      REFUND_PENDING: { key: "payment.status.refund_pending", class: "bg-zo-alert-100 text-zo-alert-800 dark:bg-zo-alert-900/30 dark:text-zo-alert-400" },
      REFUNDED: { key: "payment.status.refunded", class: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400" },
      PARTIALLY_REFUNDED: { key: "payment.status.partially_refunded", class: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400" },
      REFUND_FAILED: { key: "payment.status.refund_failed", class: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" }
    }, l = E(() => {
      const b = i[o.status];
      return b ? t(b.key) : o.status;
    }), g = E(() => {
      const b = i[o.status];
      return (b == null ? void 0 : b.class) ?? "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
    });
    return (b, N) => (f(), p("span", {
      class: ke(["inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", g.value])
    }, u(l.value), 3));
  }
}), L = "payment.recovery.current", Ue = {
  alipay: "alipay",
  alipay_direct: "alipay",
  wxpay: "wxpay",
  wxpay_direct: "wxpay",
  stripe: "stripe",
  airwallex: "airwallex"
};
function je(r) {
  return Ue[r.trim()] ?? "";
}
function Ge(r, o = L) {
  r.removeItem(o);
}
function Y(r, o = {}) {
  if (!r) return null;
  try {
    const t = JSON.parse(r);
    if (typeof t.orderId != "number" || typeof t.amount != "number" || typeof t.qrCode != "string" || typeof t.expiresAt != "string" || typeof t.paymentType != "string" || typeof t.payUrl != "string" || t.outTradeNo != null && typeof t.outTradeNo != "string" || typeof t.clientSecret != "string" || t.intentId != null && typeof t.intentId != "string" || t.currency != null && typeof t.currency != "string" || t.countryCode != null && typeof t.countryCode != "string" || t.paymentEnv != null && typeof t.paymentEnv != "string" || typeof t.payAmount != "number" || typeof t.paymentMode != "string" || typeof t.resumeToken != "string" || t.alipayMobilePrecreateDeepLink != null && typeof t.alipayMobilePrecreateDeepLink != "boolean" || typeof t.createdAt != "number")
      return null;
    const i = o.now ?? Date.now(), l = Date.parse(t.expiresAt);
    return Number.isFinite(l) && l <= i || o.resumeToken && t.resumeToken !== o.resumeToken ? null : {
      orderId: t.orderId,
      amount: t.amount,
      qrCode: t.qrCode,
      expiresAt: t.expiresAt,
      paymentType: t.paymentType,
      payUrl: t.payUrl,
      outTradeNo: t.outTradeNo || "",
      clientSecret: t.clientSecret,
      intentId: t.intentId || "",
      currency: t.currency || "",
      countryCode: t.countryCode || "",
      paymentEnv: t.paymentEnv || "",
      payAmount: t.payAmount,
      orderType: t.orderType === "subscription" ? "subscription" : "balance",
      paymentMode: t.paymentMode,
      resumeToken: t.resumeToken,
      alipayMobilePrecreateDeepLink: t.alipayMobilePrecreateDeepLink === !0,
      createdAt: t.createdAt
    };
  } catch {
    return null;
  }
}
const $e = "CNY";
function H(r) {
  const o = String(r || "").trim().toUpperCase();
  return /^[A-Z]{3}$/.test(o) ? o : $e;
}
function qe(r) {
  try {
    return new Intl.NumberFormat(void 0, {
      style: "currency",
      currency: r
    }).resolvedOptions().maximumFractionDigits ?? 2;
  } catch {
    return 2;
  }
}
function Be(r, o, t) {
  const i = H(o), l = qe(i);
  try {
    return new Intl.NumberFormat(t || void 0, {
      style: "currency",
      currency: i,
      currencyDisplay: "narrowSymbol",
      minimumFractionDigits: l,
      maximumFractionDigits: l
    }).format(Number.isFinite(r) ? r : 0);
  } catch {
    return `${i} ${(Number.isFinite(r) ? r : 0).toFixed(l)}`;
  }
}
const Ye = {
  wechat: "wxpay",
  wechat_pay: "wxpay"
};
function ce(r) {
  const o = r.trim().toLowerCase(), t = je(o);
  return t || (Ye[o] ?? o);
}
function oe(r) {
  return `payment.methods.${ce(r)}`;
}
const He = { class: "flex min-h-screen items-center justify-center bg-gray-50 px-4 dark:bg-dark-900" }, Ve = { class: "w-full max-w-md space-y-6" }, Xe = {
  key: 0,
  class: "flex items-center justify-center py-20"
}, Ke = { class: "text-center" }, Qe = {
  key: 0,
  class: "mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-zo-signal-100 dark:bg-zo-signal-900/30"
}, We = {
  key: 1,
  class: "mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-zo-alert-100 dark:bg-zo-alert-900/30"
}, Ze = {
  key: 2,
  class: "mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30"
}, Je = { class: "mt-4 text-2xl font-bold text-gray-900 dark:text-white" }, et = {
  key: 3,
  class: "mt-2 text-sm text-gray-500 dark:text-gray-400"
}, tt = {
  key: 0,
  class: "rounded-xl bg-white p-5 shadow-sm dark:bg-dark-800"
}, rt = { class: "space-y-3 text-sm" }, nt = {
  key: 0,
  class: "flex justify-between"
}, st = { class: "text-gray-500 dark:text-gray-400" }, at = { class: "font-medium text-gray-900 dark:text-white" }, ot = {
  key: 1,
  class: "flex justify-between"
}, ut = { class: "text-gray-500 dark:text-gray-400" }, it = { class: "font-medium text-gray-900 dark:text-white" }, lt = {
  key: 2,
  class: "flex justify-between"
}, ct = { class: "text-gray-500 dark:text-gray-400" }, dt = { class: "font-medium text-gray-900 dark:text-white" }, yt = {
  key: 3,
  class: "flex justify-between"
}, pt = { class: "text-gray-500 dark:text-gray-400" }, ft = { class: "font-medium text-gray-900 dark:text-white" }, mt = {
  key: 4,
  class: "flex justify-between"
}, gt = { class: "text-gray-500 dark:text-gray-400" }, vt = { class: "font-bold text-primary-600 dark:text-primary-400" }, _t = {
  key: 5,
  class: "flex justify-between"
}, bt = { class: "text-gray-500 dark:text-gray-400" }, ht = { class: "font-medium text-amber-600 dark:text-amber-400" }, kt = {
  key: 6,
  class: "flex justify-between"
}, xt = { class: "text-gray-500 dark:text-gray-400" }, wt = { class: "font-medium text-gray-900 dark:text-white" }, St = {
  key: 7,
  class: "flex justify-between"
}, Tt = { class: "text-gray-500 dark:text-gray-400" }, At = { class: "font-medium text-gray-900 dark:text-white" }, Et = { class: "flex justify-between" }, It = { class: "text-gray-500 dark:text-gray-400" }, Nt = {
  key: 1,
  class: "rounded-xl bg-white p-5 shadow-sm dark:bg-dark-800"
}, Rt = { class: "space-y-3 text-sm" }, Ct = {
  key: 0,
  class: "flex justify-between"
}, Pt = { class: "text-gray-500 dark:text-gray-400" }, Dt = { class: "font-medium text-gray-900 dark:text-white" }, Ft = {
  key: 1,
  class: "flex justify-between"
}, zt = { class: "text-gray-500 dark:text-gray-400" }, Mt = { class: "font-medium text-gray-900 dark:text-white" }, Ot = {
  key: 2,
  class: "flex justify-between"
}, Lt = { class: "text-gray-500 dark:text-gray-400" }, Ut = { class: "font-medium text-gray-900 dark:text-white" }, jt = { class: "flex gap-3" }, Gt = 2e3, $t = 15, Bt = /* @__PURE__ */ ie({
  __name: "PaymentResultView",
  setup(r) {
    const o = le(), { t } = o, i = Ee(), l = Ie(), g = Oe(), b = xe(), N = Me(), s = k(null), R = k(!0), C = k("CNY"), h = k(null), c = /* @__PURE__ */ new Set(["COMPLETED", "PAID", "RECHARGING"]), x = /* @__PURE__ */ new Set(["PENDING", "CREATED", "WAITING", "PROCESSING"]);
    let A = null, v = !1, I = !1, U;
    const V = k(0), X = E(() => {
      if (!P(s.value)) return 0;
      const e = Number(s.value.fee_rate) || 0;
      return e <= 0 ? s.value.pay_amount ?? 0 : Math.round(s.value.pay_amount / (1 + e / 100) * 100) / 100;
    }), de = E(() => !P(s.value) || (Number(s.value.fee_rate) || 0) <= 0 ? 0 : Math.round((s.value.pay_amount - X.value) * 100) / 100), ye = E(() => {
      const e = o.locale;
      if (typeof e == "string") return e;
      if (e && typeof e == "object" && "value" in e)
        return String(e.value || "");
    }), K = E(() => {
      var e;
      return ve((e = s.value) == null ? void 0 : e.status);
    }), j = E(() => {
      var e;
      return W((e = s.value) == null ? void 0 : e.status);
    }), pe = E(() => K.value ? t("payment.result.success") : j.value ? t("payment.result.processing") : t("payment.result.failed"));
    function Q(e) {
      return ce(e || "") || e || "";
    }
    function F(e) {
      return Be(e, C.value, ye.value);
    }
    function M(e) {
      s.value = e, e && "currency" in e && e.currency && (C.value = H(e.currency)), fe(e);
    }
    function fe(e) {
      if (!(!e || I || z(e.status) !== "COMPLETED")) {
        if (I = !0, "order_type" in e && e.order_type === "subscription") {
          b.isAuthenticated && N.fetchActiveSubscriptions(!0).catch(() => {
          });
          return;
        }
        "order_type" in e && e.order_type !== "balance" || b.refreshUser().catch(() => {
        });
      }
    }
    function G(e) {
      return !!e && "id" in e && typeof e.id == "number";
    }
    function P(e) {
      return !!e && "pay_amount" in e && typeof e.pay_amount == "number" && "amount" in e && typeof e.amount == "number";
    }
    function $(e) {
      const n = e == null ? void 0 : e.bonus_amount;
      return typeof n == "number" && Number.isFinite(n) && n > 0 ? n : 0;
    }
    function me(e) {
      return !!e && "payment_type" in e && typeof e.payment_type == "string" && e.payment_type.trim() !== "";
    }
    function z(e) {
      return String(e || "").trim().toUpperCase();
    }
    function ge(e) {
      return z(e);
    }
    function ve(e) {
      return c.has(z(e));
    }
    function W(e) {
      return x.has(z(e));
    }
    function _e(e) {
      const n = z(e);
      return x.has(n) || n === "PAID" || n === "RECHARGING";
    }
    function O(e) {
      const n = i.query[e];
      return Array.isArray(n) ? typeof n[0] == "string" ? n[0] : "" : typeof n == "string" ? n : "";
    }
    function be(e) {
      if (typeof window > "u")
        return null;
      const n = window.localStorage.getItem(L);
      if (!n)
        return null;
      if (e.resumeToken)
        return Y(n, {
          resumeToken: e.resumeToken
        });
      if (!e.routeOrderId && !e.routeOutTradeNo)
        return null;
      const d = Y(n);
      return !d || e.routeOrderId > 0 && d.orderId !== e.routeOrderId || e.routeOutTradeNo && d.outTradeNo !== e.routeOutTradeNo ? null : d;
    }
    async function Z(e) {
      try {
        return (await D.resolveOrderPublicByResumeToken(e)).data;
      } catch {
        return null;
      }
    }
    async function J(e) {
      try {
        return (await D.verifyOrder(e)).data;
      } catch {
        if (v) return null;
        try {
          return (await D.verifyOrderPublic(e)).data;
        } catch {
          return null;
        }
      }
    }
    function ee() {
      A !== null && (clearTimeout(A), A = null);
    }
    function te() {
      if (typeof window > "u" || !U) return;
      const e = Y(window.localStorage.getItem(L));
      (e == null ? void 0 : e.orderId) === U && Ge(window.localStorage, L);
    }
    function re(e) {
      e && (W(e) || te());
    }
    function ne(e) {
      var n;
      ee(), !(v || !e || !_e((n = s.value) == null ? void 0 : n.status) || V.value >= $t) && (A = setTimeout(async () => {
        V.value += 1;
        const d = await e();
        v || (d && (M(d), re(d.status)), ne(e));
      }, Gt));
    }
    return we(async () => {
      const e = O("resume_token"), n = Number(O("order_id")) || 0;
      let d = O("out_trade_no"), w = 0, q = !1;
      const S = be({
        resumeToken: e,
        routeOrderId: n,
        routeOutTradeNo: d
      });
      if (S != null && S.orderId && (w = S.orderId, U = S.orderId), S != null && S.currency && (C.value = H(S.currency)), !d && (S != null && S.outTradeNo) && (d = S.outTradeNo), e) {
        const _ = await Z(e);
        if (v) return;
        _ ? (M(_), w || (w = G(_) ? _.id : 0)) : n > 0 ? (q = !0, w = n) : q = !0;
      } else n > 0 && (w = n);
      const se = O("trade_status").trim() !== "", ae = d !== "" && (se || n > 0 || w > 0);
      if (!s.value && w && (!e || n > 0))
        try {
          const _ = await g.pollOrderStatus(w);
          if (v) return;
          M(_);
        } catch {
          if (v) return;
        }
      if (!s.value && ae && (!e || q)) {
        const _ = await J(d);
        if (v) return;
        _ && (M(_), w || (w = G(_) ? _.id : 0));
      }
      !s.value && !w && d && se && (h.value = {
        outTradeNo: d,
        money: String(i.query.money || ""),
        type: String(i.query.type || ""),
        tradeStatus: String(i.query.trade_status || "")
      });
      const he = async () => {
        if (e) {
          const _ = await Z(e);
          if (v) return null;
          if (_)
            return _;
        }
        if (w)
          try {
            return await g.pollOrderStatus(w);
          } catch {
            if (v) return null;
          }
        return ae ? await J(d) : null;
      };
      s.value ? (re(s.value.status), ne(he)) : h.value && te(), R.value = !1;
    }), Se(() => {
      v = !0, ee();
    }), (e, n) => (f(), p("div", He, [
      a("div", Ve, [
        R.value ? (f(), p("div", Xe, [...n[2] || (n[2] = [
          a("div", { class: "h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" }, null, -1)
        ])])) : (f(), p(Te, { key: 1 }, [
          a("div", Ke, [
            K.value ? (f(), p("div", Qe, [...n[3] || (n[3] = [
              a("svg", {
                class: "h-10 w-10 text-zo-signal-500",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                a("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  d: "M5 13l4 4L19 7"
                })
              ], -1)
            ])])) : j.value ? (f(), p("div", We, [...n[4] || (n[4] = [
              a("div", { class: "h-10 w-10 animate-spin rounded-full border-4 border-zo-alert-500 border-t-transparent" }, null, -1)
            ])])) : (f(), p("div", Ze, [...n[5] || (n[5] = [
              a("svg", {
                class: "h-10 w-10 text-red-500",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                a("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  d: "M6 18L18 6M6 6l12 12"
                })
              ], -1)
            ])])),
            a("h2", Je, u(pe.value), 1),
            j.value ? (f(), p("p", et, u(y(t)("payment.result.processingHint")), 1)) : T("", !0)
          ]),
          s.value ? (f(), p("div", tt, [
            a("div", rt, [
              G(s.value) ? (f(), p("div", nt, [
                a("span", st, u(y(t)("payment.orders.orderId")), 1),
                a("span", at, "#" + u(s.value.id), 1)
              ])) : T("", !0),
              s.value.out_trade_no ? (f(), p("div", ot, [
                a("span", ut, u(y(t)("payment.orders.orderNo")), 1),
                a("span", it, u(s.value.out_trade_no), 1)
              ])) : T("", !0),
              P(s.value) ? (f(), p("div", lt, [
                a("span", ct, u(y(t)("payment.orders.baseAmount")), 1),
                a("span", dt, u(F(X.value)), 1)
              ])) : T("", !0),
              P(s.value) && s.value.fee_rate > 0 ? (f(), p("div", yt, [
                a("span", pt, u(y(t)("payment.orders.fee")) + " (" + u(s.value.fee_rate) + "%)", 1),
                a("span", ft, u(F(de.value)), 1)
              ])) : T("", !0),
              P(s.value) ? (f(), p("div", mt, [
                a("span", gt, u(y(t)("payment.orders.payAmount")), 1),
                a("span", vt, u(F(s.value.pay_amount)), 1)
              ])) : T("", !0),
              P(s.value) && $(s.value) > 0 ? (f(), p("div", _t, [
                a("span", bt, u(y(t)("payment.orders.bonusAmount")), 1),
                a("span", ht, "+$" + u($(s.value).toFixed(2)), 1)
              ])) : T("", !0),
              P(s.value) && (s.value.amount !== s.value.pay_amount || $(s.value) > 0) ? (f(), p("div", kt, [
                a("span", xt, u(y(t)("payment.orders.creditedAmount")), 1),
                a("span", wt, u(s.value.order_type === "balance" ? "$" + s.value.amount.toFixed(2) : F(s.value.amount)), 1)
              ])) : T("", !0),
              me(s.value) ? (f(), p("div", St, [
                a("span", Tt, u(y(t)("payment.orders.paymentMethod")), 1),
                a("span", At, u(y(t)(y(oe)(s.value.payment_type), Q(s.value.payment_type))), 1)
              ])) : T("", !0),
              a("div", Et, [
                a("span", It, u(y(t)("payment.orders.status")), 1),
                Ae(Le, {
                  status: ge(s.value.status)
                }, null, 8, ["status"])
              ])
            ])
          ])) : h.value ? (f(), p("div", Nt, [
            a("div", Rt, [
              h.value.outTradeNo ? (f(), p("div", Ct, [
                a("span", Pt, u(y(t)("payment.orders.orderId")), 1),
                a("span", Dt, u(h.value.outTradeNo), 1)
              ])) : T("", !0),
              h.value.money ? (f(), p("div", Ft, [
                a("span", zt, u(y(t)("payment.orders.payAmount")), 1),
                a("span", Mt, u(F(Number(h.value.money) || 0)), 1)
              ])) : T("", !0),
              h.value.type ? (f(), p("div", Ot, [
                a("span", Lt, u(y(t)("payment.orders.paymentMethod")), 1),
                a("span", Ut, u(y(t)(y(oe)(h.value.type), Q(h.value.type))), 1)
              ])) : T("", !0)
            ])
          ])) : T("", !0),
          a("div", jt, [
            a("button", {
              class: "btn btn-secondary flex-1",
              onClick: n[0] || (n[0] = (d) => y(l).push("/purchase"))
            }, u(y(t)("payment.result.backToRecharge")), 1),
            a("button", {
              class: "btn btn-primary flex-1",
              onClick: n[1] || (n[1] = (d) => y(l).push("/orders"))
            }, u(y(t)("payment.result.viewOrders")), 1)
          ])
        ], 64))
      ])
    ]));
  }
});
export {
  Bt as default
};
