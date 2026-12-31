import { Y as e, a4 as Ft, af as Ht, ag as Vt, r as ct, ah as jt, d as At, c as xt, w as Z, b as Qt, o as Jt, f as U, g as C, A as X, z as O, q as K, P as ot, j, _ as G, n as z, B as Q, T as Yt, R as Zt, I as it, a as T, s as k, C as tt, e as S, l as Xt, h as N, x as ta, m as aa, v as ea, F as na, p as sa, i as oa, y as ia } from "./cnProviderAdminLeaf-Cu_XRRMi.js";
import { v as ra, _ as ca } from "./BaseDialog.vue_vue_type_script_setup_true_lang-Asex5-uY.js";
async function ua() {
  const { data: t } = await e.get("/admin/dashboard/stats");
  return t;
}
async function da() {
  const { data: t } = await e.get("/admin/dashboard/realtime");
  return t;
}
async function la(t) {
  const { data: a } = await e.get("/admin/dashboard/trend", { params: t });
  return a;
}
async function pa(t) {
  const { data: a } = await e.get("/admin/dashboard/models", { params: t });
  return a;
}
async function ma(t) {
  const { data: a } = await e.get("/admin/dashboard/groups", { params: t });
  return a;
}
async function Ru(t) {
  const { data: a } = await e.get("/admin/dashboard/user-breakdown", {
    params: t
  });
  return a;
}
async function ga(t) {
  const { data: a } = await e.get("/admin/dashboard/snapshot-v2", {
    params: t
  });
  return a;
}
async function fa(t) {
  const { data: a } = await e.get("/admin/dashboard/api-keys-trend", {
    params: t
  });
  return a;
}
async function ya(t) {
  const { data: a } = await e.get("/admin/dashboard/users-trend", {
    params: t
  });
  return a;
}
async function ha(t) {
  const { data: a } = await e.get("/admin/dashboard/users-ranking", {
    params: t
  });
  return a;
}
async function wa(t) {
  const { data: a } = await e.post("/admin/dashboard/users-usage", {
    user_ids: t
  });
  return a;
}
async function ba(t) {
  const { data: a } = await e.post(
    "/admin/dashboard/api-keys-usage",
    {
      api_key_ids: t
    }
  );
  return a;
}
const _a = {
  getStats: ua,
  getRealtimeMetrics: da,
  getUsageTrend: la,
  getModelStats: pa,
  getGroupStats: ma,
  getSnapshotV2: ga,
  getApiKeyUsageTrend: fa,
  getUserUsageTrend: ya,
  getUserSpendingRanking: ha,
  getBatchUsersUsage: wa,
  getBatchApiKeysUsage: ba
}, va = [{ id: "anthropic", display_name: "Anthropic", gateway: "anthropic", cn_provider: !1, litellm_provider: "anthropic" }, { id: "openai", display_name: "OpenAI", gateway: "openai", cn_provider: !1, litellm_provider: "openai" }, { id: "gemini", display_name: "Gemini", gateway: "gemini", cn_provider: !1, litellm_provider: "gemini" }, { id: "antigravity", display_name: "Antigravity", gateway: "antigravity", cn_provider: !1, litellm_provider: "anthropic" }, { id: "grok", display_name: "Grok", gateway: "openai", cn_provider: !1, litellm_provider: "xai" }, { id: "kimi", display_name: "Kimi", gateway: "openai", cn_provider: !0, litellm_provider: "moonshot", multi_protocol: { default_mode: "payg", routing: "by_inbound", modes: [{ mode: "payg", base_urls: { anthropic: "https://api.moonshot.cn/anthropic", chat_completions: "https://api.moonshot.cn/v1", responses: "https://api.moonshot.cn/v1" } }, { mode: "coding", base_urls: { anthropic: "https://api.kimi.com/coding", chat_completions: "https://api.kimi.com/coding/v1", responses: "https://api.kimi.com/coding/v1" } }] } }, { id: "zhipu", display_name: "Zhipu GLM", gateway: "openai", cn_provider: !0, litellm_provider: "zhipu", multi_protocol: { default_mode: "payg", routing: "by_inbound", modes: [{ mode: "payg", base_urls: { anthropic: "https://open.bigmodel.cn/api/anthropic", chat_completions: "https://open.bigmodel.cn/api/paas/v4" } }, { mode: "coding", base_urls: { anthropic: "https://open.bigmodel.cn/api/anthropic", chat_completions: "https://open.bigmodel.cn/api/coding/paas/v4" } }] } }, { id: "deepseek", display_name: "DeepSeek", gateway: "openai", cn_provider: !0, litellm_provider: "deepseek", multi_protocol: { default_mode: "payg", routing: "by_inbound", responses_path: "/responses", modes: [{ mode: "payg", base_urls: { anthropic: "https://api.deepseek.com/anthropic", chat_completions: "https://api.deepseek.com", responses: "https://api.deepseek.com" } }] } }, { id: "minimax", display_name: "MiniMax", gateway: "openai", cn_provider: !0, litellm_provider: "minimax", multi_protocol: { default_mode: "payg", routing: "by_inbound", modes: [{ mode: "payg", base_urls: { anthropic: "https://api.minimaxi.com/anthropic", chat_completions: "https://api.minimaxi.com/v1", responses: "https://api.minimaxi.com/v1" } }, { mode: "coding", base_urls: { anthropic: "https://api.minimaxi.com/anthropic", chat_completions: "https://api.minimaxi.com/v1", responses: "https://api.minimaxi.com/v1" } }] } }, { id: "opencode_go", display_name: "OpenCode", gateway: "openai", cn_provider: !1, litellm_provider: "opencode-go", multi_protocol: { default_mode: "go", routing: "by_model", modes: [{ mode: "go", base_urls: { anthropic: "https://opencode.ai/zen/go", chat_completions: "https://opencode.ai/zen/go/v1", responses: "https://opencode.ai/zen/go/v1" }, protocol_rules: [{ pattern: "grok-*", protocol: "responses" }, { pattern: "gpt-*", protocol: "responses" }, { pattern: "muse-spark-*", protocol: "responses" }, { pattern: "minimax-*", protocol: "anthropic" }, { pattern: "qwen*", protocol: "anthropic" }] }, { mode: "zen", base_urls: { anthropic: "https://opencode.ai/zen", chat_completions: "https://opencode.ai/zen/v1", responses: "https://opencode.ai/zen/v1" }, protocol_rules: [{ pattern: "grok-*", protocol: "responses" }, { pattern: "gpt-*", protocol: "responses" }, { pattern: "muse-spark-*", protocol: "responses" }, { pattern: "claude-*", protocol: "anthropic" }, { pattern: "qwen3.8-max", protocol: "chat_completions" }, { pattern: "qwen*", protocol: "anthropic" }] }] } }, { id: "typesafe", display_name: "TypeSafe / Jev", gateway: "anthropic", cn_provider: !1, litellm_provider: "typesafe" }, { id: "command_code", display_name: "Command Code", gateway: "openai", cn_provider: !1, multi_protocol: { default_mode: "payg", routing: "by_model", model_catalog: !0, modes: [{ mode: "payg", base_urls: { anthropic: "https://api.commandcode.ai/provider", chat_completions: "https://api.commandcode.ai/provider/v1", responses: "https://api.commandcode.ai/provider/v1" }, protocol_rules: [{ pattern: "claude-*", protocol: "anthropic" }, { pattern: "gpt-*", protocol: "responses", protocols: ["responses", "chat_completions"] }] }] } }, { id: "cline", display_name: "Cline", gateway: "openai", cn_provider: !1, multi_protocol: { default_mode: "payg", routing: "by_inbound", modes: [{ mode: "payg", base_urls: { chat_completions: "https://api.cline.bot/api/v1" } }] } }, { id: "ollama_cloud", display_name: "Ollama Cloud", gateway: "openai", cn_provider: !1, multi_protocol: { default_mode: "ollama_legacy", default_api_protocol: "adaptive", routing: "by_inbound", modes: [{ mode: "ollama_legacy", base_urls: { anthropic: "https://ollama.com", chat_completions: "https://ollama.com/v1", responses: "https://ollama.com/v1" } }, { mode: "ollama_credits", base_urls: { anthropic: "https://ollama.com", chat_completions: "https://ollama.com/v1", responses: "https://ollama.com/v1" } }] } }], $a = ["anthropic", "gemini", "openai", "antigravity", "grok", "kimi", "zhipu", "deepseek", "minimax", "opencode_go", "typesafe", "command_code", "cline", "ollama_cloud"], Sa = {
  platforms: va,
  composite_precedence: $a
}, ka = Sa, Tt = Ft(ka);
function It() {
  return Tt.value.platforms;
}
function Ot() {
  return It().map((t) => t.id);
}
function ut(t) {
  if (t)
    return Tt.value.platforms.find((a) => a.id === t);
}
function Mu(t) {
  const a = ut(t == null ? void 0 : t.trim().toLowerCase());
  return a ? !!a.multi_protocol || ["anthropic", "openai", "gemini", "antigravity", "grok"].includes(a.id) : !1;
}
function Uu(t) {
  var a, n;
  return !!((n = (a = ut(t == null ? void 0 : t.trim().toLowerCase())) == null ? void 0 : a.litellm_provider) != null && n.trim());
}
function Ca(t) {
  var a;
  return ((a = ut(t)) == null ? void 0 : a.multi_protocol) ?? void 0;
}
function Eu(t, a) {
  const n = Ca(t);
  if (!n) return;
  const s = (a ?? "").trim();
  return n.modes.find((o) => o.mode === s) ?? n.modes.find((o) => o.mode === n.default_mode) ?? n.modes[0];
}
async function Aa(t = 1, a = 20, n, s) {
  const o = {
    page: t,
    page_size: a,
    status: n == null ? void 0 : n.status,
    role: n == null ? void 0 : n.role,
    search: n == null ? void 0 : n.search,
    group_name: n == null ? void 0 : n.group_name,
    api_key_group_id: n == null ? void 0 : n.api_key_group_id,
    include_subscriptions: n == null ? void 0 : n.include_subscriptions,
    affiliate_view: n == null ? void 0 : n.affiliate_view,
    sort_by: n == null ? void 0 : n.sort_by,
    sort_order: n == null ? void 0 : n.sort_order
  };
  if (n != null && n.attributes)
    for (const [d, p] of Object.entries(n.attributes))
      p && (o[`attr[${d}]`] = p);
  const { data: r } = await e.get("/admin/users", {
    params: o,
    signal: s == null ? void 0 : s.signal
  });
  return r;
}
async function xa(t, a = !1) {
  const n = a ? `/admin/users/${t}?include_deleted=true` : `/admin/users/${t}`, { data: s } = await e.get(n);
  return s;
}
async function Ta(t) {
  const { data: a } = await e.post("/admin/users", t);
  return a;
}
async function dt(t, a) {
  const { data: n } = await e.put(`/admin/users/${t}`, a);
  return n;
}
async function Ia(t) {
  const { data: a } = await e.delete(`/admin/users/${t}`);
  return a;
}
async function Oa(t, a, n = "set", s) {
  const { data: o } = await e.post(`/admin/users/${t}/balance`, {
    balance: a,
    operation: n,
    notes: s || ""
  });
  return o;
}
async function Pa(t, a) {
  return dt(t, { concurrency: a });
}
async function Ra(t) {
  const { data: a } = await e.post(
    "/admin/users/batch-limits",
    t
  );
  return a;
}
async function Ma(t) {
  const { data: a } = await e.post(
    "/admin/users/blacklist-matches",
    { emails: t }
  );
  return a;
}
async function Ua(t) {
  const { data: a } = await e.post("/admin/users/batch-disable", {
    user_ids: t
  });
  return a;
}
async function Ea(t, a) {
  return dt(t, { status: a });
}
async function Da(t) {
  const { data: a } = await e.get(`/admin/users/${t}/api-keys`);
  return a;
}
async function Ba(t, a = "month") {
  const { data: n } = await e.get(`/admin/users/${t}/usage`, {
    params: { period: a }
  });
  return n;
}
async function La(t, a = 1, n = 20, s) {
  const o = { page: a, page_size: n };
  s && (o.type = s);
  const { data: r } = await e.get(
    `/admin/users/${t}/balance-history`,
    { params: o }
  );
  return r;
}
async function za(t, a, n) {
  const { data: s } = await e.post(
    `/admin/users/${t}/replace-group`,
    { old_group_id: a, new_group_id: n }
  );
  return s;
}
async function Ka(t, a) {
  const { data: n } = await e.post(
    `/admin/users/${t}/auth-identities`,
    a
  );
  return n;
}
async function Na(t) {
  const { data: a } = await e.get(
    `/admin/users/${t}/platform-quotas`
  );
  return a;
}
async function qa(t, a) {
  const { data: n } = await e.put(
    `/admin/users/${t}/platform-quotas`,
    { quotas: a }
  );
  return n;
}
async function Ga(t, a, n) {
  const { data: s } = await e.post(
    `/admin/users/${t}/platform-quotas/reset`,
    { platform: a, window: n }
  );
  return s;
}
const Wa = {
  list: Aa,
  getById: xa,
  create: Ta,
  update: dt,
  delete: Ia,
  updateBalance: Oa,
  updateConcurrency: Pa,
  batchUpdateLimits: Ra,
  findBlacklistedEmailUsers: Ma,
  batchDisable: Ua,
  toggleStatus: Ea,
  getUserApiKeys: Da,
  getUserUsageStats: Ba,
  getUserBalanceHistory: La,
  replaceGroup: za,
  bindUserAuthIdentity: Ka,
  getPlatformQuotas: Na,
  updatePlatformQuotas: qa,
  resetPlatformQuotaWindow: Ga
};
async function Fa(t = 1, a = 20, n, s) {
  const { data: o } = await e.get("/admin/groups", {
    params: {
      page: t,
      page_size: a,
      ...n
    },
    signal: s == null ? void 0 : s.signal
  });
  return o;
}
async function Pt(t) {
  const { data: a } = await e.get("/admin/groups/all", {
    params: t ? { platform: t } : void 0
  });
  return a;
}
async function Ha() {
  const { data: t } = await e.get("/admin/groups/all", {
    params: { include_inactive: !0 }
  });
  return t;
}
async function Va(t) {
  return Pt(t);
}
async function ja() {
  const { data: t } = await e.get("/admin/groups/live-capability");
  return t;
}
async function Qa(t) {
  const { data: a } = await e.get(`/admin/groups/${t}`);
  return a;
}
async function Ja(t, a) {
  const { data: n } = await e.get(
    `/admin/groups/${t}/model-allowlist-candidates`,
    {
      params: a ? { platform: a } : void 0
    }
  );
  return n.models || [];
}
async function Ya(t) {
  const { data: a } = await e.post("/admin/groups", t);
  return a;
}
const at = /* @__PURE__ */ new Map();
function Za() {
  var t;
  try {
    const a = (t = globalThis.localStorage) == null ? void 0 : t.getItem("auth_user");
    if (!a) return null;
    const n = JSON.parse(a);
    if (typeof n != "object" || n === null) return null;
    const s = n.id;
    return typeof s != "number" || !Number.isSafeInteger(s) || s <= 0 ? null : String(s);
  } catch {
    return null;
  }
}
function Xa(t) {
  const a = Za();
  return a ? {
    adminID: a,
    key: `sub2api:admin:group-duplicate:${a}:${t}`
  } : null;
}
function te(t) {
  var a;
  try {
    return ((a = globalThis.sessionStorage) == null ? void 0 : a.getItem(t)) ?? null;
  } catch {
    return null;
  }
}
function _t(t, a) {
  var n, s;
  try {
    a ? (n = globalThis.sessionStorage) == null || n.setItem(t, a) : (s = globalThis.sessionStorage) == null || s.removeItem(t);
  } catch {
  }
}
async function ae(t) {
  var o, r;
  const a = Xa(t);
  let n = a ? at.get(a.key) ?? te(a.key) : null;
  if (!n) {
    const d = ((r = (o = globalThis.crypto) == null ? void 0 : o.randomUUID) == null ? void 0 : r.call(o)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    n = `group-duplicate-${(a == null ? void 0 : a.adminID) ?? "unknown-admin"}-${t}-${d}`;
  }
  a && (at.set(a.key, n), _t(a.key, n));
  const { data: s } = await e.post(`/admin/groups/${t}/duplicate`, void 0, {
    headers: { "Idempotency-Key": n }
  });
  return a && (at.delete(a.key), _t(a.key, null)), s;
}
async function Rt(t, a) {
  const { data: n } = await e.put(`/admin/groups/${t}`, a);
  return n;
}
async function ee(t) {
  const { data: a } = await e.delete(`/admin/groups/${t}`);
  return a;
}
async function ne(t, a) {
  return Rt(t, { status: a });
}
async function se(t) {
  const { data: a } = await e.get(`/admin/groups/${t}/stats`);
  return a;
}
async function oe(t, a = 1, n = 20) {
  const { data: s } = await e.get(`/admin/groups/${t}/api-keys`, {
    params: { page: a, page_size: n }
  });
  return s;
}
async function ie(t) {
  const { data: a } = await e.get(`/admin/groups/${t}/composite-routes`);
  return a;
}
async function re(t, a) {
  const { data: n } = await e.post(
    `/admin/groups/${t}/composite-routes`,
    a
  );
  return n;
}
async function ce(t, a, n) {
  const { data: s } = await e.put(
    `/admin/groups/${t}/composite-routes/${a}`,
    n
  );
  return s;
}
async function ue(t, a) {
  const { data: n } = await e.delete(
    `/admin/groups/${t}/composite-routes/${a}`
  );
  return n;
}
async function de(t, a) {
  const { data: n } = await e.post(
    `/admin/groups/${t}/composite-routes/preview`,
    a
  );
  return n;
}
async function le(t) {
  const { data: a } = await e.get(
    `/admin/groups/${t}/rate-multipliers`
  );
  return a;
}
async function pe(t) {
  const { data: a } = await e.put("/admin/groups/sort-order", {
    updates: t
  });
  return a;
}
async function me(t) {
  const { data: a } = await e.delete(`/admin/groups/${t}/rate-multipliers`);
  return a;
}
async function ge(t, a) {
  const { data: n } = await e.put(
    `/admin/groups/${t}/rate-multipliers`,
    { entries: a }
  );
  return n;
}
async function fe(t) {
  const { data: a } = await e.get(
    `/admin/groups/${t}/rate-multipliers`
  );
  return a.filter((n) => n.rpm_override != null).map((n) => ({
    user_id: n.user_id,
    user_name: n.user_name,
    user_email: n.user_email,
    user_notes: n.user_notes,
    user_status: n.user_status,
    rpm_override: n.rpm_override
  }));
}
async function ye(t, a) {
  const { data: n } = await e.put(
    `/admin/groups/${t}/rpm-overrides`,
    { entries: a }
  );
  return n;
}
async function he(t) {
  const { data: a } = await e.delete(`/admin/groups/${t}/rpm-overrides`);
  return a;
}
async function we() {
  const { data: t } = await e.get("/admin/groups/usage-summary");
  return t;
}
async function be() {
  const { data: t } = await e.get("/admin/groups/capacity-summary");
  return t;
}
const _e = {
  list: Fa,
  getAll: Pt,
  getByPlatform: Va,
  getAllIncludingInactive: Ha,
  getLiveCapability: ja,
  getById: Qa,
  getModelAllowlistCandidates: Ja,
  create: Ya,
  duplicate: ae,
  update: Rt,
  delete: ee,
  toggleStatus: ne,
  getStats: se,
  getGroupApiKeys: oe,
  listCompositeRoutes: ie,
  createCompositeRoute: re,
  updateCompositeRoute: ce,
  deleteCompositeRoute: ue,
  previewCompositeRoute: de,
  getGroupRateMultipliers: le,
  clearGroupRateMultipliers: me,
  batchSetGroupRateMultipliers: ge,
  getGroupRPMOverrides: fe,
  clearGroupRPMOverrides: he,
  batchSetGroupRPMOverrides: ye,
  updateSortOrder: pe,
  getUsageSummary: we,
  getCapacitySummary: be
};
async function ve(t = 1, a = 20, n, s) {
  const { data: o } = await e.get("/admin/accounts", {
    params: {
      page: t,
      page_size: a,
      ...n
    },
    signal: s == null ? void 0 : s.signal
  });
  return o;
}
async function $e(t = 1, a = 20, n, s) {
  var p;
  const o = {};
  s != null && s.etag && (o["If-None-Match"] = s.etag);
  const r = await e.get("/admin/accounts", {
    params: {
      page: t,
      page_size: a,
      ...n
    },
    headers: o,
    signal: s == null ? void 0 : s.signal,
    validateStatus: (l) => l >= 200 && l < 300 || l === 304
  }), d = typeof ((p = r.headers) == null ? void 0 : p.etag) == "string" ? r.headers.etag : null;
  return r.status === 304 ? {
    notModified: !0,
    etag: d,
    data: null
  } : {
    notModified: !1,
    etag: d,
    data: r.data
  };
}
async function Se(t) {
  const { data: a } = await e.get(`/admin/accounts/${t}`);
  return a;
}
async function ke(t) {
  const { data: a } = await e.post("/admin/accounts", t);
  return a;
}
const et = /* @__PURE__ */ new Map();
function rt(t) {
  return `sub2api:admin:account-duplicate:${t}`;
}
function Ce(t) {
  var a;
  try {
    return ((a = globalThis.sessionStorage) == null ? void 0 : a.getItem(rt(t))) ?? null;
  } catch {
    return null;
  }
}
function vt(t, a) {
  var n, s;
  try {
    a ? (n = globalThis.sessionStorage) == null || n.setItem(rt(t), a) : (s = globalThis.sessionStorage) == null || s.removeItem(rt(t));
  } catch {
  }
}
async function Ae(t) {
  var s, o;
  let a = et.get(t) ?? Ce(t);
  if (!a) {
    const r = ((o = (s = globalThis.crypto) == null ? void 0 : s.randomUUID) == null ? void 0 : o.call(s)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    a = `account-duplicate-${t}-${r}`;
  }
  et.set(t, a), vt(t, a);
  const { data: n } = await e.post(`/admin/accounts/${t}/duplicate`, void 0, {
    headers: { "Idempotency-Key": a }
  });
  return et.delete(t), vt(t, null), n;
}
async function Mt(t, a) {
  const { data: n } = await e.put(`/admin/accounts/${t}`, a);
  return n;
}
async function xe(t) {
  const { data: a } = await e.get(
    `/admin/accounts/${t}/grok-media-eligibility`
  );
  return a;
}
async function Te(t, a) {
  const { data: n } = await e.put(
    `/admin/accounts/${t}/grok-media-eligibility`,
    { mode: a }
  );
  return n;
}
async function Ie(t) {
  const { data: a } = await e.post("/admin/accounts/check-mixed-channel", t);
  return a;
}
async function Oe(t) {
  const { data: a } = await e.delete(`/admin/accounts/${t}`);
  return a;
}
async function Pe(t, a) {
  return Mt(t, { status: a });
}
async function Re(t) {
  const { data: a } = await e.post(`/admin/accounts/${t}/test`);
  return a;
}
async function Me(t) {
  const { data: a } = await e.post(`/admin/accounts/${t}/refresh`);
  return "account" in a ? a : { account: a };
}
async function Ue(t, a) {
  const { data: n } = await e.post(
    `/admin/accounts/${t}/apply-oauth-credentials`,
    a
  );
  return n;
}
async function Ee(t, a = 30) {
  const { data: n } = await e.get(`/admin/accounts/${t}/stats`, {
    params: { days: a }
  });
  return n;
}
async function De(t) {
  const { data: a } = await e.post(`/admin/accounts/${t}/clear-error`);
  return a;
}
async function Be(t, a, n) {
  const s = {};
  a && (s.source = a), n && (s.force = "true");
  const { data: o } = await e.get(`/admin/accounts/${t}/usage`, {
    params: Object.keys(s).length > 0 ? s : void 0
  });
  return o;
}
async function Le(t, a) {
  const { data: n } = await e.post("/admin/accounts/usage/batch", {
    account_ids: t,
    force: a === !0
  });
  return n;
}
async function ze(t) {
  const { data: a } = await e.post(
    `/admin/accounts/${t}/clear-rate-limit`
  );
  return a;
}
async function Ke(t) {
  const { data: a } = await e.post(`/admin/accounts/${t}/recover-state`);
  return a;
}
async function Ne(t) {
  const { data: a } = await e.post(
    `/admin/accounts/${t}/reset-quota`
  );
  return a;
}
async function qe(t) {
  const { data: a } = await e.get(
    `/admin/accounts/${t}/temp-unschedulable`
  );
  return a;
}
async function Ge(t) {
  const { data: a } = await e.delete(
    `/admin/accounts/${t}/temp-unschedulable`
  );
  return a;
}
async function We(t, a) {
  const { data: n } = await e.post(t, a);
  return n;
}
async function Fe(t, a) {
  const { data: n } = await e.post(t, a);
  return n;
}
async function He(t) {
  const { data: a } = await e.post("/admin/accounts/batch", { accounts: t });
  return a;
}
async function Ve(t) {
  const { data: a } = await e.post("/admin/accounts/batch-update-credentials", t);
  return a;
}
async function je(t, a) {
  const n = Array.isArray(t) ? {
    account_ids: t,
    ...a ?? {}
  } : t, { data: s } = await e.post("/admin/accounts/bulk-update", n);
  return s;
}
async function Qe(t) {
  const { data: a } = await e.get(`/admin/accounts/${t}/today-stats`);
  return a;
}
async function Je(t) {
  const { data: a } = await e.post("/admin/accounts/today-stats/batch", {
    account_ids: t
  });
  return a;
}
async function Ye(t, a) {
  const { data: n } = await e.post(`/admin/accounts/${t}/schedulable`, {
    schedulable: a
  });
  return n;
}
async function Ze(t) {
  const { data: a } = await e.get(`/admin/accounts/${t}/models`);
  return a;
}
async function Xe(t) {
  const { data: a } = await e.post(`/admin/accounts/${t}/models/sync-upstream`);
  return a;
}
async function tn(t) {
  const { data: a } = await e.post("/admin/accounts/models/sync-upstream-preview", t);
  return a;
}
async function an(t) {
  const { data: a } = await e.post("/admin/accounts/sync/crs/preview", t);
  return a;
}
async function en(t) {
  const { data: a } = await e.post("/admin/accounts/sync/crs", t, {
    timeout: 18e4
    // 180s timeout: sync refreshes each existing account's OAuth token serially
  });
  return a;
}
async function nn(t) {
  const a = {};
  if (t != null && t.ids && t.ids.length > 0)
    a.ids = t.ids.join(",");
  else if (t != null && t.filters) {
    const { platform: s, type: o, status: r, group: d, privacy_mode: p, search: l, sort_by: g, sort_order: w } = t.filters;
    s && (a.platform = s), o && (a.type = o), r && (a.status = r), d && (a.group = d), p && (a.privacy_mode = p), l && (a.search = l), g && (a.sort_by = g), w && (a.sort_order = w);
  }
  (t == null ? void 0 : t.includeProxies) === !1 && (a.include_proxies = "false");
  const { data: n } = await e.get("/admin/accounts/data", { params: a });
  return n;
}
async function sn(t) {
  const { data: a } = await e.post("/admin/accounts/data", {
    data: t.data,
    skip_default_group_bind: t.skip_default_group_bind
  });
  return a;
}
async function on(t) {
  const { data: a } = await e.post("/admin/accounts/import/codex-session", t, {
    timeout: 12e4
    // 120s timeout for large session imports
  });
  return a;
}
async function rn(t) {
  const { data: a } = await e.post("/admin/openai/create-from-codex-pat", t);
  return a;
}
async function cn() {
  const { data: t } = await e.get(
    "/admin/accounts/antigravity/default-model-mapping"
  );
  return t;
}
async function un(t, a, n = "/admin/openai/refresh-token", s) {
  const o = {
    refresh_token: t
  };
  a && (o.proxy_id = a), s && (o.client_id = s);
  const { data: r } = await e.post(n, o);
  return r;
}
async function dn(t) {
  const { data: a } = await e.post(`/admin/accounts/${t}/revert-proxy-fallback`);
  return a;
}
async function ln(t) {
  const { data: a } = await e.post("/admin/accounts/batch-delete", {
    account_ids: t
  });
  return a;
}
async function pn(t) {
  const { data: a } = await e.post("/admin/accounts/batch-clear-error", {
    account_ids: t
  });
  return a;
}
async function mn(t) {
  const { data: a } = await e.post("/admin/accounts/batch-refresh", {
    account_ids: t
  }, {
    timeout: 12e4
    // 120s timeout for large batch refreshes
  });
  return a;
}
async function gn(t) {
  const { data: a } = await e.post(`/admin/accounts/${t}/set-privacy`);
  return a;
}
async function fn(t) {
  const { data: a } = await e.post(
    `/admin/openai/accounts/${t}/quota/refresh`
  );
  return a;
}
async function yn(t) {
  const { data: a } = await e.post(
    `/admin/openai/accounts/${t}/reset-quota`,
    void 0,
    { timeout: 9e4 }
  );
  return a;
}
async function hn(t, a) {
  const { data: n } = await e.post(`/admin/accounts/${t}/shadow`, a);
  return n;
}
async function wn() {
  const { data: t } = await e.get("/admin/accounts/upstream-billing-probe/settings");
  return t;
}
async function bn(t) {
  const { data: a } = await e.put(
    "/admin/accounts/upstream-billing-probe/settings",
    t
  );
  return a;
}
async function _n(t, a) {
  await e.put(`/admin/accounts/${t}/upstream-billing-probe`, { enabled: a });
}
async function vn(t) {
  const { data: a } = await e.post(`/admin/accounts/${t}/upstream-billing-probe`);
  return a;
}
async function $n(t, a) {
  var o, r;
  const { data: n } = await e.post(
    "/admin/accounts/upstream-billing-probe/group-preview",
    t,
    { signal: a }
  ), s = {};
  return (o = n.group_name) != null && o.trim() && (s.name = n.group_name), (r = n.group_description) != null && r.trim() && (s.notes = n.group_description), s;
}
async function Sn(t) {
  const { data: a } = await e.post(
    "/admin/accounts/upstream-billing-probe/batch",
    { account_ids: t }
  );
  return a.results;
}
async function kn() {
  const { data: t } = await e.get("/admin/accounts/ollama-cloud-usage/settings");
  return t;
}
async function Cn(t) {
  const { data: a } = await e.put(
    "/admin/accounts/ollama-cloud-usage/settings",
    t
  );
  return a;
}
async function An(t) {
  const { data: a } = await e.get(`/admin/accounts/${t}/ollama-cloud-usage`);
  return a;
}
async function xn(t, a) {
  const { data: n } = await e.put(`/admin/accounts/${t}/ollama-cloud-usage/session`, {
    session: a
  });
  return n;
}
async function Tn(t) {
  const { data: a } = await e.delete(`/admin/accounts/${t}/ollama-cloud-usage/session`);
  return a;
}
async function In(t, a) {
  const { data: n } = await e.put(`/admin/accounts/${t}/ollama-cloud-usage/auto-refresh`, {
    enabled: a
  });
  return n;
}
async function On(t) {
  const { data: a } = await e.post(`/admin/accounts/${t}/ollama-cloud-usage/refresh`);
  return a;
}
async function Pn() {
  const { data: t } = await e.get("/admin/accounts/opencode-go-usage/settings");
  return t;
}
async function Rn(t) {
  const { data: a } = await e.put(
    "/admin/accounts/opencode-go-usage/settings",
    t
  );
  return a;
}
async function Mn(t) {
  const { data: a } = await e.get(`/admin/accounts/${t}/opencode-go-usage`);
  return a;
}
async function Un(t, a) {
  const { data: n } = await e.put(`/admin/accounts/${t}/opencode-go-usage/auto-refresh`, {
    enabled: a
  });
  return n;
}
async function En(t) {
  const { data: a } = await e.post(`/admin/accounts/${t}/opencode-go-usage/refresh`);
  return a;
}
const Dn = {
  list: ve,
  listWithEtag: $e,
  getById: Se,
  create: ke,
  duplicate: Ae,
  update: Mt,
  getGrokMediaEligibility: xe,
  updateGrokMediaEligibility: Te,
  checkMixedChannelRisk: Ie,
  delete: Oe,
  toggleStatus: Pe,
  testAccount: Re,
  refreshCredentials: Me,
  applyOAuthCredentials: Ue,
  getStats: Ee,
  clearError: De,
  getUsage: Be,
  getBatchUsage: Le,
  getTodayStats: Qe,
  getBatchTodayStats: Je,
  clearRateLimit: ze,
  recoverState: Ke,
  resetAccountQuota: Ne,
  getTempUnschedulableStatus: qe,
  resetTempUnschedulable: Ge,
  setSchedulable: Ye,
  getAvailableModels: Ze,
  syncUpstreamModels: Xe,
  syncUpstreamModelsPreview: tn,
  generateAuthUrl: We,
  exchangeCode: Fe,
  refreshOpenAIToken: un,
  batchCreate: He,
  batchUpdateCredentials: Ve,
  bulkUpdate: je,
  previewFromCrs: an,
  syncFromCrs: en,
  exportData: nn,
  importData: sn,
  importCodexSession: on,
  createOpenAICodexPAT: rn,
  getAntigravityDefaultModelMapping: cn,
  batchDelete: ln,
  batchClearError: pn,
  batchRefresh: mn,
  setPrivacy: gn,
  revertProxyFallback: dn,
  refreshOpenAIQuota: fn,
  resetOpenAIQuota: yn,
  createSparkShadow: hn,
  getUpstreamBillingProbeSettings: wn,
  updateUpstreamBillingProbeSettings: bn,
  setUpstreamBillingProbeEnabled: _n,
  probeUpstreamBilling: vn,
  previewUpstreamGroup: $n,
  probeUpstreamBillingBatch: Sn,
  getOllamaCloudUsageSettings: kn,
  updateOllamaCloudUsageSettings: Cn,
  getOllamaCloudUsage: An,
  saveOllamaCloudUsageSession: xn,
  deleteOllamaCloudUsageSession: Tn,
  setOllamaCloudUsageAutoRefresh: In,
  refreshOllamaCloudUsage: On,
  getOpenCodeGoUsageSettings: Pn,
  updateOpenCodeGoUsageSettings: Rn,
  getOpenCodeGoUsage: Mn,
  setOpenCodeGoUsageAutoRefresh: Un,
  refreshOpenCodeGoUsage: En
};
function lt(t) {
  if (!Array.isArray(t))
    throw new Error("Invalid proxy list response");
}
async function Bn(t = 1, a = 20, n, s) {
  const { data: o } = await e.get("/admin/proxies", {
    params: {
      page: t,
      page_size: a,
      ...n
    },
    signal: s == null ? void 0 : s.signal
  });
  return lt(o == null ? void 0 : o.items), o;
}
async function Ln() {
  const { data: t } = await e.get("/admin/proxies/all");
  return lt(t), t;
}
async function zn() {
  const { data: t } = await e.get("/admin/proxies/all", {
    params: { with_count: "true" }
  });
  return lt(t), t;
}
async function Kn(t) {
  const { data: a } = await e.get(`/admin/proxies/${t}`);
  return a;
}
async function Nn(t) {
  const { data: a } = await e.post("/admin/proxies", t);
  return a;
}
async function Ut(t, a) {
  const { data: n } = await e.put(`/admin/proxies/${t}`, a);
  return n;
}
async function qn(t) {
  const { data: a } = await e.delete(`/admin/proxies/${t}`);
  return a;
}
async function Gn(t, a) {
  return Ut(t, { status: a });
}
async function Wn(t) {
  const { data: a } = await e.post(`/admin/proxies/${t}/test`);
  return a;
}
async function Fn(t) {
  const { data: a } = await e.post(`/admin/proxies/${t}/quality-check`);
  return a;
}
async function Hn(t) {
  const { data: a } = await e.get(`/admin/proxies/${t}/stats`);
  return a;
}
async function Vn(t) {
  const { data: a } = await e.get(`/admin/proxies/${t}/accounts`);
  return a;
}
async function jn(t) {
  const { data: a } = await e.post("/admin/proxies/batch", { proxies: t });
  return a;
}
async function Qn(t) {
  const { data: a } = await e.post("/admin/proxies/batch-delete", { ids: t });
  return a;
}
async function Jn(t) {
  const a = {};
  if (t != null && t.ids && t.ids.length > 0)
    a.ids = t.ids.join(",");
  else if (t != null && t.filters) {
    const { protocol: s, status: o, search: r, sort_by: d, sort_order: p } = t.filters;
    s && (a.protocol = s), o && (a.status = o), r && (a.search = r), d && (a.sort_by = d), p && (a.sort_order = p);
  }
  const { data: n } = await e.get("/admin/proxies/data", { params: a });
  return n;
}
async function Yn(t) {
  const { data: a } = await e.post("/admin/proxies/data", t);
  return a;
}
const Zn = {
  list: Bn,
  getAll: Ln,
  getAllWithCount: zn,
  getById: Kn,
  create: Nn,
  update: Ut,
  delete: qn,
  toggleStatus: Gn,
  testProxy: Wn,
  checkProxyQuality: Fn,
  getStats: Hn,
  getProxyAccounts: Vn,
  batchCreate: jn,
  batchDelete: Qn,
  exportData: Jn,
  importData: Yn
};
async function Xn(t = 1, a = 20, n, s) {
  const { data: o } = await e.get("/admin/redeem-codes", {
    params: {
      page: t,
      page_size: a,
      ...n
    },
    signal: s == null ? void 0 : s.signal
  });
  return o;
}
async function ts(t) {
  const { data: a } = await e.get(`/admin/redeem-codes/${t}`);
  return a;
}
async function as(t, a, n, s, o, r, d, p) {
  const l = {
    count: t,
    type: a,
    value: n
  };
  a === "subscription" && (l.group_id = s, o && o > 0 && (l.validity_days = o)), a === "mystery_box" && (l.min_value = d, l.max_value = p), r && r > 0 && (l.expires_in_days = r);
  const { data: g } = await e.post("/admin/redeem-codes/generate", l);
  return g;
}
async function es(t) {
  const { data: a } = await e.delete(`/admin/redeem-codes/${t}`);
  return a;
}
async function ns(t) {
  const { data: a } = await e.post("/admin/redeem-codes/batch-delete", { ids: t });
  return a;
}
async function ss(t, a) {
  const { data: n } = await e.post("/admin/redeem-codes/batch-update", { ids: t, fields: a });
  return n;
}
async function os(t) {
  const { data: a } = await e.post(`/admin/redeem-codes/${t}/expire`);
  return a;
}
async function is() {
  const { data: t } = await e.get("/admin/redeem-codes/stats");
  return t;
}
async function rs(t) {
  return (await e.get("/admin/redeem-codes/export", {
    params: t,
    responseType: "blob"
  })).data;
}
const cs = {
  list: Xn,
  getById: ts,
  generate: as,
  delete: es,
  batchDelete: ns,
  batchUpdate: ss,
  expire: os,
  getStats: is,
  exportCodes: rs
};
async function us(t = 1, a = 20, n, s) {
  const { data: o } = await e.get("/admin/promo-codes", {
    params: { page: t, page_size: a, ...n },
    signal: s == null ? void 0 : s.signal
  });
  return o;
}
async function ds(t) {
  const { data: a } = await e.get(`/admin/promo-codes/${t}`);
  return a;
}
async function ls(t) {
  const { data: a } = await e.post("/admin/promo-codes", t);
  return a;
}
async function ps(t, a) {
  const { data: n } = await e.put(`/admin/promo-codes/${t}`, a);
  return n;
}
async function ms(t) {
  const { data: a } = await e.delete(`/admin/promo-codes/${t}`);
  return a;
}
async function gs(t, a = 1, n = 20) {
  const { data: s } = await e.get(
    `/admin/promo-codes/${t}/usages`,
    { params: { page: a, page_size: n } }
  );
  return s;
}
const fs = {
  list: us,
  getById: ds,
  create: ls,
  update: ps,
  delete: ms,
  getUsages: gs
};
async function ys(t = 1, a = 20, n, s) {
  const { data: o } = await e.get("/admin/announcements", {
    params: { page: t, page_size: a, ...n },
    signal: s == null ? void 0 : s.signal
  });
  return o;
}
async function hs(t) {
  const { data: a } = await e.get(`/admin/announcements/${t}`);
  return a;
}
async function ws(t) {
  const { data: a } = await e.post("/admin/announcements", t);
  return a;
}
async function bs(t, a) {
  const { data: n } = await e.put(`/admin/announcements/${t}`, a);
  return n;
}
async function _s(t) {
  const { data: a } = await e.delete(`/admin/announcements/${t}`);
  return a;
}
async function vs(t, a = 1, n = 20, s, o) {
  const { data: r } = await e.get(
    `/admin/announcements/${t}/read-status`,
    {
      params: { page: a, page_size: n, ...s },
      signal: o == null ? void 0 : o.signal
    }
  );
  return r;
}
const $s = {
  list: ys,
  getById: hs,
  create: ws,
  update: bs,
  delete: _s,
  getReadStatus: vs
}, Ss = [
  "openai",
  "anthropic",
  "grok",
  "kimi",
  "zhipu",
  "minimax",
  "opencode_go",
  "command_code",
  "ollama_cloud"
];
function ks(t) {
  const a = {};
  for (const n of Ss) {
    const s = t == null ? void 0 : t[n];
    a[n] = typeof s == "number" && Number.isFinite(s) ? Math.min(100, Math.max(1, Math.trunc(s))) : 100;
  }
  return a;
}
function Du(t) {
  return ks(t);
}
function Cs(t) {
  const a = (o) => ({
    daily: typeof (o == null ? void 0 : o.daily) == "number" ? o.daily : null,
    weekly: typeof (o == null ? void 0 : o.weekly) == "number" ? o.weekly : null,
    monthly: typeof (o == null ? void 0 : o.monthly) == "number" ? o.monthly : null
  }), n = {}, s = Ot();
  for (const o of s)
    n[o] = a(t == null ? void 0 : t[o]);
  if (t)
    for (const [o, r] of Object.entries(t))
      s.includes(o) || (n[o] = a(r));
  return n;
}
function As(t) {
  const a = (r) => typeof r == "number" && Number.isFinite(r) && r >= 0 ? r : null, n = (r) => ({
    daily: a(r == null ? void 0 : r.daily),
    weekly: a(r == null ? void 0 : r.weekly),
    monthly: a(r == null ? void 0 : r.monthly)
  }), s = {}, o = Ot();
  for (const r of o)
    s[r] = n(t == null ? void 0 : t[r]);
  if (t)
    for (const [r, d] of Object.entries(t))
      o.includes(r) || (s[r] = n(d));
  return s;
}
const Et = [
  "email",
  "linuxdo",
  "oidc",
  "wechat",
  "github",
  "google",
  "dingtalk"
], xs = 0, Dt = 5, Ts = {
  open: "open",
  open_platform: "open",
  official: "open",
  wx_open: "open",
  mp: "mp",
  official_account: "mp",
  wechat_mp: "mp",
  mini_program: "mp",
  mobile: "mobile",
  mobile_app: "mobile",
  native_app: "mobile"
};
function Bt(t) {
  return Array.isArray(t) ? t.filter((a) => a.group_id > 0 && a.validity_days > 0).map((a) => ({
    group_id: Math.floor(a.group_id),
    validity_days: Math.min(
      36500,
      Math.max(1, Math.floor(a.validity_days))
    )
  })) : [];
}
function Bu(t) {
  const a = t;
  return Et.reduce((n, s) => {
    const o = a[`auth_source_default_${s}_subscriptions`];
    return n[s] = {
      balance: Number(
        a[`auth_source_default_${s}_balance`] ?? xs
      ),
      concurrency: Math.max(
        1,
        Number(
          a[`auth_source_default_${s}_concurrency`] ?? Dt
        )
      ),
      subscriptions: Bt(
        Array.isArray(o) ? o : []
      ),
      grant_on_signup: a[`auth_source_default_${s}_grant_on_signup`] === !0,
      grant_on_first_bind: a[`auth_source_default_${s}_grant_on_first_bind`] === !0,
      platform_quotas: Cs(a[`auth_source_default_${s}_platform_quotas`])
    }, n;
  }, {});
}
function Lu(t, a) {
  const n = t;
  for (const s of Et) {
    const o = a[s];
    n[`auth_source_default_${s}_balance`] = Number(o.balance) || 0, n[`auth_source_default_${s}_concurrency`] = Math.max(
      1,
      Math.floor(
        Number(o.concurrency) || Dt
      )
    ), n[`auth_source_default_${s}_subscriptions`] = Bt(o.subscriptions), n[`auth_source_default_${s}_grant_on_signup`] = o.grant_on_signup, n[`auth_source_default_${s}_grant_on_first_bind`] = o.grant_on_first_bind, n[`auth_source_default_${s}_platform_quotas`] = As(o.platform_quotas);
  }
  return t;
}
function pt(t) {
  if (typeof t != "string") return "open";
  const a = t.trim().toLowerCase();
  return a ? Ts[a] ?? "open" : "open";
}
function zu(t) {
  switch (pt(t)) {
    case "mp":
      return "snsapi_userinfo";
    case "mobile":
      return "";
    default:
      return "snsapi_login";
  }
}
function Ku(t, a, n, s) {
  if (typeof t == "boolean" || typeof a == "boolean" || typeof n == "boolean")
    return {
      openEnabled: t === !0,
      mpEnabled: a === !0,
      mobileEnabled: n === !0
    };
  switch (pt(s)) {
    case "mp":
      return { openEnabled: !1, mpEnabled: !0, mobileEnabled: !1 };
    case "mobile":
      return { openEnabled: !1, mpEnabled: !1, mobileEnabled: !0 };
    default:
      return { openEnabled: !0, mpEnabled: !1, mobileEnabled: !1 };
  }
}
function Nu(t, a, n, s) {
  return a ? "mp" : n ? "mobile" : t ? "open" : pt(s);
}
async function Is() {
  const { data: t } = await e.get("/admin/settings");
  return t;
}
async function Os() {
  const { data: t } = await e.get("/admin/settings", {
    params: { scope: "navigation" }
  });
  return t;
}
async function Ps(t) {
  const { data: a } = await e.put(
    "/admin/settings",
    t
  );
  return a;
}
async function Rs(t) {
  const { data: a } = await e.post(
    "/admin/settings/test-smtp",
    t
  );
  return a;
}
async function Ms(t) {
  const { data: a } = await e.post(
    "/admin/settings/send-test-email",
    t
  );
  return a;
}
async function Us() {
  const { data: t } = await e.get(
    "/admin/settings/email-templates"
  );
  return t;
}
async function Es(t, a) {
  const { data: n } = await e.get(
    `/admin/settings/email-templates/${encodeURIComponent(t)}/${encodeURIComponent(a)}`
  );
  return n;
}
async function Ds(t, a, n) {
  const { data: s } = await e.put(
    `/admin/settings/email-templates/${encodeURIComponent(t)}/${encodeURIComponent(a)}`,
    n
  );
  return s;
}
async function Bs(t, a) {
  const { data: n } = await e.post(
    `/admin/settings/email-templates/${encodeURIComponent(t)}/${encodeURIComponent(a)}/restore-official`
  );
  return n;
}
async function Ls(t) {
  const { data: a } = await e.post(
    "/admin/settings/email-template-preview",
    t
  );
  return a;
}
async function zs() {
  const { data: t } = await e.get(
    "/admin/settings/admin-api-key"
  );
  return t;
}
async function Ks() {
  const { data: t } = await e.post(
    "/admin/settings/admin-api-key/regenerate"
  );
  return t;
}
async function Ns() {
  const { data: t } = await e.delete(
    "/admin/settings/admin-api-key"
  );
  return t;
}
async function qs() {
  const { data: t } = await e.get(
    "/admin/settings/overload-cooldown"
  );
  return t;
}
async function Gs(t) {
  const { data: a } = await e.put(
    "/admin/settings/overload-cooldown",
    t
  );
  return a;
}
async function Ws() {
  const { data: t } = await e.get(
    "/admin/settings/rate-limit-429-cooldown"
  );
  return t;
}
async function Fs(t) {
  const { data: a } = await e.put(
    "/admin/settings/rate-limit-429-cooldown",
    t
  );
  return a;
}
async function Hs() {
  const { data: t } = await e.get(
    "/admin/settings/registration-email-blacklist"
  );
  return t;
}
async function Vs(t) {
  const { data: a } = await e.put(
    "/admin/settings/registration-email-blacklist",
    { emails: t }
  );
  return a;
}
async function js() {
  const { data: t } = await e.get(
    "/admin/settings/panel-rate-limit"
  );
  return t;
}
async function Qs(t) {
  const { data: a } = await e.put(
    "/admin/settings/panel-rate-limit",
    t
  );
  return a;
}
async function Js() {
  const { data: t } = await e.get(
    "/admin/settings/stream-timeout"
  );
  return t;
}
async function Ys(t) {
  const { data: a } = await e.put(
    "/admin/settings/stream-timeout",
    t
  );
  return a;
}
async function Zs() {
  const { data: t } = await e.get(
    "/admin/settings/rectifier"
  );
  return t;
}
async function Xs(t) {
  const { data: a } = await e.put(
    "/admin/settings/rectifier",
    t
  );
  return a;
}
async function to() {
  const { data: t } = await e.get(
    "/admin/settings/beta-policy"
  );
  return t;
}
async function ao(t) {
  const { data: a } = await e.put(
    "/admin/settings/beta-policy",
    t
  );
  return a;
}
async function eo() {
  const { data: t } = await e.get(
    "/admin/settings/web-search-emulation"
  );
  return t;
}
async function no(t) {
  const { data: a } = await e.put(
    "/admin/settings/web-search-emulation",
    t
  );
  return a;
}
async function so(t) {
  const { data: a } = await e.post(
    "/admin/settings/web-search-emulation/test",
    { query: t }
  );
  return a;
}
async function oo(t) {
  await e.post(
    "/admin/settings/web-search-emulation/reset-usage",
    t
  );
}
const io = {
  getSettings: Is,
  getNavigationSettings: Os,
  updateSettings: Ps,
  testSmtpConnection: Rs,
  sendTestEmail: Ms,
  getEmailTemplates: Us,
  getEmailTemplate: Es,
  updateEmailTemplate: Ds,
  restoreOfficialEmailTemplate: Bs,
  previewEmailTemplate: Ls,
  getAdminApiKey: zs,
  regenerateAdminApiKey: Ks,
  deleteAdminApiKey: Ns,
  getOverloadCooldownSettings: qs,
  updateOverloadCooldownSettings: Gs,
  getRateLimit429CooldownSettings: Ws,
  updateRateLimit429CooldownSettings: Fs,
  getRegistrationEmailBlacklist: Hs,
  updateRegistrationEmailBlacklist: Vs,
  getPanelRateLimitSettings: js,
  updatePanelRateLimitSettings: Qs,
  getStreamTimeoutSettings: Js,
  updateStreamTimeoutSettings: Ys,
  getRectifierSettings: Zs,
  updateRectifierSettings: Xs,
  getBetaPolicySettings: to,
  updateBetaPolicySettings: ao,
  getWebSearchEmulationConfig: eo,
  updateWebSearchEmulationConfig: no,
  testWebSearchEmulation: so,
  resetWebSearchUsage: oo
};
async function ro(t, a) {
  const { data: n } = await e.post(
    "/admin/subscriptions/bulk-action",
    t,
    { headers: { "Idempotency-Key": a } }
  );
  return n;
}
async function co(t = 1, a = 20, n, s) {
  const { data: o } = await e.get(
    "/admin/subscriptions",
    {
      params: {
        page: t,
        page_size: a,
        ...n
      },
      signal: s == null ? void 0 : s.signal
    }
  );
  return o;
}
async function uo(t) {
  const { data: a } = await e.get(`/admin/subscriptions/${t}`);
  return a;
}
async function lo(t) {
  const { data: a } = await e.get(`/admin/subscriptions/${t}/progress`);
  return a;
}
async function po(t) {
  const { data: a } = await e.post("/admin/subscriptions/assign", t);
  return a;
}
async function mo(t) {
  const { data: a } = await e.post(
    "/admin/subscriptions/bulk-assign",
    t
  );
  return a;
}
async function go(t, a) {
  const { data: n } = await e.post(
    `/admin/subscriptions/${t}/extend`,
    a
  );
  return n;
}
async function fo(t) {
  const { data: a } = await e.post(`/admin/subscriptions/${t}/revoke`);
  return a;
}
async function yo(t) {
  const { data: a } = await e.post(`/admin/subscriptions/${t}/restore`);
  return a;
}
async function ho(t, a) {
  const { data: n } = await e.post(
    `/admin/subscriptions/${t}/reset-quota`,
    a
  );
  return n;
}
async function wo(t, a = 1, n = 20) {
  const { data: s } = await e.get(
    `/admin/groups/${t}/subscriptions`,
    {
      params: { page: a, page_size: n }
    }
  );
  return s;
}
async function bo(t, a = 1, n = 20) {
  const { data: s } = await e.get(
    `/admin/users/${t}/subscriptions`,
    {
      params: { page: a, page_size: n }
    }
  );
  return s;
}
const _o = {
  list: co,
  getById: uo,
  getProgress: lo,
  assign: po,
  bulkAssign: mo,
  bulkAction: ro,
  extend: go,
  revoke: fo,
  restore: yo,
  resetQuota: ho,
  listByGroup: wo,
  listByUser: bo
};
async function vo(t, a) {
  const { data: n } = await e.get("/admin/usage", {
    params: t,
    signal: a == null ? void 0 : a.signal
  });
  return n;
}
async function $o(t) {
  const { data: a } = await e.get("/admin/usage/stats", {
    params: t
  });
  return a;
}
async function So(t) {
  const { data: a } = await e.get("/admin/usage/search-users", {
    params: { q: t }
  });
  return a;
}
async function ko(t, a) {
  const n = {};
  t !== void 0 && (n.user_id = t), a && (n.q = a);
  const { data: s } = await e.get("/admin/usage/search-api-keys", {
    params: n
  });
  return s;
}
async function Co(t, a) {
  const { data: n } = await e.get("/admin/usage/cleanup-tasks", {
    params: t,
    signal: a == null ? void 0 : a.signal
  });
  return n;
}
async function Ao(t) {
  const { data: a } = await e.post("/admin/usage/cleanup-tasks", t);
  return a;
}
async function xo(t) {
  const { data: a } = await e.post(
    `/admin/usage/cleanup-tasks/${t}/cancel`
  );
  return a;
}
const To = {
  list: vo,
  getStats: $o,
  searchUsers: So,
  searchApiKeys: ko,
  listCleanupTasks: Co,
  createCleanupTask: Ao,
  cancelCleanupTask: xo
};
async function Io(t) {
  const { data: a } = await e.post(
    "/admin/gemini/oauth/auth-url",
    t
  );
  return a;
}
async function Oo(t) {
  const { data: a } = await e.post(
    "/admin/gemini/oauth/exchange-code",
    t
  );
  return a;
}
async function Po() {
  const { data: t } = await e.get("/admin/gemini/oauth/capabilities");
  return t;
}
const Ro = { generateAuthUrl: Io, exchangeCode: Oo, getCapabilities: Po };
async function Mo(t) {
  const { data: a } = await e.post(
    "/admin/antigravity/oauth/auth-url",
    t
  );
  return a;
}
async function Uo(t) {
  const { data: a } = await e.post(
    "/admin/antigravity/oauth/exchange-code",
    t
  );
  return a;
}
async function Eo(t, a) {
  const n = { refresh_token: t };
  a && (n.proxy_id = a);
  const { data: s } = await e.post(
    "/admin/antigravity/oauth/refresh-token",
    n
  );
  return s;
}
const Do = { generateAuthUrl: Mo, exchangeCode: Uo, refreshAntigravityToken: Eo }, Lt = 12e4;
async function Bo() {
  const { data: t } = await e.get("/admin/grok/oauth/capabilities");
  return t;
}
const Lo = 3, zo = 9e4, Ko = 9e4;
function No(t) {
  return Math.ceil(Math.max(1, t) / Lo) * zo + Ko;
}
async function qo(t) {
  const { data: a } = await e.post(
    "/admin/grok/oauth/auth-url",
    t
  );
  return a;
}
async function Go(t) {
  const { data: a } = await e.post(
    "/admin/grok/oauth/exchange-code",
    t
  );
  return a;
}
async function Wo(t, a) {
  const n = { refresh_token: t };
  a && (n.proxy_id = a);
  const { data: s } = await e.post(
    "/admin/grok/oauth/refresh-token",
    n
  );
  return s;
}
async function Fo(t) {
  const { data: a } = await e.get(`/admin/grok/accounts/${t}/quota`);
  return a;
}
async function Ho(t) {
  const { data: a } = await e.post(`/admin/grok/accounts/${t}/reset-quota`);
  return a;
}
async function Vo(t) {
  const { data: a } = await e.post(
    "/admin/grok/sso-to-oauth",
    t,
    { timeout: No(t.sso_tokens.length) }
  );
  return a;
}
async function jo(t, a) {
  const n = { sso_token: t };
  a && (n.proxy_id = a);
  const { data: s } = await e.post("/admin/grok/oauth/sso-token", n, {
    timeout: Lt
  });
  return s;
}
async function Qo(t, a) {
  const n = "----", s = t.indexOf(n), o = (s >= 0 ? t.slice(0, s) : t).trim(), r = s >= 0 ? t.slice(s + n.length) : "", d = { email: o, password: r };
  a && (d.proxy_id = a);
  const { data: p } = await e.post("/admin/grok/oauth/password", d, {
    timeout: Lt
  });
  return p;
}
const Jo = {
  generateAuthUrl: qo,
  getCapabilities: Bo,
  exchangeCode: Go,
  refreshGrokToken: Wo,
  queryQuota: Fo,
  resetQuota: Ho,
  createFromSSO: Vo,
  validateSSOToken: jo,
  authorizePassword: Qo
};
async function Yo(t) {
  const { data: a } = await e.get(
    `/admin/cn-providers/accounts/${t}/quota`
  );
  return a;
}
async function Zo(t) {
  const { data: a } = await e.get(
    `/admin/cn-providers/accounts/${t}/balance`
  );
  return a;
}
const Xo = {
  queryQuota: Yo,
  queryBalance: Zo
};
async function ti() {
  const { data: t } = await e.get("/admin/user-attributes");
  return t;
}
async function ai() {
  const { data: t } = await e.get("/admin/user-attributes", {
    params: { enabled: !0 }
  });
  return t;
}
async function ei(t) {
  const { data: a } = await e.post("/admin/user-attributes", t);
  return a;
}
async function ni(t, a) {
  const { data: n } = await e.put(
    `/admin/user-attributes/${t}`,
    a
  );
  return n;
}
async function si(t) {
  const { data: a } = await e.delete(`/admin/user-attributes/${t}`);
  return a;
}
async function oi(t) {
  const { data: a } = await e.put("/admin/user-attributes/reorder", {
    ids: t
  });
  return a;
}
async function ii(t) {
  const { data: a } = await e.get(
    `/admin/users/${t}/attributes`
  );
  return a;
}
async function ri(t, a) {
  const { data: n } = await e.put(
    `/admin/users/${t}/attributes`,
    { values: a }
  );
  return n;
}
async function ci(t) {
  const { data: a } = await e.post(
    "/admin/user-attributes/batch",
    { user_ids: t }
  );
  return a;
}
const ui = {
  listDefinitions: ti,
  listEnabledDefinitions: ai,
  createDefinition: ei,
  updateDefinition: ni,
  deleteDefinition: si,
  reorderDefinitions: oi,
  getUserAttributeValues: ii,
  updateUserAttributeValues: ri,
  getBatchUserAttributes: ci
};
async function di(t, a) {
  const n = {};
  t && (n.platform = t), typeof a == "number" && a > 0 && (n.group_id = a);
  const { data: s } = await e.get("/admin/ops/concurrency", { params: n });
  return s;
}
async function li() {
  const { data: t } = await e.get("/admin/ops/user-concurrency");
  return t;
}
async function pi(t, a) {
  const n = {};
  t && (n.platform = t), typeof a == "number" && a > 0 && (n.group_id = a);
  const { data: s } = await e.get("/admin/ops/account-availability", { params: n });
  return s;
}
async function mi(t, a, n) {
  const s = { window: t };
  a && (s.platform = a), typeof n == "number" && n > 0 && (s.group_id = n);
  const { data: o } = await e.get("/admin/ops/realtime-traffic", { params: s });
  return o;
}
const gi = {
  REALTIME_DISABLED: 4001
}, fi = "sub2api-admin";
function yi(t, a = {}) {
  let n = null, s = 0;
  const o = Number.isFinite(a.maxReconnectAttempts) ? a.maxReconnectAttempts : 1 / 0, r = a.reconnectBaseDelayMs ?? 1e3, d = a.reconnectMaxDelayMs ?? 3e4;
  let p = null, l = !0, g = !1, w = !1, R = 0;
  const M = a.staleTimeoutMs ?? 12e4, W = a.staleCheckIntervalMs ?? 3e4;
  let P = null;
  const h = (v) => {
    var f;
    (f = a.onStatusChange) == null || f.call(a, v);
  }, E = () => {
    p && (clearTimeout(p), p = null);
  }, D = () => {
    P && (clearInterval(P), P = null);
  }, J = () => {
    D(), !(!M || M <= 0) && (P = setInterval(() => {
      if (!l || !n || n.readyState !== WebSocket.OPEN || !R) return;
      Date.now() - R > M && n.close();
    }, W));
  }, b = () => {
    var I;
    if (!l || w && s >= o) return;
    if (typeof navigator < "u" && "onLine" in navigator && !navigator.onLine) {
      h("offline");
      return;
    }
    const v = r * Math.pow(2, s), f = Math.min(v, d), x = Math.floor(Math.random() * 250);
    E(), p = setTimeout(() => {
      s++, A();
    }, f + x), (I = a.onReconnectScheduled) == null || I.call(a, { attempt: s + 1, delayMs: f + x });
  }, B = () => {
    l && (n && (n.readyState === WebSocket.OPEN || n.readyState === WebSocket.CONNECTING) || A());
  }, F = () => {
    h("offline");
  }, A = () => {
    if (!l || g || n && (n.readyState === WebSocket.OPEN || n.readyState === WebSocket.CONNECTING) || w && s >= o) return;
    g = !0, h(w ? "reconnecting" : "connecting");
    const v = a.wsBaseUrl || void 0, f = v ? new URL(`${window.location.protocol === "https:" ? "wss:" : "ws:"}//${v}/api/v1/admin/ops/ws/qps`) : new URL(Ht("/api/v1/admin/ops/ws/qps").replace(/^http/, "ws")), x = String(a.token ?? localStorage.getItem("auth_token") ?? "").trim(), I = [fi];
    x && I.push(`jwt.${x}`), n = new WebSocket(f.toString(), I), n.onopen = () => {
      var y;
      s = 0, g = !1, w = !0, E(), R = Date.now(), J(), h("connected"), (y = a.onOpen) == null || y.call(a);
    }, n.onmessage = (y) => {
      try {
        const $ = JSON.parse(y.data);
        R = Date.now(), t($);
      } catch ($) {
        console.warn("[OpsWS] Failed to parse message:", $);
      }
    }, n.onerror = (y) => {
      var $;
      console.error("[OpsWS] Connection error:", y), ($ = a.onError) == null || $.call(a, y);
    }, n.onclose = (y) => {
      var $, _;
      if (g = !1, ($ = a.onClose) == null || $.call(a, y), D(), n = null, y && typeof y.code == "number" && y.code === gi.REALTIME_DISABLED) {
        l = !1, E(), h("closed"), (_ = a.onFatalClose) == null || _.call(a, y);
        return;
      }
      b();
    };
  };
  return window.addEventListener("online", B), window.addEventListener("offline", F), A(), () => {
    l = !1, window.removeEventListener("online", B), window.removeEventListener("offline", F), E(), D(), n && n.close(), n = null, h("closed");
  };
}
async function hi(t, a = {}) {
  const { data: n } = await e.get("/admin/ops/dashboard/overview", {
    params: t,
    signal: a.signal
  });
  return n;
}
async function wi(t, a = {}) {
  const { data: n } = await e.get("/admin/ops/dashboard/snapshot-v2", {
    params: t,
    signal: a.signal
  });
  return n;
}
async function bi(t, a = {}) {
  const { data: n } = await e.get("/admin/ops/dashboard/throughput-trend", {
    params: t,
    signal: a.signal
  });
  return n;
}
async function _i(t, a = {}) {
  const { data: n } = await e.get("/admin/ops/dashboard/latency-histogram", {
    params: t,
    signal: a.signal
  });
  return n;
}
async function vi(t, a = {}) {
  const { data: n } = await e.get("/admin/ops/dashboard/error-trend", {
    params: t,
    signal: a.signal
  });
  return n;
}
async function $i(t, a = {}) {
  const { data: n } = await e.get("/admin/ops/dashboard/error-distribution", {
    params: t,
    signal: a.signal
  });
  return n;
}
async function Si(t, a = {}) {
  const { data: n } = await e.get("/admin/ops/dashboard/openai-token-stats", {
    params: t,
    signal: a.signal
  });
  return n;
}
async function ki(t) {
  const { data: a } = await e.get("/admin/ops/errors", { params: t });
  return a;
}
async function Ci(t) {
  const { data: a } = await e.get(`/admin/ops/errors/${t}`);
  return a;
}
async function Ai(t, a) {
  await e.put(`/admin/ops/errors/${t}/resolve`, { resolved: a });
}
async function xi(t) {
  const { data: a } = await e.get("/admin/ops/request-errors", { params: t });
  return a;
}
async function Ti(t) {
  const { data: a } = await e.get("/admin/ops/upstream-errors", { params: t });
  return a;
}
async function Ii(t) {
  const { data: a } = await e.get(`/admin/ops/request-errors/${t}`);
  return a;
}
async function Oi(t) {
  const { data: a } = await e.get(`/admin/ops/upstream-errors/${t}`);
  return a;
}
async function Pi(t, a) {
  await e.put(`/admin/ops/request-errors/${t}/resolve`, { resolved: a });
}
async function Ri(t, a) {
  await e.put(`/admin/ops/upstream-errors/${t}/resolve`, { resolved: a });
}
async function Mi(t, a = {}, n = {}) {
  const s = { ...a };
  n.include_detail && (s.include_detail = "1");
  const { data: o } = await e.get(`/admin/ops/request-errors/${t}/upstream-errors`, { params: s });
  return o;
}
async function Ui(t) {
  const { data: a } = await e.get("/admin/ops/requests", { params: t });
  return a;
}
async function Ei() {
  const { data: t } = await e.get("/admin/ops/alert-rules");
  return t;
}
async function Di(t) {
  const { data: a } = await e.post("/admin/ops/alert-rules", t);
  return a;
}
async function Bi(t, a) {
  const { data: n } = await e.put(`/admin/ops/alert-rules/${t}`, a);
  return n;
}
async function Li(t) {
  await e.delete(`/admin/ops/alert-rules/${t}`);
}
async function zi(t = {}) {
  const { data: a } = await e.get("/admin/ops/alert-events", { params: t });
  return a;
}
async function Ki(t) {
  const { data: a } = await e.get(`/admin/ops/alert-events/${t}`);
  return a;
}
async function Ni(t, a) {
  await e.put(`/admin/ops/alert-events/${t}/status`, { status: a });
}
async function qi(t) {
  await e.post("/admin/ops/alert-silences", t);
}
async function Gi() {
  const { data: t } = await e.get("/admin/ops/email-notification/config");
  return t;
}
async function Wi(t) {
  const { data: a } = await e.put("/admin/ops/email-notification/config", t);
  return a;
}
async function Fi() {
  const { data: t } = await e.get("/admin/ops/runtime/alert");
  return t;
}
async function Hi(t) {
  const { data: a } = await e.put("/admin/ops/runtime/alert", t);
  return a;
}
async function Vi() {
  const { data: t } = await e.get("/admin/ops/runtime/logging");
  return t;
}
async function ji(t) {
  const { data: a } = await e.put("/admin/ops/runtime/logging", t);
  return a;
}
async function Qi() {
  const { data: t } = await e.post("/admin/ops/runtime/logging/reset");
  return t;
}
async function Ji(t) {
  const { data: a } = await e.get("/admin/ops/system-logs", { params: t });
  return a;
}
async function Yi(t) {
  const { data: a } = await e.post("/admin/ops/system-logs/cleanup", t);
  return a;
}
async function Zi() {
  const { data: t } = await e.get("/admin/ops/system-logs/health");
  return t;
}
async function Xi() {
  const { data: t } = await e.get("/admin/ops/advanced-settings");
  return t;
}
async function tr(t) {
  const { data: a } = await e.put("/admin/ops/advanced-settings", t);
  return a;
}
async function ar() {
  const { data: t } = await e.get("/admin/ops/settings/metric-thresholds");
  return t;
}
async function er(t) {
  await e.put("/admin/ops/settings/metric-thresholds", t);
}
const nr = {
  getDashboardSnapshotV2: wi,
  getDashboardOverview: hi,
  getThroughputTrend: bi,
  getLatencyHistogram: _i,
  getErrorTrend: vi,
  getErrorDistribution: $i,
  getOpenAITokenStats: Si,
  getConcurrencyStats: di,
  getUserConcurrencyStats: li,
  getAccountAvailabilityStats: pi,
  getRealtimeTrafficSummary: mi,
  subscribeQPS: yi,
  // Legacy unified endpoints
  listErrorLogs: ki,
  getErrorLogDetail: Ci,
  updateErrorResolved: Ai,
  // New split endpoints
  listRequestErrors: xi,
  listUpstreamErrors: Ti,
  getRequestErrorDetail: Ii,
  getUpstreamErrorDetail: Oi,
  updateRequestErrorResolved: Pi,
  updateUpstreamErrorResolved: Ri,
  listRequestErrorUpstreamErrors: Mi,
  listRequestDetails: Ui,
  listAlertRules: Ei,
  createAlertRule: Di,
  updateAlertRule: Bi,
  deleteAlertRule: Li,
  listAlertEvents: zi,
  getAlertEvent: Ki,
  updateAlertEventStatus: Ni,
  createAlertSilence: qi,
  getEmailNotificationConfig: Gi,
  updateEmailNotificationConfig: Wi,
  getAlertRuntimeSettings: Fi,
  updateAlertRuntimeSettings: Hi,
  getRuntimeLogConfig: Vi,
  updateRuntimeLogConfig: ji,
  resetRuntimeLogConfig: Qi,
  getAdvancedSettings: Xi,
  updateAdvancedSettings: tr,
  getMetricThresholds: ar,
  updateMetricThresholds: er,
  listSystemLogs: Ji,
  cleanupSystemLogs: Yi,
  getSystemLogSinkHealth: Zi
};
async function sr() {
  const { data: t } = await e.get("/admin/error-passthrough-rules");
  return t;
}
async function or(t) {
  const { data: a } = await e.get(`/admin/error-passthrough-rules/${t}`);
  return a;
}
async function ir(t) {
  const { data: a } = await e.post("/admin/error-passthrough-rules", t);
  return a;
}
async function zt(t, a) {
  const { data: n } = await e.put(`/admin/error-passthrough-rules/${t}`, a);
  return n;
}
async function rr(t) {
  const { data: a } = await e.delete(`/admin/error-passthrough-rules/${t}`);
  return a;
}
async function cr(t, a) {
  return zt(t, { enabled: a });
}
const ur = {
  list: sr,
  getById: or,
  create: ir,
  update: zt,
  delete: rr,
  toggleEnabled: cr
};
async function dr() {
  const { data: t } = await e.get("/admin/data-management/agent/health");
  return t;
}
async function lr() {
  const { data: t } = await e.get("/admin/data-management/config");
  return t;
}
async function pr(t) {
  const { data: a } = await e.put("/admin/data-management/config", t);
  return a;
}
async function mr(t) {
  const { data: a } = await e.post("/admin/data-management/s3/test", t);
  return a;
}
async function gr(t) {
  const { data: a } = await e.get(`/admin/data-management/sources/${t}/profiles`);
  return a;
}
async function fr(t, a) {
  const { data: n } = await e.post(`/admin/data-management/sources/${t}/profiles`, a);
  return n;
}
async function yr(t, a, n) {
  const { data: s } = await e.put(`/admin/data-management/sources/${t}/profiles/${a}`, n);
  return s;
}
async function hr(t, a) {
  await e.delete(`/admin/data-management/sources/${t}/profiles/${a}`);
}
async function wr(t, a) {
  const { data: n } = await e.post(`/admin/data-management/sources/${t}/profiles/${a}/activate`);
  return n;
}
async function br() {
  const { data: t } = await e.get("/admin/data-management/s3/profiles");
  return t;
}
async function _r(t) {
  const { data: a } = await e.post("/admin/data-management/s3/profiles", t);
  return a;
}
async function vr(t, a) {
  const { data: n } = await e.put(`/admin/data-management/s3/profiles/${t}`, a);
  return n;
}
async function $r(t) {
  await e.delete(`/admin/data-management/s3/profiles/${t}`);
}
async function Sr(t) {
  const { data: a } = await e.post(`/admin/data-management/s3/profiles/${t}/activate`);
  return a;
}
async function kr(t) {
  const a = t.idempotency_key ? { "X-Idempotency-Key": t.idempotency_key } : void 0, { data: n } = await e.post(
    "/admin/data-management/backups",
    t,
    { headers: a }
  );
  return n;
}
async function Cr(t) {
  const { data: a } = await e.get("/admin/data-management/backups", {
    params: t
  });
  return a;
}
async function Ar(t) {
  const { data: a } = await e.get(`/admin/data-management/backups/${t}`);
  return a;
}
const xr = {
  getAgentHealth: dr,
  getConfig: lr,
  updateConfig: pr,
  listSourceProfiles: gr,
  createSourceProfile: fr,
  updateSourceProfile: yr,
  deleteSourceProfile: hr,
  setActiveSourceProfile: wr,
  testS3: mr,
  listS3Profiles: br,
  createS3Profile: _r,
  updateS3Profile: vr,
  deleteS3Profile: $r,
  setActiveS3Profile: Sr,
  createBackupJob: kr,
  listBackupJobs: Cr,
  getBackupJob: Ar
};
async function Tr(t, a) {
  const { data: n } = await e.put(`/admin/api-keys/${t}`, {
    group_id: a === null ? 0 : a
  });
  return n;
}
const Ir = {
  updateApiKeyGroup: Tr
};
async function Or(t) {
  const { data: a } = await e.get(
    `/admin/accounts/${t}/scheduled-test-plans`
  );
  return a ?? [];
}
async function Pr(t) {
  const { data: a } = await e.post(
    "/admin/scheduled-test-plans",
    t
  );
  return a;
}
async function Rr(t, a) {
  const { data: n } = await e.put(
    `/admin/scheduled-test-plans/${t}`,
    a
  );
  return n;
}
async function Mr(t) {
  await e.delete(`/admin/scheduled-test-plans/${t}`);
}
async function Ur(t, a) {
  const { data: n } = await e.get(
    `/admin/scheduled-test-plans/${t}/results`,
    {
      params: a ? { limit: a } : void 0
    }
  );
  return n ?? [];
}
const Er = {
  listByAccount: Or,
  create: Pr,
  update: Rr,
  delete: Mr,
  listResults: Ur
};
async function Dr() {
  const { data: t } = await e.get("/admin/backups/s3-config");
  return t;
}
async function Br(t) {
  const { data: a } = await e.put("/admin/backups/s3-config", t);
  return a;
}
async function Lr(t) {
  const { data: a } = await e.post("/admin/backups/s3-config/test", t);
  return a;
}
async function zr() {
  const { data: t } = await e.get("/admin/backups/image-storage");
  return t;
}
async function Kr(t) {
  const { data: a } = await e.put("/admin/backups/image-storage", t);
  return a;
}
async function Nr(t) {
  const { data: a } = await e.post(
    "/admin/backups/image-storage/test",
    t
  );
  return a;
}
async function qr() {
  const { data: t } = await e.get("/admin/backups/schedule");
  return t;
}
async function Gr(t) {
  const { data: a } = await e.put("/admin/backups/schedule", t);
  return a;
}
async function Wr(t) {
  const { data: a } = await e.post("/admin/backups", t || {});
  return a;
}
async function Fr() {
  const { data: t } = await e.get("/admin/backups");
  return t;
}
async function Hr(t) {
  const { data: a } = await e.get(`/admin/backups/${t}`);
  return a;
}
async function Vr(t, a = !1) {
  await e.delete(`/admin/backups/${t}`, a ? { params: { delete_archived: !0 } } : void 0);
}
async function jr(t) {
  const { data: a } = await e.get(`/admin/backups/${t}/download-url`);
  return a;
}
async function Qr(t, a) {
  const { data: n } = await e.post(`/admin/backups/${t}/restore`, { password: a });
  return n;
}
const Jr = {
  getS3Config: Dr,
  updateS3Config: Br,
  testS3Connection: Lr,
  getImageStorageConfig: zr,
  updateImageStorageConfig: Kr,
  testImageStorageConnection: Nr,
  getSchedule: qr,
  updateSchedule: Gr,
  createBackup: Wr,
  listBackups: Fr,
  getBackup: Hr,
  deleteBackup: Vr,
  getDownloadURL: jr,
  restoreBackup: Qr
};
async function Yr() {
  const { data: t } = await e.get("/admin/tls-fingerprint-profiles");
  return t;
}
async function Zr(t) {
  const { data: a } = await e.get(`/admin/tls-fingerprint-profiles/${t}`);
  return a;
}
async function Xr(t) {
  const { data: a } = await e.post("/admin/tls-fingerprint-profiles", t);
  return a;
}
async function tc(t, a) {
  const { data: n } = await e.put(`/admin/tls-fingerprint-profiles/${t}`, a);
  return n;
}
async function ac(t) {
  const { data: a } = await e.delete(`/admin/tls-fingerprint-profiles/${t}`);
  return a;
}
const ec = {
  list: Yr,
  getById: Zr,
  create: Xr,
  update: tc,
  delete: ac
};
async function nc(t = 1, a = 20, n, s) {
  const { data: o } = await e.get("/admin/channels", {
    params: {
      page: t,
      page_size: a,
      ...n
    },
    signal: s == null ? void 0 : s.signal
  });
  return o;
}
async function sc(t) {
  const { data: a } = await e.get(`/admin/channels/${t}`);
  return a;
}
async function oc(t) {
  const { data: a } = await e.post("/admin/channels", t);
  return a;
}
async function ic(t, a) {
  const { data: n } = await e.put(`/admin/channels/${t}`, a);
  return n;
}
async function rc(t) {
  await e.delete(`/admin/channels/${t}`);
}
async function cc(t) {
  const { data: a } = await e.get("/admin/channels/model-pricing", {
    params: { model: t }
  });
  return a;
}
async function uc(t) {
  const { data: a } = await e.get("/admin/channels/pricing/sync-models", {
    params: { platform: t }
  });
  return a;
}
const dc = { list: nc, getById: sc, create: oc, update: ic, remove: rc, getModelDefaultPricing: cc, syncPricingModels: uc };
async function lc(t = {}, a) {
  const { data: n } = await e.get("/admin/channel-monitors", {
    params: t,
    signal: a == null ? void 0 : a.signal
  });
  return n;
}
async function pc(t) {
  const { data: a } = await e.get(`/admin/channel-monitors/${t}`);
  return a;
}
async function mc(t) {
  const { data: a } = await e.post("/admin/channel-monitors", t);
  return a;
}
const nt = /* @__PURE__ */ new Map();
function gc() {
  var t;
  try {
    const a = (t = globalThis.localStorage) == null ? void 0 : t.getItem("auth_user");
    if (!a) return null;
    const n = JSON.parse(a);
    if (typeof n != "object" || n === null) return null;
    const s = n.id;
    return typeof s != "number" || !Number.isSafeInteger(s) || s <= 0 ? null : String(s);
  } catch {
    return null;
  }
}
function fc(t) {
  const a = gc();
  return a ? {
    adminID: a,
    key: `sub2api:admin:channel-monitor-duplicate:${a}:${t}`
  } : null;
}
function yc(t) {
  var a;
  try {
    return ((a = globalThis.sessionStorage) == null ? void 0 : a.getItem(t)) ?? null;
  } catch {
    return null;
  }
}
function $t(t, a) {
  var n, s;
  try {
    a ? (n = globalThis.sessionStorage) == null || n.setItem(t, a) : (s = globalThis.sessionStorage) == null || s.removeItem(t);
  } catch {
  }
}
async function hc(t) {
  var o, r;
  const a = fc(t);
  let n = a ? nt.get(a.key) ?? yc(a.key) : null;
  if (!n) {
    const d = ((r = (o = globalThis.crypto) == null ? void 0 : o.randomUUID) == null ? void 0 : r.call(o)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    n = `channel-monitor-duplicate-${(a == null ? void 0 : a.adminID) ?? "unknown-admin"}-${t}-${d}`;
  }
  a && (nt.set(a.key, n), $t(a.key, n));
  const { data: s } = await e.post(
    `/admin/channel-monitors/${t}/duplicate`,
    void 0,
    { headers: { "Idempotency-Key": n } }
  );
  return a && (nt.delete(a.key), $t(a.key, null)), s;
}
async function wc(t, a) {
  const { data: n } = await e.put(`/admin/channel-monitors/${t}`, a);
  return n;
}
async function bc(t) {
  await e.delete(`/admin/channel-monitors/${t}`);
}
async function _c(t) {
  const { data: a } = await e.post(`/admin/channel-monitors/${t}/run`);
  return a;
}
async function vc(t, a = {}) {
  const { data: n } = await e.get(
    `/admin/channel-monitors/${t}/history`,
    { params: a }
  );
  return n;
}
const $c = {
  list: lc,
  get: pc,
  create: mc,
  duplicate: hc,
  update: wc,
  del: bc,
  runNow: _c,
  listHistory: vc
};
async function Sc(t = {}) {
  const { data: a } = await e.get("/admin/channel-monitor-templates", {
    params: t
  });
  return a;
}
async function kc(t) {
  const { data: a } = await e.get(
    `/admin/channel-monitor-templates/${t}`
  );
  return a;
}
async function Cc(t) {
  const { data: a } = await e.post(
    "/admin/channel-monitor-templates",
    t
  );
  return a;
}
async function Ac(t, a) {
  const { data: n } = await e.put(
    `/admin/channel-monitor-templates/${t}`,
    a
  );
  return n;
}
async function xc(t) {
  await e.delete(`/admin/channel-monitor-templates/${t}`);
}
async function Tc(t, a) {
  const { data: n } = await e.post(
    `/admin/channel-monitor-templates/${t}/apply`,
    { monitor_ids: a }
  );
  return n;
}
async function Ic(t) {
  const { data: a } = await e.get(
    `/admin/channel-monitor-templates/${t}/monitors`
  );
  return a;
}
const Oc = {
  list: Sc,
  get: kc,
  create: Cc,
  update: Ac,
  del: xc,
  apply: Tc,
  listAssociatedMonitors: Ic
}, Pc = {
  // ==================== Config ====================
  /** Get payment configuration (admin view) */
  getConfig() {
    return e.get("/admin/payment/config");
  },
  /** Update payment configuration */
  updateConfig(t) {
    return e.put("/admin/payment/config", t);
  },
  // ==================== Dashboard ====================
  /** Get payment dashboard statistics */
  getDashboard(t) {
    return e.get("/admin/payment/dashboard", {
      params: t ? { days: t } : void 0
    });
  },
  // ==================== Orders ====================
  /** Get all orders (paginated, with filters) */
  getOrders(t) {
    return e.get("/admin/payment/orders", { params: t });
  },
  /** Get a specific order by ID */
  getOrder(t) {
    return e.get(`/admin/payment/orders/${t}`);
  },
  /** Cancel an order (admin) */
  cancelOrder(t) {
    return e.post(`/admin/payment/orders/${t}/cancel`);
  },
  /** Retry recharge for a failed order */
  retryRecharge(t) {
    return e.post(`/admin/payment/orders/${t}/retry`);
  },
  /** Process a refund */
  refundOrder(t, a) {
    return e.post(`/admin/payment/orders/${t}/refund`, a);
  },
  /** Query and finalize a pending refund */
  queryRefund(t) {
    return e.post(`/admin/payment/orders/${t}/refund/query`);
  },
  // ==================== Channels ====================
  /** Get all payment channels */
  getChannels() {
    return e.get("/admin/payment/channels");
  },
  /** Create a payment channel */
  createChannel(t) {
    return e.post("/admin/payment/channels", t);
  },
  /** Update a payment channel */
  updateChannel(t, a) {
    return e.put(`/admin/payment/channels/${t}`, a);
  },
  /** Delete a payment channel */
  deleteChannel(t) {
    return e.delete(`/admin/payment/channels/${t}`);
  },
  // ==================== Subscription Plans ====================
  /** Get all subscription plans */
  getPlans() {
    return e.get("/admin/payment/plans");
  },
  /** Create a subscription plan */
  createPlan(t) {
    return e.post("/admin/payment/plans", t);
  },
  /** Update a subscription plan */
  updatePlan(t, a) {
    return e.put(`/admin/payment/plans/${t}`, a);
  },
  /** Delete a subscription plan */
  deletePlan(t) {
    return e.delete(`/admin/payment/plans/${t}`);
  },
  // ==================== Provider Instances ====================
  /** Get all provider instances */
  getProviders() {
    return e.get("/admin/payment/providers");
  },
  /** Create a provider instance */
  createProvider(t) {
    return e.post("/admin/payment/providers", t);
  },
  /** Update a provider instance */
  updateProvider(t, a) {
    return e.put(`/admin/payment/providers/${t}`, a);
  },
  /** Delete a provider instance */
  deleteProvider(t) {
    return e.delete(`/admin/payment/providers/${t}`);
  }
};
async function Rc(t = {}) {
  const { data: a } = await e.get(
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
async function Mc(t) {
  const { data: a } = await e.get(
    "/admin/affiliates/users/lookup",
    { params: { q: t } }
  );
  return a;
}
async function Uc(t, a) {
  const { data: n } = await e.put(
    `/admin/affiliates/users/${t}`,
    a
  );
  return n;
}
async function Ec(t) {
  const { data: a } = await e.delete(
    `/admin/affiliates/users/${t}`
  );
  return a;
}
async function Dc(t) {
  const { data: a } = await e.post(
    "/admin/affiliates/users/batch-rate",
    t
  );
  return a;
}
function mt(t = {}) {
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
async function Bc(t = {}) {
  const { data: a } = await e.get(
    "/admin/affiliates/invites",
    { params: mt(t) }
  );
  return a;
}
async function Lc(t) {
  const { data: a } = await e.post(
    "/admin/affiliates/invites",
    t
  );
  return a;
}
async function zc(t = {}) {
  const { data: a } = await e.get(
    "/admin/affiliates/rebates",
    { params: mt(t) }
  );
  return a;
}
async function Kc(t = {}) {
  const { data: a } = await e.get(
    "/admin/affiliates/transfers",
    { params: mt(t) }
  );
  return a;
}
async function Nc(t) {
  const { data: a } = await e.get(
    `/admin/affiliates/users/${t}/overview`
  );
  return a;
}
async function qc(t, a, n) {
  var o;
  const s = await e.post(
    `/admin/affiliates/users/${t}/withdraw`,
    a,
    { headers: { "Idempotency-Key": n } }
  );
  return {
    result: s.data,
    replayed: ((o = s.headers) == null ? void 0 : o["x-idempotency-replayed"]) === "true"
  };
}
const Gc = {
  listUsers: Rc,
  lookupUsers: Mc,
  updateUserSettings: Uc,
  clearUserSettings: Ec,
  batchSetRate: Dc,
  listInviteRecords: Bc,
  bindRelationship: Lc,
  listRebateRecords: zc,
  listTransferRecords: Kc,
  getUserOverview: Nc,
  withdrawUserQuota: qc
};
async function Wc() {
  const { data: t } = await e.get("/admin/risk-control/config");
  return t;
}
async function Fc(t = {}) {
  const a = {};
  t.search && (a.search = t.search), t.all_groups !== void 0 && (a.all_groups = t.all_groups), t.group_ids && t.group_ids.length > 0 && (a.group_ids = t.group_ids.join(",")), t.limit !== void 0 && (a.limit = t.limit);
  const { data: n } = await e.get(
    "/admin/risk-control/accounts/search",
    { params: a }
  );
  return n;
}
async function Hc(t) {
  const { data: a } = await e.put("/admin/risk-control/config", t);
  return a;
}
async function Vc() {
  const { data: t } = await e.get("/admin/risk-control/status");
  return t;
}
async function jc(t = {}) {
  const { data: a } = await e.post("/admin/risk-control/api-keys/test", t);
  return a;
}
async function Qc(t = {}) {
  const { data: a } = await e.get("/admin/risk-control/logs", {
    params: t
  });
  return a;
}
async function Jc(t) {
  const { data: a } = await e.post(
    `/admin/risk-control/users/${t}/unban`
  );
  return a;
}
async function Yc(t) {
  const { data: a } = await e.delete("/admin/risk-control/hashes", {
    data: { input_hash: t }
  });
  return a;
}
async function Zc() {
  const { data: t } = await e.delete("/admin/risk-control/hashes/all");
  return t;
}
const Xc = {
  getConfig: Wc,
  updateConfig: Hc,
  searchAccounts: Fc,
  getStatus: Vc,
  testAPIKeys: jc,
  listLogs: Qc,
  unbanUser: Jc,
  deleteFlaggedHash: Yc,
  clearFlaggedHashes: Zc
}, tu = {
  async getStatus() {
    const { data: t } = await e.get("/admin/compliance");
    return t;
  },
  async accept(t) {
    const { data: a } = await e.post("/admin/compliance/accept", t);
    return a;
  }
};
async function au(t) {
  const { data: a } = await e.get("/admin/audit-logs", { params: t });
  return a;
}
async function eu(t) {
  const { data: a } = await e.get(`/admin/audit-logs/${t}`);
  return a;
}
async function nu(t) {
  const { data: a } = await e.post("/admin/audit-logs/clear", { totp_code: t });
  return a;
}
const su = {
  list: au,
  get: eu,
  clear: nu
};
async function ou() {
  const { data: t } = await e.get("/admin/plugins");
  return t;
}
async function iu(t) {
  const a = new FormData();
  a.append("plugin", t);
  const { data: n } = await e.post("/admin/plugins/upload", a, {
    headers: { "Content-Type": "multipart/form-data" },
    timeout: 12e4
  });
  return n;
}
async function ru(t, a, n) {
  const { data: s } = await e.post(`/admin/plugins/${t}/enable`, {
    rollout_percent: a,
    accept_untested: n
  });
  return s;
}
async function cu(t) {
  const { data: a } = await e.post(`/admin/plugins/${t}/disable`);
  return a;
}
async function uu(t) {
  await e.delete(`/admin/plugins/${t}`);
}
async function du(t) {
  const { data: a } = await e.get(`/admin/plugins/${t}/config`);
  return a;
}
async function lu(t, a) {
  const { data: n } = await e.put(`/admin/plugins/${t}/config`, a);
  return n;
}
async function pu(t) {
  const { data: a } = await e.post(`/admin/plugins/${t}/test`);
  return a;
}
async function mu(t) {
  const { data: a } = await e.get(`/admin/plugins/${t}/status`);
  return a;
}
async function gu(t) {
  const { data: a } = await e.post(`/admin/plugins/${t}/ui-session`);
  return a;
}
const fu = {
  list: ou,
  upload: iu,
  enable: ru,
  disable: cu,
  remove: uu,
  getConfig: du,
  saveConfig: lu,
  test: pu,
  status: mu,
  createUISession: gu
}, qu = {
  dashboard: _a,
  users: Wa,
  groups: _e,
  accounts: Dn,
  proxies: Zn,
  redeem: cs,
  promo: fs,
  announcements: $s,
  settings: io,
  system: Vt,
  subscriptions: _o,
  usage: To,
  gemini: Ro,
  antigravity: Do,
  grok: Jo,
  cnProviders: Xo,
  userAttributes: ui,
  ops: nr,
  errorPassthrough: ur,
  dataManagement: xr,
  apiKeys: Ir,
  scheduledTests: Er,
  backup: Jr,
  tlsFingerprintProfiles: ec,
  channels: dc,
  channelMonitor: $c,
  channelMonitorTemplate: Oc,
  payment: Pc,
  affiliates: Gc,
  riskControl: Xc,
  compliance: tu,
  audit: su,
  plugins: fu
}, St = ct([]), kt = ct([]), Ct = ct([]);
jt(() => {
  const t = It().map((n) => ({ value: n.id, label: n.display_name }));
  St.splice(0, St.length, ...t);
  const a = t.filter(
    (n) => ra.some((s) => s === n.value)
  );
  kt.splice(0, kt.length, ...a), Ct.splice(0, Ct.length, ...t, {
    value: "composite",
    label: "Composite"
  });
});
const yu = ["disabled", "aria-expanded", "id", "aria-label", "aria-describedby", "onKeydown"], hu = { class: "select-value" }, wu = ["onKeydown"], bu = { class: "select-icon" }, _u = {
  key: 0,
  class: "select-search"
}, vu = ["placeholder", "aria-label"], $u = ["aria-selected", "aria-disabled", "onClick", "onMouseenter"], Su = {
  key: 0,
  class: "select-empty"
}, st = 8, ku = 200, Cu = 300, Au = /* @__PURE__ */ At({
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
  setup(t, { emit: a }) {
    const { t: n } = xt(), s = `select-${Math.random().toString(36).substring(2, 9)}`, o = t, r = a, d = T(!1), p = T(""), l = T(-1), g = T(null), w = T(null), R = T(null), M = T(null), W = T(null), P = T("bottom"), h = T(null), E = k(() => o.placeholder ?? n("common.selectOption")), D = k(() => o.searchPlaceholder ?? n("common.searchPlaceholder")), J = k(() => o.emptyText ?? n("common.noOptionsFound"));
    let b = null;
    const B = k(() => o.remote ? !0 : o.searchable === "auto" ? o.creatable || o.options.length > 5 : o.searchable), F = k(() => {
      if (!h.value) return {};
      const i = h.value, c = Math.max(st, window.innerWidth - st), u = Math.min(
        Math.max(st, i.left),
        c
      ), m = Math.max(0, c - u), L = Math.max(ku, i.width), Wt = Math.min(L, m), Y = {
        position: "fixed",
        left: `${u}px`,
        minWidth: `${Wt}px`,
        maxWidth: `${m}px`,
        zIndex: "100000020"
      };
      return P.value === "top" ? Y.bottom = `${window.innerHeight - i.top + 4}px` : Y.top = `${i.bottom + 4}px`, Y;
    }), A = (i) => typeof i == "object" && i !== null ? i[o.valueKey] : i, v = (i) => String(typeof i == "object" && i !== null ? i[o.labelKey] ?? "" : i ?? ""), f = (i) => typeof i == "object" && i !== null ? !!i.disabled : !1, x = (i) => typeof i == "object" && i !== null ? i.kind === "group" : !1, I = k(() => o.options.find((i) => A(i) === o.modelValue) || null), y = k(() => I.value ? v(I.value) : o.creatable && o.modelValue ? String(o.modelValue) : E.value), $ = k(
      () => o.modelValue !== null && o.modelValue !== void 0 && o.modelValue !== ""
    ), _ = k(() => {
      let i = o.options;
      if (B.value && p.value && !o.remote) {
        const c = p.value.toLowerCase();
        if (i = i.filter((u) => {
          if (v(u).toLowerCase().includes(c)) return !0;
          const m = A(u);
          return !!(typeof m == "string" && m.toLowerCase().includes(c) || u.description && String(u.description).toLowerCase().includes(c));
        }), o.creatable && p.value.trim()) {
          const u = p.value.trim(), m = o.creatablePrefix || n("common.search");
          i = [{ [o.valueKey]: u, [o.labelKey]: `${m} "${u}"`, _creatable: !0 }, ...i];
        }
      }
      return i;
    }), q = (i) => A(i) === o.modelValue, gt = (i) => {
      const c = _.value;
      if (c.length === 0) return -1;
      for (let u = 0; u < c.length; u++) {
        const m = (i + u) % c.length;
        if (!f(c[m])) return m;
      }
      return -1;
    }, Kt = (i) => {
      const c = _.value;
      if (c.length === 0) return -1;
      for (let u = 0; u < c.length; u++) {
        const m = (i - u + c.length) % c.length;
        if (!f(c[m])) return m;
      }
      return -1;
    }, Nt = (i, c) => {
      f(i) || x(i) || (l.value = c);
    }, H = () => {
      g.value && (h.value = g.value.getBoundingClientRect());
    }, V = () => {
      g.value && (H(), tt(() => {
        if (!M.value || !h.value) return;
        const i = M.value.offsetHeight || 240, c = window.innerHeight - h.value.bottom, u = h.value.top;
        c < i && u > i ? P.value = "top" : P.value = "bottom";
      }));
    }, qt = () => {
      o.disabled || (d.value = !d.value);
    };
    Z(() => o.disabled, (i) => {
      i && (d.value = !1);
    }), Z(d, (i) => {
      if (i) {
        if (V(), _.value.length === 0)
          l.value = -1;
        else {
          const c = _.value.findIndex(q), u = c >= 0 ? c : 0;
          l.value = f(_.value[u]) ? gt(u + 1) : u;
        }
        B.value && tt(() => {
          var c;
          return (c = R.value) == null ? void 0 : c.focus();
        }), window.addEventListener("scroll", H, { capture: !0, passive: !0 }), window.addEventListener("resize", V);
      } else
        p.value = "", l.value = -1, b && (clearTimeout(b), b = null), window.removeEventListener("scroll", H, { capture: !0 }), window.removeEventListener("resize", V);
    }), Z(p, (i) => {
      !o.remote || !d.value || (b && clearTimeout(b), b = setTimeout(() => {
        b = null, r("search", i.trim());
      }, Cu));
    });
    const ft = (i) => {
      var u;
      const c = A(i) ?? null;
      r("update:modelValue", c), r("change", c, i), d.value = !1, (u = w.value) == null || u.focus();
    }, yt = () => {
      o.disabled || (r("update:modelValue", null), r("change", null, null));
    }, ht = () => {
      d.value || (d.value = !0);
    }, Gt = (i) => {
      var c;
      if (!i.isComposing)
        switch (i.key) {
          case "ArrowDown":
            i.preventDefault(), l.value = gt(l.value + 1), l.value >= 0 && wt();
            break;
          case "ArrowUp":
            i.preventDefault(), l.value = Kt(l.value - 1), l.value >= 0 && wt();
            break;
          case "Enter":
            if (i.preventDefault(), l.value >= 0 && l.value < _.value.length) {
              const u = _.value[l.value];
              f(u) || ft(u);
            }
            break;
          case "Escape":
            i.preventDefault(), d.value = !1, (c = w.value) == null || c.focus();
            break;
          case "Tab":
            d.value = !1;
            break;
        }
    }, wt = () => {
      tt(() => {
        const i = W.value;
        if (!i) return;
        const c = i.children[l.value];
        c && (c.offsetTop < i.scrollTop ? i.scrollTop = c.offsetTop : c.offsetTop + c.offsetHeight > i.scrollTop + i.offsetHeight && (i.scrollTop = c.offsetTop + c.offsetHeight - i.offsetHeight));
      });
    }, bt = (i) => {
      var L;
      const c = i.target, u = !!c.closest(`.${s}`), m = (L = g.value) == null ? void 0 : L.contains(c);
      !u && !m && d.value && (d.value = !1);
    };
    return Qt(() => {
      document.addEventListener("click", bt);
    }), Jt(() => {
      document.removeEventListener("click", bt), window.removeEventListener("scroll", H, { capture: !0 }), window.removeEventListener("resize", V), b && (clearTimeout(b), b = null);
    }), (i, c) => (S(), U("div", {
      class: "relative",
      ref_key: "containerRef",
      ref: g
    }, [
      C("button", {
        ref_key: "triggerRef",
        ref: w,
        type: "button",
        onClick: qt,
        disabled: t.disabled,
        "aria-expanded": d.value,
        "aria-haspopup": !0,
        id: t.id,
        "aria-label": t.ariaLabel ?? "Select option",
        "aria-describedby": t.ariaDescribedby,
        class: K([
          "select-trigger",
          "console-skin-select-trigger",
          d.value && "select-trigger-open",
          t.error && "select-trigger-error",
          t.disabled && "select-trigger-disabled"
        ]),
        onKeydown: [
          X(O(ht, ["prevent"]), ["down"]),
          X(O(ht, ["prevent"]), ["up"])
        ]
      }, [
        C("span", hu, [
          ot(i.$slots, "selected", { option: I.value }, () => [
            Xt(N(y.value), 1)
          ], !0)
        ]),
        t.clearable && $.value && !t.disabled ? (S(), U("span", {
          key: 0,
          class: "select-clear",
          role: "button",
          tabindex: "-1",
          "aria-label": "Clear selection",
          onClick: O(yt, ["stop"]),
          onMousedown: c[0] || (c[0] = O(() => {
          }, ["stop"])),
          onKeydown: X(O(yt, ["stop", "prevent"]), ["enter"])
        }, [
          j(G, {
            name: "x",
            size: "sm"
          })
        ], 40, wu)) : z("", !0),
        C("span", bu, [
          j(G, {
            name: "chevronDown",
            size: "md",
            class: K(["transition-transform duration-200", d.value && "rotate-180"])
          }, null, 8, ["class"])
        ])
      ], 42, yu),
      (S(), Q(Yt, { to: "body" }, [
        j(Zt, { name: "select-dropdown" }, {
          default: it(() => [
            d.value ? (S(), U("div", {
              key: 0,
              ref_key: "dropdownRef",
              ref: M,
              class: K(["select-dropdown-portal console-skin-select-menu", [s]]),
              style: ta(F.value),
              role: "listbox",
              onClick: c[3] || (c[3] = O(() => {
              }, ["stop"])),
              onMousedown: c[4] || (c[4] = O(() => {
              }, ["stop"])),
              onKeydown: Gt
            }, [
              B.value ? (S(), U("div", _u, [
                j(G, {
                  name: "search",
                  size: "sm",
                  class: "text-gray-400"
                }),
                aa(C("input", {
                  ref_key: "searchInputRef",
                  ref: R,
                  "onUpdate:modelValue": c[1] || (c[1] = (u) => p.value = u),
                  type: "text",
                  placeholder: D.value,
                  "aria-label": D.value,
                  class: "select-search-input",
                  onClick: c[2] || (c[2] = O(() => {
                  }, ["stop"]))
                }, null, 8, vu), [
                  [ea, p.value]
                ])
              ])) : z("", !0),
              C("div", {
                class: "select-options",
                ref_key: "optionsListRef",
                ref: W
              }, [
                (S(!0), U(na, null, sa(_.value, (u, m) => (S(), U("div", {
                  key: `${u._creatable ? "creatable" : "opt"}:${typeof A(u)}:${String(A(u) ?? "")}`,
                  role: "option",
                  "aria-selected": q(u),
                  "aria-disabled": f(u),
                  onClick: O((L) => !f(u) && ft(u), ["stop"]),
                  onMouseenter: (L) => Nt(u, m),
                  class: K([
                    "select-option",
                    x(u) && "select-option-group",
                    q(u) && "select-option-selected",
                    f(u) && !x(u) && "select-option-disabled",
                    l.value === m && !x(u) && "select-option-focused"
                  ])
                }, [
                  ot(i.$slots, "option", {
                    option: u,
                    selected: q(u)
                  }, () => [
                    u._creatable ? (S(), Q(G, {
                      key: 0,
                      name: "search",
                      size: "sm",
                      class: "flex-shrink-0 text-gray-400"
                    })) : z("", !0),
                    C("span", {
                      class: K(["select-option-label", u._creatable && "italic text-gray-500 dark:text-dark-300"])
                    }, N(v(u)), 3),
                    q(u) ? (S(), Q(G, {
                      key: 1,
                      name: "check",
                      size: "sm",
                      class: "text-primary-500",
                      "stroke-width": 2
                    })) : z("", !0)
                  ], !0)
                ], 42, $u))), 128)),
                _.value.length === 0 ? (S(), U("div", Su, N(o.loading ? oa(n)("common.loading") : J.value), 1)) : z("", !0)
              ], 512)
            ], 38)) : z("", !0)
          ]),
          _: 3
        })
      ]))
    ], 512));
  }
}), Gu = /* @__PURE__ */ ia(Au, [["__scopeId", "data-v-adf129b2"]]), xu = { class: "space-y-4" }, Tu = { class: "text-sm text-gray-600 dark:text-gray-400" }, Iu = { class: "flex justify-end space-x-3" }, Wu = /* @__PURE__ */ At({
  __name: "ConfirmDialog",
  props: {
    show: { type: Boolean },
    title: {},
    message: {},
    confirmText: {},
    cancelText: {},
    danger: { type: Boolean, default: !1 }
  },
  emits: ["confirm", "cancel"],
  setup(t, { emit: a }) {
    const { t: n } = xt(), s = t, o = k(() => s.confirmText || n("common.confirm")), r = k(() => s.cancelText || n("common.cancel")), d = a, p = () => {
      d("confirm");
    }, l = () => {
      d("cancel");
    };
    return (g, w) => (S(), Q(ca, {
      show: t.show,
      title: t.title,
      width: "narrow",
      onClose: l
    }, {
      footer: it(() => [
        C("div", Iu, [
          C("button", {
            onClick: l,
            type: "button",
            class: "rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:border-dark-600 dark:bg-dark-700 dark:text-gray-200 dark:hover:bg-dark-600 dark:focus:ring-offset-dark-800"
          }, N(r.value), 1),
          C("button", {
            onClick: p,
            type: "button",
            class: K([
              "rounded-md px-4 py-2 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-dark-800",
              t.danger ? "bg-red-600 hover:bg-red-700 focus:ring-red-500" : "bg-primary-600 hover:bg-primary-700 focus:ring-primary-500"
            ])
          }, N(o.value), 3)
        ])
      ]),
      default: it(() => [
        C("div", xu, [
          C("p", Tu, N(t.message), 1),
          ot(g.$slots, "default")
        ])
      ]),
      _: 3
    }, 8, ["show", "title"]));
  }
});
export {
  Lu as A,
  ka as B,
  St as C,
  tu as D,
  Ct as G,
  kt as M,
  Gu as S,
  Wu as _,
  cn as a,
  qu as b,
  Dn as c,
  Eu as d,
  Ss as e,
  yn as f,
  Ca as g,
  Ru as h,
  Uu as i,
  ut as j,
  Ha as k,
  It as l,
  Cs as m,
  ks as n,
  nr as o,
  Bu as p,
  Ot as q,
  fn as r,
  Mu as s,
  Bt as t,
  Mt as u,
  Ku as v,
  Nu as w,
  zu as x,
  As as y,
  Du as z
};
