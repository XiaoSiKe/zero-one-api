/**
* @vue/shared v3.5.43
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Di(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const de = {}, In = [], xt = () => {
}, zc = () => !1, Gs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Ys = (e) => e.startsWith("onUpdate:"), Ne = Object.assign, Fi = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, mh = Object.prototype.hasOwnProperty, ge = (e, t) => mh.call(e, t), Q = Array.isArray, hn = (e) => Gr(e) === "[object Map]", Yt = (e) => Gr(e) === "[object Set]", Ra = (e) => Gr(e) === "[object Date]", ne = (e) => typeof e == "function", Te = (e) => typeof e == "string", ft = (e) => typeof e == "symbol", _e = (e) => e !== null && typeof e == "object", qc = (e) => (_e(e) || ne(e)) && ne(e.then) && ne(e.catch), Gc = Object.prototype.toString, Gr = (e) => Gc.call(e), gh = (e) => Gr(e).slice(8, -1), Yc = (e) => Gr(e) === "[object Object]", Js = (e) => Te(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Sr = /* @__PURE__ */ Di(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Xs = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, _h = /-\w/g, Xe = Xs(
  (e) => e.replace(_h, (t) => t.slice(1).toUpperCase())
), bh = /\B([A-Z])/g, en = Xs(
  (e) => e.replace(bh, "-$1").toLowerCase()
), Qs = Xs((e) => e.charAt(0).toUpperCase() + e.slice(1)), Po = Xs(
  (e) => e ? `on${Qs(e)}` : ""
), We = (e, t) => !Object.is(e, t), _s = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Jc = (e, t, n, r = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: r,
    value: n
  });
}, Zs = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, yh = (e) => {
  const t = Te(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Ca;
const eo = () => Ca || (Ca = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function to(e) {
  if (Q(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const r = e[n], s = Te(r) ? vh(r) : to(r);
      if (s)
        for (const o in s)
          t[o] = s[o];
    }
    return t;
  } else if (Te(e) || _e(e))
    return e;
}
const Eh = /;(?![^(]*\))/g, Sh = /:([^]+)/, wh = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function vh(e) {
  const t = {};
  return e.replace(wh, (n) => n.startsWith("/*") ? "" : n).split(Eh).forEach((n) => {
    if (n) {
      const r = n.split(Sh);
      r.length > 1 && (t[r[0].trim()] = r[1].trim());
    }
  }), t;
}
function fn(e) {
  let t = "";
  if (Te(e))
    t = e;
  else if (Q(e))
    for (let n = 0; n < e.length; n++) {
      const r = fn(e[n]);
      r && (t += r + " ");
    }
  else if (_e(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Ah = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Oh = /* @__PURE__ */ Di(Ah);
function Xc(e) {
  return !!e || e === "";
}
function Th(e, t, n) {
  if (e.length !== t.length) return !1;
  let r = !0;
  for (let s = 0; r && s < e.length; s++)
    r = vt(e[s], t[s], n);
  return r;
}
function Pa(e, t, n) {
  if (e.size !== t.size) return !1;
  const r = Array.from(t), s = new Uint8Array(r.length);
  for (const o of e) {
    let i = -1;
    for (let a = 0; a < r.length; a++)
      if (!s[a] && vt(o, r[a], n)) {
        i = a;
        break;
      }
    if (i < 0) return !1;
    s[i] = 1;
  }
  return !0;
}
function Rh(e, t, n) {
  let r = hn(e), s = hn(t);
  if (r || s || (r = Yt(e), s = Yt(t), r || s))
    return r && s ? Pa(e, t, n) : !1;
  const o = Object.keys(e).length, i = Object.keys(t).length;
  if (o !== i)
    return !1;
  for (const a in e) {
    const l = e.hasOwnProperty(a), c = t.hasOwnProperty(a);
    if (l && !c || !l && c || !vt(e[a], t[a], n))
      return !1;
  }
  return String(e) === String(t);
}
function La(e, t, n, r) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [s, o] = n;
  if (s.has(e) || o.has(t))
    return s.get(e) === t && o.get(t) === e;
  s.set(e, t), o.set(t, e);
  const i = r(e, t, n);
  return s.delete(e), o.delete(t), i;
}
function vt(e, t, n) {
  if (e === t) return !0;
  let r = Ra(e), s = Ra(t);
  return r || s ? r && s ? e.getTime() === t.getTime() : !1 : (r = ft(e), s = ft(t), r || s ? e === t : (r = Q(e), s = Q(t), r || s ? r && s ? La(e, t, n, Th) : !1 : (r = _e(e), s = _e(t), r || s ? !r || !s ? !1 : La(e, t, n, Rh) : String(e) === String(t))));
}
function Ui(e, t) {
  return e.findIndex((n) => vt(n, t));
}
const Qc = (e) => !!(e && e.__v_isRef === !0), oi = (e) => Te(e) ? e : e == null ? "" : Q(e) || _e(e) && (e.toString === Gc || !ne(e.toString)) ? Qc(e) ? oi(e.value) : JSON.stringify(e, Zc, 2) : String(e), Zc = (e, t) => Qc(t) ? Zc(e, t.value) : hn(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [r, s], o) => (n[Lo(r, o) + " =>"] = s, n),
    {}
  )
} : Yt(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Lo(n))
} : ft(t) ? Lo(t) : _e(t) && !Q(t) && !Yc(t) ? String(t) : t, Lo = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    ft(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.43
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ve;
class eu {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Ve && (Ve.active ? (this.parent = Ve, this.index = (Ve.scopes || (Ve.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const r = this.scopes.slice();
        for (t = 0, n = r.length; t < n; t++)
          r[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].resume();
      }
      const r = this.effects.slice();
      for (t = 0, n = r.length; t < n; t++)
        r[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Ve;
      try {
        return Ve = this, t();
      } finally {
        Ve = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ve, Ve = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Ve === this)
        Ve = this.prevScope;
      else {
        let t = Ve;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, r;
      for (n = 0, r = this.effects.length; n < r; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, r = this.cleanups.length; n < r; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const s = this.scopes.slice();
        for (n = 0, r = s.length; n < r; n++)
          s[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const s = this.parent.scopes.pop();
        s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function ji(e) {
  return new eu(e);
}
function $i() {
  return Ve;
}
function Vi(e, t = !1) {
  Ve && Ve.cleanups.push(e);
}
let we;
const Io = /* @__PURE__ */ new WeakSet();
class tu {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ve && (Ve.active ? Ve.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Io.has(this) && (Io.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ru(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ia(this), su(this);
    const t = we, n = St;
    we = this, St = !0;
    try {
      return this.fn();
    } finally {
      ou(this), we = t, St = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Wi(t);
      this.deps = this.depsTail = void 0, Ia(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Io.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    ii(this) && this.run();
  }
  get dirty() {
    return ii(this);
  }
}
let nu = 0, wr, vr;
function ru(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = vr, vr = e;
    return;
  }
  e.next = wr, wr = e;
}
function Hi() {
  nu++;
}
function Bi() {
  if (--nu > 0)
    return;
  if (vr) {
    let t = vr;
    for (vr = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; wr; ) {
    let t = wr;
    for (wr = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (r) {
          e || (e = r);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function su(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ou(e) {
  let t, n = e.depsTail, r = n;
  for (; r; ) {
    const s = r.prevDep;
    r.version === -1 ? (r === n && (n = s), Wi(r), Ch(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = s;
  }
  e.deps = t, e.depsTail = n;
}
function ii(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (iu(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function iu(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ir) || (e.globalVersion = Ir, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ii(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = we, r = St;
  we = e, St = !0;
  try {
    su(e);
    const s = e.fn(e._value);
    (t.version === 0 || We(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    we = n, St = r, ou(e), e.flags &= -3;
  }
}
function Wi(e, t = !1) {
  const { dep: n, prevSub: r, nextSub: s } = e;
  if (r && (r.nextSub = s, e.prevSub = void 0), s && (s.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
    n.computed.flags &= -5;
    for (let o = n.computed.deps; o; o = o.nextDep)
      Wi(o, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ch(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let St = !0;
const au = [];
function Jt() {
  au.push(St), St = !1;
}
function Xt() {
  const e = au.pop();
  St = e === void 0 ? !0 : e;
}
function Ia(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = we;
    we = void 0;
    try {
      t();
    } finally {
      we = n;
    }
  }
}
let Ir = 0;
class Ph {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class no {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!we || !St || we === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== we)
      n = this.activeLink = new Ph(we, this), we.deps ? (n.prevDep = we.depsTail, we.depsTail.nextDep = n, we.depsTail = n) : we.deps = we.depsTail = n, lu(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const r = n.nextDep;
      r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = we.depsTail, n.nextDep = void 0, we.depsTail.nextDep = n, we.depsTail = n, we.deps === n && (we.deps = r);
    }
    return n;
  }
  trigger(t) {
    this.version++, Ir++, this.notify(t);
  }
  notify(t) {
    Hi();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Bi();
    }
  }
}
function lu(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let r = t.deps; r; r = r.nextDep)
        lu(r);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ts = /* @__PURE__ */ new WeakMap(), Nn = /* @__PURE__ */ Symbol(
  ""
), ai = /* @__PURE__ */ Symbol(
  ""
), xr = /* @__PURE__ */ Symbol(
  ""
);
function Ge(e, t, n) {
  if (St && we) {
    let r = Ts.get(e);
    r || Ts.set(e, r = /* @__PURE__ */ new Map());
    let s = r.get(n);
    s || (r.set(n, s = new no()), s.map = r, s.key = n), s.track();
  }
}
function $t(e, t, n, r, s, o) {
  const i = Ts.get(e);
  if (!i) {
    Ir++;
    return;
  }
  const a = (l) => {
    l && l.trigger();
  };
  if (Hi(), t === "clear")
    i.forEach(a);
  else {
    const l = Q(e), c = l && Js(n);
    if (l && n === "length") {
      const u = Number(r);
      i.forEach((f, m) => {
        (m === "length" || m === xr || !ft(m) && m >= u) && a(f);
      });
    } else
      switch ((n !== void 0 || i.has(void 0)) && a(i.get(n)), c && a(i.get(xr)), t) {
        case "add":
          l ? c && a(i.get("length")) : (a(i.get(Nn)), hn(e) && a(i.get(ai)));
          break;
        case "delete":
          l || (a(i.get(Nn)), hn(e) && a(i.get(ai)));
          break;
        case "set":
          hn(e) && a(i.get(Nn));
          break;
      }
  }
  Bi();
}
function Lh(e, t) {
  const n = Ts.get(e);
  return n && n.get(t);
}
function Bn(e) {
  const t = /* @__PURE__ */ ue(e);
  return t === e || (Ge(t, "iterate", xr), /* @__PURE__ */ ut(e)) ? t : /* @__PURE__ */ Mt(e) ? /* @__PURE__ */ Nt(e) ? t.map((n) => mn(gt(n))) : t.map(mn) : t.map(gt);
}
function ro(e) {
  return Ge(e = /* @__PURE__ */ ue(e), "iterate", xr), e;
}
function Lt(e, t) {
  return /* @__PURE__ */ Mt(e) ? mn(/* @__PURE__ */ Nt(e) ? gt(t) : t) : gt(t);
}
const Ih = {
  __proto__: null,
  [Symbol.iterator]() {
    return xo(this, Symbol.iterator, (e) => Lt(this, e));
  },
  concat(...e) {
    return Bn(this).concat(
      ...e.map((t) => Q(t) ? Bn(t) : t)
    );
  },
  entries() {
    return xo(this, "entries", (e) => (e[1] = Lt(this, e[1]), e));
  },
  every(e, t) {
    return Dt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Dt(
      this,
      "filter",
      e,
      t,
      (n) => n.map((r) => Lt(this, r)),
      arguments
    );
  },
  find(e, t) {
    return Dt(
      this,
      "find",
      e,
      t,
      (n) => Lt(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return Dt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Dt(
      this,
      "findLast",
      e,
      t,
      (n) => Lt(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Dt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Dt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return No(this, "includes", e);
  },
  indexOf(...e) {
    return No(this, "indexOf", e);
  },
  join(e) {
    return Bn(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return No(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Dt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return lr(this, "pop");
  },
  push(...e) {
    return lr(this, "push", e);
  },
  reduce(e, ...t) {
    return xa(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return xa(this, "reduceRight", e, t);
  },
  shift() {
    return lr(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Dt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return lr(this, "splice", e);
  },
  toReversed() {
    return Bn(this).toReversed();
  },
  toSorted(e) {
    return Bn(this).toSorted(e);
  },
  toSpliced(...e) {
    return Bn(this).toSpliced(...e);
  },
  unshift(...e) {
    return lr(this, "unshift", e);
  },
  values() {
    return xo(this, "values", (e) => Lt(this, e));
  }
};
function xo(e, t, n) {
  const r = ro(e), s = r[t]();
  return r !== e && !/* @__PURE__ */ ut(e) && (s._next = s.next, s.next = () => {
    const o = s._next();
    return o.done || (o.value = n(o.value)), o;
  }), s;
}
const xh = Array.prototype;
function Dt(e, t, n, r, s, o) {
  const i = ro(e), a = i !== e && !/* @__PURE__ */ ut(e), l = i[t];
  if (l !== xh[t]) {
    const f = l.apply(e, o);
    return a ? gt(f) : f;
  }
  let c = n;
  i !== e && (a ? c = function(f, m) {
    return n.call(this, Lt(e, f), m, e);
  } : n.length > 2 && (c = function(f, m) {
    return n.call(this, f, m, e);
  }));
  const u = l.call(i, c, r);
  return a && s ? s(u) : u;
}
function xa(e, t, n, r) {
  const s = ro(e), o = s !== e && !/* @__PURE__ */ ut(e);
  let i = n, a = !1;
  s !== e && (o ? (a = r.length === 0, i = function(c, u, f) {
    return a && (a = !1, c = Lt(e, c)), n.call(this, c, Lt(e, u), f, e);
  }) : n.length > 3 && (i = function(c, u, f) {
    return n.call(this, c, u, f, e);
  }));
  const l = s[t](i, ...r);
  return a ? Lt(e, l) : l;
}
function No(e, t, n) {
  const r = /* @__PURE__ */ ue(e);
  Ge(r, "iterate", xr);
  const s = r[t](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ so(n[0]) ? (n[0] = /* @__PURE__ */ ue(n[0]), r[t](...n)) : s;
}
function lr(e, t, n = []) {
  Jt(), Hi();
  const r = (/* @__PURE__ */ ue(e))[t].apply(e, n);
  return Bi(), Xt(), r;
}
const Nh = /* @__PURE__ */ Di("__proto__,__v_isRef,__isVue"), cu = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ft)
);
function kh(e) {
  ft(e) || (e = String(e));
  const t = /* @__PURE__ */ ue(this);
  return Ge(t, "has", e), t.hasOwnProperty(e);
}
class uu {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, r) {
    if (n === "__v_skip") return t.__v_skip;
    const s = this._isReadonly, o = this._isShallow;
    if (n === "__v_isReactive")
      return !s;
    if (n === "__v_isReadonly")
      return s;
    if (n === "__v_isShallow")
      return o;
    if (n === "__v_raw")
      return r === (s ? o ? Wh : pu : o ? hu : du).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(r) ? t : void 0;
    const i = Q(t);
    if (!s) {
      let l;
      if (i && (l = Ih[n]))
        return l;
      if (n === "hasOwnProperty")
        return kh;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Pe(t) ? t : r
    );
    if ((ft(n) ? cu.has(n) : Nh(n)) || (s || Ge(t, "get", n), o))
      return a;
    if (/* @__PURE__ */ Pe(a)) {
      const l = i && Js(n) ? a : a.value;
      return s && _e(l) ? /* @__PURE__ */ Nr(l) : l;
    }
    return _e(a) ? s ? /* @__PURE__ */ Nr(a) : /* @__PURE__ */ Yr(a) : a;
  }
}
class fu extends uu {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, r, s) {
    let o = t[n];
    const i = Q(t) && Js(n);
    if (!this._isShallow) {
      const c = /* @__PURE__ */ Mt(o);
      if (!/* @__PURE__ */ ut(r) && !/* @__PURE__ */ Mt(r) && (o = /* @__PURE__ */ ue(o), r = /* @__PURE__ */ ue(r)), !i && /* @__PURE__ */ Pe(o) && !/* @__PURE__ */ Pe(r))
        return c || (o.value = r), !0;
    }
    const a = i ? Number(n) < t.length : ge(t, n), l = Reflect.set(
      t,
      n,
      r,
      /* @__PURE__ */ Pe(t) ? t : s
    );
    return t === /* @__PURE__ */ ue(s) && l && (a ? We(r, o) && $t(t, "set", n, r) : $t(t, "add", n, r)), l;
  }
  deleteProperty(t, n) {
    const r = ge(t, n);
    t[n];
    const s = Reflect.deleteProperty(t, n);
    return s && r && $t(t, "delete", n, void 0), s;
  }
  has(t, n) {
    const r = Reflect.has(t, n);
    return (!ft(n) || !cu.has(n)) && Ge(t, "has", n), r;
  }
  ownKeys(t) {
    return Ge(
      t,
      "iterate",
      Q(t) ? "length" : Nn
    ), Reflect.ownKeys(t);
  }
}
class Mh extends uu {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const Dh = /* @__PURE__ */ new fu(), Fh = /* @__PURE__ */ new Mh(), Uh = /* @__PURE__ */ new fu(!0);
const li = (e) => e, rs = (e) => Reflect.getPrototypeOf(e);
function jh(e, t, n) {
  return function(...r) {
    const s = this.__v_raw, o = /* @__PURE__ */ ue(s), i = hn(o), a = e === "entries" || e === Symbol.iterator && i, l = e === "keys" && i, c = s[e](...r), u = n ? li : t ? mn : gt;
    return !t && Ge(
      o,
      "iterate",
      l ? ai : Nn
    ), Ne(
      // inheriting all iterator properties
      Object.create(c),
      {
        // iterator protocol
        next() {
          const { value: f, done: m } = c.next();
          return m ? { value: f, done: m } : {
            value: a ? [u(f[0]), u(f[1])] : u(f),
            done: m
          };
        }
      }
    );
  };
}
function ss(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function $h(e, t) {
  const n = {
    get(s) {
      const o = this.__v_raw, i = /* @__PURE__ */ ue(o), a = /* @__PURE__ */ ue(s);
      e || (We(s, a) && Ge(i, "get", s), Ge(i, "get", a));
      const { has: l } = rs(i), c = t ? li : e ? mn : gt;
      if (l.call(i, s))
        return c(o.get(s));
      if (l.call(i, a))
        return c(o.get(a));
      o !== i && o.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !e && Ge(/* @__PURE__ */ ue(s), "iterate", Nn), s.size;
    },
    has(s) {
      const o = this.__v_raw, i = /* @__PURE__ */ ue(o), a = /* @__PURE__ */ ue(s);
      return e || (We(s, a) && Ge(i, "has", s), Ge(i, "has", a)), s === a ? o.has(s) : o.has(s) || o.has(a);
    },
    forEach(s, o) {
      const i = this, a = i.__v_raw, l = /* @__PURE__ */ ue(a), c = t ? li : e ? mn : gt;
      return !e && Ge(l, "iterate", Nn), a.forEach((u, f) => s.call(o, c(u), c(f), i));
    }
  };
  return Ne(
    n,
    e ? {
      add: ss("add"),
      set: ss("set"),
      delete: ss("delete"),
      clear: ss("clear")
    } : {
      add(s) {
        const o = /* @__PURE__ */ ue(this), i = rs(o), a = /* @__PURE__ */ ue(s), l = !t && !/* @__PURE__ */ ut(s) && !/* @__PURE__ */ Mt(s) ? a : s;
        return i.has.call(o, l) || We(s, l) && i.has.call(o, s) || We(a, l) && i.has.call(o, a) || (o.add(l), $t(o, "add", l, l)), this;
      },
      set(s, o) {
        !t && !/* @__PURE__ */ ut(o) && !/* @__PURE__ */ Mt(o) && (o = /* @__PURE__ */ ue(o));
        const i = /* @__PURE__ */ ue(this), { has: a, get: l } = rs(i);
        let c = a.call(i, s);
        c || (s = /* @__PURE__ */ ue(s), c = a.call(i, s));
        const u = l.call(i, s);
        return i.set(s, o), c ? We(o, u) && $t(i, "set", s, o) : $t(i, "add", s, o), this;
      },
      delete(s) {
        const o = /* @__PURE__ */ ue(this), { has: i, get: a } = rs(o);
        let l = i.call(o, s);
        l || (s = /* @__PURE__ */ ue(s), l = i.call(o, s)), a && a.call(o, s);
        const c = o.delete(s);
        return l && $t(o, "delete", s, void 0), c;
      },
      clear() {
        const s = /* @__PURE__ */ ue(this), o = s.size !== 0, i = s.clear();
        return o && $t(
          s,
          "clear",
          void 0,
          void 0
        ), i;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((s) => {
    n[s] = jh(s, e, t);
  }), n;
}
function Ki(e, t) {
  const n = $h(e, t);
  return (r, s, o) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_raw" ? r : Reflect.get(
    ge(n, s) && s in r ? n : r,
    s,
    o
  );
}
const Vh = {
  get: /* @__PURE__ */ Ki(!1, !1)
}, Hh = {
  get: /* @__PURE__ */ Ki(!1, !0)
}, Bh = {
  get: /* @__PURE__ */ Ki(!0, !1)
};
const du = /* @__PURE__ */ new WeakMap(), hu = /* @__PURE__ */ new WeakMap(), pu = /* @__PURE__ */ new WeakMap(), Wh = /* @__PURE__ */ new WeakMap();
function Kh(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function Yr(e) {
  return /* @__PURE__ */ Mt(e) ? e : zi(
    e,
    !1,
    Dh,
    Vh,
    du
  );
}
// @__NO_SIDE_EFFECTS__
function mu(e) {
  return zi(
    e,
    !1,
    Uh,
    Hh,
    hu
  );
}
// @__NO_SIDE_EFFECTS__
function Nr(e) {
  return zi(
    e,
    !0,
    Fh,
    Bh,
    pu
  );
}
function zi(e, t, n, r, s) {
  if (!_e(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const o = s.get(e);
  if (o)
    return o;
  const i = Kh(gh(e));
  if (i === 0)
    return e;
  const a = new Proxy(
    e,
    i === 2 ? r : n
  );
  return s.set(e, a), a;
}
// @__NO_SIDE_EFFECTS__
function Nt(e) {
  return /* @__PURE__ */ Mt(e) ? /* @__PURE__ */ Nt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Mt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function ut(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function so(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function ue(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ ue(t) : e;
}
function qi(e) {
  return !ge(e, "__v_skip") && Object.isExtensible(e) && Jc(e, "__v_skip", !0), e;
}
const gt = (e) => _e(e) ? /* @__PURE__ */ Yr(e) : e, mn = (e) => _e(e) ? /* @__PURE__ */ Nr(e) : e;
// @__NO_SIDE_EFFECTS__
function Pe(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function pe(e) {
  return _u(e, !1);
}
// @__NO_SIDE_EFFECTS__
function gu(e) {
  return _u(e, !0);
}
function _u(e, t) {
  return /* @__PURE__ */ Pe(e) ? e : new zh(e, t);
}
class zh {
  constructor(t, n) {
    this.dep = new no(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ ue(t), this._value = n ? t : gt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, r = this.__v_isShallow || /* @__PURE__ */ ut(t) || /* @__PURE__ */ Mt(t);
    t = r ? t : /* @__PURE__ */ ue(t), We(t, n) && (this._rawValue = t, this._value = r ? t : gt(t), this.dep.trigger());
  }
}
function n5(e) {
  e.dep && e.dep.trigger();
}
function Ar(e) {
  return /* @__PURE__ */ Pe(e) ? e.value : e;
}
const qh = {
  get: (e, t, n) => t === "__v_raw" ? e : Ar(Reflect.get(e, t, n)),
  set: (e, t, n, r) => {
    const s = e[t];
    return /* @__PURE__ */ Pe(s) && !/* @__PURE__ */ Pe(n) ? (s.value = n, !0) : Reflect.set(e, t, n, r);
  }
};
function bu(e) {
  return /* @__PURE__ */ Nt(e) ? e : new Proxy(e, qh);
}
class Gh {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new no(), { get: r, set: s } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = r, this._set = s;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function Yh(e) {
  return new Gh(e);
}
// @__NO_SIDE_EFFECTS__
function Jh(e) {
  const t = Q(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = Qh(e, n);
  return t;
}
class Xh {
  constructor(t, n, r) {
    this._object = t, this._defaultValue = r, this.__v_isRef = !0, this._value = void 0, this._key = ft(n) ? n : String(n), this._raw = /* @__PURE__ */ ue(t);
    let s = !0, o = t;
    if (!Q(t) || ft(this._key) || !Js(this._key))
      do
        s = !/* @__PURE__ */ so(o) || /* @__PURE__ */ ut(o);
      while (s && (o = o.__v_raw));
    this._shallow = s;
  }
  get value() {
    let t = this._object[this._key];
    return this._shallow && (t = Ar(t)), this._value = t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    if (this._shallow && /* @__PURE__ */ Pe(this._raw[this._key])) {
      const n = this._object[this._key];
      if (/* @__PURE__ */ Pe(n)) {
        n.value = t;
        return;
      }
    }
    this._object[this._key] = t;
  }
  get dep() {
    return Lh(this._raw, this._key);
  }
}
function Qh(e, t, n) {
  return new Xh(e, t, n);
}
class Zh {
  constructor(t, n, r) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new no(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ir - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = r;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    we !== this)
      return ru(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return iu(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function ep(e, t, n = !1) {
  let r, s;
  return ne(e) ? r = e : (r = e.get, s = e.set), new Zh(r, s, n);
}
const os = {}, Rs = /* @__PURE__ */ new WeakMap();
let Rn;
function tp(e, t = !1, n = Rn) {
  if (n) {
    let r = Rs.get(n);
    r || Rs.set(n, r = []), r.push(e);
  }
}
function np(e, t, n = de) {
  const { immediate: r, deep: s, once: o, scheduler: i, augmentJob: a, call: l } = n, c = (g) => s ? g : /* @__PURE__ */ ut(g) || s === !1 || s === 0 ? Vt(g, 1) : Vt(g);
  let u, f, m, y, O = !1, A = !1;
  if (/* @__PURE__ */ Pe(e) ? (f = () => e.value, O = /* @__PURE__ */ ut(e)) : /* @__PURE__ */ Nt(e) ? (f = () => c(e), O = !0) : Q(e) ? (A = !0, O = e.some((g) => /* @__PURE__ */ Nt(g) || /* @__PURE__ */ ut(g)), f = () => e.map((g) => {
    if (/* @__PURE__ */ Pe(g))
      return g.value;
    if (/* @__PURE__ */ Nt(g))
      return c(g);
    if (ne(g))
      return l ? l(g, 2) : g();
  })) : ne(e) ? t ? f = l ? () => l(e, 2) : e : f = () => {
    if (m) {
      Jt();
      try {
        m();
      } finally {
        Xt();
      }
    }
    const g = Rn;
    Rn = u;
    try {
      return l ? l(e, 3, [y]) : e(y);
    } finally {
      Rn = g;
    }
  } : f = xt, t && s) {
    const g = f, L = s === !0 ? 1 / 0 : s;
    f = () => Vt(g(), L);
  }
  const C = $i(), E = () => {
    u.stop(), C && C.active && Fi(C.effects, u);
  };
  if (o && t) {
    const g = t;
    t = (...L) => {
      const x = g(...L);
      return E(), x;
    };
  }
  let S = A ? new Array(e.length).fill(os) : os;
  const w = (g) => {
    if (!(!(u.flags & 1) || !u.dirty && !g))
      if (t) {
        const L = u.run();
        if (g || s || O || (A ? L.some((x, T) => We(x, S[T])) : We(L, S))) {
          m && m();
          const x = Rn;
          Rn = u;
          try {
            const T = [
              L,
              // pass undefined as the old value when it's changed for the first time
              S === os ? void 0 : A && S[0] === os ? [] : S,
              y
            ];
            S = L, l ? l(t, 3, T) : (
              // @ts-expect-error
              t(...T)
            );
          } finally {
            Rn = x;
          }
        }
      } else
        u.run();
  };
  return a && a(w), u = new tu(f), u.scheduler = i ? () => i(w, !1) : w, y = (g) => tp(g, !1, u), m = u.onStop = () => {
    const g = Rs.get(u);
    if (g) {
      if (l)
        l(g, 4);
      else
        for (const L of g) L();
      Rs.delete(u);
    }
  }, t ? r ? w(!0) : S = u.run() : i ? i(w.bind(null, !0), !0) : u.run(), E.pause = u.pause.bind(u), E.resume = u.resume.bind(u), E.stop = E, E;
}
function Vt(e, t = 1 / 0, n) {
  if (t <= 0 || !_e(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Pe(e))
    Vt(e.value, t, n);
  else if (Q(e))
    for (let r = 0; r < e.length; r++)
      Vt(e[r], t, n);
  else if (Yt(e) || hn(e))
    e.forEach((r) => {
      Vt(r, t, n);
    });
  else if (Yc(e)) {
    for (const r in e)
      Vt(e[r], t, n);
    for (const r of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, r) && Vt(e[r], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.43
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Jr(e, t, n, r) {
  try {
    return r ? e(...r) : e();
  } catch (s) {
    oo(s, t, n);
  }
}
function _t(e, t, n, r) {
  if (ne(e)) {
    const s = Jr(e, t, n, r);
    return s && qc(s) && s.catch((o) => {
      oo(o, t, n);
    }), s;
  }
  if (Q(e)) {
    const s = [];
    for (let o = 0; o < e.length; o++)
      s.push(_t(e[o], t, n, r));
    return s;
  }
}
function oo(e, t, n, r = !0) {
  const s = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: i } = t && t.appContext.config || de;
  if (t) {
    let a = t.parent;
    const l = t.proxy, c = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const u = a.ec;
      if (u) {
        for (let f = 0; f < u.length; f++)
          if (u[f](e, l, c) === !1)
            return;
      }
      a = a.parent;
    }
    if (o) {
      Jt(), Jr(o, null, 10, [
        e,
        l,
        c
      ]), Xt();
      return;
    }
  }
  rp(e, n, s, r, i);
}
function rp(e, t, n, r = !0, s = !1) {
  if (s)
    throw e;
  console.error(e);
}
const tt = [];
let Pt = -1;
const Zn = [];
let ln = null, Gn = 0;
const yu = /* @__PURE__ */ Promise.resolve();
let Cs = null;
function Gi(e) {
  const t = Cs || yu;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function sp(e) {
  let t = Pt + 1, n = tt.length;
  for (; t < n; ) {
    const r = t + n >>> 1, s = tt[r], o = kr(s);
    o < e || o === e && s.flags & 2 ? t = r + 1 : n = r;
  }
  return t;
}
function Yi(e) {
  if (!(e.flags & 1)) {
    const t = kr(e), n = tt[tt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= kr(n) ? tt.push(e) : tt.splice(sp(t), 0, e), e.flags |= 1, Eu();
  }
}
function Eu() {
  Cs || (Cs = yu.then(wu));
}
function op(e) {
  if (!Q(e))
    ln && e.id === -1 ? ln.splice(Gn + 1, 0, e) : e.flags & 1 || (Zn.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Zn.push(e[t]);
  Eu();
}
function Na(e, t, n = Pt + 1) {
  for (; n < tt.length; n++) {
    const r = tt[n];
    if (r && r.flags & 2) {
      if (e && r.id !== e.uid)
        continue;
      tt.splice(n, 1), n--, r.flags & 4 && (r.flags &= -2), r(), r.flags & 4 || (r.flags &= -2);
    }
  }
}
function Su(e) {
  if (Zn.length) {
    const t = [...new Set(Zn)].sort(
      (n, r) => kr(n) - kr(r)
    );
    if (Zn.length = 0, ln) {
      for (let n = 0; n < t.length; n++)
        ln.push(t[n]);
      return;
    }
    for (ln = t, Gn = 0; Gn < ln.length; Gn++) {
      const n = ln[Gn];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    ln = null, Gn = 0;
  }
}
const kr = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function wu(e) {
  try {
    for (Pt = 0; Pt < tt.length; Pt++) {
      const t = tt[Pt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Jr(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Pt < tt.length; Pt++) {
      const t = tt[Pt];
      t && (t.flags &= -2);
    }
    Pt = -1, tt.length = 0, Su(), Cs = null, (tt.length || Zn.length) && wu();
  }
}
let ze = null, vu = null;
function Ps(e) {
  const t = ze;
  return ze = e, vu = e && e.type.__scopeId || null, t;
}
function Au(e, t = ze, n) {
  if (!t || e._n)
    return e;
  const r = (...s) => {
    r._d && ks(-1);
    const o = Ps(t), i = qt.length;
    let a;
    try {
      a = e(...s);
    } finally {
      for (let l = qt.length; l > i; l--) ta();
      Ps(o), r._d && ks(1);
    }
    return a;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function r5(e, t) {
  if (ze === null)
    return e;
  const n = fo(ze), r = e.dirs || (e.dirs = []);
  for (let s = 0; s < t.length; s++) {
    let [o, i, a, l = de] = t[s];
    o && (ne(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && Vt(i), r.push({
      dir: o,
      instance: n,
      value: i,
      oldValue: void 0,
      arg: a,
      modifiers: l
    }));
  }
  return e;
}
function An(e, t, n, r) {
  const s = e.dirs, o = t && t.dirs;
  for (let i = 0; i < s.length; i++) {
    const a = s[i];
    o && (a.oldValue = o[i].value);
    let l = a.dir[r];
    l && (Jt(), _t(l, n, 8, [
      e.el,
      a,
      e,
      t
    ]), Xt());
  }
}
function ip(e, t) {
  if (Je) {
    let n = Je.provides;
    const r = Je.parent && Je.parent.provides;
    r === n && (n = Je.provides = Object.create(r)), n[e] = t;
  }
}
function wt(e, t, n = !1) {
  const r = En();
  if (r || kn) {
    let s = kn ? kn._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
    if (s && e in s)
      return s[e];
    if (arguments.length > 1)
      return n && ne(t) ? t.call(r && r.proxy) : t;
  }
}
function ap() {
  return !!(En() || kn);
}
const lp = /* @__PURE__ */ Symbol.for("v-scx"), cp = () => wt(lp);
function s5(e, t) {
  return io(e, null, t);
}
function up(e, t) {
  return io(
    e,
    null,
    { flush: "sync" }
  );
}
function pn(e, t, n) {
  return io(e, t, n);
}
function io(e, t, n = de) {
  const { immediate: r, deep: s, flush: o, once: i } = n, a = Ne({}, n), l = t && r || !t && o !== "post";
  let c;
  if (jr) {
    if (o === "sync") {
      const y = cp();
      c = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!l) {
      const y = () => {
      };
      return y.stop = xt, y.resume = xt, y.pause = xt, y;
    }
  }
  const u = Je;
  a.call = (y, O, A) => _t(y, u, O, A);
  let f = !1;
  o === "post" ? a.scheduler = (y) => {
    et(y, u && u.suspense);
  } : o !== "sync" && (f = !0, a.scheduler = (y, O) => {
    O ? y() : Yi(y);
  }), a.augmentJob = (y) => {
    t && (y.flags |= 4), f && (y.flags |= 2, u && (y.id = u.uid, y.i = u));
  };
  const m = np(e, t, a);
  return jr && (c ? c.push(m) : l && m()), m;
}
function fp(e, t, n) {
  const r = this.proxy, s = Te(e) ? e.includes(".") ? Ou(r, e) : () => r[e] : e.bind(r, r);
  let o;
  ne(t) ? o = t : (o = t.handler, n = t);
  const i = Qr(this), a = io(s, o.bind(r), n);
  return i(), a;
}
function Ou(e, t) {
  const n = t.split(".");
  return () => {
    let r = e;
    for (let s = 0; s < n.length && r; s++)
      r = r[n[s]];
    return r;
  };
}
const rn = /* @__PURE__ */ new WeakMap(), Tu = /* @__PURE__ */ Symbol("_vte"), ao = (e) => e.__isTeleport, Pn = (e) => e && (e.disabled || e.disabled === ""), dp = (e) => e && (e.defer || e.defer === ""), ka = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Ma = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, ci = (e, t) => {
  const n = e && e.to;
  return Te(n) ? t ? t(n) : null : n;
}, hp = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, r, s, o, i, a, l, c) {
    const {
      mc: u,
      pc: f,
      pbc: m,
      o: { insert: y, querySelector: O, createText: A, createComment: C, parentNode: E }
    } = c, S = Pn(t.props);
    let { dynamicChildren: w } = t;
    const g = (T, F, I) => {
      T.shapeFlag & 16 && u(
        T.children,
        F,
        I,
        s,
        o,
        i,
        a,
        l
      );
    }, L = (T = t) => {
      const F = Pn(T.props), I = T.target = ci(T.props, O), W = ui(I, T, A, y);
      I && (i !== "svg" && ka(I) ? i = "svg" : i !== "mathml" && Ma(I) && (i = "mathml"), s && s.isCE && (s.ce._teleportTargets || (s.ce._teleportTargets = /* @__PURE__ */ new Set())).add(I), F || (g(T, I, W), _r(T, !1)));
    }, x = (T) => {
      const F = () => {
        if (rn.get(T) === F) {
          if (rn.delete(T), Pn(T.props)) {
            const I = E(T.el) || n;
            g(T, I, T.anchor), _r(T, !0);
          }
          L(T);
        }
      };
      rn.set(T, F), et(F, o);
    };
    if (e == null) {
      const T = t.el = A(""), F = t.anchor = A("");
      if (y(T, n, r), y(F, n, r), dp(t.props) || o && o.pendingBranch) {
        x(t);
        return;
      }
      S && (g(t, n, F), _r(t, !0)), L();
    } else {
      t.el = e.el;
      const T = t.anchor = e.anchor, F = rn.get(e);
      if (F) {
        F.flags |= 8, rn.delete(e), x(t);
        return;
      }
      t.targetStart = e.targetStart;
      const I = t.target = e.target, W = t.targetAnchor = e.targetAnchor, K = Pn(e.props), M = K ? n : I, Y = K ? T : W;
      if (i === "svg" || ka(I) ? i = "svg" : (i === "mathml" || Ma(I)) && (i = "mathml"), w ? (m(
        e.dynamicChildren,
        w,
        M,
        s,
        o,
        i,
        a
      ), ea(e, t, !0)) : l || f(
        e,
        t,
        M,
        Y,
        s,
        o,
        i,
        a,
        !1
      ), S)
        K ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : is(
          t,
          n,
          T,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ae = ci(t.props, O);
        ae && (t.target = ae, is(
          t,
          ae,
          null,
          c,
          0
        ));
      } else K && is(
        t,
        I,
        W,
        c,
        1
      );
      _r(t, S);
    }
  },
  remove(e, t, n, { um: r, o: { remove: s } }, o) {
    const {
      shapeFlag: i,
      children: a,
      anchor: l,
      targetStart: c,
      targetAnchor: u,
      target: f,
      props: m
    } = e, y = Pn(m), O = o || !y, A = rn.get(e);
    if (A && (A.flags |= 8, rn.delete(e)), f && (s(c), s(u)), o && s(l), !A && (y || f) && i & 16)
      for (let C = 0; C < a.length; C++) {
        const E = a[C];
        r(
          E,
          t,
          n,
          O,
          !!E.dynamicChildren
        );
      }
  },
  move: is,
  hydrate: pp
};
function is(e, t, n, { o: { insert: r }, m: s }, o = 2) {
  o === 0 && r(e.targetAnchor, t, n);
  const { el: i, anchor: a, shapeFlag: l, children: c, props: u } = e, f = o === 2;
  if (f && r(i, t, n), !rn.has(e) && (!f || Pn(u)) && l & 16)
    for (let m = 0; m < c.length; m++)
      s(
        c[m],
        t,
        n,
        2
      );
  f && r(a, t, n);
}
function pp(e, t, n, r, s, o, {
  o: { nextSibling: i, parentNode: a, querySelector: l, insert: c, createText: u }
}, f) {
  function m(C, E) {
    let S = E;
    for (; S; ) {
      if (S && S.nodeType === 8) {
        if (S.data === "teleport start anchor")
          t.targetStart = S;
        else if (S.data === "teleport anchor") {
          t.targetAnchor = S, C._lpa = t.targetAnchor && i(t.targetAnchor);
          break;
        }
      }
      S = i(S);
    }
  }
  function y(C, E) {
    E.anchor = f(
      i(C),
      E,
      a(C),
      n,
      r,
      s,
      o
    );
  }
  const O = t.target = ci(
    t.props,
    l
  ), A = Pn(t.props);
  if (O) {
    const C = O._lpa || O.firstChild;
    t.shapeFlag & 16 && (A ? (y(e, t), m(O, C), t.targetAnchor || ui(
      O,
      t,
      u,
      c,
      // if target is the same as the main view, insert anchors before current node
      // to avoid hydrating mismatch
      a(e) === O ? e : null
    )) : (t.anchor = i(e), m(O, C), t.targetAnchor || ui(O, t, u, c), f(
      C && i(C),
      t,
      O,
      n,
      r,
      s,
      o
    ))), _r(t, A);
  } else A && t.shapeFlag & 16 && (y(e, t), t.targetStart = e, t.targetAnchor = i(e));
  return t.anchor && i(t.anchor);
}
const mp = hp;
function _r(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let r, s;
    for (t ? (r = e.el, s = e.anchor) : (r = e.targetStart, s = e.targetAnchor); r && r !== s; )
      r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
    n.ut();
  }
}
function ui(e, t, n, r, s = null) {
  const o = t.targetStart = n(""), i = t.targetAnchor = n("");
  return o[Tu] = i, e && (r(o, e, s), r(i, e, s)), i;
}
const mt = /* @__PURE__ */ Symbol("_leaveCb"), cr = /* @__PURE__ */ Symbol("_enterCb");
function Ru() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Xi(() => {
    e.isMounted = !0;
  }), Mu(() => {
    e.isUnmounting = !0;
  }), e;
}
const pt = [Function, Array], Cu = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: pt,
  onEnter: pt,
  onAfterEnter: pt,
  onEnterCancelled: pt,
  // leave
  onBeforeLeave: pt,
  onLeave: pt,
  onAfterLeave: pt,
  onLeaveCancelled: pt,
  // appear
  onBeforeAppear: pt,
  onAppear: pt,
  onAfterAppear: pt,
  onAppearCancelled: pt
}, Pu = (e) => {
  const t = e.subTree;
  return t.component ? Pu(t.component) : t;
}, gp = {
  name: "BaseTransition",
  props: Cu,
  setup(e, { slots: t }) {
    const n = En(), r = Ru();
    return () => {
      const s = t.default && Ji(t.default(), !0), o = s && s.length ? Lu(s) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? mi() : void 0
      );
      if (!o)
        return;
      const i = /* @__PURE__ */ ue(e), { mode: a } = i;
      if (r.isLeaving)
        return ko(o);
      const l = Ls(o);
      if (!l)
        return ko(o);
      let c = Mr(
        l,
        i,
        r,
        n,
        // #11061, ensure enterHooks is fresh after clone
        (f) => c = f
      );
      l.type !== Ye && Dn(l, c);
      let u = n.subTree && Ls(n.subTree);
      if (u && u.type !== Ye && !Ln(u, l) && Pu(n).type !== Ye) {
        let f = Mr(
          u,
          i,
          r,
          n
        );
        if (Dn(u, f), a === "out-in" && l.type !== Ye)
          return r.isLeaving = !0, f.afterLeave = () => {
            r.isLeaving = !1, n.job.flags & 8 || n.update(), delete f.afterLeave, u = void 0;
          }, ko(o);
        a === "in-out" && l.type !== Ye ? f.delayLeave = (m, y, O) => {
          const A = Iu(
            r,
            u
          );
          A[String(u.key)] = u, m[mt] = () => {
            y(), m[mt] = void 0, delete c.delayedLeave, u = void 0;
          }, c.delayedLeave = () => {
            O(), delete c.delayedLeave, u = void 0;
          };
        } : u = void 0;
      } else u && (u = void 0);
      return o;
    };
  }
};
function Lu(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Ye) {
        t = n;
        break;
      }
  }
  return t;
}
const _p = gp;
function Iu(e, t) {
  const { leavingVNodes: n } = e;
  let r = n.get(t.type);
  return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function Mr(e, t, n, r, s) {
  const {
    appear: o,
    mode: i,
    persisted: a = !1,
    onBeforeEnter: l,
    onEnter: c,
    onAfterEnter: u,
    onEnterCancelled: f,
    onBeforeLeave: m,
    onLeave: y,
    onAfterLeave: O,
    onLeaveCancelled: A,
    onBeforeAppear: C,
    onAppear: E,
    onAfterAppear: S,
    onAppearCancelled: w
  } = t, g = String(e.key), L = Iu(n, e), x = (I, W) => {
    I && _t(
      I,
      r,
      9,
      W
    );
  }, T = (I, W) => {
    const K = W[1];
    x(I, W), Q(I) ? I.every((M) => M.length <= 1) && K() : I.length <= 1 && K();
  }, F = {
    mode: i,
    persisted: a,
    beforeEnter(I) {
      let W = l;
      if (!n.isMounted)
        if (o)
          W = C || l;
        else
          return;
      I[mt] && I[mt](
        !0
        /* cancelled */
      );
      const K = L[g];
      K && Ln(e, K) && K.el[mt] && K.el[mt](), x(W, [I]);
    },
    enter(I) {
      if (L[g] === e) return;
      let W = c, K = u, M = f;
      if (!n.isMounted)
        if (o)
          W = E || c, K = S || u, M = w || f;
        else
          return;
      let Y = !1;
      I[cr] = (Re) => {
        Y || (Y = !0, Re ? x(M, [I]) : x(K, [I]), F.delayedLeave && F.delayedLeave(), I[cr] = void 0);
      };
      const ae = I[cr].bind(null, !1);
      W ? T(W, [I, ae]) : ae();
    },
    leave(I, W) {
      const K = String(e.key);
      if (I[cr] && I[cr](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return W();
      x(m, [I]);
      let M = !1;
      I[mt] = (ae) => {
        M || (M = !0, W(), ae ? x(A, [I]) : x(O, [I]), I[mt] = void 0, L[K] === e && delete L[K]);
      };
      const Y = I[mt].bind(null, !1);
      L[K] = e, y ? T(y, [I, Y]) : Y();
    },
    clone(I) {
      const W = Mr(
        I,
        t,
        n,
        r,
        s
      );
      return s && s(W), W;
    }
  };
  return F;
}
function ko(e) {
  if (lo(e))
    return e = gn(e), e.children = null, e;
}
function Ls(e) {
  if (!lo(e))
    return ao(e.type) && e.children ? Lu(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && ne(n.default))
      return n.default();
  }
}
function Dn(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Dn(
      ao(n.type) && Ls(n) || n,
      t
    );
  } else e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Ji(e, t = !1, n) {
  let r = [], s = 0;
  for (let o = 0; o < e.length; o++) {
    let i = e[o];
    const a = n == null ? i.key : String(n) + String(i.key != null ? i.key : o);
    i.type === Ke ? (i.patchFlag & 128 && s++, r = r.concat(
      Ji(i.children, t, a)
    )) : (t || i.type !== Ye) && r.push(a != null ? gn(i, { key: a }) : i);
  }
  if (s > 1)
    for (let o = 0; o < r.length; o++)
      r[o].patchFlag = -2;
  return r;
}
// @__NO_SIDE_EFFECTS__
function Hn(e, t) {
  return ne(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ne({ name: e.name }, t, { setup: e })
  ) : e;
}
function o5() {
  const e = En();
  return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function xu(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function i5(e) {
  const t = En(), n = /* @__PURE__ */ gu(null);
  if (t) {
    const s = t.refs === de ? t.refs = {} : t.refs;
    Object.defineProperty(s, e, {
      enumerable: !0,
      get: () => n.value,
      set: (o) => n.value = o
    });
  }
  return n;
}
function Da(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Is = /* @__PURE__ */ new WeakMap();
function Or(e, t, n, r, s = !1) {
  if (Q(e)) {
    e.forEach(
      (A, C) => Or(
        A,
        t && (Q(t) ? t[C] : t),
        n,
        r,
        s
      )
    );
    return;
  }
  if (er(r) && !s) {
    r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && Or(e, t, n, r.component.subTree);
    return;
  }
  const o = r.shapeFlag & 4 ? fo(r.component) : r.el, i = s ? null : o, { i: a, r: l } = e, c = t && t.r, u = a.refs === de ? a.refs = {} : a.refs, f = a.setupState, m = /* @__PURE__ */ ue(f), y = f === de ? zc : (A) => Da(u, A) ? !1 : ge(m, A), O = (A, C) => !(C && Da(u, C));
  if (c != null && c !== l) {
    if (Fa(t), Te(c))
      u[c] = null, y(c) && (f[c] = null);
    else if (/* @__PURE__ */ Pe(c)) {
      const A = t;
      O(c, A.k) && (c.value = null), A.k && (u[A.k] = null);
    }
  }
  if (ne(l))
    Jr(l, a, 12, [i, u]);
  else {
    const A = Te(l), C = /* @__PURE__ */ Pe(l);
    if (A || C) {
      const E = () => {
        if (e.f) {
          const S = A ? y(l) ? f[l] : u[l] : O() || !e.k ? l.value : u[e.k];
          if (s)
            Q(S) && Fi(S, o);
          else if (Q(S))
            S.includes(o) || S.push(o);
          else if (A)
            u[l] = [o], y(l) && (f[l] = u[l]);
          else {
            const w = [o];
            O(l, e.k) && (l.value = w), e.k && (u[e.k] = w);
          }
        } else A ? (u[l] = i, y(l) && (f[l] = i)) : C && (O(l, e.k) && (l.value = i), e.k && (u[e.k] = i));
      };
      if (i) {
        const S = () => {
          E(), Is.delete(e);
        };
        S.id = -1, Is.set(e, S), et(S, n);
      } else
        Fa(e), E();
    }
  }
}
function Fa(e) {
  const t = Is.get(e);
  t && (t.flags |= 8, Is.delete(e));
}
eo().requestIdleCallback;
eo().cancelIdleCallback;
const er = (e) => !!e.type.__asyncLoader, lo = (e) => e.type.__isKeepAlive;
function bp(e, t) {
  Nu(e, "a", t);
}
function yp(e, t) {
  Nu(e, "da", t);
}
function Nu(e, t, n = Je) {
  const r = e.__wdc || (e.__wdc = () => {
    let s = n;
    for (; s; ) {
      if (s.isDeactivated)
        return;
      s = s.parent;
    }
    return e();
  });
  if (co(t, r, n), n) {
    let s = n.parent;
    for (; s && s.parent; )
      lo(s.parent.vnode) && Ep(r, t, n, s), s = s.parent;
  }
}
function Ep(e, t, n, r) {
  const s = co(
    t,
    e,
    r,
    !0
    /* prepend */
  );
  Du(() => {
    Fi(r[t], s);
  }, n);
}
function co(e, t, n = Je, r = !1) {
  if (n) {
    const s = n[e] || (n[e] = []), o = t.__weh || (t.__weh = (...i) => {
      Jt();
      const a = Qr(n), l = _t(t, n, e, i);
      return a(), Xt(), l;
    });
    return r ? s.unshift(o) : s.push(o), o;
  }
}
const tn = (e) => (t, n = Je) => {
  (!jr || e === "sp") && co(e, (...r) => t(...r), n);
}, Sp = tn("bm"), Xi = tn("m"), wp = tn(
  "bu"
), ku = tn("u"), Mu = tn(
  "bum"
), Du = tn("um"), vp = tn(
  "sp"
), Ap = tn("rtg"), Op = tn("rtc");
function Tp(e, t = Je) {
  co("ec", e, t);
}
const Fu = "components";
function a5(e, t) {
  return ju(Fu, e, !0, t) || e;
}
const Uu = /* @__PURE__ */ Symbol.for("v-ndc");
function l5(e) {
  return Te(e) ? ju(Fu, e, !1) || e : e || Uu;
}
function ju(e, t, n = !0, r = !1) {
  const s = ze || Je;
  if (s) {
    const o = s.type;
    {
      const a = um(
        o,
        !1
      );
      if (a && (a === t || a === Xe(t) || a === Qs(Xe(t))))
        return o;
    }
    const i = (
      // local registration
      // check instance[type] first which is resolved for options API
      Ua(s[e] || o[e], t) || // global registration
      Ua(s.appContext[e], t)
    );
    return !i && r ? o : i;
  }
}
function Ua(e, t) {
  return e && (e[t] || e[Xe(t)] || e[Qs(Xe(t))]);
}
function Rp(e, t, n, r) {
  let s;
  const o = n, i = Q(e);
  if (i || Te(e)) {
    const a = i && /* @__PURE__ */ Nt(e);
    let l = !1, c = !1;
    a && (l = !/* @__PURE__ */ ut(e), c = /* @__PURE__ */ Mt(e), e = ro(e)), s = new Array(e.length);
    for (let u = 0, f = e.length; u < f; u++)
      s[u] = t(
        l ? c ? mn(gt(e[u])) : gt(e[u]) : e[u],
        u,
        void 0,
        o
      );
  } else if (typeof e == "number") {
    s = new Array(e);
    for (let a = 0; a < e; a++)
      s[a] = t(a + 1, a, void 0, o);
  } else if (_e(e))
    if (e[Symbol.iterator])
      s = Array.from(
        e,
        (a, l) => t(a, l, void 0, o)
      );
    else {
      const a = Object.keys(e);
      s = new Array(a.length);
      for (let l = 0, c = a.length; l < c; l++) {
        const u = a[l];
        s[l] = t(e[u], u, l, o);
      }
    }
  else
    s = [];
  return s;
}
function c5(e, t, n, r, s, o) {
  if (n == null && (n = {}), ze.ce || ze.parent && er(ze.parent) && ze.parent.ce) {
    const c = n, u = Object.keys(c).length > 0;
    return t !== "default" && (c.name = t), Ht(), Ms(
      Ke,
      null,
      [ke("slot", c, r && r())],
      u ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1);
  const a = qt.length;
  Ht();
  let l;
  try {
    const c = i && $u(i(n)), u = n.key || o || // slot content array of a dynamic conditional slot may have a branch
    // key attached in the `createSlots` helper, respect that
    c && c.key;
    l = Ms(
      Ke,
      {
        key: (u && !ft(u) ? u : `_${t}`) + // #7256 force differentiate fallback content from actual content
        (!c && r ? "_fb" : "")
      },
      c || (r ? r() : []),
      c && e._ === 1 ? 64 : -2
    );
  } catch (c) {
    for (let u = qt.length; u > a; u--) ta();
    throw c;
  } finally {
    i && i._c && (i._d = !0);
  }
  return !s && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function $u(e) {
  return e.some((t) => Fr(t) ? !(t.type === Ye || t.type === Ke && !$u(t.children)) : !0) ? e : null;
}
const fi = (e) => e ? af(e) ? fo(e) : fi(e.parent) : null, Tr = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ne(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => fi(e.parent),
    $root: (e) => fi(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Hu(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Yi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Gi.bind(e.proxy)),
    $watch: (e) => fp.bind(e)
  })
), Mo = (e, t) => e !== de && !e.__isScriptSetup && ge(e, t), Cp = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: r, data: s, props: o, accessCache: i, type: a, appContext: l } = e;
    if (t[0] !== "$") {
      const m = i[t];
      if (m !== void 0)
        switch (m) {
          case 1:
            return r[t];
          case 2:
            return s[t];
          case 4:
            return n[t];
          case 3:
            return o[t];
        }
      else {
        if (Mo(r, t))
          return i[t] = 1, r[t];
        if (s !== de && ge(s, t))
          return i[t] = 2, s[t];
        if (ge(o, t))
          return i[t] = 3, o[t];
        if (n !== de && ge(n, t))
          return i[t] = 4, n[t];
        di && (i[t] = 0);
      }
    }
    const c = Tr[t];
    let u, f;
    if (c)
      return t === "$attrs" && Ge(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (u = a.__cssModules) && (u = u[t])
    )
      return u;
    if (n !== de && ge(n, t))
      return i[t] = 4, n[t];
    if (
      // global properties
      f = l.config.globalProperties, ge(f, t)
    )
      return f[t];
  },
  set({ _: e }, t, n) {
    const { data: r, setupState: s, ctx: o } = e;
    return Mo(s, t) ? (s[t] = n, !0) : r !== de && ge(r, t) ? (r[t] = n, !0) : ge(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: s, props: o, type: i }
  }, a) {
    let l;
    return !!(n[a] || e !== de && a[0] !== "$" && ge(e, a) || Mo(t, a) || ge(o, a) || ge(r, a) || ge(Tr, a) || ge(s.config.globalProperties, a) || (l = i.__cssModules) && l[a]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ge(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function xs(e) {
  return Q(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function u5(e, t) {
  return !e || !t ? e || t : Q(e) && Q(t) ? e.concat(t) : Ne({}, xs(e), xs(t));
}
let di = !0;
function Pp(e) {
  const t = Hu(e), n = e.proxy, r = e.ctx;
  di = !1, t.beforeCreate && ja(t.beforeCreate, e, "bc");
  const {
    // state
    data: s,
    computed: o,
    methods: i,
    watch: a,
    provide: l,
    inject: c,
    // lifecycle
    created: u,
    beforeMount: f,
    mounted: m,
    beforeUpdate: y,
    updated: O,
    activated: A,
    deactivated: C,
    beforeDestroy: E,
    beforeUnmount: S,
    destroyed: w,
    unmounted: g,
    render: L,
    renderTracked: x,
    renderTriggered: T,
    errorCaptured: F,
    serverPrefetch: I,
    // public API
    expose: W,
    inheritAttrs: K,
    // assets
    components: M,
    directives: Y,
    filters: ae
  } = t;
  if (c && Lp(c, r, null), i)
    for (const Z in i) {
      const ie = i[Z];
      ne(ie) && (r[Z] = ie.bind(n));
    }
  if (s) {
    const Z = s.call(n, n);
    _e(Z) && (e.data = /* @__PURE__ */ Yr(Z));
  }
  if (di = !0, o)
    for (const Z in o) {
      const ie = o[Z], be = ne(ie) ? ie.bind(n, n) : ne(ie.get) ? ie.get.bind(n, n) : xt, q = !ne(ie) && ne(ie.set) ? ie.set.bind(n) : xt, X = Ie({
        get: be,
        set: q
      });
      Object.defineProperty(r, Z, {
        enumerable: !0,
        configurable: !0,
        get: () => X.value,
        set: (oe) => X.value = oe
      });
    }
  if (a)
    for (const Z in a)
      Vu(a[Z], r, n, Z);
  if (l) {
    const Z = ne(l) ? l.call(n) : l;
    Reflect.ownKeys(Z).forEach((ie) => {
      ip(ie, Z[ie]);
    });
  }
  u && ja(u, e, "c");
  function ee(Z, ie) {
    Q(ie) ? ie.forEach((be) => Z(be.bind(n))) : ie && Z(ie.bind(n));
  }
  if (ee(Sp, f), ee(Xi, m), ee(wp, y), ee(ku, O), ee(bp, A), ee(yp, C), ee(Tp, F), ee(Op, x), ee(Ap, T), ee(Mu, S), ee(Du, g), ee(vp, I), Q(W))
    if (W.length) {
      const Z = e.exposed || (e.exposed = {});
      W.forEach((ie) => {
        Object.defineProperty(Z, ie, {
          get: () => n[ie],
          set: (be) => n[ie] = be,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  L && e.render === xt && (e.render = L), K != null && (e.inheritAttrs = K), M && (e.components = M), Y && (e.directives = Y), I && xu(e);
}
function Lp(e, t, n = xt) {
  Q(e) && (e = hi(e));
  for (const r in e) {
    const s = e[r];
    let o;
    _e(s) ? "default" in s ? o = wt(
      s.from || r,
      s.default,
      !0
    ) : o = wt(s.from || r) : o = wt(s), /* @__PURE__ */ Pe(o) ? Object.defineProperty(t, r, {
      enumerable: !0,
      configurable: !0,
      get: () => o.value,
      set: (i) => o.value = i
    }) : t[r] = o;
  }
}
function ja(e, t, n) {
  _t(
    Q(e) ? e.map((r) => r.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Vu(e, t, n, r) {
  let s = r.includes(".") ? Ou(n, r) : () => n[r];
  if (Te(e)) {
    const o = t[e];
    ne(o) && pn(s, o);
  } else if (ne(e))
    pn(s, e.bind(n));
  else if (_e(e))
    if (Q(e))
      e.forEach((o) => Vu(o, t, n, r));
    else {
      const o = ne(e.handler) ? e.handler.bind(n) : t[e.handler];
      ne(o) && pn(s, o, e);
    }
}
function Hu(e) {
  const t = e.type, { mixins: n, extends: r } = t, {
    mixins: s,
    optionsCache: o,
    config: { optionMergeStrategies: i }
  } = e.appContext, a = o.get(t);
  let l;
  return a ? l = a : !s.length && !n && !r ? l = t : (l = {}, s.length && s.forEach(
    (c) => Ns(l, c, i, !0)
  ), Ns(l, t, i)), _e(t) && o.set(t, l), l;
}
function Ns(e, t, n, r = !1) {
  const { mixins: s, extends: o } = t;
  o && Ns(e, o, n, !0), s && s.forEach(
    (i) => Ns(e, i, n, !0)
  );
  for (const i in t)
    if (!(r && i === "expose")) {
      const a = Ip[i] || n && n[i];
      e[i] = a ? a(e[i], t[i]) : t[i];
    }
  return e;
}
const Ip = {
  data: $a,
  props: Va,
  emits: Va,
  // objects
  methods: br,
  computed: br,
  // lifecycle
  beforeCreate: Ze,
  created: Ze,
  beforeMount: Ze,
  mounted: Ze,
  beforeUpdate: Ze,
  updated: Ze,
  beforeDestroy: Ze,
  beforeUnmount: Ze,
  destroyed: Ze,
  unmounted: Ze,
  activated: Ze,
  deactivated: Ze,
  errorCaptured: Ze,
  serverPrefetch: Ze,
  // assets
  components: br,
  directives: br,
  // watch
  watch: Np,
  // provide / inject
  provide: $a,
  inject: xp
};
function $a(e, t) {
  return t ? e ? function() {
    return Ne(
      ne(e) ? e.call(this, this) : e,
      ne(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function xp(e, t) {
  return br(hi(e), hi(t));
}
function hi(e) {
  if (Q(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Ze(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function br(e, t) {
  return e ? Ne(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Va(e, t) {
  return e ? Q(e) && Q(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ne(
    /* @__PURE__ */ Object.create(null),
    xs(e),
    xs(t ?? {})
  ) : t;
}
function Np(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Ne(/* @__PURE__ */ Object.create(null), e);
  for (const r in t)
    n[r] = Ze(e[r], t[r]);
  return n;
}
function Bu() {
  return {
    app: null,
    config: {
      isNativeTag: zc,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let kp = 0;
function Mp(e, t) {
  return function(r, s = null) {
    ne(r) || (r = Ne({}, r)), s != null && !_e(s) && (s = null);
    const o = Bu(), i = /* @__PURE__ */ new WeakSet(), a = [];
    let l = !1;
    const c = o.app = {
      _uid: kp++,
      _component: r,
      _props: s,
      _container: null,
      _context: o,
      _instance: null,
      version: dm,
      get config() {
        return o.config;
      },
      set config(u) {
      },
      use(u, ...f) {
        return i.has(u) || (u && ne(u.install) ? (i.add(u), u.install(c, ...f)) : ne(u) && (i.add(u), u(c, ...f))), c;
      },
      mixin(u) {
        return o.mixins.includes(u) || o.mixins.push(u), c;
      },
      component(u, f) {
        return f ? (o.components[u] = f, c) : o.components[u];
      },
      directive(u, f) {
        return f ? (o.directives[u] = f, c) : o.directives[u];
      },
      mount(u, f, m) {
        if (!l) {
          const y = c._ceVNode || ke(r, s);
          return y.appContext = o, m === !0 ? m = "svg" : m === !1 && (m = void 0), e(y, u, m), l = !0, c._container = u, u.__vue_app__ = c, fo(y.component);
        }
      },
      onUnmount(u) {
        a.push(u);
      },
      unmount() {
        l && (_t(
          a,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, f) {
        return o.provides[u] = f, c;
      },
      runWithContext(u) {
        const f = kn;
        kn = c;
        try {
          return u();
        } finally {
          kn = f;
        }
      }
    };
    return c;
  };
}
let kn = null;
function f5(e, t, n = de) {
  const r = En(), s = Xe(t), o = en(t), i = Wu(e, s), a = Yh((l, c) => {
    let u, f = de, m;
    return up(() => {
      const y = e[s];
      We(u, y) && (u = y, c());
    }), {
      get() {
        return l(), n.get ? n.get(u) : u;
      },
      set(y) {
        const O = n.set ? n.set(y) : y;
        if (!We(O, u) && !(f !== de && We(y, f)))
          return;
        const A = r.vnode.props, C = !!(A && // check if parent has passed v-model
        (t in A || s in A || o in A) && (`onUpdate:${t}` in A || `onUpdate:${s}` in A || `onUpdate:${o}` in A));
        C || (u = y, c()), r.emit(`update:${t}`, O), We(y, f) && (We(y, O) && !We(O, m) || // #13524: browsers differ in when they flush microtasks between
        // event listeners. If a v-model listener emits an intermediate value
        // and a following listener restores the model to its previous prop
        // value before parent updates are flushed, the parent render can be
        // deduped as having no prop change. Force a local update so DOM state
        // such as an input's value is synchronized back to the current model.
        C && f !== de && !We(O, u)) && c(), f = y, m = O;
      }
    };
  });
  return a[Symbol.iterator] = () => {
    let l = 0;
    return {
      next() {
        return l < 2 ? { value: l++ ? i || de : a, done: !1 } : { done: !0 };
      }
    };
  }, a;
}
const Wu = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Xe(t)}Modifiers`] || e[`${en(t)}Modifiers`];
function Dp(e, t, ...n) {
  if (e.isUnmounted) return;
  const r = e.vnode.props || de;
  let s = n;
  const o = t.startsWith("update:"), i = o && Wu(r, t.slice(7));
  i && (i.trim && (s = n.map((u) => Te(u) ? u.trim() : u)), i.number && (s = s.map(Zs)));
  let a, l = r[a = Po(t)] || // also try camelCase event handler (#2249)
  r[a = Po(Xe(t))];
  !l && o && (l = r[a = Po(en(t))]), l && _t(
    l,
    e,
    6,
    s
  );
  const c = r[a + "Once"];
  if (c) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[a])
      return;
    e.emitted[a] = !0, _t(
      c,
      e,
      6,
      s
    );
  }
}
const Fp = /* @__PURE__ */ new WeakMap();
function Ku(e, t, n = !1) {
  const r = n ? Fp : t.emitsCache, s = r.get(e);
  if (s !== void 0)
    return s;
  const o = e.emits;
  let i = {}, a = !1;
  if (!ne(e)) {
    const l = (c) => {
      const u = Ku(c, t, !0);
      u && (a = !0, Ne(i, u));
    };
    !n && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !o && !a ? (_e(e) && r.set(e, null), null) : (Q(o) ? o.forEach((l) => i[l] = null) : Ne(i, o), _e(e) && r.set(e, i), i);
}
function uo(e, t) {
  return !e || !Gs(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ge(e, t[0].toLowerCase() + t.slice(1)) || ge(e, en(t)) || ge(e, t));
}
function Ha(e) {
  const {
    type: t,
    vnode: n,
    proxy: r,
    withProxy: s,
    propsOptions: [o],
    slots: i,
    attrs: a,
    emit: l,
    render: c,
    renderCache: u,
    props: f,
    data: m,
    setupState: y,
    ctx: O,
    inheritAttrs: A
  } = e, C = Ps(e);
  let E, S;
  try {
    if (n.shapeFlag & 4) {
      const g = s || r, L = g;
      E = It(
        c.call(
          L,
          g,
          u,
          f,
          y,
          m,
          O
        )
      ), S = a;
    } else {
      const g = t;
      E = It(
        g.length > 1 ? g(
          f,
          { attrs: a, slots: i, emit: l }
        ) : g(
          f,
          null
        )
      ), S = t.props ? a : Up(a);
    }
  } catch (g) {
    qt.length = 0, oo(g, e, 1), E = ke(Ye);
  }
  let w = E;
  if (S && A !== !1) {
    const g = Object.keys(S), { shapeFlag: L } = w;
    g.length && L & 7 && (o && g.some(Ys) && (S = jp(
      S,
      o
    )), w = gn(w, S, !1, !0));
  }
  if (n.dirs && (w = gn(w, null, !1, !0), w.dirs = w.dirs ? w.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const g = ao(w.type) && Ls(w) || w;
    Dn(g, n.transition);
  }
  return E = w, Ps(C), E;
}
const Up = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Gs(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, jp = (e, t) => {
  const n = {};
  for (const r in e)
    (!Ys(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
  return n;
};
function $p(e, t, n) {
  const { props: r, children: s, component: o } = e, { props: i, children: a, patchFlag: l } = t, c = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return r ? Ba(r, i, c) : !!i;
    if (l & 8) {
      const u = t.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        const m = u[f];
        if (zu(i, r, m) && !uo(c, m))
          return !0;
      }
    }
  } else
    return (s || a) && (!a || !a.$stable) ? !0 : r === i ? !1 : r ? i ? Ba(r, i, c) : !0 : !!i;
  return !1;
}
function Ba(e, t, n) {
  const r = Object.keys(t);
  if (r.length !== Object.keys(e).length)
    return !0;
  for (let s = 0; s < r.length; s++) {
    const o = r[s];
    if (zu(t, e, o) && !uo(n, o))
      return !0;
  }
  return !1;
}
function zu(e, t, n) {
  const r = e[n], s = t[n];
  return n === "style" && _e(r) && _e(s) ? !vt(r, s) : r !== s;
}
function Vp({ vnode: e, parent: t, suspense: n }, r) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.suspense.vnode.el = s.el = r, e = s), s === e)
      (e = t.vnode).el = r, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = r);
}
const qu = {}, Gu = () => Object.create(qu), Yu = (e) => Object.getPrototypeOf(e) === qu;
function Hp(e, t, n, r = !1) {
  const s = {}, o = Gu();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Ju(e, t, s, o);
  for (const i in e.propsOptions[0])
    i in s || (s[i] = void 0);
  n ? e.props = r ? s : /* @__PURE__ */ mu(s) : e.type.props ? e.props = s : e.props = o, e.attrs = o;
}
function Bp(e, t, n, r) {
  const {
    props: s,
    attrs: o,
    vnode: { patchFlag: i }
  } = e, a = /* @__PURE__ */ ue(s), [l] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (r || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const u = e.vnode.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        let m = u[f];
        if (uo(e.emitsOptions, m))
          continue;
        const y = t[m];
        if (l)
          if (ge(o, m))
            y !== o[m] && (o[m] = y, c = !0);
          else {
            const O = Xe(m);
            s[O] = pi(
              l,
              a,
              O,
              y,
              e,
              !1
            );
          }
        else
          y !== o[m] && (o[m] = y, c = !0);
      }
    }
  } else {
    Ju(e, t, s, o) && (c = !0);
    let u;
    for (const f in a)
      (!t || // for camelCase
      !ge(t, f) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = en(f)) === f || !ge(t, u))) && (l ? n && // for camelCase
      (n[f] !== void 0 || // for kebab-case
      n[u] !== void 0) && (s[f] = pi(
        l,
        a,
        f,
        void 0,
        e,
        !0
      )) : delete s[f]);
    if (o !== a)
      for (const f in o)
        (!t || !ge(t, f)) && (delete o[f], c = !0);
  }
  c && $t(e.attrs, "set", "");
}
function Ju(e, t, n, r) {
  const [s, o] = e.propsOptions;
  let i = !1, a;
  if (t)
    for (let l in t) {
      if (Sr(l))
        continue;
      const c = t[l];
      let u;
      s && ge(s, u = Xe(l)) ? !o || !o.includes(u) ? n[u] = c : (a || (a = {}))[u] = c : uo(e.emitsOptions, l) || (!(l in r) || c !== r[l]) && (r[l] = c, i = !0);
    }
  if (o) {
    const l = /* @__PURE__ */ ue(n), c = a || de;
    for (let u = 0; u < o.length; u++) {
      const f = o[u];
      n[f] = pi(
        s,
        l,
        f,
        c[f],
        e,
        !ge(c, f)
      );
    }
  }
  return i;
}
function pi(e, t, n, r, s, o) {
  const i = e[n];
  if (i != null) {
    const a = ge(i, "default");
    if (a && r === void 0) {
      const l = i.default;
      if (i.type !== Function && !i.skipFactory && ne(l)) {
        const { propsDefaults: c } = s;
        if (n in c)
          r = c[n];
        else {
          const u = Qr(s);
          r = c[n] = l.call(
            null,
            t
          ), u();
        }
      } else
        r = l;
      s.ce && s.ce._setProp(n, r);
    }
    i[
      0
      /* shouldCast */
    ] && (o && !a ? r = !1 : i[
      1
      /* shouldCastTrue */
    ] && (r === "" || r === en(n)) && (r = !0));
  }
  return r;
}
const Wp = /* @__PURE__ */ new WeakMap();
function Xu(e, t, n = !1) {
  const r = n ? Wp : t.propsCache, s = r.get(e);
  if (s)
    return s;
  const o = e.props, i = {}, a = [];
  let l = !1;
  if (!ne(e)) {
    const u = (f) => {
      l = !0;
      const [m, y] = Xu(f, t, !0);
      Ne(i, m), y && a.push(...y);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!o && !l)
    return _e(e) && r.set(e, In), In;
  if (Q(o))
    for (let u = 0; u < o.length; u++) {
      const f = Xe(o[u]);
      Wa(f) && (i[f] = de);
    }
  else if (o)
    for (const u in o) {
      const f = Xe(u);
      if (Wa(f)) {
        const m = o[u], y = i[f] = Q(m) || ne(m) ? { type: m } : Ne({}, m), O = y.type;
        let A = !1, C = !0;
        if (Q(O))
          for (let E = 0; E < O.length; ++E) {
            const S = O[E], w = ne(S) && S.name;
            if (w === "Boolean") {
              A = !0;
              break;
            } else w === "String" && (C = !1);
          }
        else
          A = ne(O) && O.name === "Boolean";
        y[
          0
          /* shouldCast */
        ] = A, y[
          1
          /* shouldCastTrue */
        ] = C, (A || ge(y, "default")) && a.push(f);
      }
    }
  const c = [i, a];
  return _e(e) && r.set(e, c), c;
}
function Wa(e) {
  return e[0] !== "$" && !Sr(e);
}
const Qi = (e) => e === "_" || e === "_ctx" || e === "$stable", Zi = (e) => Q(e) ? e.map(It) : [It(e)], Kp = (e, t, n) => {
  if (t._n)
    return t;
  const r = Au((...s) => Zi(t(...s)), n);
  return r._c = !1, r;
}, Qu = (e, t, n) => {
  const r = e._ctx;
  for (const s in e) {
    if (Qi(s)) continue;
    const o = e[s];
    if (ne(o))
      t[s] = Kp(s, o, r);
    else if (o != null) {
      const i = Zi(o);
      t[s] = () => i;
    }
  }
}, Zu = (e, t) => {
  const n = Zi(t);
  e.slots.default = () => n;
}, ef = (e, t, n) => {
  for (const r in t)
    (n || !Qi(r)) && (e[r] = t[r]);
}, zp = (e, t, n) => {
  const r = e.slots = Gu();
  if (e.vnode.shapeFlag & 32) {
    const s = t._;
    s ? (ef(r, t, n), n && Jc(r, "_", s, !0)) : Qu(t, r);
  } else t && Zu(e, t);
}, qp = (e, t, n) => {
  const { vnode: r, slots: s } = e;
  let o = !0, i = de;
  if (r.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? o = !1 : ef(s, t, n) : (o = !t.$stable, Qu(t, s)), i = t;
  } else t && (Zu(e, t), i = { default: 1 });
  if (o)
    for (const a in s)
      !Qi(a) && i[a] == null && delete s[a];
}, et = Qp;
function Gp(e) {
  return Yp(e);
}
function Yp(e, t) {
  const n = eo();
  n.__VUE__ = !0;
  const {
    insert: r,
    remove: s,
    patchProp: o,
    createElement: i,
    createText: a,
    createComment: l,
    setText: c,
    setElementText: u,
    parentNode: f,
    nextSibling: m,
    setScopeId: y = xt,
    insertStaticContent: O
  } = e, A = (_, b, R, U = null, N = null, D = null, H = void 0, d = null, p = !!b.dynamicChildren) => {
    if (_ === b)
      return;
    _ && !Ln(_, b) && (U = Qe(_), oe(_, N, D, !0), _ = null), b.patchFlag === -2 && (p = !1, b.dynamicChildren = null), b.dynamicChildren && _ && _.dynamicChildren && _.dynamicChildren.hasOnce && (b.dynamicChildren === In && (b.dynamicChildren = []), b.dynamicChildren.hasOnce = !0);
    const { type: v, ref: j, shapeFlag: V } = b;
    switch (v) {
      case Xr:
        C(_, b, R, U);
        break;
      case Ye:
        E(_, b, R, U);
        break;
      case bs:
        _ == null && S(b, R, U, H);
        break;
      case Ke:
        M(
          _,
          b,
          R,
          U,
          N,
          D,
          H,
          d,
          p
        );
        break;
      default:
        V & 1 ? L(
          _,
          b,
          R,
          U,
          N,
          D,
          H,
          d,
          p
        ) : V & 6 ? Y(
          _,
          b,
          R,
          U,
          N,
          D,
          H,
          d,
          p
        ) : (V & 64 || V & 128) && v.process(
          _,
          b,
          R,
          U,
          N,
          D,
          H,
          d,
          p,
          se
        );
    }
    j != null && N ? Or(j, _ && _.ref, D, b || _, !b) : j == null && _ && _.ref != null && Or(_.ref, null, D, _, !0);
  }, C = (_, b, R, U) => {
    if (_ == null)
      r(
        b.el = a(b.children),
        R,
        U
      );
    else {
      const N = b.el = _.el;
      b.children !== _.children && c(N, b.children);
    }
  }, E = (_, b, R, U) => {
    _ == null ? r(
      b.el = l(b.children || ""),
      R,
      U
    ) : b.el = _.el;
  }, S = (_, b, R, U) => {
    [_.el, _.anchor] = O(
      _.children,
      b,
      R,
      U,
      _.el,
      _.anchor
    );
  }, w = ({ el: _, anchor: b }, R, U) => {
    let N;
    for (; _ && _ !== b; )
      N = m(_), r(_, R, U), _ = N;
    r(b, R, U);
  }, g = ({ el: _, anchor: b }) => {
    let R;
    for (; _ && _ !== b; )
      R = m(_), s(_), _ = R;
    s(b);
  }, L = (_, b, R, U, N, D, H, d, p) => {
    if (b.type === "svg" ? H = "svg" : b.type === "math" && (H = "mathml"), _ == null)
      x(
        b,
        R,
        U,
        N,
        D,
        H,
        d,
        p
      );
    else {
      const v = _.el && _.el._isVueCE ? _.el : null;
      try {
        v && v._beginPatch(), I(
          _,
          b,
          N,
          D,
          H,
          d,
          p
        );
      } finally {
        v && v._endPatch();
      }
    }
  }, x = (_, b, R, U, N, D, H, d) => {
    let p, v;
    const { props: j, shapeFlag: V, transition: $, dirs: z } = _;
    if (p = _.el = i(
      _.type,
      D,
      j && j.is,
      j
    ), V & 8 ? u(p, _.children) : V & 16 && F(
      _.children,
      p,
      null,
      U,
      N,
      Do(_, D),
      H,
      d
    ), z && An(_, null, U, "created"), T(p, _, _.scopeId, H, U), j) {
      for (const P in j)
        P !== "value" && !Sr(P) && o(p, P, null, j[P], D, U);
      "value" in j && o(p, "value", null, j.value, D), (v = j.onVnodeBeforeMount) && Ot(v, U, _);
    }
    z && An(_, null, U, "beforeMount");
    const J = Jp(N, $);
    J && $.beforeEnter(p), r(p, b, R), ((v = j && j.onVnodeMounted) || J || z) && et(() => {
      try {
        v && Ot(v, U, _), J && $.enter(p), z && An(_, null, U, "mounted");
      } finally {
      }
    }, N);
  }, T = (_, b, R, U, N) => {
    if (R && y(_, R), U)
      for (let D = 0; D < U.length; D++)
        y(_, U[D]);
    if (N) {
      let D = N.subTree;
      if (b === D || rf(D.type) && (D.ssContent === b || D.ssFallback === b)) {
        const H = N.vnode;
        T(
          _,
          H,
          H.scopeId,
          H.slotScopeIds,
          N.parent
        );
      }
    }
  }, F = (_, b, R, U, N, D, H, d, p = 0) => {
    for (let v = p; v < _.length; v++) {
      const j = _[v] = d ? jt(_[v]) : It(_[v]);
      A(
        null,
        j,
        b,
        R,
        U,
        N,
        D,
        H,
        d
      );
    }
  }, I = (_, b, R, U, N, D, H) => {
    const d = b.el = _.el;
    let { patchFlag: p, dynamicChildren: v, dirs: j } = b;
    p |= _.patchFlag & 16;
    const V = _.props || de, $ = b.props || de;
    let z;
    if (R && On(R, !1), (z = $.onVnodeBeforeUpdate) && Ot(z, R, b, _), j && An(b, _, R, "beforeUpdate"), R && On(R, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    v && (!_.dynamicChildren || _.dynamicChildren.length !== v.length) && (p = 0, H = !1, v = null), (V.innerHTML && $.innerHTML == null || V.textContent && $.textContent == null) && u(d, ""), v ? W(
      _.dynamicChildren,
      v,
      d,
      R,
      U,
      Do(b, N),
      D
    ) : H || ie(
      _,
      b,
      d,
      null,
      R,
      U,
      Do(b, N),
      D,
      !1
    ), p > 0) {
      if (p & 16)
        K(d, V, $, R, N);
      else if (p & 2 && V.class !== $.class && o(d, "class", null, $.class, N), p & 4 && o(d, "style", V.style, $.style, N), p & 8) {
        const J = b.dynamicProps;
        for (let P = 0; P < J.length; P++) {
          const k = J[P], te = V[k], re = $[k];
          (re !== te || k === "value") && o(d, k, te, re, N, R);
        }
      }
      p & 1 && _.children !== b.children && u(d, b.children);
    } else !H && v == null && K(d, V, $, R, N);
    ((z = $.onVnodeUpdated) || j) && et(() => {
      z && Ot(z, R, b, _), j && An(b, _, R, "updated");
    }, U);
  }, W = (_, b, R, U, N, D, H) => {
    for (let d = 0; d < b.length; d++) {
      const p = _[d], v = b[d], j = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        p.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (p.type === Ke || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Ln(p, v) || // - In the case of a component, it could contain anything.
        p.shapeFlag & 198) ? f(p.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          R
        )
      );
      A(
        p,
        v,
        j,
        null,
        U,
        N,
        D,
        H,
        !0
      );
    }
  }, K = (_, b, R, U, N) => {
    if (b !== R) {
      if (b !== de)
        for (const D in b)
          !Sr(D) && !(D in R) && o(
            _,
            D,
            b[D],
            null,
            N,
            U
          );
      for (const D in R) {
        if (Sr(D)) continue;
        const H = R[D], d = b[D];
        H !== d && D !== "value" && o(_, D, d, H, N, U);
      }
      "value" in R && o(_, "value", b.value, R.value, N);
    }
  }, M = (_, b, R, U, N, D, H, d, p) => {
    const v = b.el = _ ? _.el : a(""), j = b.anchor = _ ? _.anchor : a("");
    let { patchFlag: V, dynamicChildren: $, slotScopeIds: z } = b;
    z && (d = d ? d.concat(z) : z), _ == null ? (r(v, R, U), r(j, R, U), F(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      b.children || [],
      R,
      j,
      N,
      D,
      H,
      d,
      p
    )) : V > 0 && V & 64 && $ && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    _.dynamicChildren && _.dynamicChildren.length === $.length ? (W(
      _.dynamicChildren,
      $,
      R,
      N,
      D,
      H,
      d
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (b.key != null || N && b === N.subTree) && ea(
      _,
      b,
      !0
      /* shallow */
    )) : ie(
      _,
      b,
      R,
      j,
      N,
      D,
      H,
      d,
      p
    );
  }, Y = (_, b, R, U, N, D, H, d, p) => {
    b.slotScopeIds = d, _ == null ? b.shapeFlag & 512 ? N.ctx.activate(
      b,
      R,
      U,
      H,
      p
    ) : ae(
      b,
      R,
      U,
      N,
      D,
      H,
      p
    ) : Re(_, b, p);
  }, ae = (_, b, R, U, N, D, H) => {
    const d = _.component = om(
      _,
      U,
      N
    );
    if (lo(_) && (d.ctx.renderer = se), im(d, !1, H), d.asyncDep) {
      if (N && N.registerDep(d, ee, H), !_.el) {
        const p = d.subTree = ke(Ye);
        E(null, p, b, R), _.placeholder = p.el;
      }
    } else
      ee(
        d,
        _,
        b,
        R,
        N,
        D,
        H
      );
  }, Re = (_, b, R) => {
    const U = b.component = _.component;
    if ($p(_, b, R))
      if (U.asyncDep && !U.asyncResolved) {
        b.el = _.el, Z(U, b, R);
        return;
      } else
        U.next = b, U.update();
    else
      b.el = _.el, U.vnode = b;
  }, ee = (_, b, R, U, N, D, H) => {
    const d = () => {
      if (_.isMounted) {
        let { next: V, bu: $, u: z, parent: J, vnode: P } = _;
        {
          const dt = tf(_);
          if (dt) {
            V && (V.el = P.el, Z(_, V, H)), dt.asyncDep.then(() => {
              et(() => {
                _.isUnmounted || v();
              }, N);
            });
            return;
          }
        }
        let k = V, te;
        On(_, !1), V ? (V.el = P.el, Z(_, V, H)) : V = P, $ && _s($), (te = V.props && V.props.onVnodeBeforeUpdate) && Ot(te, J, V, P), On(_, !0);
        const re = Ha(_), je = _.subTree;
        _.subTree = re, A(
          je,
          re,
          // parent may have changed if it's in a teleport
          f(je.el),
          // anchor may have changed if it's in a fragment
          Qe(je),
          _,
          N,
          D
        ), V.el = re.el, k === null && Vp(_, re.el), z && et(z, N), (te = V.props && V.props.onVnodeUpdated) && et(
          () => Ot(te, J, V, P),
          N
        );
      } else {
        let V;
        const { el: $, props: z } = b, { bm: J, m: P, parent: k, root: te, type: re } = _, je = er(b);
        On(_, !1), J && _s(J), !je && (V = z && z.onVnodeBeforeMount) && Ot(V, k, b), On(_, !0);
        {
          te.ce && te.ce._hasShadowRoot() && te.ce._injectChildStyle(
            re,
            _.parent ? _.parent.type : void 0
          );
          const dt = _.subTree = Ha(_);
          A(
            null,
            dt,
            R,
            U,
            _,
            N,
            D
          ), b.el = dt.el;
        }
        if (P && et(P, N), !je && (V = z && z.onVnodeMounted)) {
          const dt = b;
          et(
            () => Ot(V, k, dt),
            N
          );
        }
        (b.shapeFlag & 256 || k && er(k.vnode) && k.vnode.shapeFlag & 256) && _.a && et(_.a, N), _.isMounted = !0, b = R = U = null;
      }
    };
    _.scope.on();
    const p = _.effect = new tu(d);
    _.scope.off();
    const v = _.update = p.run.bind(p), j = _.job = p.runIfDirty.bind(p);
    j.i = _, j.id = _.uid, p.scheduler = () => Yi(j), On(_, !0), v();
  }, Z = (_, b, R) => {
    b.component = _;
    const U = _.vnode.props;
    _.vnode = b, _.next = null, Bp(_, b.props, U, R), qp(_, b.children, R), Jt(), Na(_), Xt();
  }, ie = (_, b, R, U, N, D, H, d, p = !1) => {
    const v = _ && _.children, j = _ ? _.shapeFlag : 0, V = b.children, { patchFlag: $, shapeFlag: z } = b;
    if ($ > 0) {
      if ($ & 128) {
        q(
          v,
          V,
          R,
          U,
          N,
          D,
          H,
          d,
          p
        );
        return;
      } else if ($ & 256) {
        be(
          v,
          V,
          R,
          U,
          N,
          D,
          H,
          d,
          p
        );
        return;
      }
    }
    z & 8 ? (j & 16 && Fe(v, N, D), V !== v && u(R, V)) : j & 16 ? z & 16 ? q(
      v,
      V,
      R,
      U,
      N,
      D,
      H,
      d,
      p
    ) : Fe(v, N, D, !0) : (j & 8 && u(R, ""), z & 16 && F(
      V,
      R,
      U,
      N,
      D,
      H,
      d,
      p
    ));
  }, be = (_, b, R, U, N, D, H, d, p) => {
    _ = _ || In, b = b || In;
    const v = _.length, j = b.length, V = Math.min(v, j);
    let $;
    for ($ = 0; $ < V; $++) {
      const z = b[$] = p ? jt(b[$]) : It(b[$]);
      A(
        _[$],
        z,
        R,
        null,
        N,
        D,
        H,
        d,
        p
      );
    }
    v > j ? Fe(
      _,
      N,
      D,
      !0,
      !1,
      V
    ) : F(
      b,
      R,
      U,
      N,
      D,
      H,
      d,
      p,
      V
    );
  }, q = (_, b, R, U, N, D, H, d, p) => {
    let v = 0;
    const j = b.length;
    let V = _.length - 1, $ = j - 1;
    for (; v <= V && v <= $; ) {
      const z = _[v], J = b[v] = p ? jt(b[v]) : It(b[v]);
      if (Ln(z, J))
        A(
          z,
          J,
          R,
          null,
          N,
          D,
          H,
          d,
          p
        );
      else
        break;
      v++;
    }
    for (; v <= V && v <= $; ) {
      const z = _[V], J = b[$] = p ? jt(b[$]) : It(b[$]);
      if (Ln(z, J))
        A(
          z,
          J,
          R,
          null,
          N,
          D,
          H,
          d,
          p
        );
      else
        break;
      V--, $--;
    }
    if (v > V) {
      if (v <= $) {
        const z = $ + 1, J = z < j ? b[z].el : U;
        for (; v <= $; )
          A(
            null,
            b[v] = p ? jt(b[v]) : It(b[v]),
            R,
            J,
            N,
            D,
            H,
            d,
            p
          ), v++;
      }
    } else if (v > $)
      for (; v <= V; )
        oe(_[v], N, D, !0), v++;
    else {
      const z = v, J = v, P = /* @__PURE__ */ new Map();
      for (v = J; v <= $; v++) {
        const it = b[v] = p ? jt(b[v]) : It(b[v]);
        it.key != null && P.set(it.key, v);
      }
      let k, te = 0;
      const re = $ - J + 1;
      let je = !1, dt = 0;
      const ht = new Array(re);
      for (v = 0; v < re; v++) ht[v] = 0;
      for (v = z; v <= V; v++) {
        const it = _[v];
        if (te >= re) {
          oe(it, N, D, !0);
          continue;
        }
        let At;
        if (it.key != null)
          At = P.get(it.key);
        else
          for (k = J; k <= $; k++)
            if (ht[k - J] === 0 && Ln(it, b[k])) {
              At = k;
              break;
            }
        At === void 0 ? oe(it, N, D, !0) : (ht[At - J] = v + 1, At >= dt ? dt = At : je = !0, A(
          it,
          b[At],
          R,
          null,
          N,
          D,
          H,
          d,
          p
        ), te++);
      }
      const ns = je ? Xp(ht) : In;
      for (k = ns.length - 1, v = re - 1; v >= 0; v--) {
        const it = J + v, At = b[it], Oa = b[it + 1], Ta = it + 1 < j ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Oa.el || nf(Oa)
        ) : U;
        ht[v] === 0 ? A(
          null,
          At,
          R,
          Ta,
          N,
          D,
          H,
          d,
          p
        ) : je && (k < 0 || v !== ns[k] ? X(At, R, Ta, 2) : k--);
      }
    }
  }, X = (_, b, R, U, N = null) => {
    const { el: D, type: H, transition: d, children: p, shapeFlag: v } = _;
    if (v & 6) {
      X(_.component.subTree, b, R, U);
      return;
    }
    if (v & 128) {
      _.suspense.move(b, R, U);
      return;
    }
    if (v & 64) {
      H.move(_, b, R, se);
      return;
    }
    if (H === Ke) {
      r(D, b, R);
      for (let V = 0; V < p.length; V++)
        X(p[V], b, R, U);
      r(_.anchor, b, R);
      return;
    }
    if (H === bs) {
      w(_, b, R);
      return;
    }
    if (U !== 2 && v & 1 && d)
      if (U === 0)
        d.persisted && !D[mt] ? r(D, b, R) : (d.beforeEnter(D), r(D, b, R), et(() => d.enter(D), N));
      else {
        const { leave: V, delayLeave: $, afterLeave: z } = d, J = () => {
          _.ctx.isUnmounted ? s(D) : r(D, b, R);
        }, P = () => {
          const k = D._isLeaving || !!D[mt];
          D._isLeaving && D[mt](
            !0
            /* cancelled */
          ), d.persisted && !k ? J() : V(D, () => {
            J(), z && z();
          });
        };
        $ ? $(D, J, P) : P();
      }
    else
      r(D, b, R);
  }, oe = (_, b, R, U = !1, N = !1) => {
    const {
      type: D,
      props: H,
      ref: d,
      children: p,
      dynamicChildren: v,
      shapeFlag: j,
      patchFlag: V,
      dirs: $,
      cacheIndex: z,
      memo: J
    } = _;
    if ((V === -2 || v && v.hasOnce) && (N = !1), d != null && (Jt(), Or(d, null, R, _, !0), Xt()), z != null && (!_.ctx || _.ctx === b) && (b.renderCache[z] = void 0), j & 256) {
      b.ctx.deactivate(_);
      return;
    }
    const P = j & 1 && $, k = !er(_);
    let te;
    if (k && (te = H && H.onVnodeBeforeUnmount) && Ot(te, b, _), j & 6)
      De(_.component, R, U);
    else {
      if (j & 128) {
        _.suspense.unmount(R, U);
        return;
      }
      P && An(_, null, b, "beforeUnmount"), j & 64 ? _.type.remove(
        _,
        b,
        R,
        se,
        U
      ) : v && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !v.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (D !== Ke || V > 0 && V & 64) ? Fe(
        v,
        b,
        R,
        !1,
        !0
      ) : (D === Ke && V & 384 || !N && j & 16) && Fe(p, b, R), U && ce(_);
    }
    const re = J != null && z == null;
    (k && (te = H && H.onVnodeUnmounted) || P || re) && et(() => {
      te && Ot(te, b, _), P && An(_, null, b, "unmounted"), re && (_.el = null);
    }, R);
  }, ce = (_) => {
    const { type: b, el: R, anchor: U, transition: N } = _;
    if (b === Ke) {
      le(R, U);
      return;
    }
    if (b === bs) {
      g(_), N && !N.persisted && N.afterLeave && N.afterLeave();
      return;
    }
    const D = () => {
      s(R), N && !N.persisted && N.afterLeave && N.afterLeave();
    };
    if (_.shapeFlag & 1 && N && !N.persisted) {
      const { leave: H, delayLeave: d } = N, p = () => H(R, D);
      d ? d(_.el, D, p) : p();
    } else
      D();
  }, le = (_, b) => {
    let R;
    for (; _ !== b; )
      R = m(_), s(_), _ = R;
    s(b);
  }, De = (_, b, R) => {
    const { bum: U, scope: N, job: D, subTree: H, um: d, m: p, a: v } = _;
    Ka(p), Ka(v), U && _s(U), N.stop(), D ? (D.flags |= 8, oe(H, _, b, R)) : _.vnode.el && H && (H.transition = _.vnode.transition, oe(H, _, b, R)), d && et(d, b), et(() => {
      _.isUnmounted = !0;
    }, b);
  }, Fe = (_, b, R, U = !1, N = !1, D = 0) => {
    for (let H = D; H < _.length; H++)
      oe(_[H], b, R, U, N);
  }, Qe = (_) => {
    if (_.shapeFlag & 6)
      return Qe(_.component.subTree);
    if (_.shapeFlag & 128)
      return _.suspense.next();
    const b = m(_.anchor || _.el), R = b && b[Tu];
    return R ? m(R) : b;
  };
  let st = !1;
  const ot = (_, b, R) => {
    let U;
    _ == null ? b._vnode && (oe(b._vnode, null, null, !0), U = b._vnode.component) : A(
      b._vnode || null,
      _,
      b,
      null,
      null,
      null,
      R
    ), b._vnode = _, st || (st = !0, Na(U), Su(), st = !1);
  }, se = {
    p: A,
    um: oe,
    m: X,
    r: ce,
    mt: ae,
    mc: F,
    pc: ie,
    pbc: W,
    n: Qe,
    o: e
  };
  return {
    render: ot,
    hydrate: void 0,
    createApp: Mp(ot)
  };
}
function Do({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function On({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Jp(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ea(e, t, n = !1) {
  const r = e.children, s = t.children;
  if (Q(r) && Q(s))
    for (let o = 0; o < r.length; o++) {
      const i = r[o];
      let a = s[o];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = s[o] = jt(s[o]), a.el = i.el), !n && a.patchFlag !== -2 && ea(i, a)), a.type === Xr && (a.patchFlag === -1 && (a = s[o] = jt(a)), a.el = i.el), a.type === Ye && !a.el && (a.el = i.el);
    }
}
function Xp(e) {
  const t = e.slice(), n = [0];
  let r, s, o, i, a;
  const l = e.length;
  for (r = 0; r < l; r++) {
    const c = e[r];
    if (c !== 0) {
      if (s = n[n.length - 1], e[s] < c) {
        t[r] = s, n.push(r);
        continue;
      }
      for (o = 0, i = n.length - 1; o < i; )
        a = o + i >> 1, e[n[a]] < c ? o = a + 1 : i = a;
      c < e[n[o]] && (o > 0 && (t[r] = n[o - 1]), n[o] = r);
    }
  }
  for (o = n.length, i = n[o - 1]; o-- > 0; )
    n[o] = i, i = t[i];
  return n;
}
function tf(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : tf(t);
}
function Ka(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function nf(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? nf(t.subTree) : null;
}
const rf = (e) => e.__isSuspense;
function Qp(e, t) {
  t && t.pendingBranch ? Q(e) ? t.effects.push(...e) : t.effects.push(e) : op(e);
}
const Ke = /* @__PURE__ */ Symbol.for("v-fgt"), Xr = /* @__PURE__ */ Symbol.for("v-txt"), Ye = /* @__PURE__ */ Symbol.for("v-cmt"), bs = /* @__PURE__ */ Symbol.for("v-stc"), qt = [];
let lt = null;
function Ht(e = !1) {
  qt.push(lt = e ? null : []);
}
function ta() {
  qt.pop(), lt = qt[qt.length - 1] || null;
}
let Dr = 1;
function ks(e, t = !1) {
  Dr += e, e < 0 && lt && t && (lt.hasOnce = !0);
}
function sf(e) {
  return e.dynamicChildren = Dr > 0 ? lt || In : null, ta(), Dr > 0 && lt && lt.push(e), e;
}
function yr(e, t, n, r, s, o) {
  return sf(
    yt(
      e,
      t,
      n,
      r,
      s,
      o,
      !0
    )
  );
}
function Ms(e, t, n, r, s) {
  return sf(
    ke(
      e,
      t,
      n,
      r,
      s,
      !0
    )
  );
}
function Fr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Ln(e, t) {
  return e.type === t.type && e.key === t.key;
}
const of = ({ key: e }) => e ?? null, ys = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Te(e) || /* @__PURE__ */ Pe(e) || ne(e) ? { i: ze, r: e, k: t, f: !!n } : e : null);
function yt(e, t = null, n = null, r = 0, s = null, o = e === Ke ? 0 : 1, i = !1, a = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && of(t),
    ref: t && ys(t),
    scopeId: vu,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: o,
    patchFlag: r,
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: ze
  };
  return a ? (Ds(l, n), o & 128 && e.normalize(l)) : n && (l.shapeFlag |= Te(n) ? 8 : 16), Dr > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  lt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && lt.push(l), l;
}
const ke = Zp;
function Zp(e, t = null, n = null, r = 0, s = null, o = !1) {
  if ((!e || e === Uu) && (e = Ye), Fr(e)) {
    const a = gn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Ds(a, n), Dr > 0 && !o && lt && (a.shapeFlag & 6 ? lt[lt.indexOf(e)] = a : lt.push(a)), a.patchFlag = -2, a;
  }
  if (fm(e) && (e = e.__vccOpts), t) {
    t = em(t);
    let { class: a, style: l } = t;
    a && !Te(a) && (t.class = fn(a)), _e(l) && (/* @__PURE__ */ so(l) && !Q(l) && (l = Ne({}, l)), t.style = to(l));
  }
  const i = Te(e) ? 1 : rf(e) ? 128 : ao(e) ? 64 : _e(e) ? 4 : ne(e) ? 2 : 0;
  return yt(
    e,
    t,
    n,
    r,
    s,
    i,
    o,
    !0
  );
}
function em(e) {
  return e ? /* @__PURE__ */ so(e) || Yu(e) ? Ne({}, e) : e : null;
}
function gn(e, t, n = !1, r = !1) {
  const { props: s, ref: o, patchFlag: i, children: a, transition: l } = e, c = t ? nm(s || {}, t) : s, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && of(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && o ? Q(o) ? o.concat(ys(t)) : [o, ys(t)] : ys(t)
    ) : o,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: a,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== Ke ? i === -1 ? 16 : i | 16 : i,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: l,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && gn(e.ssContent),
    ssFallback: e.ssFallback && gn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return l && r && Dn(
    u,
    l.clone(u)
  ), u;
}
function tm(e = " ", t = 0) {
  return ke(Xr, null, e, t);
}
function d5(e, t) {
  const n = ke(bs, null, e);
  return n.staticCount = t, n;
}
function mi(e = "", t = !1) {
  return t ? (Ht(), Ms(Ye, null, e)) : ke(Ye, null, e);
}
function It(e) {
  return e == null || typeof e == "boolean" ? ke(Ye) : Q(e) ? ke(
    Ke,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Fr(e) ? jt(e) : ke(Xr, null, String(e));
}
function jt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : gn(e);
}
function Ds(e, t) {
  let n = 0;
  const { shapeFlag: r } = e;
  if (t == null)
    t = null;
  else if (Q(t))
    n = 16;
  else if (typeof t == "object")
    if (r & 65) {
      const s = t.default;
      s && (s._c && (s._d = !1), Ds(e, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = t._;
      !s && !Yu(t) ? t._ctx = ze : s === 3 && ze && (ze.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (ne(t)) {
    if (r & 65) {
      Ds(e, { default: t });
      return;
    }
    t = { default: t, _ctx: ze }, n = 32;
  } else
    t = String(t), r & 64 ? (n = 16, t = [tm(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function nm(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    for (const s in r)
      if (s === "class")
        t.class !== r.class && (t.class = fn([t.class, r.class]));
      else if (s === "style")
        t.style = to([t.style, r.style]);
      else if (Gs(s)) {
        const o = t[s], i = r[s];
        i && o !== i && !(Q(o) && o.includes(i)) ? t[s] = o ? [].concat(o, i) : i : i == null && o == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Ys(s) && (t[s] = i);
      } else s !== "" && (t[s] = r[s]);
  }
  return t;
}
function Ot(e, t, n, r = null) {
  _t(e, t, 7, [
    n,
    r
  ]);
}
const rm = Bu();
let sm = 0;
function om(e, t, n) {
  const r = e.type, s = (t ? t.appContext : e.appContext) || rm, o = {
    uid: sm++,
    vnode: e,
    type: r,
    parent: t,
    appContext: s,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new eu(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(s.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Xu(r, s),
    emitsOptions: Ku(r, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: de,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: de,
    data: de,
    props: de,
    attrs: de,
    slots: de,
    refs: de,
    setupState: de,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = Dp.bind(null, o), e.ce && e.ce(o), o;
}
let Je = null;
const En = () => Je || ze;
let Fs, Ur;
{
  const e = eo(), t = (n, r) => {
    let s;
    return (s = e[n]) || (s = e[n] = []), s.push(r), (o) => {
      s.length > 1 ? s.forEach((i) => i(o)) : s[0](o);
    };
  };
  Fs = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Je = n
  ), Ur = t(
    "__VUE_SSR_SETTERS__",
    (n) => jr = n
  );
}
const Qr = (e) => {
  const t = Je;
  return Fs(e), e.scope.on(), () => {
    e.scope.off(), Fs(t);
  };
}, za = () => {
  Je && Je.scope.off(), Fs(null);
};
function af(e) {
  return e.vnode.shapeFlag & 4;
}
let jr = !1;
function im(e, t = !1, n = !1) {
  t && Ur(t);
  const { props: r, children: s } = e.vnode, o = af(e);
  Hp(e, r, o, t), zp(e, s, n || t);
  const i = o ? am(e, t) : void 0;
  return t && Ur(!1), i;
}
function am(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Cp);
  const { setup: r } = n;
  if (r) {
    Jt();
    const s = e.setupContext = r.length > 1 ? cm(e) : null, o = Qr(e), i = Jr(
      r,
      e,
      0,
      [
        e.props,
        s
      ]
    ), a = qc(i);
    if (Xt(), o(), (a || e.sp) && !er(e) && xu(e), a) {
      if (i.then(za, za), t)
        return i.then((l) => {
          Ur(!0);
          try {
            qa(e, l, t);
          } finally {
            Ur(!1);
          }
        }).catch((l) => {
          oo(l, e, 0);
        });
      e.asyncDep = i;
    } else
      qa(e, i);
  } else
    lf(e);
}
function qa(e, t, n) {
  ne(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : _e(t) && (e.setupState = bu(t)), lf(e);
}
function lf(e, t, n) {
  const r = e.type;
  e.render || (e.render = r.render || xt);
  {
    const s = Qr(e);
    Jt();
    try {
      Pp(e);
    } finally {
      Xt(), s();
    }
  }
}
const lm = {
  get(e, t) {
    return Ge(e, "get", ""), e[t];
  }
};
function cm(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, lm),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function fo(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(bu(qi(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Tr)
        return Tr[n](e);
    },
    has(t, n) {
      return n in t || n in Tr;
    }
  })) : e.proxy;
}
function um(e, t = !0) {
  return ne(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function fm(e) {
  return ne(e) && "__vccOpts" in e;
}
const Ie = (e, t) => /* @__PURE__ */ ep(e, t, jr);
function _n(e, t, n) {
  try {
    ks(-1);
    const r = arguments.length;
    return r === 2 ? _e(t) && !Q(t) ? Fr(t) ? ke(e, null, [t]) : ke(e, t) : ke(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && Fr(n) && (n = [n]), ke(e, t, n));
  } finally {
    ks(1);
  }
}
const dm = "3.5.43";
/**
* @vue/runtime-dom v3.5.43
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let gi;
const Ga = typeof window < "u" && window.trustedTypes;
if (Ga)
  try {
    gi = /* @__PURE__ */ Ga.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const cf = gi ? (e) => gi.createHTML(e) : (e) => e, hm = "http://www.w3.org/2000/svg", pm = "http://www.w3.org/1998/Math/MathML", Ut = typeof document < "u" ? document : null, Ya = Ut && /* @__PURE__ */ Ut.createElement("template"), mm = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, r) => {
    const s = t === "svg" ? Ut.createElementNS(hm, e) : t === "mathml" ? Ut.createElementNS(pm, e) : n ? Ut.createElement(e, { is: n }) : Ut.createElement(e);
    return e === "select" && r && r.multiple != null && s.setAttribute("multiple", r.multiple), s;
  },
  createText: (e) => Ut.createTextNode(e),
  createComment: (e) => Ut.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Ut.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, r, s, o) {
    const i = n ? n.previousSibling : t.lastChild;
    if (s && (s === o || s.nextSibling))
      for (; t.insertBefore(s.cloneNode(!0), n), !(s === o || !(s = s.nextSibling)); )
        ;
    else {
      Ya.innerHTML = cf(
        r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e
      );
      const a = Ya.content;
      if (r === "svg" || r === "mathml") {
        const l = a.firstChild;
        for (; l.firstChild; )
          a.appendChild(l.firstChild);
        a.removeChild(l);
      }
      t.insertBefore(a, n);
    }
    return [
      // first
      i ? i.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, nn = "transition", ur = "animation", nr = /* @__PURE__ */ Symbol("_vtc"), uf = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: !0
  },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
}, ff = /* @__PURE__ */ Ne(
  {},
  Cu,
  uf
), gm = (e) => (e.displayName = "Transition", e.props = ff, e), h5 = /* @__PURE__ */ gm(
  (e, { slots: t }) => _n(_p, df(e), t)
), Tn = (e, t = []) => {
  Q(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Ja = (e) => e ? Q(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function df(e) {
  const t = {};
  for (const M in e)
    M in uf || (t[M] = e[M]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: r,
    duration: s,
    enterFromClass: o = `${n}-enter-from`,
    enterActiveClass: i = `${n}-enter-active`,
    enterToClass: a = `${n}-enter-to`,
    appearFromClass: l = o,
    appearActiveClass: c = i,
    appearToClass: u = a,
    leaveFromClass: f = `${n}-leave-from`,
    leaveActiveClass: m = `${n}-leave-active`,
    leaveToClass: y = `${n}-leave-to`
  } = e, O = _m(s), A = O && O[0], C = O && O[1], {
    onBeforeEnter: E,
    onEnter: S,
    onEnterCancelled: w,
    onLeave: g,
    onLeaveCancelled: L,
    onBeforeAppear: x = E,
    onAppear: T = S,
    onAppearCancelled: F = w
  } = t, I = (M, Y, ae, Re) => {
    M._enterCancelled = Re, sn(M, Y ? u : a), sn(M, Y ? c : i), ae && ae();
  }, W = (M, Y) => {
    M._isLeaving = !1, sn(M, f), sn(M, y), sn(M, m), Y && Y();
  }, K = (M) => (Y, ae) => {
    const Re = M ? T : S, ee = () => I(Y, M, ae);
    Tn(Re, [Y, ee]), Xa(() => {
      sn(Y, M ? l : o), Ct(Y, M ? u : a), Ja(Re) || Qa(Y, r, A, ee);
    });
  };
  return Ne(t, {
    onBeforeEnter(M) {
      Tn(E, [M]), Ct(M, o), Ct(M, i);
    },
    onBeforeAppear(M) {
      Tn(x, [M]), Ct(M, l), Ct(M, c);
    },
    onEnter: K(!1),
    onAppear: K(!0),
    onLeave(M, Y) {
      M._isLeaving = !0;
      const ae = () => W(M, Y);
      Ct(M, f), M._enterCancelled ? (Ct(M, m), _i(M)) : (_i(M), Ct(M, m)), Xa(() => {
        M._isLeaving && (sn(M, f), Ct(M, y), Ja(g) || Qa(M, r, C, ae));
      }), Tn(g, [M, ae]);
    },
    onEnterCancelled(M) {
      I(M, !1, void 0, !0), Tn(w, [M]);
    },
    onAppearCancelled(M) {
      I(M, !0, void 0, !0), Tn(F, [M]);
    },
    onLeaveCancelled(M) {
      W(M), Tn(L, [M]);
    }
  });
}
function _m(e) {
  if (e == null)
    return null;
  if (_e(e))
    return [Fo(e.enter), Fo(e.leave)];
  {
    const t = Fo(e);
    return [t, t];
  }
}
function Fo(e) {
  return yh(e);
}
function Ct(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[nr] || (e[nr] = /* @__PURE__ */ new Set())).add(t);
}
function sn(e, t) {
  t.split(/\s+/).forEach((r) => r && e.classList.remove(r));
  const n = e[nr];
  n && (n.delete(t), n.size || (e[nr] = void 0));
}
function Xa(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let bm = 0;
function Qa(e, t, n, r) {
  const s = e._endId = ++bm, o = () => {
    s === e._endId && r();
  };
  if (n != null)
    return setTimeout(o, n);
  const { type: i, timeout: a, propCount: l } = hf(e, t);
  if (!i)
    return r();
  const c = i + "end";
  let u = 0;
  const f = () => {
    e.removeEventListener(c, m), o();
  }, m = (y) => {
    y.target === e && ++u >= l && f();
  };
  setTimeout(() => {
    u < l && f();
  }, a + 1), e.addEventListener(c, m);
}
function hf(e, t) {
  const n = window.getComputedStyle(e), r = (O) => (n[O] || "").split(", "), s = r(`${nn}Delay`), o = r(`${nn}Duration`), i = Za(s, o), a = r(`${ur}Delay`), l = r(`${ur}Duration`), c = Za(a, l);
  let u = null, f = 0, m = 0;
  t === nn ? i > 0 && (u = nn, f = i, m = o.length) : t === ur ? c > 0 && (u = ur, f = c, m = l.length) : (f = Math.max(i, c), u = f > 0 ? i > c ? nn : ur : null, m = u ? u === nn ? o.length : l.length : 0);
  const y = u === nn && /\b(?:transform|all)(?:,|$)/.test(
    r(`${nn}Property`).toString()
  );
  return {
    type: u,
    timeout: f,
    propCount: m,
    hasTransform: y
  };
}
function Za(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, r) => el(n) + el(e[r])));
}
function el(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function _i(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function ym(e, t, n) {
  const r = e[nr];
  r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Us = /* @__PURE__ */ Symbol("_vod"), na = /* @__PURE__ */ Symbol("_vsh"), p5 = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Us] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : fr(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: r }) {
    !t != !n && (r ? t ? (r.beforeEnter(e), fr(e, !0), r.enter(e)) : r.leave(e, () => {
      fr(e, !1);
    }) : fr(e, t));
  },
  beforeUnmount(e, { value: t }) {
    fr(e, t);
  }
};
function fr(e, t) {
  e.style.display = t ? e[Us] : "none", e[na] = !t;
}
const Em = /* @__PURE__ */ Symbol(""), Sm = /(?:^|;)\s*display\s*:/;
function wm(e, t, n) {
  const r = e.style, s = Te(n);
  let o = !1;
  if (n && !s) {
    if (t)
      if (Te(t))
        for (const i of t.split(";")) {
          const a = i.slice(0, i.indexOf(":")).trim();
          n[a] == null && Er(r, a, "");
        }
      else
        for (const i in t)
          n[i] == null && Er(r, i, "");
    for (const i in n) {
      i === "display" && (o = !0);
      const a = n[i];
      a != null ? Am(
        e,
        i,
        !Te(t) && t ? t[i] : void 0,
        a
      ) || Er(r, i, a) : Er(r, i, "");
    }
  } else if (s) {
    if (t !== n) {
      const i = r[Em];
      i && (n += ";" + i), r.cssText = n, o = Sm.test(n);
    }
  } else t && e.removeAttribute("style");
  Us in e && (e[Us] = o ? r.display : "", e[na] && (r.display = "none"));
}
const as = /\s*!important$/;
function Er(e, t, n) {
  if (Q(n))
    n.forEach((r) => Er(e, t, r));
  else if (n == null && (n = ""), t.startsWith("--"))
    as.test(n) ? e.setProperty(t, n.replace(as, ""), "important") : e.setProperty(t, n);
  else {
    const r = vm(e, t);
    as.test(n) ? e.setProperty(
      en(r),
      n.replace(as, ""),
      "important"
    ) : e[r] = n;
  }
}
const tl = ["Webkit", "Moz", "ms"], Uo = {};
function vm(e, t) {
  const n = Uo[t];
  if (n)
    return n;
  let r = Xe(t);
  if (r !== "filter" && r in e)
    return Uo[t] = r;
  r = Qs(r);
  for (let s = 0; s < tl.length; s++) {
    const o = tl[s] + r;
    if (o in e)
      return Uo[t] = o;
  }
  return t;
}
function Am(e, t, n, r) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Te(r) && n === r;
}
const nl = "http://www.w3.org/1999/xlink";
function rl(e, t, n, r, s, o = Oh(t)) {
  r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(nl, t.slice(6, t.length)) : e.setAttributeNS(nl, t, n) : n == null || o && !Xc(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    o ? "" : ft(n) ? String(n) : n
  );
}
function sl(e, t, n, r, s) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? cf(n) : n);
    return;
  }
  const o = e.tagName;
  if (t === "value" && o !== "PROGRESS" && // custom elements may use _value internally
  !o.includes("-")) {
    const a = o === "OPTION" ? e.getAttribute("value") || "" : e.value, l = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (a !== l || !("_value" in e)) && (e.value = l), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let i = !1;
  if (n === "" || n == null) {
    const a = typeof e[t];
    a === "boolean" ? n = Xc(n) : n == null && a === "string" ? (n = "", i = !0) : a === "number" && (n = 0, i = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  i && e.removeAttribute(s || t);
}
function Bt(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function Om(e, t, n, r) {
  e.removeEventListener(t, n, r);
}
const ol = /* @__PURE__ */ Symbol("_vei");
function Tm(e, t, n, r, s = null) {
  const o = e[ol] || (e[ol] = {}), i = o[t];
  if (r && i)
    i.value = r;
  else {
    const [a, l] = Pm(t);
    if (r) {
      const c = o[t] = xm(
        r,
        s
      );
      Bt(e, a, c, l);
    } else i && (Om(e, a, i, l), o[t] = void 0);
  }
}
const Rm = /(Once|Passive|Capture)$/, Cm = /^on:?(?:Once|Passive|Capture)$/;
function Pm(e) {
  let t, n;
  for (; (n = e.match(Rm)) && !Cm.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : en(e.slice(2)), t];
}
let jo = 0;
const Lm = /* @__PURE__ */ Promise.resolve(), Im = () => jo || (Lm.then(() => jo = 0), jo = Date.now());
function xm(e, t) {
  const n = (r) => {
    if (!r._vts)
      r._vts = Date.now();
    else if (r._vts <= n.attached)
      return;
    const s = n.value;
    if (Q(s)) {
      const o = r.stopImmediatePropagation;
      r.stopImmediatePropagation = () => {
        o.call(r), r._stopped = !0;
      };
      const i = s.slice(), a = [r];
      for (let l = 0; l < i.length && !r._stopped; l++) {
        const c = i[l];
        c && _t(
          c,
          t,
          5,
          a
        );
      }
    } else
      _t(
        s,
        t,
        5,
        [r]
      );
  };
  return n.value = e, n.attached = Im(), n;
}
const il = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Nm = (e, t, n, r, s, o) => {
  const i = s === "svg";
  t === "class" ? ym(e, r, i) : t === "style" ? wm(e, n, r) : Gs(t) ? Ys(t) || Tm(e, t, n, r, o) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : km(e, t, r, i)) ? (sl(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && rl(e, t, r, i, o, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Mm(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Te(r))) ? sl(e, Xe(t), r, o, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), rl(e, t, r, i));
};
function km(e, t, n, r) {
  if (r)
    return !!(t === "innerHTML" || t === "textContent" || t in e && il(t) && ne(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const s = e.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return il(t) && Te(n) ? !1 : t in e;
}
function Mm(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const r = Xe(t);
  return Array.isArray(n) ? n.some((s) => Xe(s) === r) : Object.keys(n).some((s) => Xe(s) === r);
}
const pf = /* @__PURE__ */ new WeakMap(), mf = /* @__PURE__ */ new WeakMap(), js = /* @__PURE__ */ Symbol("_moveCb"), al = /* @__PURE__ */ Symbol("_enterCb"), Dm = (e) => (delete e.props.mode, e), Fm = /* @__PURE__ */ Dm({
  name: "TransitionGroup",
  props: /* @__PURE__ */ Ne({}, ff, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = En(), r = Ru();
    let s, o;
    return ku(() => {
      if (!s.length)
        return;
      const i = e.moveClass || `${e.name || "v"}-move`;
      if (!Hm(
        s[0].el,
        n.vnode.el,
        i
      )) {
        s = [];
        return;
      }
      s.forEach(jm), s.forEach($m);
      const a = s.filter(Vm);
      _i(n.vnode.el), a.forEach((l) => {
        const c = l.el, u = c.style;
        Ct(c, i), u.transform = u.webkitTransform = u.transitionDuration = "";
        const f = c[js] = (m) => {
          m && m.target !== c || (!m || m.propertyName.endsWith("transform")) && (c.removeEventListener("transitionend", f), c[js] = null, sn(c, i));
        };
        c.addEventListener("transitionend", f);
      }), s = [];
    }), () => {
      const i = /* @__PURE__ */ ue(e), a = df(i);
      let l = i.tag || Ke;
      if (s = [], o)
        for (let c = 0; c < o.length; c++) {
          const u = o[c];
          u.el && u.el instanceof Element && // Hidden v-show nodes have no previous layout box to animate from.
          !u.el[na] && (s.push(u), Dn(
            u,
            Mr(
              u,
              a,
              r,
              n
            )
          ), pf.set(u, gf(u.el)));
        }
      o = t.default ? Ji(t.default()) : [];
      for (let c = 0; c < o.length; c++) {
        const u = o[c];
        u.key != null && Dn(
          u,
          Mr(u, a, r, n)
        );
      }
      return ke(l, null, o);
    };
  }
}), Um = Fm;
function jm(e) {
  const t = e.el;
  t[js] && t[js](), t[al] && t[al]();
}
function $m(e) {
  mf.set(e, gf(e.el));
}
function Vm(e) {
  const t = pf.get(e), n = mf.get(e), r = t.left - n.left, s = t.top - n.top;
  if (r || s) {
    const o = e.el, i = o.style, a = o.getBoundingClientRect();
    let l = 1, c = 1;
    return o.offsetWidth && (l = a.width / o.offsetWidth), o.offsetHeight && (c = a.height / o.offsetHeight), (!Number.isFinite(l) || l === 0) && (l = 1), (!Number.isFinite(c) || c === 0) && (c = 1), Math.abs(l - 1) < 0.01 && (l = 1), Math.abs(c - 1) < 0.01 && (c = 1), i.transform = i.webkitTransform = `translate(${r / l}px,${s / c}px)`, i.transitionDuration = "0s", e;
  }
}
function gf(e) {
  const t = e.getBoundingClientRect();
  return {
    left: t.left,
    top: t.top
  };
}
function Hm(e, t, n) {
  const r = e.cloneNode(), s = e[nr];
  s && s.forEach((a) => {
    a.split(/\s+/).forEach((l) => l && r.classList.remove(l));
  }), n.split(/\s+/).forEach((a) => a && r.classList.add(a)), r.style.display = "none";
  const o = t.nodeType === 1 ? t : t.parentNode;
  o.appendChild(r);
  const { hasTransform: i } = hf(r);
  return o.removeChild(r), i;
}
const bn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Q(t) ? (n) => _s(t, n) : t;
};
function Bm(e) {
  e.target.composing = !0;
}
function ll(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ct = /* @__PURE__ */ Symbol("_assign"), ls = /* @__PURE__ */ Symbol("_initialValue");
function $o(e, t, n) {
  return t && (e = e.trim()), n && (e = Zs(e)), e;
}
const cl = {
  created(e, { modifiers: { lazy: t, trim: n, number: r } }, s) {
    e.parentNode && (e.type === "text" ? e[ls] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[ls] = e.defaultValue.replace(/\r\n?/g, `
`))), e[ct] = bn(s);
    const o = r || s.props && s.props.type === "number";
    Bt(e, t ? "change" : "input", (i) => {
      i.target.composing || e[ct]($o(e.value, n, o));
    }), (n || o) && Bt(e, "change", () => {
      e.value = $o(e.value, n, o);
    }), t || (Bt(e, "compositionstart", Bm), Bt(e, "compositionend", ll), Bt(e, "change", ll));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
    const s = t ?? "", o = e[ls];
    delete e[ls], o !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== o ? e[ct]($o(e.value, n, r)) : e.value = s;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: s, number: o } }, i) {
    if (e[ct] = bn(i), e.composing) return;
    const a = (o || e.type === "number") && !/^0\d/.test(e.value) ? Zs(e.value) : e.value, l = t ?? "";
    if (a === l)
      return;
    const c = e.getRootNode();
    (c instanceof Document || c instanceof ShadowRoot) && c.activeElement === e && e.type !== "range" && (r && t === n || s && e.value.trim() === l) || (e.value = l);
  }
}, Wm = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[ct] = bn(n), Bt(e, "change", () => {
      const r = e._modelValue, s = rr(e), o = e.checked, i = e[ct];
      if (Q(r)) {
        const a = Ui(r, s), l = a !== -1;
        if (o && !l)
          i(r.concat(s));
        else if (!o && l) {
          const c = [...r];
          c.splice(a, 1), i(c);
        }
      } else if (Yt(r)) {
        const a = new Set(r);
        o ? a.add(s) : a.delete(s), i(a);
      } else
        i(_f(e, o));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ul,
  beforeUpdate(e, t, n) {
    e[ct] = bn(n), ul(e, t, n);
  }
};
function ul(e, { value: t, oldValue: n }, r) {
  e._modelValue = t;
  let s;
  if (Q(t))
    s = Ui(t, r.props.value) > -1;
  else if (Yt(t))
    s = t.has(r.props.value);
  else {
    if (t === n) return;
    s = vt(t, _f(e, !0));
  }
  e.checked !== s && (e.checked = s);
}
const Km = {
  created(e, { value: t }, n) {
    e.checked = vt(t, n.props.value), e[ct] = bn(n), Bt(e, "change", () => {
      e[ct](rr(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, r) {
    e[ct] = bn(r), t !== n && (e.checked = vt(t, r.props.value));
  }
}, zm = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, r) {
    e._modelValue = t, Bt(e, "change", () => {
      const s = Array.prototype.filter.call(e.options, (l) => l.selected).map(
        (l) => n ? Zs(rr(l)) : rr(l)
      ), o = e.multiple, i = o ? Yt(e._modelValue) ? new Set(s) : s : s[0], a = e._pendingValue = [
        o,
        o ? Q(i) ? s.slice() : s : i
      ];
      try {
        e[ct](i);
      } finally {
        Gi(() => {
          e._pendingValue === a && (e._pendingValue = void 0);
        });
      }
    }), e[ct] = bn(r);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    fl(e, t);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[ct] = bn(n);
  },
  updated(e, { value: t }) {
    const n = e._pendingValue;
    e._pendingValue = void 0, (!n || n[0] !== e.multiple || !qm(t, n[1], n[0])) && fl(e, t);
  }
};
function qm(e, t, n) {
  if (!n || Q(e)) return vt(e, t);
  if (Yt(e)) {
    if (e.size !== t.length) return !1;
    for (const r of t)
      if (!e.has(r)) return !1;
    return !0;
  }
  return !1;
}
function fl(e, t) {
  const n = e.multiple, r = Q(t);
  if (!(n && !r && !Yt(t))) {
    for (let s = 0, o = e.options.length; s < o; s++) {
      const i = e.options[s], a = rr(i);
      if (n)
        if (r) {
          const l = typeof a;
          l === "string" || l === "number" ? i.selected = t.some((c) => String(c) === String(a)) : i.selected = Ui(t, a) > -1;
        } else
          i.selected = t.has(a);
      else if (vt(rr(i), t)) {
        e.selectedIndex !== s && (e.selectedIndex = s);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function rr(e) {
  return "_value" in e ? e._value : e.value;
}
function _f(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const m5 = {
  created(e, t, n) {
    cs(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    cs(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, r) {
    cs(e, t, n, r, "beforeUpdate");
  },
  updated(e, t, n, r) {
    cs(e, t, n, r, "updated");
  }
};
function Gm(e, t) {
  switch (e) {
    case "SELECT":
      return zm;
    case "TEXTAREA":
      return cl;
    default:
      switch (t) {
        case "checkbox":
          return Wm;
        case "radio":
          return Km;
        default:
          return cl;
      }
  }
}
function cs(e, t, n, r, s) {
  const i = Gm(
    e.tagName,
    n.props && n.props.type
  )[s];
  i && i(e, t, n, r);
}
const Ym = ["ctrl", "shift", "alt", "meta"], Jm = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => Ym.some((n) => e[`${n}Key`] && !t.includes(n))
}, g5 = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), r = t.join(".");
  return n[r] || (n[r] = ((s, ...o) => {
    for (let i = 0; i < t.length; i++) {
      const a = Jm[t[i]];
      if (a && a(s, t)) return;
    }
    return e(s, ...o);
  }));
}, Xm = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, _5 = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), r = t.join(".");
  return n[r] || (n[r] = ((s) => {
    if (!("key" in s))
      return;
    const o = en(s.key);
    if (t.some(
      (i) => i === o || Xm[i] === o
    ))
      return e(s);
  }));
}, Qm = /* @__PURE__ */ Ne({ patchProp: Nm }, mm);
let dl;
function Zm() {
  return dl || (dl = Gp(Qm));
}
const e0 = ((...e) => {
  const t = Zm().createApp(...e), { mount: n } = t;
  return t.mount = (r) => {
    const s = n0(r);
    if (!s) return;
    const o = t._component;
    !ne(o) && !o.render && !o.template && (o.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const i = n(s, !1, t0(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), i;
  }, t;
});
function t0(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function n0(e) {
  return Te(e) ? document.querySelector(e) : e;
}
/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
let bf;
const ho = (e) => bf = e, yf = (
  /* istanbul ignore next */
  Symbol()
);
function bi(e) {
  return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var Rr;
(function(e) {
  e.direct = "direct", e.patchObject = "patch object", e.patchFunction = "patch function";
})(Rr || (Rr = {}));
function r0() {
  const e = ji(!0), t = e.run(() => /* @__PURE__ */ pe({}));
  let n = [], r = [];
  const s = qi({
    install(o) {
      ho(s), s._a = o, o.provide(yf, s), o.config.globalProperties.$pinia = s, r.forEach((i) => n.push(i)), r = [];
    },
    use(o) {
      return this._a ? n.push(o) : r.push(o), this;
    },
    _p: n,
    // it's actually undefined here
    // @ts-expect-error
    _a: null,
    _e: e,
    _s: /* @__PURE__ */ new Map(),
    state: t
  });
  return s;
}
const Ef = () => {
};
function hl(e, t, n, r = Ef) {
  e.push(t);
  const s = () => {
    const o = e.indexOf(t);
    o > -1 && (e.splice(o, 1), r());
  };
  return !n && $i() && Vi(s), s;
}
function Wn(e, ...t) {
  e.slice().forEach((n) => {
    n(...t);
  });
}
const s0 = (e) => e(), pl = Symbol(), Vo = Symbol();
function yi(e, t) {
  e instanceof Map && t instanceof Map ? t.forEach((n, r) => e.set(r, n)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
  for (const n in t) {
    if (!t.hasOwnProperty(n))
      continue;
    const r = t[n], s = e[n];
    bi(s) && bi(r) && e.hasOwnProperty(n) && !/* @__PURE__ */ Pe(r) && !/* @__PURE__ */ Nt(r) ? e[n] = yi(s, r) : e[n] = r;
  }
  return e;
}
const o0 = (
  /* istanbul ignore next */
  Symbol()
);
function i0(e) {
  return !bi(e) || !e.hasOwnProperty(o0);
}
const { assign: on } = Object;
function a0(e) {
  return !!(/* @__PURE__ */ Pe(e) && e.effect);
}
function l0(e, t, n, r) {
  const { state: s, actions: o, getters: i } = t, a = n.state.value[e];
  let l;
  function c() {
    a || (n.state.value[e] = s ? s() : {});
    const u = /* @__PURE__ */ Jh(n.state.value[e]);
    return on(u, o, Object.keys(i || {}).reduce((f, m) => (f[m] = qi(Ie(() => {
      ho(n);
      const y = n._s.get(e);
      return i[m].call(y, y);
    })), f), {}));
  }
  return l = Sf(e, c, t, n, r, !0), l;
}
function Sf(e, t, n = {}, r, s, o) {
  let i;
  const a = on({ actions: {} }, n), l = { deep: !0 };
  let c, u, f = [], m = [], y;
  const O = r.state.value[e];
  !o && !O && (r.state.value[e] = {});
  let A;
  function C(F) {
    let I;
    c = u = !1, typeof F == "function" ? (F(r.state.value[e]), I = {
      type: Rr.patchFunction,
      storeId: e,
      events: y
    }) : (yi(r.state.value[e], F), I = {
      type: Rr.patchObject,
      payload: F,
      storeId: e,
      events: y
    });
    const W = A = Symbol();
    Gi().then(() => {
      A === W && (c = !0);
    }), u = !0, Wn(f, I, r.state.value[e]);
  }
  const E = o ? function() {
    const { state: I } = n, W = I ? I() : {};
    this.$patch((K) => {
      on(K, W);
    });
  } : (
    /* istanbul ignore next */
    Ef
  );
  function S() {
    i.stop(), f = [], m = [], r._s.delete(e);
  }
  const w = (F, I = "") => {
    if (pl in F)
      return F[Vo] = I, F;
    const W = function() {
      ho(r);
      const K = Array.from(arguments), M = [], Y = [];
      function ae(Z) {
        M.push(Z);
      }
      function Re(Z) {
        Y.push(Z);
      }
      Wn(m, {
        args: K,
        name: W[Vo],
        store: L,
        after: ae,
        onError: Re
      });
      let ee;
      try {
        ee = F.apply(this && this.$id === e ? this : L, K);
      } catch (Z) {
        throw Wn(Y, Z), Z;
      }
      return ee instanceof Promise ? ee.then((Z) => (Wn(M, Z), Z)).catch((Z) => (Wn(Y, Z), Promise.reject(Z))) : (Wn(M, ee), ee);
    };
    return W[pl] = !0, W[Vo] = I, W;
  }, g = {
    _p: r,
    // _s: scope,
    $id: e,
    $onAction: hl.bind(null, m),
    $patch: C,
    $reset: E,
    $subscribe(F, I = {}) {
      const W = hl(f, F, I.detached, () => K()), K = i.run(() => pn(() => r.state.value[e], (M) => {
        (I.flush === "sync" ? u : c) && F({
          storeId: e,
          type: Rr.direct,
          events: y
        }, M);
      }, on({}, l, I)));
      return W;
    },
    $dispose: S
  }, L = /* @__PURE__ */ Yr(g);
  r._s.set(e, L);
  const T = (r._a && r._a.runWithContext || s0)(() => r._e.run(() => (i = ji()).run(() => t({ action: w }))));
  for (const F in T) {
    const I = T[F];
    if (/* @__PURE__ */ Pe(I) && !a0(I) || /* @__PURE__ */ Nt(I))
      o || (O && i0(I) && (/* @__PURE__ */ Pe(I) ? I.value = O[F] : yi(I, O[F])), r.state.value[e][F] = I);
    else if (typeof I == "function") {
      const W = w(I, F);
      T[F] = W, a.actions[F] = I;
    }
  }
  return on(L, T), on(/* @__PURE__ */ ue(L), T), Object.defineProperty(L, "$state", {
    get: () => r.state.value[e],
    set: (F) => {
      C((I) => {
        on(I, F);
      });
    }
  }), r._p.forEach((F) => {
    on(L, i.run(() => F({
      store: L,
      app: r._a,
      pinia: r,
      options: a
    })));
  }), O && o && n.hydrate && n.hydrate(L.$state, O), c = !0, u = !0, L;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function wf(e, t, n) {
  let r, s;
  const o = typeof t == "function";
  typeof e == "string" ? (r = e, s = o ? n : t) : (s = e, r = e.id);
  function i(a, l) {
    const c = ap();
    return a = // in test mode, ignore the argument provided as we can always retrieve a
    // pinia instance with getActivePinia()
    a || (c ? wt(yf, null) : null), a && ho(a), a = bf, a._s.has(r) || (o ? Sf(r, t, s, a) : l0(r, s, a)), a._s.get(r);
  }
  return i.$id = r, i;
}
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
const c0 = () => {
}, $s = Array.isArray;
function ml(e, t) {
  return (e.aliasOf || e) === (t.aliasOf || t);
}
function u0(e, t) {
  if (Object.keys(e).length !== Object.keys(t).length) return !1;
  for (var n in e) if (!f0(e[n], t[n])) return !1;
  return !0;
}
function f0(e, t) {
  return $s(e) ? gl(e, t) : $s(t) ? gl(t, e) : (e == null ? void 0 : e.valueOf()) === (t == null ? void 0 : t.valueOf());
}
function gl(e, t) {
  return $s(t) ? e.length === t.length && e.every((n, r) => n === t[r]) : e.length === 1 && e[0] === t;
}
const po = Symbol(""), ra = Symbol("");
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
function _l(e) {
  const t = wt(po), n = wt(ra), r = Ie(() => {
    const l = Ar(e.to);
    return t.resolve(l);
  }), s = Ie(() => {
    const { matched: l } = r.value, { length: c } = l, u = l[c - 1], f = n.matched;
    if (!u || !f.length) return -1;
    const m = f.findIndex(ml.bind(null, u));
    if (m > -1) return m;
    const y = bl(l[c - 2]);
    return c > 1 && bl(u) === y && f[f.length - 1].path !== y ? f.findIndex(ml.bind(null, l[c - 2])) : m;
  }), o = Ie(() => s.value > -1 && g0(n.params, r.value.params)), i = Ie(() => s.value > -1 && s.value === n.matched.length - 1 && u0(n.params, r.value.params));
  function a(l = {}) {
    if (m0(l)) {
      const c = t[Ar(e.replace) ? "replace" : "push"](Ar(e.to)).catch(c0);
      return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => c), c;
    }
    return Promise.resolve();
  }
  return {
    route: r,
    href: Ie(() => r.value.href),
    isActive: o,
    isExactActive: i,
    navigate: a
  };
}
function d0(e) {
  return e.length === 1 ? e[0] : e;
}
const h0 = /* @__PURE__ */ Hn({
  name: "RouterLink",
  compatConfig: { MODE: 3 },
  props: {
    to: {
      type: [String, Object],
      required: !0
    },
    replace: Boolean,
    activeClass: String,
    exactActiveClass: String,
    custom: Boolean,
    ariaCurrentValue: {
      type: String,
      default: "page"
    },
    viewTransition: Boolean
  },
  useLink: _l,
  setup(e, { slots: t }) {
    const n = /* @__PURE__ */ Yr(_l(e)), { options: r } = wt(po), s = Ie(() => ({
      [yl(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
      [yl(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
    }));
    return () => {
      const o = t.default && d0(t.default(n));
      return e.custom ? o : _n("a", {
        "aria-current": n.isExactActive ? e.ariaCurrentValue : null,
        href: n.href,
        onClick: n.navigate,
        class: s.value
      }, o);
    };
  }
}), p0 = h0;
function m0(e) {
  if (!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) && !e.defaultPrevented && !(e.button !== void 0 && e.button !== 0)) {
    if (e.currentTarget && e.currentTarget.getAttribute) {
      const t = e.currentTarget.getAttribute("target");
      if (/\b_blank\b/i.test(t)) return;
    }
    return e.preventDefault && e.preventDefault(), !0;
  }
}
function g0(e, t) {
  for (const n in t) {
    const r = t[n], s = e[n];
    if (typeof r == "string") {
      if (r !== s) return !1;
    } else if (!$s(s) || s.length !== r.length || r.some((o, i) => o.valueOf() !== s[i].valueOf())) return !1;
  }
  return !0;
}
function bl(e) {
  return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
const yl = (e, t, n) => e ?? t ?? n;
function b5() {
  return wt(po);
}
function y5(e) {
  return wt(ra);
}
const _0 = ["stroke-width"], b0 = ["d"], El = /* @__PURE__ */ Hn({
  __name: "Icon",
  props: {
    name: {},
    size: { default: "md" },
    strokeWidth: { default: 1.5 }
  },
  setup(e) {
    const t = e, n = {
      // Actions
      play: "M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z",
      refresh: "M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99",
      edit: "M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10",
      trash: "M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0",
      plus: "M12 4.5v15m7.5-7.5h-15",
      search: "M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z",
      more: "M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z",
      // Status & Info
      chart: "M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z",
      clock: "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z",
      link: "M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244",
      sync: "M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3",
      // Navigation
      chevronDown: "M19.5 8.25l-7.5 7.5-7.5-7.5",
      chevronRight: "M8.25 4.5l7.5 7.5-7.5 7.5",
      chevronLeft: "M15.75 19.5L8.25 12l7.5-7.5",
      // UI Elements
      check: "M4.5 12.75l6 6 9-13.5",
      x: "M6 18L18 6M6 6l12 12",
      eye: "M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178zM15 12a3 3 0 11-6 0 3 3 0 016 0z",
      eyeOff: "M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88",
      cog: "M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
      grid: "M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z",
      chat: "M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z",
      lightbulb: "M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18",
      // Navigation & Arrows
      arrowRight: "M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3",
      arrowLeft: "M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18",
      arrowUp: "M5 10l7-7m0 0l7 7m-7-7v18",
      arrowDown: "M19 14l-7 7m0 0l-7-7m7 7V3",
      arrowsUpDown: "M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5",
      chevronUp: "M5 15l7-7 7 7",
      externalLink: "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14",
      // Status & Indicators
      checkCircle: "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      xCircle: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z",
      exclamationCircle: "M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z",
      exclamationTriangle: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
      // Awards
      trophy: "M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-4.5A3.375 3.375 0 0012.75 11.25h-1.5A3.375 3.375 0 008.25 14.25v4.5m8.25-12V6.75a.75.75 0 00-.75-.75h-1.5a.75.75 0 00-.75.75v1.5m0 0V9a.75.75 0 01-.75.75H9.75A.75.75 0 019 9V8.25m0 0V6.75a.75.75 0 00-.75-.75h-1.5a.75.75 0 00-.75.75v1.5m12 0h.008v.008h-.008V8.25zm-12 0h.008v.008H5.25V8.25z",
      infoCircle: "M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z",
      questionCircle: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      // User & Account
      user: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z",
      userCircle: "M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      userPlus: "M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z",
      users: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      // Files & Documents
      document: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
      clipboard: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
      copy: "M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z",
      inbox: "M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4",
      // Actions
      download: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4",
      upload: "M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5",
      filter: "M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z",
      globe: "M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418",
      sort: "M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9",
      // Security
      key: "M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z",
      lock: "M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z",
      shield: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z",
      // UI Elements
      menu: "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5",
      calendar: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5",
      home: "M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25",
      terminal: "M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z",
      gift: "M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z",
      creditCard: "M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z",
      mail: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75",
      // Data & Analytics
      chartBar: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
      trendingUp: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
      database: "M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125",
      cube: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
      // Notification
      bell: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
      // Misc
      bolt: "M13 10V3L4 14h7v7l9-11h-7z",
      sparkles: "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z",
      cloud: "M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z",
      server: "M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z",
      sun: "M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z",
      moon: "M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z",
      book: "M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25",
      dollar: "M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      ban: "M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636",
      login: "M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9",
      swap: "M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5",
      beaker: "M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5",
      cpu: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z",
      chatBubble: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z",
      calculator: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z",
      fire: "M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z",
      badge: "M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z",
      brain: "M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m0 0l-2.69 2.689c-1.232 1.232-.65 3.318 1.067 3.611A48.309 48.309 0 0012 21c2.773 0 5.491-.235 8.135-.687 1.718-.293 2.3-2.379 1.067-3.61L19.8 15.3M12 8.25a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm0 0v3m-3-1.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm0 0h6m-3 4.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"
    }, r = Ie(() => n[t.name]), s = Ie(() => ({
      xs: "h-3 w-3",
      sm: "h-4 w-4",
      md: "h-5 w-5",
      lg: "h-6 w-6",
      xl: "h-8 w-8"
    })[t.size]);
    return (o, i) => (Ht(), yr("svg", {
      class: fn(s.value),
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      "stroke-width": e.strokeWidth
    }, [
      yt("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        d: r.value
      }, null, 8, b0)
    ], 10, _0));
  }
});
/*!
  * shared v11.4.25
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const Vs = typeof window < "u", Sn = (e, t = !1) => t ? Symbol.for(e) : Symbol(e), y0 = (e, t, n) => E0({ l: e, k: t, s: n }), E0 = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), Me = (e) => typeof e == "number" && isFinite(e), vf = (e) => oa(e) === "[object Date]", Fn = (e) => oa(e) === "[object RegExp]", sa = (e) => Se(e) && Object.keys(e).length === 0, xe = Object.assign, S0 = Object.create, ye = (e = null) => S0(e);
let Sl;
const dn = () => Sl || (Sl = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : ye()), w0 = Object.prototype.hasOwnProperty;
function Et(e, t) {
  return w0.call(e, t);
}
function He(e, t) {
  const n = e[t];
  return Et(e, t) ? n : void 0;
}
function Af(e) {
  return Et(Object.prototype, e);
}
const Oe = Array.isArray, ve = (e) => typeof e == "function", G = (e) => typeof e == "string", Ee = (e) => typeof e == "boolean", fe = (e) => e !== null && typeof e == "object", v0 = (e) => fe(e) && ve(e.then) && ve(e.catch), Of = Object.prototype.toString, oa = (e) => Of.call(e), Se = (e) => oa(e) === "[object Object]", Tf = (e) => e == null ? "" : Oe(e) || Se(e) && e.toString === Of ? JSON.stringify(e, null, 2) : String(e);
function ia(e, t = "") {
  return e.reduce((n, r, s) => s === 0 ? n + r : n + t + r, "");
}
function A0(e, t) {
  typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
}
function Ei(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function O0(e) {
  return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const T0 = /^javascript:/i, R0 = /^(?:href|xlink:href|src|action|formaction)$/i, Rf = /&#(?:x([0-9a-f]+)|(\d+));?/gi, C0 = /&(?:Tab|NewLine);/g, P0 = /&colon;?/gi, L0 = /[\u0000-\u0020\u007f-\u009f]/g, I0 = /^on\w/i, x0 = /^srcdoc$/i, N0 = /^(?:base|animate|set|script|plaintext)$/i, k0 = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, Ho = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, Bo = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, us = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function Cf(e, t, n) {
  const r = t || n;
  if (!r)
    return e;
  const s = Number.parseInt(r, t ? 16 : 10);
  return s <= 127 ? String.fromCharCode(s) : e;
}
function Pf(e) {
  const t = e.replace(Rf, Cf).replace(C0, "").replace(P0, ":").replace(L0, "");
  return T0.test(t);
}
function M0(e) {
  const t = /url\s*\(/gi;
  let n = "", r = 0, s;
  for (; (s = t.exec(e)) !== null; ) {
    const o = s.index, i = t.lastIndex - 1;
    let a = i + 1, l = 1, c = null;
    for (; a < e.length; a++) {
      const m = e[a];
      if (c) {
        m === c && (c = null);
        continue;
      }
      if (m === '"' || m === "'")
        c = m;
      else if (m === "(")
        l++;
      else if (m === ")" && (l--, l === 0))
        break;
    }
    if (l !== 0)
      break;
    const u = e.slice(i + 1, a).trim(), f = u.startsWith('"') && u.endsWith('"') || u.startsWith("'") && u.endsWith("'") ? u.slice(1, -1).trim() : u;
    n += e.slice(r, o), n += Pf(f) ? "url(about:blank)" : e.slice(o, a + 1), r = a + 1;
  }
  return n + e.slice(r);
}
function D0(e, t) {
  if (R0.test(e) && Pf(t))
    return "about:blank";
  const n = e.toLowerCase() === "style" ? M0(t) : t;
  return O0(n);
}
function Cn(e) {
  return e.replace(/</g, "&lt;");
}
function F0(e, t, n, r) {
  let s = e;
  if (I0.test(e) ? (r.eventHandler = !0, s = `&#111;n${e.slice(2)}`) : x0.test(e) && (r.srcdoc = !0, s = `&#115;${e.slice(1)}`), t === void 0)
    return s;
  const o = n || "";
  return `${s}=${o}${D0(e, t)}${o}`;
}
const kt = 0, wl = 1, U0 = 2, j0 = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, $0 = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, V0 = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, H0 = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, B0 = /^(?:foreignobject|desc|title)$/, W0 = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, Lf = /^(?:mi|mo|mn|ms|mtext)$/, K0 = /^(?:text\/html|application\/xhtml\+xml)$/i;
function Si(e) {
  return e.replace(/[A-Z]+/g, (t) => t.toLowerCase());
}
function z0(e, t) {
  return !!e && e.namespace !== kt && (!e.integration || Lf.test(e.name) && (t === "mglyph" || t === "malignmark")) && !(e.name === "annotation-xml" && t === "svg");
}
function q0(e, t) {
  return $0.test(e) || e === "font" && (t.has("color") || t.has("face") || t.has("size"));
}
function aa(e, t, n) {
  let r = "";
  for (let s = e.length - 1; s >= t; s--) {
    const o = e[s];
    o.namespace === kt && o.name === "form" ? n[o.part] = Cn(n[o.part]) : r += `</${o.name}>`;
  }
  return e.length = t, r;
}
function If(e, t) {
  let n = e.length;
  for (; n > 0 && e[n - 1].namespace !== kt && !e[n - 1].integration; )
    n--;
  return aa(e, n, t);
}
function G0(e, t, n, r, s) {
  const o = t.length + 1;
  let i = "";
  const a = e[e.length - 1];
  if (z0(a, n)) {
    if (!q0(n, r))
      return s || e.push({
        name: n,
        namespace: a.namespace,
        integration: a.namespace === wl ? B0.test(n) : Lf.test(n) || n === "annotation-xml" && K0.test((r.get("encoding") || "").replace(Rf, Cf)),
        part: o
      }), i;
    i = If(e, t);
  }
  if (V0.test(n))
    for (let l = e.length - 1; l >= 0; l--) {
      const c = e[l];
      if (c.namespace === kt ? H0.test(c.name) : c.integration)
        break;
      if (c.namespace === kt && c.name === "p") {
        i += aa(e, l, t);
        break;
      }
    }
  if (!W0.test(n))
    return n === "svg" || n === "math" ? s || e.push({
      name: n,
      namespace: n === "svg" ? wl : U0,
      integration: !1,
      part: o
    }) : j0.test(n) || e.push({ name: n, namespace: kt, integration: !1, part: o }), i;
}
function Y0(e, t, n) {
  let r = "";
  (n === "p" || n === "br") && (r = If(e, t));
  let s = e.length - 1;
  for (; s >= 0 && e[s].namespace !== kt && e[s].name !== n; )
    s--;
  if (!(s >= 0 && e[s].namespace !== kt)) for (; s >= 0 && !(e[s].namespace === kt && e[s].name === n); )
    s--;
  return s < 0 ? n === "br" || n === "p" ? r : void 0 : (r += aa(e, s + 1, t), e.length = s, r);
}
function xf(e, t, n) {
  Ho.lastIndex = t;
  const r = Ho.exec(e);
  if (!r)
    return;
  const [, s, o] = r;
  let i = r[0];
  const a = /* @__PURE__ */ new Map();
  let l;
  for (Bo.lastIndex = Ho.lastIndex; l = Bo.exec(e); ) {
    const [c, u, f, m, y, O, A, C] = l;
    if (f) {
      const E = Bo.lastIndex;
      return [
        s ? e.slice(t, E) : i + c,
        o,
        E,
        !s && u.endsWith("/"),
        a
      ];
    }
    if (y && !A)
      break;
    if (!s) {
      const E = y ? O : C, S = Si(m);
      a.has(S) || a.set(S, E || ""), i += u + F0(m, E, y, n);
    }
  }
  return [i, o, -1, !1, a];
}
function J0(e, t, n) {
  for (let r = e.indexOf("</", t); r !== -1; r = e.indexOf("</", r + 2)) {
    const s = xf(e, r, {});
    if (s && s[1].toLowerCase() === n.toLowerCase())
      return s[2] === -1 ? -1 : r;
  }
  return -1;
}
function X0(e) {
  const t = {}, n = [], r = [];
  let s = 0, o;
  for (; (o = e.indexOf("<", s)) !== -1; ) {
    n.push(e.slice(s, o)), s = o + 1;
    const i = xf(e, o, t);
    if (i) {
      const [a, l, c, u, f] = i;
      if (c === -1) {
        t.unclosed = !0, n.push(Cn(e.slice(o))), s = e.length;
        break;
      }
      if (s = c, a[1] === "/") {
        const m = Y0(r, n, Si(l));
        m === void 0 ? t.closed = !0 : (m && (t.closed = !0), n.push(m + a));
      } else if (N0.test(l))
        t.element = !0, n.push(Cn(a));
      else {
        let m = "";
        if (k0.test(l)) {
          const O = J0(e, c, l);
          if (O === -1) {
            t.unclosed = !0, n.push(Cn(a));
            continue;
          }
          m = Cn(e.slice(c, O)), s = O;
        }
        const y = G0(r, n, Si(l), f, u);
        y === void 0 ? (t.closed = !0, n.push(Cn(a) + m)) : n.push(y, a + m);
      }
      continue;
    }
    if (us.lastIndex = o, us.test(e)) {
      n.push(e.slice(o, us.lastIndex)), s = us.lastIndex;
      continue;
    }
    e.startsWith("<!--", o) && (t.unclosed = !0), n.push("&lt;");
  }
  n.push(e.slice(s));
  for (let i = r.length - 1; i >= 0; i--) {
    const a = r[i];
    t.closed = !0, a.namespace === kt && a.name === "form" ? n[a.part] = Cn(n[a.part]) : n.push(`</${a.name}>`);
  }
  return n.join("");
}
const vl = (e) => !fe(e) || Oe(e);
function Es(e, t) {
  if (vl(e) || vl(t) || t === Object.prototype)
    throw new Error("Invalid value");
  const n = [{ src: e, des: t }];
  for (; n.length; ) {
    const { src: r, des: s } = n.pop();
    Object.keys(r).forEach((o) => {
      if (o === "__proto__")
        return;
      const i = r[o];
      if (Oe(i)) {
        const a = [];
        a.length = i.length, s[o] = a, n.push({ src: i, des: a });
      } else fe(i) ? ((!fe(s[o]) || Oe(s[o])) && (s[o] = ye()), n.push({ src: i, des: s[o] })) : s[o] = i;
    });
  }
}
/*!
  * message-compiler v11.4.25
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function Q0(e, t, n) {
  return { line: e, column: t, offset: n };
}
function wi(e, t, n) {
  return { start: e, end: t };
}
const me = {
  // tokenizer error codes
  EXPECTED_TOKEN: 1,
  INVALID_TOKEN_IN_PLACEHOLDER: 2,
  UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER: 3,
  UNKNOWN_ESCAPE_SEQUENCE: 4,
  INVALID_UNICODE_ESCAPE_SEQUENCE: 5,
  UNBALANCED_CLOSING_BRACE: 6,
  UNTERMINATED_CLOSING_BRACE: 7,
  EMPTY_PLACEHOLDER: 8,
  NOT_ALLOW_NEST_PLACEHOLDER: 9,
  INVALID_LINKED_FORMAT: 10,
  // parser error codes
  MUST_HAVE_MESSAGES_IN_PLURAL: 11,
  UNEXPECTED_EMPTY_LINKED_MODIFIER: 12,
  UNEXPECTED_EMPTY_LINKED_KEY: 13,
  UNEXPECTED_LEXICAL_ANALYSIS: 14
}, Z0 = 17;
function mo(e, t, n = {}) {
  const { domain: r, messages: s, args: o } = n, i = e, a = new SyntaxError(String(i));
  return a.code = e, t && (a.location = t), a.domain = r, a;
}
function eg(e) {
  throw e;
}
const Tt = " ", tg = "\r", qe = `
`, ng = "\u2028", rg = "\u2029";
function sg(e) {
  const t = e;
  let n = 0, r = 1, s = 1, o = 0;
  const i = (T) => t[T] === tg && t[T + 1] === qe, a = (T) => t[T] === qe, l = (T) => t[T] === rg, c = (T) => t[T] === ng, u = (T) => i(T) || a(T) || l(T) || c(T), f = () => n, m = () => r, y = () => s, O = () => o, A = (T) => i(T) || l(T) || c(T) ? qe : t[T], C = () => A(n), E = () => A(n + o);
  function S() {
    return o = 0, u(n) && (r++, s = 0), i(n) && n++, n++, s++, t[n];
  }
  function w() {
    return i(n + o) && o++, o++, t[n + o];
  }
  function g() {
    n = 0, r = 1, s = 1, o = 0;
  }
  function L(T = 0) {
    o = T;
  }
  function x() {
    const T = n + o;
    for (; T !== n; )
      S();
    o = 0;
  }
  return {
    index: f,
    line: m,
    column: y,
    peekOffset: O,
    charAt: A,
    currentChar: C,
    currentPeek: E,
    next: S,
    peek: w,
    reset: g,
    resetPeek: L,
    skipToPeek: x
  };
}
const Ft = void 0, Al = "	", Ol = "'", og = "tokenizer";
function ig(e, t = {}) {
  const n = t.location !== !1, r = sg(e), s = () => r.index(), o = () => Q0(r.line(), r.column(), r.index()), i = o(), a = s(), l = {
    currentType: 13,
    offset: a,
    startLoc: i,
    endLoc: i,
    lastType: 13,
    lastOffset: a,
    lastStartLoc: i,
    lastEndLoc: i,
    braceNest: 0,
    inLinked: !1,
    text: ""
  }, c = () => l, { onError: u } = t;
  function f(d, p, v, ...j) {
    const V = c();
    if (p.column += v, p.offset += v, u) {
      const $ = n ? wi(V.startLoc, p) : null, z = mo(d, $, {
        domain: og,
        args: j
      });
      u(z);
    }
  }
  function m(d, p, v) {
    d.endLoc = o(), d.currentType = p;
    const j = { type: p };
    return n && (j.loc = wi(d.startLoc, d.endLoc)), v != null && (j.value = v), j;
  }
  const y = (d) => m(
    d,
    13
    /* TokenTypes.EOF */
  );
  function O(d, p) {
    return d.currentChar() === p ? (d.next(), p) : (f(me.EXPECTED_TOKEN, o(), 0, p), "");
  }
  function A(d) {
    let p = "";
    for (; d.currentPeek() === Tt || d.currentPeek() === qe; )
      p += d.currentPeek(), d.peek();
    return p;
  }
  function C(d) {
    const p = A(d);
    return d.skipToPeek(), p;
  }
  function E(d) {
    if (d === Ft)
      return !1;
    const p = d.charCodeAt(0);
    return p >= 97 && p <= 122 || // a-z
    p >= 65 && p <= 90 || // A-Z
    p === 95;
  }
  function S(d) {
    if (d === Ft)
      return !1;
    const p = d.charCodeAt(0);
    return p >= 48 && p <= 57;
  }
  function w(d, p) {
    const { currentType: v } = p;
    if (v !== 2)
      return !1;
    A(d);
    const j = E(d.currentPeek());
    return d.resetPeek(), j;
  }
  function g(d, p) {
    const { currentType: v } = p;
    if (v !== 2)
      return !1;
    A(d);
    const j = d.currentPeek() === "-" ? d.peek() : d.currentPeek(), V = S(j);
    return d.resetPeek(), V;
  }
  function L(d, p) {
    const { currentType: v } = p;
    if (v !== 2)
      return !1;
    A(d);
    const j = d.currentPeek() === Ol;
    return d.resetPeek(), j;
  }
  function x(d, p) {
    const { currentType: v } = p;
    if (v !== 7)
      return !1;
    A(d);
    const j = d.currentPeek() === ".";
    return d.resetPeek(), j;
  }
  function T(d, p) {
    const { currentType: v } = p;
    if (v !== 8)
      return !1;
    A(d);
    const j = E(d.currentPeek());
    return d.resetPeek(), j;
  }
  function F(d, p) {
    const { currentType: v } = p;
    if (!(v === 7 || v === 11))
      return !1;
    A(d);
    const j = d.currentPeek() === ":";
    return d.resetPeek(), j;
  }
  function I(d, p) {
    const { currentType: v } = p;
    if (v !== 9)
      return !1;
    const j = () => {
      const $ = d.currentPeek();
      return $ === "{" ? E(d.peek()) : $ === "@" || $ === "|" || $ === ":" || $ === "." || $ === Tt || !$ ? !1 : $ === qe ? (d.peek(), j()) : K(d, !1);
    }, V = j();
    return d.resetPeek(), V;
  }
  function W(d) {
    A(d);
    const p = d.currentPeek() === "|";
    return d.resetPeek(), p;
  }
  function K(d, p = !0) {
    const v = (V = !1, $ = "") => {
      const z = d.currentPeek();
      return z === "{" || z === "@" || !z ? V : z === "|" ? !($ === Tt || $ === qe) : z === Tt ? (d.peek(), v(!0, Tt)) : z === qe ? (d.peek(), v(!0, qe)) : !0;
    }, j = v();
    return p && d.resetPeek(), j;
  }
  function M(d, p) {
    const v = d.currentChar();
    return v === Ft ? Ft : p(v) ? (d.next(), v) : null;
  }
  function Y(d) {
    const p = d.charCodeAt(0);
    return p >= 97 && p <= 122 || // a-z
    p >= 65 && p <= 90 || // A-Z
    p >= 48 && p <= 57 || // 0-9
    p === 95 || // _
    p === 36;
  }
  function ae(d) {
    return M(d, Y);
  }
  function Re(d) {
    const p = d.charCodeAt(0);
    return p >= 97 && p <= 122 || // a-z
    p >= 65 && p <= 90 || // A-Z
    p >= 48 && p <= 57 || // 0-9
    p === 95 || // _
    p === 36 || // $
    p === 45;
  }
  function ee(d) {
    return M(d, Re);
  }
  function Z(d) {
    const p = d.charCodeAt(0);
    return p >= 48 && p <= 57;
  }
  function ie(d) {
    return M(d, Z);
  }
  function be(d) {
    const p = d.charCodeAt(0);
    return p >= 48 && p <= 57 || // 0-9
    p >= 65 && p <= 70 || // A-F
    p >= 97 && p <= 102;
  }
  function q(d) {
    return M(d, be);
  }
  function X(d) {
    let p = "", v = "";
    for (; p = ie(d); )
      v += p;
    return v;
  }
  function oe(d) {
    let p = "";
    for (; ; ) {
      const v = d.currentChar();
      if (v === "\\") {
        const j = d.peek();
        j === "{" || j === "}" || j === "@" || j === "|" || j === "\\" ? (p += v + j, d.next(), d.next()) : (d.resetPeek(), p += v, d.next());
      } else {
        if (v === "{" || v === "}" || v === "@" || v === "|" || !v)
          break;
        if (v === Tt || v === qe)
          if (K(d))
            p += v, d.next();
          else {
            if (W(d))
              break;
            p += v, d.next();
          }
        else
          p += v, d.next();
      }
    }
    return p;
  }
  function ce(d) {
    C(d);
    let p = "", v = "";
    for (; p = ee(d); )
      v += p;
    const j = d.currentChar();
    if (j && j !== "}" && j !== Ft && j !== Tt && j !== qe && j !== "　") {
      const V = se(d);
      return f(me.INVALID_TOKEN_IN_PLACEHOLDER, o(), 0, v + V), v + V;
    }
    return d.currentChar() === Ft && f(me.UNTERMINATED_CLOSING_BRACE, o(), 0), v;
  }
  function le(d) {
    C(d);
    let p = "";
    return d.currentChar() === "-" ? (d.next(), p += `-${X(d)}`) : p += X(d), d.currentChar() === Ft && f(me.UNTERMINATED_CLOSING_BRACE, o(), 0), p;
  }
  function De(d) {
    return d !== Ol && d !== qe;
  }
  function Fe(d) {
    C(d), O(d, "'");
    let p = "", v = "";
    for (; p = M(d, De); )
      p === "\\" ? v += Qe(d) : v += p;
    const j = d.currentChar();
    return j === qe || j === Ft ? (f(me.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, o(), 0), j === qe && (d.next(), O(d, "'")), v) : (O(d, "'"), v);
  }
  function Qe(d) {
    const p = d.currentChar();
    switch (p) {
      case "\\":
      case "'":
        return d.next(), `\\${p}`;
      case "u":
        return st(d, p, 4);
      case "U":
        return st(d, p, 6);
      default:
        return f(me.UNKNOWN_ESCAPE_SEQUENCE, o(), 0, p), "";
    }
  }
  function st(d, p, v) {
    O(d, p);
    let j = "";
    for (let V = 0; V < v; V++) {
      const $ = q(d);
      if (!$) {
        f(me.INVALID_UNICODE_ESCAPE_SEQUENCE, o(), 0, `\\${p}${j}${d.currentChar()}`);
        break;
      }
      j += $;
    }
    return `\\${p}${j}`;
  }
  function ot(d) {
    return d !== "{" && d !== "}" && d !== Tt && d !== qe;
  }
  function se(d) {
    C(d);
    let p = "", v = "";
    for (; p = M(d, ot); )
      v += p;
    return v;
  }
  function Ue(d) {
    let p = "", v = "";
    for (; p = ae(d); )
      v += p;
    return v;
  }
  function _(d) {
    return !(d === "{" || d === "@" || d === "|" || d === "(" || d === ")" || d === Tt || d === Al || d === qe);
  }
  function b(d) {
    for (; d.currentChar() === Al; )
      d.next();
    let p = "", v;
    for (; (v = d.currentChar()) && _(v); )
      p += v, d.next();
    return p;
  }
  function R(d) {
    C(d);
    const p = O(
      d,
      "|"
      /* TokenChars.Pipe */
    );
    return C(d), p;
  }
  function U(d, p) {
    let v = null;
    switch (d.currentChar()) {
      case "{":
        return p.braceNest >= 1 && f(me.NOT_ALLOW_NEST_PLACEHOLDER, o(), 0), d.next(), v = m(
          p,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), C(d), p.braceNest++, v;
      case "}":
        return p.braceNest > 0 && p.currentType === 2 && f(me.EMPTY_PLACEHOLDER, o(), 0), d.next(), v = m(
          p,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), p.braceNest--, p.braceNest > 0 && C(d), p.inLinked && p.braceNest === 0 && (p.inLinked = !1), v;
      case "@":
        return p.braceNest > 0 && f(me.UNTERMINATED_CLOSING_BRACE, o(), 0), v = N(d, p) || y(p), p.braceNest = 0, v;
      default: {
        let V = !0, $ = !0, z = !0;
        if (W(d))
          return p.braceNest > 0 && f(me.UNTERMINATED_CLOSING_BRACE, o(), 0), v = m(p, 1, R(d)), p.braceNest = 0, p.inLinked = !1, v;
        if (p.braceNest > 0 && (p.currentType === 4 || p.currentType === 5 || p.currentType === 6))
          return f(me.UNTERMINATED_CLOSING_BRACE, o(), 0), p.braceNest = 0, D(d, p);
        if (V = w(d, p))
          return v = m(p, 4, ce(d)), C(d), v;
        if ($ = g(d, p))
          return v = m(p, 5, le(d)), C(d), v;
        if (z = L(d, p))
          return v = m(p, 6, Fe(d)), C(d), v;
        if (!V && !$ && !z)
          return v = m(p, 12, se(d)), f(me.INVALID_TOKEN_IN_PLACEHOLDER, o(), 0, v.value), C(d), v;
        break;
      }
    }
    return v;
  }
  function N(d, p) {
    const { currentType: v } = p;
    let j = null;
    const V = d.currentChar();
    switch ((v === 7 || v === 8 || v === 11 || v === 9) && (V === qe || V === Tt) && f(me.INVALID_LINKED_FORMAT, o(), 0), V) {
      case "@":
        return d.next(), j = m(
          p,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), p.inLinked = !0, j;
      case ".":
        return C(d), d.next(), m(
          p,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return C(d), d.next(), m(
          p,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return W(d) ? (j = m(p, 1, R(d)), p.braceNest = 0, p.inLinked = !1, j) : x(d, p) || F(d, p) ? (C(d), N(d, p)) : T(d, p) ? (C(d), m(p, 11, Ue(d))) : I(d, p) ? (C(d), V === "{" ? U(d, p) || j : m(p, 10, b(d))) : (v === 7 && f(me.INVALID_LINKED_FORMAT, o(), 0), p.braceNest = 0, p.inLinked = !1, D(d, p));
    }
  }
  function D(d, p) {
    let v = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (p.braceNest > 0)
      return U(d, p) || y(p);
    if (p.inLinked)
      return N(d, p) || y(p);
    switch (d.currentChar()) {
      case "{":
        return U(d, p) || y(p);
      case "}":
        return f(me.UNBALANCED_CLOSING_BRACE, o(), 0), d.next(), m(
          p,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return N(d, p) || y(p);
      default: {
        if (W(d))
          return v = m(p, 1, R(d)), p.braceNest = 0, p.inLinked = !1, v;
        if (K(d))
          return m(p, 0, oe(d));
        break;
      }
    }
    return v;
  }
  function H() {
    const { currentType: d, offset: p, startLoc: v, endLoc: j } = l;
    return l.lastType = d, l.lastOffset = p, l.lastStartLoc = v, l.lastEndLoc = j, l.offset = s(), l.startLoc = o(), r.currentChar() === Ft ? m(
      l,
      13
      /* TokenTypes.EOF */
    ) : D(r, l);
  }
  return {
    nextToken: H,
    currentOffset: s,
    currentPosition: o,
    context: c
  };
}
const ag = "parser", lg = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, cg = /\\([\\@{}|])/g;
function ug(e, t) {
  return t;
}
function fg(e, t, n) {
  switch (e) {
    case "\\\\":
      return "\\";
    // eslint-disable-next-line no-useless-escape
    case "\\'":
      return "'";
    default: {
      const r = parseInt(t || n, 16);
      return r <= 55295 || r >= 57344 ? String.fromCodePoint(r) : "�";
    }
  }
}
function dg(e = {}) {
  const t = e.location !== !1, { onError: n } = e;
  function r(E, S, w, g, ...L) {
    const x = E.currentPosition();
    if (x.offset += g, x.column += g, n) {
      const T = t ? wi(w, x) : null, F = mo(S, T, {
        domain: ag,
        args: L
      });
      n(F);
    }
  }
  function s(E, S, w) {
    const g = { type: E };
    return t && (g.start = S, g.end = S, g.loc = { start: w, end: w }), g;
  }
  function o(E, S, w, g) {
    t && (E.end = S, E.loc && (E.loc.end = w));
  }
  function i(E, S) {
    const w = E.context(), g = s(3, w.offset, w.startLoc);
    return g.value = S.replace(cg, ug), o(g, E.currentOffset(), E.currentPosition()), g;
  }
  function a(E, S) {
    const w = E.context(), { lastOffset: g, lastStartLoc: L } = w, x = s(5, g, L);
    return x.index = parseInt(S, 10), E.nextToken(), o(x, E.currentOffset(), E.currentPosition()), x;
  }
  function l(E, S) {
    const w = E.context(), { lastOffset: g, lastStartLoc: L } = w, x = s(4, g, L);
    return x.key = S, E.nextToken(), o(x, E.currentOffset(), E.currentPosition()), x;
  }
  function c(E, S) {
    const w = E.context(), { lastOffset: g, lastStartLoc: L } = w, x = s(9, g, L);
    return x.value = S.replace(lg, fg), E.nextToken(), o(x, E.currentOffset(), E.currentPosition()), x;
  }
  function u(E) {
    const S = E.nextToken(), w = E.context(), { lastOffset: g, lastStartLoc: L } = w, x = s(8, g, L);
    return S.type !== 11 ? (r(E, me.UNEXPECTED_EMPTY_LINKED_MODIFIER, w.lastStartLoc, 0), x.value = "", o(x, g, L), {
      nextConsumeToken: S,
      node: x
    }) : (S.value == null && r(E, me.UNEXPECTED_LEXICAL_ANALYSIS, w.lastStartLoc, 0, Rt(S)), x.value = S.value || "", o(x, E.currentOffset(), E.currentPosition()), {
      node: x
    });
  }
  function f(E, S) {
    const w = E.context(), g = s(7, w.offset, w.startLoc);
    return g.value = S, o(g, E.currentOffset(), E.currentPosition()), g;
  }
  function m(E) {
    const S = E.context(), w = s(6, S.offset, S.startLoc);
    let g = E.nextToken();
    if (g.type === 8) {
      const L = u(E);
      w.modifier = L.node, g = L.nextConsumeToken || E.nextToken();
    }
    switch (g.type !== 9 && r(E, me.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, Rt(g)), g = E.nextToken(), g.type === 2 && (g = E.nextToken()), g.type) {
      case 10:
        g.value == null && r(E, me.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, Rt(g)), w.key = f(E, g.value || "");
        break;
      case 4:
        g.value == null && r(E, me.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, Rt(g)), w.key = l(E, g.value || "");
        break;
      case 5:
        g.value == null && r(E, me.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, Rt(g)), w.key = a(E, g.value || "");
        break;
      case 6:
        g.value == null && r(E, me.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, Rt(g)), w.key = c(E, g.value || "");
        break;
      default: {
        r(E, me.UNEXPECTED_EMPTY_LINKED_KEY, S.lastStartLoc, 0);
        const L = E.context(), x = s(7, L.offset, L.startLoc);
        return x.value = "", o(x, L.offset, L.startLoc), w.key = x, o(w, L.offset, L.startLoc), {
          nextConsumeToken: g,
          node: w
        };
      }
    }
    return o(w, E.currentOffset(), E.currentPosition()), {
      node: w
    };
  }
  function y(E) {
    const S = E.context(), w = S.currentType === 1 ? E.currentOffset() : S.offset, g = S.currentType === 1 ? S.endLoc : S.startLoc, L = s(2, w, g);
    L.items = [];
    let x = null;
    do {
      const I = x || E.nextToken();
      switch (x = null, I.type) {
        case 0:
          I.value == null && r(E, me.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, Rt(I)), L.items.push(i(E, I.value || ""));
          break;
        case 5:
          I.value == null && r(E, me.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, Rt(I)), L.items.push(a(E, I.value || ""));
          break;
        case 4:
          I.value == null && r(E, me.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, Rt(I)), L.items.push(l(E, I.value || ""));
          break;
        case 6:
          I.value == null && r(E, me.UNEXPECTED_LEXICAL_ANALYSIS, S.lastStartLoc, 0, Rt(I)), L.items.push(c(E, I.value || ""));
          break;
        case 7: {
          const W = m(E);
          L.items.push(W.node), x = W.nextConsumeToken || null;
          break;
        }
      }
    } while (S.currentType !== 13 && S.currentType !== 1);
    const T = S.currentType === 1 ? S.lastOffset : E.currentOffset(), F = S.currentType === 1 ? S.lastEndLoc : E.currentPosition();
    return o(L, T, F), L;
  }
  function O(E, S, w, g) {
    const L = E.context();
    let x = g.items.length === 0;
    const T = s(1, S, w);
    T.cases = [], T.cases.push(g);
    do {
      const F = y(E);
      x || (x = F.items.length === 0), T.cases.push(F);
    } while (L.currentType !== 13);
    return x && r(E, me.MUST_HAVE_MESSAGES_IN_PLURAL, w, 0), o(T, E.currentOffset(), E.currentPosition()), T;
  }
  function A(E) {
    const S = E.context(), { offset: w, startLoc: g } = S, L = y(E);
    return S.currentType === 13 ? L : O(E, w, g, L);
  }
  function C(E) {
    const S = ig(E, xe({}, e)), w = S.context(), g = s(0, w.offset, w.startLoc);
    return t && g.loc && (g.loc.source = E), g.body = A(S), e.onCacheKey && (g.cacheKey = e.onCacheKey(E)), w.currentType !== 13 && r(S, me.UNEXPECTED_LEXICAL_ANALYSIS, w.lastStartLoc, 0, E[w.offset] || ""), o(g, S.currentOffset(), S.currentPosition()), g;
  }
  return { parse: C };
}
function Rt(e) {
  if (e.type === 13)
    return "EOF";
  const t = (e.value || "").replace(/\r?\n/gu, "\\n");
  return t.length > 10 ? t.slice(0, 9) + "…" : t;
}
function hg(e, t = {}) {
  const n = {
    ast: e,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => n, helper: (o) => (n.helpers.add(o), o) };
}
function Tl(e, t) {
  for (let n = 0; n < e.length; n++)
    la(e[n], t);
}
function la(e, t) {
  switch (e.type) {
    case 1:
      Tl(e.cases, t), t.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      Tl(e.items, t);
      break;
    case 6: {
      la(e.key, t), t.helper(
        "linked"
        /* HelperNameMap.LINKED */
      ), t.helper(
        "type"
        /* HelperNameMap.TYPE */
      );
      break;
    }
    case 5:
      t.helper(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ), t.helper(
        "list"
        /* HelperNameMap.LIST */
      );
      break;
    case 4:
      t.helper(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ), t.helper(
        "named"
        /* HelperNameMap.NAMED */
      );
      break;
  }
}
function pg(e, t = {}) {
  const n = hg(e);
  n.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), e.body && la(e.body, n);
  const r = n.context();
  e.helpers = Array.from(r.helpers);
}
function mg(e) {
  const t = e.body;
  return t.type === 2 ? Rl(t) : t.cases.forEach((n) => Rl(n)), e;
}
function Rl(e) {
  if (e.items.length === 1) {
    const t = e.items[0];
    (t.type === 3 || t.type === 9) && (e.static = t.value, delete t.value);
  } else {
    const t = [];
    for (let n = 0; n < e.items.length; n++) {
      const r = e.items[n];
      if (!(r.type === 3 || r.type === 9) || r.value == null)
        break;
      t.push(r.value);
    }
    if (t.length === e.items.length) {
      e.static = ia(t);
      for (let n = 0; n < e.items.length; n++) {
        const r = e.items[n];
        (r.type === 3 || r.type === 9) && delete r.value;
      }
    }
  }
}
function Yn(e) {
  switch (e.t = e.type, e.type) {
    case 0: {
      const t = e;
      Yn(t.body), t.b = t.body, delete t.body;
      break;
    }
    case 1: {
      const t = e, n = t.cases;
      for (let r = 0; r < n.length; r++)
        Yn(n[r]);
      t.c = n, delete t.cases;
      break;
    }
    case 2: {
      const t = e, n = t.items;
      for (let r = 0; r < n.length; r++)
        Yn(n[r]);
      t.i = n, delete t.items, t.static && (t.s = t.static, delete t.static);
      break;
    }
    case 3:
    case 9:
    case 8:
    case 7: {
      const t = e;
      t.value && (t.v = t.value, delete t.value);
      break;
    }
    case 6: {
      const t = e;
      Yn(t.key), t.k = t.key, delete t.key, t.modifier && (Yn(t.modifier), t.m = t.modifier, delete t.modifier);
      break;
    }
    case 5: {
      const t = e;
      t.i = t.index, delete t.index;
      break;
    }
    case 4: {
      const t = e;
      t.k = t.key, delete t.key;
      break;
    }
  }
  delete e.type;
}
function gg(e, t) {
  const { filename: n, breakLineCode: r, needIndent: s } = t, o = t.location !== !1, i = {
    filename: n,
    code: "",
    column: 1,
    line: 1,
    offset: 0,
    map: void 0,
    breakLineCode: r,
    needIndent: s,
    indentLevel: 0
  };
  o && e.loc && (i.source = e.loc.source);
  const a = () => i;
  function l(A, C) {
    i.code += A;
  }
  function c(A, C = !0) {
    const E = C ? r : "";
    l(s ? E + "  ".repeat(A) : E);
  }
  function u(A = !0) {
    const C = ++i.indentLevel;
    A && c(C);
  }
  function f(A = !0) {
    const C = --i.indentLevel;
    A && c(C);
  }
  function m() {
    c(i.indentLevel);
  }
  return {
    context: a,
    push: l,
    indent: u,
    deindent: f,
    newline: m,
    helper: (A) => `_${A}`,
    needIndent: () => i.needIndent
  };
}
function _g(e, t) {
  const { helper: n } = e;
  e.push(`${n(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), sr(e, t.key), t.modifier ? (e.push(", "), sr(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function bg(e, t) {
  const { helper: n, needIndent: r } = e;
  e.push(`${n(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), e.indent(r());
  const s = t.items.length;
  for (let o = 0; o < s && (sr(e, t.items[o]), o !== s - 1); o++)
    e.push(", ");
  e.deindent(r()), e.push("])");
}
function yg(e, t) {
  const { helper: n, needIndent: r } = e;
  if (t.cases.length > 1) {
    e.push(`${n(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), e.indent(r());
    const s = t.cases.length;
    for (let o = 0; o < s && (sr(e, t.cases[o]), o !== s - 1); o++)
      e.push(", ");
    e.deindent(r()), e.push("])");
  }
}
function Eg(e, t) {
  t.body ? sr(e, t.body) : e.push("null");
}
function sr(e, t) {
  const { helper: n } = e;
  switch (t.type) {
    case 0:
      Eg(e, t);
      break;
    case 1:
      yg(e, t);
      break;
    case 2:
      bg(e, t);
      break;
    case 6:
      _g(e, t);
      break;
    case 8:
      e.push(JSON.stringify(t.value), t);
      break;
    case 7:
      e.push(JSON.stringify(t.value), t);
      break;
    case 5:
      e.push(`${n(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${n(
        "list"
        /* HelperNameMap.LIST */
      )}(${t.index}))`, t);
      break;
    case 4:
      e.push(`${n(
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      )}(${n(
        "named"
        /* HelperNameMap.NAMED */
      )}(${JSON.stringify(t.key)}))`, t);
      break;
    case 9:
      e.push(JSON.stringify(t.value), t);
      break;
    case 3:
      e.push(JSON.stringify(t.value), t);
      break;
  }
}
const Sg = (e, t = {}) => {
  const n = G(t.mode) ? t.mode : "normal", r = G(t.filename) ? t.filename : "message.intl";
  t.sourceMap;
  const s = t.breakLineCode != null ? t.breakLineCode : n === "arrow" ? ";" : `
`, o = t.needIndent ? t.needIndent : n !== "arrow", i = e.helpers || [], a = gg(e, {
    filename: r,
    breakLineCode: s,
    needIndent: o
  });
  a.push(n === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), a.indent(o), i.length > 0 && (a.push(`const { ${ia(i.map((u) => `${u}: _${u}`), ", ")} } = ctx`), a.newline()), a.push("return "), sr(a, e), a.deindent(o), a.push("}"), delete e.helpers;
  const { code: l, map: c } = a.context();
  return {
    ast: e,
    code: l,
    map: c ? c.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function wg(e, t = {}) {
  const n = xe({}, t), r = !!n.jit, s = !!n.minify, o = n.optimize == null ? !0 : n.optimize, a = dg(n).parse(e);
  return r ? (o && mg(a), s && Yn(a), { ast: a, code: "" }) : (pg(a, n), Sg(a, n));
}
/*!
  * core-base v11.4.25
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function vg() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (dn().__INTLIFY_PROD_DEVTOOLS__ = !1), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (dn().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1);
}
function Un(e) {
  return fe(e) && go(e) === 0 && (Et(e, "b") || Et(e, "body"));
}
const Nf = ["b", "body"];
function kf(e) {
  return wn(e, Nf);
}
const Mf = ["c", "cases"];
function Ag(e) {
  return wn(e, Mf, []);
}
const Df = ["s", "static"];
function Ff(e) {
  return wn(e, Df);
}
const Uf = ["i", "items"];
function Og(e) {
  return wn(e, Uf, []);
}
const jf = ["t", "type"];
function go(e) {
  return wn(e, jf);
}
const $f = ["v", "value"];
function fs(e, t) {
  const n = wn(e, $f);
  if (n != null)
    return n;
  throw $r(t);
}
const Vf = ["m", "modifier"];
function Tg(e) {
  return wn(e, Vf);
}
const Hf = ["k", "key"];
function Rg(e) {
  const t = wn(e, Hf);
  if (t)
    return t;
  throw $r(
    6
    /* NodeTypes.Linked */
  );
}
function wn(e, t, n) {
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    if (Et(e, s) && e[s] != null)
      return e[s];
  }
  return n;
}
const Bf = [
  ...Nf,
  ...Mf,
  ...Df,
  ...Uf,
  ...Hf,
  ...Vf,
  ...$f,
  ...jf
];
function $r(e) {
  return new Error(`unhandled node type: ${e}`);
}
function Wo(e) {
  return (n) => Cg(n, e);
}
function Cg(e, t) {
  const n = kf(t);
  if (n == null)
    throw $r(
      0
      /* NodeTypes.Resource */
    );
  if (go(n) === 1) {
    const o = Ag(n);
    return e.plural(o.reduce((i, a) => [
      ...i,
      Cl(e, a)
    ], []));
  } else
    return Cl(e, n);
}
function Cl(e, t) {
  const n = Ff(t);
  if (n != null)
    return e.type === "text" ? n : e.normalize([n]);
  {
    const r = Og(t).reduce((s, o) => [...s, vi(e, o)], []);
    return e.normalize(r);
  }
}
function vi(e, t) {
  const n = go(t);
  switch (n) {
    case 3:
      return fs(t, n);
    case 9:
      return fs(t, n);
    case 4: {
      const r = t;
      if (Et(r, "k") && r.k)
        return e.interpolate(e.named(r.k));
      if (Et(r, "key") && r.key)
        return e.interpolate(e.named(r.key));
      throw $r(n);
    }
    case 5: {
      const r = t;
      if (Et(r, "i") && Me(r.i))
        return e.interpolate(e.list(r.i));
      if (Et(r, "index") && Me(r.index))
        return e.interpolate(e.list(r.index));
      throw $r(n);
    }
    case 6: {
      const r = t, s = Tg(r), o = Rg(r);
      return e.linked(vi(e, o), s ? vi(e, s) : void 0, e.type);
    }
    case 7:
      return fs(t, n);
    case 8:
      return fs(t, n);
    default:
      throw new Error(`unhandled node on format message part: ${n}`);
  }
}
const Wf = /* @__PURE__ */ Symbol("__staticMessage");
let Pl = ye(), Ll = /* @__PURE__ */ new Map();
function Il(e, t) {
  const n = kf(t);
  if (n != null && go(n) !== 1) {
    const r = Ff(n);
    G(r) && (e[Wf] = r);
  }
  return e;
}
function Pg(e, t = {}) {
  let n = !1;
  const r = t.onError || eg;
  return t.onError = (s) => {
    n = !0, r(s);
  }, { ...wg(e, t), detectError: n };
}
// @__NO_SIDE_EFFECTS__
function Lg(e, t) {
  if (!__INTLIFY_DROP_MESSAGE_COMPILER__ && G(e)) {
    Ee(t.warnHtmlMessage) && t.warnHtmlMessage;
    const n = Ll.get(e);
    if (n)
      return n;
    const { ast: r, detectError: s } = Pg(e, {
      ...t,
      location: !1,
      jit: !0
    }), o = Wo(r);
    return s || Ll.set(e, Il(o, r)), o;
  } else {
    if (!Un(e))
      return (() => e);
    const n = e.cacheKey;
    if (n) {
      const r = Pl[n];
      return r || (Pl[n] = Il(Wo(e), e));
    } else
      return Wo(e);
  }
}
let Vr = null;
function Ig(e) {
  Vr = e;
}
function xg(e, t, n) {
  Vr && Vr.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: e,
    version: t,
    meta: n
  });
}
const Ng = /* @__PURE__ */ kg("function:translate");
function kg(e) {
  return (t) => Vr && Vr.emit(e, t);
}
const Wt = {
  INVALID_ARGUMENT: Z0,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, Mg = 24;
function Kt(e) {
  return mo(e, null, void 0);
}
function ca(e, t) {
  return t.locale != null ? xl(t.locale) : xl(e.locale);
}
let Ko;
function xl(e) {
  if (G(e))
    return e;
  if (ve(e)) {
    if (e.resolvedOnce && Ko != null)
      return Ko;
    if (e.constructor.name === "Function") {
      const t = e();
      if (v0(t))
        throw Kt(Wt.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return Ko = t;
    } else
      throw Kt(Wt.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw Kt(Wt.NOT_SUPPORT_LOCALE_TYPE);
}
function Dg(e, t, n) {
  return [.../* @__PURE__ */ new Set([
    n,
    ...Oe(t) ? t : fe(t) ? Object.keys(t).filter((r) => r !== "default") : G(t) ? [t] : [n]
  ])];
}
function Fg(e, t, n) {
  const r = G(n) ? n : Hr, s = e;
  let o;
  fe(t) ? (s.__localeChainObjectCache || (s.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), o = s.__localeChainObjectCache.get(t), o || (o = /* @__PURE__ */ new Map(), s.__localeChainObjectCache.set(t, o))) : (s.__localeChainCache || (s.__localeChainCache = /* @__PURE__ */ new Map()), o = s.__localeChainCache.get(t), o || (o = /* @__PURE__ */ new Map(), s.__localeChainCache.set(t, o)));
  const i = o.get(r);
  if (i)
    return i;
  const a = [];
  let l = [n];
  for (; Oe(l); )
    l = Nl(a, l, t);
  const c = Oe(t) || !Se(t) ? t : t.default ? t.default : null;
  return l = G(c) ? [c] : c, Oe(l) && Nl(a, l, !1), o.set(r, a), a;
}
function Nl(e, t, n) {
  let r = !0;
  for (let s = 0; s < t.length && Ee(r); s++) {
    const o = t[s];
    G(o) && (r = Ug(e, t[s], n));
  }
  return r;
}
function Ug(e, t, n) {
  let r;
  const s = t.split("-");
  do {
    const o = s.join("-");
    r = jg(e, o, n), s.splice(-1, 1);
  } while (s.length && r === !0);
  return r;
}
function jg(e, t, n) {
  let r = !1;
  if (!e.includes(t) && (r = !0, t)) {
    r = t[t.length - 1] !== "!";
    const s = t.replace(/!/g, "");
    e.push(s), (Oe(n) || Se(n)) && n[s] && (r = n[s]);
  }
  return r;
}
const vn = [];
vn[
  0
  /* States.BEFORE_PATH */
] = {
  w: [
    0
    /* States.BEFORE_PATH */
  ],
  i: [
    3,
    0
    /* Actions.APPEND */
  ],
  "[": [
    4
    /* States.IN_SUB_PATH */
  ],
  o: [
    7
    /* States.AFTER_PATH */
  ]
};
vn[
  1
  /* States.IN_PATH */
] = {
  w: [
    1
    /* States.IN_PATH */
  ],
  ".": [
    2
    /* States.BEFORE_IDENT */
  ],
  "[": [
    4
    /* States.IN_SUB_PATH */
  ],
  o: [
    7
    /* States.AFTER_PATH */
  ]
};
vn[
  2
  /* States.BEFORE_IDENT */
] = {
  w: [
    2
    /* States.BEFORE_IDENT */
  ],
  i: [
    3,
    0
    /* Actions.APPEND */
  ],
  0: [
    3,
    0
    /* Actions.APPEND */
  ]
};
vn[
  3
  /* States.IN_IDENT */
] = {
  i: [
    3,
    0
    /* Actions.APPEND */
  ],
  0: [
    3,
    0
    /* Actions.APPEND */
  ],
  w: [
    1,
    1
    /* Actions.PUSH */
  ],
  ".": [
    2,
    1
    /* Actions.PUSH */
  ],
  "[": [
    4,
    1
    /* Actions.PUSH */
  ],
  o: [
    7,
    1
    /* Actions.PUSH */
  ]
};
vn[
  4
  /* States.IN_SUB_PATH */
] = {
  "'": [
    5,
    0
    /* Actions.APPEND */
  ],
  '"': [
    6,
    0
    /* Actions.APPEND */
  ],
  "[": [
    4,
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ],
  "]": [
    1,
    3
    /* Actions.PUSH_SUB_PATH */
  ],
  o: 8,
  l: [
    4,
    0
    /* Actions.APPEND */
  ]
};
vn[
  5
  /* States.IN_SINGLE_QUOTE */
] = {
  "'": [
    4,
    0
    /* Actions.APPEND */
  ],
  o: 8,
  l: [
    5,
    0
    /* Actions.APPEND */
  ]
};
vn[
  6
  /* States.IN_DOUBLE_QUOTE */
] = {
  '"': [
    4,
    0
    /* Actions.APPEND */
  ],
  o: 8,
  l: [
    6,
    0
    /* Actions.APPEND */
  ]
};
const $g = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function Vg(e) {
  return $g.test(e);
}
function Hg(e) {
  const t = e.charCodeAt(0), n = e.charCodeAt(e.length - 1);
  return t === n && (t === 34 || t === 39) ? e.slice(1, -1) : e;
}
function Bg(e) {
  if (e == null)
    return "o";
  switch (e.charCodeAt(0)) {
    case 91:
    // [
    case 93:
    // ]
    case 46:
    // .
    case 34:
    // "
    case 39:
      return e;
    case 95:
    // _
    case 36:
    // $
    case 45:
      return "i";
    case 9:
    // Tab (HT)
    case 10:
    // Newline (LF)
    case 13:
    // Return (CR)
    case 160:
    // No-break space (NBSP)
    case 65279:
    // Byte Order Mark (BOM)
    case 8232:
    // Line Separator (LS)
    case 8233:
      return "w";
  }
  return "i";
}
function Wg(e) {
  const t = e.trim();
  return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : Vg(t) ? Hg(t) : "*" + t;
}
function Kg(e) {
  const t = [];
  let n = -1, r = 0, s = 0, o, i, a, l, c, u, f;
  const m = [];
  m[
    0
    /* Actions.APPEND */
  ] = () => {
    i === void 0 ? i = a : i += a;
  }, m[
    1
    /* Actions.PUSH */
  ] = () => {
    i !== void 0 && (t.push(i), i = void 0);
  }, m[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    m[
      0
      /* Actions.APPEND */
    ](), s++;
  }, m[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (s > 0)
      s--, r = 4, m[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (s = 0, i === void 0 || (i = Wg(i), i === !1))
        return !1;
      m[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function y() {
    const O = e[n + 1];
    if (r === 5 && O === "'" || r === 6 && O === '"')
      return n++, a = "\\" + O, m[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; r !== null; )
    if (n++, o = e[n], !(o === "\\" && y())) {
      if (l = Bg(o), f = vn[r], c = f[l] || f.l || 8, c === 8 || (r = c[0], c[1] !== void 0 && (u = m[c[1]], u && (a = o, u() === !1))))
        return;
      if (r === 7)
        return t;
    }
}
const kl = /* @__PURE__ */ new Map();
function zg(e, t) {
  return fe(e) ? He(e, t) : null;
}
function qg(e, t) {
  if (!fe(e))
    return null;
  let n = kl.get(t);
  if (n || (n = Kg(t), n && kl.set(t, n)), !n)
    return null;
  const r = n.length;
  let s = e, o = 0;
  for (; o < r; ) {
    const i = n[o];
    if (Bf.includes(i) && Un(s) || !fe(s))
      return null;
    const a = He(s, i);
    if (a === void 0 || ve(s))
      return null;
    s = a, o++;
  }
  return s;
}
const Gg = "11.4.25", _o = -1, Hr = "en-US", Hs = "", Ml = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function Yg() {
  return {
    upper: (e, t) => t === "text" && G(e) ? e.toUpperCase() : t === "vnode" && fe(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
    lower: (e, t) => t === "text" && G(e) ? e.toLowerCase() : t === "vnode" && fe(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
    capitalize: (e, t) => t === "text" && G(e) ? Ml(e) : t === "vnode" && fe(e) && "__v_isVNode" in e ? Ml(e.children) : e
  };
}
let Kf;
function Jg(e) {
  Kf = e;
}
let zf;
function Xg(e) {
  zf = e;
}
let qf;
function Qg(e) {
  qf = e;
}
let Gf = null;
const Zg = /* @__NO_SIDE_EFFECTS__ */ (e) => {
  Gf = e;
}, e1 = /* @__NO_SIDE_EFFECTS__ */ () => Gf;
let Yf = null;
const Dl = (e) => {
  Yf = e;
}, t1 = () => Yf;
let Fl = 0;
function n1(e = {}) {
  const t = ve(e.onWarn) ? e.onWarn : A0, n = G(e.version) ? e.version : Gg, r = G(e.locale) || ve(e.locale) ? e.locale : Hr, s = ve(r) ? Hr : r, o = Oe(e.fallbackLocale) || Se(e.fallbackLocale) || G(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : s, i = Se(e.messages) ? e.messages : zo(s), a = Se(e.datetimeFormats) ? e.datetimeFormats : zo(s), l = Se(e.numberFormats) ? e.numberFormats : zo(s), c = xe(ye(), e.modifiers, Yg()), u = e.pluralRules || ye(), f = ve(e.missing) ? e.missing : null, m = Ee(e.missingWarn) || Fn(e.missingWarn) ? e.missingWarn : !0, y = Ee(e.fallbackWarn) || Fn(e.fallbackWarn) ? e.fallbackWarn : !0, O = !!e.fallbackFormat, A = !!e.unresolving, C = ve(e.postTranslation) ? e.postTranslation : null, E = Se(e.processor) ? e.processor : null, S = Ee(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, w = !!e.escapeParameter, g = ve(e.messageCompiler) ? e.messageCompiler : Kf, L = ve(e.messageResolver) ? e.messageResolver : zf || zg, x = ve(e.localeFallbacker) ? e.localeFallbacker : qf || Dg, T = fe(e.fallbackContext) ? e.fallbackContext : void 0, F = e, I = fe(F.__datetimeFormatters) ? F.__datetimeFormatters : /* @__PURE__ */ new Map(), W = fe(F.__numberFormatters) ? F.__numberFormatters : /* @__PURE__ */ new Map(), K = fe(F.__meta) ? F.__meta : {};
  Fl++;
  const M = {
    version: n,
    cid: Fl,
    locale: r,
    fallbackLocale: o,
    messages: i,
    modifiers: c,
    pluralRules: u,
    missing: f,
    missingWarn: m,
    fallbackWarn: y,
    fallbackFormat: O,
    unresolving: A,
    postTranslation: C,
    processor: E,
    warnHtmlMessage: S,
    escapeParameter: w,
    messageCompiler: g,
    messageResolver: L,
    localeFallbacker: x,
    fallbackContext: T,
    onWarn: t,
    __meta: K
  };
  return M.datetimeFormats = a, M.numberFormats = l, M.__datetimeFormatters = I, M.__numberFormatters = W, __INTLIFY_PROD_DEVTOOLS__ && xg(M, n, K), M;
}
const zo = (e) => ({ [e]: ye() });
function Jf(e, t, n, r, s) {
  const { missing: o, onWarn: i } = e;
  if (o !== null) {
    const a = o(e, n, t, s);
    return G(a) ? a : t;
  } else
    return t;
}
function Ul(e, t) {
  var r, s;
  const n = e;
  fe(t) ? (r = n.__localeChainObjectCache) == null || r.delete(t) : (s = n.__localeChainCache) == null || s.delete(t);
}
function ds(e, t, n) {
  Ul(e, n), e.fallbackContext && Ul(e.fallbackContext, n), e.localeFallbacker(e, n, t);
}
function r1(e, t) {
  return e === t ? !1 : e.split("-")[0] === t.split("-")[0];
}
function s1(e, t) {
  const n = t.indexOf(e);
  if (n === -1)
    return !1;
  for (let r = n + 1; r < t.length; r++)
    if (r1(e, t[r]))
      return !0;
  return !1;
}
function Xf(e, t, n, r, s, o, i) {
  const { fallbackLocale: a, localeFallbacker: l, onWarn: c } = e, u = l(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    a,
    n
  );
  for (let f = 0; f < u.length; f++) {
    const m = u[f], y = He(He(r, m) || {}, t);
    if (Se(y) && G(m))
      return m;
    Jf(e, t, m, s, i);
  }
  return null;
}
function Qf(e, t, n) {
  let r = `${e}__${t}`;
  return Se(n) && !sa(n) && (r = `${r}__${JSON.stringify(n)}`), r;
}
function Zf(e, t, n) {
  for (const r in n) {
    const s = `${t}__${r}`;
    for (const o of e.keys())
      (o === s || o.startsWith(`${s}__`)) && e.delete(o);
  }
}
function ed(e, t, n, r) {
  const [, s, o, i] = e;
  let a = n;
  return G(s) ? t.key = s : Se(s) && Object.keys(s).forEach((l) => {
    r.includes(l) ? a[l] = s[l] : t[l] = s[l];
  }), G(o) ? t.locale = o : Se(o) && (a = o), Se(i) && (a = i), a;
}
function jl(e, ...t) {
  const { datetimeFormats: n, unresolving: r, onWarn: s } = e, { __datetimeFormatters: o } = e;
  if (!G(t[0]) && !vf(t[0]) && !Me(t[0]))
    return Hs;
  const [i, a, l, c] = Ai(...t), u = Ee(l.missingWarn) ? l.missingWarn : e.missingWarn, f = Ee(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn, m = !!l.part, y = ca(e, l);
  if (!G(i) || i === "") {
    const S = new Intl.DateTimeFormat(y.replace(/!/g, ""), c);
    return m ? S.formatToParts(a) : S.format(a);
  }
  const O = Xf(e, i, y, n, u, f, "datetime format");
  if (!G(O))
    return r ? _o : i;
  const A = n[O][i], C = Qf(O, i, c);
  let E = o.get(C);
  return E || (E = new Intl.DateTimeFormat(O, xe({}, A, c)), o.set(C, E)), m ? E.formatToParts(a) : E.format(a);
}
const td = [
  "localeMatcher",
  "weekday",
  "era",
  "year",
  "month",
  "day",
  "hour",
  "minute",
  "second",
  "timeZoneName",
  "formatMatcher",
  "hour12",
  "timeZone",
  "dateStyle",
  "timeStyle",
  "calendar",
  "dayPeriod",
  "numberingSystem",
  "hourCycle",
  "fractionalSecondDigits"
];
function Ai(...e) {
  const [t] = e, n = ye(), r = ye();
  let s;
  if (G(t)) {
    const i = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!i)
      throw Kt(Wt.INVALID_ISO_DATE_ARGUMENT);
    const a = i[3] ? i[3].trim().startsWith("T") ? `${i[1].trim()}${i[3].trim()}` : `${i[1].trim()}T${i[3].trim()}` : i[1].trim();
    s = new Date(a);
    try {
      s.toISOString();
    } catch {
      throw Kt(Wt.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (vf(t)) {
    if (isNaN(t.getTime()))
      throw Kt(Wt.INVALID_DATE_ARGUMENT);
    s = t;
  } else if (Me(t))
    s = t;
  else
    throw Kt(Wt.INVALID_ARGUMENT);
  const o = ed(e, n, r, td);
  return [n.key || "", s, n, o];
}
function $l(e, t, n) {
  Zf(e.__datetimeFormatters, t, n);
}
function Vl(e, ...t) {
  const { numberFormats: n, unresolving: r, onWarn: s } = e, { __numberFormatters: o } = e;
  if (!Me(t[0]))
    return Hs;
  const [i, a, l, c] = Oi(...t), u = Ee(l.missingWarn) ? l.missingWarn : e.missingWarn, f = Ee(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn, m = !!l.part, y = ca(e, l);
  if (!G(i) || i === "") {
    const S = new Intl.NumberFormat(y.replace(/!/g, ""), c);
    return m ? S.formatToParts(a) : S.format(a);
  }
  const O = Xf(e, i, y, n, u, f, "number format");
  if (!G(O))
    return r ? _o : i;
  const A = n[O][i], C = Qf(O, i, c);
  let E = o.get(C);
  return E || (E = new Intl.NumberFormat(O, xe({}, A, c)), o.set(C, E)), m ? E.formatToParts(a) : E.format(a);
}
const nd = [
  "localeMatcher",
  "style",
  "currency",
  "currencyDisplay",
  "currencySign",
  "useGrouping",
  "minimumIntegerDigits",
  "minimumFractionDigits",
  "maximumFractionDigits",
  "minimumSignificantDigits",
  "maximumSignificantDigits",
  "compactDisplay",
  "notation",
  "signDisplay",
  "unit",
  "unitDisplay",
  "roundingMode",
  "roundingPriority",
  "roundingIncrement",
  "trailingZeroDisplay"
];
function Oi(...e) {
  const [t] = e, n = ye(), r = ye();
  if (!Me(t))
    throw Kt(Wt.INVALID_ARGUMENT);
  const s = t, o = ed(e, n, r, nd);
  return [n.key || "", s, n, o];
}
function Hl(e, t, n) {
  Zf(e.__numberFormatters, t, n);
}
const o1 = (e) => e, i1 = (e) => "", a1 = "text", l1 = (e) => e.length === 0 ? "" : ia(e), c1 = Tf;
function qo(e, t) {
  return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function u1(e) {
  var n, r;
  const t = Me(e.pluralIndex) ? e.pluralIndex : -1;
  return Me((n = e.named) == null ? void 0 : n.count) ? e.named.count : Me((r = e.named) == null ? void 0 : r.n) ? e.named.n : t;
}
function f1(e = {}) {
  var S, w, g;
  const t = e.locale, n = u1(e), r = G(t) && e.pluralRules && ve(He(e.pluralRules, t)) ? e.pluralRules[t] : qo, s = r === qo ? void 0 : qo, o = (L) => L[r(n, L.length, s)], i = e.list || [], a = (L) => i[L], l = e.named || ye(), c = Me(e.pluralIndex), u = (L) => {
    const x = Af(L) ? He(l, L) : l[L];
    return c && !x && (L === "count" || L === "n") ? e.pluralIndex : x;
  };
  function f(L, x) {
    const T = ve(e.messages) ? e.messages(L, !!x) : fe(e.messages) ? e.messages[L] : !1;
    return T || (e.parent ? e.parent.message(L) : i1);
  }
  const m = (L) => e.modifiers ? He(e.modifiers, L) : o1, y = ve((S = e.processor) == null ? void 0 : S.normalize) ? e.processor.normalize : l1, O = ve((w = e.processor) == null ? void 0 : w.interpolate) ? e.processor.interpolate : c1, A = G((g = e.processor) == null ? void 0 : g.type) ? e.processor.type : a1, E = {
    list: a,
    named: u,
    plural: o,
    linked: (L, ...x) => {
      const [T, F] = x;
      let I = "text", W = "";
      x.length === 1 ? fe(T) ? (W = T.modifier || W, I = T.type || I) : G(T) && (W = T || W) : x.length === 2 && (G(T) && (W = T || W), G(F) && (I = F || I));
      const K = f(L, !0)(E), M = K === "" || K === void 0 ? L : K, Y = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        I === "vnode" && Oe(M) && W ? M[0] : M
      );
      if (!W)
        return Y;
      const ae = m(W);
      return ve(ae) ? ae(Y, I) : Y;
    },
    message: f,
    type: A,
    interpolate: O,
    normalize: y,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: xe(ye(), i, l, c ? { count: u("count"), n: u("n") } : {})
  };
  return E;
}
const Bl = () => "", zt = (e) => ve(e), Bs = (e) => G(e) || Un(e) || zt(e);
function Wl(e, ...t) {
  const { fallbackFormat: n, postTranslation: r, unresolving: s, messageCompiler: o, fallbackLocale: i, messages: a } = e, [l, c] = Ti(...t), u = Ee(c.missingWarn) ? c.missingWarn : e.missingWarn, f = Ee(c.fallbackWarn) ? c.fallbackWarn : e.fallbackWarn, m = Ee(c.escapeParameter) ? c.escapeParameter : e.escapeParameter, y = !!c.resolvedMessage, O = G(c.default) || Ee(c.default) ? Ee(c.default) ? o ? l : () => l : c.default : n ? o ? l : () => l : null, A = n || O != null && (G(O) || ve(O)), C = ca(e, c);
  m && d1(c);
  let [E, S, w] = y ? [l, C, He(a, C) || ye()] : rd(e, l, C, i, f, u), g = E, L = l;
  if (!y && !Bs(g) && A && (g = O, L = g), !y && (!Bs(g) || !G(S)))
    return s ? _o : l;
  let x = !1;
  const T = () => {
    x = !0;
  }, F = zt(g) ? g : sd(e, l, S, g, L, T);
  if (x)
    return g;
  const I = e.processor == null ? F[Wf] : void 0, W = I === void 0 ? f1(_1(e, S, w, c, m)) : void 0, K = m1(e, F, W, I);
  let M = r ? r(K, l) : K;
  if (m && G(M) && (M = X0(M)), __INTLIFY_PROD_DEVTOOLS__) {
    const Y = {
      timestamp: Date.now(),
      key: G(l) ? l : zt(g) ? g.key : "",
      locale: S || (zt(g) ? g.locale : ""),
      format: G(g) ? g : zt(g) ? g.source : "",
      message: M
    };
    Y.meta = xe({}, e.__meta, /* @__PURE__ */ e1() || {}), Ng(Y);
  }
  return M;
}
function d1(e) {
  if (Oe(e.list) && (e.list = e.list.map((t) => G(t) ? Ei(t) : t)), fe(e.named)) {
    const t = e.named, n = ye();
    for (const r of Object.keys(t)) {
      const s = t[r];
      n[r] = G(s) ? Ei(s) : s;
    }
    e.named = n;
  }
}
function h1(e) {
  return G(e) ? e : Ei(Tf(e));
}
function p1(e, t) {
  return !t || ve(e == null ? void 0 : e.interpolate) ? e : xe({}, e, {
    interpolate: h1
  });
}
function rd(e, t, n, r, s, o) {
  const { messages: i, onWarn: a, messageResolver: l, localeFallbacker: c } = e, u = c(e, r, n);
  let f = ye(), m, y = null;
  const O = "translate";
  for (let A = 0; A < u.length && (m = u[A], f = He(i, m) || ye(), (y = l(f, t)) === null && (y = He(f, t)), !Bs(y)); A++)
    if (!s1(m, u)) {
      const C = Jf(
        e,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        t,
        m,
        o,
        O
      );
      C !== t && (y = C);
    }
  return [y, m, f];
}
function sd(e, t, n, r, s, o) {
  const { messageCompiler: i, warnHtmlMessage: a } = e;
  if (zt(r)) {
    const c = r;
    return c.locale = c.locale || n, c.key = c.key || t, c;
  }
  if (i == null) {
    const c = (() => r);
    return c.locale = n, c.key = t, c;
  }
  const l = i(r, g1(e, n, s, r, a, o));
  return l.locale = n, l.key = t, l.source = r, l;
}
function m1(e, t, n, r) {
  return n ? t(n) : r;
}
function Ti(...e) {
  const [t, n, r] = e, s = ye();
  if (!G(t) && !Me(t) && !zt(t) && !Un(t))
    throw Kt(Wt.INVALID_ARGUMENT);
  const o = Me(t) ? String(t) : (zt(t), t);
  return Me(n) ? s.plural = n : G(n) ? s.default = n : Se(n) && !sa(n) ? s.named = n : Oe(n) && (s.list = n), Me(r) ? s.plural = r : G(r) ? s.default = r : Se(r) && xe(s, r), [o, s];
}
function g1(e, t, n, r, s, o) {
  return {
    locale: t,
    key: n,
    warnHtmlMessage: s,
    onError: (i) => {
      throw o && o(i), i;
    },
    onCacheKey: (i) => y0(t, n, i)
  };
}
function _1(e, t, n, r, s) {
  const { modifiers: o, pluralRules: i, messageResolver: a, fallbackLocale: l, fallbackWarn: c, missingWarn: u, fallbackContext: f } = e, y = {
    locale: t,
    modifiers: o,
    pluralRules: i,
    messages: (A, C) => {
      let E = a(n, A);
      if (E == null && (f || C)) {
        const [S, , w] = rd(
          f || e,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          A,
          t,
          l,
          c,
          u
        );
        E = S ?? a(w, A);
      }
      if (G(E) || Un(E)) {
        let S = !1;
        const g = sd(e, A, t, E, A, () => {
          S = !0;
        });
        return S ? Bl : g;
      } else return zt(E) ? E : Bl;
    }
  }, O = p1(e.processor, s);
  return O && (y.processor = O), r.list && (y.list = r.list), r.named && (y.named = r.named), Me(r.plural) && (y.pluralIndex = r.plural), y;
}
vg();
/*!
  * vue-i18n v11.4.25
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const b1 = "11.4.25";
function y1() {
  typeof __VUE_I18N_FULL_INSTALL__ != "boolean" && (dn().__VUE_I18N_FULL_INSTALL__ = !0), typeof __VUE_I18N_LEGACY_API__ != "boolean" && (dn().__VUE_I18N_LEGACY_API__ = !0), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (dn().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1), typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (dn().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const nt = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: Mg,
  // 24
  // legacy module errors
  INVALID_ARGUMENT: 25,
  // i18n module errors
  MUST_BE_CALL_SETUP_TOP: 26,
  NOT_INSTALLED: 27,
  // directive module errors
  REQUIRED_VALUE: 28,
  INVALID_VALUE: 29,
  NOT_INSTALLED_WITH_PROVIDE: 31,
  // unexpected error
  UNEXPECTED_ERROR: 32,
  // Not available Compostion API in Legacy API mode. Please make sure that the legacy API mode is working properly
  NOT_AVAILABLE_COMPOSITION_IN_LEGACY: 34
};
function at(e, ...t) {
  return mo(e, null, void 0);
}
const Ri = /* @__PURE__ */ Sn("__translateVNode"), Ci = /* @__PURE__ */ Sn("__datetimeParts"), Pi = /* @__PURE__ */ Sn("__numberParts"), od = Sn("__setPluralRules"), id = /* @__PURE__ */ Sn("__injectWithOption"), Jn = /* @__PURE__ */ Sn("__dispose");
let ad = null;
{
  const e = dn().__VUE_INSTANCE_SETTERS__;
  Oe(e) && e.push((t) => {
    ad = t;
  });
}
function cn(e) {
  return !!Af(e);
}
function Br(e) {
  if (!fe(e) || Un(e))
    return e;
  for (const t in e)
    if (Et(e, t))
      if (!t.includes("."))
        fe(e[t]) && Br(e[t]);
      else {
        const n = t.split("."), r = n.length - 1;
        let s = e, o = !1;
        for (let a = 0; a < r; a++) {
          if (n[a] === "__proto__")
            throw new Error(`unsafe key: ${n[a]}`);
          if (n[a] in s || (s[n[a]] = ye()), !fe(s[n[a]])) {
            o = !0;
            break;
          }
          if (Un(s[n[a]]) && (Bf.includes(n[a + 1]) || n[a + 1] === "cacheKey")) {
            o = !0;
            break;
          }
          s = s[n[a]];
        }
        o || (s[n[r]] = e[t], delete e[t]);
        const i = s[n[r]];
        fe(i) && Br(i);
      }
  return e;
}
function ua(e, t) {
  const { messages: n, __i18n: r, messageResolver: s, flatJson: o } = t, i = Se(n) ? n : Oe(r) ? ye() : { [e]: ye() };
  if (Oe(r) && r.forEach((a) => {
    if ("locale" in a && "resource" in a) {
      const { locale: l, resource: c } = a;
      if (l) {
        if (cn(l))
          return;
        i[l] = He(i, l) || ye(), Es(c, i[l]);
      } else
        Es(c, i);
    } else
      G(a) && Es(JSON.parse(a), i);
  }), s == null && o)
    for (const a in i)
      Et(i, a) && Br(i[a]);
  return i;
}
function ld(e) {
  return e.type;
}
function cd(e, t, n) {
  let r = fe(t.messages) ? t.messages : ye();
  "__i18nGlobal" in n && (r = ua(e.locale.value, {
    messages: r,
    __i18n: n.__i18nGlobal
  }));
  const s = Object.keys(r);
  s.length && s.forEach((o) => {
    e.mergeLocaleMessage(o, r[o]);
  });
  {
    if (fe(t.datetimeFormats)) {
      const o = Object.keys(t.datetimeFormats);
      o.length && o.forEach((i) => {
        e.mergeDateTimeFormat(i, t.datetimeFormats[i]);
      });
    }
    if (fe(t.numberFormats)) {
      const o = Object.keys(t.numberFormats);
      o.length && o.forEach((i) => {
        e.mergeNumberFormat(i, t.numberFormats[i]);
      });
    }
  }
}
function Kl(e) {
  return ke(Xr, null, e, 0);
}
function Wr() {
  return ad ?? En();
}
function ud(e) {
  return e.scope;
}
function fd(e, t) {
  const n = ud(e);
  n.active ? n.run(() => Vi(t)) : t();
}
const zl = "__INTLIFY_META__", ql = () => [], E1 = () => !1;
let Gl = 0;
function Yl(e) {
  return ((t, n, r, s) => e(n, r, Wr() || void 0, s));
}
const S1 = /* @__NO_SIDE_EFFECTS__ */ () => {
  const e = Wr();
  let t = null;
  return e && (t = ld(e)[zl]) ? { [zl]: t } : null;
};
function Ws(e = {}) {
  const { __root: t, __injectWithOption: n } = e, r = t === void 0, s = e.flatJson, o = Vs ? pe : gu;
  let i = Ee(e.inheritLocale) ? e.inheritLocale : !0;
  const a = o(
    // prettier-ignore
    t && i ? t.locale.value : G(e.locale) ? e.locale : Hr
  ), l = o(
    // prettier-ignore
    t && i ? t.fallbackLocale.value : G(e.fallbackLocale) || Oe(e.fallbackLocale) || Se(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : a.value
  ), c = o(ua(a.value, e)), u = o(Se(e.datetimeFormats) ? e.datetimeFormats : { [a.value]: {} }), f = o(Se(e.numberFormats) ? e.numberFormats : { [a.value]: {} });
  let m = t ? t.missingWarn : Ee(e.missingWarn) || Fn(e.missingWarn) ? e.missingWarn : !0, y = t ? t.fallbackWarn : Ee(e.fallbackWarn) || Fn(e.fallbackWarn) ? e.fallbackWarn : !0, O = t ? t.fallbackRoot : Ee(e.fallbackRoot) ? e.fallbackRoot : !0, A = !!e.fallbackFormat, C = ve(e.missing) ? e.missing : null, E = ve(e.missing) ? Yl(e.missing) : null, S = ve(e.postTranslation) ? e.postTranslation : null, w = t ? t.warnHtmlMessage : Ee(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, g = !!e.escapeParameter;
  const L = t ? t.modifiers : Se(e.modifiers) ? e.modifiers : {};
  let x = e.pluralRules || t && t.pluralRules, T;
  T = (() => {
    r && Dl(null);
    const P = {
      version: b1,
      locale: a.value,
      fallbackLocale: l.value,
      messages: c.value,
      modifiers: L,
      pluralRules: x,
      missing: E === null ? void 0 : E,
      missingWarn: m,
      fallbackWarn: y,
      fallbackFormat: A,
      unresolving: !0,
      postTranslation: S === null ? void 0 : S,
      warnHtmlMessage: w,
      escapeParameter: g,
      messageResolver: e.messageResolver,
      messageCompiler: e.messageCompiler,
      __meta: { framework: "vue" }
    };
    P.datetimeFormats = u.value, P.numberFormats = f.value;
    const k = n1(P);
    return r && Dl(k), k;
  })(), ds(T, a.value, l.value);
  function I() {
    return [
      a.value,
      l.value,
      c.value,
      u.value,
      f.value
    ];
  }
  const W = Ie({
    get: () => a.value,
    set: (P) => {
      T.locale = P, a.value = P;
    }
  });
  function K(P) {
    r || (T.fallbackContext = t1());
    try {
      return P();
    } finally {
      r || (T.fallbackContext = void 0);
    }
  }
  function M(P) {
    K(() => ds(T, a.value, P));
  }
  const Y = Ie({
    get: () => l.value,
    set: (P) => {
      l.value = P, T.fallbackLocale = l.value, M(l.value);
    }
  }), ae = Ie(() => c.value), Re = /* @__PURE__ */ Ie(() => u.value), ee = /* @__PURE__ */ Ie(() => f.value);
  function Z() {
    return ve(S) ? S : null;
  }
  function ie(P) {
    S = P, T.postTranslation = P;
  }
  function be() {
    return C;
  }
  function q(P) {
    P !== null && (E = Yl(P)), C = P, T.missing = E;
  }
  const X = (P, k, te, re, je, dt) => {
    I();
    let ht;
    try {
      __INTLIFY_PROD_DEVTOOLS__, ht = K(() => P(T));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (te !== "translate exists" && // for not `te` (e.g `t`)
    Me(ht) && ht === _o || te === "translate exists" && !ht) {
      const [ns, it] = k();
      return t && O ? re(t) : je(ns);
    } else {
      if (dt(ht))
        return ht;
      throw at(nt.UNEXPECTED_RETURN_TYPE);
    }
  };
  function oe(...P) {
    return X((k) => Reflect.apply(Wl, null, [k, ...P]), () => Ti(...P), "translate", (k) => Reflect.apply(k.t, k, [...P]), (k) => k, (k) => G(k));
  }
  function ce(...P) {
    const [k, te, re] = P;
    if (re && !fe(re))
      throw at(nt.INVALID_ARGUMENT);
    return oe(k, te, xe({ resolvedMessage: !0 }, re || {}));
  }
  function le(...P) {
    return X((k) => Reflect.apply(jl, null, [k, ...P]), () => Ai(...P), "datetime format", (k) => Reflect.apply(k.d, k, [...P]), () => Hs, (k) => G(k) || Oe(k));
  }
  function De(...P) {
    return X((k) => Reflect.apply(Vl, null, [k, ...P]), () => Oi(...P), "number format", (k) => Reflect.apply(k.n, k, [...P]), () => Hs, (k) => G(k) || Oe(k));
  }
  function Fe(P) {
    return P.map((k) => G(k) || Me(k) || Ee(k) ? Kl(String(k)) : k);
  }
  const st = {
    normalize: Fe,
    interpolate: (P) => P,
    type: "vnode"
  };
  function ot(...P) {
    return X((k) => {
      let te;
      const re = k;
      try {
        re.processor = st, te = Reflect.apply(Wl, null, [re, ...P]);
      } finally {
        re.processor = null;
      }
      return te;
    }, () => Ti(...P), "translate", (k) => k[Ri](...P), (k) => [Kl(k)], (k) => Oe(k));
  }
  function se(...P) {
    return X((k) => Reflect.apply(Vl, null, [k, ...P]), () => Oi(...P), "number format", (k) => k[Pi](...P), ql, (k) => G(k) || Oe(k));
  }
  function Ue(...P) {
    return X((k) => Reflect.apply(jl, null, [k, ...P]), () => Ai(...P), "datetime format", (k) => k[Ci](...P), ql, (k) => G(k) || Oe(k));
  }
  function _(P) {
    x = P, T.pluralRules = x;
  }
  function b(P, k) {
    const te = D(P), re = T.messageResolver(te, k);
    return re === null ? He(te, k) : re;
  }
  function R(P, k) {
    return X(() => {
      if (!P)
        return !1;
      const te = G(k) ? k : a.value, re = G(k) ? [te] : T.localeFallbacker(T, l.value, te);
      for (let je = 0; je < re.length; je++)
        if (Bs(b(re[je], P)))
          return !0;
      return !1;
    }, () => [P], "translate exists", (te) => Reflect.apply(te.te, te, [P, k]), E1, (te) => Ee(te));
  }
  function U(P) {
    let k = null;
    const te = T.localeFallbacker(T, l.value, a.value);
    for (let re = 0; re < te.length; re++) {
      const je = b(te[re], P);
      if (je != null) {
        k = je;
        break;
      }
    }
    return k;
  }
  function N(P) {
    const k = U(P);
    return k ?? (t ? t.tm(P) || {} : {});
  }
  function D(P) {
    return He(c.value, P) || {};
  }
  function H(P, k) {
    cn(P) || (s && Br(k), c.value[P] = k, T.messages = c.value);
  }
  function d(P, k) {
    cn(P) || (c.value[P] = He(c.value, P) || {}, s && Br(k), Es(k, c.value[P]), T.messages = c.value);
  }
  function p(P) {
    return He(u.value, P) || {};
  }
  function v(P, k) {
    cn(P) || (u.value[P] = k, T.datetimeFormats = u.value, $l(T, P, k));
  }
  function j(P, k) {
    cn(P) || (u.value[P] = xe(He(u.value, P) || {}, k), T.datetimeFormats = u.value, $l(T, P, k));
  }
  function V(P) {
    return He(f.value, P) || {};
  }
  function $(P, k) {
    cn(P) || (f.value[P] = k, T.numberFormats = f.value, Hl(T, P, k));
  }
  function z(P, k) {
    cn(P) || (f.value[P] = xe(He(f.value, P) || {}, k), T.numberFormats = f.value, Hl(T, P, k));
  }
  Gl++, pn(l, () => M(l.value), { deep: !0, flush: "sync" }), t && Vs && (pn(t.locale, (P) => {
    i && (a.value = P, T.locale = P, ds(T, a.value, l.value));
  }), pn(t.fallbackLocale, (P) => {
    i && (l.value = P, T.fallbackLocale = l.value, ds(T, a.value, l.value));
  }));
  const J = {
    id: Gl,
    locale: W,
    fallbackLocale: Y,
    get inheritLocale() {
      return i;
    },
    set inheritLocale(P) {
      i = P, P && t && (W.value = t.locale.value, Y.value = t.fallbackLocale.value);
    },
    get availableLocales() {
      return Object.keys(c.value).sort();
    },
    messages: ae,
    get modifiers() {
      return L;
    },
    get pluralRules() {
      return x || {};
    },
    get isGlobal() {
      return r;
    },
    get missingWarn() {
      return m;
    },
    set missingWarn(P) {
      m = P, T.missingWarn = m;
    },
    get fallbackWarn() {
      return y;
    },
    set fallbackWarn(P) {
      y = P, T.fallbackWarn = y;
    },
    get fallbackRoot() {
      return O;
    },
    set fallbackRoot(P) {
      O = P;
    },
    get fallbackFormat() {
      return A;
    },
    set fallbackFormat(P) {
      A = P, T.fallbackFormat = A;
    },
    get warnHtmlMessage() {
      return w;
    },
    set warnHtmlMessage(P) {
      w = P, T.warnHtmlMessage = P;
    },
    get escapeParameter() {
      return g;
    },
    set escapeParameter(P) {
      g = P, T.escapeParameter = P;
    },
    t: oe,
    getLocaleMessage: D,
    setLocaleMessage: H,
    mergeLocaleMessage: d,
    getPostTranslationHandler: Z,
    setPostTranslationHandler: ie,
    getMissingHandler: be,
    setMissingHandler: q,
    [od]: _
  };
  return J.datetimeFormats = Re, J.numberFormats = ee, J.rt = ce, J.te = R, J.tm = N, J.d = le, J.n = De, J.getDateTimeFormat = p, J.setDateTimeFormat = v, J.mergeDateTimeFormat = j, J.getNumberFormat = V, J.setNumberFormat = $, J.mergeNumberFormat = z, J[id] = n, J[Ri] = ot, J[Ci] = Ue, J[Pi] = se, J;
}
const Go = /* @__PURE__ */ new WeakMap();
function Xn(e) {
  if (!Fn(e))
    return !e;
  let t = Go.get(e);
  return t || (t = new RegExp(`^(?![\\s\\S]*(?:${e.source}))`, e.flags.replace(/[gy]/g, "")), Go.set(e, t), Go.set(t, e)), t;
}
function w1(e) {
  const t = G(e.locale) ? e.locale : Hr, n = G(e.fallbackLocale) || Oe(e.fallbackLocale) || Se(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : t, r = ve(e.missing) ? e.missing : void 0, s = Ee(e.silentTranslationWarn) || Fn(e.silentTranslationWarn) ? Xn(e.silentTranslationWarn) : !0, o = Ee(e.silentFallbackWarn) || Fn(e.silentFallbackWarn) ? Xn(e.silentFallbackWarn) : !0, i = Ee(e.fallbackRoot) ? e.fallbackRoot : !0, a = !!e.formatFallbackMessages, l = Se(e.modifiers) ? e.modifiers : {}, c = e.pluralizationRules, u = ve(e.postTranslation) ? e.postTranslation : void 0, f = G(e.warnHtmlInMessage) ? e.warnHtmlInMessage !== "off" : !0, m = !!e.escapeParameterHtml, y = Ee(e.sync) ? e.sync : !0;
  let O = e.messages;
  if (Se(e.sharedMessages)) {
    const L = e.sharedMessages;
    O = Object.keys(L).reduce((T, F) => {
      if (cn(F))
        return T;
      const I = He(T, F) || (T[F] = {});
      return xe(I, L[F]), T;
    }, O || {});
  }
  const { __i18n: A, __root: C, __injectWithOption: E } = e, S = e.datetimeFormats, w = e.numberFormats, g = e.flatJson;
  return {
    locale: t,
    fallbackLocale: n,
    messages: O,
    flatJson: g,
    datetimeFormats: S,
    numberFormats: w,
    missing: r,
    missingWarn: s,
    fallbackWarn: o,
    fallbackRoot: i,
    fallbackFormat: a,
    modifiers: l,
    pluralRules: c,
    postTranslation: u,
    warnHtmlMessage: f,
    escapeParameter: m,
    messageResolver: e.messageResolver,
    inheritLocale: y,
    __i18n: A,
    __root: C,
    __injectWithOption: E
  };
}
function Li(e = {}) {
  const t = Ws(w1(e)), { __extender: n } = e, r = {
    // id
    id: t.id,
    // locale
    get locale() {
      return t.locale.value;
    },
    set locale(s) {
      t.locale.value = s;
    },
    // fallbackLocale
    get fallbackLocale() {
      return t.fallbackLocale.value;
    },
    set fallbackLocale(s) {
      t.fallbackLocale.value = s;
    },
    // messages
    get messages() {
      return t.messages.value;
    },
    // datetimeFormats
    get datetimeFormats() {
      return t.datetimeFormats.value;
    },
    // numberFormats
    get numberFormats() {
      return t.numberFormats.value;
    },
    // availableLocales
    get availableLocales() {
      return t.availableLocales;
    },
    // missing
    get missing() {
      return t.getMissingHandler();
    },
    set missing(s) {
      t.setMissingHandler(s);
    },
    // silentTranslationWarn
    get silentTranslationWarn() {
      return Xn(t.missingWarn);
    },
    set silentTranslationWarn(s) {
      t.missingWarn = Xn(s);
    },
    // silentFallbackWarn
    get silentFallbackWarn() {
      return Xn(t.fallbackWarn);
    },
    set silentFallbackWarn(s) {
      t.fallbackWarn = Xn(s);
    },
    // modifiers
    get modifiers() {
      return t.modifiers;
    },
    // formatFallbackMessages
    get formatFallbackMessages() {
      return t.fallbackFormat;
    },
    set formatFallbackMessages(s) {
      t.fallbackFormat = s;
    },
    // postTranslation
    get postTranslation() {
      return t.getPostTranslationHandler();
    },
    set postTranslation(s) {
      t.setPostTranslationHandler(s);
    },
    // sync
    get sync() {
      return t.inheritLocale;
    },
    set sync(s) {
      t.inheritLocale = s;
    },
    // warnInHtmlMessage
    get warnHtmlInMessage() {
      return t.warnHtmlMessage ? "warn" : "off";
    },
    set warnHtmlInMessage(s) {
      t.warnHtmlMessage = s !== "off";
    },
    // escapeParameterHtml
    get escapeParameterHtml() {
      return t.escapeParameter;
    },
    set escapeParameterHtml(s) {
      t.escapeParameter = s;
    },
    // pluralizationRules
    get pluralizationRules() {
      return t.pluralRules || {};
    },
    // for internal
    __composer: t,
    // t
    t(...s) {
      return Reflect.apply(t.t, t, [...s]);
    },
    // rt
    rt(...s) {
      return Reflect.apply(t.rt, t, [...s]);
    },
    // te
    te(s, o) {
      return t.te(s, o);
    },
    // tm
    tm(s) {
      return t.tm(s);
    },
    // getLocaleMessage
    getLocaleMessage(s) {
      return t.getLocaleMessage(s);
    },
    // setLocaleMessage
    setLocaleMessage(s, o) {
      t.setLocaleMessage(s, o);
    },
    // mergeLocaleMessage
    mergeLocaleMessage(s, o) {
      t.mergeLocaleMessage(s, o);
    },
    // d
    d(...s) {
      return Reflect.apply(t.d, t, [...s]);
    },
    // getDateTimeFormat
    getDateTimeFormat(s) {
      return t.getDateTimeFormat(s);
    },
    // setDateTimeFormat
    setDateTimeFormat(s, o) {
      t.setDateTimeFormat(s, o);
    },
    // mergeDateTimeFormat
    mergeDateTimeFormat(s, o) {
      t.mergeDateTimeFormat(s, o);
    },
    // n
    n(...s) {
      return Reflect.apply(t.n, t, [...s]);
    },
    // getNumberFormat
    getNumberFormat(s) {
      return t.getNumberFormat(s);
    },
    // setNumberFormat
    setNumberFormat(s, o) {
      t.setNumberFormat(s, o);
    },
    // mergeNumberFormat
    mergeNumberFormat(s, o) {
      t.mergeNumberFormat(s, o);
    }
  };
  return r.__extender = n, r;
}
function v1(e, t, n) {
  return {
    beforeCreate() {
      const r = Wr();
      if (!r)
        throw at(nt.UNEXPECTED_ERROR);
      const s = this.$options;
      if (s.i18n) {
        const i = xe({}, s.i18n);
        if (s.__i18n && (i.__i18n = s.__i18n), i.__root = t, this === this.$root)
          this.$i18n = Jl(e, i);
        else {
          i.__injectWithOption = !0, i.__extender = n.__vueI18nExtend, this.$i18n = Li(i);
          const a = this.$i18n;
          a.__extender && (a.__disposer = a.__extender(this.$i18n));
        }
      } else if (s.__i18n)
        if (this === this.$root)
          this.$i18n = Jl(e, s);
        else {
          this.$i18n = Li({
            __i18n: s.__i18n,
            __injectWithOption: !0,
            __extender: n.__vueI18nExtend,
            __root: t
          });
          const i = this.$i18n;
          i.__extender && (i.__disposer = i.__extender(this.$i18n));
        }
      else
        this.$i18n = e;
      s.__i18nGlobal && cd(t, s, s), this.$t = (...i) => this.$i18n.t(...i), this.$rt = (...i) => this.$i18n.rt(...i), this.$te = (i, a) => this.$i18n.te(i, a), this.$d = (...i) => this.$i18n.d(...i), this.$n = (...i) => this.$i18n.n(...i), this.$tm = (i) => this.$i18n.tm(i), n.__setInstance(r, this.$i18n);
      const o = this.$i18n;
      fd(r, () => {
        o.__disposer && (o.__disposer(), delete o.__disposer, delete o.__extender), n.__deleteInstance(r);
      });
    },
    mounted() {
    },
    unmounted() {
      const r = Wr();
      if (!r)
        throw at(nt.UNEXPECTED_ERROR);
      const s = this.$i18n;
      s && (delete this.$t, delete this.$rt, delete this.$te, delete this.$d, delete this.$n, delete this.$tm, s != null && s.__disposer && (s.__disposer(), delete s.__disposer, delete s.__extender), n.__deleteInstance(r), delete this.$i18n);
    }
  };
}
function Jl(e, t) {
  e.locale = t.locale || e.locale, e.fallbackLocale = t.fallbackLocale || e.fallbackLocale, e.missing = t.missing || e.missing, e.silentTranslationWarn = t.silentTranslationWarn || e.silentFallbackWarn, e.silentFallbackWarn = t.silentFallbackWarn || e.silentFallbackWarn, e.formatFallbackMessages = t.formatFallbackMessages || e.formatFallbackMessages, e.postTranslation = t.postTranslation || e.postTranslation, e.warnHtmlInMessage = t.warnHtmlInMessage || e.warnHtmlInMessage, e.escapeParameterHtml = t.escapeParameterHtml || e.escapeParameterHtml, e.sync = t.sync || e.sync, e.__composer[od](t.pluralizationRules || e.pluralizationRules);
  const n = ua(e.locale, {
    messages: t.messages,
    __i18n: t.__i18n
  });
  return Object.keys(n).forEach((r) => e.mergeLocaleMessage(r, n[r])), t.datetimeFormats && Object.keys(t.datetimeFormats).forEach((r) => e.mergeDateTimeFormat(r, t.datetimeFormats[r])), t.numberFormats && Object.keys(t.numberFormats).forEach((r) => e.mergeNumberFormat(r, t.numberFormats[r])), e;
}
const fa = {
  tag: {
    type: [String, Object]
  },
  locale: {
    type: String
  },
  scope: {
    type: String,
    // NOTE: avoid https://github.com/microsoft/rushstack/issues/1050
    validator: (e) => e === "parent" || e === "global",
    default: "parent"
    /* ComponentI18nScope */
  },
  i18n: {
    type: Object
  }
};
function A1({ slots: e }, t) {
  return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((r, s) => [
    ...r,
    // prettier-ignore
    ...s.type === Ke ? s.children : [s]
  ], []) : t.reduce((n, r) => {
    const s = e[r];
    return s && (n[r] = s()), n;
  }, ye());
}
function dd() {
  return Ke;
}
const O1 = /* @__PURE__ */ Hn({
  /* eslint-disable */
  name: "i18n-t",
  props: xe({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (e) => Me(e) || !isNaN(e)
    }
  }, fa),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const { slots: n, attrs: r } = t, s = e.i18n || da({
      useScope: e.scope,
      __useComponent: !0
    });
    return () => {
      const o = () => {
        const l = Object.keys(n).filter((f) => f[0] !== "_"), c = ye();
        e.locale && (c.locale = e.locale), e.plural !== void 0 && (c.plural = G(e.plural) ? +e.plural : e.plural);
        const u = A1(t, l);
        return s[Ri](e.keypath, u, c);
      }, i = xe(ye(), r), a = G(e.tag) || fe(e.tag) ? e.tag : dd();
      return fe(a) ? _n(a, i, { default: o }) : _n(a, i, o());
    };
  }
}), Xl = O1;
function T1(e) {
  return Oe(e) && !G(e[0]);
}
function hd(e, t, n, r) {
  const { slots: s, attrs: o } = t;
  return () => {
    const i = () => {
      const c = { part: !0 };
      let u = ye();
      e.locale && (c.locale = e.locale), G(e.format) ? c.key = e.format : fe(e.format) && (G(e.format.key) && (c.key = e.format.key), u = Object.keys(e.format).reduce((y, O) => n.includes(O) ? xe(ye(), y, { [O]: e.format[O] }) : y, ye()));
      const f = r(e.value, c, u);
      let m = [c.key];
      return Oe(f) ? m = f.map((y, O) => {
        const A = s[y.type], C = A ? A({ [y.type]: y.value, index: O, parts: f }) : [y.value];
        return T1(C) && (C[0].key = `${y.type}-${O}`), C;
      }) : G(f) && (m = [f]), m;
    }, a = xe(ye(), o), l = G(e.tag) || fe(e.tag) ? e.tag : dd();
    return fe(l) ? _n(l, a, { default: i }) : _n(l, a, i());
  };
}
const R1 = /* @__PURE__ */ Hn({
  /* eslint-disable */
  name: "i18n-n",
  props: xe({
    value: {
      type: Number,
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, fa),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const n = e.i18n || da({
      useScope: e.scope,
      __useComponent: !0
    });
    return hd(e, t, nd, (...r) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      n[Pi](...r)
    ));
  }
}), Ql = R1;
function C1(e, t) {
  const n = e;
  if (e.mode === "composition")
    return n.__getInstance(t) || e.global;
  {
    const r = n.__getInstance(t);
    return r != null ? r.__composer : e.global.__composer;
  }
}
function P1(e) {
  const t = (i) => {
    const { instance: a, value: l } = i;
    if (!a || !a.$)
      throw at(nt.UNEXPECTED_ERROR);
    const c = C1(e, a.$), u = Zl(l);
    return [
      Reflect.apply(c.t, c, [...ec(u)]),
      c
    ];
  };
  return {
    created: (i, a) => {
      const [l, c] = t(a);
      if (Vs) {
        const u = ud(a.instance.$);
        u.active && (i.__i18nWatcher = u.run(() => pn(c.locale, () => {
          a.instance && a.instance.$forceUpdate();
        })));
      }
      i.__composer = c, i.textContent = l;
    },
    unmounted: (i) => {
      Vs && i.__i18nWatcher && (i.__i18nWatcher(), i.__i18nWatcher = void 0, delete i.__i18nWatcher), i.__composer && (i.__composer = void 0, delete i.__composer);
    },
    beforeUpdate: (i, { value: a }) => {
      if (i.__composer) {
        const l = i.__composer, c = Zl(a);
        i.textContent = Reflect.apply(l.t, l, [
          ...ec(c)
        ]);
      }
    },
    getSSRProps: (i) => {
      const [a] = t(i);
      return { textContent: a };
    }
  };
}
function Zl(e) {
  if (G(e))
    return { path: e };
  if (Se(e)) {
    if (!("path" in e))
      throw at(nt.REQUIRED_VALUE, "path");
    return e;
  } else
    throw at(nt.INVALID_VALUE);
}
function ec(e) {
  const { path: t, locale: n, args: r, choice: s, plural: o } = e, i = {}, a = r || {};
  return G(n) && (i.locale = n), Me(s) && (i.plural = s), Me(o) && (i.plural = o), [t, a, i];
}
function L1(e, t, ...n) {
  const r = Se(n[0]) ? n[0] : {};
  (Ee(r.globalInstall) ? r.globalInstall : !0) && ([Xl.name, "I18nT"].forEach((o) => e.component(o, Xl)), [Ql.name, "I18nN"].forEach((o) => e.component(o, Ql)), [rc.name, "I18nD"].forEach((o) => e.component(o, rc))), e.directive("t", P1(t));
}
const I1 = /* @__PURE__ */ Sn("global-vue-i18n");
function x1(e = {}) {
  const t = __VUE_I18N_LEGACY_API__ && Ee(e.legacy) ? e.legacy : __VUE_I18N_LEGACY_API__, n = Ee(e.globalInjection) ? e.globalInjection : !0, r = /* @__PURE__ */ new Map(), [s, o] = N1(e, t), i = /* @__PURE__ */ Sn("");
  function a(f) {
    return r.get(f) || null;
  }
  function l(f, m) {
    r.set(f, m);
  }
  function c(f) {
    r.delete(f);
  }
  const u = {
    // mode
    get mode() {
      return __VUE_I18N_LEGACY_API__ && t ? "legacy" : "composition";
    },
    // install plugin
    install(f, ...m) {
      if (f.__VUE_I18N_SYMBOL__ = i, f.provide(f.__VUE_I18N_SYMBOL__, u), Se(m[0])) {
        const A = m[0];
        u.__composerExtend = A.__composerExtend, u.__vueI18nExtend = A.__vueI18nExtend;
      }
      let y = null;
      !t && n && (y = $1(f, u.global)), __VUE_I18N_FULL_INSTALL__ && L1(f, u, ...m), __VUE_I18N_LEGACY_API__ && t && f.mixin(v1(o, o.__composer, u));
      const O = f.unmount;
      f.unmount = () => {
        y && y(), u.dispose(), O();
      };
    },
    // global accessor
    get global() {
      return o;
    },
    dispose() {
      s.stop();
    },
    // @internal
    __instances: r,
    // @internal
    __getInstance: a,
    // @internal
    __setInstance: l,
    // @internal
    __deleteInstance: c
  };
  return u;
}
function da(e = {}) {
  const t = Wr();
  if (t == null)
    throw at(nt.MUST_BE_CALL_SETUP_TOP);
  if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__)
    throw at(nt.NOT_INSTALLED);
  const n = k1(t), r = D1(n), s = ld(t), o = M1(e, s);
  if (o === "global")
    return cd(r, e, s), r;
  if (o === "parent") {
    let l = tc(n, t, e.__useComponent);
    return l == null && (l = r), l;
  }
  if (o === "isolated") {
    if (n.mode !== "composition")
      throw at(nt.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const l = n, c = xe({}, e), u = tc(n, t);
    c.__root = u || r;
    const f = Ws(c);
    return l.__composerExtend && (f[Jn] = l.__composerExtend(f)), $i() && Vi(() => {
      const y = f[Jn];
      y && (y(), delete f[Jn]);
    }), f;
  }
  const i = n;
  let a = i.__getInstance(t);
  if (a == null) {
    const l = xe({}, e);
    "__i18n" in s && (l.__i18n = s.__i18n), r && (l.__root = r), a = Ws(l), i.__composerExtend && (a[Jn] = i.__composerExtend(a)), i.__setInstance(t, a), U1(i, t, a);
  }
  return a;
}
function N1(e, t) {
  const n = ji(), r = __VUE_I18N_LEGACY_API__ && t ? n.run(() => Li(e)) : n.run(() => Ws(e));
  if (r == null)
    throw at(nt.UNEXPECTED_ERROR);
  return [n, r];
}
function k1(e) {
  const t = wt(e.isCE ? I1 : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!t)
    throw at(e.isCE ? nt.NOT_INSTALLED_WITH_PROVIDE : nt.UNEXPECTED_ERROR);
  return t;
}
function M1(e, t) {
  return sa(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function D1(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function tc(e, t, n = !1) {
  let r = null;
  const s = t.root;
  let o = F1(t, n);
  for (; o != null; ) {
    const i = e;
    if (e.mode === "composition")
      r = i.__getInstance(o);
    else if (__VUE_I18N_LEGACY_API__) {
      const a = i.__getInstance(o);
      a != null && (r = a.__composer, n && r && !r[id] && (r = null));
    }
    if (r != null || s === o)
      break;
    o = o.parent;
  }
  return r;
}
function F1(e, t = !1) {
  return e == null ? null : t && e.vnode.ctx || e.parent;
}
function U1(e, t, n) {
  Xi(() => {
  }, t), fd(t, () => {
    const r = n;
    e.__deleteInstance(t);
    const s = r[Jn];
    s && (s(), delete r[Jn]);
  });
}
const j1 = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], nc = ["t", "rt", "d", "n", "tm", "te"];
function $1(e, t) {
  const n = /* @__PURE__ */ Object.create(null);
  return j1.forEach((s) => {
    const o = Object.getOwnPropertyDescriptor(t, s);
    if (!o)
      throw at(nt.UNEXPECTED_ERROR);
    const i = /* @__PURE__ */ Pe(o.value) ? {
      get() {
        return o.value.value;
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      set(a) {
        o.value.value = a;
      }
    } : {
      get() {
        return o.get && o.get();
      }
    };
    Object.defineProperty(n, s, i);
  }), e.config.globalProperties.$i18n = n, nc.forEach((s) => {
    const o = Object.getOwnPropertyDescriptor(t, s);
    if (!o || !o.value)
      throw at(nt.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${s}`, o);
  }), () => {
    delete e.config.globalProperties.$i18n, nc.forEach((s) => {
      delete e.config.globalProperties[`$${s}`];
    });
  };
}
const V1 = /* @__PURE__ */ Hn({
  /* eslint-disable */
  name: "i18n-d",
  props: xe({
    value: {
      type: [Number, Date],
      required: !0
    },
    format: {
      type: [String, Object]
    }
  }, fa),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const n = e.i18n || da({
      useScope: e.scope,
      __useComponent: !0
    });
    return hd(e, t, td, (...r) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      n[Ci](...r)
    ));
  }
}), rc = V1;
y1();
Jg(Lg);
Xg(qg);
Qg(Fg);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const e = dn();
  e.__INTLIFY__ = !0, Ig(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const H1 = "sub2api_locale", ha = "en", B1 = {
  en: () => import("./index-D-hikBRV.js"),
  zh: () => import("./index-EVVorx34.js")
};
function pd(e) {
  return e === "en" || e === "zh";
}
function W1() {
  const e = localStorage.getItem(H1);
  return e && pd(e) ? e : navigator.language.toLowerCase().startsWith("zh") ? "zh" : ha;
}
const tr = x1({
  legacy: !1,
  locale: W1(),
  fallbackLocale: ha,
  messages: {},
  // 禁用 HTML 消息警告 - 引导步骤使用富文本内容（driver.js 支持 HTML）
  // 这些内容是内部定义的，不存在 XSS 风险
  warnHtmlMessage: !1
}), sc = /* @__PURE__ */ new Set();
async function md(e) {
  if (sc.has(e))
    return;
  const t = B1[e], n = await t();
  tr.global.setLocaleMessage(e, n.default), sc.add(e);
}
async function K1() {
  const e = gd();
  await md(e), document.documentElement.setAttribute("lang", e);
}
function gd() {
  const e = tr.global.locale.value;
  return pd(e) ? e : ha;
}
const E5 = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "zh", name: "中文", flag: "🇨🇳" }
];
function _d(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: z1 } = Object.prototype, { getPrototypeOf: Qt } = Object, { iterator: Zr, toStringTag: bd } = Symbol, Zt = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), yd = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), bo = (e, t, n) => e === Object.prototype || !n && t === null, q1 = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const t = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)), t.every((n) => {
    if (yd(n))
      return !1;
    const r = Object.getOwnPropertyDescriptor(e, n);
    return !!r && r.configurable && r.writable === !0;
  });
}, pa = (e, t) => {
  let n = e;
  const r = [];
  for (; n != null; ) {
    if (r.indexOf(n) !== -1)
      return !1;
    r.push(n);
    const s = Qt(n);
    if (bo(n, s, n === e))
      return !1;
    if (Zt(n, t))
      return !0;
    n = s;
  }
  return !1;
}, G1 = (e, t) => e != null && pa(e, t) ? e[t] : void 0, Y1 = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const t = Qt(e);
  if (t === null && q1(e))
    return e;
  const n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), s = [];
  let o = e;
  for (; o != null && s.indexOf(o) === -1; ) {
    s.push(o);
    const i = o === e ? t : Qt(o);
    if (bo(o, i, o === e))
      break;
    const a = Object.getOwnPropertyNames(o);
    Object.getOwnPropertySymbols && a.push(...Object.getOwnPropertySymbols(o));
    for (const l of a)
      yd(l) || Zt(r, l) || (n[l] = e[l], r[l] = !0);
    o = i;
  }
  return n;
}, ma = /* @__PURE__ */ ((e) => (t) => {
  const n = z1.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), bt = (e) => (e = e.toLowerCase(), (t) => ma(t) === e), yo = (e) => (t) => typeof t === e, { isArray: jn } = Array, $n = yo("undefined");
function or(e) {
  return e !== null && !$n(e) && e.constructor !== null && !$n(e.constructor) && rt(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Ed = bt("ArrayBuffer");
function J1(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && Ed(e.buffer), t;
}
const X1 = yo("string"), rt = yo("function"), Q1 = yo("number"), ir = (e) => e !== null && typeof e == "object", Z1 = (e) => e === !0 || e === !1, Ss = (e) => {
  if (!ir(e))
    return !1;
  const t = Qt(e);
  return (t === null || t === Object.prototype || Qt(t) === null) && // Treat own Symbol.toStringTag or Symbol.iterator members as evidence the
  // value is tagged/iterable, ignoring members reachable only through shared
  // or terminal prototype boundaries. This is exactly what
  // hasOwnInPrototypeChain(val, prop) computes here: every prototype admitted
  // above (null, Object.prototype, or a terminal null-prototype template) is
  // a boundary, so the walk never inspects anything but `val`'s own members,
  // and stops before even those when `val` is itself the boundary
  // Object.prototype. Checking that inline avoids allocating the walker's
  // `seen` list twice per call on the mergeConfig / merge hot path.
  (bo(e, t, !0) || !Zt(e, bd) && !Zt(e, Zr));
}, e_ = (e) => {
  if (!ir(e) || or(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, t_ = bt("Date"), n_ = bt("File"), r_ = (e) => !!(e && typeof e.uri < "u"), s_ = (e) => e && typeof e.getParts < "u", o_ = bt("Blob"), i_ = bt("FileList"), a_ = bt("Set"), l_ = (e) => ir(e) && rt(e.pipe);
function c_() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const oc = c_(), ic = typeof oc.FormData < "u" ? oc.FormData : void 0, u_ = (e) => {
  if (!e) return !1;
  if (ic && e instanceof ic) return !0;
  const t = Qt(e);
  if (!t || t === Object.prototype || !rt(e.append)) return !1;
  const n = ma(e);
  return n === "formdata" || // detect form-data instance
  n === "object" && rt(e.toString) && e.toString() === "[object FormData]";
}, f_ = bt("URLSearchParams"), [d_, h_, p_, m_] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(bt), g_ = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function es(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, s;
  if (typeof e != "object" && (e = [e]), jn(e))
    for (r = 0, s = e.length; r < s; r++)
      t.call(null, e[r], r, e);
  else {
    if (or(e))
      return;
    const o = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = o.length;
    let a;
    for (r = 0; r < i; r++)
      a = o[r], t.call(null, e[a], a, e);
  }
}
function __(e, t) {
  if (or(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, s;
  for (; r-- > 0; )
    if (s = n[r], t === s.toLowerCase())
      return s;
  return null;
}
const xn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Sd = (e) => !$n(e) && e !== xn;
function Ii(...e) {
  const { caseless: t, skipUndefined: n } = Sd(this) && this || {}, r = {}, s = t ? /* @__PURE__ */ Object.create(null) : null, o = (i, a) => {
    if (a === "__proto__" || a === "constructor" || a === "prototype")
      return;
    let l = a;
    if (s && typeof a == "string") {
      const u = a.toLowerCase(), f = s[u];
      f !== void 0 && Zt(r, f) ? l = f : s[u] = a;
    }
    const c = Zt(r, l) ? r[l] : void 0;
    Ss(c) && Ss(i) ? r[l] = Ii(c, i) : Ss(i) ? r[l] = Ii({}, i) : jn(i) ? r[l] = i.slice() : (!n || !$n(i)) && (r[l] = i);
  };
  for (let i = 0, a = e.length; i < a; i++) {
    const l = e[i];
    if (!l || or(l))
      continue;
    if (typeof l != "object" || jn(l)) {
      es(l, o);
      continue;
    }
    const c = Object.keys(l);
    for (let f = 0, m = c.length; f < m; f++)
      o(l[c[f]], c[f]);
    if (!Object.getOwnPropertySymbols)
      continue;
    const u = Object.getOwnPropertySymbols(l);
    for (let f = 0; f < u.length; f++) {
      const m = u[f];
      P_.call(l, m) && o(l[m], m);
    }
  }
  return r;
}
const b_ = (e, t, n, { allOwnKeys: r } = {}) => (es(
  t,
  (s, o) => {
    n && rt(s) ? Object.defineProperty(e, o, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: _d(s, n),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, o, {
      __proto__: null,
      value: s,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: r }
), e), y_ = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), E_ = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    __proto__: null,
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    __proto__: null,
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, S_ = (e, t, n, r) => {
  let s, o, i;
  const a = {};
  if (t = t || {}, e == null) return t;
  do {
    for (s = Object.getOwnPropertyNames(e), o = s.length; o-- > 0; )
      i = s[o], (!r || r(i, e, t)) && !a[i] && (t[i] = e[i], a[i] = !0);
    e = n !== !1 && Qt(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, w_ = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, v_ = (e) => {
  if (!e) return null;
  if (jn(e)) return e;
  let t = e.length;
  if (!Number.isSafeInteger(t) || t < 0 || t > 4294967295) return null;
  const n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  let s = e;
  for (; s != null && n.size < t; ) {
    if (r.has(s)) return null;
    r.add(s);
    const i = Qt(s);
    if (bo(s, i, s === e)) break;
    Object.getOwnPropertyNames(s).forEach((a) => {
      const l = +a;
      Number.isInteger(l) && l >= 0 && l < t && String(l) === a && Zt(s, a) && n.add(l);
    }), s = i;
  }
  if (n.size !== t) return null;
  const o = new Array(t);
  for (; t-- > 0; )
    o[t] = e[t];
  return o;
}, A_ = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Qt(Uint8Array)), O_ = (e, t) => {
  const r = (e && e[Zr]).call(e);
  let s;
  for (; (s = r.next()) && !s.done; ) {
    const o = s.value;
    t.call(e, o[0], o[1]);
  }
}, T_ = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, R_ = bt("HTMLFormElement"), C_ = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, s) {
  return r.toUpperCase() + s;
}), { propertyIsEnumerable: P_ } = Object.prototype, L_ = bt("RegExp"), wd = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  es(n, (s, o) => {
    let i;
    (i = t(s, o, e)) !== !1 && (r[o] = i || s);
  }), Object.defineProperties(e, r);
}, I_ = (e) => {
  wd(e, (t, n) => {
    if (rt(e) && ["arguments", "caller", "callee"].includes(n))
      return !1;
    const r = e[n];
    if (rt(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, x_ = (e, t) => {
  const n = {}, r = (s) => {
    s.forEach((o) => {
      n[o] = !0;
    });
  };
  return jn(e) ? r(e) : r(String(e).split(t)), n;
}, N_ = () => {
}, k_ = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function M_(e) {
  return !!(e && rt(e.append) && e[bd] === "FormData" && e[Zr]);
}
const D_ = (e, t) => {
  const n = /* @__PURE__ */ new WeakSet(), r = rt(t) ? t : null, s = (o) => {
    if (ir(o)) {
      if (n.has(o))
        return;
      if (or(o))
        return o;
      if (!("toJSON" in o)) {
        n.add(o);
        let i;
        if (a_(o)) {
          i = [];
          for (const a of o) {
            const l = s(r ? r(a, void 0) : a);
            !$n(l) && i.push(l);
          }
        } else
          i = jn(o) ? [] : {}, es(o, (a, l) => {
            const c = s(r ? r(a, l) : a);
            !$n(c) && (i[l] = c);
          });
        return n.delete(o), i;
      }
    }
    return o;
  };
  return s(e);
}, F_ = bt("AsyncFunction"), U_ = (e) => e && (ir(e) || rt(e)) && rt(e.then) && rt(e.catch), vd = ((e, t) => e ? setImmediate : t ? ((n, r) => (xn.addEventListener(
  "message",
  ({ source: s, data: o }) => {
    s === xn && o === n && r.length && r.shift()();
  },
  !1
), (s) => {
  r.push(s), xn.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", rt(xn.postMessage)), j_ = typeof queueMicrotask < "u" ? queueMicrotask.bind(xn) : typeof process < "u" && process.nextTick || vd, Ad = (e) => e != null && rt(e[Zr]), $_ = (e) => e != null && pa(e, Zr) && Ad(e), h = {
  isArray: jn,
  isArrayBuffer: Ed,
  isBuffer: or,
  isFormData: u_,
  isArrayBufferView: J1,
  isString: X1,
  isNumber: Q1,
  isBoolean: Z1,
  isObject: ir,
  isPlainObject: Ss,
  isEmptyObject: e_,
  isReadableStream: d_,
  isRequest: h_,
  isResponse: p_,
  isHeaders: m_,
  isUndefined: $n,
  isDate: t_,
  isFile: n_,
  isReactNativeBlob: r_,
  isReactNative: s_,
  isBlob: o_,
  isRegExp: L_,
  isFunction: rt,
  isStream: l_,
  isURLSearchParams: f_,
  isTypedArray: A_,
  isFileList: i_,
  forEach: es,
  merge: Ii,
  extend: b_,
  trim: g_,
  stripBOM: y_,
  inherits: E_,
  toFlatObject: S_,
  kindOf: ma,
  kindOfTest: bt,
  endsWith: w_,
  toArray: v_,
  forEachEntry: O_,
  matchAll: T_,
  isHTMLForm: R_,
  hasOwnProperty: Zt,
  hasOwnProp: Zt,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: pa,
  getSafeProp: G1,
  toSafeFlatObject: Y1,
  reduceDescriptors: wd,
  freezeMethods: I_,
  toObjectSet: x_,
  toCamelCase: C_,
  noop: N_,
  toFiniteNumber: k_,
  findKey: __,
  global: xn,
  isContextDefined: Sd,
  isSpecCompliantForm: M_,
  toJSONObject: D_,
  isAsyncFn: F_,
  isThenable: U_,
  setImmediate: vd,
  asap: j_,
  isIterable: Ad,
  isSafeIterable: $_
}, V_ = h.toObjectSet([
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent"
]), H_ = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  let n, r, s;
  return e && e.split(`
`).forEach(function(i) {
    s = i.indexOf(":"), n = i.substring(0, s).trim().toLowerCase(), r = i.substring(s + 1).trim();
    const a = h.hasOwnProp(t, n);
    !n || a && h.hasOwnProp(V_, n) || (n === "set-cookie" ? a ? t[n].push(r) : t[n] = [r] : t[n] = a ? t[n] + ", " + r : r);
  }), t;
};
function B_(e) {
  let t = 0, n = e.length;
  for (; t < n; ) {
    const r = e.charCodeAt(t);
    if (r !== 9 && r !== 32)
      break;
    t += 1;
  }
  for (; n > t; ) {
    const r = e.charCodeAt(n - 1);
    if (r !== 9 && r !== 32)
      break;
    n -= 1;
  }
  return t === 0 && n === e.length ? e : e.slice(t, n);
}
const W_ = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), K_ = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function ga(e, t) {
  return h.isArray(e) ? e.map((n) => ga(n, t)) : B_(String(e).replace(t, ""));
}
const z_ = (e) => ga(e, W_), q_ = (e) => ga(e, K_);
function Od(e) {
  const t = /* @__PURE__ */ Object.create(null);
  return h.forEach(e.toJSON(), (n, r) => {
    t[r] = q_(n);
  }), t;
}
const ac = Symbol("internals");
function dr(e) {
  return e && String(e).trim().toLowerCase();
}
function ws(e) {
  return e === !1 || e == null ? e : h.isArray(e) ? e.map(ws) : z_(String(e));
}
function G_(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const Y_ = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function Yo(e) {
  let t = 0, n = e.length;
  for (; t < n; ) {
    const r = e.charCodeAt(t);
    if (r !== 9 && r !== 32)
      break;
    t += 1;
  }
  for (; n > t; ) {
    const r = e.charCodeAt(n - 1);
    if (r !== 9 && r !== 32)
      break;
    n -= 1;
  }
  return t === 0 && n === e.length ? e : e.slice(t, n);
}
function J_(e) {
  const t = e.length - 1;
  if (t < 1 || e.charCodeAt(0) !== 34 || e.charCodeAt(t) !== 34)
    return e;
  let n = "";
  for (let r = 1; r < t; r++) {
    const s = e.charCodeAt(r);
    if (s === 34 || s === 92 && (r += 1, r >= t))
      return e;
    n += e[r];
  }
  return n;
}
function X_(e) {
  const t = /* @__PURE__ */ Object.create(null), n = String(e);
  let r = 0, s = !1, o = !1;
  function i(a) {
    const l = Yo(n.slice(r, a)), c = l.indexOf("=");
    if (c < 1)
      return;
    const u = Yo(l.slice(0, c));
    if (!Y_.test(u))
      return;
    const f = u.toLowerCase();
    if (f === "__proto__" || f === "constructor" || f === "prototype")
      return;
    const m = Yo(l.slice(c + 1));
    t[f] = J_(m);
  }
  for (let a = 0; a < n.length; a++) {
    const l = n.charCodeAt(a);
    s ? o ? o = !1 : l === 92 ? o = !0 : l === 34 && (s = !1) : l === 34 ? s = !0 : (l === 44 || l === 59) && (i(a), r = a + 1);
  }
  return i(n.length), t;
}
const Q_ = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim()), Z_ = "__Proto__", lc = (e) => e === "__proto__" ? Z_ : e;
function Jo(e, t, n, r, s) {
  if (h.isFunction(r))
    return r.call(e, t, n);
  if (s && (t = n), !!h.isString(t)) {
    if (h.isString(r))
      return t.indexOf(r) !== -1;
    if (h.isRegExp(r))
      return r.test(t);
  }
}
function e2(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function t2(e, t) {
  const n = h.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: function(s, o, i) {
        return this[r].call(this, t, s, o, i);
      },
      configurable: !0
    });
  });
}
let Be = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const s = this;
    function o(a, l, c) {
      const u = dr(l);
      if (!u)
        return;
      const f = h.findKey(s, u);
      (!f || s[f] === void 0 || c === !0 || c === void 0 && s[f] !== !1) && (s[lc(f || l)] = ws(a));
    }
    const i = (a, l) => h.forEach(a, (c, u) => o(c, u, l));
    if (h.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (h.isString(t) && (t = t.trim()) && !Q_(t))
      i(H_(t), n);
    else if (h.isObject(t) && h.isSafeIterable(t)) {
      let a = /* @__PURE__ */ Object.create(null), l, c;
      for (const u of t) {
        if (!h.isArray(u))
          throw new TypeError("Object iterator must return a key-value pair");
        c = u[0], h.hasOwnProp(a, c) ? (l = a[c], a[c] = h.isArray(l) ? [...l, u[1]] : [l, u[1]]) : a[c] = u[1];
      }
      i(a, n);
    } else
      t != null && o(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = dr(t), t) {
      const r = h.findKey(this, t);
      if (r) {
        const s = this[r];
        if (!n)
          return s;
        if (n === !0)
          return G_(s);
        if (h.isFunction(n))
          return n.call(this, s, r);
        if (h.isRegExp(n))
          return n.exec(s);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = dr(t), t) {
      const r = h.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || Jo(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let s = !1;
    function o(i) {
      if (i = dr(i), i) {
        const a = h.findKey(r, i);
        a && (!n || Jo(r, r[a], a, n)) && (delete r[a], s = !0);
      }
    }
    return h.isArray(t) ? t.forEach(o) : o(t), s;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, s = !1;
    for (; r--; ) {
      const o = n[r];
      (!t || Jo(this, this[o], o, t, !0)) && (delete this[o], s = !0);
    }
    return s;
  }
  normalize(t) {
    const n = this, r = /* @__PURE__ */ Object.create(null);
    return h.forEach(this, (s, o) => {
      const i = h.findKey(r, o);
      if (i) {
        n[i] = ws(s), delete n[o];
        return;
      }
      const a = lc(t ? e2(o) : String(o).trim());
      a !== o && delete n[o], n[a] = ws(s), r[a] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = /* @__PURE__ */ Object.create(null);
    return h.forEach(this, (r, s) => {
      r != null && r !== !1 && (n[s] = t && h.isArray(r) ? r.join(", ") : r);
    }), n;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, n]) => t + ": " + n).join(`
`);
  }
  getSetCookie() {
    const t = this.get("set-cookie");
    return h.isArray(t) ? t : t == null || t === !1 ? [] : [t];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(t) {
    return t instanceof this ? t : new this(t);
  }
  static parseParameters(t) {
    return X_(t);
  }
  static concat(t, ...n) {
    const r = new this(t);
    return n.forEach((s) => r.set(s)), r;
  }
  static accessor(t) {
    const r = (this[ac] = this[ac] = {
      accessors: {}
    }).accessors, s = this.prototype;
    function o(i) {
      const a = dr(i);
      r[a] || (t2(s, i), r[a] = !0);
    }
    return h.isArray(t) ? t.forEach(o) : o(t), this;
  }
};
Be.accessor([
  "Content-Type",
  "Content-Length",
  "Content-Encoding",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
h.reduceDescriptors(Be.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
h.freezeMethods(Be);
const Gt = "[REDACTED ****]", cc = ["httpAgent", "httpsAgent"], n2 = 100;
function Eo(e) {
  if (h.hasOwnProp(e, "toJSON"))
    return !0;
  const t = /* @__PURE__ */ new Set([e]);
  let n = Object.getPrototypeOf(e);
  for (; n && n !== Object.prototype && n !== Array.prototype && !t.has(n); ) {
    if (h.hasOwnProp(n, "toJSON"))
      return !0;
    t.add(n), n = Object.getPrototypeOf(n);
  }
  return !1;
}
function uc(e) {
  if (!h.isObject(e))
    return !1;
  try {
    return !(h.isPlainObject(e) || h.isArray(e) || Eo(e) || h.isDate(e) || h.isRegExp(e) || h.isURLSearchParams(e));
  } catch {
    return !0;
  }
}
function hs(e, t, n) {
  const r = /* @__PURE__ */ new Set();
  let s = e;
  for (; s && !r.has(s); ) {
    r.add(s);
    const o = Object.getOwnPropertyDescriptor(s, t);
    if (o)
      return "value" in o ? o.value : void 0;
    if (!n)
      return;
    s = Object.getPrototypeOf(s);
  }
}
function r2(e) {
  try {
    return h.isObject(hs(e, "sockets")) && h.isObject(hs(e, "freeSockets")) && h.isObject(hs(e, "requests")) && h.isFunction(hs(e, "addRequest", !0)) && !h.isPlainObject(e) && !Eo(e);
  } catch {
    return !1;
  }
}
function s2(e) {
  let t;
  try {
    const r = e.constructor;
    t = r && r.name;
  } catch {
  }
  return `[${typeof t == "string" && t.length > 0 && t.length <= n2 ? t : "Agent"}]`;
}
function o2(e) {
  const t = /* @__PURE__ */ new Set();
  if (h.isObject(e))
    for (const n of cc) {
      let r;
      try {
        r = Object.getOwnPropertyDescriptor(e, n);
      } catch {
        continue;
      }
      r && "value" in r && uc(r.value) && t.add(r.value);
    }
  return (n, r) => h.isObject(n) && (t.has(n) || cc.includes(r) && uc(n) || r2(n)) ? s2(n) : n;
}
function i2(e, t, n) {
  const r = new Set(t.map((i) => String(i).toLowerCase())), s = [], o = (i) => {
    if (i === null || typeof i != "object" || h.isBuffer(i)) return i;
    if (s.indexOf(i) !== -1) return;
    i instanceof Be && (i = i.toJSON()), s.push(i);
    let a;
    if (h.isArray(i))
      a = [], i.forEach((l, c) => {
        const u = o(n(l, c));
        h.isUndefined(u) || (a[c] = u);
      });
    else {
      if (!h.isPlainObject(i) && Eo(i))
        return s.pop(), i;
      a = /* @__PURE__ */ Object.create(null);
      for (const l of Object.keys(i)) {
        const c = r.has(l.toLowerCase()) ? Gt : o(n(i[l], l));
        h.isUndefined(c) || (a[l] = c);
      }
    }
    return s.pop(), a;
  };
  return o(e);
}
function a2(e) {
  return e instanceof B ? !0 : !(e instanceof Error) && Object.prototype.toString.call(e) !== "[object Error]" ? !1 : h.hasOwnProp(e, "isAxiosError") && e.isAxiosError === !0;
}
function l2(e) {
  return e === "__proto__" || e === "constructor" || e === "prototype";
}
const c2 = 100;
function u2(e) {
  return h.isArrayBuffer(e) || h.isArrayBufferView(e) || h.isBlob(e) || h.isFile(e);
}
function fc(e) {
  const t = new Array(e);
  return Object.defineProperty(t, "toJSON", { __proto__: null, value: void 0 }), t;
}
function dc(e, t, n) {
  Object.defineProperty(e, t, {
    __proto__: null,
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
const hc = typeof Set < "u" ? Set.prototype.values : null, Td = {
  "[object Number]": Number.prototype.valueOf,
  "[object String]": String.prototype.valueOf,
  "[object Boolean]": Boolean.prototype.valueOf
};
h.isFunction(h.global.BigInt) && (Td["[object BigInt]"] = h.global.BigInt.prototype.valueOf);
function f2(e) {
  const t = Td[Object.prototype.toString.call(e)];
  if (t)
    try {
      return { value: t.call(e) };
    } catch {
      return;
    }
}
function pc(e, t, n) {
  const r = new Set((n || []).map((i) => String(i).toLowerCase())), s = /* @__PURE__ */ new Set(), o = (i, a, l, c) => {
    if (typeof i == "bigint")
      return i.toString();
    if (typeof i == "function" || typeof i == "symbol")
      return;
    if (i === null || typeof i != "object")
      return i;
    if (l > c2 || u2(i) || h.isStream(i) || h.isReadableStream(i) || a2(i) || s.has(i))
      return;
    let u;
    if (!c && Eo(i))
      try {
        u = i.toJSON;
      } catch {
        return;
      }
    if (h.isFunction(u)) {
      let A;
      try {
        A = u.call(i, a);
      } catch {
        return;
      }
      if (A !== i) {
        s.add(i);
        const C = o(A, a, l, !0);
        return s.delete(i), C;
      }
    }
    const f = f2(i);
    if (f)
      return o(f.value, a, l, !0);
    let m;
    if (hc && (i instanceof Set || Object.prototype.toString.call(i) === "[object Set]"))
      try {
        m = hc.call(i);
      } catch {
      }
    s.add(i);
    const y = (A, C) => {
      const E = String(C);
      if (r.has(E))
        return Gt;
      const S = o(A, E, l + 1, !1);
      return h.isUndefined(S) ? null : S;
    };
    let O;
    if (m) {
      O = fc(0);
      for (const A of m)
        dc(O, O.length, y(A, O.length));
    } else if (h.isArray(i)) {
      O = fc(i.length);
      for (let A = 0; A < O.length; A++)
        dc(O, A, h.hasOwnProp(i, A) ? y(i[A], A) : null);
    } else {
      O = /* @__PURE__ */ Object.create(null);
      for (const [A, C] of Object.entries(i)) {
        if (l2(A))
          continue;
        const E = r.has(A.toLowerCase()) ? Gt : o(C, A, l + 1, !1);
        h.isUndefined(E) || (O[A] = E);
      }
    }
    return s.delete(i), O;
  };
  try {
    return o(e, t, 0, !1);
  } catch {
    return;
  }
}
function d2(e, t) {
  if (!e || typeof e != "object")
    return;
  const n = h.isArray(t) ? t : [], r = new Set(n.map((o) => String(o).toLowerCase())), s = /* @__PURE__ */ Object.create(null);
  if (h.hasOwnProp(e, "status") && (s.status = e.status), h.hasOwnProp(e, "statusText") && (s.statusText = r.has("statustext") ? Gt : e.statusText), h.hasOwnProp(e, "headers") && e.headers != null)
    if (r.has("headers"))
      s.headers = Gt;
    else {
      const o = pc(e.headers, "headers", n);
      h.isUndefined(o) || (s.headers = o);
    }
  if (h.hasOwnProp(e, "data"))
    if (r.has("data"))
      s.data = Gt;
    else {
      const o = pc(e.data, "data", n);
      h.isUndefined(o) || (s.data = o);
    }
  return s;
}
function mc(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function h2(e) {
  return e.errors.map((n) => {
    try {
      return n && n.message ? mc(n.message) : mc(n);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
const p2 = `
Caused by: `, xi = Symbol("causeStack");
function m2(e, t) {
  const n = h.hasOwnProp(e, xi) && e[xi];
  return n && t.endsWith(n) ? t.length - n.length : -1;
}
function g2(e, t) {
  try {
    const n = t && t.stack;
    if (typeof n != "string" || !n)
      return;
    const r = e.stack;
    if (typeof r != "string" || !r)
      return;
    const s = p2 + n;
    e.stack = r + s, Object.defineProperty(e, xi, { __proto__: null, value: s });
  } catch {
  }
}
let B = class Rd extends Error {
  static from(t, n, r, s, o, i) {
    let a = t.message;
    !a && h.isArray(t.errors) && t.errors.length && (a = h2(t));
    const l = new Rd(a, n || t.code, r, s, o);
    return Object.defineProperty(l, "cause", {
      __proto__: null,
      value: t,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), l.name = t.name, g2(l, t), t.status != null && l.status == null && (l.status = t.status), i && Object.assign(l, i), l;
  }
  /**
   * Create an Error with the specified message, config, error code, request and response.
   *
   * @param {string} message The error message.
   * @param {string} [code] The error code (for example, 'ECONNABORTED').
   * @param {Object} [config] The config.
   * @param {Object} [request] The request.
   * @param {Object} [response] The response.
   *
   * @returns {Error} The created error.
   */
  constructor(t, n, r, s, o) {
    super(t), Object.defineProperty(this, "message", {
      // Null-proto descriptor so a polluted Object.prototype.get cannot turn
      // this data descriptor into an accessor descriptor on the way in.
      __proto__: null,
      value: t,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, n && (this.code = n), r && (this.config = r), s && (this.request = s), o && (this.response = o, this.status = o.status);
  }
  toJSON() {
    const t = this.config, n = t && h.hasOwnProp(t, "redact") ? t.redact : void 0, r = o2(t), s = h.isArray(n) && n.length > 0 ? i2(t, n, r) : h.toJSONObject(t, r), o = t && h.hasOwnProp(t, "serializeErrorResponse") && t.serializeErrorResponse === !0, i = {
      // Standard
      message: this.message,
      name: this.name,
      // Microsoft
      description: this.description,
      number: this.number,
      // Mozilla
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      // Axios
      config: s,
      code: this.code,
      status: this.status
    };
    if (o) {
      let a;
      try {
        const l = this.response;
        a = l ? d2(l, n) : void 0;
      } catch {
        a = void 0;
      }
      a !== void 0 && (i.response = a);
    }
    return i;
  }
};
B.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
B.ERR_BAD_OPTION = "ERR_BAD_OPTION";
B.ECONNABORTED = "ECONNABORTED";
B.ETIMEDOUT = "ETIMEDOUT";
B.ECONNREFUSED = "ECONNREFUSED";
B.ERR_NETWORK = "ERR_NETWORK";
B.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
B.ERR_DEPRECATED = "ERR_DEPRECATED";
B.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
B.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
B.ERR_CANCELED = "ERR_CANCELED";
B.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
B.ERR_INVALID_URL = "ERR_INVALID_URL";
B.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
const _2 = null, Cd = 100;
function Ni(e) {
  return h.isPlainObject(e) || h.isArray(e);
}
function Pd(e) {
  return h.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Xo(e, t, n) {
  return e ? e.concat(t).map(function(s, o) {
    return s = Pd(s), !n && o ? "[" + s + "]" : s;
  }).join(n ? "." : "") : t;
}
function b2(e) {
  return h.isArray(e) && !e.some(Ni);
}
const y2 = h.toFlatObject(h, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function So(e, t, n) {
  if (!h.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData();
  const r = (S, w) => {
    const g = h.getSafeProp(n, S);
    return h.isUndefined(g) ? w : g;
  }, s = r("metaTokens", !0), o = r("visitor") || A, i = r("dots", !1), a = r("indexes", !1), l = r("Blob") || typeof Blob < "u" && Blob, c = r("maxDepth", Cd), u = l && h.isSpecCompliantForm(t), f = [];
  if (!h.isFunction(o))
    throw new TypeError("visitor must be a function");
  function m(S) {
    if (S === null) return "";
    if (h.isDate(S))
      return S.toISOString();
    if (h.isBoolean(S))
      return S.toString();
    if (!u && h.isBlob(S))
      throw new B("Blob is not supported. Use a Buffer instead.");
    if (h.isArrayBuffer(S) || h.isTypedArray(S)) {
      if (u && typeof l == "function")
        return new l([S]);
      throw new B(
        "Blob is not supported. Use a Buffer instead.",
        B.ERR_NOT_SUPPORT
      );
    }
    return S;
  }
  function y(S) {
    if (S > c)
      throw new B(
        "Object is too deeply nested (" + S + " levels). Max depth: " + c,
        B.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function O(S, w) {
    if (c === 1 / 0)
      return JSON.stringify(S);
    const g = [];
    return JSON.stringify(S, function(x, T) {
      if (!h.isObject(T))
        return T;
      for (; g.length && g[g.length - 1] !== this; )
        g.pop();
      return g.push(T), y(w + g.length - 1), T;
    });
  }
  function A(S, w, g) {
    let L = S;
    if (h.isReactNative(t) && h.isReactNativeBlob(S))
      return t.append(Xo(g, w, i), m(S)), !1;
    if (S && !g && typeof S == "object") {
      if (h.endsWith(w, "{}"))
        w = s ? w : w.slice(0, -2), S = O(S, 1);
      else if (h.isArray(S) && b2(S) || (h.isFileList(S) || h.endsWith(w, "[]")) && (L = h.toArray(S)))
        return w = Pd(w), L.forEach(function(T, F) {
          !(h.isUndefined(T) || T === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            a === !0 ? Xo([w], F, i) : a === null ? w : w + "[]",
            m(T)
          );
        }), !1;
    }
    return Ni(S) ? !0 : (t.append(Xo(g, w, i), m(S)), !1);
  }
  const C = Object.assign(y2, {
    defaultVisitor: A,
    convertValue: m,
    isVisitable: Ni
  });
  function E(S, w, g = 0) {
    if (!h.isUndefined(S)) {
      if (y(g), f.indexOf(S) !== -1)
        throw new Error("Circular reference detected in " + w.join("."));
      f.push(S), h.forEach(S, function(x, T) {
        (!(h.isUndefined(x) || x === null) && o.call(t, x, h.isString(T) ? T.trim() : T, w, C)) === !0 && E(x, w ? w.concat(T) : [T], g + 1);
      }), f.pop();
    }
  }
  if (!h.isObject(e))
    throw new TypeError("data must be an object");
  return E(e), t;
}
function gc(e) {
  const t = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+"
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20/g, function(r) {
    return t[r];
  });
}
function _a(e, t) {
  this._pairs = [], e && So(e, this, t);
}
const Ld = _a.prototype;
Ld.append = function(t, n) {
  this._pairs.push([t, n]);
};
Ld.toString = function(t) {
  const n = t ? (r) => t.call(this, r, gc) : gc;
  return this._pairs.map(function(s) {
    return n(s[0]) + "=" + n(s[1]);
  }, "").join("&");
};
function E2(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Id(e, t, n) {
  if (!t)
    return e;
  e = e || "";
  const r = h.isFunction(n) ? {
    serialize: n
  } : n, s = h.getSafeProp(r, "encode") || E2, o = h.getSafeProp(r, "serialize");
  let i;
  if (o ? i = o(t, r) : i = h.isURLSearchParams(t) ? t.toString() : new _a(t, r).toString(s), i) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
const hr = Symbol("internals");
function xd(e) {
  return e ? e.length : 0;
}
function _c(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function S2(e) {
  return typeof e == "string" && e !== "" && String(Number(e)) === e ? Number(e) : e;
}
function pr(e, t) {
  const n = e.handlers, r = xd(n);
  n !== t.handlersRef ? (t.handlersRef = n, t.handlerEntries.clear()) : r !== t.handlersLength && (r ? t.handlerEntries.forEach(function(o, i) {
    n[o.index] !== o.handler && t.handlerEntries.delete(i);
  }) : t.handlerEntries.clear()), t.handlersLength = r;
}
class bc {
  constructor() {
    this.handlers = [], this[hr] = {
      handlersRef: this.handlers,
      handlersLength: this.handlers.length,
      handlerEntries: /* @__PURE__ */ new Map(),
      iterationDepth: 0,
      nextId: 0
    };
  }
  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   * @param {Object} options The options for the interceptor, synchronous and runWhen
   *
   * @return {Number} An ID used to remove interceptor later
   */
  use(t, n, r) {
    const s = {
      fulfilled: t,
      rejected: n,
      // Options from a class or template object are read as usual; a value
      // only inherited from Object.prototype is ignored.
      synchronous: r && h.hasOwnInPrototypeChain(r, "synchronous") ? r.synchronous : !1,
      runWhen: r && h.hasOwnInPrototypeChain(r, "runWhen") ? r.runWhen : null
    }, o = this[hr];
    this.handlers == null && (this.handlers = []), pr(this, o);
    const i = o.nextId++;
    return this.handlers.push(s), o.handlerEntries.set(i, {
      handler: s,
      index: this.handlers.length - 1
    }), o.handlersLength = this.handlers.length, i;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(t) {
    const n = this[hr];
    pr(this, n);
    const r = S2(t), s = n.handlerEntries.get(r);
    if (s) {
      if (n.handlerEntries.delete(r), this.handlers[s.index] !== s.handler)
        return;
      this.handlers[s.index] = null, n.iterationDepth || (_c(this.handlers), n.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], pr(this, this[hr]));
  }
  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(t) {
    const n = this[hr];
    pr(this, n), n.iterationDepth++;
    try {
      h.forEach(this.handlers, function(s) {
        s !== null && t(s);
      });
    } finally {
      --n.iterationDepth || (pr(this, n), _c(this.handlers), n.handlersLength = xd(this.handlers));
    }
  }
}
const ba = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0,
  encodeBasicAuthUsername: !1
}, w2 = typeof URLSearchParams < "u" ? URLSearchParams : _a, v2 = typeof FormData < "u" ? FormData : null, A2 = typeof Blob < "u" ? Blob : null, O2 = {
  isBrowser: !0,
  classes: {
    URLSearchParams: w2,
    FormData: v2,
    Blob: A2
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, ya = typeof window < "u" && typeof document < "u", ki = typeof navigator == "object" && navigator || void 0, T2 = ya && (!ki || ["ReactNative", "NativeScript", "NS"].indexOf(ki.product) < 0), R2 = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", C2 = ya && window.location.href || "http://localhost", P2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: ya,
  hasStandardBrowserEnv: T2,
  hasStandardBrowserWebWorkerEnv: R2,
  navigator: ki,
  origin: C2
}, Symbol.toStringTag, { value: "Module" })), Le = {
  ...P2,
  ...O2
};
function L2(e, t) {
  return So(e, new Le.classes.URLSearchParams(), {
    visitor: function(n, r, s, o) {
      return Le.isNode && h.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : o.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
const yc = Cd;
function Nd(e) {
  if (e > yc)
    throw new B(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + yc,
      B.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function I2(e) {
  const t = [], n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    Nd(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
  return t;
}
function kd(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const s = n.length;
  let o;
  for (r = 0; r < s; r++)
    o = n[r], t[o] = e[o];
  return t;
}
function Md(e) {
  if (!h.isArray(e)) return e;
  const t = Object.keys(e);
  return t.length !== e.length || t.some((n, r) => n !== String(r)) ? kd(e) : e;
}
function x2(e) {
  const t = [e];
  for (; t.length; ) {
    const n = t.pop();
    Object.keys(n).forEach((r) => {
      const s = n[r] = Md(n[r]);
      (h.isArray(s) || h.isPlainObject(s)) && t.push(s);
    });
  }
  return e;
}
function Dd(e) {
  function t(n, r, s, o) {
    Nd(o);
    let i = n[o++];
    if (i === "__proto__") return !0;
    const a = Number.isFinite(+i), l = o >= n.length;
    return i = !i && h.isArray(s) ? s.length : i, l ? (h.hasOwnProp(s, i) ? (s[i] = Md(s[i]), s[i] = h.isArray(s[i]) ? s[i].concat(r) : [s[i], r]) : s[i] = r, !a) : ((!h.hasOwnProp(s, i) || !h.isObject(s[i])) && (s[i] = []), t(n, r, s[i], o) && h.isArray(s[i]) && (s[i] = kd(s[i])), !a);
  }
  if (h.isFormData(e) && h.isFunction(e.entries)) {
    const n = {};
    return h.forEachEntry(e, (r, s) => {
      t(I2(r), s, n, 0);
    }), x2(n);
  }
  return null;
}
const Fd = Object.freeze([
  "get",
  "delete",
  "head",
  "options",
  "post",
  "put",
  "patch",
  "purge",
  "link",
  "unlink",
  "query"
]), Kn = (e, t) => e != null && h.hasOwnProp(e, t) ? e[t] : void 0;
function N2(e, t, n) {
  if (h.isString(e))
    try {
      return (t || JSON.parse)(e), h.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const ar = {
  transitional: ba,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", s = r.indexOf("application/json") > -1, o = h.isObject(t);
      if (o && h.isHTMLForm(t) && (t = new FormData(t)), h.isFormData(t))
        return s ? JSON.stringify(Dd(t)) : t;
      if (h.isArrayBuffer(t) || h.isBuffer(t) || h.isStream(t) || h.isFile(t) || h.isBlob(t) || h.isReadableStream(t))
        return t;
      if (h.isArrayBufferView(t))
        return t.buffer;
      if (h.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let a;
      if (o) {
        const l = Kn(this, "formSerializer");
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return L2(t, l).toString();
        if ((a = h.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const c = Kn(this, "env"), u = c && c.FormData;
          return So(
            a ? { "files[]": t } : t,
            u && new u(),
            l
          );
        }
      }
      return o || s ? (n.setContentType("application/json", !1), N2(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = Kn(this, "transitional") || ar.transitional, r = n && n.forcedJSONParsing, s = Kn(this, "responseType"), o = s === "json";
      if (h.isResponse(t) || h.isReadableStream(t))
        return t;
      if (t && h.isString(t) && (r && !s || o)) {
        const a = !(n && n.silentJSONParsing) && o;
        try {
          return JSON.parse(t, Kn(this, "parseReviver"));
        } catch (l) {
          if (a)
            throw l.name === "SyntaxError" ? B.from(l, B.ERR_BAD_RESPONSE, this, null, Kn(this, "response")) : l;
        }
      }
      return t;
    }
  ],
  /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: Le.classes.FormData,
    Blob: Le.classes.Blob
  },
  validateStatus: function(t) {
    return t >= 200 && t < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
h.forEach(Fd, (e) => {
  ar.headers[e] = {};
});
function Qo(e, t) {
  const n = this || ar, r = t || n, s = Be.from(r.headers);
  let o = r.data;
  return h.forEach(e, function(a) {
    o = a.call(n, o, s.normalize(), t ? t.status : void 0);
  }), s.normalize(), o;
}
function Ud(e) {
  return !!(e && e.__CANCEL__);
}
let ts = class extends B {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(t, n, r) {
    super(t ?? "canceled", B.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function jd(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new B(
    "Request failed with status code " + n.status,
    n.status >= 400 && n.status < 500 ? B.ERR_BAD_REQUEST : B.ERR_BAD_RESPONSE,
    n.config,
    n.request,
    n
  ));
}
const k2 = /[\t\n\r]/g;
function $d(e) {
  if (typeof e != "string")
    return e;
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; )
    t++;
  return e.slice(t).replace(k2, "");
}
function Zo(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1].toLowerCase() || "";
}
const Ec = (e) => {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, Vd = Le.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, n, r, s, o, i) {
      if (typeof document > "u") return;
      const a = [`${e}=${encodeURIComponent(t)}`];
      h.isNumber(n) && a.push(`expires=${new Date(n).toUTCString()}`), h.isString(r) && a.push(`path=${r}`), h.isString(s) && a.push(`domain=${s}`), o === !0 && a.push("secure"), h.isString(i) && a.push(`SameSite=${i}`), document.cookie = a.join("; ");
    },
    read(e) {
      if (typeof document > "u") return null;
      const t = document.cookie;
      if (!t) return null;
      const n = t.split(";");
      for (let r = 0; r < n.length; r++) {
        const s = n[r].replace(/^\s+/, ""), o = s.indexOf("=");
        if (o !== -1 && s.slice(0, o) === e)
          return Ec(s.slice(o + 1));
      }
      return null;
    },
    async readAsync(e) {
      try {
        const t = typeof window < "u" && window.cookieStore;
        if (t && h.isFunction(t.get)) {
          const n = await t.get(e);
          return n ? Ec(n.value) : null;
        }
      } catch {
      }
      return this.read(e);
    },
    remove(e) {
      this.write(e, "", Date.now() - 864e5, "/");
    }
  }
) : (
  // Non-standard browser env (web workers, react-native) lack needed support.
  {
    write() {
    },
    read() {
      return null;
    },
    async readAsync() {
      return null;
    },
    remove() {
    }
  }
);
function M2(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let s = 0, o = 0, i;
  return t = t !== void 0 ? t : 1e3, function(l) {
    const c = Date.now(), u = r[o];
    i || (i = c), n[s] = l, r[s] = c;
    let f = o, m = 0;
    for (; f !== s; )
      m += n[f++], f = f % e;
    if (s = (s + 1) % e, s === o && (o = (o + 1) % e), c - i < t)
      return;
    const y = u && c - u;
    return y ? Math.round(m * 1e3 / y) : void 0;
  };
}
function D2(e, t) {
  let n = 0, r = 1e3 / t, s, o;
  const i = (u, f = Date.now()) => {
    n = f, s = null, o && (clearTimeout(o), o = null), e(...u);
  };
  return [(...u) => {
    const f = Date.now(), m = f - n;
    m >= r ? i(u, f) : (s = u, o || (o = setTimeout(() => {
      o = null, i(s);
    }, r - m)));
  }, () => s && i(s), (...u) => i(u)];
}
const Ks = (e, t, n = 3) => {
  let r = 0;
  const s = M2(50, 250);
  return D2((o) => {
    if (!o || !h.isNumber(o.loaded))
      return;
    const i = o.loaded, a = o.lengthComputable ? o.total : void 0, l = Math.max(0, a != null ? Math.min(i, a) : i), c = Math.max(0, l - r), u = s(c);
    r = Math.max(r, l);
    const f = {
      loaded: l,
      total: a,
      progress: a ? l / a : void 0,
      bytes: c,
      rate: u || void 0,
      estimated: u && a ? (a - l) / u : void 0,
      event: o,
      lengthComputable: a != null,
      [t ? "download" : "upload"]: !0
    };
    e(f);
  }, n);
}, Sc = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, wc = (e, t = h.asap) => (...n) => t(() => e(...n)), F2 = Le.hasStandardBrowserEnv ? /* @__PURE__ */ ((e) => (t) => (t = new URL(t, document.baseURI || Le.origin), e.protocol === t.protocol && e.host === t.host && e.port === t.port))(new URL(Le.origin)) : () => !0;
function U2(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function j2(e, t) {
  if (!t)
    return e;
  let n = e.length;
  for (; n > 0 && e.charCodeAt(n - 1) === 47; )
    n--;
  return n === 0 ? "/" + t.replace(/^[/\\\t\n\r]+/, "") : e.slice(0, n) + "/" + t.replace(/^\/+/, "");
}
const $2 = /^https?:(?!\/\/)/i;
function V2(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (t, n, r = "") => `${n}${r}${Gt}`);
}
function H2(e) {
  const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${Gt}@`), n = t.indexOf("#"), s = (n === -1 ? t : t.slice(0, n)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${Gt}`
  );
  return n === -1 ? s : `${s}#${V2(t.slice(n + 1))}`;
}
function vc(e, t) {
  if (typeof e == "string") {
    const n = $d(e);
    if ($2.test(n))
      throw new B(
        `Invalid URL ${JSON.stringify(H2(n))}: missing "//" after protocol`,
        B.ERR_INVALID_URL,
        t
      );
  }
}
function Hd(e, t, n, r) {
  vc(t, r);
  let s = !U2(t);
  return e && (s || n === !1) ? (vc(e, r), j2(e, t)) : t;
}
function B2(e) {
  const t = [{ value: e }], n = /* @__PURE__ */ new WeakSet(), r = /* @__PURE__ */ new WeakSet();
  for (; t.length; ) {
    const { value: s, done: o } = t.pop();
    if (!h.isPlainObject(s) && !h.isArray(s)) continue;
    if (o) {
      n.delete(s);
      continue;
    }
    if (n.has(s))
      throw new B(
        "Circular reference detected in params",
        B.ERR_BAD_OPTION_VALUE
      );
    if (r.has(s)) continue;
    r.add(s), n.add(s), t.push({ value: s, done: !0 });
    const i = Object.keys(s);
    Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor && Object.getOwnPropertySymbols(s).forEach((a) => {
      const l = Object.getOwnPropertyDescriptor(s, a);
      l && l.enumerable && i.push(a);
    }), i.forEach((a) => {
      if (a === "__proto__" || a === "constructor" || a === "prototype") {
        const l = Object.getOwnPropertyDescriptor(s, a);
        l && h.hasOwnProp(l, "value") && t.push({ value: l.value });
      } else
        t.push({ value: s[a] });
    });
  }
}
const { propertyIsEnumerable: W2 } = Object.prototype, Ac = (e) => e instanceof Be ? { ...e } : e, zs = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
  Object.getOwnPropertySymbols(e).filter((t) => {
    const n = Object.getOwnPropertyDescriptor(e, t);
    return n && n.enumerable;
  })
) : Object.keys(e), K2 = (e, t) => {
  const n = zs(e), r = zs(t);
  if (n.length === 0) return r;
  for (let s = 0, o = r.length; s < o; s++)
    W2.call(e, r[s]) || n.push(r[s]);
  return n;
};
function z2(e, t) {
  const n = [], r = /* @__PURE__ */ new WeakMap(), s = {};
  function o(a, l) {
    if (!h.isPlainObject(l))
      return h.isArray(l) ? l.slice() : l;
    const c = h.isPlainObject(a) ? a : s;
    let u = r.get(l);
    if (u || (u = /* @__PURE__ */ new WeakMap(), r.set(l, u)), u.has(c)) return u.get(c);
    const f = {};
    return u.set(c, f), n.push({ base: c, source: l, result: f }), f;
  }
  const i = h.isUndefined(t) ? o(void 0, e) : o(e, t);
  for (; n.length; ) {
    const { base: a, source: l, result: c } = n.pop(), u = new Set(zs(a)), f = new Set(zs(l));
    (/* @__PURE__ */ new Set([...u, ...f])).forEach((y) => {
      if (y === "__proto__" || y === "constructor" || y === "prototype") return;
      const O = f.has(y), A = O ? l[y] : void 0, C = (!O || h.isPlainObject(A)) && u.has(y) ? a[y] : void 0;
      c[y] = O ? o(C, A) : o(void 0, C);
    });
  }
  return B2(i), i;
}
function yn(e, t, n, r) {
  return h.isPlainObject(e) && h.isPlainObject(t) ? h.merge.call({ caseless: r }, e, t) : h.isPlainObject(t) ? h.merge({}, t) : h.isArray(t) ? t.slice() : t;
}
function Bd(e, t, n, r) {
  if (h.isUndefined(t)) {
    if (!h.isUndefined(e))
      return yn(void 0, e, n, r);
  } else return yn(e, t, n, r);
}
function ei(e, t) {
  if (!h.isUndefined(t))
    return yn(void 0, t);
}
function Ae(e, t) {
  if (h.isUndefined(t)) {
    if (!h.isUndefined(e))
      return yn(void 0, e);
  } else return yn(void 0, t);
}
function q2(e, t, n) {
  const r = h.hasOwnProp(t, "transitional") ? t.transitional : void 0;
  if (!h.isUndefined(r))
    if (h.isPlainObject(r)) {
      if (h.hasOwnProp(r, n))
        return r[n];
    } else
      return;
  const s = h.hasOwnProp(e, "transitional") ? e.transitional : void 0;
  if (h.isPlainObject(s) && h.hasOwnProp(s, n))
    return s[n];
}
function Mi(e, t, n, r, s) {
  if (h.hasOwnProp(s, n))
    return yn(e, t);
  if (h.hasOwnProp(r, n))
    return yn(void 0, e);
}
function G2(e, t, n) {
  return Bd(Ac(e), Ac(t), n, !0);
}
const Y2 = Object.freeze({
  __proto__: null,
  value: Object.prototype.hasOwnProperty,
  enumerable: !1,
  writable: !0,
  configurable: !0
}), Oc = {
  url: ei,
  method: ei,
  data: ei,
  baseURL: Ae,
  transformRequest: Ae,
  transformResponse: Ae,
  params: z2,
  paramsSerializer: Ae,
  timeout: Ae,
  timeoutErrorMessage: Ae,
  withCredentials: Ae,
  withXSRFToken: Ae,
  adapter: Ae,
  responseType: Ae,
  xsrfCookieName: Ae,
  xsrfHeaderName: Ae,
  onUploadProgress: Ae,
  onDownloadProgress: Ae,
  decompress: Ae,
  maxContentLength: Ae,
  maxBodyLength: Ae,
  beforeRedirect: Ae,
  transport: Ae,
  httpAgent: Ae,
  httpsAgent: Ae,
  cancelToken: Ae,
  socketPath: Ae,
  allowedSocketPaths: Ae,
  responseEncoding: Ae,
  validateStatus: Mi,
  headers: G2
};
function Vn(e, t) {
  return Wd(e, t, !1);
}
function J2(e, t, n) {
  const r = Wd(e, t, !0);
  return r.url = n, r;
}
function Wd(e, t, n) {
  e = e || {}, t = t || {};
  const r = /* @__PURE__ */ Object.create(null);
  Object.defineProperty(r, "hasOwnProperty", Y2);
  const s = K2(e, t);
  for (let o = 0, i = s.length; o < i; o++) {
    const a = s[o];
    if (a === "__proto__" || a === "constructor" || a === "prototype" || n && a === "url") continue;
    const l = h.hasOwnProp(Oc, a) ? Oc[a] : Bd, c = h.hasOwnProp(e, a) ? e[a] : void 0, u = h.hasOwnProp(t, a) ? t[a] : void 0, f = l === Mi ? l(c, u, a, e, t) : l(c, u, a);
    h.isUndefined(f) && l !== Mi || (r[a] = f);
  }
  return h.hasOwnProp(t, "validateStatus") && h.isUndefined(t.validateStatus) && q2(e, t, "validateStatusUndefinedResolves") === !1 && (h.hasOwnProp(e, "validateStatus") ? r.validateStatus = yn(void 0, e.validateStatus) : delete r.validateStatus), r;
}
const X2 = ["content-type", "content-length"];
function Q2(e, t, n) {
  if (n !== "content-only") {
    e.set(t);
    return;
  }
  Object.entries(t || {}).forEach(([r, s]) => {
    X2.includes(r.toLowerCase()) && e.set(r, s);
  });
}
const Tc = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), Z2 = (e) => Vd.read(e);
function Kd(e, t = Z2) {
  const n = Vn({}, e), r = (y) => h.hasOwnProp(n, y) ? n[y] : void 0, s = r("data");
  let o = r("withXSRFToken");
  const i = r("xsrfHeaderName"), a = r("xsrfCookieName");
  let l = r("headers");
  const c = r("auth"), u = r("baseURL"), f = r("allowAbsoluteUrls"), m = r("url");
  if (n.headers = l = Be.from(l), n.url = Id(
    Hd(u, m, f, n),
    r("params"),
    r("paramsSerializer")
  ), c) {
    const y = h.getSafeProp(c, "username") || "", O = h.getSafeProp(c, "password") || "", A = r("transitional"), C = A && h.hasOwnProp(A, "encodeBasicAuthUsername") && A.encodeBasicAuthUsername === !0;
    try {
      l.set(
        "Authorization",
        // Preserve legacy username bytes unless the caller opts in to UTF-8.
        "Basic " + btoa(
          (C ? Tc(y) : y) + ":" + (O ? Tc(O) : "")
        )
      );
    } catch (E) {
      throw B.from(E, B.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (h.isFormData(s)) {
    const y = h.getSafeProp(s, "getHeaders");
    Le.hasStandardBrowserEnv || Le.hasStandardBrowserWebWorkerEnv || h.isReactNative(s) ? l.setContentType(void 0) : h.isFunction(y) && Q2(l, y.call(s), r("formDataHeaderPolicy"));
  }
  if (Le.hasStandardBrowserEnv && (h.isFunction(o) && (o = o(n)), o === !0 || o == null && F2(n.url))) {
    const O = i && a && t(a);
    O && l.set(i, O);
  }
  return n;
}
const eb = typeof XMLHttpRequest < "u", tb = eb && function(e) {
  return new Promise(function(n, r) {
    let s;
    try {
      const F = Le.hasStandardBrowserEnv && typeof window < "u" && window.cookieStore;
      s = F && h.isFunction(F.get);
    } catch {
    }
    let o;
    const i = Kd(
      e,
      s ? (F) => (o = F, null) : void 0
    );
    let a = i.data;
    const l = Be.from(i.headers).normalize();
    let { responseType: c, onUploadProgress: u, onDownloadProgress: f } = i, m, y, O, A, C, E, S;
    function w() {
      clearTimeout(y);
      try {
        C && C();
      } catch (F) {
        setTimeout(() => {
          throw F;
        });
      }
      try {
        E && E();
      } catch (F) {
        setTimeout(() => {
          throw F;
        });
      }
      g && (A && g.removeEventListener("progress", A), g.upload && (O && g.upload.removeEventListener("progress", O), C && g.upload.removeEventListener("loadend", C))), i.cancelToken && i.cancelToken.unsubscribe(m), i.signal && i.signal.removeEventListener("abort", m);
    }
    let g = new XMLHttpRequest();
    g.open(i.method.toUpperCase(), i.url, !0), g.timeout = i.timeout;
    function L(F) {
      if (!g)
        return;
      if (g.status === 0 && (Zo($d(i.url)) || Zo(Le.origin)) !== "file" && !(g.responseURL && g.responseURL.startsWith("file:"))) {
        r(new B("Request aborted", B.ECONNABORTED, e, g)), w(), g = null;
        return;
      }
      try {
        F ? S && S(F) : E && E();
      } catch (M) {
        setTimeout(() => {
          throw M;
        });
      }
      if (!g)
        return;
      const I = Be.from(
        "getAllResponseHeaders" in g && g.getAllResponseHeaders()
      ), K = {
        data: !c || c === "text" || c === "json" ? g.responseText : g.response,
        status: g.status,
        statusText: g.statusText,
        headers: I,
        config: e,
        request: g
      };
      jd(
        function(Y) {
          n(Y), w();
        },
        function(Y) {
          r(Y), w();
        },
        K
      ), g = null;
    }
    if ("onloadend" in g ? g.onloadend = L : g.onreadystatechange = function() {
      !g || g.readyState !== 4 || g.status === 0 && !(g.responseURL && g.responseURL.startsWith("file:")) || setTimeout(L);
    }, g.onabort = function() {
      g && (r(new B("Request aborted", B.ECONNABORTED, e, g)), w(), g = null);
    }, g.onerror = function(I) {
      const W = I && I.message ? I.message : "Network Error", K = new B(W, B.ERR_NETWORK, e, g);
      K.event = I || null, r(K), w(), g = null;
    }, g.ontimeout = function() {
      if (!g) return;
      let I = i.timeout ? "timeout of " + i.timeout + "ms exceeded" : "timeout exceeded";
      const W = i.transitional || ba;
      i.timeoutErrorMessage && (I = i.timeoutErrorMessage), r(
        new B(
          I,
          W.clarifyTimeoutError ? B.ETIMEDOUT : B.ECONNABORTED,
          e,
          g
        )
      ), w(), g = null;
    }, a === void 0 && l.setContentType(null), h.isUndefined(i.withCredentials) || (g.withCredentials = !!i.withCredentials), c && c !== "json" && (g.responseType = i.responseType), f && ([A, E, S] = Ks(
      f,
      !0
    ), g.addEventListener("progress", A)), u && g.upload && ([O, C] = Ks(u), g.upload.addEventListener("progress", O), g.upload.addEventListener("loadend", C)), i.cancelToken || i.signal) {
      if (m = (F) => {
        if (!g)
          return;
        r(!F || F.type ? new ts(null, e, g) : F);
        const I = g;
        w(), g = null, I.abort();
      }, i.cancelToken && i.cancelToken.subscribe(m), !g) return;
      i.signal && (i.signal.aborted ? m() : i.signal.addEventListener("abort", m));
    }
    if (!g) return;
    const x = Zo(i.url);
    if (x && !Le.protocols.includes(x)) {
      r(
        new B(
          "Unsupported protocol " + x + ":",
          B.ERR_BAD_REQUEST,
          e
        )
      ), w();
      return;
    }
    const T = () => {
      g && ("setRequestHeader" in g && h.forEach(
        Od(l),
        function(I, W) {
          g.setRequestHeader(W, I);
        }
      ), g.send(a || null));
    };
    if (o) {
      const F = typeof performance < "u" && h.isFunction(performance.now) ? () => performance.now() : Date.now, I = g.timeout > 0 ? F() + Number(g.timeout) : void 0, W = () => {
        if (!g) return;
        const K = g;
        K.ontimeout(), K.abort();
      };
      if (I !== void 0) {
        const K = () => {
          const M = I - F();
          M > 0 ? y = setTimeout(K, Math.min(M, 2147483647)) : W();
        };
        K();
      }
      Vd.readAsync(o).then((K) => {
        if (g) {
          if (I !== void 0 && F() >= I) {
            W();
            return;
          }
          if (K) {
            const M = h.hasOwnProp(i, "xsrfHeaderName") && i.xsrfHeaderName;
            l.set(M, K);
          }
          T();
        }
      }).catch((K) => {
        g && (r(B.from(K, null, e, g)), w(), g = null);
      });
    } else
      T();
  });
}, nb = (e, t) => {
  if (e = e ? e.filter(Boolean) : [], !t && !e.length)
    return;
  const n = new AbortController();
  let r = !1;
  const s = function(l) {
    if (!r) {
      r = !0, i();
      const c = l instanceof Error ? l : this.reason;
      n.abort(
        c instanceof B ? c : new ts(c instanceof Error ? c.message : c)
      );
    }
  };
  let o = t && setTimeout(() => {
    o = null, s(new B(`timeout of ${t}ms exceeded`, B.ETIMEDOUT));
  }, t);
  const i = () => {
    e && (o && clearTimeout(o), o = null, e.forEach((l) => {
      const c = h.getSafeProp(l, "unsubscribe");
      h.isFunction(c) ? c.call(l, s) : l.removeEventListener("abort", s);
    }), e = null);
  };
  e.forEach((l) => {
    if (!r) {
      if (l.aborted) {
        s.call(l);
        return;
      }
      l.addEventListener("abort", s, { once: !0 });
    }
  });
  const { signal: a } = n;
  return a.unsubscribe = () => h.asap(i), a;
}, rb = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, s;
  for (; r < n; )
    s = r + t, yield e.slice(r, s), r = s;
}, sb = async function* (e, t) {
  for await (const n of ob(e))
    yield* rb(n, t);
}, ob = async function* (e) {
  if (e[Symbol.asyncIterator]) {
    yield* e;
    return;
  }
  const t = e.getReader();
  try {
    for (; ; ) {
      const { done: n, value: r } = await t.read();
      if (n)
        break;
      yield r;
    }
  } finally {
    await t.cancel();
  }
}, Rc = (e, t, n, r) => {
  const s = sb(e, t);
  let o = 0, i, a = (l) => {
    i || (i = !0, r && r(l));
  };
  return new ReadableStream(
    {
      async pull(l) {
        try {
          const { done: c, value: u } = await s.next();
          if (c) {
            a(), l.close();
            return;
          }
          let f = u.byteLength;
          if (n) {
            let m = o += f;
            n(m);
          }
          l.enqueue(new Uint8Array(u));
        } catch (c) {
          throw s.return().catch(() => {
          }), a(c), c;
        }
      },
      cancel(l) {
        return a(l), s.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, an = `\r
`, Cc = (e) => String(e).replace(/\r\n|\r|\n/g, an), Pc = (e) => String(e).replace(
  /[\r\n"]/g,
  (t) => t === "\r" ? "%0D" : t === `
` ? "%0A" : "%22"
), mr = (e, t) => {
  let n = 0;
  for (let r = 0; r < e.length; r++) {
    const s = e.charCodeAt(r);
    t && (s === 13 || s === 10) ? (s === 13 && e.charCodeAt(r + 1) === 10 && r++, n += 2) : s < 128 ? n++ : s < 2048 ? n += 2 : s >= 55296 && s <= 56319 && e.charCodeAt(r + 1) >= 56320 && e.charCodeAt(r + 1) <= 57343 ? (n += 4, r++) : n += 3;
  }
  return n;
};
class vs extends TypeError {
  constructor(t, n) {
    super(t), this.name = "FormDataError", this.reason = n;
  }
}
function ib(e, t, n, r, s) {
  if (!h.isFunction(t))
    throw new vs("Blob is not supported", "blob");
  if (!h.isString(s) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(s) || / $/.test(s))
    throw new vs("Invalid multipart boundary", "boundary");
  const o = "--" + s + "--" + an;
  let i = o.length;
  const a = [], l = (u) => {
    if (i + u > n) throw r();
  };
  l(0);
  for (const [u, f] of e) {
    const m = h.isString(f), y = m ? mr(f, !0) : f.size;
    if (!Number.isFinite(y) || y < 0)
      throw new vs("Unsupported FormData part size", "part");
    l(
      y + mr(u, !0) + (!m && f.name ? mr(f.name, !1) : 0) + (!m && f.type ? mr(f.type, !1) : 0)
    );
    let O = "--" + s + an + 'Content-Disposition: form-data; name="' + Pc(Cc(u)) + '"';
    m || (O += '; filename="' + Pc(h.isString(f.name) ? f.name : "blob") + '"' + an + "Content-Type: " + String(f.type || "application/octet-stream").replace(/[\r\n]/g, "")), O += an + an;
    const A = mr(O, !1) + y + an.length;
    l(A), i += A, a.push({ header: O, value: f, isString: m });
  }
  const c = [];
  for (const u of a)
    c.push(u.header, u.isString ? Cc(u.value) : u.value, an);
  return c.push(o), new t(c, { type: "multipart/form-data; boundary=" + s });
}
function ab(e, t, n, r, s) {
  if (!h.isFunction(t))
    throw new B("Blob is not supported", B.ERR_NOT_SUPPORT);
  if (s === void 0)
    if (h.isFunction(Le.generateString))
      s = "axios-" + Le.generateString(36, "0123456789abcdef");
    else {
      const o = h.global.crypto;
      if (!o || !h.isFunction(o.getRandomValues))
        throw new B("Random byte generation is not supported", B.ERR_NOT_SUPPORT);
      const i = new Uint8Array(18);
      o.getRandomValues(i), s = "axios-" + Array.from(i, (a) => ("0" + a.toString(16)).slice(-2)).join("");
    }
  try {
    return ib(e, t, n, r, s);
  } catch (o) {
    if (o instanceof vs) {
      const i = o.reason === "boundary" ? B.ERR_BAD_OPTION_VALUE : B.ERR_BAD_REQUEST;
      throw new B(o.message, i);
    }
    throw o;
  }
}
const Lc = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, zd = (e, t, n) => t + 2 < n && Lc(e.charCodeAt(t + 1)) && Lc(e.charCodeAt(t + 2)), Ic = (e) => e <= 57 ? e - 48 : (e & 223) - 55, lb = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, cb = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, ub = (e) => {
  const t = Math.floor(e / 4), n = e % 4;
  return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
}, fb = (e) => {
  const t = e.length;
  let n = 0;
  return t > 0 && e.charCodeAt(t - 1) === 61 && (n++, t > 1 && e.charCodeAt(t - 2) === 61 && n++), Math.floor((t - n) * 3 / 4);
}, db = (e) => {
  const t = e.length;
  let n = 0, r = 0, s = !1;
  for (let o = 0; o < t; o++) {
    let i = e.charCodeAt(o);
    if (i === 37 && zd(e, o, t) && (i = Ic(e.charCodeAt(o + 1)) * 16 + Ic(e.charCodeAt(o + 2)), o += 2), !cb(i)) {
      if (i === 61) {
        r++;
        continue;
      }
      if (!lb(i) || r > 0) {
        s = !0;
        continue;
      }
      n++;
    }
  }
  return s || r > 2 || r > 0 && (n + r) % 4 !== 0 || n % 4 === 1 ? fb(e) : ub(n);
}, hb = (e, t, n) => {
  if (!e || typeof e != "string" || !/^data:/i.test(e)) return 0;
  const r = e.indexOf(",");
  if (r < 0) return 0;
  const s = e.slice(5, r), o = e.slice(r + 1);
  if (n.test(s))
    return t(o);
  let a = 0;
  for (let l = 0, c = o.length; l < c; l++) {
    const u = o.charCodeAt(l);
    if (u === 37 && zd(o, l, c))
      a += 1, l += 2;
    else if (u < 128)
      a += 1;
    else if (u < 2048)
      a += 2;
    else if (u >= 55296 && u <= 56319 && l + 1 < c) {
      const f = o.charCodeAt(l + 1);
      f >= 56320 && f <= 57343 ? (a += 4, l++) : a += 3;
    } else
      a += 3;
  }
  return a;
};
function pb(e) {
  const t = typeof e == "string" ? e.indexOf("#") : -1;
  return hb(
    t === -1 ? e : e.slice(0, t),
    db,
    /; *base64[\t\n\f\r ]*$/i
  );
}
const Ea = "1.23.0", xc = 64 * 1024, Nc = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: Qn } = h, mb = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), kc = (e) => {
  if (!h.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, ps = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, Mc = (e) => {
  if (!h.isString(e) || !/^multipart\/form-data(?:\s*;|$)/i.test(e.trim()))
    return;
  const t = Be.parseParameters(e);
  return h.hasOwnProp(t, "boundary") && t.boundary !== "" ? t.boundary : void 0;
}, qd = (e) => {
  try {
    if (e !== null && (typeof e == "object" || typeof e == "function")) {
      const t = e.then;
      Qn(t) && t.call(e, void 0, h.noop);
    }
  } catch {
  }
}, gb = (e) => {
  if (e != null)
    try {
      const t = e.cancel;
      Qn(t) && qd(t.call(e));
    } catch {
    }
}, _b = (e) => {
  const t = e.indexOf("://");
  let n = e;
  return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, bb = (e) => {
  const t = h.global !== void 0 && h.global !== null ? h.global : globalThis, { ReadableStream: n, TextEncoder: r } = t;
  e = h.merge.call(
    {
      skipUndefined: !0
    },
    {
      Request: t.Request,
      Response: t.Response,
      Blob: t.Blob
    },
    e
  );
  const s = h.hasOwnProp(e, "fetch") ? e.fetch : void 0, { Request: o, Response: i, Blob: a } = e, l = s ? Qn(s) : typeof fetch == "function", c = Qn(o), u = Qn(i);
  if (!l)
    return !1;
  const f = l && Qn(n), m = l && (typeof r == "function" ? /* @__PURE__ */ ((w) => (g) => w.encode(g))(new r()) : async (w) => new Uint8Array(await new o(w).arrayBuffer())), y = c && f && ps(() => {
    let w = !1;
    const g = new o(Le.origin, {
      body: new n(),
      method: "POST",
      get duplex() {
        return w = !0, "half";
      }
    }), L = g.headers.has("Content-Type");
    return g.body != null && qd(g.body.cancel()), w && !L;
  }), O = u && f && ps(() => {
    const w = new i("").body;
    try {
      return h.isReadableStream(w);
    } finally {
      gb(w);
    }
  }), A = Object.assign(/* @__PURE__ */ Object.create(null), Nc);
  c && !ps(() => new o(Le.origin, A)) && (delete A.cache, ps(() => new o(Le.origin, A)) || (A.cache = Nc.cache));
  const C = {
    stream: O && ((w) => w.body)
  };
  l && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((w) => {
    !C[w] && (C[w] = (g, L) => {
      let x = g && g[w];
      if (x)
        return x.call(g);
      throw new B(
        `Response type '${w}' is not supported`,
        B.ERR_NOT_SUPPORT,
        L
      );
    });
  });
  const E = async (w) => {
    if (w == null)
      return 0;
    if (h.isBlob(w))
      return w.size;
    if (h.isArrayBufferView(w) || h.isArrayBuffer(w))
      return w.byteLength;
    if (h.isURLSearchParams(w) && (w = w + ""), h.isString(w))
      return (await m(w)).byteLength;
  }, S = async (w, g) => {
    const L = h.toFiniteNumber(w.getContentLength());
    return L ?? E(g);
  };
  return async (w) => {
    let {
      url: g,
      method: L,
      data: x,
      signal: T,
      cancelToken: F,
      timeout: I,
      onDownloadProgress: W,
      onUploadProgress: K,
      responseType: M,
      headers: Y,
      withCredentials: ae = "same-origin",
      fetchOptions: Re,
      maxContentLength: ee,
      maxBodyLength: Z,
      maxRedirects: ie
    } = Kd(w);
    const be = h.isNumber(ee) && ee > -1, q = h.isNumber(Z) && Z > -1, X = (se) => h.hasOwnProp(w, se) ? w[se] : void 0;
    let oe = s || fetch;
    M = M ? (M + "").toLowerCase() : "text";
    let ce = nb(
      [T, F && F.toAbortSignal()],
      I
    ), le = null;
    const De = ce && ce.unsubscribe && (() => {
      ce.unsubscribe();
    });
    let Fe, Qe = null, st = null;
    const ot = () => new B(
      "Request body larger than maxBodyLength limit",
      B.ERR_BAD_REQUEST,
      w,
      le
    );
    try {
      let se;
      const Ue = X("auth");
      if (Ue) {
        const $ = h.getSafeProp(Ue, "username") || "", z = h.getSafeProp(Ue, "password") || "";
        se = {
          username: $,
          password: z
        };
      }
      let _;
      if (_b(g)) {
        if (_ = new URL(g, Le.origin), !se && (_.username || _.password)) {
          const $ = kc(_.username), z = kc(_.password);
          se = {
            username: $,
            password: z
          };
        }
        (_.username || _.password) && (_.username = "", _.password = "", g = _.href);
      }
      if (se && (Y.delete("authorization"), Y.set(
        "Authorization",
        "Basic " + btoa(mb((se.username || "") + ":" + (se.password || "")))
      )), be && _ && _.protocol === "data:" && pb(_.href) > ee)
        throw new B(
          "maxContentLength size of " + ee + " exceeded",
          B.ERR_BAD_RESPONSE,
          w,
          le
        );
      const b = h.isSpecCompliantForm(x) && Be.from(X("headers")).getContentType(), R = Mc(b);
      if (h.isSpecCompliantForm(x) && L !== "get" && L !== "head" && (q || K && y || R !== void 0) && (x = ab(
        x,
        a,
        q ? Z : 1 / 0,
        ot,
        R
      ), Y.setContentType(R === void 0 ? x.type : b), Fe = x.size), q && L !== "get" && L !== "head") {
        const $ = await E(x);
        if (typeof $ == "number" && isFinite($) && (Fe = $, $ > Z))
          throw ot();
      }
      const U = q && (h.isReadableStream(x) || h.isStream(x)), N = ($, z, J) => Rc(
        $,
        xc,
        (P) => {
          if (q && P > Z)
            throw Qe = ot();
          z && z(P);
        },
        J
      );
      if (y && L !== "get" && L !== "head" && (K || U)) {
        if (Fe = Fe ?? await S(Y, x), Fe !== 0 || U) {
          let $ = new o(g, {
            method: "POST",
            body: x,
            duplex: "half"
          }), z;
          if (h.isFormData(x) && (z = $.headers.get("content-type")) && Y.setContentType(z), $.body) {
            const [J, P] = K && Sc(
              Fe,
              Ks(wc(K))
            ) || [];
            x = N($.body, J, P);
          }
        }
      } else if (U && !c && f && L !== "get" && L !== "head")
        x = N(x);
      else if (U && c && !y && L !== "get" && L !== "head")
        throw new B(
          "Stream request bodies are not supported by the current fetch implementation",
          B.ERR_NOT_SUPPORT,
          w,
          le
        );
      h.isString(ae) || (ae = ae ? "include" : "omit");
      const D = c && "credentials" in o.prototype;
      h.isFormData(x) && Mc(Y.getContentType()) === void 0 && Y.delete("content-type"), !Le.hasStandardBrowserEnv && !Le.hasStandardBrowserWebWorkerEnv && Y.set("User-Agent", "axios/" + Ea, !1);
      const H = Re == null ? Re : Object.assign(/* @__PURE__ */ Object.create(null), Re);
      H && (delete H.body, delete H.headers, delete H.method, delete H.signal, delete H.duplex, delete H.credentials);
      const d = Object.assign(/* @__PURE__ */ Object.create(null), H, {
        signal: ce,
        method: L.toUpperCase(),
        headers: Od(Y.normalize()),
        body: x,
        duplex: "half",
        credentials: D ? ae : void 0
      });
      c && (h.forEach(A, ($, z) => {
        d[z] === void 0 && (d[z] = $);
      }), d.signal === void 0 && (d.signal = null), d.body === void 0 && (d.body = null)), ie === 0 && (d.redirect = "manual", H && (H.redirect = "manual")), le = c && new o(g, d);
      let p = await (c ? oe(le, H) : oe(g, d));
      const v = Be.from(p.headers);
      if (be) {
        const $ = h.toFiniteNumber(v.getContentLength());
        if ($ != null && $ > ee)
          throw new B(
            "maxContentLength size of " + ee + " exceeded",
            B.ERR_BAD_RESPONSE,
            w,
            le
          );
      }
      const j = O && (M === "stream" || M === "response");
      if (O && p.body && (W || be || j && De)) {
        const $ = {};
        ["status", "statusText", "headers"].forEach((re) => {
          $[re] = p[re];
        });
        const z = h.toFiniteNumber(v.getContentLength()), [J, P] = W && Sc(
          z,
          Ks(wc(W), !0)
        ) || [];
        let k = 0;
        const te = (re) => {
          if (be && (k = re, k > ee))
            throw st = new B(
              "maxContentLength size of " + ee + " exceeded",
              B.ERR_BAD_RESPONSE,
              w,
              le
            );
          J && J(re);
        };
        p = new i(
          Rc(p.body, xc, te, () => {
            P && P(), De && De();
          }),
          $
        );
      }
      M = M || "text";
      let V = await C[h.findKey(C, M) || "text"](
        p,
        w
      );
      if (be && !O && !j) {
        let $;
        if (V != null && (typeof V.byteLength == "number" ? $ = V.byteLength : typeof V.size == "number" ? $ = V.size : typeof V == "string" && ($ = typeof r == "function" ? new r().encode(V).byteLength : V.length)), typeof $ == "number" && $ > ee)
          throw new B(
            "maxContentLength size of " + ee + " exceeded",
            B.ERR_BAD_RESPONSE,
            w,
            le
          );
      }
      return !j && De && De(), await new Promise(($, z) => {
        jd($, z, {
          data: V,
          headers: Be.from(p.headers),
          status: p.status,
          statusText: p.statusText,
          config: w,
          request: le
        });
      });
    } catch (se) {
      if (De && De(), ce && ce.aborted && ce.reason instanceof B) {
        const Ue = ce.reason;
        throw Ue.config = w, le && (Ue.request = le), se !== Ue && Object.defineProperty(Ue, "cause", {
          __proto__: null,
          value: se,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), Ue;
      }
      if (Qe)
        throw le && !Qe.request && (Qe.request = le), Qe;
      if (st)
        throw st;
      if (se instanceof B)
        throw le && !se.request && (se.request = le), se;
      if (se && se.name === "TypeError" && /Load failed|fetch/i.test(se.message)) {
        const Ue = new B(
          "Network Error",
          B.ERR_NETWORK,
          w,
          le,
          se && se.response
        );
        throw Object.defineProperty(Ue, "cause", {
          __proto__: null,
          value: se.cause || se,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), Ue;
      }
      throw B.from(se, se && se.code, w, le, se && se.response);
    }
  };
}, yb = /* @__PURE__ */ new Map(), Gd = /* @__PURE__ */ new WeakSet(), Eb = (e) => {
  const t = bb(e);
  return t && Gd.add(t), t;
}, Sb = (e) => Gd.has(e), Yd = (e) => {
  const t = /* @__PURE__ */ Object.create(null), n = e && h.hasOwnProp(e, "env") && e.env;
  ["fetch", "Request", "Response", "Blob"].forEach((y) => {
    n && h.hasOwnProp(n, y) && (t[y] = n[y]);
  });
  const { fetch: r, Request: s, Response: o, Blob: i } = t, a = [s, o, r, i];
  let l = a.length, c = l, u, f, m = yb;
  for (; c--; )
    u = a[c], f = m.get(u), f === void 0 && m.set(u, f = c ? /* @__PURE__ */ new Map() : Eb(t)), m = f;
  return f;
};
Yd();
const Kr = {
  http: _2,
  xhr: tb,
  fetch: {
    get: Yd
  }
};
h.forEach(Kr, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
  }
});
const Dc = (e) => `- ${e}`, wb = (e) => h.isFunction(e) || e === null || e === !1;
function vb(e, t) {
  e = h.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, s;
  const o = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let a;
    if (s = r, !wb(r) && (s = Kr[(a = String(r)).toLowerCase()], s === void 0))
      throw new B(`Unknown adapter '${a}'`);
    if (s && (h.isFunction(s) || (s = s.get(t))))
      break;
    o[a || "#" + i] = s;
  }
  if (!s) {
    const i = Object.entries(o).map(
      ([l, c]) => `adapter ${l} ` + (c === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let a = n ? i.length > 1 ? `since :
` + i.map(Dc).join(`
`) : " " + Dc(i[0]) : "as no adapter specified";
    throw new B(
      "There is no suitable adapter to dispatch the request " + a,
      B.ERR_NOT_SUPPORT
    );
  }
  return s;
}
function Ab(e) {
  return !!e && (e === Kr.xhr || e === Kr.http || Sb(e));
}
const zr = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: vb,
  /**
   * Check whether a resolved adapter is a built-in one.
   * @type {Function}
   */
  isBuiltinAdapter: Ab,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Kr
};
function Jd(e, t) {
  const n = h.getSafeProp(e, "url");
  if (n != null || h.getSafeProp(e, "baseURL"))
    return;
  const r = t(), s = zr.adapters.http;
  if (!(s && r === s && h.getSafeProp(e, "socketPath")) && zr.isBuiltinAdapter(r))
    throw new B(
      `Invalid URL: url cannot be ${n === null ? "null" : "undefined"} when baseURL is not set`,
      B.ERR_INVALID_URL,
      e
    );
}
function ti(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new ts(null, e);
}
function Ob() {
  return typeof performance < "u" && h.isFunction(performance.now) ? () => performance.now() : Date.now;
}
function Fc(e, t) {
  return Math.max(0, Math.round(e() - t));
}
function ni(e) {
  const t = h.toSafeFlatObject(e);
  if (ti(t), t.headers = Be.from(h.getSafeProp(t, "headers")), t.data = Qo.call(t, t.transformRequest), ["post", "put", "patch"].indexOf(t.method) !== -1) {
    const o = t.data;
    t.headers.setContentType(
      h.isBlob(o) || h.isFile(o) ? o.type || "application/octet-stream" : "application/x-www-form-urlencoded",
      !1
    );
  }
  const n = zr.getAdapter(t.adapter || ar.adapter, t);
  Jd(t, () => n);
  const r = Ob(), s = r();
  return n(t).then(
    function(i) {
      ti(t), i.duration = Fc(r, s), t.response = i;
      try {
        i.data = Qo.call(t, t.transformResponse, i);
      } finally {
        delete t.response;
      }
      return i.headers = Be.from(i.headers), i;
    },
    function(i) {
      if (!Ud(i) && (ti(t), i && i.response)) {
        i.response.duration = Fc(r, s), t.response = i.response;
        try {
          i.response.data = Qo.call(
            t,
            t.transformResponse,
            i.response
          );
        } finally {
          delete t.response;
        }
        i.response.headers = Be.from(i.response.headers);
      }
      return Promise.reject(i);
    }
  );
}
const wo = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  wo[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Uc = {};
wo.transitional = function(t, n, r) {
  function s(o, i) {
    return "[Axios v" + Ea + "] Transitional option '" + o + "'" + i + (r ? ". " + r : "");
  }
  return (o, i, a) => {
    if (t === !1)
      throw new B(
        s(i, " has been removed" + (n ? " in " + n : "")),
        B.ERR_DEPRECATED
      );
    return n && !Uc[i] && (Uc[i] = !0, console.warn(
      s(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(o, i, a) : !0;
  };
};
wo.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function Tb(e, t, n) {
  if (typeof e != "object" || e === null)
    throw new B("options must be an object", B.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let s = r.length;
  for (; s-- > 0; ) {
    const o = r[s], i = Object.prototype.hasOwnProperty.call(t, o) ? t[o] : void 0;
    if (i) {
      const a = e[o], l = a === void 0 || i(a, o, e);
      if (l !== !0)
        throw new B(
          "option " + o + " must be " + l,
          B.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new B("Unknown option " + o, B.ERR_BAD_OPTION);
  }
}
const As = {
  assertOptions: Tb,
  validators: wo
}, $e = As.validators, ri = (e) => {
  if (e == null || h.isPlainObject(e) || e instanceof Be)
    return !0;
  try {
    return h.isObject(e) && h.getSafeProp(e, Symbol.toStringTag) === "AxiosHeaders" && [
      "toJSON",
      "set",
      "get",
      "has",
      "delete",
      "clear",
      "normalize",
      "concat",
      "toString",
      Symbol.iterator
    ].every((t) => h.isFunction(h.getSafeProp(e, t)));
  } catch {
    return !1;
  }
};
let Mn = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new bc(),
      response: new bc()
    };
  }
  /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */
  async request(t, n) {
    try {
      return await this._request(t, n);
    } catch (r) {
      if (r instanceof Error)
        try {
          let s = {};
          Error.captureStackTrace ? Error.captureStackTrace(s) : s = new Error();
          const o = s.stack;
          let i = "";
          if (typeof o == "string") {
            const a = o.indexOf(`
`);
            i = a === -1 ? "" : o.slice(a + 1);
          }
          if (!r.stack)
            r.stack = i;
          else if (i) {
            const a = i.indexOf(`
`), l = a === -1 ? -1 : i.indexOf(`
`, a + 1), c = l === -1 ? i : i.slice(l + 1), u = String(r.stack), f = m2(r, u), m = f === -1 ? u : u.slice(0, f), y = f === -1 ? "" : u.slice(f);
            m.endsWith(c) || (r.stack = m + `
` + i + y);
          }
        } catch {
        }
      throw r;
    }
  }
  _request(t, n) {
    typeof t == "string" ? n = J2(
      this.defaults,
      h.isObject(n) || h.isFunction(n) ? n : {},
      t
    ) : n = Vn(this.defaults, t || {});
    const { transitional: r, paramsSerializer: s, headers: o } = n;
    r !== void 0 && As.assertOptions(
      r,
      {
        silentJSONParsing: $e.transitional($e.boolean),
        forcedJSONParsing: $e.transitional($e.boolean),
        clarifyTimeoutError: $e.transitional($e.boolean),
        legacyInterceptorReqResOrdering: $e.transitional($e.boolean),
        advertiseZstdAcceptEncoding: $e.transitional($e.boolean),
        validateStatusUndefinedResolves: $e.transitional($e.boolean),
        encodeBasicAuthUsername: $e.transitional($e.boolean)
      },
      !1
    ), s != null && (h.isFunction(s) ? n.paramsSerializer = {
      serialize: s
    } : As.assertOptions(
      s,
      {
        encode: $e.function,
        serialize: $e.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (h.hasOwnProp(this.defaults, "allowAbsoluteUrls") && this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), As.assertOptions(
      n,
      {
        baseUrl: $e.spelling("baseURL"),
        withXsrfToken: $e.spelling("withXSRFToken"),
        serializeErrorResponse: $e.boolean
      },
      !0
    ), n.method = (h.getSafeProp(n, "method") || h.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    const i = h.getSafeProp(o, "common"), a = h.getSafeProp(o, n.method), l = o && h.merge(
      ri(i) ? i : void 0,
      ri(a) ? a : void 0
    );
    o && h.forEach(Fd.concat("common"), (C) => {
      ri(h.getSafeProp(o, C)) && delete o[C];
    }), n.headers = Be.concat(l, o);
    const c = [];
    let u = !0;
    this.interceptors.request.forEach(function(E) {
      if (typeof E.runWhen == "function" && E.runWhen(n) === !1)
        return;
      u = u && E.synchronous;
      const S = n.transitional || ba;
      S && S.legacyInterceptorReqResOrdering ? c.unshift(E.fulfilled, E.rejected) : c.push(E.fulfilled, E.rejected);
    });
    const f = [];
    this.interceptors.response.forEach(function(E) {
      f.push(E.fulfilled, E.rejected);
    });
    let m, y = 0, O;
    if (!u) {
      const C = [ni.bind(this), void 0];
      for (C.unshift(...c), C.push(...f), O = C.length, m = Promise.resolve(n); y < O; )
        m = m.then(C[y++], C[y++]);
      return m;
    }
    O = c.length;
    let A = n;
    for (; y < O; ) {
      const C = c[y++], E = c[y++];
      try {
        A = C ? C(A) : A;
      } catch (S) {
        if (!E) {
          m = Promise.reject(S);
          break;
        }
        try {
          const w = E.call(this, S);
          h.isThenable(w) && (m = Promise.resolve(w).then(
            () => ni.call(this, A)
          ));
        } catch (w) {
          m = Promise.reject(w);
        }
        break;
      }
    }
    if (!m)
      try {
        m = ni.call(this, A);
      } catch (C) {
        m = Promise.reject(C);
      }
    for (y = 0, O = f.length; y < O; )
      m = m.then(f[y++], f[y++]);
    return m;
  }
  getUri(t) {
    t = Vn(this.defaults, t), Jd(
      t,
      () => zr.getAdapter(t.adapter || ar.adapter, t)
    );
    const n = Hd(t.baseURL, t.url, t.allowAbsoluteUrls, t);
    return Id(n, t.params, t.paramsSerializer);
  }
};
h.forEach(["delete", "get", "head", "options"], function(t) {
  Mn.prototype[t] = async function(n, r) {
    return this.request(
      Vn(r || {}, {
        method: t,
        url: n,
        data: r && h.hasOwnProp(r, "data") ? r.data : void 0
      })
    );
  };
});
h.forEach(["post", "put", "patch", "query"], function(t) {
  function n(r) {
    return async function(o, i, a) {
      return this.request(
        Vn(a || {}, {
          method: t,
          headers: r ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: o,
          data: i
        })
      );
    };
  }
  Mn.prototype[t] = n(), t !== "query" && (Mn.prototype[t + "Form"] = n(!0));
});
let Rb = class Xd {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function(o) {
      n = o;
    });
    const r = this;
    this.promise.then((s) => {
      if (!r._listeners) return;
      let o = r._listeners.length;
      for (; o-- > 0; )
        r._listeners[o](s);
      r._listeners = null;
    }), this.promise.then = (s) => {
      let o;
      const i = new Promise((a) => {
        r.subscribe(a), o = a;
      }).then(s);
      return i.cancel = function() {
        r.unsubscribe(o);
      }, i;
    }, t(function(o, i, a) {
      r.reason || (r.reason = new ts(o, i, a), n(r.reason));
    });
  }
  /**
   * Throws a `CanceledError` if cancellation has been requested.
   */
  throwIfRequested() {
    if (this.reason)
      throw this.reason;
  }
  /**
   * Subscribe to the cancel signal
   */
  subscribe(t) {
    if (this.reason) {
      t(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(t) : this._listeners = [t];
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(t) {
    if (!this._listeners)
      return;
    const n = this._listeners.indexOf(t);
    n !== -1 && this._listeners.splice(n, 1);
  }
  toAbortSignal() {
    const t = new AbortController(), n = (r) => {
      t.abort(r);
    };
    return this.subscribe(n), t.signal.unsubscribe = () => this.unsubscribe(n), t.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let t;
    return {
      token: new Xd(function(s) {
        t = s;
      }),
      cancel: t
    };
  }
};
function Cb(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function Pb(e) {
  return h.isObject(e) && e.isAxiosError === !0;
}
const Os = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  /**
   * @deprecated Use `ContentTooLarge` instead.
   */
  PayloadTooLarge: 413,
  ContentTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  /**
   * @deprecated Use `UnprocessableContent` instead.
   */
  UnprocessableEntity: 422,
  UnprocessableContent: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerReturnsAnUnknownError: 520,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526
};
Object.entries(Os).forEach(([e, t]) => {
  Os[t] === void 0 && (Os[t] = e);
});
function Qd(e) {
  const t = new Mn(e), n = _d(Mn.prototype.request, t);
  return h.extend(n, Mn.prototype, t, { allOwnKeys: !0 }), h.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(s) {
    return Qd(Vn(e, s));
  }, n;
}
const Ce = Qd(ar);
Ce.Axios = Mn;
Ce.CanceledError = ts;
Ce.CancelToken = Rb;
Ce.isCancel = Ud;
Ce.VERSION = Ea;
Ce.toFormData = So;
Ce.AxiosError = B;
Ce.Cancel = Ce.CanceledError;
Ce.all = function(t) {
  return Promise.all(t);
};
Ce.spread = Cb;
Ce.isAxiosError = Pb;
Ce.mergeConfig = Vn;
Ce.AxiosHeaders = Be;
Ce.formToJSON = (e) => Dd(h.isHTMLForm(e) ? new FormData(e) : e);
Ce.getAdapter = zr.getAdapter;
Ce.HttpStatusCode = Os;
Ce.default = Ce;
const {
  Axios: A5,
  AxiosError: O5,
  CanceledError: T5,
  isCancel: R5,
  CancelToken: C5,
  VERSION: P5,
  all: L5,
  Cancel: I5,
  isAxiosError: x5,
  spread: N5,
  toFormData: k5,
  AxiosHeaders: M5,
  HttpStatusCode: D5,
  formToJSON: F5,
  getAdapter: U5,
  mergeConfig: j5,
  create: $5
} = Ce, Lb = "X-Admin-UI-Request", Ib = "X-User-UI-Request";
function jc(e) {
  return e === "/admin" || e.startsWith("/admin/") || e === "/api/v1/admin" || e.startsWith("/api/v1/admin/");
}
function Zd(e) {
  const t = e.trim();
  if (!t) return "";
  try {
    const n = typeof window < "u" ? window.location.origin : "http://localhost";
    return new URL(t, n).pathname;
  } catch {
    return t.split(/[?#]/, 1)[0];
  }
}
function xb(e) {
  const t = Zd(e);
  return t ? t === "/api/v1" || t.startsWith("/api/v1/") ? t.slice(7) || "/" : t.startsWith("/") ? t : `/${t}` : "";
}
function Nb(e) {
  const t = xb(e);
  return t ? t === "/auth/me" || t === "/auth/revoke-all-sessions" || t === "/auth/oauth/bind-token" || t === "/user" || t.startsWith("/user/") || t === "/keys" || t.startsWith("/keys/") || t === "/groups/available" || t === "/groups/rates" || t === "/channels/available" || t === "/usage" || t.startsWith("/usage/") || t === "/announcements" || t.startsWith("/announcements/") || t === "/redeem" || t.startsWith("/redeem/") || t === "/subscriptions" || t.startsWith("/subscriptions/") || t === "/channel-monitors" || t.startsWith("/channel-monitors/") ? !0 : t.startsWith("/payment/") ? !(t.startsWith("/payment/public") || t.startsWith("/payment/webhook")) : !1 : !1;
}
function kb(e, t) {
  const n = typeof window < "u" ? window.location.pathname : "";
  return jc(Zd(e)) || jc(n);
}
function Mb(e) {
  return Nb(e);
}
const Cr = "/api/v1", Db = Fb();
function Sa(e) {
  return e.startsWith("/") ? e : `/${e}`;
}
function Fb(e) {
  const n = (String(Cr).trim() || Cr).replace(/\/+$/, "");
  return /^[a-z][a-z\d+.-]*:\/\//i.test(n) || n.startsWith("//") ? n : Sa(n);
}
function qr() {
  return Db;
}
function V5(e) {
  const t = qr().replace(/\/+$/, "");
  let n = Sa(e);
  return n === Cr ? n = "" : n.startsWith(`${Cr}/`) && (n = n.slice(Cr.length)), `${t}${n}`;
}
function H5(e) {
  const t = Sa(e);
  try {
    return `${typeof window > "u" ? new URL(qr()).origin : new URL(qr(), window.location.origin).origin}${t}`;
  } catch {
    return t;
  }
}
const wa = "auth_token", Ub = "auth_user", vo = "refresh_token", va = "token_expires_at", jb = "sub2api-auth-token-refresh", $c = 3e4, eh = 1e3, $b = 1e3, Vb = 25;
let gr = null;
function Ao() {
  const e = localStorage.getItem(Ub);
  if (!e)
    return null;
  try {
    const t = Number(JSON.parse(e).id);
    return Number.isFinite(t) && t > 0 ? t : null;
  } catch {
    return null;
  }
}
function Hb() {
  const e = localStorage.getItem(vo);
  if (!e)
    throw new Error("No refresh token available");
  return {
    accessToken: localStorage.getItem(wa),
    refreshToken: e,
    expiresAt: Number(localStorage.getItem(va)),
    userID: Ao()
  };
}
function Bb(e) {
  const t = localStorage.getItem(wa), n = localStorage.getItem(vo), r = Number(localStorage.getItem(va));
  return !t || !n || !Number.isFinite(r) || r <= Date.now() || Ao() !== e.userID ? null : {
    access_token: t,
    refresh_token: n,
    expires_in: Math.max(1, Math.ceil((r - Date.now()) / 1e3)),
    token_type: "Bearer"
  };
}
function qs(e, t) {
  const n = Bb(e);
  return n && (n.refresh_token !== e.refreshToken || t && e.accessToken !== t && n.access_token === e.accessToken) ? n : null;
}
async function Wb(e, t, n = Date.now() + eh) {
  for (; Date.now() < n; ) {
    const r = qs(e, t);
    if (r)
      return r;
    await new Promise((s) => window.setTimeout(s, Vb));
  }
  return qs(e, t);
}
function Kb(e) {
  localStorage.setItem(wa, e.access_token), localStorage.setItem(va, String(Date.now() + e.expires_in * 1e3)), localStorage.setItem(vo, e.refresh_token);
}
async function zb(e, t, n = !1) {
  var s;
  const r = Date.now() + $c + $b;
  try {
    const i = (await Ce.post(
      `${qr()}/auth/refresh`,
      { refresh_token: e.refreshToken },
      { headers: { "Content-Type": "application/json" }, timeout: $c }
    )).data;
    if (i.code !== 0 || !i.data)
      throw new Error(i.message || "Token refresh failed");
    if (localStorage.getItem(vo) !== e.refreshToken || Ao() !== e.userID) {
      const a = qs(e, t);
      if (a)
        return a;
      throw new Error("Session changed during token refresh");
    }
    return Kb(i.data), i.data;
  } catch (o) {
    const i = (s = o.response) == null ? void 0 : s.status, a = typeof i == "number" && i >= 400 && i < 500, l = await Wb(
      e,
      t,
      a && n ? r : Date.now() + eh
    );
    if (l)
      return l;
    throw o;
  }
}
async function qb(e) {
  const t = Hb(), n = async (r = !1) => {
    const s = qs(t, e.failedAccessToken);
    return s || zb(t, e.failedAccessToken, r);
  };
  return typeof navigator < "u" && navigator.locks ? navigator.locks.request(jb, () => n(!1)) : n(!0);
}
function th(e = {}) {
  if (gr)
    return gr;
  const t = qb(e);
  gr = t;
  const n = () => {
    gr === t && (gr = null);
  };
  return t.then(n, n), t;
}
const he = Ce.create({
  baseURL: qr(),
  withCredentials: !0,
  timeout: 3e4,
  headers: {
    "Content-Type": "application/json"
  }
}), Gb = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "UTC";
  }
};
he.interceptors.request.use(
  (e) => {
    const t = localStorage.getItem("auth_token");
    if (t && e.headers && (e.headers.Authorization = `Bearer ${t}`), e.headers && (e.headers["Accept-Language"] = gd()), e.method === "get" && (e.params || (e.params = {}), e.params.timezone = Gb()), e.headers) {
      const n = String(e.url || "");
      kb(n) && (e.headers[Lb] = "1"), Mb(n) && (e.headers[Ib] = "1");
    }
    return e;
  },
  (e) => Promise.reject(e)
);
const Yb = (e) => {
  const t = e == null ? void 0 : e["retry-after"];
  if (!(typeof t != "string" || !/^\d+$/.test(t.trim())))
    return Number(t.trim());
};
he.interceptors.response.use(
  (e) => {
    const t = e.data;
    if (t && typeof t == "object" && "code" in t)
      if (t.code === 0)
        e.data = t.data;
      else {
        const n = t;
        return Promise.reject({
          status: e.status,
          code: t.code,
          message: t.message || "Unknown error",
          reason: n.reason,
          metadata: n.metadata
        });
      }
    return e;
  },
  async (e) => {
    var n, r, s, o, i;
    if (e.code === "ERR_CANCELED" || Ce.isCancel(e))
      return Promise.reject(e);
    const t = e.config;
    if (e.response) {
      const { status: a, data: l } = e.response, c = String(((n = e.config) == null ? void 0 : n.url) || ""), u = typeof l == "object" && l !== null ? l : {};
      if (a === 404 && u.message === "Ops monitoring is disabled") {
        try {
          localStorage.setItem("ops_monitoring_enabled_cached", "false");
        } catch {
        }
        try {
          window.dispatchEvent(new CustomEvent("ops-monitoring-disabled"));
        } catch {
        }
        return window.location.pathname.startsWith("/admin/ops") && (window.location.href = "/admin/settings"), Promise.reject({
          status: a,
          code: "OPS_DISABLED",
          message: u.message || e.message,
          url: c
        });
      }
      if (a === 423 && u.code === "ADMIN_COMPLIANCE_ACK_REQUIRED") {
        try {
          window.dispatchEvent(new CustomEvent("admin-compliance-required", {
            detail: u.metadata || {}
          }));
        } catch {
        }
        return Promise.reject({
          status: a,
          code: u.code,
          message: u.message || e.message,
          metadata: u.metadata
        });
      }
      const f = u.reason === "OPENAI_QUOTA_UPSTREAM_ERROR" || u.reason === "OPENAI_QUOTA_RESET_UPSTREAM_ERROR";
      if (a === 401 && !f && !t._retry) {
        const m = localStorage.getItem("refresh_token"), y = c.includes("/auth/login") || c.includes("/auth/register") || c.includes("/auth/refresh");
        if (m && !y) {
          const S = localStorage.getItem("auth_user");
          t._retry = !0;
          try {
            const w = t.headers, g = (w == null ? void 0 : w.Authorization) ?? (w == null ? void 0 : w.authorization), L = typeof g == "string" && g.startsWith("Bearer ") ? g.slice(7) : null, x = await th({ failedAccessToken: L });
            return t.headers && (t.headers.Authorization = `Bearer ${x.access_token}`), he(t);
          } catch (w) {
            if (localStorage.getItem("refresh_token") !== m || localStorage.getItem("auth_user") !== S)
              return Promise.reject({
                status: 401,
                code: "AUTH_SESSION_CHANGED",
                message: "Authentication session changed while refreshing."
              });
            if (Ce.isAxiosError(w)) {
              const L = ((r = w.response) == null ? void 0 : r.status) ?? 0;
              if (L === 0 || L === 429 || L >= 500)
                return Promise.reject({
                  status: L,
                  code: "TOKEN_REFRESH_UNAVAILABLE",
                  message: ((o = (s = w.response) == null ? void 0 : s.data) == null ? void 0 : o.message) || w.message
                });
            }
            return localStorage.removeItem("auth_token"), localStorage.removeItem("refresh_token"), localStorage.removeItem("auth_user"), localStorage.removeItem("token_expires_at"), sessionStorage.setItem("auth_expired", "1"), window.location.pathname.includes("/login") || (window.location.href = "/login"), Promise.reject({
              status: 401,
              code: "TOKEN_REFRESH_FAILED",
              message: "Session expired. Please log in again."
            });
          }
        }
        const O = !!localStorage.getItem("auth_token"), A = (i = e.config) == null ? void 0 : i.headers, C = (A == null ? void 0 : A.Authorization) ?? (A == null ? void 0 : A.authorization), E = typeof C == "string" ? C.trim() !== "" : Array.isArray(C) ? C.length > 0 : !!C;
        localStorage.removeItem("auth_token"), localStorage.removeItem("refresh_token"), localStorage.removeItem("auth_user"), localStorage.removeItem("token_expires_at"), (O || E) && !y && sessionStorage.setItem("auth_expired", "1"), window.location.pathname.includes("/login") || (window.location.href = "/login");
      }
      return Promise.reject({
        status: a,
        code: u.code,
        reason: u.reason,
        error: u.error,
        message: u.message || u.detail || e.message,
        metadata: u.metadata,
        retry_after_seconds: Yb(e.response.headers)
      });
    }
    return Promise.reject({
      status: 0,
      code: e.code || "ERR_NETWORK",
      message: "Network error. Please check your connection."
    });
  }
);
async function Jb() {
  const { data: e } = await he.get("/admin/system/version");
  return e;
}
async function nh(e = !1) {
  const { data: t } = await he.get("/admin/system/check-updates", {
    params: e ? { force: "true" } : void 0
  });
  return t;
}
async function Xb() {
  const { data: e } = await he.get(
    "/admin/system/rollback-versions"
  );
  return e;
}
const rh = 900 * 1e3;
async function Qb() {
  const { data: e } = await he.post("/admin/system/update", void 0, {
    timeout: rh
  });
  return e;
}
async function Zb(e) {
  const { data: t } = await he.post(
    "/admin/system/rollback",
    e ? { version: e } : void 0,
    { timeout: rh }
  );
  return t;
}
async function ey() {
  const { data: e } = await he.post("/admin/system/restart");
  return e;
}
const B5 = {
  getVersion: Jb,
  checkUpdates: nh,
  performUpdate: Qb,
  getRollbackVersions: Xb,
  rollback: Zb,
  restartService: ey
};
function Aa(e) {
  return "requires_2fa" in e && e.requires_2fa === !0;
}
function Oo(e) {
  localStorage.setItem("auth_token", e);
}
function To(e) {
  localStorage.setItem("refresh_token", e);
}
function Ro(e) {
  const t = Date.now() + e * 1e3;
  localStorage.setItem("token_expires_at", String(t));
}
function sh() {
  return localStorage.getItem("auth_token");
}
function oh() {
  return localStorage.getItem("refresh_token");
}
function ty() {
  const e = localStorage.getItem("token_expires_at");
  return e ? parseInt(e, 10) : null;
}
function ih() {
  localStorage.removeItem("auth_token"), localStorage.removeItem("refresh_token"), localStorage.removeItem("auth_user"), localStorage.removeItem("token_expires_at");
}
async function ny(e) {
  const { data: t } = await he.post("/auth/login", e);
  return Aa(t) || (Oo(t.access_token), t.refresh_token && To(t.refresh_token), t.expires_in && Ro(t.expires_in), localStorage.setItem("auth_user", JSON.stringify(t.user))), t;
}
async function ry(e) {
  const { data: t } = await he.post("/auth/login/2fa", e);
  return Oo(t.access_token), t.refresh_token && To(t.refresh_token), t.expires_in && Ro(t.expires_in), localStorage.setItem("auth_user", JSON.stringify(t.user)), t;
}
async function sy(e) {
  const { data: t } = await he.post("/auth/register", e);
  return Oo(t.access_token), t.refresh_token && To(t.refresh_token), t.expires_in && Ro(t.expires_in), localStorage.setItem("auth_user", JSON.stringify(t.user)), t;
}
async function oy() {
  return he.get("/auth/me");
}
async function iy() {
  const e = oh();
  if (e)
    try {
      await he.post("/auth/logout", { refresh_token: e });
    } catch {
    }
  ih();
}
function ah(e) {
  const t = {};
  return typeof (e == null ? void 0 : e.adoptDisplayName) == "boolean" && (t.adopt_display_name = e.adoptDisplayName), typeof (e == null ? void 0 : e.adoptAvatar) == "boolean" && (t.adopt_avatar = e.adoptAvatar), t;
}
function ay(e) {
  return typeof e.access_token == "string" && e.access_token.trim().length > 0;
}
function ly(e) {
  return ay(e) ? "login" : "bind";
}
function cy(e) {
  return ly(e);
}
function uy(e) {
  return e.error === "invitation_required";
}
function fy(e) {
  return !!(e.suggested_display_name || e.suggested_avatar_url);
}
async function dy() {
  return th();
}
async function hy() {
  const { data: e } = await he.post("/auth/revoke-all-sessions");
  return e;
}
function py() {
  return sh() !== null;
}
async function lh() {
  const { data: e } = await he.get("/settings/public");
  return e;
}
async function my(e) {
  const { data: t } = await he.post("/auth/send-verify-code", e);
  return t;
}
async function gy(e) {
  const { data: t } = await he.post(
    "/auth/oauth/pending/send-verify-code",
    e
  );
  return t;
}
async function _y(e) {
  const { data: t } = await he.post("/auth/validate-promo-code", { code: e });
  return t;
}
async function by(e) {
  const { data: t } = await he.post("/auth/validate-invitation-code", { code: e });
  return t;
}
async function yy(e) {
  const { data: t } = await he.post("/auth/forgot-password", e);
  return t;
}
async function Ey(e) {
  const { data: t } = await he.post("/auth/reset-password", e);
  return t;
}
async function Sy(e, t, n) {
  return ch(e, t, n);
}
async function wy(e, t, n) {
  return uh(e, t, n);
}
async function vy(e, t, n) {
  return fh(e, t, n);
}
async function Co(e, t, n, r) {
  const s = r == null ? void 0 : r.trim(), { data: o } = await he.post(
    `/auth/oauth/${e}/complete-registration`,
    {
      invitation_code: t,
      ...s ? { aff_code: s } : {},
      ...ah(n)
    }
  );
  return o;
}
async function ch(e, t, n) {
  return Co("linuxdo", e, t, n);
}
async function uh(e, t, n) {
  return Co("oidc", e, t, n);
}
async function fh(e, t, n) {
  return Co("wechat", e, t, n);
}
async function Ay(e, t, n) {
  return Co("dingtalk", e, t, n);
}
async function dh(e) {
  const { data: t } = await he.post(
    "/auth/oauth/pending/exchange",
    ah(e)
  );
  return t;
}
async function Oy(e) {
  return dh(e);
}
const zn = {
  login: ny,
  login2FA: ry,
  isTotp2FARequired: Aa,
  register: sy,
  getCurrentUser: oy,
  logout: iy,
  isAuthenticated: py,
  setAuthToken: Oo,
  setRefreshToken: To,
  setTokenExpiresAt: Ro,
  getAuthToken: sh,
  getRefreshToken: oh,
  getTokenExpiresAt: ty,
  clearAuthToken: ih,
  getPublicSettings: lh,
  sendVerifyCode: my,
  sendPendingOAuthVerifyCode: gy,
  validatePromoCode: _y,
  validateInvitationCode: by,
  forgotPassword: yy,
  resetPassword: Ey,
  refreshToken: dy,
  revokeAllSessions: hy,
  getPendingOAuthBindLoginKind: cy,
  isPendingOAuthCreateAccountRequired: uy,
  hasPendingOAuthSuggestedProfile: fy,
  completePendingOAuthBindLogin: dh,
  createPendingLinuxDoOAuthAccount: ch,
  createPendingOIDCOAuthAccount: uh,
  createPendingWeChatOAuthAccount: fh,
  exchangePendingOAuthCompletion: Oy,
  completeLinuxDoOAuthRegistration: Sy,
  completeOIDCOAuthRegistration: wy,
  completeWeChatOAuthRegistration: vy,
  createPendingDingTalkOAuthAccount: Ay
}, Vc = "零一 API", hh = /* @__PURE__ */ wf("app", () => {
  const e = /* @__PURE__ */ pe(!1), t = /* @__PURE__ */ pe(!1), n = /* @__PURE__ */ pe(0), r = /* @__PURE__ */ pe(!1), s = /* @__PURE__ */ pe([]), o = /* @__PURE__ */ pe(!1), i = /* @__PURE__ */ pe(!1), a = /* @__PURE__ */ pe(Vc), l = /* @__PURE__ */ pe(""), c = /* @__PURE__ */ pe(""), u = /* @__PURE__ */ pe(""), f = /* @__PURE__ */ pe(""), m = /* @__PURE__ */ pe(""), y = /* @__PURE__ */ pe(null);
  let O = null, A = null, C = 0;
  const E = /* @__PURE__ */ pe(!1), S = /* @__PURE__ */ pe(!1), w = /* @__PURE__ */ pe(""), g = /* @__PURE__ */ pe(""), L = /* @__PURE__ */ pe(!1), x = /* @__PURE__ */ pe("source"), T = /* @__PURE__ */ pe(null);
  let F = 0;
  const I = Ie(() => s.value.length > 0), W = Ie(() => {
    var b;
    return ((b = y.value) == null ? void 0 : b.backend_mode_enabled) ?? !1;
  }), K = /* @__PURE__ */ pe(0);
  function M() {
    e.value = !e.value;
  }
  function Y(b) {
    e.value = b;
  }
  function ae() {
    t.value = !t.value;
  }
  function Re(b) {
    t.value = b;
  }
  function ee(b) {
    b ? K.value++ : K.value = Math.max(0, K.value - 1), r.value = K.value > 0;
  }
  function Z(b, R, U) {
    const N = `toast-${++F}`, D = {
      id: N,
      type: b,
      message: R,
      duration: U,
      startTime: U !== void 0 ? Date.now() : void 0
    };
    return s.value.push(D), U !== void 0 && setTimeout(() => {
      oe(N);
    }, U), N;
  }
  function ie(b, R = 3e3) {
    return Z("success", b, R);
  }
  function be(b, R = 5e3) {
    return Z("error", b, R);
  }
  function q(b, R = 3e3) {
    return Z("info", b, R);
  }
  function X(b, R = 4e3) {
    return Z("warning", b, R);
  }
  function oe(b) {
    const R = s.value.findIndex((U) => U.id === b);
    R !== -1 && s.value.splice(R, 1);
  }
  function ce() {
    s.value = [];
  }
  async function le(b) {
    ee(!0);
    try {
      return await b();
    } finally {
      ee(!1);
    }
  }
  async function De(b, R) {
    ee(!0);
    try {
      return await b();
    } catch (U) {
      const N = R || U.message || tr.global.t("common.unknownError");
      return be(N), null;
    } finally {
      ee(!1);
    }
  }
  function Fe() {
    e.value = !1, r.value = !1, K.value = 0, s.value = [];
  }
  async function Qe(b = !1) {
    if (E.value && !b)
      return {
        current_version: w.value,
        latest_version: g.value,
        has_update: L.value,
        build_type: x.value,
        release_info: T.value || void 0,
        cached: !0
      };
    if (S.value)
      return null;
    S.value = !0;
    try {
      const R = await nh(b);
      return w.value = R.current_version, g.value = R.latest_version, L.value = R.has_update, x.value = R.build_type || "source", T.value = R.release_info || null, E.value = !0, R;
    } catch (R) {
      return console.error("Failed to fetch version:", R), null;
    } finally {
      S.value = !1;
    }
  }
  function st() {
    E.value = !1, L.value = !1;
  }
  function ot(b) {
    typeof window < "u" && (window.__APP_CONFIG__ = { ...b }), y.value = b, a.value = b.site_name || Vc, l.value = b.site_logo || "", c.value = b.version || "", u.value = b.contact_info || "", f.value = b.api_base_url || "", m.value = b.doc_url || "", o.value = !0;
  }
  function se(b = !1) {
    if (O)
      return b && !A && (C += 1, A = O.then(() => se(!0)).finally(() => {
        A = null;
      })), b ? A : O;
    if (b && (C += 1), !o.value && !b && window.__APP_CONFIG__)
      return ot(window.__APP_CONFIG__), Promise.resolve(window.__APP_CONFIG__);
    if (o.value && !b)
      return y.value ? Promise.resolve({ ...y.value }) : Promise.resolve({
        registration_enabled: !1,
        email_verify_enabled: !1,
        force_email_on_third_party_signup: !1,
        registration_email_suffix_whitelist: [],
        promo_code_enabled: !0,
        password_reset_enabled: !1,
        invitation_code_enabled: !1,
        turnstile_enabled: !1,
        turnstile_site_key: "",
        aliyun_captcha_enabled: !1,
        aliyun_captcha_scene_id: "",
        aliyun_captcha_prefix: "",
        aliyun_captcha_region: "cn",
        site_name: a.value,
        site_logo: l.value,
        site_subtitle: "",
        api_base_url: f.value,
        contact_info: u.value,
        doc_url: m.value,
        home_content: "",
        compact_home_enabled: !1,
        hide_ccs_import_button: !1,
        profile_navigation_enabled: !0,
        subscription_navigation_enabled: !0,
        model_plaza_placement: "header",
        user_sidebar_order: [],
        admin_sidebar_order: [],
        payment_enabled: !1,
        table_default_page_size: 20,
        table_page_size_options: [10, 20, 50, 100],
        custom_menu_items: [],
        custom_endpoints: [],
        linuxdo_oauth_enabled: !1,
        wechat_oauth_enabled: !1,
        wechat_oauth_open_enabled: !1,
        wechat_oauth_mp_enabled: !1,
        wechat_oauth_mobile_enabled: !1,
        oidc_oauth_enabled: !1,
        oidc_oauth_provider_name: "OIDC",
        github_oauth_enabled: !1,
        google_oauth_enabled: !1,
        backend_mode_enabled: !1,
        passkey_enabled: !1,
        version: c.value,
        balance_low_notify_enabled: !1,
        account_quota_notify_enabled: !1,
        balance_low_notify_threshold: 0,
        channel_monitor_enabled: !0,
        public_channel_status_enabled: !1,
        channel_monitor_default_interval_seconds: 60,
        available_channels_enabled: !1,
        subscription_enabled: !0,
        payment_balance_disabled: !1,
        model_plaza_enabled: !1,
        model_plaza_require_auth: !1,
        community_qr_enabled: !1,
        community_qr_title: "交流群",
        community_qr_description: "扫码加入交流群获取支持",
        risk_control_enabled: !1,
        service_quota_enabled: !1,
        affiliate_enabled: !1,
        allow_user_view_error_requests: !1
      });
    i.value = !0;
    const R = C;
    let U;
    try {
      U = lh();
    } catch (D) {
      return console.error("Failed to fetch public settings:", D), i.value = !1, Promise.resolve(null);
    }
    const N = U.then((D) => (R === C && ot(D), D)).catch((D) => (console.error("Failed to fetch public settings:", D), null)).finally(() => {
      O === N && (O = null, i.value = !1);
    });
    return O = N, N;
  }
  function Ue() {
    C += 1, o.value = !1, y.value = null;
  }
  function _() {
    return window.__APP_CONFIG__ ? (ot(window.__APP_CONFIG__), !0) : !1;
  }
  return {
    // State
    sidebarCollapsed: e,
    mobileOpen: t,
    sidebarScrollTop: n,
    loading: r,
    toasts: s,
    // Public settings state
    publicSettingsLoaded: o,
    siteName: a,
    siteLogo: l,
    siteVersion: c,
    contactInfo: u,
    apiBaseUrl: f,
    docUrl: m,
    cachedPublicSettings: y,
    // Version state
    versionLoaded: E,
    versionLoading: S,
    currentVersion: w,
    latestVersion: g,
    hasUpdate: L,
    buildType: x,
    releaseInfo: T,
    // Computed
    hasActiveToasts: I,
    backendModeEnabled: W,
    // Actions
    toggleSidebar: M,
    setSidebarCollapsed: Y,
    toggleMobileSidebar: ae,
    setMobileOpen: Re,
    setLoading: ee,
    showToast: Z,
    showSuccess: ie,
    showError: be,
    showInfo: q,
    showWarning: X,
    hideToast: oe,
    clearAllToasts: ce,
    withLoading: le,
    withLoadingAndError: De,
    reset: Fe,
    // Version actions
    fetchVersion: Qe,
    clearVersionCache: st,
    // Public settings actions
    fetchPublicSettings: se,
    clearPublicSettingsCache: Ue,
    initFromInjectedConfig: _
  };
}), Ty = {
  class: "pointer-events-none fixed right-4 top-4 z-[9999] space-y-3",
  "aria-live": "polite",
  "aria-atomic": "true"
}, Ry = { class: "p-4" }, Cy = { class: "flex items-start gap-3" }, Py = { class: "mt-0.5 flex-shrink-0" }, Ly = { class: "min-w-0 flex-1" }, Iy = {
  key: 0,
  class: "text-sm font-semibold text-gray-900 dark:text-white"
}, xy = ["onClick"], Ny = {
  key: 0,
  class: "h-1 bg-gray-100 dark:bg-dark-700"
}, ky = /* @__PURE__ */ Hn({
  __name: "Toast",
  setup(e) {
    const t = hh(), n = Ie(() => t.toasts), r = (l) => {
      switch (l) {
        case "success":
          return "checkCircle";
        case "error":
          return "xCircle";
        case "warning":
          return "exclamationTriangle";
        case "info":
        default:
          return "infoCircle";
      }
    }, s = (l) => {
      const c = {
        success: "text-zo-signal-500",
        error: "text-red-500",
        warning: "text-zo-alert-500",
        info: "text-blue-500"
      };
      return c[l] || c.info;
    }, o = (l) => {
      const c = {
        success: "border-zo-signal-500",
        error: "border-red-500",
        warning: "border-zo-alert-500",
        info: "border-blue-500"
      };
      return c[l] || c.info;
    }, i = (l) => {
      const c = {
        success: "bg-zo-signal-500",
        error: "bg-red-500",
        warning: "bg-zo-alert-500",
        info: "bg-blue-500"
      };
      return c[l] || c.info;
    }, a = (l) => {
      t.hideToast(l);
    };
    return (l, c) => (Ht(), Ms(mp, { to: "body" }, [
      yt("div", Ty, [
        ke(Um, {
          "enter-active-class": "transition ease-out duration-300",
          "enter-from-class": "opacity-0 translate-x-full",
          "enter-to-class": "opacity-100 translate-x-0",
          "leave-active-class": "transition ease-in duration-200",
          "leave-from-class": "opacity-100 translate-x-0",
          "leave-to-class": "opacity-0 translate-x-full"
        }, {
          default: Au(() => [
            (Ht(!0), yr(Ke, null, Rp(n.value, (u) => (Ht(), yr("div", {
              key: u.id,
              class: fn([
                "pointer-events-auto min-w-[320px] max-w-md overflow-hidden rounded-lg border shadow-card",
                "bg-white dark:bg-dark-800",
                o(u.type)
              ])
            }, [
              yt("div", Ry, [
                yt("div", Cy, [
                  yt("div", Py, [
                    ke(El, {
                      name: r(u.type),
                      size: "md",
                      class: fn(s(u.type)),
                      "aria-hidden": "true"
                    }, null, 8, ["name", "class"])
                  ]),
                  yt("div", Ly, [
                    u.title ? (Ht(), yr("p", Iy, oi(u.title), 1)) : mi("", !0),
                    yt("p", {
                      class: fn([
                        "text-sm leading-relaxed",
                        u.title ? "mt-1 text-gray-600 dark:text-gray-300" : "text-gray-900 dark:text-white"
                      ])
                    }, oi(u.message), 3)
                  ]),
                  yt("button", {
                    onClick: (f) => a(u.id),
                    class: "-m-1 flex-shrink-0 rounded p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:text-gray-500 dark:hover:bg-dark-700 dark:hover:text-gray-300",
                    "aria-label": "Close notification"
                  }, [
                    ke(El, {
                      name: "x",
                      size: "sm"
                    })
                  ], 8, xy)
                ])
              ]),
              u.duration ? (Ht(), yr("div", Ny, [
                yt("div", {
                  class: fn(["h-full toast-progress", i(u.type)]),
                  style: to({ animationDuration: `${u.duration}ms` })
                }, null, 6)
              ])) : mi("", !0)
            ], 2))), 128))
          ]),
          _: 1
        })
      ])
    ]));
  }
}), My = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [r, s] of t)
    n[r] = s;
  return n;
}, Dy = /* @__PURE__ */ My(ky, [["__scopeId", "data-v-fc5fa96e"]]);
function ph() {
  if (!window.PublicKeyCredential || !navigator.credentials)
    throw new Error("Passkeys are not supported by this browser");
}
function Pr(e) {
  const t = e.replace(/-/g, "+").replace(/_/g, "/"), n = t + "=".repeat((4 - t.length % 4) % 4), r = atob(n);
  return Uint8Array.from(r, (o) => o.charCodeAt(0)).buffer;
}
function un(e) {
  if (e === null) return null;
  const t = new Uint8Array(e);
  let n = "";
  for (const r of t) n += String.fromCharCode(r);
  return btoa(n).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function Fy(e) {
  const t = { ...e };
  t.challenge = Pr(String(t.challenge));
  const n = { ...t.user };
  return n.id = Pr(String(n.id)), t.user = n, Array.isArray(t.excludeCredentials) && (t.excludeCredentials = t.excludeCredentials.map((r) => ({
    ...r,
    id: Pr(String(r.id))
  }))), t;
}
function Uy(e) {
  const t = { ...e };
  return t.challenge = Pr(String(t.challenge)), Array.isArray(t.allowCredentials) && (t.allowCredentials = t.allowCredentials.map((n) => ({
    ...n,
    id: Pr(String(n.id))
  }))), t;
}
function jy(e) {
  const t = e.response;
  return {
    id: e.id,
    rawId: un(e.rawId),
    type: e.type,
    authenticatorAttachment: e.authenticatorAttachment,
    clientExtensionResults: e.getClientExtensionResults(),
    response: {
      attestationObject: un(t.attestationObject),
      clientDataJSON: un(t.clientDataJSON),
      transports: typeof t.getTransports == "function" ? t.getTransports() : []
    }
  };
}
function $y(e) {
  const t = e.response;
  return {
    id: e.id,
    rawId: un(e.rawId),
    type: e.type,
    authenticatorAttachment: e.authenticatorAttachment,
    clientExtensionResults: e.getClientExtensionResults(),
    response: {
      authenticatorData: un(t.authenticatorData),
      clientDataJSON: un(t.clientDataJSON),
      signature: un(t.signature),
      userHandle: un(t.userHandle)
    }
  };
}
async function Vy(e) {
  ph();
  const { data: t } = e ? await he.post("/auth/passkey/login/begin", e) : await he.post("/auth/passkey/login/begin"), n = await navigator.credentials.get({
    publicKey: Uy(t.options.publicKey)
  });
  if (!(n instanceof PublicKeyCredential))
    throw new Error("Passkey sign-in was cancelled");
  const { data: r } = await he.post("/auth/passkey/login/finish", {
    session_token: t.session_token,
    credential: $y(n)
  });
  return r;
}
async function Hy(e, t) {
  ph();
  const { data: n } = await he.post(
    "/user/passkeys/register/begin",
    { password: t }
  ), r = await navigator.credentials.create({
    publicKey: Fy(n.options.publicKey)
  });
  if (!(r instanceof PublicKeyCredential))
    throw new Error("Passkey creation was cancelled");
  const { data: s } = await he.post(
    "/user/passkeys/register/finish",
    {
      session_token: n.session_token,
      name: e,
      credential: jy(r)
    }
  );
  return s;
}
async function By() {
  const { data: e } = await he.get("/user/passkeys");
  return e;
}
async function Wy(e, t) {
  await he.patch(`/user/passkeys/${e}`, { name: t });
}
async function Ky(e, t) {
  await he.delete(`/user/passkeys/${e}`, { data: { password: t } });
}
const zy = {
  isSupported: () => !!(window.PublicKeyCredential && navigator.credentials),
  login: Vy,
  register: Hy,
  list: By,
  rename: Wy,
  remove: Ky
}, qn = "auth_token", si = "auth_user", ms = "refresh_token", gs = "token_expires_at", Lr = "pending_auth_session", qy = 60 * 1e3, Gy = 120 * 1e3;
function Hc() {
  return Object.assign(new Error("Authentication session changed while refreshing."), {
    code: "AUTH_SESSION_CHANGED"
  });
}
function Bc(e) {
  return (e == null ? void 0 : e.code) === "AUTH_SESSION_CHANGED";
}
function Yy(e) {
  return e === "pending_oauth_token" ? "pending_oauth_token" : "pending_auth_token";
}
function Wc() {
  const e = localStorage.getItem(Lr);
  if (!e)
    return null;
  try {
    const t = JSON.parse(e), n = typeof (t == null ? void 0 : t.provider) == "string" ? t.provider.trim() : "";
    return n ? {
      token: typeof (t == null ? void 0 : t.token) == "string" ? t.token : "",
      token_field: Yy(t == null ? void 0 : t.token_field),
      provider: n,
      redirect: typeof (t == null ? void 0 : t.redirect) == "string" ? t.redirect : void 0,
      adoption_required: typeof (t == null ? void 0 : t.adoption_required) == "boolean" ? t.adoption_required : void 0,
      suggested_display_name: typeof (t == null ? void 0 : t.suggested_display_name) == "string" ? t.suggested_display_name : void 0,
      suggested_avatar_url: typeof (t == null ? void 0 : t.suggested_avatar_url) == "string" ? t.suggested_avatar_url : void 0
    } : (localStorage.removeItem(Lr), null);
  } catch {
    return localStorage.removeItem(Lr), null;
  }
}
function Jy(e) {
  localStorage.setItem(Lr, JSON.stringify(e));
}
function Kc() {
  localStorage.removeItem(Lr);
}
const Xy = /* @__PURE__ */ wf("auth", () => {
  const e = /* @__PURE__ */ pe(null), t = /* @__PURE__ */ pe(null), n = /* @__PURE__ */ pe(null), r = /* @__PURE__ */ pe(null), s = /* @__PURE__ */ pe("standard"), o = /* @__PURE__ */ pe(null);
  let i = null, a = null, l = 0, c = 0, u = 0;
  const f = Ie(() => !!t.value && !!e.value), m = Ie(() => {
    var q;
    return ((q = e.value) == null ? void 0 : q.role) === "admin";
  }), y = Ie(() => s.value === "simple"), O = Ie(() => o.value !== null);
  function A(q, X) {
    const { run_mode: oe, ...ce } = q;
    return s.value = X ?? (oe === "simple" ? "simple" : "standard"), e.value = ce, localStorage.setItem(
      si,
      JSON.stringify({ ...ce, run_mode: s.value })
    ), e.value;
  }
  function C(q) {
    const X = localStorage.getItem(qn), oe = localStorage.getItem(si), ce = localStorage.getItem(ms), le = localStorage.getItem(gs);
    if (o.value = Wc(), X && oe)
      try {
        const De = JSON.parse(oe);
        return l++, t.value = X, A(De, q), n.value = ce, r.value = le ? parseInt(le, 10) : null, !0;
      } catch (De) {
        console.error("Failed to parse saved user data:", De), be({ preservePendingAuthSession: !0 });
      }
    return !1;
  }
  function E(q) {
    s.value = q;
  }
  function S() {
    C() && (ie().catch((q) => {
      console.error("Failed to refresh user on init:", q);
    }), w(), n.value && r.value !== null && L(r.value));
  }
  function w() {
    g(), i = setInterval(() => {
      t.value && ie().catch((q) => {
        console.error("Auto-refresh user failed:", q);
      });
    }, qy);
  }
  function g() {
    i && (clearInterval(i), i = null);
  }
  function L(q) {
    a && (clearTimeout(a), a = null);
    const X = Date.now(), oe = Math.max(0, q - X - Gy);
    if (oe <= 0) {
      T();
      return;
    }
    a = setTimeout(() => {
      T();
    }, oe);
  }
  function x(q) {
    const X = Date.now() + q * 1e3;
    r.value = X, localStorage.setItem(gs, String(X)), L(X);
  }
  async function T() {
    if (n.value)
      try {
        const q = await zn.refreshToken();
        t.value = q.access_token, n.value = q.refresh_token, x(q.expires_in);
      } catch (q) {
        console.error("Token refresh failed:", q);
      }
  }
  function F() {
    a && (clearTimeout(a), a = null);
  }
  async function I(q) {
    try {
      const X = await zn.login(q);
      return Aa(X) || M(X), X;
    } catch (X) {
      throw be({ preservePendingAuthSession: o.value !== null }), X;
    }
  }
  async function W(q, X) {
    try {
      const oe = await zn.login2FA({ temp_token: q, totp_code: X });
      return M(oe), e.value;
    } catch (oe) {
      throw be({ preservePendingAuthSession: o.value !== null }), oe;
    }
  }
  async function K(q) {
    try {
      const X = await zy.login(q);
      return M(X), e.value;
    } catch (X) {
      throw be({ preservePendingAuthSession: o.value !== null }), X;
    }
  }
  function M(q) {
    l++, t.value = q.access_token, q.refresh_token && (n.value = q.refresh_token, localStorage.setItem(ms, q.refresh_token)), A(q.user), localStorage.setItem(qn, q.access_token), ee(), w(), q.refresh_token && q.expires_in && x(q.expires_in);
  }
  async function Y(q) {
    try {
      const X = await zn.register(q);
      return M(X), e.value;
    } catch (X) {
      throw be({ preservePendingAuthSession: o.value !== null }), X;
    }
  }
  async function ae(q) {
    const X = ++l;
    g(), F(), t.value = null, e.value = null, s.value = "standard", t.value = q, localStorage.setItem(qn, q);
    const oe = localStorage.getItem(ms), ce = localStorage.getItem(gs);
    oe && (n.value = oe), ce && (r.value = parseInt(ce, 10));
    try {
      const le = await ie();
      if (X !== l) throw Hc();
      return w(), oe && r.value !== null && L(r.value), ee(), le;
    } catch (le) {
      throw X === l && !Bc(le) && be({ preservePendingAuthSession: o.value !== null }), le;
    }
  }
  function Re(q) {
    if (o.value = q, q) {
      Jy(q);
      return;
    }
    Kc();
  }
  function ee() {
    Re(null);
  }
  async function Z() {
    try {
      await zn.logout();
    } catch (q) {
      console.warn("Logout API call failed, clearing local session anyway", q);
    } finally {
      be();
    }
  }
  async function ie() {
    if (!t.value)
      throw new Error("Not authenticated");
    const q = l, X = ++c, oe = localStorage.getItem(qn);
    try {
      const ce = await zn.getCurrentUser(), le = localStorage.getItem(qn);
      if (q !== l || oe !== le && (!le || Ao() !== ce.data.id))
        throw Hc();
      return X < u && e.value ? e.value : (u = X, A(ce.data));
    } catch (ce) {
      throw (ce == null ? void 0 : ce.status) === 401 && q === l && X === c && !Bc(ce) && be({ preservePendingAuthSession: o.value !== null }), ce;
    }
  }
  function be(q) {
    if (l++, g(), F(), t.value = null, n.value = null, r.value = null, e.value = null, s.value = "standard", localStorage.removeItem(qn), localStorage.removeItem(si), localStorage.removeItem(ms), localStorage.removeItem(gs), q != null && q.preservePendingAuthSession) {
      o.value = Wc();
      return;
    }
    o.value = null, Kc();
  }
  return {
    // State
    user: e,
    token: t,
    runMode: /* @__PURE__ */ Nr(s),
    pendingAuthSession: /* @__PURE__ */ Nr(o),
    // Computed
    isAuthenticated: f,
    isAdmin: m,
    isSimpleMode: y,
    hasPendingAuthSession: O,
    // Actions
    login: I,
    loginWithPasskey: K,
    login2FA: W,
    register: Y,
    setToken: ae,
    logout: Z,
    checkAuth: S,
    hydrateAuthSnapshot: C,
    setRunModeSnapshot: E,
    refreshUser: ie,
    setPendingAuthSession: Re,
    clearPendingAuthSession: ee
  };
}), Qy = {
  accounts: () => import("./AccountsView-B_3AoPZr.js"),
  groups: () => import("./GroupsView-DA_BGM8a.js"),
  channels: () => import("./ChannelsView-B9fGCwup.js"),
  "channel-monitor": () => import("./ChannelMonitorView-DSM6vlZS.js"),
  "channel-status": () => import("./ChannelStatusView-Ca40LDKD.js"),
  ops: () => import("./OpsDashboard-B3h-d7nh.js"),
  subscriptions: () => import("./SubscriptionsView-Dvr3kn3L.js"),
  settings: () => import("./SettingsView-xmEDwQ7j.js")
};
function Zy() {
  var t, n, r;
  const e = document.querySelector("#app");
  return ((r = (n = (t = e == null ? void 0 : e.__vue_app__) == null ? void 0 : t.config) == null ? void 0 : n.globalProperties) == null ? void 0 : r.$router) || null;
}
function e5(e) {
  const t = Zy();
  if (!t) return;
  const n = {};
  for (const r in t.currentRoute.value)
    Object.defineProperty(n, r, {
      enumerable: !0,
      get: () => t.currentRoute.value[r]
    });
  e.component("RouterLink", p0), e.provide(po, t), e.provide(ra, /* @__PURE__ */ mu(n));
}
async function t5(e, t) {
  const [{ default: n }] = await Promise.all([
    Qy[e](),
    K1()
  ]), r = r0(), s = hh(r), o = Xy(r);
  s.initFromInjectedConfig(), o.hydrateAuthSnapshot(t.runMode);
  const a = e0(/* @__PURE__ */ Hn({
    name: "ZeroOneCNProviderAdminRoot",
    setup: () => () => [_n(n), _n(Dy)]
  }));
  a.use(r), e5(a), a.use(tr);
  let l = !1;
  async function c(u) {
    o.setRunModeSnapshot(u.runMode), tr.global.locale.value !== u.locale && (await md(u.locale), tr.global.locale.value = u.locale);
  }
  return await c(t), {
    mount(u) {
      l = !0;
      try {
        a.mount(u);
      } catch (f) {
        throw a.unmount(), l = !1, f;
      }
    },
    unmount() {
      l && a.unmount(), l = !1;
    },
    syncState: c
  };
}
const W5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  prepareCNProviderSurface: t5
}, Symbol.toStringTag, { value: "Module" }));
export {
  y5 as $,
  _5 as A,
  Ms as B,
  Gi as C,
  f5 as D,
  Mu as E,
  Ke as F,
  u5 as G,
  Km as H,
  Au as I,
  Wm as J,
  zm as K,
  o5 as L,
  _n as M,
  a5 as N,
  p5 as O,
  c5 as P,
  d5 as Q,
  h5 as R,
  V5 as S,
  mp as T,
  Lb as U,
  nm as V,
  E5 as W,
  En as X,
  he as Y,
  b5 as Z,
  El as _,
  pe as a,
  Pe as a0,
  $i as a1,
  Vi as a2,
  s5 as a3,
  gu as a4,
  dm as a5,
  so as a6,
  gd as a7,
  tr as a8,
  n5 as a9,
  l5 as aa,
  m5 as ab,
  Jh as ac,
  wf as ad,
  i5 as ae,
  H5 as af,
  B5 as ag,
  up as ah,
  qi as ai,
  W5 as aj,
  Xi as b,
  da as c,
  Hn as d,
  Ht as e,
  yr as f,
  yt as g,
  oi as h,
  Ar as i,
  ke as j,
  Xy as k,
  tm as l,
  r5 as m,
  mi as n,
  Du as o,
  Rp as p,
  fn as q,
  Yr as r,
  Ie as s,
  ue as t,
  hh as u,
  cl as v,
  pn as w,
  to as x,
  My as y,
  g5 as z
};
