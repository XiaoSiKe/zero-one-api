import { h as J } from "./BaseDialog.vue_vue_type_script_setup_true_lang-CbSvju__.js";
import { D as n, R as V, S as X, y as Y, r as Z, U as tt } from "./consolePage-BtOkTFO0.js";
async function at(t = 1, a = 20, e, s) {
  const i = {
    page: t,
    page_size: a,
    status: e == null ? void 0 : e.status,
    role: e == null ? void 0 : e.role,
    search: e == null ? void 0 : e.search,
    group_name: e == null ? void 0 : e.group_name,
    api_key_group_id: e == null ? void 0 : e.api_key_group_id,
    include_subscriptions: e == null ? void 0 : e.include_subscriptions,
    affiliate_view: e == null ? void 0 : e.affiliate_view,
    sort_by: e == null ? void 0 : e.sort_by,
    sort_order: e == null ? void 0 : e.sort_order
  };
  if (e != null && e.attributes)
    for (const [c, o] of Object.entries(e.attributes))
      o && (i[`attr[${c}]`] = o);
  const { data: r } = await n.get("/admin/users", {
    params: i,
    signal: s == null ? void 0 : s.signal
  });
  return r;
}
async function nt(t, a = !1) {
  const e = a ? `/admin/users/${t}?include_deleted=true` : `/admin/users/${t}`, { data: s } = await n.get(e);
  return s;
}
async function et(t) {
  const { data: a } = await n.post("/admin/users", t);
  return a;
}
async function U(t, a) {
  const { data: e } = await n.put(`/admin/users/${t}`, a);
  return e;
}
async function st(t) {
  const { data: a } = await n.delete(`/admin/users/${t}`);
  return a;
}
async function it(t, a, e = "set", s) {
  const { data: i } = await n.post(`/admin/users/${t}/balance`, {
    balance: a,
    operation: e,
    notes: s || ""
  });
  return i;
}
async function rt(t, a) {
  return U(t, { concurrency: a });
}
async function ct(t) {
  const { data: a } = await n.post(
    "/admin/users/batch-limits",
    t
  );
  return a;
}
async function ot(t) {
  const { data: a } = await n.post(
    "/admin/users/blacklist-matches",
    { emails: t }
  );
  return a;
}
async function ut(t) {
  const { data: a } = await n.post("/admin/users/batch-disable", {
    user_ids: t
  });
  return a;
}
async function dt(t, a) {
  return U(t, { status: a });
}
async function lt(t) {
  const { data: a } = await n.get(`/admin/users/${t}/api-keys`);
  return a;
}
async function mt(t, a = "month") {
  const { data: e } = await n.get(`/admin/users/${t}/usage`, {
    params: { period: a }
  });
  return e;
}
async function gt(t, a = 1, e = 20, s) {
  const i = { page: a, page_size: e };
  s && (i.type = s);
  const { data: r } = await n.get(
    `/admin/users/${t}/balance-history`,
    { params: i }
  );
  return r;
}
async function pt(t, a, e) {
  const { data: s } = await n.post(
    `/admin/users/${t}/replace-group`,
    { old_group_id: a, new_group_id: e }
  );
  return s;
}
async function ft(t, a) {
  const { data: e } = await n.post(
    `/admin/users/${t}/auth-identities`,
    a
  );
  return e;
}
async function yt(t) {
  const { data: a } = await n.get(
    `/admin/users/${t}/platform-quotas`
  );
  return a;
}
async function wt(t, a) {
  const { data: e } = await n.put(
    `/admin/users/${t}/platform-quotas`,
    { quotas: a }
  );
  return e;
}
async function ht(t, a, e) {
  const { data: s } = await n.post(
    `/admin/users/${t}/platform-quotas/reset`,
    { platform: a, window: e }
  );
  return s;
}
const $t = {
  list: at,
  getById: nt,
  create: et,
  update: U,
  delete: st,
  updateBalance: it,
  updateConcurrency: rt,
  batchUpdateLimits: ct,
  findBlacklistedEmailUsers: ot,
  batchDisable: ut,
  toggleStatus: dt,
  getUserApiKeys: lt,
  getUserUsageStats: mt,
  getUserBalanceHistory: gt,
  replaceGroup: pt,
  bindUserAuthIdentity: ft,
  getPlatformQuotas: yt,
  updatePlatformQuotas: wt,
  resetPlatformQuotaWindow: ht
};
async function bt(t = 1, a = 20, e, s) {
  const { data: i } = await n.get("/admin/groups", {
    params: {
      page: t,
      page_size: a,
      ...e
    },
    signal: s == null ? void 0 : s.signal
  });
  return i;
}
async function K(t) {
  const { data: a } = await n.get("/admin/groups/all", {
    params: t ? { platform: t } : void 0
  });
  return a;
}
async function St() {
  const { data: t } = await n.get("/admin/groups/all", {
    params: { include_inactive: !0 }
  });
  return t;
}
async function _t(t) {
  return K(t);
}
async function vt() {
  const { data: t } = await n.get("/admin/groups/live-capability");
  return t;
}
async function kt(t) {
  const { data: a } = await n.get(`/admin/groups/${t}`);
  return a;
}
async function Ct(t, a) {
  const { data: e } = await n.get(
    `/admin/groups/${t}/model-allowlist-candidates`,
    {
      params: a ? { platform: a } : void 0
    }
  );
  return e.models || [];
}
async function At(t) {
  const { data: a } = await n.post("/admin/groups", t);
  return a;
}
const C = /* @__PURE__ */ new Map();
function It() {
  var t;
  try {
    const a = (t = globalThis.localStorage) == null ? void 0 : t.getItem("auth_user");
    if (!a) return null;
    const e = JSON.parse(a);
    if (typeof e != "object" || e === null) return null;
    const s = e.id;
    return typeof s != "number" || !Number.isSafeInteger(s) || s <= 0 ? null : String(s);
  } catch {
    return null;
  }
}
function Pt(t) {
  const a = It();
  return a ? {
    adminID: a,
    key: `sub2api:admin:group-duplicate:${a}:${t}`
  } : null;
}
function Ut(t) {
  var a;
  try {
    return ((a = globalThis.sessionStorage) == null ? void 0 : a.getItem(t)) ?? null;
  } catch {
    return null;
  }
}
function M(t, a) {
  var e, s;
  try {
    a ? (e = globalThis.sessionStorage) == null || e.setItem(t, a) : (s = globalThis.sessionStorage) == null || s.removeItem(t);
  } catch {
  }
}
async function Rt(t) {
  var i, r;
  const a = Pt(t);
  let e = a ? C.get(a.key) ?? Ut(a.key) : null;
  if (!e) {
    const c = ((r = (i = globalThis.crypto) == null ? void 0 : i.randomUUID) == null ? void 0 : r.call(i)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    e = `group-duplicate-${(a == null ? void 0 : a.adminID) ?? "unknown-admin"}-${t}-${c}`;
  }
  a && (C.set(a.key, e), M(a.key, e));
  const { data: s } = await n.post(`/admin/groups/${t}/duplicate`, void 0, {
    headers: { "Idempotency-Key": e }
  });
  return a && (C.delete(a.key), M(a.key, null)), s;
}
async function G(t, a) {
  const { data: e } = await n.put(`/admin/groups/${t}`, a);
  return e;
}
async function Ot(t) {
  const { data: a } = await n.delete(`/admin/groups/${t}`);
  return a;
}
async function Tt(t, a) {
  return G(t, { status: a });
}
async function xt(t) {
  const { data: a } = await n.get(`/admin/groups/${t}/stats`);
  return a;
}
async function Et(t, a = 1, e = 20) {
  const { data: s } = await n.get(`/admin/groups/${t}/api-keys`, {
    params: { page: a, page_size: e }
  });
  return s;
}
async function Mt(t) {
  const { data: a } = await n.get(`/admin/groups/${t}/composite-routes`);
  return a;
}
async function Dt(t, a) {
  const { data: e } = await n.post(
    `/admin/groups/${t}/composite-routes`,
    a
  );
  return e;
}
async function Bt(t, a, e) {
  const { data: s } = await n.put(
    `/admin/groups/${t}/composite-routes/${a}`,
    e
  );
  return s;
}
async function qt(t, a) {
  const { data: e } = await n.delete(
    `/admin/groups/${t}/composite-routes/${a}`
  );
  return e;
}
async function Lt(t, a) {
  const { data: e } = await n.post(
    `/admin/groups/${t}/composite-routes/preview`,
    a
  );
  return e;
}
async function Kt(t) {
  const { data: a } = await n.get(
    `/admin/groups/${t}/rate-multipliers`
  );
  return a;
}
async function Gt(t) {
  const { data: a } = await n.put("/admin/groups/sort-order", {
    updates: t
  });
  return a;
}
async function zt(t) {
  const { data: a } = await n.delete(`/admin/groups/${t}/rate-multipliers`);
  return a;
}
async function Nt(t, a) {
  const { data: e } = await n.put(
    `/admin/groups/${t}/rate-multipliers`,
    { entries: a }
  );
  return e;
}
async function Wt(t) {
  const { data: a } = await n.get(
    `/admin/groups/${t}/rate-multipliers`
  );
  return a.filter((e) => e.rpm_override != null).map((e) => ({
    user_id: e.user_id,
    user_name: e.user_name,
    user_email: e.user_email,
    user_notes: e.user_notes,
    user_status: e.user_status,
    rpm_override: e.rpm_override
  }));
}
async function Ft(t, a) {
  const { data: e } = await n.put(
    `/admin/groups/${t}/rpm-overrides`,
    { entries: a }
  );
  return e;
}
async function Qt(t) {
  const { data: a } = await n.delete(`/admin/groups/${t}/rpm-overrides`);
  return a;
}
async function Ht() {
  const { data: t } = await n.get("/admin/groups/usage-summary");
  return t;
}
async function jt() {
  const { data: t } = await n.get("/admin/groups/capacity-summary");
  return t;
}
const Jt = {
  list: bt,
  getAll: K,
  getByPlatform: _t,
  getAllIncludingInactive: St,
  getLiveCapability: vt,
  getById: kt,
  getModelAllowlistCandidates: Ct,
  create: At,
  duplicate: Rt,
  update: G,
  delete: Ot,
  toggleStatus: Tt,
  getStats: xt,
  getGroupApiKeys: Et,
  listCompositeRoutes: Mt,
  createCompositeRoute: Dt,
  updateCompositeRoute: Bt,
  deleteCompositeRoute: qt,
  previewCompositeRoute: Lt,
  getGroupRateMultipliers: Kt,
  clearGroupRateMultipliers: zt,
  batchSetGroupRateMultipliers: Nt,
  getGroupRPMOverrides: Wt,
  clearGroupRPMOverrides: Qt,
  batchSetGroupRPMOverrides: Ft,
  updateSortOrder: Gt,
  getUsageSummary: Ht,
  getCapacitySummary: jt
};
async function Vt(t = 1, a = 20, e, s) {
  const { data: i } = await n.get("/admin/accounts", {
    params: {
      page: t,
      page_size: a,
      ...e
    },
    signal: s == null ? void 0 : s.signal
  });
  return i;
}
async function Xt(t = 1, a = 20, e, s) {
  var o;
  const i = {};
  s != null && s.etag && (i["If-None-Match"] = s.etag);
  const r = await n.get("/admin/accounts", {
    params: {
      page: t,
      page_size: a,
      ...e
    },
    headers: i,
    signal: s == null ? void 0 : s.signal,
    validateStatus: (u) => u >= 200 && u < 300 || u === 304
  }), c = typeof ((o = r.headers) == null ? void 0 : o.etag) == "string" ? r.headers.etag : null;
  return r.status === 304 ? {
    notModified: !0,
    etag: c,
    data: null
  } : {
    notModified: !1,
    etag: c,
    data: r.data
  };
}
async function Yt(t) {
  const { data: a } = await n.get(`/admin/accounts/${t}`);
  return a;
}
async function Zt(t) {
  const { data: a } = await n.post("/admin/accounts", t);
  return a;
}
const A = /* @__PURE__ */ new Map();
function P(t) {
  return `sub2api:admin:account-duplicate:${t}`;
}
function ta(t) {
  var a;
  try {
    return ((a = globalThis.sessionStorage) == null ? void 0 : a.getItem(P(t))) ?? null;
  } catch {
    return null;
  }
}
function D(t, a) {
  var e, s;
  try {
    a ? (e = globalThis.sessionStorage) == null || e.setItem(P(t), a) : (s = globalThis.sessionStorage) == null || s.removeItem(P(t));
  } catch {
  }
}
async function aa(t) {
  var s, i;
  let a = A.get(t) ?? ta(t);
  if (!a) {
    const r = ((i = (s = globalThis.crypto) == null ? void 0 : s.randomUUID) == null ? void 0 : i.call(s)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    a = `account-duplicate-${t}-${r}`;
  }
  A.set(t, a), D(t, a);
  const { data: e } = await n.post(`/admin/accounts/${t}/duplicate`, void 0, {
    headers: { "Idempotency-Key": a }
  });
  return A.delete(t), D(t, null), e;
}
async function z(t, a) {
  const { data: e } = await n.put(`/admin/accounts/${t}`, a);
  return e;
}
async function na(t) {
  const { data: a } = await n.get(
    `/admin/accounts/${t}/grok-media-eligibility`
  );
  return a;
}
async function ea(t, a) {
  const { data: e } = await n.put(
    `/admin/accounts/${t}/grok-media-eligibility`,
    { mode: a }
  );
  return e;
}
async function sa(t) {
  const { data: a } = await n.post("/admin/accounts/check-mixed-channel", t);
  return a;
}
async function ia(t) {
  const { data: a } = await n.delete(`/admin/accounts/${t}`);
  return a;
}
async function ra(t, a) {
  return z(t, { status: a });
}
async function ca(t) {
  const { data: a } = await n.post(`/admin/accounts/${t}/test`);
  return a;
}
async function oa(t) {
  const { data: a } = await n.post(`/admin/accounts/${t}/refresh`);
  return "account" in a ? a : { account: a };
}
async function ua(t, a) {
  const { data: e } = await n.post(
    `/admin/accounts/${t}/apply-oauth-credentials`,
    a
  );
  return e;
}
async function da(t, a = 30) {
  const { data: e } = await n.get(`/admin/accounts/${t}/stats`, {
    params: { days: a }
  });
  return e;
}
async function la(t) {
  const { data: a } = await n.post(`/admin/accounts/${t}/clear-error`);
  return a;
}
async function ma(t, a, e) {
  const s = {};
  a && (s.source = a), e && (s.force = "true");
  const { data: i } = await n.get(`/admin/accounts/${t}/usage`, {
    params: Object.keys(s).length > 0 ? s : void 0
  });
  return i;
}
async function ga(t, a) {
  const { data: e } = await n.post("/admin/accounts/usage/batch", {
    account_ids: t,
    force: a === !0
  });
  return e;
}
async function pa(t) {
  const { data: a } = await n.post(
    `/admin/accounts/${t}/clear-rate-limit`
  );
  return a;
}
async function fa(t) {
  const { data: a } = await n.post(`/admin/accounts/${t}/recover-state`);
  return a;
}
async function ya(t) {
  const { data: a } = await n.post(
    `/admin/accounts/${t}/reset-quota`
  );
  return a;
}
async function wa(t) {
  const { data: a } = await n.get(
    `/admin/accounts/${t}/temp-unschedulable`
  );
  return a;
}
async function ha(t) {
  const { data: a } = await n.delete(
    `/admin/accounts/${t}/temp-unschedulable`
  );
  return a;
}
async function $a(t, a) {
  const { data: e } = await n.post(t, a);
  return e;
}
async function ba(t, a) {
  const { data: e } = await n.post(t, a);
  return e;
}
async function Sa(t) {
  const { data: a } = await n.post("/admin/accounts/batch", { accounts: t });
  return a;
}
async function _a(t) {
  const { data: a } = await n.post("/admin/accounts/batch-update-credentials", t);
  return a;
}
async function va(t, a) {
  const e = Array.isArray(t) ? {
    account_ids: t,
    ...a ?? {}
  } : t, { data: s } = await n.post("/admin/accounts/bulk-update", e);
  return s;
}
async function ka(t) {
  const { data: a } = await n.get(`/admin/accounts/${t}/today-stats`);
  return a;
}
async function Ca(t) {
  const { data: a } = await n.post("/admin/accounts/today-stats/batch", {
    account_ids: t
  });
  return a;
}
async function Aa(t, a) {
  const { data: e } = await n.post(`/admin/accounts/${t}/schedulable`, {
    schedulable: a
  });
  return e;
}
async function Ia(t) {
  const { data: a } = await n.get(`/admin/accounts/${t}/models`);
  return a;
}
async function Pa(t) {
  const { data: a } = await n.post(`/admin/accounts/${t}/models/sync-upstream`);
  return a;
}
async function Ua(t) {
  const { data: a } = await n.post("/admin/accounts/models/sync-upstream-preview", t);
  return a;
}
async function Ra(t) {
  const { data: a } = await n.post("/admin/accounts/sync/crs/preview", t);
  return a;
}
async function Oa(t) {
  const { data: a } = await n.post("/admin/accounts/sync/crs", t, {
    timeout: 18e4
    // 180s timeout: sync refreshes each existing account's OAuth token serially
  });
  return a;
}
async function Ta(t) {
  const a = {};
  if (t != null && t.ids && t.ids.length > 0)
    a.ids = t.ids.join(",");
  else if (t != null && t.filters) {
    const { platform: s, type: i, status: r, group: c, privacy_mode: o, search: u, sort_by: l, sort_order: g } = t.filters;
    s && (a.platform = s), i && (a.type = i), r && (a.status = r), c && (a.group = c), o && (a.privacy_mode = o), u && (a.search = u), l && (a.sort_by = l), g && (a.sort_order = g);
  }
  (t == null ? void 0 : t.includeProxies) === !1 && (a.include_proxies = "false");
  const { data: e } = await n.get("/admin/accounts/data", { params: a });
  return e;
}
async function xa(t) {
  const { data: a } = await n.post("/admin/accounts/data", {
    data: t.data,
    skip_default_group_bind: t.skip_default_group_bind
  });
  return a;
}
async function Ea(t) {
  const { data: a } = await n.post("/admin/accounts/import/codex-session", t, {
    timeout: 12e4
    // 120s timeout for large session imports
  });
  return a;
}
async function Ma(t) {
  const { data: a } = await n.post("/admin/openai/create-from-codex-pat", t);
  return a;
}
async function Da() {
  const { data: t } = await n.get(
    "/admin/accounts/antigravity/default-model-mapping"
  );
  return t;
}
async function Ba(t, a, e = "/admin/openai/refresh-token", s) {
  const i = {
    refresh_token: t
  };
  a && (i.proxy_id = a), s && (i.client_id = s);
  const { data: r } = await n.post(e, i);
  return r;
}
async function qa(t) {
  const { data: a } = await n.post(`/admin/accounts/${t}/revert-proxy-fallback`);
  return a;
}
async function La(t) {
  const { data: a } = await n.post("/admin/accounts/batch-delete", {
    account_ids: t
  });
  return a;
}
async function Ka(t) {
  const { data: a } = await n.post("/admin/accounts/batch-clear-error", {
    account_ids: t
  });
  return a;
}
async function Ga(t) {
  const { data: a } = await n.post("/admin/accounts/batch-refresh", {
    account_ids: t
  }, {
    timeout: 12e4
    // 120s timeout for large batch refreshes
  });
  return a;
}
async function za(t) {
  const { data: a } = await n.post(`/admin/accounts/${t}/set-privacy`);
  return a;
}
async function Na(t) {
  const { data: a } = await n.post(
    `/admin/openai/accounts/${t}/quota/refresh`
  );
  return a;
}
async function Wa(t) {
  const { data: a } = await n.post(
    `/admin/openai/accounts/${t}/reset-quota`,
    void 0,
    { timeout: 9e4 }
  );
  return a;
}
async function Fa(t, a) {
  const { data: e } = await n.post(`/admin/accounts/${t}/shadow`, a);
  return e;
}
async function Qa() {
  const { data: t } = await n.get("/admin/accounts/upstream-billing-probe/settings");
  return t;
}
async function Ha(t) {
  const { data: a } = await n.put(
    "/admin/accounts/upstream-billing-probe/settings",
    t
  );
  return a;
}
async function ja(t, a) {
  await n.put(`/admin/accounts/${t}/upstream-billing-probe`, { enabled: a });
}
async function Ja(t) {
  const { data: a } = await n.post(`/admin/accounts/${t}/upstream-billing-probe`);
  return a;
}
async function Va(t, a) {
  var i, r;
  const { data: e } = await n.post(
    "/admin/accounts/upstream-billing-probe/group-preview",
    t,
    { signal: a }
  ), s = {};
  return (i = e.group_name) != null && i.trim() && (s.name = e.group_name), (r = e.group_description) != null && r.trim() && (s.notes = e.group_description), s;
}
async function Xa(t) {
  const { data: a } = await n.post(
    "/admin/accounts/upstream-billing-probe/batch",
    { account_ids: t }
  );
  return a.results;
}
async function Ya() {
  const { data: t } = await n.get("/admin/accounts/ollama-cloud-usage/settings");
  return t;
}
async function Za(t) {
  const { data: a } = await n.put(
    "/admin/accounts/ollama-cloud-usage/settings",
    t
  );
  return a;
}
async function tn(t) {
  const { data: a } = await n.get(`/admin/accounts/${t}/ollama-cloud-usage`);
  return a;
}
async function an(t, a) {
  const { data: e } = await n.put(`/admin/accounts/${t}/ollama-cloud-usage/session`, {
    session: a
  });
  return e;
}
async function nn(t) {
  const { data: a } = await n.delete(`/admin/accounts/${t}/ollama-cloud-usage/session`);
  return a;
}
async function en(t, a) {
  const { data: e } = await n.put(`/admin/accounts/${t}/ollama-cloud-usage/auto-refresh`, {
    enabled: a
  });
  return e;
}
async function sn(t) {
  const { data: a } = await n.post(`/admin/accounts/${t}/ollama-cloud-usage/refresh`);
  return a;
}
async function rn() {
  const { data: t } = await n.get("/admin/accounts/opencode-go-usage/settings");
  return t;
}
async function cn(t) {
  const { data: a } = await n.put(
    "/admin/accounts/opencode-go-usage/settings",
    t
  );
  return a;
}
async function on(t) {
  const { data: a } = await n.get(`/admin/accounts/${t}/opencode-go-usage`);
  return a;
}
async function un(t, a) {
  const { data: e } = await n.put(`/admin/accounts/${t}/opencode-go-usage/auto-refresh`, {
    enabled: a
  });
  return e;
}
async function dn(t) {
  const { data: a } = await n.post(`/admin/accounts/${t}/opencode-go-usage/refresh`);
  return a;
}
const ln = {
  list: Vt,
  listWithEtag: Xt,
  getById: Yt,
  create: Zt,
  duplicate: aa,
  update: z,
  getGrokMediaEligibility: na,
  updateGrokMediaEligibility: ea,
  checkMixedChannelRisk: sa,
  delete: ia,
  toggleStatus: ra,
  testAccount: ca,
  refreshCredentials: oa,
  applyOAuthCredentials: ua,
  getStats: da,
  clearError: la,
  getUsage: ma,
  getBatchUsage: ga,
  getTodayStats: ka,
  getBatchTodayStats: Ca,
  clearRateLimit: pa,
  recoverState: fa,
  resetAccountQuota: ya,
  getTempUnschedulableStatus: wa,
  resetTempUnschedulable: ha,
  setSchedulable: Aa,
  getAvailableModels: Ia,
  syncUpstreamModels: Pa,
  syncUpstreamModelsPreview: Ua,
  generateAuthUrl: $a,
  exchangeCode: ba,
  refreshOpenAIToken: Ba,
  batchCreate: Sa,
  batchUpdateCredentials: _a,
  bulkUpdate: va,
  previewFromCrs: Ra,
  syncFromCrs: Oa,
  exportData: Ta,
  importData: xa,
  importCodexSession: Ea,
  createOpenAICodexPAT: Ma,
  getAntigravityDefaultModelMapping: Da,
  batchDelete: La,
  batchClearError: Ka,
  batchRefresh: Ga,
  setPrivacy: za,
  revertProxyFallback: qa,
  refreshOpenAIQuota: Na,
  resetOpenAIQuota: Wa,
  createSparkShadow: Fa,
  getUpstreamBillingProbeSettings: Qa,
  updateUpstreamBillingProbeSettings: Ha,
  setUpstreamBillingProbeEnabled: ja,
  probeUpstreamBilling: Ja,
  previewUpstreamGroup: Va,
  probeUpstreamBillingBatch: Xa,
  getOllamaCloudUsageSettings: Ya,
  updateOllamaCloudUsageSettings: Za,
  getOllamaCloudUsage: tn,
  saveOllamaCloudUsageSession: an,
  deleteOllamaCloudUsageSession: nn,
  setOllamaCloudUsageAutoRefresh: en,
  refreshOllamaCloudUsage: sn,
  getOpenCodeGoUsageSettings: rn,
  updateOpenCodeGoUsageSettings: cn,
  getOpenCodeGoUsage: on,
  setOpenCodeGoUsageAutoRefresh: un,
  refreshOpenCodeGoUsage: dn
};
function R(t) {
  if (!Array.isArray(t))
    throw new Error("Invalid proxy list response");
}
async function mn(t = 1, a = 20, e, s) {
  const { data: i } = await n.get("/admin/proxies", {
    params: {
      page: t,
      page_size: a,
      ...e
    },
    signal: s == null ? void 0 : s.signal
  });
  return R(i == null ? void 0 : i.items), i;
}
async function gn() {
  const { data: t } = await n.get("/admin/proxies/all");
  return R(t), t;
}
async function pn() {
  const { data: t } = await n.get("/admin/proxies/all", {
    params: { with_count: "true" }
  });
  return R(t), t;
}
async function fn(t) {
  const { data: a } = await n.get(`/admin/proxies/${t}`);
  return a;
}
async function yn(t) {
  const { data: a } = await n.post("/admin/proxies", t);
  return a;
}
async function N(t, a) {
  const { data: e } = await n.put(`/admin/proxies/${t}`, a);
  return e;
}
async function wn(t) {
  const { data: a } = await n.delete(`/admin/proxies/${t}`);
  return a;
}
async function hn(t, a) {
  return N(t, { status: a });
}
async function $n(t) {
  const { data: a } = await n.post(`/admin/proxies/${t}/test`);
  return a;
}
async function bn(t) {
  const { data: a } = await n.post(`/admin/proxies/${t}/quality-check`);
  return a;
}
async function Sn(t) {
  const { data: a } = await n.get(`/admin/proxies/${t}/stats`);
  return a;
}
async function _n(t) {
  const { data: a } = await n.get(`/admin/proxies/${t}/accounts`);
  return a;
}
async function vn(t) {
  const { data: a } = await n.post("/admin/proxies/batch", { proxies: t });
  return a;
}
async function kn(t) {
  const { data: a } = await n.post("/admin/proxies/batch-delete", { ids: t });
  return a;
}
async function Cn(t) {
  const a = {};
  if (t != null && t.ids && t.ids.length > 0)
    a.ids = t.ids.join(",");
  else if (t != null && t.filters) {
    const { protocol: s, status: i, search: r, sort_by: c, sort_order: o } = t.filters;
    s && (a.protocol = s), i && (a.status = i), r && (a.search = r), c && (a.sort_by = c), o && (a.sort_order = o);
  }
  const { data: e } = await n.get("/admin/proxies/data", { params: a });
  return e;
}
async function An(t) {
  const { data: a } = await n.post("/admin/proxies/data", t);
  return a;
}
const In = {
  list: mn,
  getAll: gn,
  getAllWithCount: pn,
  getById: fn,
  create: yn,
  update: N,
  delete: wn,
  toggleStatus: hn,
  testProxy: $n,
  checkProxyQuality: bn,
  getStats: Sn,
  getProxyAccounts: _n,
  batchCreate: vn,
  batchDelete: kn,
  exportData: Cn,
  importData: An
};
async function Pn(t = 1, a = 20, e, s) {
  const { data: i } = await n.get("/admin/redeem-codes", {
    params: {
      page: t,
      page_size: a,
      ...e
    },
    signal: s == null ? void 0 : s.signal
  });
  return i;
}
async function Un(t) {
  const { data: a } = await n.get(`/admin/redeem-codes/${t}`);
  return a;
}
async function Rn(t, a, e, s, i, r, c, o) {
  const u = {
    count: t,
    type: a,
    value: e
  };
  a === "subscription" && (u.group_id = s, i && i > 0 && (u.validity_days = i)), a === "mystery_box" && (u.min_value = c, u.max_value = o), r && r > 0 && (u.expires_in_days = r);
  const { data: l } = await n.post("/admin/redeem-codes/generate", u);
  return l;
}
async function On(t) {
  const { data: a } = await n.delete(`/admin/redeem-codes/${t}`);
  return a;
}
async function Tn(t) {
  const { data: a } = await n.post("/admin/redeem-codes/batch-delete", { ids: t });
  return a;
}
async function xn(t, a) {
  const { data: e } = await n.post("/admin/redeem-codes/batch-update", { ids: t, fields: a });
  return e;
}
async function En(t) {
  const { data: a } = await n.post(`/admin/redeem-codes/${t}/expire`);
  return a;
}
async function Mn() {
  const { data: t } = await n.get("/admin/redeem-codes/stats");
  return t;
}
async function Dn(t) {
  return (await n.get("/admin/redeem-codes/export", {
    params: t,
    responseType: "blob"
  })).data;
}
const Bn = {
  list: Pn,
  getById: Un,
  generate: Rn,
  delete: On,
  batchDelete: Tn,
  batchUpdate: xn,
  expire: En,
  getStats: Mn,
  exportCodes: Dn
};
async function qn(t = 1, a = 20, e, s) {
  const { data: i } = await n.get("/admin/promo-codes", {
    params: { page: t, page_size: a, ...e },
    signal: s == null ? void 0 : s.signal
  });
  return i;
}
async function Ln(t) {
  const { data: a } = await n.get(`/admin/promo-codes/${t}`);
  return a;
}
async function Kn(t) {
  const { data: a } = await n.post("/admin/promo-codes", t);
  return a;
}
async function Gn(t, a) {
  const { data: e } = await n.put(`/admin/promo-codes/${t}`, a);
  return e;
}
async function zn(t) {
  const { data: a } = await n.delete(`/admin/promo-codes/${t}`);
  return a;
}
async function Nn(t, a = 1, e = 20) {
  const { data: s } = await n.get(
    `/admin/promo-codes/${t}/usages`,
    { params: { page: a, page_size: e } }
  );
  return s;
}
const Wn = {
  list: qn,
  getById: Ln,
  create: Kn,
  update: Gn,
  delete: zn,
  getUsages: Nn
};
async function Fn(t = 1, a = 20, e, s) {
  const { data: i } = await n.get("/admin/announcements", {
    params: { page: t, page_size: a, ...e },
    signal: s == null ? void 0 : s.signal
  });
  return i;
}
async function Qn(t) {
  const { data: a } = await n.get(`/admin/announcements/${t}`);
  return a;
}
async function Hn(t) {
  const { data: a } = await n.post("/admin/announcements", t);
  return a;
}
async function jn(t, a) {
  const { data: e } = await n.put(`/admin/announcements/${t}`, a);
  return e;
}
async function Jn(t) {
  const { data: a } = await n.delete(`/admin/announcements/${t}`);
  return a;
}
async function Vn(t, a = 1, e = 20, s, i) {
  const { data: r } = await n.get(
    `/admin/announcements/${t}/read-status`,
    {
      params: { page: a, page_size: e, ...s },
      signal: i == null ? void 0 : i.signal
    }
  );
  return r;
}
const Xn = {
  list: Fn,
  getById: Qn,
  create: Hn,
  update: jn,
  delete: Jn,
  getReadStatus: Vn
};
async function Yn() {
  const { data: t } = await n.get("/admin/settings");
  return t;
}
async function Zn() {
  const { data: t } = await n.get("/admin/settings", {
    params: { scope: "navigation" }
  });
  return t;
}
async function te(t) {
  const { data: a } = await n.put(
    "/admin/settings",
    t
  );
  return a;
}
async function ae(t) {
  const { data: a } = await n.post(
    "/admin/settings/test-smtp",
    t
  );
  return a;
}
async function ne(t) {
  const { data: a } = await n.post(
    "/admin/settings/send-test-email",
    t
  );
  return a;
}
async function ee() {
  const { data: t } = await n.get(
    "/admin/settings/email-templates"
  );
  return t;
}
async function se(t, a) {
  const { data: e } = await n.get(
    `/admin/settings/email-templates/${encodeURIComponent(t)}/${encodeURIComponent(a)}`
  );
  return e;
}
async function ie(t, a, e) {
  const { data: s } = await n.put(
    `/admin/settings/email-templates/${encodeURIComponent(t)}/${encodeURIComponent(a)}`,
    e
  );
  return s;
}
async function re(t, a) {
  const { data: e } = await n.post(
    `/admin/settings/email-templates/${encodeURIComponent(t)}/${encodeURIComponent(a)}/restore-official`
  );
  return e;
}
async function ce(t) {
  const { data: a } = await n.post(
    "/admin/settings/email-template-preview",
    t
  );
  return a;
}
async function oe() {
  const { data: t } = await n.get(
    "/admin/settings/admin-api-key"
  );
  return t;
}
async function ue() {
  const { data: t } = await n.post(
    "/admin/settings/admin-api-key/regenerate"
  );
  return t;
}
async function de() {
  const { data: t } = await n.delete(
    "/admin/settings/admin-api-key"
  );
  return t;
}
async function le() {
  const { data: t } = await n.get(
    "/admin/settings/overload-cooldown"
  );
  return t;
}
async function me(t) {
  const { data: a } = await n.put(
    "/admin/settings/overload-cooldown",
    t
  );
  return a;
}
async function ge() {
  const { data: t } = await n.get(
    "/admin/settings/rate-limit-429-cooldown"
  );
  return t;
}
async function pe(t) {
  const { data: a } = await n.put(
    "/admin/settings/rate-limit-429-cooldown",
    t
  );
  return a;
}
async function fe() {
  const { data: t } = await n.get(
    "/admin/settings/registration-email-blacklist"
  );
  return t;
}
async function ye(t) {
  const { data: a } = await n.put(
    "/admin/settings/registration-email-blacklist",
    { emails: t }
  );
  return a;
}
async function we() {
  const { data: t } = await n.get(
    "/admin/settings/panel-rate-limit"
  );
  return t;
}
async function he(t) {
  const { data: a } = await n.put(
    "/admin/settings/panel-rate-limit",
    t
  );
  return a;
}
async function $e() {
  const { data: t } = await n.get(
    "/admin/settings/stream-timeout"
  );
  return t;
}
async function be(t) {
  const { data: a } = await n.put(
    "/admin/settings/stream-timeout",
    t
  );
  return a;
}
async function Se() {
  const { data: t } = await n.get(
    "/admin/settings/rectifier"
  );
  return t;
}
async function _e(t) {
  const { data: a } = await n.put(
    "/admin/settings/rectifier",
    t
  );
  return a;
}
async function ve() {
  const { data: t } = await n.get(
    "/admin/settings/beta-policy"
  );
  return t;
}
async function ke(t) {
  const { data: a } = await n.put(
    "/admin/settings/beta-policy",
    t
  );
  return a;
}
async function Ce() {
  const { data: t } = await n.get(
    "/admin/settings/web-search-emulation"
  );
  return t;
}
async function Ae(t) {
  const { data: a } = await n.put(
    "/admin/settings/web-search-emulation",
    t
  );
  return a;
}
async function Ie(t) {
  const { data: a } = await n.post(
    "/admin/settings/web-search-emulation/test",
    { query: t }
  );
  return a;
}
async function Pe(t) {
  await n.post(
    "/admin/settings/web-search-emulation/reset-usage",
    t
  );
}
const Ue = {
  getSettings: Yn,
  getNavigationSettings: Zn,
  updateSettings: te,
  testSmtpConnection: ae,
  sendTestEmail: ne,
  getEmailTemplates: ee,
  getEmailTemplate: se,
  updateEmailTemplate: ie,
  restoreOfficialEmailTemplate: re,
  previewEmailTemplate: ce,
  getAdminApiKey: oe,
  regenerateAdminApiKey: ue,
  deleteAdminApiKey: de,
  getOverloadCooldownSettings: le,
  updateOverloadCooldownSettings: me,
  getRateLimit429CooldownSettings: ge,
  updateRateLimit429CooldownSettings: pe,
  getRegistrationEmailBlacklist: fe,
  updateRegistrationEmailBlacklist: ye,
  getPanelRateLimitSettings: we,
  updatePanelRateLimitSettings: he,
  getStreamTimeoutSettings: $e,
  updateStreamTimeoutSettings: be,
  getRectifierSettings: Se,
  updateRectifierSettings: _e,
  getBetaPolicySettings: ve,
  updateBetaPolicySettings: ke,
  getWebSearchEmulationConfig: Ce,
  updateWebSearchEmulationConfig: Ae,
  testWebSearchEmulation: Ie,
  resetWebSearchUsage: Pe
};
async function Re(t, a) {
  const { data: e } = await n.post(
    "/admin/subscriptions/bulk-action",
    t,
    { headers: { "Idempotency-Key": a } }
  );
  return e;
}
async function Oe(t = 1, a = 20, e, s) {
  const { data: i } = await n.get(
    "/admin/subscriptions",
    {
      params: {
        page: t,
        page_size: a,
        ...e
      },
      signal: s == null ? void 0 : s.signal
    }
  );
  return i;
}
async function Te(t) {
  const { data: a } = await n.get(`/admin/subscriptions/${t}`);
  return a;
}
async function xe(t) {
  const { data: a } = await n.get(`/admin/subscriptions/${t}/progress`);
  return a;
}
async function Ee(t) {
  const { data: a } = await n.post("/admin/subscriptions/assign", t);
  return a;
}
async function Me(t) {
  const { data: a } = await n.post(
    "/admin/subscriptions/bulk-assign",
    t
  );
  return a;
}
async function De(t, a) {
  const { data: e } = await n.post(
    `/admin/subscriptions/${t}/extend`,
    a
  );
  return e;
}
async function Be(t) {
  const { data: a } = await n.post(`/admin/subscriptions/${t}/revoke`);
  return a;
}
async function qe(t) {
  const { data: a } = await n.post(`/admin/subscriptions/${t}/restore`);
  return a;
}
async function Le(t, a) {
  const { data: e } = await n.post(
    `/admin/subscriptions/${t}/reset-quota`,
    a
  );
  return e;
}
async function Ke(t, a = 1, e = 20) {
  const { data: s } = await n.get(
    `/admin/groups/${t}/subscriptions`,
    {
      params: { page: a, page_size: e }
    }
  );
  return s;
}
async function Ge(t, a = 1, e = 20) {
  const { data: s } = await n.get(
    `/admin/users/${t}/subscriptions`,
    {
      params: { page: a, page_size: e }
    }
  );
  return s;
}
const ze = {
  list: Oe,
  getById: Te,
  getProgress: xe,
  assign: Ee,
  bulkAssign: Me,
  bulkAction: Re,
  extend: De,
  revoke: Be,
  restore: qe,
  resetQuota: Le,
  listByGroup: Ke,
  listByUser: Ge
};
async function Ne(t, a) {
  const { data: e } = await n.get("/admin/usage", {
    params: t,
    signal: a == null ? void 0 : a.signal
  });
  return e;
}
async function We(t) {
  const { data: a } = await n.get("/admin/usage/stats", {
    params: t
  });
  return a;
}
async function Fe(t) {
  const { data: a } = await n.get("/admin/usage/search-users", {
    params: { q: t }
  });
  return a;
}
async function Qe(t, a) {
  const e = {};
  t !== void 0 && (e.user_id = t), a && (e.q = a);
  const { data: s } = await n.get("/admin/usage/search-api-keys", {
    params: e
  });
  return s;
}
async function He(t, a) {
  const { data: e } = await n.get("/admin/usage/cleanup-tasks", {
    params: t,
    signal: a == null ? void 0 : a.signal
  });
  return e;
}
async function je(t) {
  const { data: a } = await n.post("/admin/usage/cleanup-tasks", t);
  return a;
}
async function Je(t) {
  const { data: a } = await n.post(
    `/admin/usage/cleanup-tasks/${t}/cancel`
  );
  return a;
}
const Ve = {
  list: Ne,
  getStats: We,
  searchUsers: Fe,
  searchApiKeys: Qe,
  listCleanupTasks: He,
  createCleanupTask: je,
  cancelCleanupTask: Je
};
async function Xe(t) {
  const { data: a } = await n.post(
    "/admin/gemini/oauth/auth-url",
    t
  );
  return a;
}
async function Ye(t) {
  const { data: a } = await n.post(
    "/admin/gemini/oauth/exchange-code",
    t
  );
  return a;
}
async function Ze() {
  const { data: t } = await n.get("/admin/gemini/oauth/capabilities");
  return t;
}
const ts = { generateAuthUrl: Xe, exchangeCode: Ye, getCapabilities: Ze };
async function as(t) {
  const { data: a } = await n.post(
    "/admin/antigravity/oauth/auth-url",
    t
  );
  return a;
}
async function ns(t) {
  const { data: a } = await n.post(
    "/admin/antigravity/oauth/exchange-code",
    t
  );
  return a;
}
async function es(t, a) {
  const e = { refresh_token: t };
  a && (e.proxy_id = a);
  const { data: s } = await n.post(
    "/admin/antigravity/oauth/refresh-token",
    e
  );
  return s;
}
const ss = { generateAuthUrl: as, exchangeCode: ns, refreshAntigravityToken: es }, W = 12e4;
async function is() {
  const { data: t } = await n.get("/admin/grok/oauth/capabilities");
  return t;
}
const rs = 3, cs = 9e4, os = 9e4;
function us(t) {
  return Math.ceil(Math.max(1, t) / rs) * cs + os;
}
async function ds(t) {
  const { data: a } = await n.post(
    "/admin/grok/oauth/auth-url",
    t
  );
  return a;
}
async function ls(t) {
  const { data: a } = await n.post(
    "/admin/grok/oauth/exchange-code",
    t
  );
  return a;
}
async function ms(t, a) {
  const e = { refresh_token: t };
  a && (e.proxy_id = a);
  const { data: s } = await n.post(
    "/admin/grok/oauth/refresh-token",
    e
  );
  return s;
}
async function gs(t) {
  const { data: a } = await n.get(`/admin/grok/accounts/${t}/quota`);
  return a;
}
async function ps(t) {
  const { data: a } = await n.post(`/admin/grok/accounts/${t}/reset-quota`);
  return a;
}
async function fs(t) {
  const { data: a } = await n.post(
    "/admin/grok/sso-to-oauth",
    t,
    { timeout: us(t.sso_tokens.length) }
  );
  return a;
}
async function ys(t, a) {
  const e = { sso_token: t };
  a && (e.proxy_id = a);
  const { data: s } = await n.post("/admin/grok/oauth/sso-token", e, {
    timeout: W
  });
  return s;
}
async function ws(t, a) {
  const e = "----", s = t.indexOf(e), i = (s >= 0 ? t.slice(0, s) : t).trim(), r = s >= 0 ? t.slice(s + e.length) : "", c = { email: i, password: r };
  a && (c.proxy_id = a);
  const { data: o } = await n.post("/admin/grok/oauth/password", c, {
    timeout: W
  });
  return o;
}
const hs = {
  generateAuthUrl: ds,
  getCapabilities: is,
  exchangeCode: ls,
  refreshGrokToken: ms,
  queryQuota: gs,
  resetQuota: ps,
  createFromSSO: fs,
  validateSSOToken: ys,
  authorizePassword: ws
};
async function $s(t) {
  const { data: a } = await n.get(
    `/admin/cn-providers/accounts/${t}/quota`
  );
  return a;
}
async function bs(t) {
  const { data: a } = await n.get(
    `/admin/cn-providers/accounts/${t}/balance`
  );
  return a;
}
const Ss = {
  queryQuota: $s,
  queryBalance: bs
};
async function _s() {
  const { data: t } = await n.get("/admin/user-attributes");
  return t;
}
async function vs() {
  const { data: t } = await n.get("/admin/user-attributes", {
    params: { enabled: !0 }
  });
  return t;
}
async function ks(t) {
  const { data: a } = await n.post("/admin/user-attributes", t);
  return a;
}
async function Cs(t, a) {
  const { data: e } = await n.put(
    `/admin/user-attributes/${t}`,
    a
  );
  return e;
}
async function As(t) {
  const { data: a } = await n.delete(`/admin/user-attributes/${t}`);
  return a;
}
async function Is(t) {
  const { data: a } = await n.put("/admin/user-attributes/reorder", {
    ids: t
  });
  return a;
}
async function Ps(t) {
  const { data: a } = await n.get(
    `/admin/users/${t}/attributes`
  );
  return a;
}
async function Us(t, a) {
  const { data: e } = await n.put(
    `/admin/users/${t}/attributes`,
    { values: a }
  );
  return e;
}
async function Rs(t) {
  const { data: a } = await n.post(
    "/admin/user-attributes/batch",
    { user_ids: t }
  );
  return a;
}
const Os = {
  listDefinitions: _s,
  listEnabledDefinitions: vs,
  createDefinition: ks,
  updateDefinition: Cs,
  deleteDefinition: As,
  reorderDefinitions: Is,
  getUserAttributeValues: Ps,
  updateUserAttributeValues: Us,
  getBatchUserAttributes: Rs
};
async function Ts(t, a) {
  const e = {};
  t && (e.platform = t), typeof a == "number" && a > 0 && (e.group_id = a);
  const { data: s } = await n.get("/admin/ops/concurrency", { params: e });
  return s;
}
async function xs() {
  const { data: t } = await n.get("/admin/ops/user-concurrency");
  return t;
}
async function Es(t, a) {
  const e = {};
  t && (e.platform = t), typeof a == "number" && a > 0 && (e.group_id = a);
  const { data: s } = await n.get("/admin/ops/account-availability", { params: e });
  return s;
}
async function Ms(t, a, e) {
  const s = { window: t };
  a && (s.platform = a), typeof e == "number" && e > 0 && (s.group_id = e);
  const { data: i } = await n.get("/admin/ops/realtime-traffic", { params: s });
  return i;
}
const Ds = {
  REALTIME_DISABLED: 4001
}, Bs = "sub2api-admin";
function qs(t, a = {}) {
  let e = null, s = 0;
  const i = Number.isFinite(a.maxReconnectAttempts) ? a.maxReconnectAttempts : 1 / 0, r = a.reconnectBaseDelayMs ?? 1e3, c = a.reconnectMaxDelayMs ?? 3e4;
  let o = null, u = !0, l = !1, g = !1, $ = 0;
  const _ = a.staleTimeoutMs ?? 12e4, Q = a.staleCheckIntervalMs ?? 3e4;
  let b = null;
  const y = (p) => {
    var f;
    (f = a.onStatusChange) == null || f.call(a, p);
  }, S = () => {
    o && (clearTimeout(o), o = null);
  }, v = () => {
    b && (clearInterval(b), b = null);
  }, H = () => {
    v(), !(!_ || _ <= 0) && (b = setInterval(() => {
      if (!u || !e || e.readyState !== WebSocket.OPEN || !$) return;
      Date.now() - $ > _ && e.close();
    }, Q));
  }, j = () => {
    var h;
    if (!u || g && s >= i) return;
    if (typeof navigator < "u" && "onLine" in navigator && !navigator.onLine) {
      y("offline");
      return;
    }
    const p = r * Math.pow(2, s), f = Math.min(p, c), w = Math.floor(Math.random() * 250);
    S(), o = setTimeout(() => {
      s++, k();
    }, f + w), (h = a.onReconnectScheduled) == null || h.call(a, { attempt: s + 1, delayMs: f + w });
  }, T = () => {
    u && (e && (e.readyState === WebSocket.OPEN || e.readyState === WebSocket.CONNECTING) || k());
  }, x = () => {
    y("offline");
  }, k = () => {
    if (!u || l || e && (e.readyState === WebSocket.OPEN || e.readyState === WebSocket.CONNECTING) || g && s >= i) return;
    l = !0, y(g ? "reconnecting" : "connecting");
    const p = a.wsBaseUrl || void 0, f = p ? new URL(`${window.location.protocol === "https:" ? "wss:" : "ws:"}//${p}/api/v1/admin/ops/ws/qps`) : new URL(V("/api/v1/admin/ops/ws/qps").replace(/^http/, "ws")), w = String(a.token ?? localStorage.getItem("auth_token") ?? "").trim(), h = [Bs];
    w && h.push(`jwt.${w}`), e = new WebSocket(f.toString(), h), e.onopen = () => {
      var d;
      s = 0, l = !1, g = !0, S(), $ = Date.now(), H(), y("connected"), (d = a.onOpen) == null || d.call(a);
    }, e.onmessage = (d) => {
      try {
        const m = JSON.parse(d.data);
        $ = Date.now(), t(m);
      } catch (m) {
        console.warn("[OpsWS] Failed to parse message:", m);
      }
    }, e.onerror = (d) => {
      var m;
      console.error("[OpsWS] Connection error:", d), (m = a.onError) == null || m.call(a, d);
    }, e.onclose = (d) => {
      var m, E;
      if (l = !1, (m = a.onClose) == null || m.call(a, d), v(), e = null, d && typeof d.code == "number" && d.code === Ds.REALTIME_DISABLED) {
        u = !1, S(), y("closed"), (E = a.onFatalClose) == null || E.call(a, d);
        return;
      }
      j();
    };
  };
  return window.addEventListener("online", T), window.addEventListener("offline", x), k(), () => {
    u = !1, window.removeEventListener("online", T), window.removeEventListener("offline", x), S(), v(), e && e.close(), e = null, y("closed");
  };
}
async function Ls(t, a = {}) {
  const { data: e } = await n.get("/admin/ops/dashboard/overview", {
    params: t,
    signal: a.signal
  });
  return e;
}
async function Ks(t, a = {}) {
  const { data: e } = await n.get("/admin/ops/dashboard/snapshot-v2", {
    params: t,
    signal: a.signal
  });
  return e;
}
async function Gs(t, a = {}) {
  const { data: e } = await n.get("/admin/ops/dashboard/throughput-trend", {
    params: t,
    signal: a.signal
  });
  return e;
}
async function zs(t, a = {}) {
  const { data: e } = await n.get("/admin/ops/dashboard/latency-histogram", {
    params: t,
    signal: a.signal
  });
  return e;
}
async function Ns(t, a = {}) {
  const { data: e } = await n.get("/admin/ops/dashboard/error-trend", {
    params: t,
    signal: a.signal
  });
  return e;
}
async function Ws(t, a = {}) {
  const { data: e } = await n.get("/admin/ops/dashboard/error-distribution", {
    params: t,
    signal: a.signal
  });
  return e;
}
async function Fs(t, a = {}) {
  const { data: e } = await n.get("/admin/ops/dashboard/openai-token-stats", {
    params: t,
    signal: a.signal
  });
  return e;
}
async function Qs(t) {
  const { data: a } = await n.get("/admin/ops/errors", { params: t });
  return a;
}
async function Hs(t) {
  const { data: a } = await n.get(`/admin/ops/errors/${t}`);
  return a;
}
async function js(t, a) {
  await n.put(`/admin/ops/errors/${t}/resolve`, { resolved: a });
}
async function Js(t) {
  const { data: a } = await n.get("/admin/ops/request-errors", { params: t });
  return a;
}
async function Vs(t) {
  const { data: a } = await n.get("/admin/ops/upstream-errors", { params: t });
  return a;
}
async function Xs(t) {
  const { data: a } = await n.get(`/admin/ops/request-errors/${t}`);
  return a;
}
async function Ys(t) {
  const { data: a } = await n.get(`/admin/ops/upstream-errors/${t}`);
  return a;
}
async function Zs(t, a) {
  await n.put(`/admin/ops/request-errors/${t}/resolve`, { resolved: a });
}
async function ti(t, a) {
  await n.put(`/admin/ops/upstream-errors/${t}/resolve`, { resolved: a });
}
async function ai(t, a = {}, e = {}) {
  const s = { ...a };
  e.include_detail && (s.include_detail = "1");
  const { data: i } = await n.get(`/admin/ops/request-errors/${t}/upstream-errors`, { params: s });
  return i;
}
async function ni(t) {
  const { data: a } = await n.get("/admin/ops/requests", { params: t });
  return a;
}
async function ei() {
  const { data: t } = await n.get("/admin/ops/alert-rules");
  return t;
}
async function si(t) {
  const { data: a } = await n.post("/admin/ops/alert-rules", t);
  return a;
}
async function ii(t, a) {
  const { data: e } = await n.put(`/admin/ops/alert-rules/${t}`, a);
  return e;
}
async function ri(t) {
  await n.delete(`/admin/ops/alert-rules/${t}`);
}
async function ci(t = {}) {
  const { data: a } = await n.get("/admin/ops/alert-events", { params: t });
  return a;
}
async function oi(t) {
  const { data: a } = await n.get(`/admin/ops/alert-events/${t}`);
  return a;
}
async function ui(t, a) {
  await n.put(`/admin/ops/alert-events/${t}/status`, { status: a });
}
async function di(t) {
  await n.post("/admin/ops/alert-silences", t);
}
async function li() {
  const { data: t } = await n.get("/admin/ops/email-notification/config");
  return t;
}
async function mi(t) {
  const { data: a } = await n.put("/admin/ops/email-notification/config", t);
  return a;
}
async function gi() {
  const { data: t } = await n.get("/admin/ops/runtime/alert");
  return t;
}
async function pi(t) {
  const { data: a } = await n.put("/admin/ops/runtime/alert", t);
  return a;
}
async function fi() {
  const { data: t } = await n.get("/admin/ops/runtime/logging");
  return t;
}
async function yi(t) {
  const { data: a } = await n.put("/admin/ops/runtime/logging", t);
  return a;
}
async function wi() {
  const { data: t } = await n.post("/admin/ops/runtime/logging/reset");
  return t;
}
async function hi(t) {
  const { data: a } = await n.get("/admin/ops/system-logs", { params: t });
  return a;
}
async function $i(t) {
  const { data: a } = await n.post("/admin/ops/system-logs/cleanup", t);
  return a;
}
async function bi() {
  const { data: t } = await n.get("/admin/ops/system-logs/health");
  return t;
}
async function Si() {
  const { data: t } = await n.get("/admin/ops/advanced-settings");
  return t;
}
async function _i(t) {
  const { data: a } = await n.put("/admin/ops/advanced-settings", t);
  return a;
}
async function vi() {
  const { data: t } = await n.get("/admin/ops/settings/metric-thresholds");
  return t;
}
async function ki(t) {
  await n.put("/admin/ops/settings/metric-thresholds", t);
}
const Ci = {
  getDashboardSnapshotV2: Ks,
  getDashboardOverview: Ls,
  getThroughputTrend: Gs,
  getLatencyHistogram: zs,
  getErrorTrend: Ns,
  getErrorDistribution: Ws,
  getOpenAITokenStats: Fs,
  getConcurrencyStats: Ts,
  getUserConcurrencyStats: xs,
  getAccountAvailabilityStats: Es,
  getRealtimeTrafficSummary: Ms,
  subscribeQPS: qs,
  // Legacy unified endpoints
  listErrorLogs: Qs,
  getErrorLogDetail: Hs,
  updateErrorResolved: js,
  // New split endpoints
  listRequestErrors: Js,
  listUpstreamErrors: Vs,
  getRequestErrorDetail: Xs,
  getUpstreamErrorDetail: Ys,
  updateRequestErrorResolved: Zs,
  updateUpstreamErrorResolved: ti,
  listRequestErrorUpstreamErrors: ai,
  listRequestDetails: ni,
  listAlertRules: ei,
  createAlertRule: si,
  updateAlertRule: ii,
  deleteAlertRule: ri,
  listAlertEvents: ci,
  getAlertEvent: oi,
  updateAlertEventStatus: ui,
  createAlertSilence: di,
  getEmailNotificationConfig: li,
  updateEmailNotificationConfig: mi,
  getAlertRuntimeSettings: gi,
  updateAlertRuntimeSettings: pi,
  getRuntimeLogConfig: fi,
  updateRuntimeLogConfig: yi,
  resetRuntimeLogConfig: wi,
  getAdvancedSettings: Si,
  updateAdvancedSettings: _i,
  getMetricThresholds: vi,
  updateMetricThresholds: ki,
  listSystemLogs: hi,
  cleanupSystemLogs: $i,
  getSystemLogSinkHealth: bi
};
async function Ai() {
  const { data: t } = await n.get("/admin/error-passthrough-rules");
  return t;
}
async function Ii(t) {
  const { data: a } = await n.get(`/admin/error-passthrough-rules/${t}`);
  return a;
}
async function Pi(t) {
  const { data: a } = await n.post("/admin/error-passthrough-rules", t);
  return a;
}
async function F(t, a) {
  const { data: e } = await n.put(`/admin/error-passthrough-rules/${t}`, a);
  return e;
}
async function Ui(t) {
  const { data: a } = await n.delete(`/admin/error-passthrough-rules/${t}`);
  return a;
}
async function Ri(t, a) {
  return F(t, { enabled: a });
}
const Oi = {
  list: Ai,
  getById: Ii,
  create: Pi,
  update: F,
  delete: Ui,
  toggleEnabled: Ri
};
async function Ti() {
  const { data: t } = await n.get("/admin/data-management/agent/health");
  return t;
}
async function xi() {
  const { data: t } = await n.get("/admin/data-management/config");
  return t;
}
async function Ei(t) {
  const { data: a } = await n.put("/admin/data-management/config", t);
  return a;
}
async function Mi(t) {
  const { data: a } = await n.post("/admin/data-management/s3/test", t);
  return a;
}
async function Di(t) {
  const { data: a } = await n.get(`/admin/data-management/sources/${t}/profiles`);
  return a;
}
async function Bi(t, a) {
  const { data: e } = await n.post(`/admin/data-management/sources/${t}/profiles`, a);
  return e;
}
async function qi(t, a, e) {
  const { data: s } = await n.put(`/admin/data-management/sources/${t}/profiles/${a}`, e);
  return s;
}
async function Li(t, a) {
  await n.delete(`/admin/data-management/sources/${t}/profiles/${a}`);
}
async function Ki(t, a) {
  const { data: e } = await n.post(`/admin/data-management/sources/${t}/profiles/${a}/activate`);
  return e;
}
async function Gi() {
  const { data: t } = await n.get("/admin/data-management/s3/profiles");
  return t;
}
async function zi(t) {
  const { data: a } = await n.post("/admin/data-management/s3/profiles", t);
  return a;
}
async function Ni(t, a) {
  const { data: e } = await n.put(`/admin/data-management/s3/profiles/${t}`, a);
  return e;
}
async function Wi(t) {
  await n.delete(`/admin/data-management/s3/profiles/${t}`);
}
async function Fi(t) {
  const { data: a } = await n.post(`/admin/data-management/s3/profiles/${t}/activate`);
  return a;
}
async function Qi(t) {
  const a = t.idempotency_key ? { "X-Idempotency-Key": t.idempotency_key } : void 0, { data: e } = await n.post(
    "/admin/data-management/backups",
    t,
    { headers: a }
  );
  return e;
}
async function Hi(t) {
  const { data: a } = await n.get("/admin/data-management/backups", {
    params: t
  });
  return a;
}
async function ji(t) {
  const { data: a } = await n.get(`/admin/data-management/backups/${t}`);
  return a;
}
const Ji = {
  getAgentHealth: Ti,
  getConfig: xi,
  updateConfig: Ei,
  listSourceProfiles: Di,
  createSourceProfile: Bi,
  updateSourceProfile: qi,
  deleteSourceProfile: Li,
  setActiveSourceProfile: Ki,
  testS3: Mi,
  listS3Profiles: Gi,
  createS3Profile: zi,
  updateS3Profile: Ni,
  deleteS3Profile: Wi,
  setActiveS3Profile: Fi,
  createBackupJob: Qi,
  listBackupJobs: Hi,
  getBackupJob: ji
};
async function Vi(t, a) {
  const { data: e } = await n.put(`/admin/api-keys/${t}`, {
    group_id: a === null ? 0 : a
  });
  return e;
}
const Xi = {
  updateApiKeyGroup: Vi
};
async function Yi(t) {
  const { data: a } = await n.get(
    `/admin/accounts/${t}/scheduled-test-plans`
  );
  return a ?? [];
}
async function Zi(t) {
  const { data: a } = await n.post(
    "/admin/scheduled-test-plans",
    t
  );
  return a;
}
async function tr(t, a) {
  const { data: e } = await n.put(
    `/admin/scheduled-test-plans/${t}`,
    a
  );
  return e;
}
async function ar(t) {
  await n.delete(`/admin/scheduled-test-plans/${t}`);
}
async function nr(t, a) {
  const { data: e } = await n.get(
    `/admin/scheduled-test-plans/${t}/results`,
    {
      params: a ? { limit: a } : void 0
    }
  );
  return e ?? [];
}
const er = {
  listByAccount: Yi,
  create: Zi,
  update: tr,
  delete: ar,
  listResults: nr
};
async function sr() {
  const { data: t } = await n.get("/admin/backups/s3-config");
  return t;
}
async function ir(t) {
  const { data: a } = await n.put("/admin/backups/s3-config", t);
  return a;
}
async function rr(t) {
  const { data: a } = await n.post("/admin/backups/s3-config/test", t);
  return a;
}
async function cr() {
  const { data: t } = await n.get("/admin/backups/image-storage");
  return t;
}
async function or(t) {
  const { data: a } = await n.put("/admin/backups/image-storage", t);
  return a;
}
async function ur(t) {
  const { data: a } = await n.post(
    "/admin/backups/image-storage/test",
    t
  );
  return a;
}
async function dr() {
  const { data: t } = await n.get("/admin/backups/schedule");
  return t;
}
async function lr(t) {
  const { data: a } = await n.put("/admin/backups/schedule", t);
  return a;
}
async function mr(t) {
  const { data: a } = await n.post("/admin/backups", t || {});
  return a;
}
async function gr() {
  const { data: t } = await n.get("/admin/backups");
  return t;
}
async function pr(t) {
  const { data: a } = await n.get(`/admin/backups/${t}`);
  return a;
}
async function fr(t, a = !1) {
  await n.delete(`/admin/backups/${t}`, a ? { params: { delete_archived: !0 } } : void 0);
}
async function yr(t) {
  const { data: a } = await n.get(`/admin/backups/${t}/download-url`);
  return a;
}
async function wr(t, a) {
  const { data: e } = await n.post(`/admin/backups/${t}/restore`, { password: a });
  return e;
}
const hr = {
  getS3Config: sr,
  updateS3Config: ir,
  testS3Connection: rr,
  getImageStorageConfig: cr,
  updateImageStorageConfig: or,
  testImageStorageConnection: ur,
  getSchedule: dr,
  updateSchedule: lr,
  createBackup: mr,
  listBackups: gr,
  getBackup: pr,
  deleteBackup: fr,
  getDownloadURL: yr,
  restoreBackup: wr
};
async function $r() {
  const { data: t } = await n.get("/admin/tls-fingerprint-profiles");
  return t;
}
async function br(t) {
  const { data: a } = await n.get(`/admin/tls-fingerprint-profiles/${t}`);
  return a;
}
async function Sr(t) {
  const { data: a } = await n.post("/admin/tls-fingerprint-profiles", t);
  return a;
}
async function _r(t, a) {
  const { data: e } = await n.put(`/admin/tls-fingerprint-profiles/${t}`, a);
  return e;
}
async function vr(t) {
  const { data: a } = await n.delete(`/admin/tls-fingerprint-profiles/${t}`);
  return a;
}
const kr = {
  list: $r,
  getById: br,
  create: Sr,
  update: _r,
  delete: vr
};
async function Cr(t = 1, a = 20, e, s) {
  const { data: i } = await n.get("/admin/channels", {
    params: {
      page: t,
      page_size: a,
      ...e
    },
    signal: s == null ? void 0 : s.signal
  });
  return i;
}
async function Ar(t) {
  const { data: a } = await n.get(`/admin/channels/${t}`);
  return a;
}
async function Ir(t) {
  const { data: a } = await n.post("/admin/channels", t);
  return a;
}
async function Pr(t, a) {
  const { data: e } = await n.put(`/admin/channels/${t}`, a);
  return e;
}
async function Ur(t) {
  await n.delete(`/admin/channels/${t}`);
}
async function Rr(t) {
  const { data: a } = await n.get("/admin/channels/model-pricing", {
    params: { model: t }
  });
  return a;
}
async function Or(t) {
  const { data: a } = await n.get("/admin/channels/pricing/sync-models", {
    params: { platform: t }
  });
  return a;
}
const Tr = { list: Cr, getById: Ar, create: Ir, update: Pr, remove: Ur, getModelDefaultPricing: Rr, syncPricingModels: Or };
async function xr(t = {}, a) {
  const { data: e } = await n.get("/admin/channel-monitors", {
    params: t,
    signal: a == null ? void 0 : a.signal
  });
  return e;
}
async function Er(t) {
  const { data: a } = await n.get(`/admin/channel-monitors/${t}`);
  return a;
}
async function Mr(t) {
  const { data: a } = await n.post("/admin/channel-monitors", t);
  return a;
}
const I = /* @__PURE__ */ new Map();
function Dr() {
  var t;
  try {
    const a = (t = globalThis.localStorage) == null ? void 0 : t.getItem("auth_user");
    if (!a) return null;
    const e = JSON.parse(a);
    if (typeof e != "object" || e === null) return null;
    const s = e.id;
    return typeof s != "number" || !Number.isSafeInteger(s) || s <= 0 ? null : String(s);
  } catch {
    return null;
  }
}
function Br(t) {
  const a = Dr();
  return a ? {
    adminID: a,
    key: `sub2api:admin:channel-monitor-duplicate:${a}:${t}`
  } : null;
}
function qr(t) {
  var a;
  try {
    return ((a = globalThis.sessionStorage) == null ? void 0 : a.getItem(t)) ?? null;
  } catch {
    return null;
  }
}
function B(t, a) {
  var e, s;
  try {
    a ? (e = globalThis.sessionStorage) == null || e.setItem(t, a) : (s = globalThis.sessionStorage) == null || s.removeItem(t);
  } catch {
  }
}
async function Lr(t) {
  var i, r;
  const a = Br(t);
  let e = a ? I.get(a.key) ?? qr(a.key) : null;
  if (!e) {
    const c = ((r = (i = globalThis.crypto) == null ? void 0 : i.randomUUID) == null ? void 0 : r.call(i)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    e = `channel-monitor-duplicate-${(a == null ? void 0 : a.adminID) ?? "unknown-admin"}-${t}-${c}`;
  }
  a && (I.set(a.key, e), B(a.key, e));
  const { data: s } = await n.post(
    `/admin/channel-monitors/${t}/duplicate`,
    void 0,
    { headers: { "Idempotency-Key": e } }
  );
  return a && (I.delete(a.key), B(a.key, null)), s;
}
async function Kr(t, a) {
  const { data: e } = await n.put(`/admin/channel-monitors/${t}`, a);
  return e;
}
async function Gr(t) {
  await n.delete(`/admin/channel-monitors/${t}`);
}
async function zr(t) {
  const { data: a } = await n.post(`/admin/channel-monitors/${t}/run`);
  return a;
}
async function Nr(t, a = {}) {
  const { data: e } = await n.get(
    `/admin/channel-monitors/${t}/history`,
    { params: a }
  );
  return e;
}
const Wr = {
  list: xr,
  get: Er,
  create: Mr,
  duplicate: Lr,
  update: Kr,
  del: Gr,
  runNow: zr,
  listHistory: Nr
};
async function Fr(t = {}) {
  const { data: a } = await n.get("/admin/channel-monitor-templates", {
    params: t
  });
  return a;
}
async function Qr(t) {
  const { data: a } = await n.get(
    `/admin/channel-monitor-templates/${t}`
  );
  return a;
}
async function Hr(t) {
  const { data: a } = await n.post(
    "/admin/channel-monitor-templates",
    t
  );
  return a;
}
async function jr(t, a) {
  const { data: e } = await n.put(
    `/admin/channel-monitor-templates/${t}`,
    a
  );
  return e;
}
async function Jr(t) {
  await n.delete(`/admin/channel-monitor-templates/${t}`);
}
async function Vr(t, a) {
  const { data: e } = await n.post(
    `/admin/channel-monitor-templates/${t}/apply`,
    { monitor_ids: a }
  );
  return e;
}
async function Xr(t) {
  const { data: a } = await n.get(
    `/admin/channel-monitor-templates/${t}/monitors`
  );
  return a;
}
const Yr = {
  list: Fr,
  get: Qr,
  create: Hr,
  update: jr,
  del: Jr,
  apply: Vr,
  listAssociatedMonitors: Xr
}, Zr = {
  // ==================== Config ====================
  /** Get payment configuration (admin view) */
  getConfig() {
    return n.get("/admin/payment/config");
  },
  /** Update payment configuration */
  updateConfig(t) {
    return n.put("/admin/payment/config", t);
  },
  // ==================== Dashboard ====================
  /** Get payment dashboard statistics */
  getDashboard(t) {
    return n.get("/admin/payment/dashboard", {
      params: t ? { days: t } : void 0
    });
  },
  // ==================== Orders ====================
  /** Get all orders (paginated, with filters) */
  getOrders(t) {
    return n.get("/admin/payment/orders", { params: t });
  },
  /** Get a specific order by ID */
  getOrder(t) {
    return n.get(`/admin/payment/orders/${t}`);
  },
  /** Cancel an order (admin) */
  cancelOrder(t) {
    return n.post(`/admin/payment/orders/${t}/cancel`);
  },
  /** Retry recharge for a failed order */
  retryRecharge(t) {
    return n.post(`/admin/payment/orders/${t}/retry`);
  },
  /** Process a refund */
  refundOrder(t, a) {
    return n.post(`/admin/payment/orders/${t}/refund`, a);
  },
  /** Query and finalize a pending refund */
  queryRefund(t) {
    return n.post(`/admin/payment/orders/${t}/refund/query`);
  },
  // ==================== Channels ====================
  /** Get all payment channels */
  getChannels() {
    return n.get("/admin/payment/channels");
  },
  /** Create a payment channel */
  createChannel(t) {
    return n.post("/admin/payment/channels", t);
  },
  /** Update a payment channel */
  updateChannel(t, a) {
    return n.put(`/admin/payment/channels/${t}`, a);
  },
  /** Delete a payment channel */
  deleteChannel(t) {
    return n.delete(`/admin/payment/channels/${t}`);
  },
  // ==================== Subscription Plans ====================
  /** Get all subscription plans */
  getPlans() {
    return n.get("/admin/payment/plans");
  },
  /** Create a subscription plan */
  createPlan(t) {
    return n.post("/admin/payment/plans", t);
  },
  /** Update a subscription plan */
  updatePlan(t, a) {
    return n.put(`/admin/payment/plans/${t}`, a);
  },
  /** Delete a subscription plan */
  deletePlan(t) {
    return n.delete(`/admin/payment/plans/${t}`);
  },
  // ==================== Provider Instances ====================
  /** Get all provider instances */
  getProviders() {
    return n.get("/admin/payment/providers");
  },
  /** Create a provider instance */
  createProvider(t) {
    return n.post("/admin/payment/providers", t);
  },
  /** Update a provider instance */
  updateProvider(t, a) {
    return n.put(`/admin/payment/providers/${t}`, a);
  },
  /** Delete a provider instance */
  deleteProvider(t) {
    return n.delete(`/admin/payment/providers/${t}`);
  }
};
async function tc(t = {}) {
  const { data: a } = await n.get(
    "/admin/affiliates/users",
    {
      params: {
        page: t.page ?? 1,
        page_size: t.page_size ?? 20,
        search: t.search ?? ""
      }
    }
  );
  return a;
}
async function ac(t) {
  const { data: a } = await n.get(
    "/admin/affiliates/users/lookup",
    { params: { q: t } }
  );
  return a;
}
async function nc(t, a) {
  const { data: e } = await n.put(
    `/admin/affiliates/users/${t}`,
    a
  );
  return e;
}
async function ec(t) {
  const { data: a } = await n.delete(
    `/admin/affiliates/users/${t}`
  );
  return a;
}
async function sc(t) {
  const { data: a } = await n.post(
    "/admin/affiliates/users/batch-rate",
    t
  );
  return a;
}
function O(t = {}) {
  return {
    page: t.page ?? 1,
    page_size: t.page_size ?? 20,
    search: t.search ?? "",
    inviter_id: t.inviter_id || void 0,
    start_at: t.start_at || void 0,
    end_at: t.end_at || void 0,
    sort_by: t.sort_by || void 0,
    sort_order: t.sort_order || void 0,
    timezone: t.timezone || void 0
  };
}
async function ic(t = {}) {
  const { data: a } = await n.get(
    "/admin/affiliates/invites",
    { params: O(t) }
  );
  return a;
}
async function rc(t) {
  const { data: a } = await n.post(
    "/admin/affiliates/invites",
    t
  );
  return a;
}
async function cc(t = {}) {
  const { data: a } = await n.get(
    "/admin/affiliates/rebates",
    { params: O(t) }
  );
  return a;
}
async function oc(t = {}) {
  const { data: a } = await n.get(
    "/admin/affiliates/transfers",
    { params: O(t) }
  );
  return a;
}
async function uc(t) {
  const { data: a } = await n.get(
    `/admin/affiliates/users/${t}/overview`
  );
  return a;
}
async function dc(t, a, e) {
  var i;
  const s = await n.post(
    `/admin/affiliates/users/${t}/withdraw`,
    a,
    { headers: { "Idempotency-Key": e } }
  );
  return {
    result: s.data,
    replayed: ((i = s.headers) == null ? void 0 : i["x-idempotency-replayed"]) === "true"
  };
}
const lc = {
  listUsers: tc,
  lookupUsers: ac,
  updateUserSettings: nc,
  clearUserSettings: ec,
  batchSetRate: sc,
  listInviteRecords: ic,
  bindRelationship: rc,
  listRebateRecords: cc,
  listTransferRecords: oc,
  getUserOverview: uc,
  withdrawUserQuota: dc
};
async function mc() {
  const { data: t } = await n.get("/admin/risk-control/config");
  return t;
}
async function gc(t = {}) {
  const a = {};
  t.search && (a.search = t.search), t.all_groups !== void 0 && (a.all_groups = t.all_groups), t.group_ids && t.group_ids.length > 0 && (a.group_ids = t.group_ids.join(",")), t.limit !== void 0 && (a.limit = t.limit);
  const { data: e } = await n.get(
    "/admin/risk-control/accounts/search",
    { params: a }
  );
  return e;
}
async function pc(t) {
  const { data: a } = await n.put("/admin/risk-control/config", t);
  return a;
}
async function fc() {
  const { data: t } = await n.get("/admin/risk-control/status");
  return t;
}
async function yc(t = {}) {
  const { data: a } = await n.post("/admin/risk-control/api-keys/test", t);
  return a;
}
async function wc(t = {}) {
  const { data: a } = await n.get("/admin/risk-control/logs", {
    params: t
  });
  return a;
}
async function hc(t) {
  const { data: a } = await n.post(
    `/admin/risk-control/users/${t}/unban`
  );
  return a;
}
async function $c(t) {
  const { data: a } = await n.delete("/admin/risk-control/hashes", {
    data: { input_hash: t }
  });
  return a;
}
async function bc() {
  const { data: t } = await n.delete("/admin/risk-control/hashes/all");
  return t;
}
const Sc = {
  getConfig: mc,
  updateConfig: pc,
  searchAccounts: gc,
  getStatus: fc,
  testAPIKeys: yc,
  listLogs: wc,
  unbanUser: hc,
  deleteFlaggedHash: $c,
  clearFlaggedHashes: bc
}, _c = {
  async getStatus() {
    const { data: t } = await n.get("/admin/compliance");
    return t;
  },
  async accept(t) {
    const { data: a } = await n.post("/admin/compliance/accept", t);
    return a;
  }
};
async function vc(t) {
  const { data: a } = await n.get("/admin/audit-logs", { params: t });
  return a;
}
async function kc(t) {
  const { data: a } = await n.get(`/admin/audit-logs/${t}`);
  return a;
}
async function Cc(t) {
  const { data: a } = await n.post("/admin/audit-logs/clear", { totp_code: t });
  return a;
}
const Ac = {
  list: vc,
  get: kc,
  clear: Cc
};
async function Ic() {
  const { data: t } = await n.get("/admin/plugins");
  return t;
}
async function Pc(t) {
  const a = new FormData();
  a.append("plugin", t);
  const { data: e } = await n.post("/admin/plugins/upload", a, {
    headers: { "Content-Type": "multipart/form-data" },
    timeout: 12e4
  });
  return e;
}
async function Uc(t, a, e) {
  const { data: s } = await n.post(`/admin/plugins/${t}/enable`, {
    rollout_percent: a,
    accept_untested: e
  });
  return s;
}
async function Rc(t) {
  const { data: a } = await n.post(`/admin/plugins/${t}/disable`);
  return a;
}
async function Oc(t) {
  await n.delete(`/admin/plugins/${t}`);
}
async function Tc(t) {
  const { data: a } = await n.get(`/admin/plugins/${t}/config`);
  return a;
}
async function xc(t, a) {
  const { data: e } = await n.put(`/admin/plugins/${t}/config`, a);
  return e;
}
async function Ec(t) {
  const { data: a } = await n.post(`/admin/plugins/${t}/test`);
  return a;
}
async function Mc(t) {
  const { data: a } = await n.get(`/admin/plugins/${t}/status`);
  return a;
}
async function Dc(t) {
  const { data: a } = await n.post(`/admin/plugins/${t}/ui-session`);
  return a;
}
const Bc = {
  list: Ic,
  upload: Pc,
  enable: Uc,
  disable: Rc,
  remove: Oc,
  getConfig: Tc,
  saveConfig: xc,
  test: Ec,
  status: Mc,
  createUISession: Dc
}, Gc = {
  dashboard: J,
  users: $t,
  groups: Jt,
  accounts: ln,
  proxies: In,
  redeem: Bn,
  promo: Wn,
  announcements: Xn,
  settings: Ue,
  system: X,
  subscriptions: ze,
  usage: Ve,
  gemini: ts,
  antigravity: ss,
  grok: hs,
  cnProviders: Ss,
  userAttributes: Os,
  ops: Ci,
  errorPassthrough: Oi,
  dataManagement: Ji,
  apiKeys: Xi,
  scheduledTests: er,
  backup: hr,
  tlsFingerprintProfiles: kr,
  channels: Tr,
  channelMonitor: Wr,
  channelMonitorTemplate: Yr,
  payment: Zr,
  affiliates: lc,
  riskControl: Sc,
  compliance: _c,
  audit: Ac,
  plugins: Bc
}, { t: q } = tt.global;
function qc() {
  return !!(navigator.clipboard && window.isSecureContext);
}
function L(t) {
  const a = document.createElement("textarea");
  a.value = t, a.setAttribute("readonly", "true"), a.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none", document.body.appendChild(a), a.focus({ preventScroll: !0 }), a.select(), a.setSelectionRange(0, a.value.length);
  try {
    return document.execCommand("copy");
  } catch {
    return !1;
  } finally {
    document.body.removeChild(a);
  }
}
function zc() {
  const t = Y(), a = Z(!1);
  return { copied: a, copyToClipboard: async (s, i) => {
    if (!s) return !1;
    let r = !1;
    if (qc())
      try {
        await navigator.clipboard.writeText(s), r = !0;
      } catch {
        r = L(s);
      }
    else
      r = L(s);
    return r ? (a.value = !0, t.showSuccess(i || q("common.copiedToClipboard")), setTimeout(() => {
      a.value = !1;
    }, 2e3)) : t.showError(q("common.copyFailed")), r;
  } };
}
export {
  Gc as a,
  Ve as b,
  ln as c,
  Qs as l,
  Ci as o,
  zc as u
};
