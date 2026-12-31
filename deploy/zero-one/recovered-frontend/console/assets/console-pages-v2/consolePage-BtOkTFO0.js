/**
* @vue/shared v3.5.43
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Pi(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Ee = {}, On = [], Lt = () => {
}, Uc = () => !1, Hs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), Vs = (e) => e.startsWith("onUpdate:"), ke = Object.assign, Li = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, ih = Object.prototype.hasOwnProperty, ge = (e, t) => ih.call(e, t), Z = Array.isArray, cn = (e) => $r(e) === "[object Map]", bs = (e) => $r(e) === "[object Set]", ya = (e) => $r(e) === "[object Date]", te = (e) => typeof e == "function", Te = (e) => typeof e == "string", ct = (e) => typeof e == "symbol", pe = (e) => e !== null && typeof e == "object", jc = (e) => (pe(e) || te(e)) && te(e.then) && te(e.catch), $c = Object.prototype.toString, $r = (e) => $c.call(e), ah = (e) => $r(e).slice(8, -1), Hc = (e) => $r(e) === "[object Object]", Bs = (e) => Te(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, mr = /* @__PURE__ */ Pi(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ws = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, lh = /-\w/g, et = Ws(
  (e) => e.replace(lh, (t) => t.slice(1).toUpperCase())
), ch = /\B([A-Z])/g, pn = Ws(
  (e) => e.replace(ch, "-$1").toLowerCase()
), Ks = Ws((e) => e.charAt(0).toUpperCase() + e.slice(1)), Eo = Ws(
  (e) => e ? `on${Ks(e)}` : ""
), Pt = (e, t) => !Object.is(e, t), us = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Vc = (e, t, n, r = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: r,
    value: n
  });
}, Ii = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, uh = (e) => {
  const t = Te(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Ea;
const zs = () => Ea || (Ea = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function qs(e) {
  if (Z(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const r = e[n], s = Te(r) ? ph(r) : qs(r);
      if (s)
        for (const o in s)
          t[o] = s[o];
    }
    return t;
  } else if (Te(e) || pe(e))
    return e;
}
const fh = /;(?![^(]*\))/g, dh = /:([^]+)/, hh = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ph(e) {
  const t = {};
  return e.replace(hh, (n) => n.startsWith("/*") ? "" : n).split(fh).forEach((n) => {
    if (n) {
      const r = n.split(dh);
      r.length > 1 && (t[r[0].trim()] = r[1].trim());
    }
  }), t;
}
function an(e) {
  let t = "";
  if (Te(e))
    t = e;
  else if (Z(e))
    for (let n = 0; n < e.length; n++) {
      const r = an(e[n]);
      r && (t += r + " ");
    }
  else if (pe(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const mh = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", gh = /* @__PURE__ */ Pi(mh);
function Bc(e) {
  return !!e || e === "";
}
function _h(e, t, n) {
  if (e.length !== t.length) return !1;
  let r = !0;
  for (let s = 0; r && s < e.length; s++)
    r = Gs(e[s], t[s], n);
  return r;
}
function Sa(e, t, n) {
  if (e.size !== t.size) return !1;
  const r = Array.from(t), s = new Uint8Array(r.length);
  for (const o of e) {
    let i = -1;
    for (let a = 0; a < r.length; a++)
      if (!s[a] && Gs(o, r[a], n)) {
        i = a;
        break;
      }
    if (i < 0) return !1;
    s[i] = 1;
  }
  return !0;
}
function bh(e, t, n) {
  let r = cn(e), s = cn(t);
  if (r || s || (r = bs(e), s = bs(t), r || s))
    return r && s ? Sa(e, t, n) : !1;
  const o = Object.keys(e).length, i = Object.keys(t).length;
  if (o !== i)
    return !1;
  for (const a in e) {
    const l = e.hasOwnProperty(a), c = t.hasOwnProperty(a);
    if (l && !c || !l && c || !Gs(e[a], t[a], n))
      return !1;
  }
  return String(e) === String(t);
}
function wa(e, t, n, r) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [s, o] = n;
  if (s.has(e) || o.has(t))
    return s.get(e) === t && o.get(t) === e;
  s.set(e, t), o.set(t, e);
  const i = r(e, t, n);
  return s.delete(e), o.delete(t), i;
}
function Gs(e, t, n) {
  if (e === t) return !0;
  let r = ya(e), s = ya(t);
  return r || s ? r && s ? e.getTime() === t.getTime() : !1 : (r = ct(e), s = ct(t), r || s ? e === t : (r = Z(e), s = Z(t), r || s ? r && s ? wa(e, t, n, _h) : !1 : (r = pe(e), s = pe(t), r || s ? !r || !s ? !1 : wa(e, t, n, bh) : String(e) === String(t))));
}
const Wc = (e) => !!(e && e.__v_isRef === !0), Qo = (e) => Te(e) ? e : e == null ? "" : Z(e) || pe(e) && (e.toString === $c || !te(e.toString)) ? Wc(e) ? Qo(e.value) : JSON.stringify(e, Kc, 2) : String(e), Kc = (e, t) => Wc(t) ? Kc(e, t.value) : cn(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [r, s], o) => (n[So(r, o) + " =>"] = s, n),
    {}
  )
} : bs(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => So(n))
} : ct(t) ? So(t) : pe(t) && !Z(t) && !Hc(t) ? String(t) : t, So = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    ct(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.43
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let $e;
class zc {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && $e && ($e.active ? (this.parent = $e, this.index = ($e.scopes || ($e.scopes = [])).push(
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
      const n = $e;
      try {
        return $e = this, t();
      } finally {
        $e = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = $e, $e = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if ($e === this)
        $e = this.prevScope;
      else {
        let t = $e;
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
function xi(e) {
  return new zc(e);
}
function Ni() {
  return $e;
}
function ki(e, t = !1) {
  $e && $e.cleanups.push(e);
}
let we;
const wo = /* @__PURE__ */ new WeakSet();
class qc {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, $e && ($e.active ? $e.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, wo.has(this) && (wo.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Yc(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, va(this), Jc(this);
    const t = we, n = yt;
    we = this, yt = !0;
    try {
      return this.fn();
    } finally {
      Xc(this), we = t, yt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Fi(t);
      this.deps = this.depsTail = void 0, va(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? wo.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Zo(this) && this.run();
  }
  get dirty() {
    return Zo(this);
  }
}
let Gc = 0, gr, _r;
function Yc(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = _r, _r = e;
    return;
  }
  e.next = gr, gr = e;
}
function Mi() {
  Gc++;
}
function Di() {
  if (--Gc > 0)
    return;
  if (_r) {
    let t = _r;
    for (_r = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; gr; ) {
    let t = gr;
    for (gr = void 0; t; ) {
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
function Jc(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Xc(e) {
  let t, n = e.depsTail, r = n;
  for (; r; ) {
    const s = r.prevDep;
    r.version === -1 ? (r === n && (n = s), Fi(r), yh(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = s;
  }
  e.deps = t, e.depsTail = n;
}
function Zo(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Qc(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Qc(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ar) || (e.globalVersion = Ar, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Zo(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = we, r = yt;
  we = e, yt = !0;
  try {
    Jc(e);
    const s = e.fn(e._value);
    (t.version === 0 || Pt(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    we = n, yt = r, Xc(e), e.flags &= -3;
  }
}
function Fi(e, t = !1) {
  const { dep: n, prevSub: r, nextSub: s } = e;
  if (r && (r.nextSub = s, e.prevSub = void 0), s && (s.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
    n.computed.flags &= -5;
    for (let o = n.computed.deps; o; o = o.nextDep)
      Fi(o, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function yh(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let yt = !0;
const Zc = [];
function qt() {
  Zc.push(yt), yt = !1;
}
function Gt() {
  const e = Zc.pop();
  yt = e === void 0 ? !0 : e;
}
function va(e) {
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
let Ar = 0;
class Eh {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Ui {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!we || !yt || we === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== we)
      n = this.activeLink = new Eh(we, this), we.deps ? (n.prevDep = we.depsTail, we.depsTail.nextDep = n, we.depsTail = n) : we.deps = we.depsTail = n, eu(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const r = n.nextDep;
      r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = we.depsTail, n.nextDep = void 0, we.depsTail.nextDep = n, we.depsTail = n, we.deps === n && (we.deps = r);
    }
    return n;
  }
  trigger(t) {
    this.version++, Ar++, this.notify(t);
  }
  notify(t) {
    Mi();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Di();
    }
  }
}
function eu(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let r = t.deps; r; r = r.nextDep)
        eu(r);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const ys = /* @__PURE__ */ new WeakMap(), Rn = /* @__PURE__ */ Symbol(
  ""
), ei = /* @__PURE__ */ Symbol(
  ""
), Or = /* @__PURE__ */ Symbol(
  ""
);
function qe(e, t, n) {
  if (yt && we) {
    let r = ys.get(e);
    r || ys.set(e, r = /* @__PURE__ */ new Map());
    let s = r.get(n);
    s || (r.set(n, s = new Ui()), s.map = r, s.key = n), s.track();
  }
}
function Ut(e, t, n, r, s, o) {
  const i = ys.get(e);
  if (!i) {
    Ar++;
    return;
  }
  const a = (l) => {
    l && l.trigger();
  };
  if (Mi(), t === "clear")
    i.forEach(a);
  else {
    const l = Z(e), c = l && Bs(n);
    if (l && n === "length") {
      const u = Number(r);
      i.forEach((f, p) => {
        (p === "length" || p === Or || !ct(p) && p >= u) && a(f);
      });
    } else
      switch ((n !== void 0 || i.has(void 0)) && a(i.get(n)), c && a(i.get(Or)), t) {
        case "add":
          l ? c && a(i.get("length")) : (a(i.get(Rn)), cn(e) && a(i.get(ei)));
          break;
        case "delete":
          l || (a(i.get(Rn)), cn(e) && a(i.get(ei)));
          break;
        case "set":
          cn(e) && a(i.get(Rn));
          break;
      }
  }
  Di();
}
function Sh(e, t) {
  const n = ys.get(e);
  return n && n.get(t);
}
function Dn(e) {
  const t = /* @__PURE__ */ ue(e);
  return t === e || (qe(t, "iterate", Or), /* @__PURE__ */ lt(e)) ? t : /* @__PURE__ */ Nt(e) ? /* @__PURE__ */ It(e) ? t.map((n) => fn(pt(n))) : t.map(fn) : t.map(pt);
}
function Ys(e) {
  return qe(e = /* @__PURE__ */ ue(e), "iterate", Or), e;
}
function Rt(e, t) {
  return /* @__PURE__ */ Nt(e) ? fn(/* @__PURE__ */ It(e) ? pt(t) : t) : pt(t);
}
const wh = {
  __proto__: null,
  [Symbol.iterator]() {
    return vo(this, Symbol.iterator, (e) => Rt(this, e));
  },
  concat(...e) {
    return Dn(this).concat(
      ...e.map((t) => Z(t) ? Dn(t) : t)
    );
  },
  entries() {
    return vo(this, "entries", (e) => (e[1] = Rt(this, e[1]), e));
  },
  every(e, t) {
    return kt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return kt(
      this,
      "filter",
      e,
      t,
      (n) => n.map((r) => Rt(this, r)),
      arguments
    );
  },
  find(e, t) {
    return kt(
      this,
      "find",
      e,
      t,
      (n) => Rt(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return kt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return kt(
      this,
      "findLast",
      e,
      t,
      (n) => Rt(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return kt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return kt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Ao(this, "includes", e);
  },
  indexOf(...e) {
    return Ao(this, "indexOf", e);
  },
  join(e) {
    return Dn(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Ao(this, "lastIndexOf", e);
  },
  map(e, t) {
    return kt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return nr(this, "pop");
  },
  push(...e) {
    return nr(this, "push", e);
  },
  reduce(e, ...t) {
    return Aa(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Aa(this, "reduceRight", e, t);
  },
  shift() {
    return nr(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return kt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return nr(this, "splice", e);
  },
  toReversed() {
    return Dn(this).toReversed();
  },
  toSorted(e) {
    return Dn(this).toSorted(e);
  },
  toSpliced(...e) {
    return Dn(this).toSpliced(...e);
  },
  unshift(...e) {
    return nr(this, "unshift", e);
  },
  values() {
    return vo(this, "values", (e) => Rt(this, e));
  }
};
function vo(e, t, n) {
  const r = Ys(e), s = r[t]();
  return r !== e && !/* @__PURE__ */ lt(e) && (s._next = s.next, s.next = () => {
    const o = s._next();
    return o.done || (o.value = n(o.value)), o;
  }), s;
}
const vh = Array.prototype;
function kt(e, t, n, r, s, o) {
  const i = Ys(e), a = i !== e && !/* @__PURE__ */ lt(e), l = i[t];
  if (l !== vh[t]) {
    const f = l.apply(e, o);
    return a ? pt(f) : f;
  }
  let c = n;
  i !== e && (a ? c = function(f, p) {
    return n.call(this, Rt(e, f), p, e);
  } : n.length > 2 && (c = function(f, p) {
    return n.call(this, f, p, e);
  }));
  const u = l.call(i, c, r);
  return a && s ? s(u) : u;
}
function Aa(e, t, n, r) {
  const s = Ys(e), o = s !== e && !/* @__PURE__ */ lt(e);
  let i = n, a = !1;
  s !== e && (o ? (a = r.length === 0, i = function(c, u, f) {
    return a && (a = !1, c = Rt(e, c)), n.call(this, c, Rt(e, u), f, e);
  }) : n.length > 3 && (i = function(c, u, f) {
    return n.call(this, c, u, f, e);
  }));
  const l = s[t](i, ...r);
  return a ? Rt(e, l) : l;
}
function Ao(e, t, n) {
  const r = /* @__PURE__ */ ue(e);
  qe(r, "iterate", Or);
  const s = r[t](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ Js(n[0]) ? (n[0] = /* @__PURE__ */ ue(n[0]), r[t](...n)) : s;
}
function nr(e, t, n = []) {
  qt(), Mi();
  const r = (/* @__PURE__ */ ue(e))[t].apply(e, n);
  return Di(), Gt(), r;
}
const Ah = /* @__PURE__ */ Pi("__proto__,__v_isRef,__isVue"), tu = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ct)
);
function Oh(e) {
  ct(e) || (e = String(e));
  const t = /* @__PURE__ */ ue(this);
  return qe(t, "has", e), t.hasOwnProperty(e);
}
class nu {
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
      return r === (s ? o ? Mh : iu : o ? ou : su).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(r) ? t : void 0;
    const i = Z(t);
    if (!s) {
      let l;
      if (i && (l = wh[n]))
        return l;
      if (n === "hasOwnProperty")
        return Oh;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Ce(t) ? t : r
    );
    if ((ct(n) ? tu.has(n) : Ah(n)) || (s || qe(t, "get", n), o))
      return a;
    if (/* @__PURE__ */ Ce(a)) {
      const l = i && Bs(n) ? a : a.value;
      return s && pe(l) ? /* @__PURE__ */ Tr(l) : l;
    }
    return pe(a) ? s ? /* @__PURE__ */ Tr(a) : /* @__PURE__ */ Hr(a) : a;
  }
}
class ru extends nu {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, r, s) {
    let o = t[n];
    const i = Z(t) && Bs(n);
    if (!this._isShallow) {
      const c = /* @__PURE__ */ Nt(o);
      if (!/* @__PURE__ */ lt(r) && !/* @__PURE__ */ Nt(r) && (o = /* @__PURE__ */ ue(o), r = /* @__PURE__ */ ue(r)), !i && /* @__PURE__ */ Ce(o) && !/* @__PURE__ */ Ce(r))
        return c || (o.value = r), !0;
    }
    const a = i ? Number(n) < t.length : ge(t, n), l = Reflect.set(
      t,
      n,
      r,
      /* @__PURE__ */ Ce(t) ? t : s
    );
    return t === /* @__PURE__ */ ue(s) && l && (a ? Pt(r, o) && Ut(t, "set", n, r) : Ut(t, "add", n, r)), l;
  }
  deleteProperty(t, n) {
    const r = ge(t, n);
    t[n];
    const s = Reflect.deleteProperty(t, n);
    return s && r && Ut(t, "delete", n, void 0), s;
  }
  has(t, n) {
    const r = Reflect.has(t, n);
    return (!ct(n) || !tu.has(n)) && qe(t, "has", n), r;
  }
  ownKeys(t) {
    return qe(
      t,
      "iterate",
      Z(t) ? "length" : Rn
    ), Reflect.ownKeys(t);
  }
}
class Th extends nu {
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
const Rh = /* @__PURE__ */ new ru(), Ch = /* @__PURE__ */ new Th(), Ph = /* @__PURE__ */ new ru(!0);
const ti = (e) => e, Jr = (e) => Reflect.getPrototypeOf(e);
function Lh(e, t, n) {
  return function(...r) {
    const s = this.__v_raw, o = /* @__PURE__ */ ue(s), i = cn(o), a = e === "entries" || e === Symbol.iterator && i, l = e === "keys" && i, c = s[e](...r), u = n ? ti : t ? fn : pt;
    return !t && qe(
      o,
      "iterate",
      l ? ei : Rn
    ), ke(
      // inheriting all iterator properties
      Object.create(c),
      {
        // iterator protocol
        next() {
          const { value: f, done: p } = c.next();
          return p ? { value: f, done: p } : {
            value: a ? [u(f[0]), u(f[1])] : u(f),
            done: p
          };
        }
      }
    );
  };
}
function Xr(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Ih(e, t) {
  const n = {
    get(s) {
      const o = this.__v_raw, i = /* @__PURE__ */ ue(o), a = /* @__PURE__ */ ue(s);
      e || (Pt(s, a) && qe(i, "get", s), qe(i, "get", a));
      const { has: l } = Jr(i), c = t ? ti : e ? fn : pt;
      if (l.call(i, s))
        return c(o.get(s));
      if (l.call(i, a))
        return c(o.get(a));
      o !== i && o.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !e && qe(/* @__PURE__ */ ue(s), "iterate", Rn), s.size;
    },
    has(s) {
      const o = this.__v_raw, i = /* @__PURE__ */ ue(o), a = /* @__PURE__ */ ue(s);
      return e || (Pt(s, a) && qe(i, "has", s), qe(i, "has", a)), s === a ? o.has(s) : o.has(s) || o.has(a);
    },
    forEach(s, o) {
      const i = this, a = i.__v_raw, l = /* @__PURE__ */ ue(a), c = t ? ti : e ? fn : pt;
      return !e && qe(l, "iterate", Rn), a.forEach((u, f) => s.call(o, c(u), c(f), i));
    }
  };
  return ke(
    n,
    e ? {
      add: Xr("add"),
      set: Xr("set"),
      delete: Xr("delete"),
      clear: Xr("clear")
    } : {
      add(s) {
        const o = /* @__PURE__ */ ue(this), i = Jr(o), a = /* @__PURE__ */ ue(s), l = !t && !/* @__PURE__ */ lt(s) && !/* @__PURE__ */ Nt(s) ? a : s;
        return i.has.call(o, l) || Pt(s, l) && i.has.call(o, s) || Pt(a, l) && i.has.call(o, a) || (o.add(l), Ut(o, "add", l, l)), this;
      },
      set(s, o) {
        !t && !/* @__PURE__ */ lt(o) && !/* @__PURE__ */ Nt(o) && (o = /* @__PURE__ */ ue(o));
        const i = /* @__PURE__ */ ue(this), { has: a, get: l } = Jr(i);
        let c = a.call(i, s);
        c || (s = /* @__PURE__ */ ue(s), c = a.call(i, s));
        const u = l.call(i, s);
        return i.set(s, o), c ? Pt(o, u) && Ut(i, "set", s, o) : Ut(i, "add", s, o), this;
      },
      delete(s) {
        const o = /* @__PURE__ */ ue(this), { has: i, get: a } = Jr(o);
        let l = i.call(o, s);
        l || (s = /* @__PURE__ */ ue(s), l = i.call(o, s)), a && a.call(o, s);
        const c = o.delete(s);
        return l && Ut(o, "delete", s, void 0), c;
      },
      clear() {
        const s = /* @__PURE__ */ ue(this), o = s.size !== 0, i = s.clear();
        return o && Ut(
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
    n[s] = Lh(s, e, t);
  }), n;
}
function ji(e, t) {
  const n = Ih(e, t);
  return (r, s, o) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_raw" ? r : Reflect.get(
    ge(n, s) && s in r ? n : r,
    s,
    o
  );
}
const xh = {
  get: /* @__PURE__ */ ji(!1, !1)
}, Nh = {
  get: /* @__PURE__ */ ji(!1, !0)
}, kh = {
  get: /* @__PURE__ */ ji(!0, !1)
};
const su = /* @__PURE__ */ new WeakMap(), ou = /* @__PURE__ */ new WeakMap(), iu = /* @__PURE__ */ new WeakMap(), Mh = /* @__PURE__ */ new WeakMap();
function Dh(e) {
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
function Hr(e) {
  return /* @__PURE__ */ Nt(e) ? e : $i(
    e,
    !1,
    Rh,
    xh,
    su
  );
}
// @__NO_SIDE_EFFECTS__
function Fh(e) {
  return $i(
    e,
    !1,
    Ph,
    Nh,
    ou
  );
}
// @__NO_SIDE_EFFECTS__
function Tr(e) {
  return $i(
    e,
    !0,
    Ch,
    kh,
    iu
  );
}
function $i(e, t, n, r, s) {
  if (!pe(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const o = s.get(e);
  if (o)
    return o;
  const i = Dh(ah(e));
  if (i === 0)
    return e;
  const a = new Proxy(
    e,
    i === 2 ? r : n
  );
  return s.set(e, a), a;
}
// @__NO_SIDE_EFFECTS__
function It(e) {
  return /* @__PURE__ */ Nt(e) ? /* @__PURE__ */ It(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Nt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function lt(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Js(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function ue(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ ue(t) : e;
}
function Hi(e) {
  return !ge(e, "__v_skip") && Object.isExtensible(e) && Vc(e, "__v_skip", !0), e;
}
const pt = (e) => pe(e) ? /* @__PURE__ */ Hr(e) : e, fn = (e) => pe(e) ? /* @__PURE__ */ Tr(e) : e;
// @__NO_SIDE_EFFECTS__
function Ce(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function he(e) {
  return lu(e, !1);
}
// @__NO_SIDE_EFFECTS__
function au(e) {
  return lu(e, !0);
}
function lu(e, t) {
  return /* @__PURE__ */ Ce(e) ? e : new Uh(e, t);
}
class Uh {
  constructor(t, n) {
    this.dep = new Ui(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ ue(t), this._value = n ? t : pt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, r = this.__v_isShallow || /* @__PURE__ */ lt(t) || /* @__PURE__ */ Nt(t);
    t = r ? t : /* @__PURE__ */ ue(t), Pt(t, n) && (this._rawValue = t, this._value = r ? t : pt(t), this.dep.trigger());
  }
}
function Hy(e) {
  e.dep && e.dep.trigger();
}
function br(e) {
  return /* @__PURE__ */ Ce(e) ? e.value : e;
}
const jh = {
  get: (e, t, n) => t === "__v_raw" ? e : br(Reflect.get(e, t, n)),
  set: (e, t, n, r) => {
    const s = e[t];
    return /* @__PURE__ */ Ce(s) && !/* @__PURE__ */ Ce(n) ? (s.value = n, !0) : Reflect.set(e, t, n, r);
  }
};
function cu(e) {
  return /* @__PURE__ */ It(e) ? e : new Proxy(e, jh);
}
// @__NO_SIDE_EFFECTS__
function $h(e) {
  const t = Z(e) ? new Array(e.length) : {};
  for (const n in e)
    t[n] = uu(e, n);
  return t;
}
class Hh {
  constructor(t, n, r) {
    this._object = t, this._defaultValue = r, this.__v_isRef = !0, this._value = void 0, this._key = ct(n) ? n : String(n), this._raw = /* @__PURE__ */ ue(t);
    let s = !0, o = t;
    if (!Z(t) || ct(this._key) || !Bs(this._key))
      do
        s = !/* @__PURE__ */ Js(o) || /* @__PURE__ */ lt(o);
      while (s && (o = o.__v_raw));
    this._shallow = s;
  }
  get value() {
    let t = this._object[this._key];
    return this._shallow && (t = br(t)), this._value = t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    if (this._shallow && /* @__PURE__ */ Ce(this._raw[this._key])) {
      const n = this._object[this._key];
      if (/* @__PURE__ */ Ce(n)) {
        n.value = t;
        return;
      }
    }
    this._object[this._key] = t;
  }
  get dep() {
    return Sh(this._raw, this._key);
  }
}
class Vh {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
// @__NO_SIDE_EFFECTS__
function Vy(e, t, n) {
  return /* @__PURE__ */ Ce(e) ? e : te(e) ? new Vh(e) : pe(e) && arguments.length > 1 ? uu(e, t, n) : /* @__PURE__ */ he(e);
}
function uu(e, t, n) {
  return new Hh(e, t, n);
}
class Bh {
  constructor(t, n, r) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Ui(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ar - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = r;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    we !== this)
      return Yc(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Qc(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Wh(e, t, n = !1) {
  let r, s;
  return te(e) ? r = e : (r = e.get, s = e.set), new Bh(r, s, n);
}
const Qr = {}, Es = /* @__PURE__ */ new WeakMap();
let Sn;
function Kh(e, t = !1, n = Sn) {
  if (n) {
    let r = Es.get(n);
    r || Es.set(n, r = []), r.push(e);
  }
}
function zh(e, t, n = Ee) {
  const { immediate: r, deep: s, once: o, scheduler: i, augmentJob: a, call: l } = n, c = (g) => s ? g : /* @__PURE__ */ lt(g) || s === !1 || s === 0 ? jt(g, 1) : jt(g);
  let u, f, p, y, O = !1, A = !1;
  if (/* @__PURE__ */ Ce(e) ? (f = () => e.value, O = /* @__PURE__ */ lt(e)) : /* @__PURE__ */ It(e) ? (f = () => c(e), O = !0) : Z(e) ? (A = !0, O = e.some((g) => /* @__PURE__ */ It(g) || /* @__PURE__ */ lt(g)), f = () => e.map((g) => {
    if (/* @__PURE__ */ Ce(g))
      return g.value;
    if (/* @__PURE__ */ It(g))
      return c(g);
    if (te(g))
      return l ? l(g, 2) : g();
  })) : te(e) ? t ? f = l ? () => l(e, 2) : e : f = () => {
    if (p) {
      qt();
      try {
        p();
      } finally {
        Gt();
      }
    }
    const g = Sn;
    Sn = u;
    try {
      return l ? l(e, 3, [y]) : e(y);
    } finally {
      Sn = g;
    }
  } : f = Lt, t && s) {
    const g = f, L = s === !0 ? 1 / 0 : s;
    f = () => jt(g(), L);
  }
  const C = Ni(), S = () => {
    u.stop(), C && C.active && Li(C.effects, u);
  };
  if (o && t) {
    const g = t;
    t = (...L) => {
      const x = g(...L);
      return S(), x;
    };
  }
  let E = A ? new Array(e.length).fill(Qr) : Qr;
  const w = (g) => {
    if (!(!(u.flags & 1) || !u.dirty && !g))
      if (t) {
        const L = u.run();
        if (g || s || O || (A ? L.some((x, T) => Pt(x, E[T])) : Pt(L, E))) {
          p && p();
          const x = Sn;
          Sn = u;
          try {
            const T = [
              L,
              // pass undefined as the old value when it's changed for the first time
              E === Qr ? void 0 : A && E[0] === Qr ? [] : E,
              y
            ];
            E = L, l ? l(t, 3, T) : (
              // @ts-expect-error
              t(...T)
            );
          } finally {
            Sn = x;
          }
        }
      } else
        u.run();
  };
  return a && a(w), u = new qc(f), u.scheduler = i ? () => i(w, !1) : w, y = (g) => Kh(g, !1, u), p = u.onStop = () => {
    const g = Es.get(u);
    if (g) {
      if (l)
        l(g, 4);
      else
        for (const L of g) L();
      Es.delete(u);
    }
  }, t ? r ? w(!0) : E = u.run() : i ? i(w.bind(null, !0), !0) : u.run(), S.pause = u.pause.bind(u), S.resume = u.resume.bind(u), S.stop = S, S;
}
function jt(e, t = 1 / 0, n) {
  if (t <= 0 || !pe(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Ce(e))
    jt(e.value, t, n);
  else if (Z(e))
    for (let r = 0; r < e.length; r++)
      jt(e[r], t, n);
  else if (bs(e) || cn(e))
    e.forEach((r) => {
      jt(r, t, n);
    });
  else if (Hc(e)) {
    for (const r in e)
      jt(e[r], t, n);
    for (const r of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, r) && jt(e[r], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.43
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Vr(e, t, n, r) {
  try {
    return r ? e(...r) : e();
  } catch (s) {
    Xs(s, t, n);
  }
}
function mt(e, t, n, r) {
  if (te(e)) {
    const s = Vr(e, t, n, r);
    return s && jc(s) && s.catch((o) => {
      Xs(o, t, n);
    }), s;
  }
  if (Z(e)) {
    const s = [];
    for (let o = 0; o < e.length; o++)
      s.push(mt(e[o], t, n, r));
    return s;
  }
}
function Xs(e, t, n, r = !0) {
  const s = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: i } = t && t.appContext.config || Ee;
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
      qt(), Vr(o, null, 10, [
        e,
        l,
        c
      ]), Gt();
      return;
    }
  }
  qh(e, n, s, r, i);
}
function qh(e, t, n, r = !0, s = !1) {
  if (s)
    throw e;
  console.error(e);
}
const Ze = [];
let Tt = -1;
const qn = [];
let rn = null, Hn = 0;
const fu = /* @__PURE__ */ Promise.resolve();
let Ss = null;
function du(e) {
  const t = Ss || fu;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Gh(e) {
  let t = Tt + 1, n = Ze.length;
  for (; t < n; ) {
    const r = t + n >>> 1, s = Ze[r], o = Rr(s);
    o < e || o === e && s.flags & 2 ? t = r + 1 : n = r;
  }
  return t;
}
function Vi(e) {
  if (!(e.flags & 1)) {
    const t = Rr(e), n = Ze[Ze.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Rr(n) ? Ze.push(e) : Ze.splice(Gh(t), 0, e), e.flags |= 1, hu();
  }
}
function hu() {
  Ss || (Ss = fu.then(mu));
}
function Yh(e) {
  if (!Z(e))
    rn && e.id === -1 ? rn.splice(Hn + 1, 0, e) : e.flags & 1 || (qn.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      qn.push(e[t]);
  hu();
}
function Oa(e, t, n = Tt + 1) {
  for (; n < Ze.length; n++) {
    const r = Ze[n];
    if (r && r.flags & 2) {
      if (e && r.id !== e.uid)
        continue;
      Ze.splice(n, 1), n--, r.flags & 4 && (r.flags &= -2), r(), r.flags & 4 || (r.flags &= -2);
    }
  }
}
function pu(e) {
  if (qn.length) {
    const t = [...new Set(qn)].sort(
      (n, r) => Rr(n) - Rr(r)
    );
    if (qn.length = 0, rn) {
      for (let n = 0; n < t.length; n++)
        rn.push(t[n]);
      return;
    }
    for (rn = t, Hn = 0; Hn < rn.length; Hn++) {
      const n = rn[Hn];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    rn = null, Hn = 0;
  }
}
const Rr = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function mu(e) {
  try {
    for (Tt = 0; Tt < Ze.length; Tt++) {
      const t = Ze[Tt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Vr(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Tt < Ze.length; Tt++) {
      const t = Ze[Tt];
      t && (t.flags &= -2);
    }
    Tt = -1, Ze.length = 0, pu(), Ss = null, (Ze.length || qn.length) && mu();
  }
}
let Ke = null, gu = null;
function ws(e) {
  const t = Ke;
  return Ke = e, gu = e && e.type.__scopeId || null, t;
}
function _u(e, t = Ke, n) {
  if (!t || e._n)
    return e;
  const r = (...s) => {
    r._d && Ts(-1);
    const o = ws(t), i = Wt.length;
    let a;
    try {
      a = e(...s);
    } finally {
      for (let l = Wt.length; l > i; l--) Gi();
      ws(o), r._d && Ts(1);
    }
    return a;
  };
  return r._n = !0, r._c = !0, r._d = !0, r;
}
function By(e, t) {
  if (Ke === null)
    return e;
  const n = no(Ke), r = e.dirs || (e.dirs = []);
  for (let s = 0; s < t.length; s++) {
    let [o, i, a, l = Ee] = t[s];
    o && (te(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && jt(i), r.push({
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
function bn(e, t, n, r) {
  const s = e.dirs, o = t && t.dirs;
  for (let i = 0; i < s.length; i++) {
    const a = s[i];
    o && (a.oldValue = o[i].value);
    let l = a.dir[r];
    l && (qt(), mt(l, n, 8, [
      e.el,
      a,
      e,
      t
    ]), Gt());
  }
}
function Jh(e, t) {
  if (Ye) {
    let n = Ye.provides;
    const r = Ye.parent && Ye.parent.provides;
    r === n && (n = Ye.provides = Object.create(r)), n[e] = t;
  }
}
function Et(e, t, n = !1) {
  const r = Wr();
  if (r || Cn) {
    let s = Cn ? Cn._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
    if (s && e in s)
      return s[e];
    if (arguments.length > 1)
      return n && te(t) ? t.call(r && r.proxy) : t;
  }
}
function Xh() {
  return !!(Wr() || Cn);
}
const Qh = /* @__PURE__ */ Symbol.for("v-scx"), Zh = () => Et(Qh);
function un(e, t, n) {
  return bu(e, t, n);
}
function bu(e, t, n = Ee) {
  const { immediate: r, deep: s, flush: o, once: i } = n, a = ke({}, n), l = t && r || !t && o !== "post";
  let c;
  if (xr) {
    if (o === "sync") {
      const y = Zh();
      c = y.__watcherHandles || (y.__watcherHandles = []);
    } else if (!l) {
      const y = () => {
      };
      return y.stop = Lt, y.resume = Lt, y.pause = Lt, y;
    }
  }
  const u = Ye;
  a.call = (y, O, A) => mt(y, u, O, A);
  let f = !1;
  o === "post" ? a.scheduler = (y) => {
    Qe(y, u && u.suspense);
  } : o !== "sync" && (f = !0, a.scheduler = (y, O) => {
    O ? y() : Vi(y);
  }), a.augmentJob = (y) => {
    t && (y.flags |= 4), f && (y.flags |= 2, u && (y.id = u.uid, y.i = u));
  };
  const p = zh(e, t, a);
  return xr && (c ? c.push(p) : l && p()), p;
}
function ep(e, t, n) {
  const r = this.proxy, s = Te(e) ? e.includes(".") ? yu(r, e) : () => r[e] : e.bind(r, r);
  let o;
  te(t) ? o = t : (o = t.handler, n = t);
  const i = Kr(this), a = bu(s, o.bind(r), n);
  return i(), a;
}
function yu(e, t) {
  const n = t.split(".");
  return () => {
    let r = e;
    for (let s = 0; s < n.length && r; s++)
      r = r[n[s]];
    return r;
  };
}
const Zt = /* @__PURE__ */ new WeakMap(), Eu = /* @__PURE__ */ Symbol("_vte"), Qs = (e) => e.__isTeleport, vn = (e) => e && (e.disabled || e.disabled === ""), tp = (e) => e && (e.defer || e.defer === ""), Ta = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Ra = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, ni = (e, t) => {
  const n = e && e.to;
  return Te(n) ? t ? t(n) : null : n;
}, np = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, r, s, o, i, a, l, c) {
    const {
      mc: u,
      pc: f,
      pbc: p,
      o: { insert: y, querySelector: O, createText: A, createComment: C, parentNode: S }
    } = c, E = vn(t.props);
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
      const F = vn(T.props), I = T.target = ni(T.props, O), W = ri(I, T, A, y);
      I && (i !== "svg" && Ta(I) ? i = "svg" : i !== "mathml" && Ra(I) && (i = "mathml"), s && s.isCE && (s.ce._teleportTargets || (s.ce._teleportTargets = /* @__PURE__ */ new Set())).add(I), F || (g(T, I, W), fr(T, !1)));
    }, x = (T) => {
      const F = () => {
        if (Zt.get(T) === F) {
          if (Zt.delete(T), vn(T.props)) {
            const I = S(T.el) || n;
            g(T, I, T.anchor), fr(T, !0);
          }
          L(T);
        }
      };
      Zt.set(T, F), Qe(F, o);
    };
    if (e == null) {
      const T = t.el = A(""), F = t.anchor = A("");
      if (y(T, n, r), y(F, n, r), tp(t.props) || o && o.pendingBranch) {
        x(t);
        return;
      }
      E && (g(t, n, F), fr(t, !0)), L();
    } else {
      t.el = e.el;
      const T = t.anchor = e.anchor, F = Zt.get(e);
      if (F) {
        F.flags |= 8, Zt.delete(e), x(t);
        return;
      }
      t.targetStart = e.targetStart;
      const I = t.target = e.target, W = t.targetAnchor = e.targetAnchor, K = vn(e.props), M = K ? n : I, Y = K ? T : W;
      if (i === "svg" || Ta(I) ? i = "svg" : (i === "mathml" || Ra(I)) && (i = "mathml"), w ? (p(
        e.dynamicChildren,
        w,
        M,
        s,
        o,
        i,
        a
      ), qi(e, t, !0)) : l || f(
        e,
        t,
        M,
        Y,
        s,
        o,
        i,
        a,
        !1
      ), E)
        K ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Zr(
          t,
          n,
          T,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ae = ni(t.props, O);
        ae && (t.target = ae, Zr(
          t,
          ae,
          null,
          c,
          0
        ));
      } else K && Zr(
        t,
        I,
        W,
        c,
        1
      );
      fr(t, E);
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
      props: p
    } = e, y = vn(p), O = o || !y, A = Zt.get(e);
    if (A && (A.flags |= 8, Zt.delete(e)), f && (s(c), s(u)), o && s(l), !A && (y || f) && i & 16)
      for (let C = 0; C < a.length; C++) {
        const S = a[C];
        r(
          S,
          t,
          n,
          O,
          !!S.dynamicChildren
        );
      }
  },
  move: Zr,
  hydrate: rp
};
function Zr(e, t, n, { o: { insert: r }, m: s }, o = 2) {
  o === 0 && r(e.targetAnchor, t, n);
  const { el: i, anchor: a, shapeFlag: l, children: c, props: u } = e, f = o === 2;
  if (f && r(i, t, n), !Zt.has(e) && (!f || vn(u)) && l & 16)
    for (let p = 0; p < c.length; p++)
      s(
        c[p],
        t,
        n,
        2
      );
  f && r(a, t, n);
}
function rp(e, t, n, r, s, o, {
  o: { nextSibling: i, parentNode: a, querySelector: l, insert: c, createText: u }
}, f) {
  function p(C, S) {
    let E = S;
    for (; E; ) {
      if (E && E.nodeType === 8) {
        if (E.data === "teleport start anchor")
          t.targetStart = E;
        else if (E.data === "teleport anchor") {
          t.targetAnchor = E, C._lpa = t.targetAnchor && i(t.targetAnchor);
          break;
        }
      }
      E = i(E);
    }
  }
  function y(C, S) {
    S.anchor = f(
      i(C),
      S,
      a(C),
      n,
      r,
      s,
      o
    );
  }
  const O = t.target = ni(
    t.props,
    l
  ), A = vn(t.props);
  if (O) {
    const C = O._lpa || O.firstChild;
    t.shapeFlag & 16 && (A ? (y(e, t), p(O, C), t.targetAnchor || ri(
      O,
      t,
      u,
      c,
      // if target is the same as the main view, insert anchors before current node
      // to avoid hydrating mismatch
      a(e) === O ? e : null
    )) : (t.anchor = i(e), p(O, C), t.targetAnchor || ri(O, t, u, c), f(
      C && i(C),
      t,
      O,
      n,
      r,
      s,
      o
    ))), fr(t, A);
  } else A && t.shapeFlag & 16 && (y(e, t), t.targetStart = e, t.targetAnchor = i(e));
  return t.anchor && i(t.anchor);
}
const sp = np;
function fr(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let r, s;
    for (t ? (r = e.el, s = e.anchor) : (r = e.targetStart, s = e.targetAnchor); r && r !== s; )
      r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
    n.ut();
  }
}
function ri(e, t, n, r, s = null) {
  const o = t.targetStart = n(""), i = t.targetAnchor = n("");
  return o[Eu] = i, e && (r(o, e, s), r(i, e, s)), i;
}
const ht = /* @__PURE__ */ Symbol("_leaveCb"), rr = /* @__PURE__ */ Symbol("_enterCb");
function Su() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Wi(() => {
    e.isMounted = !0;
  }), Pu(() => {
    e.isUnmounting = !0;
  }), e;
}
const dt = [Function, Array], wu = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: dt,
  onEnter: dt,
  onAfterEnter: dt,
  onEnterCancelled: dt,
  // leave
  onBeforeLeave: dt,
  onLeave: dt,
  onAfterLeave: dt,
  onLeaveCancelled: dt,
  // appear
  onBeforeAppear: dt,
  onAppear: dt,
  onAfterAppear: dt,
  onAppearCancelled: dt
}, vu = (e) => {
  const t = e.subTree;
  return t.component ? vu(t.component) : t;
}, op = {
  name: "BaseTransition",
  props: wu,
  setup(e, { slots: t }) {
    const n = Wr(), r = Su();
    return () => {
      const s = t.default && Bi(t.default(), !0), o = s && s.length ? Au(s) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? li() : void 0
      );
      if (!o)
        return;
      const i = /* @__PURE__ */ ue(e), { mode: a } = i;
      if (r.isLeaving)
        return Oo(o);
      const l = vs(o);
      if (!l)
        return Oo(o);
      let c = Cr(
        l,
        i,
        r,
        n,
        // #11061, ensure enterHooks is fresh after clone
        (f) => c = f
      );
      l.type !== Ge && Ln(l, c);
      let u = n.subTree && vs(n.subTree);
      if (u && u.type !== Ge && !An(u, l) && vu(n).type !== Ge) {
        let f = Cr(
          u,
          i,
          r,
          n
        );
        if (Ln(u, f), a === "out-in" && l.type !== Ge)
          return r.isLeaving = !0, f.afterLeave = () => {
            r.isLeaving = !1, n.job.flags & 8 || n.update(), delete f.afterLeave, u = void 0;
          }, Oo(o);
        a === "in-out" && l.type !== Ge ? f.delayLeave = (p, y, O) => {
          const A = Ou(
            r,
            u
          );
          A[String(u.key)] = u, p[ht] = () => {
            y(), p[ht] = void 0, delete c.delayedLeave, u = void 0;
          }, c.delayedLeave = () => {
            O(), delete c.delayedLeave, u = void 0;
          };
        } : u = void 0;
      } else u && (u = void 0);
      return o;
    };
  }
};
function Au(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Ge) {
        t = n;
        break;
      }
  }
  return t;
}
const ip = op;
function Ou(e, t) {
  const { leavingVNodes: n } = e;
  let r = n.get(t.type);
  return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function Cr(e, t, n, r, s) {
  const {
    appear: o,
    mode: i,
    persisted: a = !1,
    onBeforeEnter: l,
    onEnter: c,
    onAfterEnter: u,
    onEnterCancelled: f,
    onBeforeLeave: p,
    onLeave: y,
    onAfterLeave: O,
    onLeaveCancelled: A,
    onBeforeAppear: C,
    onAppear: S,
    onAfterAppear: E,
    onAppearCancelled: w
  } = t, g = String(e.key), L = Ou(n, e), x = (I, W) => {
    I && mt(
      I,
      r,
      9,
      W
    );
  }, T = (I, W) => {
    const K = W[1];
    x(I, W), Z(I) ? I.every((M) => M.length <= 1) && K() : I.length <= 1 && K();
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
      I[ht] && I[ht](
        !0
        /* cancelled */
      );
      const K = L[g];
      K && An(e, K) && K.el[ht] && K.el[ht](), x(W, [I]);
    },
    enter(I) {
      if (L[g] === e) return;
      let W = c, K = u, M = f;
      if (!n.isMounted)
        if (o)
          W = S || c, K = E || u, M = w || f;
        else
          return;
      let Y = !1;
      I[rr] = (Re) => {
        Y || (Y = !0, Re ? x(M, [I]) : x(K, [I]), F.delayedLeave && F.delayedLeave(), I[rr] = void 0);
      };
      const ae = I[rr].bind(null, !1);
      W ? T(W, [I, ae]) : ae();
    },
    leave(I, W) {
      const K = String(e.key);
      if (I[rr] && I[rr](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return W();
      x(p, [I]);
      let M = !1;
      I[ht] = (ae) => {
        M || (M = !0, W(), ae ? x(A, [I]) : x(O, [I]), I[ht] = void 0, L[K] === e && delete L[K]);
      };
      const Y = I[ht].bind(null, !1);
      L[K] = e, y ? T(y, [I, Y]) : Y();
    },
    clone(I) {
      const W = Cr(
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
function Oo(e) {
  if (Zs(e))
    return e = dn(e), e.children = null, e;
}
function vs(e) {
  if (!Zs(e))
    return Qs(e.type) && e.children ? Au(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && te(n.default))
      return n.default();
  }
}
function Ln(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Ln(
      Qs(n.type) && vs(n) || n,
      t
    );
  } else e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function Bi(e, t = !1, n) {
  let r = [], s = 0;
  for (let o = 0; o < e.length; o++) {
    let i = e[o];
    const a = n == null ? i.key : String(n) + String(i.key != null ? i.key : o);
    i.type === We ? (i.patchFlag & 128 && s++, r = r.concat(
      Bi(i.children, t, a)
    )) : (t || i.type !== Ge) && r.push(a != null ? dn(i, { key: a }) : i);
  }
  if (s > 1)
    for (let o = 0; o < r.length; o++)
      r[o].patchFlag = -2;
  return r;
}
// @__NO_SIDE_EFFECTS__
function Qn(e, t) {
  return te(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ke({ name: e.name }, t, { setup: e })
  ) : e;
}
function Tu(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Ca(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const As = /* @__PURE__ */ new WeakMap();
function yr(e, t, n, r, s = !1) {
  if (Z(e)) {
    e.forEach(
      (A, C) => yr(
        A,
        t && (Z(t) ? t[C] : t),
        n,
        r,
        s
      )
    );
    return;
  }
  if (Gn(r) && !s) {
    r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && yr(e, t, n, r.component.subTree);
    return;
  }
  const o = r.shapeFlag & 4 ? no(r.component) : r.el, i = s ? null : o, { i: a, r: l } = e, c = t && t.r, u = a.refs === Ee ? a.refs = {} : a.refs, f = a.setupState, p = /* @__PURE__ */ ue(f), y = f === Ee ? Uc : (A) => Ca(u, A) ? !1 : ge(p, A), O = (A, C) => !(C && Ca(u, C));
  if (c != null && c !== l) {
    if (Pa(t), Te(c))
      u[c] = null, y(c) && (f[c] = null);
    else if (/* @__PURE__ */ Ce(c)) {
      const A = t;
      O(c, A.k) && (c.value = null), A.k && (u[A.k] = null);
    }
  }
  if (te(l))
    Vr(l, a, 12, [i, u]);
  else {
    const A = Te(l), C = /* @__PURE__ */ Ce(l);
    if (A || C) {
      const S = () => {
        if (e.f) {
          const E = A ? y(l) ? f[l] : u[l] : O() || !e.k ? l.value : u[e.k];
          if (s)
            Z(E) && Li(E, o);
          else if (Z(E))
            E.includes(o) || E.push(o);
          else if (A)
            u[l] = [o], y(l) && (f[l] = u[l]);
          else {
            const w = [o];
            O(l, e.k) && (l.value = w), e.k && (u[e.k] = w);
          }
        } else A ? (u[l] = i, y(l) && (f[l] = i)) : C && (O(l, e.k) && (l.value = i), e.k && (u[e.k] = i));
      };
      if (i) {
        const E = () => {
          S(), As.delete(e);
        };
        E.id = -1, As.set(e, E), Qe(E, n);
      } else
        Pa(e), S();
    }
  }
}
function Pa(e) {
  const t = As.get(e);
  t && (t.flags |= 8, As.delete(e));
}
zs().requestIdleCallback;
zs().cancelIdleCallback;
const Gn = (e) => !!e.type.__asyncLoader, Zs = (e) => e.type.__isKeepAlive;
function ap(e, t) {
  Ru(e, "a", t);
}
function lp(e, t) {
  Ru(e, "da", t);
}
function Ru(e, t, n = Ye) {
  const r = e.__wdc || (e.__wdc = () => {
    let s = n;
    for (; s; ) {
      if (s.isDeactivated)
        return;
      s = s.parent;
    }
    return e();
  });
  if (eo(t, r, n), n) {
    let s = n.parent;
    for (; s && s.parent; )
      Zs(s.parent.vnode) && cp(r, t, n, s), s = s.parent;
  }
}
function cp(e, t, n, r) {
  const s = eo(
    t,
    e,
    r,
    !0
    /* prepend */
  );
  Lu(() => {
    Li(r[t], s);
  }, n);
}
function eo(e, t, n = Ye, r = !1) {
  if (n) {
    const s = n[e] || (n[e] = []), o = t.__weh || (t.__weh = (...i) => {
      qt();
      const a = Kr(n), l = mt(t, n, e, i);
      return a(), Gt(), l;
    });
    return r ? s.unshift(o) : s.push(o), o;
  }
}
const Xt = (e) => (t, n = Ye) => {
  (!xr || e === "sp") && eo(e, (...r) => t(...r), n);
}, up = Xt("bm"), Wi = Xt("m"), fp = Xt(
  "bu"
), Cu = Xt("u"), Pu = Xt(
  "bum"
), Lu = Xt("um"), dp = Xt(
  "sp"
), hp = Xt("rtg"), pp = Xt("rtc");
function mp(e, t = Ye) {
  eo("ec", e, t);
}
const gp = "components", Iu = /* @__PURE__ */ Symbol.for("v-ndc");
function Wy(e) {
  return Te(e) ? _p(gp, e, !1) || e : e || Iu;
}
function _p(e, t, n = !0, r = !1) {
  const s = Ke || Ye;
  if (s) {
    const o = s.type;
    {
      const a = nm(
        o,
        !1
      );
      if (a && (a === t || a === et(t) || a === Ks(et(t))))
        return o;
    }
    const i = (
      // local registration
      // check instance[type] first which is resolved for options API
      La(s[e] || o[e], t) || // global registration
      La(s.appContext[e], t)
    );
    return !i && r ? o : i;
  }
}
function La(e, t) {
  return e && (e[t] || e[et(t)] || e[Ks(et(t))]);
}
function bp(e, t, n, r) {
  let s;
  const o = n, i = Z(e);
  if (i || Te(e)) {
    const a = i && /* @__PURE__ */ It(e);
    let l = !1, c = !1;
    a && (l = !/* @__PURE__ */ lt(e), c = /* @__PURE__ */ Nt(e), e = Ys(e)), s = new Array(e.length);
    for (let u = 0, f = e.length; u < f; u++)
      s[u] = t(
        l ? c ? fn(pt(e[u])) : pt(e[u]) : e[u],
        u,
        void 0,
        o
      );
  } else if (typeof e == "number") {
    s = new Array(e);
    for (let a = 0; a < e; a++)
      s[a] = t(a + 1, a, void 0, o);
  } else if (pe(e))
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
function Ky(e, t, n, r, s, o) {
  if (n == null && (n = {}), Ke.ce || Ke.parent && Gn(Ke.parent) && Ke.parent.ce) {
    const c = n, u = Object.keys(c).length > 0;
    return t !== "default" && (c.name = t), $t(), Rs(
      We,
      null,
      [Ve("slot", c, r && r())],
      u ? -2 : 64
    );
  }
  let i = e[t];
  i && i._c && (i._d = !1);
  const a = Wt.length;
  $t();
  let l;
  try {
    const c = i && xu(i(n)), u = n.key || o || // slot content array of a dynamic conditional slot may have a branch
    // key attached in the `createSlots` helper, respect that
    c && c.key;
    l = Rs(
      We,
      {
        key: (u && !ct(u) ? u : `_${t}`) + // #7256 force differentiate fallback content from actual content
        (!c && r ? "_fb" : "")
      },
      c || (r ? r() : []),
      c && e._ === 1 ? 64 : -2
    );
  } catch (c) {
    for (let u = Wt.length; u > a; u--) Gi();
    throw c;
  } finally {
    i && i._c && (i._d = !0);
  }
  return !s && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function xu(e) {
  return e.some((t) => Lr(t) ? !(t.type === Ge || t.type === We && !xu(t.children)) : !0) ? e : null;
}
const si = (e) => e ? Xu(e) ? no(e) : si(e.parent) : null, Er = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ke(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => si(e.parent),
    $root: (e) => si(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => ku(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Vi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = du.bind(e.proxy)),
    $watch: (e) => ep.bind(e)
  })
), To = (e, t) => e !== Ee && !e.__isScriptSetup && ge(e, t), yp = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: r, data: s, props: o, accessCache: i, type: a, appContext: l } = e;
    if (t[0] !== "$") {
      const p = i[t];
      if (p !== void 0)
        switch (p) {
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
        if (To(r, t))
          return i[t] = 1, r[t];
        if (s !== Ee && ge(s, t))
          return i[t] = 2, s[t];
        if (ge(o, t))
          return i[t] = 3, o[t];
        if (n !== Ee && ge(n, t))
          return i[t] = 4, n[t];
        oi && (i[t] = 0);
      }
    }
    const c = Er[t];
    let u, f;
    if (c)
      return t === "$attrs" && qe(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (u = a.__cssModules) && (u = u[t])
    )
      return u;
    if (n !== Ee && ge(n, t))
      return i[t] = 4, n[t];
    if (
      // global properties
      f = l.config.globalProperties, ge(f, t)
    )
      return f[t];
  },
  set({ _: e }, t, n) {
    const { data: r, setupState: s, ctx: o } = e;
    return To(s, t) ? (s[t] = n, !0) : r !== Ee && ge(r, t) ? (r[t] = n, !0) : ge(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: s, props: o, type: i }
  }, a) {
    let l;
    return !!(n[a] || e !== Ee && a[0] !== "$" && ge(e, a) || To(t, a) || ge(o, a) || ge(r, a) || ge(Er, a) || ge(s.config.globalProperties, a) || (l = i.__cssModules) && l[a]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ge(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Ia(e) {
  return Z(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let oi = !0;
function Ep(e) {
  const t = ku(e), n = e.proxy, r = e.ctx;
  oi = !1, t.beforeCreate && xa(t.beforeCreate, e, "bc");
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
    mounted: p,
    beforeUpdate: y,
    updated: O,
    activated: A,
    deactivated: C,
    beforeDestroy: S,
    beforeUnmount: E,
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
  if (c && Sp(c, r, null), i)
    for (const Q in i) {
      const ie = i[Q];
      te(ie) && (r[Q] = ie.bind(n));
    }
  if (s) {
    const Q = s.call(n, n);
    pe(Q) && (e.data = /* @__PURE__ */ Hr(Q));
  }
  if (oi = !0, o)
    for (const Q in o) {
      const ie = o[Q], _e = te(ie) ? ie.bind(n, n) : te(ie.get) ? ie.get.bind(n, n) : Lt, q = !te(ie) && te(ie.set) ? ie.set.bind(n) : Lt, X = Ie({
        get: _e,
        set: q
      });
      Object.defineProperty(r, Q, {
        enumerable: !0,
        configurable: !0,
        get: () => X.value,
        set: (oe) => X.value = oe
      });
    }
  if (a)
    for (const Q in a)
      Nu(a[Q], r, n, Q);
  if (l) {
    const Q = te(l) ? l.call(n) : l;
    Reflect.ownKeys(Q).forEach((ie) => {
      Jh(ie, Q[ie]);
    });
  }
  u && xa(u, e, "c");
  function ee(Q, ie) {
    Z(ie) ? ie.forEach((_e) => Q(_e.bind(n))) : ie && Q(ie.bind(n));
  }
  if (ee(up, f), ee(Wi, p), ee(fp, y), ee(Cu, O), ee(ap, A), ee(lp, C), ee(mp, F), ee(pp, x), ee(hp, T), ee(Pu, E), ee(Lu, g), ee(dp, I), Z(W))
    if (W.length) {
      const Q = e.exposed || (e.exposed = {});
      W.forEach((ie) => {
        Object.defineProperty(Q, ie, {
          get: () => n[ie],
          set: (_e) => n[ie] = _e,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  L && e.render === Lt && (e.render = L), K != null && (e.inheritAttrs = K), M && (e.components = M), Y && (e.directives = Y), I && Tu(e);
}
function Sp(e, t, n = Lt) {
  Z(e) && (e = ii(e));
  for (const r in e) {
    const s = e[r];
    let o;
    pe(s) ? "default" in s ? o = Et(
      s.from || r,
      s.default,
      !0
    ) : o = Et(s.from || r) : o = Et(s), /* @__PURE__ */ Ce(o) ? Object.defineProperty(t, r, {
      enumerable: !0,
      configurable: !0,
      get: () => o.value,
      set: (i) => o.value = i
    }) : t[r] = o;
  }
}
function xa(e, t, n) {
  mt(
    Z(e) ? e.map((r) => r.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Nu(e, t, n, r) {
  let s = r.includes(".") ? yu(n, r) : () => n[r];
  if (Te(e)) {
    const o = t[e];
    te(o) && un(s, o);
  } else if (te(e))
    un(s, e.bind(n));
  else if (pe(e))
    if (Z(e))
      e.forEach((o) => Nu(o, t, n, r));
    else {
      const o = te(e.handler) ? e.handler.bind(n) : t[e.handler];
      te(o) && un(s, o, e);
    }
}
function ku(e) {
  const t = e.type, { mixins: n, extends: r } = t, {
    mixins: s,
    optionsCache: o,
    config: { optionMergeStrategies: i }
  } = e.appContext, a = o.get(t);
  let l;
  return a ? l = a : !s.length && !n && !r ? l = t : (l = {}, s.length && s.forEach(
    (c) => Os(l, c, i, !0)
  ), Os(l, t, i)), pe(t) && o.set(t, l), l;
}
function Os(e, t, n, r = !1) {
  const { mixins: s, extends: o } = t;
  o && Os(e, o, n, !0), s && s.forEach(
    (i) => Os(e, i, n, !0)
  );
  for (const i in t)
    if (!(r && i === "expose")) {
      const a = wp[i] || n && n[i];
      e[i] = a ? a(e[i], t[i]) : t[i];
    }
  return e;
}
const wp = {
  data: Na,
  props: ka,
  emits: ka,
  // objects
  methods: dr,
  computed: dr,
  // lifecycle
  beforeCreate: Xe,
  created: Xe,
  beforeMount: Xe,
  mounted: Xe,
  beforeUpdate: Xe,
  updated: Xe,
  beforeDestroy: Xe,
  beforeUnmount: Xe,
  destroyed: Xe,
  unmounted: Xe,
  activated: Xe,
  deactivated: Xe,
  errorCaptured: Xe,
  serverPrefetch: Xe,
  // assets
  components: dr,
  directives: dr,
  // watch
  watch: Ap,
  // provide / inject
  provide: Na,
  inject: vp
};
function Na(e, t) {
  return t ? e ? function() {
    return ke(
      te(e) ? e.call(this, this) : e,
      te(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function vp(e, t) {
  return dr(ii(e), ii(t));
}
function ii(e) {
  if (Z(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Xe(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function dr(e, t) {
  return e ? ke(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ka(e, t) {
  return e ? Z(e) && Z(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ke(
    /* @__PURE__ */ Object.create(null),
    Ia(e),
    Ia(t ?? {})
  ) : t;
}
function Ap(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = ke(/* @__PURE__ */ Object.create(null), e);
  for (const r in t)
    n[r] = Xe(e[r], t[r]);
  return n;
}
function Mu() {
  return {
    app: null,
    config: {
      isNativeTag: Uc,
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
let Op = 0;
function Tp(e, t) {
  return function(r, s = null) {
    te(r) || (r = ke({}, r)), s != null && !pe(s) && (s = null);
    const o = Mu(), i = /* @__PURE__ */ new WeakSet(), a = [];
    let l = !1;
    const c = o.app = {
      _uid: Op++,
      _component: r,
      _props: s,
      _container: null,
      _context: o,
      _instance: null,
      version: sm,
      get config() {
        return o.config;
      },
      set config(u) {
      },
      use(u, ...f) {
        return i.has(u) || (u && te(u.install) ? (i.add(u), u.install(c, ...f)) : te(u) && (i.add(u), u(c, ...f))), c;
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
      mount(u, f, p) {
        if (!l) {
          const y = c._ceVNode || Ve(r, s);
          return y.appContext = o, p === !0 ? p = "svg" : p === !1 && (p = void 0), e(y, u, p), l = !0, c._container = u, u.__vue_app__ = c, no(y.component);
        }
      },
      onUnmount(u) {
        a.push(u);
      },
      unmount() {
        l && (mt(
          a,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, f) {
        return o.provides[u] = f, c;
      },
      runWithContext(u) {
        const f = Cn;
        Cn = c;
        try {
          return u();
        } finally {
          Cn = f;
        }
      }
    };
    return c;
  };
}
let Cn = null;
const Rp = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${et(t)}Modifiers`] || e[`${pn(t)}Modifiers`];
function Cp(e, t, ...n) {
  if (e.isUnmounted) return;
  const r = e.vnode.props || Ee;
  let s = n;
  const o = t.startsWith("update:"), i = o && Rp(r, t.slice(7));
  i && (i.trim && (s = n.map((u) => Te(u) ? u.trim() : u)), i.number && (s = s.map(Ii)));
  let a, l = r[a = Eo(t)] || // also try camelCase event handler (#2249)
  r[a = Eo(et(t))];
  !l && o && (l = r[a = Eo(pn(t))]), l && mt(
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
    e.emitted[a] = !0, mt(
      c,
      e,
      6,
      s
    );
  }
}
const Pp = /* @__PURE__ */ new WeakMap();
function Du(e, t, n = !1) {
  const r = n ? Pp : t.emitsCache, s = r.get(e);
  if (s !== void 0)
    return s;
  const o = e.emits;
  let i = {}, a = !1;
  if (!te(e)) {
    const l = (c) => {
      const u = Du(c, t, !0);
      u && (a = !0, ke(i, u));
    };
    !n && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !o && !a ? (pe(e) && r.set(e, null), null) : (Z(o) ? o.forEach((l) => i[l] = null) : ke(i, o), pe(e) && r.set(e, i), i);
}
function to(e, t) {
  return !e || !Hs(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ge(e, t[0].toLowerCase() + t.slice(1)) || ge(e, pn(t)) || ge(e, t));
}
function Ma(e) {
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
    data: p,
    setupState: y,
    ctx: O,
    inheritAttrs: A
  } = e, C = ws(e);
  let S, E;
  try {
    if (n.shapeFlag & 4) {
      const g = s || r, L = g;
      S = Ct(
        c.call(
          L,
          g,
          u,
          f,
          y,
          p,
          O
        )
      ), E = a;
    } else {
      const g = t;
      S = Ct(
        g.length > 1 ? g(
          f,
          { attrs: a, slots: i, emit: l }
        ) : g(
          f,
          null
        )
      ), E = t.props ? a : Lp(a);
    }
  } catch (g) {
    Wt.length = 0, Xs(g, e, 1), S = Ve(Ge);
  }
  let w = S;
  if (E && A !== !1) {
    const g = Object.keys(E), { shapeFlag: L } = w;
    g.length && L & 7 && (o && g.some(Vs) && (E = Ip(
      E,
      o
    )), w = dn(w, E, !1, !0));
  }
  if (n.dirs && (w = dn(w, null, !1, !0), w.dirs = w.dirs ? w.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const g = Qs(w.type) && vs(w) || w;
    Ln(g, n.transition);
  }
  return S = w, ws(C), S;
}
const Lp = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || Hs(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Ip = (e, t) => {
  const n = {};
  for (const r in e)
    (!Vs(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
  return n;
};
function xp(e, t, n) {
  const { props: r, children: s, component: o } = e, { props: i, children: a, patchFlag: l } = t, c = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return r ? Da(r, i, c) : !!i;
    if (l & 8) {
      const u = t.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        const p = u[f];
        if (Fu(i, r, p) && !to(c, p))
          return !0;
      }
    }
  } else
    return (s || a) && (!a || !a.$stable) ? !0 : r === i ? !1 : r ? i ? Da(r, i, c) : !0 : !!i;
  return !1;
}
function Da(e, t, n) {
  const r = Object.keys(t);
  if (r.length !== Object.keys(e).length)
    return !0;
  for (let s = 0; s < r.length; s++) {
    const o = r[s];
    if (Fu(t, e, o) && !to(n, o))
      return !0;
  }
  return !1;
}
function Fu(e, t, n) {
  const r = e[n], s = t[n];
  return n === "style" && pe(r) && pe(s) ? !Gs(r, s) : r !== s;
}
function Np({ vnode: e, parent: t, suspense: n }, r) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.suspense.vnode.el = s.el = r, e = s), s === e)
      (e = t.vnode).el = r, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = r);
}
const Uu = {}, ju = () => Object.create(Uu), $u = (e) => Object.getPrototypeOf(e) === Uu;
function kp(e, t, n, r = !1) {
  const s = {}, o = ju();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Hu(e, t, s, o);
  for (const i in e.propsOptions[0])
    i in s || (s[i] = void 0);
  n ? e.props = r ? s : /* @__PURE__ */ Fh(s) : e.type.props ? e.props = s : e.props = o, e.attrs = o;
}
function Mp(e, t, n, r) {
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
        let p = u[f];
        if (to(e.emitsOptions, p))
          continue;
        const y = t[p];
        if (l)
          if (ge(o, p))
            y !== o[p] && (o[p] = y, c = !0);
          else {
            const O = et(p);
            s[O] = ai(
              l,
              a,
              O,
              y,
              e,
              !1
            );
          }
        else
          y !== o[p] && (o[p] = y, c = !0);
      }
    }
  } else {
    Hu(e, t, s, o) && (c = !0);
    let u;
    for (const f in a)
      (!t || // for camelCase
      !ge(t, f) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = pn(f)) === f || !ge(t, u))) && (l ? n && // for camelCase
      (n[f] !== void 0 || // for kebab-case
      n[u] !== void 0) && (s[f] = ai(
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
  c && Ut(e.attrs, "set", "");
}
function Hu(e, t, n, r) {
  const [s, o] = e.propsOptions;
  let i = !1, a;
  if (t)
    for (let l in t) {
      if (mr(l))
        continue;
      const c = t[l];
      let u;
      s && ge(s, u = et(l)) ? !o || !o.includes(u) ? n[u] = c : (a || (a = {}))[u] = c : to(e.emitsOptions, l) || (!(l in r) || c !== r[l]) && (r[l] = c, i = !0);
    }
  if (o) {
    const l = /* @__PURE__ */ ue(n), c = a || Ee;
    for (let u = 0; u < o.length; u++) {
      const f = o[u];
      n[f] = ai(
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
function ai(e, t, n, r, s, o) {
  const i = e[n];
  if (i != null) {
    const a = ge(i, "default");
    if (a && r === void 0) {
      const l = i.default;
      if (i.type !== Function && !i.skipFactory && te(l)) {
        const { propsDefaults: c } = s;
        if (n in c)
          r = c[n];
        else {
          const u = Kr(s);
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
    ] && (r === "" || r === pn(n)) && (r = !0));
  }
  return r;
}
const Dp = /* @__PURE__ */ new WeakMap();
function Vu(e, t, n = !1) {
  const r = n ? Dp : t.propsCache, s = r.get(e);
  if (s)
    return s;
  const o = e.props, i = {}, a = [];
  let l = !1;
  if (!te(e)) {
    const u = (f) => {
      l = !0;
      const [p, y] = Vu(f, t, !0);
      ke(i, p), y && a.push(...y);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!o && !l)
    return pe(e) && r.set(e, On), On;
  if (Z(o))
    for (let u = 0; u < o.length; u++) {
      const f = et(o[u]);
      Fa(f) && (i[f] = Ee);
    }
  else if (o)
    for (const u in o) {
      const f = et(u);
      if (Fa(f)) {
        const p = o[u], y = i[f] = Z(p) || te(p) ? { type: p } : ke({}, p), O = y.type;
        let A = !1, C = !0;
        if (Z(O))
          for (let S = 0; S < O.length; ++S) {
            const E = O[S], w = te(E) && E.name;
            if (w === "Boolean") {
              A = !0;
              break;
            } else w === "String" && (C = !1);
          }
        else
          A = te(O) && O.name === "Boolean";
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
  return pe(e) && r.set(e, c), c;
}
function Fa(e) {
  return e[0] !== "$" && !mr(e);
}
const Ki = (e) => e === "_" || e === "_ctx" || e === "$stable", zi = (e) => Z(e) ? e.map(Ct) : [Ct(e)], Fp = (e, t, n) => {
  if (t._n)
    return t;
  const r = _u((...s) => zi(t(...s)), n);
  return r._c = !1, r;
}, Bu = (e, t, n) => {
  const r = e._ctx;
  for (const s in e) {
    if (Ki(s)) continue;
    const o = e[s];
    if (te(o))
      t[s] = Fp(s, o, r);
    else if (o != null) {
      const i = zi(o);
      t[s] = () => i;
    }
  }
}, Wu = (e, t) => {
  const n = zi(t);
  e.slots.default = () => n;
}, Ku = (e, t, n) => {
  for (const r in t)
    (n || !Ki(r)) && (e[r] = t[r]);
}, Up = (e, t, n) => {
  const r = e.slots = ju();
  if (e.vnode.shapeFlag & 32) {
    const s = t._;
    s ? (Ku(r, t, n), n && Vc(r, "_", s, !0)) : Bu(t, r);
  } else t && Wu(e, t);
}, jp = (e, t, n) => {
  const { vnode: r, slots: s } = e;
  let o = !0, i = Ee;
  if (r.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? o = !1 : Ku(s, t, n) : (o = !t.$stable, Bu(t, s)), i = t;
  } else t && (Wu(e, t), i = { default: 1 });
  if (o)
    for (const a in s)
      !Ki(a) && i[a] == null && delete s[a];
}, Qe = Wp;
function $p(e) {
  return Hp(e);
}
function Hp(e, t) {
  const n = zs();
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
    nextSibling: p,
    setScopeId: y = Lt,
    insertStaticContent: O
  } = e, A = (_, b, R, U = null, N = null, D = null, V = void 0, d = null, m = !!b.dynamicChildren) => {
    if (_ === b)
      return;
    _ && !An(_, b) && (U = Je(_), oe(_, N, D, !0), _ = null), b.patchFlag === -2 && (m = !1, b.dynamicChildren = null), b.dynamicChildren && _ && _.dynamicChildren && _.dynamicChildren.hasOnce && (b.dynamicChildren === On && (b.dynamicChildren = []), b.dynamicChildren.hasOnce = !0);
    const { type: v, ref: j, shapeFlag: H } = b;
    switch (v) {
      case Br:
        C(_, b, R, U);
        break;
      case Ge:
        S(_, b, R, U);
        break;
      case Co:
        _ == null && E(b, R, U, V);
        break;
      case We:
        M(
          _,
          b,
          R,
          U,
          N,
          D,
          V,
          d,
          m
        );
        break;
      default:
        H & 1 ? L(
          _,
          b,
          R,
          U,
          N,
          D,
          V,
          d,
          m
        ) : H & 6 ? Y(
          _,
          b,
          R,
          U,
          N,
          D,
          V,
          d,
          m
        ) : (H & 64 || H & 128) && v.process(
          _,
          b,
          R,
          U,
          N,
          D,
          V,
          d,
          m,
          se
        );
    }
    j != null && N ? yr(j, _ && _.ref, D, b || _, !b) : j == null && _ && _.ref != null && yr(_.ref, null, D, _, !0);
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
  }, S = (_, b, R, U) => {
    _ == null ? r(
      b.el = l(b.children || ""),
      R,
      U
    ) : b.el = _.el;
  }, E = (_, b, R, U) => {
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
      N = p(_), r(_, R, U), _ = N;
    r(b, R, U);
  }, g = ({ el: _, anchor: b }) => {
    let R;
    for (; _ && _ !== b; )
      R = p(_), s(_), _ = R;
    s(b);
  }, L = (_, b, R, U, N, D, V, d, m) => {
    if (b.type === "svg" ? V = "svg" : b.type === "math" && (V = "mathml"), _ == null)
      x(
        b,
        R,
        U,
        N,
        D,
        V,
        d,
        m
      );
    else {
      const v = _.el && _.el._isVueCE ? _.el : null;
      try {
        v && v._beginPatch(), I(
          _,
          b,
          N,
          D,
          V,
          d,
          m
        );
      } finally {
        v && v._endPatch();
      }
    }
  }, x = (_, b, R, U, N, D, V, d) => {
    let m, v;
    const { props: j, shapeFlag: H, transition: $, dirs: z } = _;
    if (m = _.el = i(
      _.type,
      D,
      j && j.is,
      j
    ), H & 8 ? u(m, _.children) : H & 16 && F(
      _.children,
      m,
      null,
      U,
      N,
      Ro(_, D),
      V,
      d
    ), z && bn(_, null, U, "created"), T(m, _, _.scopeId, V, U), j) {
      for (const P in j)
        P !== "value" && !mr(P) && o(m, P, null, j[P], D, U);
      "value" in j && o(m, "value", null, j.value, D), (v = j.onVnodeBeforeMount) && wt(v, U, _);
    }
    z && bn(_, null, U, "beforeMount");
    const J = Vp(N, $);
    J && $.beforeEnter(m), r(m, b, R), ((v = j && j.onVnodeMounted) || J || z) && Qe(() => {
      try {
        v && wt(v, U, _), J && $.enter(m), z && bn(_, null, U, "mounted");
      } finally {
      }
    }, N);
  }, T = (_, b, R, U, N) => {
    if (R && y(_, R), U)
      for (let D = 0; D < U.length; D++)
        y(_, U[D]);
    if (N) {
      let D = N.subTree;
      if (b === D || Gu(D.type) && (D.ssContent === b || D.ssFallback === b)) {
        const V = N.vnode;
        T(
          _,
          V,
          V.scopeId,
          V.slotScopeIds,
          N.parent
        );
      }
    }
  }, F = (_, b, R, U, N, D, V, d, m = 0) => {
    for (let v = m; v < _.length; v++) {
      const j = _[v] = d ? Ft(_[v]) : Ct(_[v]);
      A(
        null,
        j,
        b,
        R,
        U,
        N,
        D,
        V,
        d
      );
    }
  }, I = (_, b, R, U, N, D, V) => {
    const d = b.el = _.el;
    let { patchFlag: m, dynamicChildren: v, dirs: j } = b;
    m |= _.patchFlag & 16;
    const H = _.props || Ee, $ = b.props || Ee;
    let z;
    if (R && yn(R, !1), (z = $.onVnodeBeforeUpdate) && wt(z, R, b, _), j && bn(b, _, R, "beforeUpdate"), R && yn(R, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    v && (!_.dynamicChildren || _.dynamicChildren.length !== v.length) && (m = 0, V = !1, v = null), (H.innerHTML && $.innerHTML == null || H.textContent && $.textContent == null) && u(d, ""), v ? W(
      _.dynamicChildren,
      v,
      d,
      R,
      U,
      Ro(b, N),
      D
    ) : V || ie(
      _,
      b,
      d,
      null,
      R,
      U,
      Ro(b, N),
      D,
      !1
    ), m > 0) {
      if (m & 16)
        K(d, H, $, R, N);
      else if (m & 2 && H.class !== $.class && o(d, "class", null, $.class, N), m & 4 && o(d, "style", H.style, $.style, N), m & 8) {
        const J = b.dynamicProps;
        for (let P = 0; P < J.length; P++) {
          const k = J[P], ne = H[k], re = $[k];
          (re !== ne || k === "value") && o(d, k, ne, re, N, R);
        }
      }
      m & 1 && _.children !== b.children && u(d, b.children);
    } else !V && v == null && K(d, H, $, R, N);
    ((z = $.onVnodeUpdated) || j) && Qe(() => {
      z && wt(z, R, b, _), j && bn(b, _, R, "updated");
    }, U);
  }, W = (_, b, R, U, N, D, V) => {
    for (let d = 0; d < b.length; d++) {
      const m = _[d], v = b[d], j = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        m.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (m.type === We || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !An(m, v) || // - In the case of a component, it could contain anything.
        m.shapeFlag & 198) ? f(m.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          R
        )
      );
      A(
        m,
        v,
        j,
        null,
        U,
        N,
        D,
        V,
        !0
      );
    }
  }, K = (_, b, R, U, N) => {
    if (b !== R) {
      if (b !== Ee)
        for (const D in b)
          !mr(D) && !(D in R) && o(
            _,
            D,
            b[D],
            null,
            N,
            U
          );
      for (const D in R) {
        if (mr(D)) continue;
        const V = R[D], d = b[D];
        V !== d && D !== "value" && o(_, D, d, V, N, U);
      }
      "value" in R && o(_, "value", b.value, R.value, N);
    }
  }, M = (_, b, R, U, N, D, V, d, m) => {
    const v = b.el = _ ? _.el : a(""), j = b.anchor = _ ? _.anchor : a("");
    let { patchFlag: H, dynamicChildren: $, slotScopeIds: z } = b;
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
      V,
      d,
      m
    )) : H > 0 && H & 64 && $ && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    _.dynamicChildren && _.dynamicChildren.length === $.length ? (W(
      _.dynamicChildren,
      $,
      R,
      N,
      D,
      V,
      d
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (b.key != null || N && b === N.subTree) && qi(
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
      V,
      d,
      m
    );
  }, Y = (_, b, R, U, N, D, V, d, m) => {
    b.slotScopeIds = d, _ == null ? b.shapeFlag & 512 ? N.ctx.activate(
      b,
      R,
      U,
      V,
      m
    ) : ae(
      b,
      R,
      U,
      N,
      D,
      V,
      m
    ) : Re(_, b, m);
  }, ae = (_, b, R, U, N, D, V) => {
    const d = _.component = Xp(
      _,
      U,
      N
    );
    if (Zs(_) && (d.ctx.renderer = se), Qp(d, !1, V), d.asyncDep) {
      if (N && N.registerDep(d, ee, V), !_.el) {
        const m = d.subTree = Ve(Ge);
        S(null, m, b, R), _.placeholder = m.el;
      }
    } else
      ee(
        d,
        _,
        b,
        R,
        N,
        D,
        V
      );
  }, Re = (_, b, R) => {
    const U = b.component = _.component;
    if (xp(_, b, R))
      if (U.asyncDep && !U.asyncResolved) {
        b.el = _.el, Q(U, b, R);
        return;
      } else
        U.next = b, U.update();
    else
      b.el = _.el, U.vnode = b;
  }, ee = (_, b, R, U, N, D, V) => {
    const d = () => {
      if (_.isMounted) {
        let { next: H, bu: $, u: z, parent: J, vnode: P } = _;
        {
          const ut = zu(_);
          if (ut) {
            H && (H.el = P.el, Q(_, H, V)), ut.asyncDep.then(() => {
              Qe(() => {
                _.isUnmounted || v();
              }, N);
            });
            return;
          }
        }
        let k = H, ne;
        yn(_, !1), H ? (H.el = P.el, Q(_, H, V)) : H = P, $ && us($), (ne = H.props && H.props.onVnodeBeforeUpdate) && wt(ne, J, H, P), yn(_, !0);
        const re = Ma(_), Ue = _.subTree;
        _.subTree = re, A(
          Ue,
          re,
          // parent may have changed if it's in a teleport
          f(Ue.el),
          // anchor may have changed if it's in a fragment
          Je(Ue),
          _,
          N,
          D
        ), H.el = re.el, k === null && Np(_, re.el), z && Qe(z, N), (ne = H.props && H.props.onVnodeUpdated) && Qe(
          () => wt(ne, J, H, P),
          N
        );
      } else {
        let H;
        const { el: $, props: z } = b, { bm: J, m: P, parent: k, root: ne, type: re } = _, Ue = Gn(b);
        yn(_, !1), J && us(J), !Ue && (H = z && z.onVnodeBeforeMount) && wt(H, k, b), yn(_, !0);
        {
          ne.ce && ne.ce._hasShadowRoot() && ne.ce._injectChildStyle(
            re,
            _.parent ? _.parent.type : void 0
          );
          const ut = _.subTree = Ma(_);
          A(
            null,
            ut,
            R,
            U,
            _,
            N,
            D
          ), b.el = ut.el;
        }
        if (P && Qe(P, N), !Ue && (H = z && z.onVnodeMounted)) {
          const ut = b;
          Qe(
            () => wt(H, k, ut),
            N
          );
        }
        (b.shapeFlag & 256 || k && Gn(k.vnode) && k.vnode.shapeFlag & 256) && _.a && Qe(_.a, N), _.isMounted = !0, b = R = U = null;
      }
    };
    _.scope.on();
    const m = _.effect = new qc(d);
    _.scope.off();
    const v = _.update = m.run.bind(m), j = _.job = m.runIfDirty.bind(m);
    j.i = _, j.id = _.uid, m.scheduler = () => Vi(j), yn(_, !0), v();
  }, Q = (_, b, R) => {
    b.component = _;
    const U = _.vnode.props;
    _.vnode = b, _.next = null, Mp(_, b.props, U, R), jp(_, b.children, R), qt(), Oa(_), Gt();
  }, ie = (_, b, R, U, N, D, V, d, m = !1) => {
    const v = _ && _.children, j = _ ? _.shapeFlag : 0, H = b.children, { patchFlag: $, shapeFlag: z } = b;
    if ($ > 0) {
      if ($ & 128) {
        q(
          v,
          H,
          R,
          U,
          N,
          D,
          V,
          d,
          m
        );
        return;
      } else if ($ & 256) {
        _e(
          v,
          H,
          R,
          U,
          N,
          D,
          V,
          d,
          m
        );
        return;
      }
    }
    z & 8 ? (j & 16 && De(v, N, D), H !== v && u(R, H)) : j & 16 ? z & 16 ? q(
      v,
      H,
      R,
      U,
      N,
      D,
      V,
      d,
      m
    ) : De(v, N, D, !0) : (j & 8 && u(R, ""), z & 16 && F(
      H,
      R,
      U,
      N,
      D,
      V,
      d,
      m
    ));
  }, _e = (_, b, R, U, N, D, V, d, m) => {
    _ = _ || On, b = b || On;
    const v = _.length, j = b.length, H = Math.min(v, j);
    let $;
    for ($ = 0; $ < H; $++) {
      const z = b[$] = m ? Ft(b[$]) : Ct(b[$]);
      A(
        _[$],
        z,
        R,
        null,
        N,
        D,
        V,
        d,
        m
      );
    }
    v > j ? De(
      _,
      N,
      D,
      !0,
      !1,
      H
    ) : F(
      b,
      R,
      U,
      N,
      D,
      V,
      d,
      m,
      H
    );
  }, q = (_, b, R, U, N, D, V, d, m) => {
    let v = 0;
    const j = b.length;
    let H = _.length - 1, $ = j - 1;
    for (; v <= H && v <= $; ) {
      const z = _[v], J = b[v] = m ? Ft(b[v]) : Ct(b[v]);
      if (An(z, J))
        A(
          z,
          J,
          R,
          null,
          N,
          D,
          V,
          d,
          m
        );
      else
        break;
      v++;
    }
    for (; v <= H && v <= $; ) {
      const z = _[H], J = b[$] = m ? Ft(b[$]) : Ct(b[$]);
      if (An(z, J))
        A(
          z,
          J,
          R,
          null,
          N,
          D,
          V,
          d,
          m
        );
      else
        break;
      H--, $--;
    }
    if (v > H) {
      if (v <= $) {
        const z = $ + 1, J = z < j ? b[z].el : U;
        for (; v <= $; )
          A(
            null,
            b[v] = m ? Ft(b[v]) : Ct(b[v]),
            R,
            J,
            N,
            D,
            V,
            d,
            m
          ), v++;
      }
    } else if (v > $)
      for (; v <= H; )
        oe(_[v], N, D, !0), v++;
    else {
      const z = v, J = v, P = /* @__PURE__ */ new Map();
      for (v = J; v <= $; v++) {
        const ot = b[v] = m ? Ft(b[v]) : Ct(b[v]);
        ot.key != null && P.set(ot.key, v);
      }
      let k, ne = 0;
      const re = $ - J + 1;
      let Ue = !1, ut = 0;
      const ft = new Array(re);
      for (v = 0; v < re; v++) ft[v] = 0;
      for (v = z; v <= H; v++) {
        const ot = _[v];
        if (ne >= re) {
          oe(ot, N, D, !0);
          continue;
        }
        let St;
        if (ot.key != null)
          St = P.get(ot.key);
        else
          for (k = J; k <= $; k++)
            if (ft[k - J] === 0 && An(ot, b[k])) {
              St = k;
              break;
            }
        St === void 0 ? oe(ot, N, D, !0) : (ft[St - J] = v + 1, St >= ut ? ut = St : Ue = !0, A(
          ot,
          b[St],
          R,
          null,
          N,
          D,
          V,
          d,
          m
        ), ne++);
      }
      const Yr = Ue ? Bp(ft) : On;
      for (k = Yr.length - 1, v = re - 1; v >= 0; v--) {
        const ot = J + v, St = b[ot], _a = b[ot + 1], ba = ot + 1 < j ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          _a.el || qu(_a)
        ) : U;
        ft[v] === 0 ? A(
          null,
          St,
          R,
          ba,
          N,
          D,
          V,
          d,
          m
        ) : Ue && (k < 0 || v !== Yr[k] ? X(St, R, ba, 2) : k--);
      }
    }
  }, X = (_, b, R, U, N = null) => {
    const { el: D, type: V, transition: d, children: m, shapeFlag: v } = _;
    if (v & 6) {
      X(_.component.subTree, b, R, U);
      return;
    }
    if (v & 128) {
      _.suspense.move(b, R, U);
      return;
    }
    if (v & 64) {
      V.move(_, b, R, se);
      return;
    }
    if (V === We) {
      r(D, b, R);
      for (let H = 0; H < m.length; H++)
        X(m[H], b, R, U);
      r(_.anchor, b, R);
      return;
    }
    if (V === Co) {
      w(_, b, R);
      return;
    }
    if (U !== 2 && v & 1 && d)
      if (U === 0)
        d.persisted && !D[ht] ? r(D, b, R) : (d.beforeEnter(D), r(D, b, R), Qe(() => d.enter(D), N));
      else {
        const { leave: H, delayLeave: $, afterLeave: z } = d, J = () => {
          _.ctx.isUnmounted ? s(D) : r(D, b, R);
        }, P = () => {
          const k = D._isLeaving || !!D[ht];
          D._isLeaving && D[ht](
            !0
            /* cancelled */
          ), d.persisted && !k ? J() : H(D, () => {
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
      props: V,
      ref: d,
      children: m,
      dynamicChildren: v,
      shapeFlag: j,
      patchFlag: H,
      dirs: $,
      cacheIndex: z,
      memo: J
    } = _;
    if ((H === -2 || v && v.hasOnce) && (N = !1), d != null && (qt(), yr(d, null, R, _, !0), Gt()), z != null && (!_.ctx || _.ctx === b) && (b.renderCache[z] = void 0), j & 256) {
      b.ctx.deactivate(_);
      return;
    }
    const P = j & 1 && $, k = !Gn(_);
    let ne;
    if (k && (ne = V && V.onVnodeBeforeUnmount) && wt(ne, b, _), j & 6)
      Me(_.component, R, U);
    else {
      if (j & 128) {
        _.suspense.unmount(R, U);
        return;
      }
      P && bn(_, null, b, "beforeUnmount"), j & 64 ? _.type.remove(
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
      (D !== We || H > 0 && H & 64) ? De(
        v,
        b,
        R,
        !1,
        !0
      ) : (D === We && H & 384 || !N && j & 16) && De(m, b, R), U && ce(_);
    }
    const re = J != null && z == null;
    (k && (ne = V && V.onVnodeUnmounted) || P || re) && Qe(() => {
      ne && wt(ne, b, _), P && bn(_, null, b, "unmounted"), re && (_.el = null);
    }, R);
  }, ce = (_) => {
    const { type: b, el: R, anchor: U, transition: N } = _;
    if (b === We) {
      le(R, U);
      return;
    }
    if (b === Co) {
      g(_), N && !N.persisted && N.afterLeave && N.afterLeave();
      return;
    }
    const D = () => {
      s(R), N && !N.persisted && N.afterLeave && N.afterLeave();
    };
    if (_.shapeFlag & 1 && N && !N.persisted) {
      const { leave: V, delayLeave: d } = N, m = () => V(R, D);
      d ? d(_.el, D, m) : m();
    } else
      D();
  }, le = (_, b) => {
    let R;
    for (; _ !== b; )
      R = p(_), s(_), _ = R;
    s(b);
  }, Me = (_, b, R) => {
    const { bum: U, scope: N, job: D, subTree: V, um: d, m, a: v } = _;
    Ua(m), Ua(v), U && us(U), N.stop(), D ? (D.flags |= 8, oe(V, _, b, R)) : _.vnode.el && V && (V.transition = _.vnode.transition, oe(V, _, b, R)), d && Qe(d, b), Qe(() => {
      _.isUnmounted = !0;
    }, b);
  }, De = (_, b, R, U = !1, N = !1, D = 0) => {
    for (let V = D; V < _.length; V++)
      oe(_[V], b, R, U, N);
  }, Je = (_) => {
    if (_.shapeFlag & 6)
      return Je(_.component.subTree);
    if (_.shapeFlag & 128)
      return _.suspense.next();
    const b = p(_.anchor || _.el), R = b && b[Eu];
    return R ? p(R) : b;
  };
  let rt = !1;
  const st = (_, b, R) => {
    let U;
    _ == null ? b._vnode && (oe(b._vnode, null, null, !0), U = b._vnode.component) : A(
      b._vnode || null,
      _,
      b,
      null,
      null,
      null,
      R
    ), b._vnode = _, rt || (rt = !0, Oa(U), pu(), rt = !1);
  }, se = {
    p: A,
    um: oe,
    m: X,
    r: ce,
    mt: ae,
    mc: F,
    pc: ie,
    pbc: W,
    n: Je,
    o: e
  };
  return {
    render: st,
    hydrate: void 0,
    createApp: Tp(st)
  };
}
function Ro({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function yn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Vp(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function qi(e, t, n = !1) {
  const r = e.children, s = t.children;
  if (Z(r) && Z(s))
    for (let o = 0; o < r.length; o++) {
      const i = r[o];
      let a = s[o];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = s[o] = Ft(s[o]), a.el = i.el), !n && a.patchFlag !== -2 && qi(i, a)), a.type === Br && (a.patchFlag === -1 && (a = s[o] = Ft(a)), a.el = i.el), a.type === Ge && !a.el && (a.el = i.el);
    }
}
function Bp(e) {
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
function zu(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : zu(t);
}
function Ua(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function qu(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? qu(t.subTree) : null;
}
const Gu = (e) => e.__isSuspense;
function Wp(e, t) {
  t && t.pendingBranch ? Z(e) ? t.effects.push(...e) : t.effects.push(e) : Yh(e);
}
const We = /* @__PURE__ */ Symbol.for("v-fgt"), Br = /* @__PURE__ */ Symbol.for("v-txt"), Ge = /* @__PURE__ */ Symbol.for("v-cmt"), Co = /* @__PURE__ */ Symbol.for("v-stc"), Wt = [];
let at = null;
function $t(e = !1) {
  Wt.push(at = e ? null : []);
}
function Gi() {
  Wt.pop(), at = Wt[Wt.length - 1] || null;
}
let Pr = 1;
function Ts(e, t = !1) {
  Pr += e, e < 0 && at && t && (at.hasOnce = !0);
}
function Yu(e) {
  return e.dynamicChildren = Pr > 0 ? at || On : null, Gi(), Pr > 0 && at && at.push(e), e;
}
function hr(e, t, n, r, s, o) {
  return Yu(
    _t(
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
function Rs(e, t, n, r, s) {
  return Yu(
    Ve(
      e,
      t,
      n,
      r,
      s,
      !0
    )
  );
}
function Lr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function An(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ju = ({ key: e }) => e ?? null, fs = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Te(e) || /* @__PURE__ */ Ce(e) || te(e) ? { i: Ke, r: e, k: t, f: !!n } : e : null);
function _t(e, t = null, n = null, r = 0, s = null, o = e === We ? 0 : 1, i = !1, a = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ju(t),
    ref: t && fs(t),
    scopeId: gu,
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
    ctx: Ke
  };
  return a ? (Cs(l, n), o & 128 && e.normalize(l)) : n && (l.shapeFlag |= Te(n) ? 8 : 16), Pr > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  at && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && at.push(l), l;
}
const Ve = Kp;
function Kp(e, t = null, n = null, r = 0, s = null, o = !1) {
  if ((!e || e === Iu) && (e = Ge), Lr(e)) {
    const a = dn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Cs(a, n), Pr > 0 && !o && at && (a.shapeFlag & 6 ? at[at.indexOf(e)] = a : at.push(a)), a.patchFlag = -2, a;
  }
  if (rm(e) && (e = e.__vccOpts), t) {
    t = zp(t);
    let { class: a, style: l } = t;
    a && !Te(a) && (t.class = an(a)), pe(l) && (/* @__PURE__ */ Js(l) && !Z(l) && (l = ke({}, l)), t.style = qs(l));
  }
  const i = Te(e) ? 1 : Gu(e) ? 128 : Qs(e) ? 64 : pe(e) ? 4 : te(e) ? 2 : 0;
  return _t(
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
function zp(e) {
  return e ? /* @__PURE__ */ Js(e) || $u(e) ? ke({}, e) : e : null;
}
function dn(e, t, n = !1, r = !1) {
  const { props: s, ref: o, patchFlag: i, children: a, transition: l } = e, c = t ? Gp(s || {}, t) : s, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Ju(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && o ? Z(o) ? o.concat(fs(t)) : [o, fs(t)] : fs(t)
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
    patchFlag: t && e.type !== We ? i === -1 ? 16 : i | 16 : i,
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
    ssContent: e.ssContent && dn(e.ssContent),
    ssFallback: e.ssFallback && dn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return l && r && Ln(
    u,
    l.clone(u)
  ), u;
}
function qp(e = " ", t = 0) {
  return Ve(Br, null, e, t);
}
function li(e = "", t = !1) {
  return t ? ($t(), Rs(Ge, null, e)) : Ve(Ge, null, e);
}
function Ct(e) {
  return e == null || typeof e == "boolean" ? Ve(Ge) : Z(e) ? Ve(
    We,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Lr(e) ? Ft(e) : Ve(Br, null, String(e));
}
function Ft(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : dn(e);
}
function Cs(e, t) {
  let n = 0;
  const { shapeFlag: r } = e;
  if (t == null)
    t = null;
  else if (Z(t))
    n = 16;
  else if (typeof t == "object")
    if (r & 65) {
      const s = t.default;
      s && (s._c && (s._d = !1), Cs(e, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = t._;
      !s && !$u(t) ? t._ctx = Ke : s === 3 && Ke && (Ke.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (te(t)) {
    if (r & 65) {
      Cs(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Ke }, n = 32;
  } else
    t = String(t), r & 64 ? (n = 16, t = [qp(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function Gp(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    for (const s in r)
      if (s === "class")
        t.class !== r.class && (t.class = an([t.class, r.class]));
      else if (s === "style")
        t.style = qs([t.style, r.style]);
      else if (Hs(s)) {
        const o = t[s], i = r[s];
        i && o !== i && !(Z(o) && o.includes(i)) ? t[s] = o ? [].concat(o, i) : i : i == null && o == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !Vs(s) && (t[s] = i);
      } else s !== "" && (t[s] = r[s]);
  }
  return t;
}
function wt(e, t, n, r = null) {
  mt(e, t, 7, [
    n,
    r
  ]);
}
const Yp = Mu();
let Jp = 0;
function Xp(e, t, n) {
  const r = e.type, s = (t ? t.appContext : e.appContext) || Yp, o = {
    uid: Jp++,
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
    scope: new zc(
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
    propsOptions: Vu(r, s),
    emitsOptions: Du(r, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ee,
    // inheritAttrs
    inheritAttrs: r.inheritAttrs,
    // state
    ctx: Ee,
    data: Ee,
    props: Ee,
    attrs: Ee,
    slots: Ee,
    refs: Ee,
    setupState: Ee,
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
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = Cp.bind(null, o), e.ce && e.ce(o), o;
}
let Ye = null;
const Wr = () => Ye || Ke;
let Ps, Ir;
{
  const e = zs(), t = (n, r) => {
    let s;
    return (s = e[n]) || (s = e[n] = []), s.push(r), (o) => {
      s.length > 1 ? s.forEach((i) => i(o)) : s[0](o);
    };
  };
  Ps = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ye = n
  ), Ir = t(
    "__VUE_SSR_SETTERS__",
    (n) => xr = n
  );
}
const Kr = (e) => {
  const t = Ye;
  return Ps(e), e.scope.on(), () => {
    e.scope.off(), Ps(t);
  };
}, ja = () => {
  Ye && Ye.scope.off(), Ps(null);
};
function Xu(e) {
  return e.vnode.shapeFlag & 4;
}
let xr = !1;
function Qp(e, t = !1, n = !1) {
  t && Ir(t);
  const { props: r, children: s } = e.vnode, o = Xu(e);
  kp(e, r, o, t), Up(e, s, n || t);
  const i = o ? Zp(e, t) : void 0;
  return t && Ir(!1), i;
}
function Zp(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, yp);
  const { setup: r } = n;
  if (r) {
    qt();
    const s = e.setupContext = r.length > 1 ? tm(e) : null, o = Kr(e), i = Vr(
      r,
      e,
      0,
      [
        e.props,
        s
      ]
    ), a = jc(i);
    if (Gt(), o(), (a || e.sp) && !Gn(e) && Tu(e), a) {
      if (i.then(ja, ja), t)
        return i.then((l) => {
          Ir(!0);
          try {
            $a(e, l, t);
          } finally {
            Ir(!1);
          }
        }).catch((l) => {
          Xs(l, e, 0);
        });
      e.asyncDep = i;
    } else
      $a(e, i);
  } else
    Qu(e);
}
function $a(e, t, n) {
  te(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : pe(t) && (e.setupState = cu(t)), Qu(e);
}
function Qu(e, t, n) {
  const r = e.type;
  e.render || (e.render = r.render || Lt);
  {
    const s = Kr(e);
    qt();
    try {
      Ep(e);
    } finally {
      Gt(), s();
    }
  }
}
const em = {
  get(e, t) {
    return qe(e, "get", ""), e[t];
  }
};
function tm(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, em),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function no(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(cu(Hi(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Er)
        return Er[n](e);
    },
    has(t, n) {
      return n in t || n in Er;
    }
  })) : e.proxy;
}
function nm(e, t = !0) {
  return te(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function rm(e) {
  return te(e) && "__vccOpts" in e;
}
const Ie = (e, t) => /* @__PURE__ */ Wh(e, t, xr);
function Kt(e, t, n) {
  try {
    Ts(-1);
    const r = arguments.length;
    return r === 2 ? pe(t) && !Z(t) ? Lr(t) ? Ve(e, null, [t]) : Ve(e, t) : Ve(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && Lr(n) && (n = [n]), Ve(e, t, n));
  } finally {
    Ts(1);
  }
}
const sm = "3.5.43";
/**
* @vue/runtime-dom v3.5.43
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ci;
const Ha = typeof window < "u" && window.trustedTypes;
if (Ha)
  try {
    ci = /* @__PURE__ */ Ha.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Zu = ci ? (e) => ci.createHTML(e) : (e) => e, om = "http://www.w3.org/2000/svg", im = "http://www.w3.org/1998/Math/MathML", Dt = typeof document < "u" ? document : null, Va = Dt && /* @__PURE__ */ Dt.createElement("template"), am = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, r) => {
    const s = t === "svg" ? Dt.createElementNS(om, e) : t === "mathml" ? Dt.createElementNS(im, e) : n ? Dt.createElement(e, { is: n }) : Dt.createElement(e);
    return e === "select" && r && r.multiple != null && s.setAttribute("multiple", r.multiple), s;
  },
  createText: (e) => Dt.createTextNode(e),
  createComment: (e) => Dt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Dt.querySelector(e),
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
      Va.innerHTML = Zu(
        r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e
      );
      const a = Va.content;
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
}, Qt = "transition", sr = "animation", Jn = /* @__PURE__ */ Symbol("_vtc"), ef = {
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
}, tf = /* @__PURE__ */ ke(
  {},
  wu,
  ef
), lm = (e) => (e.displayName = "Transition", e.props = tf, e), zy = /* @__PURE__ */ lm(
  (e, { slots: t }) => Kt(ip, nf(e), t)
), En = (e, t = []) => {
  Z(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Ba = (e) => e ? Z(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function nf(e) {
  const t = {};
  for (const M in e)
    M in ef || (t[M] = e[M]);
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
    leaveActiveClass: p = `${n}-leave-active`,
    leaveToClass: y = `${n}-leave-to`
  } = e, O = cm(s), A = O && O[0], C = O && O[1], {
    onBeforeEnter: S,
    onEnter: E,
    onEnterCancelled: w,
    onLeave: g,
    onLeaveCancelled: L,
    onBeforeAppear: x = S,
    onAppear: T = E,
    onAppearCancelled: F = w
  } = t, I = (M, Y, ae, Re) => {
    M._enterCancelled = Re, en(M, Y ? u : a), en(M, Y ? c : i), ae && ae();
  }, W = (M, Y) => {
    M._isLeaving = !1, en(M, f), en(M, y), en(M, p), Y && Y();
  }, K = (M) => (Y, ae) => {
    const Re = M ? T : E, ee = () => I(Y, M, ae);
    En(Re, [Y, ee]), Wa(() => {
      en(Y, M ? l : o), Ot(Y, M ? u : a), Ba(Re) || Ka(Y, r, A, ee);
    });
  };
  return ke(t, {
    onBeforeEnter(M) {
      En(S, [M]), Ot(M, o), Ot(M, i);
    },
    onBeforeAppear(M) {
      En(x, [M]), Ot(M, l), Ot(M, c);
    },
    onEnter: K(!1),
    onAppear: K(!0),
    onLeave(M, Y) {
      M._isLeaving = !0;
      const ae = () => W(M, Y);
      Ot(M, f), M._enterCancelled ? (Ot(M, p), ui(M)) : (ui(M), Ot(M, p)), Wa(() => {
        M._isLeaving && (en(M, f), Ot(M, y), Ba(g) || Ka(M, r, C, ae));
      }), En(g, [M, ae]);
    },
    onEnterCancelled(M) {
      I(M, !1, void 0, !0), En(w, [M]);
    },
    onAppearCancelled(M) {
      I(M, !0, void 0, !0), En(F, [M]);
    },
    onLeaveCancelled(M) {
      W(M), En(L, [M]);
    }
  });
}
function cm(e) {
  if (e == null)
    return null;
  if (pe(e))
    return [Po(e.enter), Po(e.leave)];
  {
    const t = Po(e);
    return [t, t];
  }
}
function Po(e) {
  return uh(e);
}
function Ot(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Jn] || (e[Jn] = /* @__PURE__ */ new Set())).add(t);
}
function en(e, t) {
  t.split(/\s+/).forEach((r) => r && e.classList.remove(r));
  const n = e[Jn];
  n && (n.delete(t), n.size || (e[Jn] = void 0));
}
function Wa(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let um = 0;
function Ka(e, t, n, r) {
  const s = e._endId = ++um, o = () => {
    s === e._endId && r();
  };
  if (n != null)
    return setTimeout(o, n);
  const { type: i, timeout: a, propCount: l } = rf(e, t);
  if (!i)
    return r();
  const c = i + "end";
  let u = 0;
  const f = () => {
    e.removeEventListener(c, p), o();
  }, p = (y) => {
    y.target === e && ++u >= l && f();
  };
  setTimeout(() => {
    u < l && f();
  }, a + 1), e.addEventListener(c, p);
}
function rf(e, t) {
  const n = window.getComputedStyle(e), r = (O) => (n[O] || "").split(", "), s = r(`${Qt}Delay`), o = r(`${Qt}Duration`), i = za(s, o), a = r(`${sr}Delay`), l = r(`${sr}Duration`), c = za(a, l);
  let u = null, f = 0, p = 0;
  t === Qt ? i > 0 && (u = Qt, f = i, p = o.length) : t === sr ? c > 0 && (u = sr, f = c, p = l.length) : (f = Math.max(i, c), u = f > 0 ? i > c ? Qt : sr : null, p = u ? u === Qt ? o.length : l.length : 0);
  const y = u === Qt && /\b(?:transform|all)(?:,|$)/.test(
    r(`${Qt}Property`).toString()
  );
  return {
    type: u,
    timeout: f,
    propCount: p,
    hasTransform: y
  };
}
function za(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, r) => qa(n) + qa(e[r])));
}
function qa(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function ui(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function fm(e, t, n) {
  const r = e[Jn];
  r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Ls = /* @__PURE__ */ Symbol("_vod"), Yi = /* @__PURE__ */ Symbol("_vsh"), qy = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[Ls] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : or(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: r }) {
    !t != !n && (r ? t ? (r.beforeEnter(e), or(e, !0), r.enter(e)) : r.leave(e, () => {
      or(e, !1);
    }) : or(e, t));
  },
  beforeUnmount(e, { value: t }) {
    or(e, t);
  }
};
function or(e, t) {
  e.style.display = t ? e[Ls] : "none", e[Yi] = !t;
}
const dm = /* @__PURE__ */ Symbol(""), hm = /(?:^|;)\s*display\s*:/;
function pm(e, t, n) {
  const r = e.style, s = Te(n);
  let o = !1;
  if (n && !s) {
    if (t)
      if (Te(t))
        for (const i of t.split(";")) {
          const a = i.slice(0, i.indexOf(":")).trim();
          n[a] == null && pr(r, a, "");
        }
      else
        for (const i in t)
          n[i] == null && pr(r, i, "");
    for (const i in n) {
      i === "display" && (o = !0);
      const a = n[i];
      a != null ? gm(
        e,
        i,
        !Te(t) && t ? t[i] : void 0,
        a
      ) || pr(r, i, a) : pr(r, i, "");
    }
  } else if (s) {
    if (t !== n) {
      const i = r[dm];
      i && (n += ";" + i), r.cssText = n, o = hm.test(n);
    }
  } else t && e.removeAttribute("style");
  Ls in e && (e[Ls] = o ? r.display : "", e[Yi] && (r.display = "none"));
}
const es = /\s*!important$/;
function pr(e, t, n) {
  if (Z(n))
    n.forEach((r) => pr(e, t, r));
  else if (n == null && (n = ""), t.startsWith("--"))
    es.test(n) ? e.setProperty(t, n.replace(es, ""), "important") : e.setProperty(t, n);
  else {
    const r = mm(e, t);
    es.test(n) ? e.setProperty(
      pn(r),
      n.replace(es, ""),
      "important"
    ) : e[r] = n;
  }
}
const Ga = ["Webkit", "Moz", "ms"], Lo = {};
function mm(e, t) {
  const n = Lo[t];
  if (n)
    return n;
  let r = et(t);
  if (r !== "filter" && r in e)
    return Lo[t] = r;
  r = Ks(r);
  for (let s = 0; s < Ga.length; s++) {
    const o = Ga[s] + r;
    if (o in e)
      return Lo[t] = o;
  }
  return t;
}
function gm(e, t, n, r) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Te(r) && n === r;
}
const Ya = "http://www.w3.org/1999/xlink";
function Ja(e, t, n, r, s, o = gh(t)) {
  r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ya, t.slice(6, t.length)) : e.setAttributeNS(Ya, t, n) : n == null || o && !Bc(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    o ? "" : ct(n) ? String(n) : n
  );
}
function Xa(e, t, n, r, s) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Zu(n) : n);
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
    a === "boolean" ? n = Bc(n) : n == null && a === "string" ? (n = "", i = !0) : a === "number" && (n = 0, i = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  i && e.removeAttribute(s || t);
}
function Vn(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function _m(e, t, n, r) {
  e.removeEventListener(t, n, r);
}
const Qa = /* @__PURE__ */ Symbol("_vei");
function bm(e, t, n, r, s = null) {
  const o = e[Qa] || (e[Qa] = {}), i = o[t];
  if (r && i)
    i.value = r;
  else {
    const [a, l] = Sm(t);
    if (r) {
      const c = o[t] = Am(
        r,
        s
      );
      Vn(e, a, c, l);
    } else i && (_m(e, a, i, l), o[t] = void 0);
  }
}
const ym = /(Once|Passive|Capture)$/, Em = /^on:?(?:Once|Passive|Capture)$/;
function Sm(e) {
  let t, n;
  for (; (n = e.match(ym)) && !Em.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : pn(e.slice(2)), t];
}
let Io = 0;
const wm = /* @__PURE__ */ Promise.resolve(), vm = () => Io || (wm.then(() => Io = 0), Io = Date.now());
function Am(e, t) {
  const n = (r) => {
    if (!r._vts)
      r._vts = Date.now();
    else if (r._vts <= n.attached)
      return;
    const s = n.value;
    if (Z(s)) {
      const o = r.stopImmediatePropagation;
      r.stopImmediatePropagation = () => {
        o.call(r), r._stopped = !0;
      };
      const i = s.slice(), a = [r];
      for (let l = 0; l < i.length && !r._stopped; l++) {
        const c = i[l];
        c && mt(
          c,
          t,
          5,
          a
        );
      }
    } else
      mt(
        s,
        t,
        5,
        [r]
      );
  };
  return n.value = e, n.attached = vm(), n;
}
const Za = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Om = (e, t, n, r, s, o) => {
  const i = s === "svg";
  t === "class" ? fm(e, r, i) : t === "style" ? pm(e, n, r) : Hs(t) ? Vs(t) || bm(e, t, n, r, o) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Tm(e, t, r, i)) ? (Xa(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ja(e, t, r, i, o, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Rm(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Te(r))) ? Xa(e, et(t), r, o, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ja(e, t, r, i));
};
function Tm(e, t, n, r) {
  if (r)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Za(t) && te(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const s = e.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return Za(t) && Te(n) ? !1 : t in e;
}
function Rm(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const r = et(t);
  return Array.isArray(n) ? n.some((s) => et(s) === r) : Object.keys(n).some((s) => et(s) === r);
}
const sf = /* @__PURE__ */ new WeakMap(), of = /* @__PURE__ */ new WeakMap(), Is = /* @__PURE__ */ Symbol("_moveCb"), el = /* @__PURE__ */ Symbol("_enterCb"), Cm = (e) => (delete e.props.mode, e), Pm = /* @__PURE__ */ Cm({
  name: "TransitionGroup",
  props: /* @__PURE__ */ ke({}, tf, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = Wr(), r = Su();
    let s, o;
    return Cu(() => {
      if (!s.length)
        return;
      const i = e.moveClass || `${e.name || "v"}-move`;
      if (!km(
        s[0].el,
        n.vnode.el,
        i
      )) {
        s = [];
        return;
      }
      s.forEach(Im), s.forEach(xm);
      const a = s.filter(Nm);
      ui(n.vnode.el), a.forEach((l) => {
        const c = l.el, u = c.style;
        Ot(c, i), u.transform = u.webkitTransform = u.transitionDuration = "";
        const f = c[Is] = (p) => {
          p && p.target !== c || (!p || p.propertyName.endsWith("transform")) && (c.removeEventListener("transitionend", f), c[Is] = null, en(c, i));
        };
        c.addEventListener("transitionend", f);
      }), s = [];
    }), () => {
      const i = /* @__PURE__ */ ue(e), a = nf(i);
      let l = i.tag || We;
      if (s = [], o)
        for (let c = 0; c < o.length; c++) {
          const u = o[c];
          u.el && u.el instanceof Element && // Hidden v-show nodes have no previous layout box to animate from.
          !u.el[Yi] && (s.push(u), Ln(
            u,
            Cr(
              u,
              a,
              r,
              n
            )
          ), sf.set(u, af(u.el)));
        }
      o = t.default ? Bi(t.default()) : [];
      for (let c = 0; c < o.length; c++) {
        const u = o[c];
        u.key != null && Ln(
          u,
          Cr(u, a, r, n)
        );
      }
      return Ve(l, null, o);
    };
  }
}), Lm = Pm;
function Im(e) {
  const t = e.el;
  t[Is] && t[Is](), t[el] && t[el]();
}
function xm(e) {
  of.set(e, af(e.el));
}
function Nm(e) {
  const t = sf.get(e), n = of.get(e), r = t.left - n.left, s = t.top - n.top;
  if (r || s) {
    const o = e.el, i = o.style, a = o.getBoundingClientRect();
    let l = 1, c = 1;
    return o.offsetWidth && (l = a.width / o.offsetWidth), o.offsetHeight && (c = a.height / o.offsetHeight), (!Number.isFinite(l) || l === 0) && (l = 1), (!Number.isFinite(c) || c === 0) && (c = 1), Math.abs(l - 1) < 0.01 && (l = 1), Math.abs(c - 1) < 0.01 && (c = 1), i.transform = i.webkitTransform = `translate(${r / l}px,${s / c}px)`, i.transitionDuration = "0s", e;
  }
}
function af(e) {
  const t = e.getBoundingClientRect();
  return {
    left: t.left,
    top: t.top
  };
}
function km(e, t, n) {
  const r = e.cloneNode(), s = e[Jn];
  s && s.forEach((a) => {
    a.split(/\s+/).forEach((l) => l && r.classList.remove(l));
  }), n.split(/\s+/).forEach((a) => a && r.classList.add(a)), r.style.display = "none";
  const o = t.nodeType === 1 ? t : t.parentNode;
  o.appendChild(r);
  const { hasTransform: i } = rf(r);
  return o.removeChild(r), i;
}
const tl = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Z(t) ? (n) => us(t, n) : t;
};
function Mm(e) {
  e.target.composing = !0;
}
function nl(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ts = /* @__PURE__ */ Symbol("_assign"), ns = /* @__PURE__ */ Symbol("_initialValue");
function xo(e, t, n) {
  return t && (e = e.trim()), n && (e = Ii(e)), e;
}
const Gy = {
  created(e, { modifiers: { lazy: t, trim: n, number: r } }, s) {
    e.parentNode && (e.type === "text" ? e[ns] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[ns] = e.defaultValue.replace(/\r\n?/g, `
`))), e[ts] = tl(s);
    const o = r || s.props && s.props.type === "number";
    Vn(e, t ? "change" : "input", (i) => {
      i.target.composing || e[ts](xo(e.value, n, o));
    }), (n || o) && Vn(e, "change", () => {
      e.value = xo(e.value, n, o);
    }), t || (Vn(e, "compositionstart", Mm), Vn(e, "compositionend", nl), Vn(e, "change", nl));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
    const s = t ?? "", o = e[ns];
    delete e[ns], o !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== o ? e[ts](xo(e.value, n, r)) : e.value = s;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: s, number: o } }, i) {
    if (e[ts] = tl(i), e.composing) return;
    const a = (o || e.type === "number") && !/^0\d/.test(e.value) ? Ii(e.value) : e.value, l = t ?? "";
    if (a === l)
      return;
    const c = e.getRootNode();
    (c instanceof Document || c instanceof ShadowRoot) && c.activeElement === e && e.type !== "range" && (r && t === n || s && e.value.trim() === l) || (e.value = l);
  }
}, Dm = ["ctrl", "shift", "alt", "meta"], Fm = {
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
  exact: (e, t) => Dm.some((n) => e[`${n}Key`] && !t.includes(n))
}, Yy = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), r = t.join(".");
  return n[r] || (n[r] = ((s, ...o) => {
    for (let i = 0; i < t.length; i++) {
      const a = Fm[t[i]];
      if (a && a(s, t)) return;
    }
    return e(s, ...o);
  }));
}, Um = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Jy = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), r = t.join(".");
  return n[r] || (n[r] = ((s) => {
    if (!("key" in s))
      return;
    const o = pn(s.key);
    if (t.some(
      (i) => i === o || Um[i] === o
    ))
      return e(s);
  }));
}, jm = /* @__PURE__ */ ke({ patchProp: Om }, am);
let rl;
function $m() {
  return rl || (rl = $p(jm));
}
const Hm = ((...e) => {
  const t = $m().createApp(...e), { mount: n } = t;
  return t.mount = (r) => {
    const s = Bm(r);
    if (!s) return;
    const o = t._component;
    !te(o) && !o.render && !o.template && (o.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const i = n(s, !1, Vm(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), i;
  }, t;
});
function Vm(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Bm(e) {
  return Te(e) ? document.querySelector(e) : e;
}
/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
let lf;
const ro = (e) => lf = e, cf = (
  /* istanbul ignore next */
  Symbol()
);
function fi(e) {
  return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var Sr;
(function(e) {
  e.direct = "direct", e.patchObject = "patch object", e.patchFunction = "patch function";
})(Sr || (Sr = {}));
function Wm() {
  const e = xi(!0), t = e.run(() => /* @__PURE__ */ he({}));
  let n = [], r = [];
  const s = Hi({
    install(o) {
      ro(s), s._a = o, o.provide(cf, s), o.config.globalProperties.$pinia = s, r.forEach((i) => n.push(i)), r = [];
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
function Km(e) {
  e._e.stop(), e._s.clear(), e._p.splice(0), e.state.value = {}, e._a = null;
}
const uf = () => {
};
function sl(e, t, n, r = uf) {
  e.push(t);
  const s = () => {
    const o = e.indexOf(t);
    o > -1 && (e.splice(o, 1), r());
  };
  return !n && Ni() && ki(s), s;
}
function Fn(e, ...t) {
  e.slice().forEach((n) => {
    n(...t);
  });
}
const zm = (e) => e(), ol = Symbol(), No = Symbol();
function di(e, t) {
  e instanceof Map && t instanceof Map ? t.forEach((n, r) => e.set(r, n)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
  for (const n in t) {
    if (!t.hasOwnProperty(n))
      continue;
    const r = t[n], s = e[n];
    fi(s) && fi(r) && e.hasOwnProperty(n) && !/* @__PURE__ */ Ce(r) && !/* @__PURE__ */ It(r) ? e[n] = di(s, r) : e[n] = r;
  }
  return e;
}
const qm = (
  /* istanbul ignore next */
  Symbol()
);
function Gm(e) {
  return !fi(e) || !e.hasOwnProperty(qm);
}
const { assign: tn } = Object;
function Ym(e) {
  return !!(/* @__PURE__ */ Ce(e) && e.effect);
}
function Jm(e, t, n, r) {
  const { state: s, actions: o, getters: i } = t, a = n.state.value[e];
  let l;
  function c() {
    a || (n.state.value[e] = s ? s() : {});
    const u = /* @__PURE__ */ $h(n.state.value[e]);
    return tn(u, o, Object.keys(i || {}).reduce((f, p) => (f[p] = Hi(Ie(() => {
      ro(n);
      const y = n._s.get(e);
      return i[p].call(y, y);
    })), f), {}));
  }
  return l = ff(e, c, t, n, r, !0), l;
}
function ff(e, t, n = {}, r, s, o) {
  let i;
  const a = tn({ actions: {} }, n), l = { deep: !0 };
  let c, u, f = [], p = [], y;
  const O = r.state.value[e];
  !o && !O && (r.state.value[e] = {});
  let A;
  function C(F) {
    let I;
    c = u = !1, typeof F == "function" ? (F(r.state.value[e]), I = {
      type: Sr.patchFunction,
      storeId: e,
      events: y
    }) : (di(r.state.value[e], F), I = {
      type: Sr.patchObject,
      payload: F,
      storeId: e,
      events: y
    });
    const W = A = Symbol();
    du().then(() => {
      A === W && (c = !0);
    }), u = !0, Fn(f, I, r.state.value[e]);
  }
  const S = o ? function() {
    const { state: I } = n, W = I ? I() : {};
    this.$patch((K) => {
      tn(K, W);
    });
  } : (
    /* istanbul ignore next */
    uf
  );
  function E() {
    i.stop(), f = [], p = [], r._s.delete(e);
  }
  const w = (F, I = "") => {
    if (ol in F)
      return F[No] = I, F;
    const W = function() {
      ro(r);
      const K = Array.from(arguments), M = [], Y = [];
      function ae(Q) {
        M.push(Q);
      }
      function Re(Q) {
        Y.push(Q);
      }
      Fn(p, {
        args: K,
        name: W[No],
        store: L,
        after: ae,
        onError: Re
      });
      let ee;
      try {
        ee = F.apply(this && this.$id === e ? this : L, K);
      } catch (Q) {
        throw Fn(Y, Q), Q;
      }
      return ee instanceof Promise ? ee.then((Q) => (Fn(M, Q), Q)).catch((Q) => (Fn(Y, Q), Promise.reject(Q))) : (Fn(M, ee), ee);
    };
    return W[ol] = !0, W[No] = I, W;
  }, g = {
    _p: r,
    // _s: scope,
    $id: e,
    $onAction: sl.bind(null, p),
    $patch: C,
    $reset: S,
    $subscribe(F, I = {}) {
      const W = sl(f, F, I.detached, () => K()), K = i.run(() => un(() => r.state.value[e], (M) => {
        (I.flush === "sync" ? u : c) && F({
          storeId: e,
          type: Sr.direct,
          events: y
        }, M);
      }, tn({}, l, I)));
      return W;
    },
    $dispose: E
  }, L = /* @__PURE__ */ Hr(g);
  r._s.set(e, L);
  const T = (r._a && r._a.runWithContext || zm)(() => r._e.run(() => (i = xi()).run(() => t({ action: w }))));
  for (const F in T) {
    const I = T[F];
    if (/* @__PURE__ */ Ce(I) && !Ym(I) || /* @__PURE__ */ It(I))
      o || (O && Gm(I) && (/* @__PURE__ */ Ce(I) ? I.value = O[F] : di(I, O[F])), r.state.value[e][F] = I);
    else if (typeof I == "function") {
      const W = w(I, F);
      T[F] = W, a.actions[F] = I;
    }
  }
  return tn(L, T), tn(/* @__PURE__ */ ue(L), T), Object.defineProperty(L, "$state", {
    get: () => r.state.value[e],
    set: (F) => {
      C((I) => {
        tn(I, F);
      });
    }
  }), r._p.forEach((F) => {
    tn(L, i.run(() => F({
      store: L,
      app: r._a,
      pinia: r,
      options: a
    })));
  }), O && o && n.hydrate && n.hydrate(L.$state, O), c = !0, u = !0, L;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function df(e, t, n) {
  let r, s;
  const o = typeof t == "function";
  typeof e == "string" ? (r = e, s = o ? n : t) : (s = e, r = e.id);
  function i(a, l) {
    const c = Xh();
    return a = // in test mode, ignore the argument provided as we can always retrieve a
    // pinia instance with getActivePinia()
    a || (c ? Et(cf, null) : null), a && ro(a), a = lf, a._s.has(r) || (o ? ff(r, t, s, a) : Jm(r, s, a)), a._s.get(r);
  }
  return i.$id = r, i;
}
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
const Xm = () => {
}, xs = Array.isArray;
function il(e, t) {
  return (e.aliasOf || e) === (t.aliasOf || t);
}
function Qm(e, t) {
  if (Object.keys(e).length !== Object.keys(t).length) return !1;
  for (var n in e) if (!Zm(e[n], t[n])) return !1;
  return !0;
}
function Zm(e, t) {
  return xs(e) ? al(e, t) : xs(t) ? al(t, e) : (e == null ? void 0 : e.valueOf()) === (t == null ? void 0 : t.valueOf());
}
function al(e, t) {
  return xs(t) ? e.length === t.length && e.every((n, r) => n === t[r]) : e.length === 1 && e[0] === t;
}
const so = Symbol(""), Ji = Symbol("");
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
function ll(e) {
  const t = Et(so), n = Et(Ji), r = Ie(() => {
    const l = br(e.to);
    return t.resolve(l);
  }), s = Ie(() => {
    const { matched: l } = r.value, { length: c } = l, u = l[c - 1], f = n.matched;
    if (!u || !f.length) return -1;
    const p = f.findIndex(il.bind(null, u));
    if (p > -1) return p;
    const y = cl(l[c - 2]);
    return c > 1 && cl(u) === y && f[f.length - 1].path !== y ? f.findIndex(il.bind(null, l[c - 2])) : p;
  }), o = Ie(() => s.value > -1 && s0(n.params, r.value.params)), i = Ie(() => s.value > -1 && s.value === n.matched.length - 1 && Qm(n.params, r.value.params));
  function a(l = {}) {
    if (r0(l)) {
      const c = t[br(e.replace) ? "replace" : "push"](br(e.to)).catch(Xm);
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
function e0(e) {
  return e.length === 1 ? e[0] : e;
}
const t0 = /* @__PURE__ */ Qn({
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
  useLink: ll,
  setup(e, { slots: t }) {
    const n = /* @__PURE__ */ Hr(ll(e)), { options: r } = Et(so), s = Ie(() => ({
      [ul(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
      [ul(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
    }));
    return () => {
      const o = t.default && e0(t.default(n));
      return e.custom ? o : Kt("a", {
        "aria-current": n.isExactActive ? e.ariaCurrentValue : null,
        href: n.href,
        onClick: n.navigate,
        class: s.value
      }, o);
    };
  }
}), n0 = t0;
function r0(e) {
  if (!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) && !e.defaultPrevented && !(e.button !== void 0 && e.button !== 0)) {
    if (e.currentTarget && e.currentTarget.getAttribute) {
      const t = e.currentTarget.getAttribute("target");
      if (/\b_blank\b/i.test(t)) return;
    }
    return e.preventDefault && e.preventDefault(), !0;
  }
}
function s0(e, t) {
  for (const n in t) {
    const r = t[n], s = e[n];
    if (typeof r == "string") {
      if (r !== s) return !1;
    } else if (!xs(s) || s.length !== r.length || r.some((o, i) => o.valueOf() !== s[i].valueOf())) return !1;
  }
  return !0;
}
function cl(e) {
  return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
const ul = (e, t, n) => e ?? t ?? n;
function Xy() {
  return Et(so);
}
function Qy(e) {
  return Et(Ji);
}
const o0 = ["stroke-width"], i0 = ["d"], fl = /* @__PURE__ */ Qn({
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
    return (o, i) => ($t(), hr("svg", {
      class: an(s.value),
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      "stroke-width": e.strokeWidth
    }, [
      _t("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        d: r.value
      }, null, 8, i0)
    ], 10, o0));
  }
});
/*!
  * shared v11.4.25
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const Ns = typeof window < "u", mn = (e, t = !1) => t ? Symbol.for(e) : Symbol(e), a0 = (e, t, n) => l0({ l: e, k: t, s: n }), l0 = (e) => JSON.stringify(e).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027"), Ne = (e) => typeof e == "number" && isFinite(e), hf = (e) => Qi(e) === "[object Date]", In = (e) => Qi(e) === "[object RegExp]", Xi = (e) => Se(e) && Object.keys(e).length === 0, xe = Object.assign, c0 = Object.create, be = (e = null) => c0(e);
let dl;
const ln = () => dl || (dl = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : be()), u0 = Object.prototype.hasOwnProperty;
function bt(e, t) {
  return u0.call(e, t);
}
function He(e, t) {
  const n = e[t];
  return bt(e, t) ? n : void 0;
}
function pf(e) {
  return bt(Object.prototype, e);
}
const Oe = Array.isArray, ve = (e) => typeof e == "function", G = (e) => typeof e == "string", ye = (e) => typeof e == "boolean", fe = (e) => e !== null && typeof e == "object", f0 = (e) => fe(e) && ve(e.then) && ve(e.catch), mf = Object.prototype.toString, Qi = (e) => mf.call(e), Se = (e) => Qi(e) === "[object Object]", gf = (e) => e == null ? "" : Oe(e) || Se(e) && e.toString === mf ? JSON.stringify(e, null, 2) : String(e);
function Zi(e, t = "") {
  return e.reduce((n, r, s) => s === 0 ? n + r : n + t + r, "");
}
function d0(e, t) {
  typeof console < "u" && (console.warn("[intlify] " + e), t && console.warn(t.stack));
}
function hi(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
}
function h0(e) {
  return e.replace(/&(?![a-z0-9#]{2,6};)/gi, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
const p0 = /^javascript:/i, m0 = /^(?:href|xlink:href|src|action|formaction)$/i, _f = /&#(?:x([0-9a-f]+)|(\d+));?/gi, g0 = /&(?:Tab|NewLine);/g, _0 = /&colon;?/gi, b0 = /[\u0000-\u0020\u007f-\u009f]/g, y0 = /^on\w/i, E0 = /^srcdoc$/i, S0 = /^(?:base|animate|set|script|plaintext)$/i, w0 = /^(?:iframe|noembed|noframes|noscript|style|textarea|title|xmp)$/i, ko = /<(\/?)([a-z][^\t\n\f\r />]*)/iy, Mo = /([\t\n\f\r /]*)(?:(>)|([^\t\n\f\r />][^\t\n\f\r />=]*)(?:[\t\n\f\r ]*=[\t\n\f\r ]*(?:(["'])([\s\S]*?)(\4|$)|([^\t\n\f\r >]*)))?)/y, rs = /<!--(?:>|->|[\s\S]*?--!?>)/y;
function bf(e, t, n) {
  const r = t || n;
  if (!r)
    return e;
  const s = Number.parseInt(r, t ? 16 : 10);
  return s <= 127 ? String.fromCharCode(s) : e;
}
function yf(e) {
  const t = e.replace(_f, bf).replace(g0, "").replace(_0, ":").replace(b0, "");
  return p0.test(t);
}
function v0(e) {
  const t = /url\s*\(/gi;
  let n = "", r = 0, s;
  for (; (s = t.exec(e)) !== null; ) {
    const o = s.index, i = t.lastIndex - 1;
    let a = i + 1, l = 1, c = null;
    for (; a < e.length; a++) {
      const p = e[a];
      if (c) {
        p === c && (c = null);
        continue;
      }
      if (p === '"' || p === "'")
        c = p;
      else if (p === "(")
        l++;
      else if (p === ")" && (l--, l === 0))
        break;
    }
    if (l !== 0)
      break;
    const u = e.slice(i + 1, a).trim(), f = u.startsWith('"') && u.endsWith('"') || u.startsWith("'") && u.endsWith("'") ? u.slice(1, -1).trim() : u;
    n += e.slice(r, o), n += yf(f) ? "url(about:blank)" : e.slice(o, a + 1), r = a + 1;
  }
  return n + e.slice(r);
}
function A0(e, t) {
  if (m0.test(e) && yf(t))
    return "about:blank";
  const n = e.toLowerCase() === "style" ? v0(t) : t;
  return h0(n);
}
function wn(e) {
  return e.replace(/</g, "&lt;");
}
function O0(e, t, n, r) {
  let s = e;
  if (y0.test(e) ? (r.eventHandler = !0, s = `&#111;n${e.slice(2)}`) : E0.test(e) && (r.srcdoc = !0, s = `&#115;${e.slice(1)}`), t === void 0)
    return s;
  const o = n || "";
  return `${s}=${o}${A0(e, t)}${o}`;
}
const xt = 0, hl = 1, T0 = 2, R0 = /^(?:area|base|basefont|bgsound|br|col|embed|frame|hr|image|img|input|keygen|link|meta|param|source|track|wbr|html|head|body|frameset)$/, C0 = /^(?:b|big|blockquote|body|br|center|code|dd|div|dl|dt|em|embed|h[1-6]|head|hr|i|img|li|listing|menu|meta|nobr|ol|p|pre|ruby|s|small|span|strong|strike|sub|sup|table|tt|u|ul|var)$/, P0 = /^(?:address|article|aside|blockquote|center|details|dialog|dir|div|dl|fieldset|figcaption|figure|footer|header|hgroup|main|menu|nav|ol|p|search|section|summary|ul|h[1-6]|pre|listing|form|li|dd|dt|plaintext|table|hr|xmp)$/, L0 = /^(?:applet|caption|html|table|td|th|marquee|object|template|button)$/, I0 = /^(?:foreignobject|desc|title)$/, x0 = /^(?:foreignobject|desc|mi|mo|mn|ms|mtext|annotation-xml)$/, Ef = /^(?:mi|mo|mn|ms|mtext)$/, N0 = /^(?:text\/html|application\/xhtml\+xml)$/i;
function pi(e) {
  return e.replace(/[A-Z]+/g, (t) => t.toLowerCase());
}
function k0(e, t) {
  return !!e && e.namespace !== xt && (!e.integration || Ef.test(e.name) && (t === "mglyph" || t === "malignmark")) && !(e.name === "annotation-xml" && t === "svg");
}
function M0(e, t) {
  return C0.test(e) || e === "font" && (t.has("color") || t.has("face") || t.has("size"));
}
function ea(e, t, n) {
  let r = "";
  for (let s = e.length - 1; s >= t; s--) {
    const o = e[s];
    o.namespace === xt && o.name === "form" ? n[o.part] = wn(n[o.part]) : r += `</${o.name}>`;
  }
  return e.length = t, r;
}
function Sf(e, t) {
  let n = e.length;
  for (; n > 0 && e[n - 1].namespace !== xt && !e[n - 1].integration; )
    n--;
  return ea(e, n, t);
}
function D0(e, t, n, r, s) {
  const o = t.length + 1;
  let i = "";
  const a = e[e.length - 1];
  if (k0(a, n)) {
    if (!M0(n, r))
      return s || e.push({
        name: n,
        namespace: a.namespace,
        integration: a.namespace === hl ? I0.test(n) : Ef.test(n) || n === "annotation-xml" && N0.test((r.get("encoding") || "").replace(_f, bf)),
        part: o
      }), i;
    i = Sf(e, t);
  }
  if (P0.test(n))
    for (let l = e.length - 1; l >= 0; l--) {
      const c = e[l];
      if (c.namespace === xt ? L0.test(c.name) : c.integration)
        break;
      if (c.namespace === xt && c.name === "p") {
        i += ea(e, l, t);
        break;
      }
    }
  if (!x0.test(n))
    return n === "svg" || n === "math" ? s || e.push({
      name: n,
      namespace: n === "svg" ? hl : T0,
      integration: !1,
      part: o
    }) : R0.test(n) || e.push({ name: n, namespace: xt, integration: !1, part: o }), i;
}
function F0(e, t, n) {
  let r = "";
  (n === "p" || n === "br") && (r = Sf(e, t));
  let s = e.length - 1;
  for (; s >= 0 && e[s].namespace !== xt && e[s].name !== n; )
    s--;
  if (!(s >= 0 && e[s].namespace !== xt)) for (; s >= 0 && !(e[s].namespace === xt && e[s].name === n); )
    s--;
  return s < 0 ? n === "br" || n === "p" ? r : void 0 : (r += ea(e, s + 1, t), e.length = s, r);
}
function wf(e, t, n) {
  ko.lastIndex = t;
  const r = ko.exec(e);
  if (!r)
    return;
  const [, s, o] = r;
  let i = r[0];
  const a = /* @__PURE__ */ new Map();
  let l;
  for (Mo.lastIndex = ko.lastIndex; l = Mo.exec(e); ) {
    const [c, u, f, p, y, O, A, C] = l;
    if (f) {
      const S = Mo.lastIndex;
      return [
        s ? e.slice(t, S) : i + c,
        o,
        S,
        !s && u.endsWith("/"),
        a
      ];
    }
    if (y && !A)
      break;
    if (!s) {
      const S = y ? O : C, E = pi(p);
      a.has(E) || a.set(E, S || ""), i += u + O0(p, S, y, n);
    }
  }
  return [i, o, -1, !1, a];
}
function U0(e, t, n) {
  for (let r = e.indexOf("</", t); r !== -1; r = e.indexOf("</", r + 2)) {
    const s = wf(e, r, {});
    if (s && s[1].toLowerCase() === n.toLowerCase())
      return s[2] === -1 ? -1 : r;
  }
  return -1;
}
function j0(e) {
  const t = {}, n = [], r = [];
  let s = 0, o;
  for (; (o = e.indexOf("<", s)) !== -1; ) {
    n.push(e.slice(s, o)), s = o + 1;
    const i = wf(e, o, t);
    if (i) {
      const [a, l, c, u, f] = i;
      if (c === -1) {
        t.unclosed = !0, n.push(wn(e.slice(o))), s = e.length;
        break;
      }
      if (s = c, a[1] === "/") {
        const p = F0(r, n, pi(l));
        p === void 0 ? t.closed = !0 : (p && (t.closed = !0), n.push(p + a));
      } else if (S0.test(l))
        t.element = !0, n.push(wn(a));
      else {
        let p = "";
        if (w0.test(l)) {
          const O = U0(e, c, l);
          if (O === -1) {
            t.unclosed = !0, n.push(wn(a));
            continue;
          }
          p = wn(e.slice(c, O)), s = O;
        }
        const y = D0(r, n, pi(l), f, u);
        y === void 0 ? (t.closed = !0, n.push(wn(a) + p)) : n.push(y, a + p);
      }
      continue;
    }
    if (rs.lastIndex = o, rs.test(e)) {
      n.push(e.slice(o, rs.lastIndex)), s = rs.lastIndex;
      continue;
    }
    e.startsWith("<!--", o) && (t.unclosed = !0), n.push("&lt;");
  }
  n.push(e.slice(s));
  for (let i = r.length - 1; i >= 0; i--) {
    const a = r[i];
    t.closed = !0, a.namespace === xt && a.name === "form" ? n[a.part] = wn(n[a.part]) : n.push(`</${a.name}>`);
  }
  return n.join("");
}
const pl = (e) => !fe(e) || Oe(e);
function ds(e, t) {
  if (pl(e) || pl(t) || t === Object.prototype)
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
      } else fe(i) ? ((!fe(s[o]) || Oe(s[o])) && (s[o] = be()), n.push({ src: i, des: s[o] })) : s[o] = i;
    });
  }
}
/*!
  * message-compiler v11.4.25
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function $0(e, t, n) {
  return { line: e, column: t, offset: n };
}
function mi(e, t, n) {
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
}, H0 = 17;
function oo(e, t, n = {}) {
  const { domain: r, messages: s, args: o } = n, i = e, a = new SyntaxError(String(i));
  return a.code = e, t && (a.location = t), a.domain = r, a;
}
function V0(e) {
  throw e;
}
const vt = " ", B0 = "\r", ze = `
`, W0 = "\u2028", K0 = "\u2029";
function z0(e) {
  const t = e;
  let n = 0, r = 1, s = 1, o = 0;
  const i = (T) => t[T] === B0 && t[T + 1] === ze, a = (T) => t[T] === ze, l = (T) => t[T] === K0, c = (T) => t[T] === W0, u = (T) => i(T) || a(T) || l(T) || c(T), f = () => n, p = () => r, y = () => s, O = () => o, A = (T) => i(T) || l(T) || c(T) ? ze : t[T], C = () => A(n), S = () => A(n + o);
  function E() {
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
      E();
    o = 0;
  }
  return {
    index: f,
    line: p,
    column: y,
    peekOffset: O,
    charAt: A,
    currentChar: C,
    currentPeek: S,
    next: E,
    peek: w,
    reset: g,
    resetPeek: L,
    skipToPeek: x
  };
}
const Mt = void 0, ml = "	", gl = "'", q0 = "tokenizer";
function G0(e, t = {}) {
  const n = t.location !== !1, r = z0(e), s = () => r.index(), o = () => $0(r.line(), r.column(), r.index()), i = o(), a = s(), l = {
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
  function f(d, m, v, ...j) {
    const H = c();
    if (m.column += v, m.offset += v, u) {
      const $ = n ? mi(H.startLoc, m) : null, z = oo(d, $, {
        domain: q0,
        args: j
      });
      u(z);
    }
  }
  function p(d, m, v) {
    d.endLoc = o(), d.currentType = m;
    const j = { type: m };
    return n && (j.loc = mi(d.startLoc, d.endLoc)), v != null && (j.value = v), j;
  }
  const y = (d) => p(
    d,
    13
    /* TokenTypes.EOF */
  );
  function O(d, m) {
    return d.currentChar() === m ? (d.next(), m) : (f(me.EXPECTED_TOKEN, o(), 0, m), "");
  }
  function A(d) {
    let m = "";
    for (; d.currentPeek() === vt || d.currentPeek() === ze; )
      m += d.currentPeek(), d.peek();
    return m;
  }
  function C(d) {
    const m = A(d);
    return d.skipToPeek(), m;
  }
  function S(d) {
    if (d === Mt)
      return !1;
    const m = d.charCodeAt(0);
    return m >= 97 && m <= 122 || // a-z
    m >= 65 && m <= 90 || // A-Z
    m === 95;
  }
  function E(d) {
    if (d === Mt)
      return !1;
    const m = d.charCodeAt(0);
    return m >= 48 && m <= 57;
  }
  function w(d, m) {
    const { currentType: v } = m;
    if (v !== 2)
      return !1;
    A(d);
    const j = S(d.currentPeek());
    return d.resetPeek(), j;
  }
  function g(d, m) {
    const { currentType: v } = m;
    if (v !== 2)
      return !1;
    A(d);
    const j = d.currentPeek() === "-" ? d.peek() : d.currentPeek(), H = E(j);
    return d.resetPeek(), H;
  }
  function L(d, m) {
    const { currentType: v } = m;
    if (v !== 2)
      return !1;
    A(d);
    const j = d.currentPeek() === gl;
    return d.resetPeek(), j;
  }
  function x(d, m) {
    const { currentType: v } = m;
    if (v !== 7)
      return !1;
    A(d);
    const j = d.currentPeek() === ".";
    return d.resetPeek(), j;
  }
  function T(d, m) {
    const { currentType: v } = m;
    if (v !== 8)
      return !1;
    A(d);
    const j = S(d.currentPeek());
    return d.resetPeek(), j;
  }
  function F(d, m) {
    const { currentType: v } = m;
    if (!(v === 7 || v === 11))
      return !1;
    A(d);
    const j = d.currentPeek() === ":";
    return d.resetPeek(), j;
  }
  function I(d, m) {
    const { currentType: v } = m;
    if (v !== 9)
      return !1;
    const j = () => {
      const $ = d.currentPeek();
      return $ === "{" ? S(d.peek()) : $ === "@" || $ === "|" || $ === ":" || $ === "." || $ === vt || !$ ? !1 : $ === ze ? (d.peek(), j()) : K(d, !1);
    }, H = j();
    return d.resetPeek(), H;
  }
  function W(d) {
    A(d);
    const m = d.currentPeek() === "|";
    return d.resetPeek(), m;
  }
  function K(d, m = !0) {
    const v = (H = !1, $ = "") => {
      const z = d.currentPeek();
      return z === "{" || z === "@" || !z ? H : z === "|" ? !($ === vt || $ === ze) : z === vt ? (d.peek(), v(!0, vt)) : z === ze ? (d.peek(), v(!0, ze)) : !0;
    }, j = v();
    return m && d.resetPeek(), j;
  }
  function M(d, m) {
    const v = d.currentChar();
    return v === Mt ? Mt : m(v) ? (d.next(), v) : null;
  }
  function Y(d) {
    const m = d.charCodeAt(0);
    return m >= 97 && m <= 122 || // a-z
    m >= 65 && m <= 90 || // A-Z
    m >= 48 && m <= 57 || // 0-9
    m === 95 || // _
    m === 36;
  }
  function ae(d) {
    return M(d, Y);
  }
  function Re(d) {
    const m = d.charCodeAt(0);
    return m >= 97 && m <= 122 || // a-z
    m >= 65 && m <= 90 || // A-Z
    m >= 48 && m <= 57 || // 0-9
    m === 95 || // _
    m === 36 || // $
    m === 45;
  }
  function ee(d) {
    return M(d, Re);
  }
  function Q(d) {
    const m = d.charCodeAt(0);
    return m >= 48 && m <= 57;
  }
  function ie(d) {
    return M(d, Q);
  }
  function _e(d) {
    const m = d.charCodeAt(0);
    return m >= 48 && m <= 57 || // 0-9
    m >= 65 && m <= 70 || // A-F
    m >= 97 && m <= 102;
  }
  function q(d) {
    return M(d, _e);
  }
  function X(d) {
    let m = "", v = "";
    for (; m = ie(d); )
      v += m;
    return v;
  }
  function oe(d) {
    let m = "";
    for (; ; ) {
      const v = d.currentChar();
      if (v === "\\") {
        const j = d.peek();
        j === "{" || j === "}" || j === "@" || j === "|" || j === "\\" ? (m += v + j, d.next(), d.next()) : (d.resetPeek(), m += v, d.next());
      } else {
        if (v === "{" || v === "}" || v === "@" || v === "|" || !v)
          break;
        if (v === vt || v === ze)
          if (K(d))
            m += v, d.next();
          else {
            if (W(d))
              break;
            m += v, d.next();
          }
        else
          m += v, d.next();
      }
    }
    return m;
  }
  function ce(d) {
    C(d);
    let m = "", v = "";
    for (; m = ee(d); )
      v += m;
    const j = d.currentChar();
    if (j && j !== "}" && j !== Mt && j !== vt && j !== ze && j !== "　") {
      const H = se(d);
      return f(me.INVALID_TOKEN_IN_PLACEHOLDER, o(), 0, v + H), v + H;
    }
    return d.currentChar() === Mt && f(me.UNTERMINATED_CLOSING_BRACE, o(), 0), v;
  }
  function le(d) {
    C(d);
    let m = "";
    return d.currentChar() === "-" ? (d.next(), m += `-${X(d)}`) : m += X(d), d.currentChar() === Mt && f(me.UNTERMINATED_CLOSING_BRACE, o(), 0), m;
  }
  function Me(d) {
    return d !== gl && d !== ze;
  }
  function De(d) {
    C(d), O(d, "'");
    let m = "", v = "";
    for (; m = M(d, Me); )
      m === "\\" ? v += Je(d) : v += m;
    const j = d.currentChar();
    return j === ze || j === Mt ? (f(me.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, o(), 0), j === ze && (d.next(), O(d, "'")), v) : (O(d, "'"), v);
  }
  function Je(d) {
    const m = d.currentChar();
    switch (m) {
      case "\\":
      case "'":
        return d.next(), `\\${m}`;
      case "u":
        return rt(d, m, 4);
      case "U":
        return rt(d, m, 6);
      default:
        return f(me.UNKNOWN_ESCAPE_SEQUENCE, o(), 0, m), "";
    }
  }
  function rt(d, m, v) {
    O(d, m);
    let j = "";
    for (let H = 0; H < v; H++) {
      const $ = q(d);
      if (!$) {
        f(me.INVALID_UNICODE_ESCAPE_SEQUENCE, o(), 0, `\\${m}${j}${d.currentChar()}`);
        break;
      }
      j += $;
    }
    return `\\${m}${j}`;
  }
  function st(d) {
    return d !== "{" && d !== "}" && d !== vt && d !== ze;
  }
  function se(d) {
    C(d);
    let m = "", v = "";
    for (; m = M(d, st); )
      v += m;
    return v;
  }
  function Fe(d) {
    let m = "", v = "";
    for (; m = ae(d); )
      v += m;
    return v;
  }
  function _(d) {
    return !(d === "{" || d === "@" || d === "|" || d === "(" || d === ")" || d === vt || d === ml || d === ze);
  }
  function b(d) {
    for (; d.currentChar() === ml; )
      d.next();
    let m = "", v;
    for (; (v = d.currentChar()) && _(v); )
      m += v, d.next();
    return m;
  }
  function R(d) {
    C(d);
    const m = O(
      d,
      "|"
      /* TokenChars.Pipe */
    );
    return C(d), m;
  }
  function U(d, m) {
    let v = null;
    switch (d.currentChar()) {
      case "{":
        return m.braceNest >= 1 && f(me.NOT_ALLOW_NEST_PLACEHOLDER, o(), 0), d.next(), v = p(
          m,
          2,
          "{"
          /* TokenChars.BraceLeft */
        ), C(d), m.braceNest++, v;
      case "}":
        return m.braceNest > 0 && m.currentType === 2 && f(me.EMPTY_PLACEHOLDER, o(), 0), d.next(), v = p(
          m,
          3,
          "}"
          /* TokenChars.BraceRight */
        ), m.braceNest--, m.braceNest > 0 && C(d), m.inLinked && m.braceNest === 0 && (m.inLinked = !1), v;
      case "@":
        return m.braceNest > 0 && f(me.UNTERMINATED_CLOSING_BRACE, o(), 0), v = N(d, m) || y(m), m.braceNest = 0, v;
      default: {
        let H = !0, $ = !0, z = !0;
        if (W(d))
          return m.braceNest > 0 && f(me.UNTERMINATED_CLOSING_BRACE, o(), 0), v = p(m, 1, R(d)), m.braceNest = 0, m.inLinked = !1, v;
        if (m.braceNest > 0 && (m.currentType === 4 || m.currentType === 5 || m.currentType === 6))
          return f(me.UNTERMINATED_CLOSING_BRACE, o(), 0), m.braceNest = 0, D(d, m);
        if (H = w(d, m))
          return v = p(m, 4, ce(d)), C(d), v;
        if ($ = g(d, m))
          return v = p(m, 5, le(d)), C(d), v;
        if (z = L(d, m))
          return v = p(m, 6, De(d)), C(d), v;
        if (!H && !$ && !z)
          return v = p(m, 12, se(d)), f(me.INVALID_TOKEN_IN_PLACEHOLDER, o(), 0, v.value), C(d), v;
        break;
      }
    }
    return v;
  }
  function N(d, m) {
    const { currentType: v } = m;
    let j = null;
    const H = d.currentChar();
    switch ((v === 7 || v === 8 || v === 11 || v === 9) && (H === ze || H === vt) && f(me.INVALID_LINKED_FORMAT, o(), 0), H) {
      case "@":
        return d.next(), j = p(
          m,
          7,
          "@"
          /* TokenChars.LinkedAlias */
        ), m.inLinked = !0, j;
      case ".":
        return C(d), d.next(), p(
          m,
          8,
          "."
          /* TokenChars.LinkedDot */
        );
      case ":":
        return C(d), d.next(), p(
          m,
          9,
          ":"
          /* TokenChars.LinkedDelimiter */
        );
      default:
        return W(d) ? (j = p(m, 1, R(d)), m.braceNest = 0, m.inLinked = !1, j) : x(d, m) || F(d, m) ? (C(d), N(d, m)) : T(d, m) ? (C(d), p(m, 11, Fe(d))) : I(d, m) ? (C(d), H === "{" ? U(d, m) || j : p(m, 10, b(d))) : (v === 7 && f(me.INVALID_LINKED_FORMAT, o(), 0), m.braceNest = 0, m.inLinked = !1, D(d, m));
    }
  }
  function D(d, m) {
    let v = {
      type: 13
      /* TokenTypes.EOF */
    };
    if (m.braceNest > 0)
      return U(d, m) || y(m);
    if (m.inLinked)
      return N(d, m) || y(m);
    switch (d.currentChar()) {
      case "{":
        return U(d, m) || y(m);
      case "}":
        return f(me.UNBALANCED_CLOSING_BRACE, o(), 0), d.next(), p(
          m,
          3,
          "}"
          /* TokenChars.BraceRight */
        );
      case "@":
        return N(d, m) || y(m);
      default: {
        if (W(d))
          return v = p(m, 1, R(d)), m.braceNest = 0, m.inLinked = !1, v;
        if (K(d))
          return p(m, 0, oe(d));
        break;
      }
    }
    return v;
  }
  function V() {
    const { currentType: d, offset: m, startLoc: v, endLoc: j } = l;
    return l.lastType = d, l.lastOffset = m, l.lastStartLoc = v, l.lastEndLoc = j, l.offset = s(), l.startLoc = o(), r.currentChar() === Mt ? p(
      l,
      13
      /* TokenTypes.EOF */
    ) : D(r, l);
  }
  return {
    nextToken: V,
    currentOffset: s,
    currentPosition: o,
    context: c
  };
}
const Y0 = "parser", J0 = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g, X0 = /\\([\\@{}|])/g;
function Q0(e, t) {
  return t;
}
function Z0(e, t, n) {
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
function eg(e = {}) {
  const t = e.location !== !1, { onError: n } = e;
  function r(S, E, w, g, ...L) {
    const x = S.currentPosition();
    if (x.offset += g, x.column += g, n) {
      const T = t ? mi(w, x) : null, F = oo(E, T, {
        domain: Y0,
        args: L
      });
      n(F);
    }
  }
  function s(S, E, w) {
    const g = { type: S };
    return t && (g.start = E, g.end = E, g.loc = { start: w, end: w }), g;
  }
  function o(S, E, w, g) {
    t && (S.end = E, S.loc && (S.loc.end = w));
  }
  function i(S, E) {
    const w = S.context(), g = s(3, w.offset, w.startLoc);
    return g.value = E.replace(X0, Q0), o(g, S.currentOffset(), S.currentPosition()), g;
  }
  function a(S, E) {
    const w = S.context(), { lastOffset: g, lastStartLoc: L } = w, x = s(5, g, L);
    return x.index = parseInt(E, 10), S.nextToken(), o(x, S.currentOffset(), S.currentPosition()), x;
  }
  function l(S, E) {
    const w = S.context(), { lastOffset: g, lastStartLoc: L } = w, x = s(4, g, L);
    return x.key = E, S.nextToken(), o(x, S.currentOffset(), S.currentPosition()), x;
  }
  function c(S, E) {
    const w = S.context(), { lastOffset: g, lastStartLoc: L } = w, x = s(9, g, L);
    return x.value = E.replace(J0, Z0), S.nextToken(), o(x, S.currentOffset(), S.currentPosition()), x;
  }
  function u(S) {
    const E = S.nextToken(), w = S.context(), { lastOffset: g, lastStartLoc: L } = w, x = s(8, g, L);
    return E.type !== 11 ? (r(S, me.UNEXPECTED_EMPTY_LINKED_MODIFIER, w.lastStartLoc, 0), x.value = "", o(x, g, L), {
      nextConsumeToken: E,
      node: x
    }) : (E.value == null && r(S, me.UNEXPECTED_LEXICAL_ANALYSIS, w.lastStartLoc, 0, At(E)), x.value = E.value || "", o(x, S.currentOffset(), S.currentPosition()), {
      node: x
    });
  }
  function f(S, E) {
    const w = S.context(), g = s(7, w.offset, w.startLoc);
    return g.value = E, o(g, S.currentOffset(), S.currentPosition()), g;
  }
  function p(S) {
    const E = S.context(), w = s(6, E.offset, E.startLoc);
    let g = S.nextToken();
    if (g.type === 8) {
      const L = u(S);
      w.modifier = L.node, g = L.nextConsumeToken || S.nextToken();
    }
    switch (g.type !== 9 && r(S, me.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, At(g)), g = S.nextToken(), g.type === 2 && (g = S.nextToken()), g.type) {
      case 10:
        g.value == null && r(S, me.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, At(g)), w.key = f(S, g.value || "");
        break;
      case 4:
        g.value == null && r(S, me.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, At(g)), w.key = l(S, g.value || "");
        break;
      case 5:
        g.value == null && r(S, me.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, At(g)), w.key = a(S, g.value || "");
        break;
      case 6:
        g.value == null && r(S, me.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, At(g)), w.key = c(S, g.value || "");
        break;
      default: {
        r(S, me.UNEXPECTED_EMPTY_LINKED_KEY, E.lastStartLoc, 0);
        const L = S.context(), x = s(7, L.offset, L.startLoc);
        return x.value = "", o(x, L.offset, L.startLoc), w.key = x, o(w, L.offset, L.startLoc), {
          nextConsumeToken: g,
          node: w
        };
      }
    }
    return o(w, S.currentOffset(), S.currentPosition()), {
      node: w
    };
  }
  function y(S) {
    const E = S.context(), w = E.currentType === 1 ? S.currentOffset() : E.offset, g = E.currentType === 1 ? E.endLoc : E.startLoc, L = s(2, w, g);
    L.items = [];
    let x = null;
    do {
      const I = x || S.nextToken();
      switch (x = null, I.type) {
        case 0:
          I.value == null && r(S, me.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, At(I)), L.items.push(i(S, I.value || ""));
          break;
        case 5:
          I.value == null && r(S, me.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, At(I)), L.items.push(a(S, I.value || ""));
          break;
        case 4:
          I.value == null && r(S, me.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, At(I)), L.items.push(l(S, I.value || ""));
          break;
        case 6:
          I.value == null && r(S, me.UNEXPECTED_LEXICAL_ANALYSIS, E.lastStartLoc, 0, At(I)), L.items.push(c(S, I.value || ""));
          break;
        case 7: {
          const W = p(S);
          L.items.push(W.node), x = W.nextConsumeToken || null;
          break;
        }
      }
    } while (E.currentType !== 13 && E.currentType !== 1);
    const T = E.currentType === 1 ? E.lastOffset : S.currentOffset(), F = E.currentType === 1 ? E.lastEndLoc : S.currentPosition();
    return o(L, T, F), L;
  }
  function O(S, E, w, g) {
    const L = S.context();
    let x = g.items.length === 0;
    const T = s(1, E, w);
    T.cases = [], T.cases.push(g);
    do {
      const F = y(S);
      x || (x = F.items.length === 0), T.cases.push(F);
    } while (L.currentType !== 13);
    return x && r(S, me.MUST_HAVE_MESSAGES_IN_PLURAL, w, 0), o(T, S.currentOffset(), S.currentPosition()), T;
  }
  function A(S) {
    const E = S.context(), { offset: w, startLoc: g } = E, L = y(S);
    return E.currentType === 13 ? L : O(S, w, g, L);
  }
  function C(S) {
    const E = G0(S, xe({}, e)), w = E.context(), g = s(0, w.offset, w.startLoc);
    return t && g.loc && (g.loc.source = S), g.body = A(E), e.onCacheKey && (g.cacheKey = e.onCacheKey(S)), w.currentType !== 13 && r(E, me.UNEXPECTED_LEXICAL_ANALYSIS, w.lastStartLoc, 0, S[w.offset] || ""), o(g, E.currentOffset(), E.currentPosition()), g;
  }
  return { parse: C };
}
function At(e) {
  if (e.type === 13)
    return "EOF";
  const t = (e.value || "").replace(/\r?\n/gu, "\\n");
  return t.length > 10 ? t.slice(0, 9) + "…" : t;
}
function tg(e, t = {}) {
  const n = {
    ast: e,
    helpers: /* @__PURE__ */ new Set()
  };
  return { context: () => n, helper: (o) => (n.helpers.add(o), o) };
}
function _l(e, t) {
  for (let n = 0; n < e.length; n++)
    ta(e[n], t);
}
function ta(e, t) {
  switch (e.type) {
    case 1:
      _l(e.cases, t), t.helper(
        "plural"
        /* HelperNameMap.PLURAL */
      );
      break;
    case 2:
      _l(e.items, t);
      break;
    case 6: {
      ta(e.key, t), t.helper(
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
function ng(e, t = {}) {
  const n = tg(e);
  n.helper(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  ), e.body && ta(e.body, n);
  const r = n.context();
  e.helpers = Array.from(r.helpers);
}
function rg(e) {
  const t = e.body;
  return t.type === 2 ? bl(t) : t.cases.forEach((n) => bl(n)), e;
}
function bl(e) {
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
      e.static = Zi(t);
      for (let n = 0; n < e.items.length; n++) {
        const r = e.items[n];
        (r.type === 3 || r.type === 9) && delete r.value;
      }
    }
  }
}
function Bn(e) {
  switch (e.t = e.type, e.type) {
    case 0: {
      const t = e;
      Bn(t.body), t.b = t.body, delete t.body;
      break;
    }
    case 1: {
      const t = e, n = t.cases;
      for (let r = 0; r < n.length; r++)
        Bn(n[r]);
      t.c = n, delete t.cases;
      break;
    }
    case 2: {
      const t = e, n = t.items;
      for (let r = 0; r < n.length; r++)
        Bn(n[r]);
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
      Bn(t.key), t.k = t.key, delete t.key, t.modifier && (Bn(t.modifier), t.m = t.modifier, delete t.modifier);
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
function sg(e, t) {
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
    const S = C ? r : "";
    l(s ? S + "  ".repeat(A) : S);
  }
  function u(A = !0) {
    const C = ++i.indentLevel;
    A && c(C);
  }
  function f(A = !0) {
    const C = --i.indentLevel;
    A && c(C);
  }
  function p() {
    c(i.indentLevel);
  }
  return {
    context: a,
    push: l,
    indent: u,
    deindent: f,
    newline: p,
    helper: (A) => `_${A}`,
    needIndent: () => i.needIndent
  };
}
function og(e, t) {
  const { helper: n } = e;
  e.push(`${n(
    "linked"
    /* HelperNameMap.LINKED */
  )}(`), Xn(e, t.key), t.modifier ? (e.push(", "), Xn(e, t.modifier), e.push(", _type")) : e.push(", undefined, _type"), e.push(")");
}
function ig(e, t) {
  const { helper: n, needIndent: r } = e;
  e.push(`${n(
    "normalize"
    /* HelperNameMap.NORMALIZE */
  )}([`), e.indent(r());
  const s = t.items.length;
  for (let o = 0; o < s && (Xn(e, t.items[o]), o !== s - 1); o++)
    e.push(", ");
  e.deindent(r()), e.push("])");
}
function ag(e, t) {
  const { helper: n, needIndent: r } = e;
  if (t.cases.length > 1) {
    e.push(`${n(
      "plural"
      /* HelperNameMap.PLURAL */
    )}([`), e.indent(r());
    const s = t.cases.length;
    for (let o = 0; o < s && (Xn(e, t.cases[o]), o !== s - 1); o++)
      e.push(", ");
    e.deindent(r()), e.push("])");
  }
}
function lg(e, t) {
  t.body ? Xn(e, t.body) : e.push("null");
}
function Xn(e, t) {
  const { helper: n } = e;
  switch (t.type) {
    case 0:
      lg(e, t);
      break;
    case 1:
      ag(e, t);
      break;
    case 2:
      ig(e, t);
      break;
    case 6:
      og(e, t);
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
const cg = (e, t = {}) => {
  const n = G(t.mode) ? t.mode : "normal", r = G(t.filename) ? t.filename : "message.intl";
  t.sourceMap;
  const s = t.breakLineCode != null ? t.breakLineCode : n === "arrow" ? ";" : `
`, o = t.needIndent ? t.needIndent : n !== "arrow", i = e.helpers || [], a = sg(e, {
    filename: r,
    breakLineCode: s,
    needIndent: o
  });
  a.push(n === "normal" ? "function __msg__ (ctx) {" : "(ctx) => {"), a.indent(o), i.length > 0 && (a.push(`const { ${Zi(i.map((u) => `${u}: _${u}`), ", ")} } = ctx`), a.newline()), a.push("return "), Xn(a, e), a.deindent(o), a.push("}"), delete e.helpers;
  const { code: l, map: c } = a.context();
  return {
    ast: e,
    code: l,
    map: c ? c.toJSON() : void 0
    // eslint-disable-line @typescript-eslint/no-explicit-any
  };
};
function ug(e, t = {}) {
  const n = xe({}, t), r = !!n.jit, s = !!n.minify, o = n.optimize == null ? !0 : n.optimize, a = eg(n).parse(e);
  return r ? (o && rg(a), s && Bn(a), { ast: a, code: "" }) : (ng(a, n), cg(a, n));
}
/*!
  * core-base v11.4.25
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
function fg() {
  typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (ln().__INTLIFY_PROD_DEVTOOLS__ = !1), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (ln().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1);
}
function xn(e) {
  return fe(e) && io(e) === 0 && (bt(e, "b") || bt(e, "body"));
}
const vf = ["b", "body"];
function Af(e) {
  return gn(e, vf);
}
const Of = ["c", "cases"];
function dg(e) {
  return gn(e, Of, []);
}
const Tf = ["s", "static"];
function Rf(e) {
  return gn(e, Tf);
}
const Cf = ["i", "items"];
function hg(e) {
  return gn(e, Cf, []);
}
const Pf = ["t", "type"];
function io(e) {
  return gn(e, Pf);
}
const Lf = ["v", "value"];
function ss(e, t) {
  const n = gn(e, Lf);
  if (n != null)
    return n;
  throw Nr(t);
}
const If = ["m", "modifier"];
function pg(e) {
  return gn(e, If);
}
const xf = ["k", "key"];
function mg(e) {
  const t = gn(e, xf);
  if (t)
    return t;
  throw Nr(
    6
    /* NodeTypes.Linked */
  );
}
function gn(e, t, n) {
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    if (bt(e, s) && e[s] != null)
      return e[s];
  }
  return n;
}
const Nf = [
  ...vf,
  ...Of,
  ...Tf,
  ...Cf,
  ...xf,
  ...If,
  ...Lf,
  ...Pf
];
function Nr(e) {
  return new Error(`unhandled node type: ${e}`);
}
function Do(e) {
  return (n) => gg(n, e);
}
function gg(e, t) {
  const n = Af(t);
  if (n == null)
    throw Nr(
      0
      /* NodeTypes.Resource */
    );
  if (io(n) === 1) {
    const o = dg(n);
    return e.plural(o.reduce((i, a) => [
      ...i,
      yl(e, a)
    ], []));
  } else
    return yl(e, n);
}
function yl(e, t) {
  const n = Rf(t);
  if (n != null)
    return e.type === "text" ? n : e.normalize([n]);
  {
    const r = hg(t).reduce((s, o) => [...s, gi(e, o)], []);
    return e.normalize(r);
  }
}
function gi(e, t) {
  const n = io(t);
  switch (n) {
    case 3:
      return ss(t, n);
    case 9:
      return ss(t, n);
    case 4: {
      const r = t;
      if (bt(r, "k") && r.k)
        return e.interpolate(e.named(r.k));
      if (bt(r, "key") && r.key)
        return e.interpolate(e.named(r.key));
      throw Nr(n);
    }
    case 5: {
      const r = t;
      if (bt(r, "i") && Ne(r.i))
        return e.interpolate(e.list(r.i));
      if (bt(r, "index") && Ne(r.index))
        return e.interpolate(e.list(r.index));
      throw Nr(n);
    }
    case 6: {
      const r = t, s = pg(r), o = mg(r);
      return e.linked(gi(e, o), s ? gi(e, s) : void 0, e.type);
    }
    case 7:
      return ss(t, n);
    case 8:
      return ss(t, n);
    default:
      throw new Error(`unhandled node on format message part: ${n}`);
  }
}
const kf = /* @__PURE__ */ Symbol("__staticMessage");
let El = be(), Sl = /* @__PURE__ */ new Map();
function wl(e, t) {
  const n = Af(t);
  if (n != null && io(n) !== 1) {
    const r = Rf(n);
    G(r) && (e[kf] = r);
  }
  return e;
}
function _g(e, t = {}) {
  let n = !1;
  const r = t.onError || V0;
  return t.onError = (s) => {
    n = !0, r(s);
  }, { ...ug(e, t), detectError: n };
}
// @__NO_SIDE_EFFECTS__
function bg(e, t) {
  if (!__INTLIFY_DROP_MESSAGE_COMPILER__ && G(e)) {
    ye(t.warnHtmlMessage) && t.warnHtmlMessage;
    const n = Sl.get(e);
    if (n)
      return n;
    const { ast: r, detectError: s } = _g(e, {
      ...t,
      location: !1,
      jit: !0
    }), o = Do(r);
    return s || Sl.set(e, wl(o, r)), o;
  } else {
    if (!xn(e))
      return (() => e);
    const n = e.cacheKey;
    if (n) {
      const r = El[n];
      return r || (El[n] = wl(Do(e), e));
    } else
      return Do(e);
  }
}
let kr = null;
function yg(e) {
  kr = e;
}
function Eg(e, t, n) {
  kr && kr.emit("i18n:init", {
    timestamp: Date.now(),
    i18n: e,
    version: t,
    meta: n
  });
}
const Sg = /* @__PURE__ */ wg("function:translate");
function wg(e) {
  return (t) => kr && kr.emit(e, t);
}
const Ht = {
  INVALID_ARGUMENT: H0,
  // 17
  INVALID_DATE_ARGUMENT: 18,
  INVALID_ISO_DATE_ARGUMENT: 19,
  NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
  NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
  NOT_SUPPORT_LOCALE_TYPE: 23
}, vg = 24;
function Vt(e) {
  return oo(e, null, void 0);
}
function na(e, t) {
  return t.locale != null ? vl(t.locale) : vl(e.locale);
}
let Fo;
function vl(e) {
  if (G(e))
    return e;
  if (ve(e)) {
    if (e.resolvedOnce && Fo != null)
      return Fo;
    if (e.constructor.name === "Function") {
      const t = e();
      if (f0(t))
        throw Vt(Ht.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
      return Fo = t;
    } else
      throw Vt(Ht.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
  } else
    throw Vt(Ht.NOT_SUPPORT_LOCALE_TYPE);
}
function Ag(e, t, n) {
  return [.../* @__PURE__ */ new Set([
    n,
    ...Oe(t) ? t : fe(t) ? Object.keys(t).filter((r) => r !== "default") : G(t) ? [t] : [n]
  ])];
}
function Og(e, t, n) {
  const r = G(n) ? n : Mr, s = e;
  let o;
  fe(t) ? (s.__localeChainObjectCache || (s.__localeChainObjectCache = /* @__PURE__ */ new WeakMap()), o = s.__localeChainObjectCache.get(t), o || (o = /* @__PURE__ */ new Map(), s.__localeChainObjectCache.set(t, o))) : (s.__localeChainCache || (s.__localeChainCache = /* @__PURE__ */ new Map()), o = s.__localeChainCache.get(t), o || (o = /* @__PURE__ */ new Map(), s.__localeChainCache.set(t, o)));
  const i = o.get(r);
  if (i)
    return i;
  const a = [];
  let l = [n];
  for (; Oe(l); )
    l = Al(a, l, t);
  const c = Oe(t) || !Se(t) ? t : t.default ? t.default : null;
  return l = G(c) ? [c] : c, Oe(l) && Al(a, l, !1), o.set(r, a), a;
}
function Al(e, t, n) {
  let r = !0;
  for (let s = 0; s < t.length && ye(r); s++) {
    const o = t[s];
    G(o) && (r = Tg(e, t[s], n));
  }
  return r;
}
function Tg(e, t, n) {
  let r;
  const s = t.split("-");
  do {
    const o = s.join("-");
    r = Rg(e, o, n), s.splice(-1, 1);
  } while (s.length && r === !0);
  return r;
}
function Rg(e, t, n) {
  let r = !1;
  if (!e.includes(t) && (r = !0, t)) {
    r = t[t.length - 1] !== "!";
    const s = t.replace(/!/g, "");
    e.push(s), (Oe(n) || Se(n)) && n[s] && (r = n[s]);
  }
  return r;
}
const _n = [];
_n[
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
_n[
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
_n[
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
_n[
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
_n[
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
_n[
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
_n[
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
const Cg = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
function Pg(e) {
  return Cg.test(e);
}
function Lg(e) {
  const t = e.charCodeAt(0), n = e.charCodeAt(e.length - 1);
  return t === n && (t === 34 || t === 39) ? e.slice(1, -1) : e;
}
function Ig(e) {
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
function xg(e) {
  const t = e.trim();
  return e.charAt(0) === "0" && isNaN(parseInt(e)) ? !1 : Pg(t) ? Lg(t) : "*" + t;
}
function Ng(e) {
  const t = [];
  let n = -1, r = 0, s = 0, o, i, a, l, c, u, f;
  const p = [];
  p[
    0
    /* Actions.APPEND */
  ] = () => {
    i === void 0 ? i = a : i += a;
  }, p[
    1
    /* Actions.PUSH */
  ] = () => {
    i !== void 0 && (t.push(i), i = void 0);
  }, p[
    2
    /* Actions.INC_SUB_PATH_DEPTH */
  ] = () => {
    p[
      0
      /* Actions.APPEND */
    ](), s++;
  }, p[
    3
    /* Actions.PUSH_SUB_PATH */
  ] = () => {
    if (s > 0)
      s--, r = 4, p[
        0
        /* Actions.APPEND */
      ]();
    else {
      if (s = 0, i === void 0 || (i = xg(i), i === !1))
        return !1;
      p[
        1
        /* Actions.PUSH */
      ]();
    }
  };
  function y() {
    const O = e[n + 1];
    if (r === 5 && O === "'" || r === 6 && O === '"')
      return n++, a = "\\" + O, p[
        0
        /* Actions.APPEND */
      ](), !0;
  }
  for (; r !== null; )
    if (n++, o = e[n], !(o === "\\" && y())) {
      if (l = Ig(o), f = _n[r], c = f[l] || f.l || 8, c === 8 || (r = c[0], c[1] !== void 0 && (u = p[c[1]], u && (a = o, u() === !1))))
        return;
      if (r === 7)
        return t;
    }
}
const Ol = /* @__PURE__ */ new Map();
function kg(e, t) {
  return fe(e) ? He(e, t) : null;
}
function Mg(e, t) {
  if (!fe(e))
    return null;
  let n = Ol.get(t);
  if (n || (n = Ng(t), n && Ol.set(t, n)), !n)
    return null;
  const r = n.length;
  let s = e, o = 0;
  for (; o < r; ) {
    const i = n[o];
    if (Nf.includes(i) && xn(s) || !fe(s))
      return null;
    const a = He(s, i);
    if (a === void 0 || ve(s))
      return null;
    s = a, o++;
  }
  return s;
}
const Dg = "11.4.25", ao = -1, Mr = "en-US", ks = "", Tl = (e) => `${e.charAt(0).toLocaleUpperCase()}${e.substr(1)}`;
function Fg() {
  return {
    upper: (e, t) => t === "text" && G(e) ? e.toUpperCase() : t === "vnode" && fe(e) && "__v_isVNode" in e ? e.children.toUpperCase() : e,
    lower: (e, t) => t === "text" && G(e) ? e.toLowerCase() : t === "vnode" && fe(e) && "__v_isVNode" in e ? e.children.toLowerCase() : e,
    capitalize: (e, t) => t === "text" && G(e) ? Tl(e) : t === "vnode" && fe(e) && "__v_isVNode" in e ? Tl(e.children) : e
  };
}
let Mf;
function Ug(e) {
  Mf = e;
}
let Df;
function jg(e) {
  Df = e;
}
let Ff;
function $g(e) {
  Ff = e;
}
let Uf = null;
const Hg = /* @__NO_SIDE_EFFECTS__ */ (e) => {
  Uf = e;
}, Vg = /* @__NO_SIDE_EFFECTS__ */ () => Uf;
let jf = null;
const Rl = (e) => {
  jf = e;
}, Bg = () => jf;
let Cl = 0;
function Wg(e = {}) {
  const t = ve(e.onWarn) ? e.onWarn : d0, n = G(e.version) ? e.version : Dg, r = G(e.locale) || ve(e.locale) ? e.locale : Mr, s = ve(r) ? Mr : r, o = Oe(e.fallbackLocale) || Se(e.fallbackLocale) || G(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : s, i = Se(e.messages) ? e.messages : Uo(s), a = Se(e.datetimeFormats) ? e.datetimeFormats : Uo(s), l = Se(e.numberFormats) ? e.numberFormats : Uo(s), c = xe(be(), e.modifiers, Fg()), u = e.pluralRules || be(), f = ve(e.missing) ? e.missing : null, p = ye(e.missingWarn) || In(e.missingWarn) ? e.missingWarn : !0, y = ye(e.fallbackWarn) || In(e.fallbackWarn) ? e.fallbackWarn : !0, O = !!e.fallbackFormat, A = !!e.unresolving, C = ve(e.postTranslation) ? e.postTranslation : null, S = Se(e.processor) ? e.processor : null, E = ye(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, w = !!e.escapeParameter, g = ve(e.messageCompiler) ? e.messageCompiler : Mf, L = ve(e.messageResolver) ? e.messageResolver : Df || kg, x = ve(e.localeFallbacker) ? e.localeFallbacker : Ff || Ag, T = fe(e.fallbackContext) ? e.fallbackContext : void 0, F = e, I = fe(F.__datetimeFormatters) ? F.__datetimeFormatters : /* @__PURE__ */ new Map(), W = fe(F.__numberFormatters) ? F.__numberFormatters : /* @__PURE__ */ new Map(), K = fe(F.__meta) ? F.__meta : {};
  Cl++;
  const M = {
    version: n,
    cid: Cl,
    locale: r,
    fallbackLocale: o,
    messages: i,
    modifiers: c,
    pluralRules: u,
    missing: f,
    missingWarn: p,
    fallbackWarn: y,
    fallbackFormat: O,
    unresolving: A,
    postTranslation: C,
    processor: S,
    warnHtmlMessage: E,
    escapeParameter: w,
    messageCompiler: g,
    messageResolver: L,
    localeFallbacker: x,
    fallbackContext: T,
    onWarn: t,
    __meta: K
  };
  return M.datetimeFormats = a, M.numberFormats = l, M.__datetimeFormatters = I, M.__numberFormatters = W, __INTLIFY_PROD_DEVTOOLS__ && Eg(M, n, K), M;
}
const Uo = (e) => ({ [e]: be() });
function $f(e, t, n, r, s) {
  const { missing: o, onWarn: i } = e;
  if (o !== null) {
    const a = o(e, n, t, s);
    return G(a) ? a : t;
  } else
    return t;
}
function Pl(e, t) {
  var r, s;
  const n = e;
  fe(t) ? (r = n.__localeChainObjectCache) == null || r.delete(t) : (s = n.__localeChainCache) == null || s.delete(t);
}
function os(e, t, n) {
  Pl(e, n), e.fallbackContext && Pl(e.fallbackContext, n), e.localeFallbacker(e, n, t);
}
function Kg(e, t) {
  return e === t ? !1 : e.split("-")[0] === t.split("-")[0];
}
function zg(e, t) {
  const n = t.indexOf(e);
  if (n === -1)
    return !1;
  for (let r = n + 1; r < t.length; r++)
    if (Kg(e, t[r]))
      return !0;
  return !1;
}
function Hf(e, t, n, r, s, o, i) {
  const { fallbackLocale: a, localeFallbacker: l, onWarn: c } = e, u = l(
    e,
    // eslint-disable-line @typescript-eslint/no-explicit-any
    a,
    n
  );
  for (let f = 0; f < u.length; f++) {
    const p = u[f], y = He(He(r, p) || {}, t);
    if (Se(y) && G(p))
      return p;
    $f(e, t, p, s, i);
  }
  return null;
}
function Vf(e, t, n) {
  let r = `${e}__${t}`;
  return Se(n) && !Xi(n) && (r = `${r}__${JSON.stringify(n)}`), r;
}
function Bf(e, t, n) {
  for (const r in n) {
    const s = `${t}__${r}`;
    for (const o of e.keys())
      (o === s || o.startsWith(`${s}__`)) && e.delete(o);
  }
}
function Wf(e, t, n, r) {
  const [, s, o, i] = e;
  let a = n;
  return G(s) ? t.key = s : Se(s) && Object.keys(s).forEach((l) => {
    r.includes(l) ? a[l] = s[l] : t[l] = s[l];
  }), G(o) ? t.locale = o : Se(o) && (a = o), Se(i) && (a = i), a;
}
function Ll(e, ...t) {
  const { datetimeFormats: n, unresolving: r, onWarn: s } = e, { __datetimeFormatters: o } = e;
  if (!G(t[0]) && !hf(t[0]) && !Ne(t[0]))
    return ks;
  const [i, a, l, c] = _i(...t), u = ye(l.missingWarn) ? l.missingWarn : e.missingWarn, f = ye(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn, p = !!l.part, y = na(e, l);
  if (!G(i) || i === "") {
    const E = new Intl.DateTimeFormat(y.replace(/!/g, ""), c);
    return p ? E.formatToParts(a) : E.format(a);
  }
  const O = Hf(e, i, y, n, u, f, "datetime format");
  if (!G(O))
    return r ? ao : i;
  const A = n[O][i], C = Vf(O, i, c);
  let S = o.get(C);
  return S || (S = new Intl.DateTimeFormat(O, xe({}, A, c)), o.set(C, S)), p ? S.formatToParts(a) : S.format(a);
}
const Kf = [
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
function _i(...e) {
  const [t] = e, n = be(), r = be();
  let s;
  if (G(t)) {
    const i = t.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
    if (!i)
      throw Vt(Ht.INVALID_ISO_DATE_ARGUMENT);
    const a = i[3] ? i[3].trim().startsWith("T") ? `${i[1].trim()}${i[3].trim()}` : `${i[1].trim()}T${i[3].trim()}` : i[1].trim();
    s = new Date(a);
    try {
      s.toISOString();
    } catch {
      throw Vt(Ht.INVALID_ISO_DATE_ARGUMENT);
    }
  } else if (hf(t)) {
    if (isNaN(t.getTime()))
      throw Vt(Ht.INVALID_DATE_ARGUMENT);
    s = t;
  } else if (Ne(t))
    s = t;
  else
    throw Vt(Ht.INVALID_ARGUMENT);
  const o = Wf(e, n, r, Kf);
  return [n.key || "", s, n, o];
}
function Il(e, t, n) {
  Bf(e.__datetimeFormatters, t, n);
}
function xl(e, ...t) {
  const { numberFormats: n, unresolving: r, onWarn: s } = e, { __numberFormatters: o } = e;
  if (!Ne(t[0]))
    return ks;
  const [i, a, l, c] = bi(...t), u = ye(l.missingWarn) ? l.missingWarn : e.missingWarn, f = ye(l.fallbackWarn) ? l.fallbackWarn : e.fallbackWarn, p = !!l.part, y = na(e, l);
  if (!G(i) || i === "") {
    const E = new Intl.NumberFormat(y.replace(/!/g, ""), c);
    return p ? E.formatToParts(a) : E.format(a);
  }
  const O = Hf(e, i, y, n, u, f, "number format");
  if (!G(O))
    return r ? ao : i;
  const A = n[O][i], C = Vf(O, i, c);
  let S = o.get(C);
  return S || (S = new Intl.NumberFormat(O, xe({}, A, c)), o.set(C, S)), p ? S.formatToParts(a) : S.format(a);
}
const zf = [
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
function bi(...e) {
  const [t] = e, n = be(), r = be();
  if (!Ne(t))
    throw Vt(Ht.INVALID_ARGUMENT);
  const s = t, o = Wf(e, n, r, zf);
  return [n.key || "", s, n, o];
}
function Nl(e, t, n) {
  Bf(e.__numberFormatters, t, n);
}
const qg = (e) => e, Gg = (e) => "", Yg = "text", Jg = (e) => e.length === 0 ? "" : Zi(e), Xg = gf;
function jo(e, t) {
  return e = Math.abs(e), t === 2 ? e === 1 ? 0 : 1 : Math.min(e, 2);
}
function Qg(e) {
  var n, r;
  const t = Ne(e.pluralIndex) ? e.pluralIndex : -1;
  return Ne((n = e.named) == null ? void 0 : n.count) ? e.named.count : Ne((r = e.named) == null ? void 0 : r.n) ? e.named.n : t;
}
function Zg(e = {}) {
  var E, w, g;
  const t = e.locale, n = Qg(e), r = G(t) && e.pluralRules && ve(He(e.pluralRules, t)) ? e.pluralRules[t] : jo, s = r === jo ? void 0 : jo, o = (L) => L[r(n, L.length, s)], i = e.list || [], a = (L) => i[L], l = e.named || be(), c = Ne(e.pluralIndex), u = (L) => {
    const x = pf(L) ? He(l, L) : l[L];
    return c && !x && (L === "count" || L === "n") ? e.pluralIndex : x;
  };
  function f(L, x) {
    const T = ve(e.messages) ? e.messages(L, !!x) : fe(e.messages) ? e.messages[L] : !1;
    return T || (e.parent ? e.parent.message(L) : Gg);
  }
  const p = (L) => e.modifiers ? He(e.modifiers, L) : qg, y = ve((E = e.processor) == null ? void 0 : E.normalize) ? e.processor.normalize : Jg, O = ve((w = e.processor) == null ? void 0 : w.interpolate) ? e.processor.interpolate : Xg, A = G((g = e.processor) == null ? void 0 : g.type) ? e.processor.type : Yg, S = {
    list: a,
    named: u,
    plural: o,
    linked: (L, ...x) => {
      const [T, F] = x;
      let I = "text", W = "";
      x.length === 1 ? fe(T) ? (W = T.modifier || W, I = T.type || I) : G(T) && (W = T || W) : x.length === 2 && (G(T) && (W = T || W), G(F) && (I = F || I));
      const K = f(L, !0)(S), M = K === "" || K === void 0 ? L : K, Y = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        I === "vnode" && Oe(M) && W ? M[0] : M
      );
      if (!W)
        return Y;
      const ae = p(W);
      return ve(ae) ? ae(Y, I) : Y;
    },
    message: f,
    type: A,
    interpolate: O,
    normalize: y,
    // custom message compilers read the values, so give them the same `count`
    // and `n` as `named()`
    values: xe(be(), i, l, c ? { count: u("count"), n: u("n") } : {})
  };
  return S;
}
const kl = () => "", Bt = (e) => ve(e), Ms = (e) => G(e) || xn(e) || Bt(e);
function Ml(e, ...t) {
  const { fallbackFormat: n, postTranslation: r, unresolving: s, messageCompiler: o, fallbackLocale: i, messages: a } = e, [l, c] = yi(...t), u = ye(c.missingWarn) ? c.missingWarn : e.missingWarn, f = ye(c.fallbackWarn) ? c.fallbackWarn : e.fallbackWarn, p = ye(c.escapeParameter) ? c.escapeParameter : e.escapeParameter, y = !!c.resolvedMessage, O = G(c.default) || ye(c.default) ? ye(c.default) ? o ? l : () => l : c.default : n ? o ? l : () => l : null, A = n || O != null && (G(O) || ve(O)), C = na(e, c);
  p && e1(c);
  let [S, E, w] = y ? [l, C, He(a, C) || be()] : qf(e, l, C, i, f, u), g = S, L = l;
  if (!y && !Ms(g) && A && (g = O, L = g), !y && (!Ms(g) || !G(E)))
    return s ? ao : l;
  let x = !1;
  const T = () => {
    x = !0;
  }, F = Bt(g) ? g : Gf(e, l, E, g, L, T);
  if (x)
    return g;
  const I = e.processor == null ? F[kf] : void 0, W = I === void 0 ? Zg(o1(e, E, w, c, p)) : void 0, K = r1(e, F, W, I);
  let M = r ? r(K, l) : K;
  if (p && G(M) && (M = j0(M)), __INTLIFY_PROD_DEVTOOLS__) {
    const Y = {
      timestamp: Date.now(),
      key: G(l) ? l : Bt(g) ? g.key : "",
      locale: E || (Bt(g) ? g.locale : ""),
      format: G(g) ? g : Bt(g) ? g.source : "",
      message: M
    };
    Y.meta = xe({}, e.__meta, /* @__PURE__ */ Vg() || {}), Sg(Y);
  }
  return M;
}
function e1(e) {
  if (Oe(e.list) && (e.list = e.list.map((t) => G(t) ? hi(t) : t)), fe(e.named)) {
    const t = e.named, n = be();
    for (const r of Object.keys(t)) {
      const s = t[r];
      n[r] = G(s) ? hi(s) : s;
    }
    e.named = n;
  }
}
function t1(e) {
  return G(e) ? e : hi(gf(e));
}
function n1(e, t) {
  return !t || ve(e == null ? void 0 : e.interpolate) ? e : xe({}, e, {
    interpolate: t1
  });
}
function qf(e, t, n, r, s, o) {
  const { messages: i, onWarn: a, messageResolver: l, localeFallbacker: c } = e, u = c(e, r, n);
  let f = be(), p, y = null;
  const O = "translate";
  for (let A = 0; A < u.length && (p = u[A], f = He(i, p) || be(), (y = l(f, t)) === null && (y = He(f, t)), !Ms(y)); A++)
    if (!zg(p, u)) {
      const C = $f(
        e,
        // eslint-disable-line @typescript-eslint/no-explicit-any
        t,
        p,
        o,
        O
      );
      C !== t && (y = C);
    }
  return [y, p, f];
}
function Gf(e, t, n, r, s, o) {
  const { messageCompiler: i, warnHtmlMessage: a } = e;
  if (Bt(r)) {
    const c = r;
    return c.locale = c.locale || n, c.key = c.key || t, c;
  }
  if (i == null) {
    const c = (() => r);
    return c.locale = n, c.key = t, c;
  }
  const l = i(r, s1(e, n, s, r, a, o));
  return l.locale = n, l.key = t, l.source = r, l;
}
function r1(e, t, n, r) {
  return n ? t(n) : r;
}
function yi(...e) {
  const [t, n, r] = e, s = be();
  if (!G(t) && !Ne(t) && !Bt(t) && !xn(t))
    throw Vt(Ht.INVALID_ARGUMENT);
  const o = Ne(t) ? String(t) : (Bt(t), t);
  return Ne(n) ? s.plural = n : G(n) ? s.default = n : Se(n) && !Xi(n) ? s.named = n : Oe(n) && (s.list = n), Ne(r) ? s.plural = r : G(r) ? s.default = r : Se(r) && xe(s, r), [o, s];
}
function s1(e, t, n, r, s, o) {
  return {
    locale: t,
    key: n,
    warnHtmlMessage: s,
    onError: (i) => {
      throw o && o(i), i;
    },
    onCacheKey: (i) => a0(t, n, i)
  };
}
function o1(e, t, n, r, s) {
  const { modifiers: o, pluralRules: i, messageResolver: a, fallbackLocale: l, fallbackWarn: c, missingWarn: u, fallbackContext: f } = e, y = {
    locale: t,
    modifiers: o,
    pluralRules: i,
    messages: (A, C) => {
      let S = a(n, A);
      if (S == null && (f || C)) {
        const [E, , w] = qf(
          f || e,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          A,
          t,
          l,
          c,
          u
        );
        S = E ?? a(w, A);
      }
      if (G(S) || xn(S)) {
        let E = !1;
        const g = Gf(e, A, t, S, A, () => {
          E = !0;
        });
        return E ? kl : g;
      } else return Bt(S) ? S : kl;
    }
  }, O = n1(e.processor, s);
  return O && (y.processor = O), r.list && (y.list = r.list), r.named && (y.named = r.named), Ne(r.plural) && (y.pluralIndex = r.plural), y;
}
fg();
/*!
  * vue-i18n v11.4.25
  * (c) 2026 kazuya kawaguchi
  * Released under the MIT License.
  */
const i1 = "11.4.25";
function a1() {
  typeof __VUE_I18N_FULL_INSTALL__ != "boolean" && (ln().__VUE_I18N_FULL_INSTALL__ = !0), typeof __VUE_I18N_LEGACY_API__ != "boolean" && (ln().__VUE_I18N_LEGACY_API__ = !0), typeof __INTLIFY_DROP_MESSAGE_COMPILER__ != "boolean" && (ln().__INTLIFY_DROP_MESSAGE_COMPILER__ = !1), typeof __INTLIFY_PROD_DEVTOOLS__ != "boolean" && (ln().__INTLIFY_PROD_DEVTOOLS__ = !1);
}
const tt = {
  // composer module errors
  UNEXPECTED_RETURN_TYPE: vg,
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
function it(e, ...t) {
  return oo(e, null, void 0);
}
const Ei = /* @__PURE__ */ mn("__translateVNode"), Si = /* @__PURE__ */ mn("__datetimeParts"), wi = /* @__PURE__ */ mn("__numberParts"), Yf = mn("__setPluralRules"), Jf = /* @__PURE__ */ mn("__injectWithOption"), Wn = /* @__PURE__ */ mn("__dispose");
let Xf = null;
{
  const e = ln().__VUE_INSTANCE_SETTERS__;
  Oe(e) && e.push((t) => {
    Xf = t;
  });
}
function sn(e) {
  return !!pf(e);
}
function Dr(e) {
  if (!fe(e) || xn(e))
    return e;
  for (const t in e)
    if (bt(e, t))
      if (!t.includes("."))
        fe(e[t]) && Dr(e[t]);
      else {
        const n = t.split("."), r = n.length - 1;
        let s = e, o = !1;
        for (let a = 0; a < r; a++) {
          if (n[a] === "__proto__")
            throw new Error(`unsafe key: ${n[a]}`);
          if (n[a] in s || (s[n[a]] = be()), !fe(s[n[a]])) {
            o = !0;
            break;
          }
          if (xn(s[n[a]]) && (Nf.includes(n[a + 1]) || n[a + 1] === "cacheKey")) {
            o = !0;
            break;
          }
          s = s[n[a]];
        }
        o || (s[n[r]] = e[t], delete e[t]);
        const i = s[n[r]];
        fe(i) && Dr(i);
      }
  return e;
}
function ra(e, t) {
  const { messages: n, __i18n: r, messageResolver: s, flatJson: o } = t, i = Se(n) ? n : Oe(r) ? be() : { [e]: be() };
  if (Oe(r) && r.forEach((a) => {
    if ("locale" in a && "resource" in a) {
      const { locale: l, resource: c } = a;
      if (l) {
        if (sn(l))
          return;
        i[l] = He(i, l) || be(), ds(c, i[l]);
      } else
        ds(c, i);
    } else
      G(a) && ds(JSON.parse(a), i);
  }), s == null && o)
    for (const a in i)
      bt(i, a) && Dr(i[a]);
  return i;
}
function Qf(e) {
  return e.type;
}
function Zf(e, t, n) {
  let r = fe(t.messages) ? t.messages : be();
  "__i18nGlobal" in n && (r = ra(e.locale.value, {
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
function Dl(e) {
  return Ve(Br, null, e, 0);
}
function Fr() {
  return Xf ?? Wr();
}
function ed(e) {
  return e.scope;
}
function td(e, t) {
  const n = ed(e);
  n.active ? n.run(() => ki(t)) : t();
}
const Fl = "__INTLIFY_META__", Ul = () => [], l1 = () => !1;
let jl = 0;
function $l(e) {
  return ((t, n, r, s) => e(n, r, Fr() || void 0, s));
}
const c1 = /* @__NO_SIDE_EFFECTS__ */ () => {
  const e = Fr();
  let t = null;
  return e && (t = Qf(e)[Fl]) ? { [Fl]: t } : null;
};
function Ds(e = {}) {
  const { __root: t, __injectWithOption: n } = e, r = t === void 0, s = e.flatJson, o = Ns ? he : au;
  let i = ye(e.inheritLocale) ? e.inheritLocale : !0;
  const a = o(
    // prettier-ignore
    t && i ? t.locale.value : G(e.locale) ? e.locale : Mr
  ), l = o(
    // prettier-ignore
    t && i ? t.fallbackLocale.value : G(e.fallbackLocale) || Oe(e.fallbackLocale) || Se(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : a.value
  ), c = o(ra(a.value, e)), u = o(Se(e.datetimeFormats) ? e.datetimeFormats : { [a.value]: {} }), f = o(Se(e.numberFormats) ? e.numberFormats : { [a.value]: {} });
  let p = t ? t.missingWarn : ye(e.missingWarn) || In(e.missingWarn) ? e.missingWarn : !0, y = t ? t.fallbackWarn : ye(e.fallbackWarn) || In(e.fallbackWarn) ? e.fallbackWarn : !0, O = t ? t.fallbackRoot : ye(e.fallbackRoot) ? e.fallbackRoot : !0, A = !!e.fallbackFormat, C = ve(e.missing) ? e.missing : null, S = ve(e.missing) ? $l(e.missing) : null, E = ve(e.postTranslation) ? e.postTranslation : null, w = t ? t.warnHtmlMessage : ye(e.warnHtmlMessage) ? e.warnHtmlMessage : !0, g = !!e.escapeParameter;
  const L = t ? t.modifiers : Se(e.modifiers) ? e.modifiers : {};
  let x = e.pluralRules || t && t.pluralRules, T;
  T = (() => {
    r && Rl(null);
    const P = {
      version: i1,
      locale: a.value,
      fallbackLocale: l.value,
      messages: c.value,
      modifiers: L,
      pluralRules: x,
      missing: S === null ? void 0 : S,
      missingWarn: p,
      fallbackWarn: y,
      fallbackFormat: A,
      unresolving: !0,
      postTranslation: E === null ? void 0 : E,
      warnHtmlMessage: w,
      escapeParameter: g,
      messageResolver: e.messageResolver,
      messageCompiler: e.messageCompiler,
      __meta: { framework: "vue" }
    };
    P.datetimeFormats = u.value, P.numberFormats = f.value;
    const k = Wg(P);
    return r && Rl(k), k;
  })(), os(T, a.value, l.value);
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
    r || (T.fallbackContext = Bg());
    try {
      return P();
    } finally {
      r || (T.fallbackContext = void 0);
    }
  }
  function M(P) {
    K(() => os(T, a.value, P));
  }
  const Y = Ie({
    get: () => l.value,
    set: (P) => {
      l.value = P, T.fallbackLocale = l.value, M(l.value);
    }
  }), ae = Ie(() => c.value), Re = /* @__PURE__ */ Ie(() => u.value), ee = /* @__PURE__ */ Ie(() => f.value);
  function Q() {
    return ve(E) ? E : null;
  }
  function ie(P) {
    E = P, T.postTranslation = P;
  }
  function _e() {
    return C;
  }
  function q(P) {
    P !== null && (S = $l(P)), C = P, T.missing = S;
  }
  const X = (P, k, ne, re, Ue, ut) => {
    I();
    let ft;
    try {
      __INTLIFY_PROD_DEVTOOLS__, ft = K(() => P(T));
    } finally {
      __INTLIFY_PROD_DEVTOOLS__;
    }
    if (ne !== "translate exists" && // for not `te` (e.g `t`)
    Ne(ft) && ft === ao || ne === "translate exists" && !ft) {
      const [Yr, ot] = k();
      return t && O ? re(t) : Ue(Yr);
    } else {
      if (ut(ft))
        return ft;
      throw it(tt.UNEXPECTED_RETURN_TYPE);
    }
  };
  function oe(...P) {
    return X((k) => Reflect.apply(Ml, null, [k, ...P]), () => yi(...P), "translate", (k) => Reflect.apply(k.t, k, [...P]), (k) => k, (k) => G(k));
  }
  function ce(...P) {
    const [k, ne, re] = P;
    if (re && !fe(re))
      throw it(tt.INVALID_ARGUMENT);
    return oe(k, ne, xe({ resolvedMessage: !0 }, re || {}));
  }
  function le(...P) {
    return X((k) => Reflect.apply(Ll, null, [k, ...P]), () => _i(...P), "datetime format", (k) => Reflect.apply(k.d, k, [...P]), () => ks, (k) => G(k) || Oe(k));
  }
  function Me(...P) {
    return X((k) => Reflect.apply(xl, null, [k, ...P]), () => bi(...P), "number format", (k) => Reflect.apply(k.n, k, [...P]), () => ks, (k) => G(k) || Oe(k));
  }
  function De(P) {
    return P.map((k) => G(k) || Ne(k) || ye(k) ? Dl(String(k)) : k);
  }
  const rt = {
    normalize: De,
    interpolate: (P) => P,
    type: "vnode"
  };
  function st(...P) {
    return X((k) => {
      let ne;
      const re = k;
      try {
        re.processor = rt, ne = Reflect.apply(Ml, null, [re, ...P]);
      } finally {
        re.processor = null;
      }
      return ne;
    }, () => yi(...P), "translate", (k) => k[Ei](...P), (k) => [Dl(k)], (k) => Oe(k));
  }
  function se(...P) {
    return X((k) => Reflect.apply(xl, null, [k, ...P]), () => bi(...P), "number format", (k) => k[wi](...P), Ul, (k) => G(k) || Oe(k));
  }
  function Fe(...P) {
    return X((k) => Reflect.apply(Ll, null, [k, ...P]), () => _i(...P), "datetime format", (k) => k[Si](...P), Ul, (k) => G(k) || Oe(k));
  }
  function _(P) {
    x = P, T.pluralRules = x;
  }
  function b(P, k) {
    const ne = D(P), re = T.messageResolver(ne, k);
    return re === null ? He(ne, k) : re;
  }
  function R(P, k) {
    return X(() => {
      if (!P)
        return !1;
      const ne = G(k) ? k : a.value, re = G(k) ? [ne] : T.localeFallbacker(T, l.value, ne);
      for (let Ue = 0; Ue < re.length; Ue++)
        if (Ms(b(re[Ue], P)))
          return !0;
      return !1;
    }, () => [P], "translate exists", (ne) => Reflect.apply(ne.te, ne, [P, k]), l1, (ne) => ye(ne));
  }
  function U(P) {
    let k = null;
    const ne = T.localeFallbacker(T, l.value, a.value);
    for (let re = 0; re < ne.length; re++) {
      const Ue = b(ne[re], P);
      if (Ue != null) {
        k = Ue;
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
  function V(P, k) {
    sn(P) || (s && Dr(k), c.value[P] = k, T.messages = c.value);
  }
  function d(P, k) {
    sn(P) || (c.value[P] = He(c.value, P) || {}, s && Dr(k), ds(k, c.value[P]), T.messages = c.value);
  }
  function m(P) {
    return He(u.value, P) || {};
  }
  function v(P, k) {
    sn(P) || (u.value[P] = k, T.datetimeFormats = u.value, Il(T, P, k));
  }
  function j(P, k) {
    sn(P) || (u.value[P] = xe(He(u.value, P) || {}, k), T.datetimeFormats = u.value, Il(T, P, k));
  }
  function H(P) {
    return He(f.value, P) || {};
  }
  function $(P, k) {
    sn(P) || (f.value[P] = k, T.numberFormats = f.value, Nl(T, P, k));
  }
  function z(P, k) {
    sn(P) || (f.value[P] = xe(He(f.value, P) || {}, k), T.numberFormats = f.value, Nl(T, P, k));
  }
  jl++, un(l, () => M(l.value), { deep: !0, flush: "sync" }), t && Ns && (un(t.locale, (P) => {
    i && (a.value = P, T.locale = P, os(T, a.value, l.value));
  }), un(t.fallbackLocale, (P) => {
    i && (l.value = P, T.fallbackLocale = l.value, os(T, a.value, l.value));
  }));
  const J = {
    id: jl,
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
      return p;
    },
    set missingWarn(P) {
      p = P, T.missingWarn = p;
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
    setLocaleMessage: V,
    mergeLocaleMessage: d,
    getPostTranslationHandler: Q,
    setPostTranslationHandler: ie,
    getMissingHandler: _e,
    setMissingHandler: q,
    [Yf]: _
  };
  return J.datetimeFormats = Re, J.numberFormats = ee, J.rt = ce, J.te = R, J.tm = N, J.d = le, J.n = Me, J.getDateTimeFormat = m, J.setDateTimeFormat = v, J.mergeDateTimeFormat = j, J.getNumberFormat = H, J.setNumberFormat = $, J.mergeNumberFormat = z, J[Jf] = n, J[Ei] = st, J[Si] = Fe, J[wi] = se, J;
}
const $o = /* @__PURE__ */ new WeakMap();
function Kn(e) {
  if (!In(e))
    return !e;
  let t = $o.get(e);
  return t || (t = new RegExp(`^(?![\\s\\S]*(?:${e.source}))`, e.flags.replace(/[gy]/g, "")), $o.set(e, t), $o.set(t, e)), t;
}
function u1(e) {
  const t = G(e.locale) ? e.locale : Mr, n = G(e.fallbackLocale) || Oe(e.fallbackLocale) || Se(e.fallbackLocale) || e.fallbackLocale === !1 ? e.fallbackLocale : t, r = ve(e.missing) ? e.missing : void 0, s = ye(e.silentTranslationWarn) || In(e.silentTranslationWarn) ? Kn(e.silentTranslationWarn) : !0, o = ye(e.silentFallbackWarn) || In(e.silentFallbackWarn) ? Kn(e.silentFallbackWarn) : !0, i = ye(e.fallbackRoot) ? e.fallbackRoot : !0, a = !!e.formatFallbackMessages, l = Se(e.modifiers) ? e.modifiers : {}, c = e.pluralizationRules, u = ve(e.postTranslation) ? e.postTranslation : void 0, f = G(e.warnHtmlInMessage) ? e.warnHtmlInMessage !== "off" : !0, p = !!e.escapeParameterHtml, y = ye(e.sync) ? e.sync : !0;
  let O = e.messages;
  if (Se(e.sharedMessages)) {
    const L = e.sharedMessages;
    O = Object.keys(L).reduce((T, F) => {
      if (sn(F))
        return T;
      const I = He(T, F) || (T[F] = {});
      return xe(I, L[F]), T;
    }, O || {});
  }
  const { __i18n: A, __root: C, __injectWithOption: S } = e, E = e.datetimeFormats, w = e.numberFormats, g = e.flatJson;
  return {
    locale: t,
    fallbackLocale: n,
    messages: O,
    flatJson: g,
    datetimeFormats: E,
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
    escapeParameter: p,
    messageResolver: e.messageResolver,
    inheritLocale: y,
    __i18n: A,
    __root: C,
    __injectWithOption: S
  };
}
function vi(e = {}) {
  const t = Ds(u1(e)), { __extender: n } = e, r = {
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
      return Kn(t.missingWarn);
    },
    set silentTranslationWarn(s) {
      t.missingWarn = Kn(s);
    },
    // silentFallbackWarn
    get silentFallbackWarn() {
      return Kn(t.fallbackWarn);
    },
    set silentFallbackWarn(s) {
      t.fallbackWarn = Kn(s);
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
function f1(e, t, n) {
  return {
    beforeCreate() {
      const r = Fr();
      if (!r)
        throw it(tt.UNEXPECTED_ERROR);
      const s = this.$options;
      if (s.i18n) {
        const i = xe({}, s.i18n);
        if (s.__i18n && (i.__i18n = s.__i18n), i.__root = t, this === this.$root)
          this.$i18n = Hl(e, i);
        else {
          i.__injectWithOption = !0, i.__extender = n.__vueI18nExtend, this.$i18n = vi(i);
          const a = this.$i18n;
          a.__extender && (a.__disposer = a.__extender(this.$i18n));
        }
      } else if (s.__i18n)
        if (this === this.$root)
          this.$i18n = Hl(e, s);
        else {
          this.$i18n = vi({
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
      s.__i18nGlobal && Zf(t, s, s), this.$t = (...i) => this.$i18n.t(...i), this.$rt = (...i) => this.$i18n.rt(...i), this.$te = (i, a) => this.$i18n.te(i, a), this.$d = (...i) => this.$i18n.d(...i), this.$n = (...i) => this.$i18n.n(...i), this.$tm = (i) => this.$i18n.tm(i), n.__setInstance(r, this.$i18n);
      const o = this.$i18n;
      td(r, () => {
        o.__disposer && (o.__disposer(), delete o.__disposer, delete o.__extender), n.__deleteInstance(r);
      });
    },
    mounted() {
    },
    unmounted() {
      const r = Fr();
      if (!r)
        throw it(tt.UNEXPECTED_ERROR);
      const s = this.$i18n;
      s && (delete this.$t, delete this.$rt, delete this.$te, delete this.$d, delete this.$n, delete this.$tm, s != null && s.__disposer && (s.__disposer(), delete s.__disposer, delete s.__extender), n.__deleteInstance(r), delete this.$i18n);
    }
  };
}
function Hl(e, t) {
  e.locale = t.locale || e.locale, e.fallbackLocale = t.fallbackLocale || e.fallbackLocale, e.missing = t.missing || e.missing, e.silentTranslationWarn = t.silentTranslationWarn || e.silentFallbackWarn, e.silentFallbackWarn = t.silentFallbackWarn || e.silentFallbackWarn, e.formatFallbackMessages = t.formatFallbackMessages || e.formatFallbackMessages, e.postTranslation = t.postTranslation || e.postTranslation, e.warnHtmlInMessage = t.warnHtmlInMessage || e.warnHtmlInMessage, e.escapeParameterHtml = t.escapeParameterHtml || e.escapeParameterHtml, e.sync = t.sync || e.sync, e.__composer[Yf](t.pluralizationRules || e.pluralizationRules);
  const n = ra(e.locale, {
    messages: t.messages,
    __i18n: t.__i18n
  });
  return Object.keys(n).forEach((r) => e.mergeLocaleMessage(r, n[r])), t.datetimeFormats && Object.keys(t.datetimeFormats).forEach((r) => e.mergeDateTimeFormat(r, t.datetimeFormats[r])), t.numberFormats && Object.keys(t.numberFormats).forEach((r) => e.mergeNumberFormat(r, t.numberFormats[r])), e;
}
const sa = {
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
function d1({ slots: e }, t) {
  return t.length === 1 && t[0] === "default" ? (e.default ? e.default() : []).reduce((r, s) => [
    ...r,
    // prettier-ignore
    ...s.type === We ? s.children : [s]
  ], []) : t.reduce((n, r) => {
    const s = e[r];
    return s && (n[r] = s()), n;
  }, be());
}
function nd() {
  return We;
}
const h1 = /* @__PURE__ */ Qn({
  /* eslint-disable */
  name: "i18n-t",
  props: xe({
    keypath: {
      type: String,
      required: !0
    },
    plural: {
      type: [Number, String],
      validator: (e) => Ne(e) || !isNaN(e)
    }
  }, sa),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const { slots: n, attrs: r } = t, s = e.i18n || oa({
      useScope: e.scope,
      __useComponent: !0
    });
    return () => {
      const o = () => {
        const l = Object.keys(n).filter((f) => f[0] !== "_"), c = be();
        e.locale && (c.locale = e.locale), e.plural !== void 0 && (c.plural = G(e.plural) ? +e.plural : e.plural);
        const u = d1(t, l);
        return s[Ei](e.keypath, u, c);
      }, i = xe(be(), r), a = G(e.tag) || fe(e.tag) ? e.tag : nd();
      return fe(a) ? Kt(a, i, { default: o }) : Kt(a, i, o());
    };
  }
}), Vl = h1;
function p1(e) {
  return Oe(e) && !G(e[0]);
}
function rd(e, t, n, r) {
  const { slots: s, attrs: o } = t;
  return () => {
    const i = () => {
      const c = { part: !0 };
      let u = be();
      e.locale && (c.locale = e.locale), G(e.format) ? c.key = e.format : fe(e.format) && (G(e.format.key) && (c.key = e.format.key), u = Object.keys(e.format).reduce((y, O) => n.includes(O) ? xe(be(), y, { [O]: e.format[O] }) : y, be()));
      const f = r(e.value, c, u);
      let p = [c.key];
      return Oe(f) ? p = f.map((y, O) => {
        const A = s[y.type], C = A ? A({ [y.type]: y.value, index: O, parts: f }) : [y.value];
        return p1(C) && (C[0].key = `${y.type}-${O}`), C;
      }) : G(f) && (p = [f]), p;
    }, a = xe(be(), o), l = G(e.tag) || fe(e.tag) ? e.tag : nd();
    return fe(l) ? Kt(l, a, { default: i }) : Kt(l, a, i());
  };
}
const m1 = /* @__PURE__ */ Qn({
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
  }, sa),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const n = e.i18n || oa({
      useScope: e.scope,
      __useComponent: !0
    });
    return rd(e, t, zf, (...r) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      n[wi](...r)
    ));
  }
}), Bl = m1;
function g1(e, t) {
  const n = e;
  if (e.mode === "composition")
    return n.__getInstance(t) || e.global;
  {
    const r = n.__getInstance(t);
    return r != null ? r.__composer : e.global.__composer;
  }
}
function _1(e) {
  const t = (i) => {
    const { instance: a, value: l } = i;
    if (!a || !a.$)
      throw it(tt.UNEXPECTED_ERROR);
    const c = g1(e, a.$), u = Wl(l);
    return [
      Reflect.apply(c.t, c, [...Kl(u)]),
      c
    ];
  };
  return {
    created: (i, a) => {
      const [l, c] = t(a);
      if (Ns) {
        const u = ed(a.instance.$);
        u.active && (i.__i18nWatcher = u.run(() => un(c.locale, () => {
          a.instance && a.instance.$forceUpdate();
        })));
      }
      i.__composer = c, i.textContent = l;
    },
    unmounted: (i) => {
      Ns && i.__i18nWatcher && (i.__i18nWatcher(), i.__i18nWatcher = void 0, delete i.__i18nWatcher), i.__composer && (i.__composer = void 0, delete i.__composer);
    },
    beforeUpdate: (i, { value: a }) => {
      if (i.__composer) {
        const l = i.__composer, c = Wl(a);
        i.textContent = Reflect.apply(l.t, l, [
          ...Kl(c)
        ]);
      }
    },
    getSSRProps: (i) => {
      const [a] = t(i);
      return { textContent: a };
    }
  };
}
function Wl(e) {
  if (G(e))
    return { path: e };
  if (Se(e)) {
    if (!("path" in e))
      throw it(tt.REQUIRED_VALUE, "path");
    return e;
  } else
    throw it(tt.INVALID_VALUE);
}
function Kl(e) {
  const { path: t, locale: n, args: r, choice: s, plural: o } = e, i = {}, a = r || {};
  return G(n) && (i.locale = n), Ne(s) && (i.plural = s), Ne(o) && (i.plural = o), [t, a, i];
}
function b1(e, t, ...n) {
  const r = Se(n[0]) ? n[0] : {};
  (ye(r.globalInstall) ? r.globalInstall : !0) && ([Vl.name, "I18nT"].forEach((o) => e.component(o, Vl)), [Bl.name, "I18nN"].forEach((o) => e.component(o, Bl)), [Gl.name, "I18nD"].forEach((o) => e.component(o, Gl))), e.directive("t", _1(t));
}
const y1 = /* @__PURE__ */ mn("global-vue-i18n");
function E1(e = {}) {
  const t = __VUE_I18N_LEGACY_API__ && ye(e.legacy) ? e.legacy : __VUE_I18N_LEGACY_API__, n = ye(e.globalInjection) ? e.globalInjection : !0, r = /* @__PURE__ */ new Map(), [s, o] = S1(e, t), i = /* @__PURE__ */ mn("");
  function a(f) {
    return r.get(f) || null;
  }
  function l(f, p) {
    r.set(f, p);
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
    install(f, ...p) {
      if (f.__VUE_I18N_SYMBOL__ = i, f.provide(f.__VUE_I18N_SYMBOL__, u), Se(p[0])) {
        const A = p[0];
        u.__composerExtend = A.__composerExtend, u.__vueI18nExtend = A.__vueI18nExtend;
      }
      let y = null;
      !t && n && (y = C1(f, u.global)), __VUE_I18N_FULL_INSTALL__ && b1(f, u, ...p), __VUE_I18N_LEGACY_API__ && t && f.mixin(f1(o, o.__composer, u));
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
function oa(e = {}) {
  const t = Fr();
  if (t == null)
    throw it(tt.MUST_BE_CALL_SETUP_TOP);
  if (!t.isCE && t.appContext.app != null && !t.appContext.app.__VUE_I18N_SYMBOL__)
    throw it(tt.NOT_INSTALLED);
  const n = w1(t), r = A1(n), s = Qf(t), o = v1(e, s);
  if (o === "global")
    return Zf(r, e, s), r;
  if (o === "parent") {
    let l = zl(n, t, e.__useComponent);
    return l == null && (l = r), l;
  }
  if (o === "isolated") {
    if (n.mode !== "composition")
      throw it(tt.NOT_AVAILABLE_COMPOSITION_IN_LEGACY);
    const l = n, c = xe({}, e), u = zl(n, t);
    c.__root = u || r;
    const f = Ds(c);
    return l.__composerExtend && (f[Wn] = l.__composerExtend(f)), Ni() && ki(() => {
      const y = f[Wn];
      y && (y(), delete f[Wn]);
    }), f;
  }
  const i = n;
  let a = i.__getInstance(t);
  if (a == null) {
    const l = xe({}, e);
    "__i18n" in s && (l.__i18n = s.__i18n), r && (l.__root = r), a = Ds(l), i.__composerExtend && (a[Wn] = i.__composerExtend(a)), i.__setInstance(t, a), T1(i, t, a);
  }
  return a;
}
function S1(e, t) {
  const n = xi(), r = __VUE_I18N_LEGACY_API__ && t ? n.run(() => vi(e)) : n.run(() => Ds(e));
  if (r == null)
    throw it(tt.UNEXPECTED_ERROR);
  return [n, r];
}
function w1(e) {
  const t = Et(e.isCE ? y1 : e.appContext.app.__VUE_I18N_SYMBOL__);
  if (!t)
    throw it(e.isCE ? tt.NOT_INSTALLED_WITH_PROVIDE : tt.UNEXPECTED_ERROR);
  return t;
}
function v1(e, t) {
  return Xi(e) ? "__i18n" in t ? "local" : "global" : e.useScope ? e.useScope : "local";
}
function A1(e) {
  return e.mode === "composition" ? e.global : e.global.__composer;
}
function zl(e, t, n = !1) {
  let r = null;
  const s = t.root;
  let o = O1(t, n);
  for (; o != null; ) {
    const i = e;
    if (e.mode === "composition")
      r = i.__getInstance(o);
    else if (__VUE_I18N_LEGACY_API__) {
      const a = i.__getInstance(o);
      a != null && (r = a.__composer, n && r && !r[Jf] && (r = null));
    }
    if (r != null || s === o)
      break;
    o = o.parent;
  }
  return r;
}
function O1(e, t = !1) {
  return e == null ? null : t && e.vnode.ctx || e.parent;
}
function T1(e, t, n) {
  Wi(() => {
  }, t), td(t, () => {
    const r = n;
    e.__deleteInstance(t);
    const s = r[Wn];
    s && (s(), delete r[Wn]);
  });
}
const R1 = [
  "locale",
  "fallbackLocale",
  "availableLocales"
], ql = ["t", "rt", "d", "n", "tm", "te"];
function C1(e, t) {
  const n = /* @__PURE__ */ Object.create(null);
  return R1.forEach((s) => {
    const o = Object.getOwnPropertyDescriptor(t, s);
    if (!o)
      throw it(tt.UNEXPECTED_ERROR);
    const i = /* @__PURE__ */ Ce(o.value) ? {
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
  }), e.config.globalProperties.$i18n = n, ql.forEach((s) => {
    const o = Object.getOwnPropertyDescriptor(t, s);
    if (!o || !o.value)
      throw it(tt.UNEXPECTED_ERROR);
    Object.defineProperty(e.config.globalProperties, `$${s}`, o);
  }), () => {
    delete e.config.globalProperties.$i18n, ql.forEach((s) => {
      delete e.config.globalProperties[`$${s}`];
    });
  };
}
const P1 = /* @__PURE__ */ Qn({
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
  }, sa),
  /* eslint-enable */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setup(e, t) {
    const n = e.i18n || oa({
      useScope: e.scope,
      __useComponent: !0
    });
    return rd(e, t, Kf, (...r) => (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      n[Si](...r)
    ));
  }
}), Gl = P1;
a1();
Ug(bg);
jg(Mg);
$g(Og);
if (__INTLIFY_PROD_DEVTOOLS__) {
  const e = ln();
  e.__INTLIFY__ = !0, yg(e.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
}
const L1 = "sub2api_locale", ia = "en", I1 = {
  en: () => import("./index-bGkenXMy.js"),
  zh: () => import("./index-Ggxg-c7Q.js")
};
function sd(e) {
  return e === "en" || e === "zh";
}
function x1() {
  const e = localStorage.getItem(L1);
  return e && sd(e) ? e : navigator.language.toLowerCase().startsWith("zh") ? "zh" : ia;
}
const Yn = E1({
  legacy: !1,
  locale: x1(),
  fallbackLocale: ia,
  messages: {},
  // 禁用 HTML 消息警告 - 引导步骤使用富文本内容（driver.js 支持 HTML）
  // 这些内容是内部定义的，不存在 XSS 风险
  warnHtmlMessage: !1
}), Yl = /* @__PURE__ */ new Set();
async function od(e) {
  if (Yl.has(e))
    return;
  const t = I1[e], n = await t();
  Yn.global.setLocaleMessage(e, n.default), Yl.add(e);
}
async function N1() {
  const e = id();
  await od(e), document.documentElement.setAttribute("lang", e);
}
function id() {
  const e = Yn.global.locale.value;
  return sd(e) ? e : ia;
}
function ad(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: k1 } = Object.prototype, { getPrototypeOf: Yt } = Object, { iterator: zr, toStringTag: ld } = Symbol, Jt = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), cd = (e) => typeof e == "string" && (e === "__proto__" || e === "constructor" || e === "prototype"), lo = (e, t, n) => e === Object.prototype || !n && t === null, M1 = (e) => {
  if (!Object.isExtensible(e))
    return !1;
  const t = Object.getOwnPropertyNames(e);
  return Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)), t.every((n) => {
    if (cd(n))
      return !1;
    const r = Object.getOwnPropertyDescriptor(e, n);
    return !!r && r.configurable && r.writable === !0;
  });
}, aa = (e, t) => {
  let n = e;
  const r = [];
  for (; n != null; ) {
    if (r.indexOf(n) !== -1)
      return !1;
    r.push(n);
    const s = Yt(n);
    if (lo(n, s, n === e))
      return !1;
    if (Jt(n, t))
      return !0;
    n = s;
  }
  return !1;
}, D1 = (e, t) => e != null && aa(e, t) ? e[t] : void 0, F1 = (e) => {
  if (e == null || typeof e != "object" && typeof e != "function")
    return e;
  const t = Yt(e);
  if (t === null && M1(e))
    return e;
  const n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), s = [];
  let o = e;
  for (; o != null && s.indexOf(o) === -1; ) {
    s.push(o);
    const i = o === e ? t : Yt(o);
    if (lo(o, i, o === e))
      break;
    const a = Object.getOwnPropertyNames(o);
    Object.getOwnPropertySymbols && a.push(...Object.getOwnPropertySymbols(o));
    for (const l of a)
      cd(l) || Jt(r, l) || (n[l] = e[l], r[l] = !0);
    o = i;
  }
  return n;
}, la = /* @__PURE__ */ ((e) => (t) => {
  const n = k1.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), gt = (e) => (e = e.toLowerCase(), (t) => la(t) === e), co = (e) => (t) => typeof t === e, { isArray: Nn } = Array, kn = co("undefined");
function Zn(e) {
  return e !== null && !kn(e) && e.constructor !== null && !kn(e.constructor) && nt(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const ud = gt("ArrayBuffer");
function U1(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && ud(e.buffer), t;
}
const j1 = co("string"), nt = co("function"), $1 = co("number"), er = (e) => e !== null && typeof e == "object", H1 = (e) => e === !0 || e === !1, hs = (e) => {
  if (!er(e))
    return !1;
  const t = Yt(e);
  return (t === null || t === Object.prototype || Yt(t) === null) && // Treat own Symbol.toStringTag or Symbol.iterator members as evidence the
  // value is tagged/iterable, ignoring members reachable only through shared
  // or terminal prototype boundaries. This is exactly what
  // hasOwnInPrototypeChain(val, prop) computes here: every prototype admitted
  // above (null, Object.prototype, or a terminal null-prototype template) is
  // a boundary, so the walk never inspects anything but `val`'s own members,
  // and stops before even those when `val` is itself the boundary
  // Object.prototype. Checking that inline avoids allocating the walker's
  // `seen` list twice per call on the mergeConfig / merge hot path.
  (lo(e, t, !0) || !Jt(e, ld) && !Jt(e, zr));
}, V1 = (e) => {
  if (!er(e) || Zn(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, B1 = gt("Date"), W1 = gt("File"), K1 = (e) => !!(e && typeof e.uri < "u"), z1 = (e) => e && typeof e.getParts < "u", q1 = gt("Blob"), G1 = gt("FileList"), Y1 = gt("Set"), J1 = (e) => er(e) && nt(e.pipe);
function X1() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Jl = X1(), Xl = typeof Jl.FormData < "u" ? Jl.FormData : void 0, Q1 = (e) => {
  if (!e) return !1;
  if (Xl && e instanceof Xl) return !0;
  const t = Yt(e);
  if (!t || t === Object.prototype || !nt(e.append)) return !1;
  const n = la(e);
  return n === "formdata" || // detect form-data instance
  n === "object" && nt(e.toString) && e.toString() === "[object FormData]";
}, Z1 = gt("URLSearchParams"), [e_, t_, n_, r_] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(gt), s_ = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function qr(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, s;
  if (typeof e != "object" && (e = [e]), Nn(e))
    for (r = 0, s = e.length; r < s; r++)
      t.call(null, e[r], r, e);
  else {
    if (Zn(e))
      return;
    const o = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = o.length;
    let a;
    for (r = 0; r < i; r++)
      a = o[r], t.call(null, e[a], a, e);
  }
}
function o_(e, t) {
  if (Zn(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, s;
  for (; r-- > 0; )
    if (s = n[r], t === s.toLowerCase())
      return s;
  return null;
}
const Tn = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, fd = (e) => !kn(e) && e !== Tn;
function Ai(...e) {
  const { caseless: t, skipUndefined: n } = fd(this) && this || {}, r = {}, s = t ? /* @__PURE__ */ Object.create(null) : null, o = (i, a) => {
    if (a === "__proto__" || a === "constructor" || a === "prototype")
      return;
    let l = a;
    if (s && typeof a == "string") {
      const u = a.toLowerCase(), f = s[u];
      f !== void 0 && Jt(r, f) ? l = f : s[u] = a;
    }
    const c = Jt(r, l) ? r[l] : void 0;
    hs(c) && hs(i) ? r[l] = Ai(c, i) : hs(i) ? r[l] = Ai({}, i) : Nn(i) ? r[l] = i.slice() : (!n || !kn(i)) && (r[l] = i);
  };
  for (let i = 0, a = e.length; i < a; i++) {
    const l = e[i];
    if (!l || Zn(l))
      continue;
    if (typeof l != "object" || Nn(l)) {
      qr(l, o);
      continue;
    }
    const c = Object.keys(l);
    for (let f = 0, p = c.length; f < p; f++)
      o(l[c[f]], c[f]);
    if (!Object.getOwnPropertySymbols)
      continue;
    const u = Object.getOwnPropertySymbols(l);
    for (let f = 0; f < u.length; f++) {
      const p = u[f];
      __.call(l, p) && o(l[p], p);
    }
  }
  return r;
}
const i_ = (e, t, n, { allOwnKeys: r } = {}) => (qr(
  t,
  (s, o) => {
    n && nt(s) ? Object.defineProperty(e, o, {
      // Null-proto descriptor so a polluted Object.prototype.get cannot
      // hijack defineProperty's accessor-vs-data resolution.
      __proto__: null,
      value: ad(s, n),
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
), e), a_ = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), l_ = (e, t, n, r) => {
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
}, c_ = (e, t, n, r) => {
  let s, o, i;
  const a = {};
  if (t = t || {}, e == null) return t;
  do {
    for (s = Object.getOwnPropertyNames(e), o = s.length; o-- > 0; )
      i = s[o], (!r || r(i, e, t)) && !a[i] && (t[i] = e[i], a[i] = !0);
    e = n !== !1 && Yt(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, u_ = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, f_ = (e) => {
  if (!e) return null;
  if (Nn(e)) return e;
  let t = e.length;
  if (!Number.isSafeInteger(t) || t < 0 || t > 4294967295) return null;
  const n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  let s = e;
  for (; s != null && n.size < t; ) {
    if (r.has(s)) return null;
    r.add(s);
    const i = Yt(s);
    if (lo(s, i, s === e)) break;
    Object.getOwnPropertyNames(s).forEach((a) => {
      const l = +a;
      Number.isInteger(l) && l >= 0 && l < t && String(l) === a && Jt(s, a) && n.add(l);
    }), s = i;
  }
  if (n.size !== t) return null;
  const o = new Array(t);
  for (; t-- > 0; )
    o[t] = e[t];
  return o;
}, d_ = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Yt(Uint8Array)), h_ = (e, t) => {
  const r = (e && e[zr]).call(e);
  let s;
  for (; (s = r.next()) && !s.done; ) {
    const o = s.value;
    t.call(e, o[0], o[1]);
  }
}, p_ = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, m_ = gt("HTMLFormElement"), g_ = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, s) {
  return r.toUpperCase() + s;
}), { propertyIsEnumerable: __ } = Object.prototype, b_ = gt("RegExp"), dd = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  qr(n, (s, o) => {
    let i;
    (i = t(s, o, e)) !== !1 && (r[o] = i || s);
  }), Object.defineProperties(e, r);
}, y_ = (e) => {
  dd(e, (t, n) => {
    if (nt(e) && ["arguments", "caller", "callee"].includes(n))
      return !1;
    const r = e[n];
    if (nt(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, E_ = (e, t) => {
  const n = {}, r = (s) => {
    s.forEach((o) => {
      n[o] = !0;
    });
  };
  return Nn(e) ? r(e) : r(String(e).split(t)), n;
}, S_ = () => {
}, w_ = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function v_(e) {
  return !!(e && nt(e.append) && e[ld] === "FormData" && e[zr]);
}
const A_ = (e, t) => {
  const n = /* @__PURE__ */ new WeakSet(), r = nt(t) ? t : null, s = (o) => {
    if (er(o)) {
      if (n.has(o))
        return;
      if (Zn(o))
        return o;
      if (!("toJSON" in o)) {
        n.add(o);
        let i;
        if (Y1(o)) {
          i = [];
          for (const a of o) {
            const l = s(r ? r(a, void 0) : a);
            !kn(l) && i.push(l);
          }
        } else
          i = Nn(o) ? [] : {}, qr(o, (a, l) => {
            const c = s(r ? r(a, l) : a);
            !kn(c) && (i[l] = c);
          });
        return n.delete(o), i;
      }
    }
    return o;
  };
  return s(e);
}, O_ = gt("AsyncFunction"), T_ = (e) => e && (er(e) || nt(e)) && nt(e.then) && nt(e.catch), hd = ((e, t) => e ? setImmediate : t ? ((n, r) => (Tn.addEventListener(
  "message",
  ({ source: s, data: o }) => {
    s === Tn && o === n && r.length && r.shift()();
  },
  !1
), (s) => {
  r.push(s), Tn.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", nt(Tn.postMessage)), R_ = typeof queueMicrotask < "u" ? queueMicrotask.bind(Tn) : typeof process < "u" && process.nextTick || hd, pd = (e) => e != null && nt(e[zr]), C_ = (e) => e != null && aa(e, zr) && pd(e), h = {
  isArray: Nn,
  isArrayBuffer: ud,
  isBuffer: Zn,
  isFormData: Q1,
  isArrayBufferView: U1,
  isString: j1,
  isNumber: $1,
  isBoolean: H1,
  isObject: er,
  isPlainObject: hs,
  isEmptyObject: V1,
  isReadableStream: e_,
  isRequest: t_,
  isResponse: n_,
  isHeaders: r_,
  isUndefined: kn,
  isDate: B1,
  isFile: W1,
  isReactNativeBlob: K1,
  isReactNative: z1,
  isBlob: q1,
  isRegExp: b_,
  isFunction: nt,
  isStream: J1,
  isURLSearchParams: Z1,
  isTypedArray: d_,
  isFileList: G1,
  forEach: qr,
  merge: Ai,
  extend: i_,
  trim: s_,
  stripBOM: a_,
  inherits: l_,
  toFlatObject: c_,
  kindOf: la,
  kindOfTest: gt,
  endsWith: u_,
  toArray: f_,
  forEachEntry: h_,
  matchAll: p_,
  isHTMLForm: m_,
  hasOwnProperty: Jt,
  hasOwnProp: Jt,
  // an alias to avoid ESLint no-prototype-builtins detection
  hasOwnInPrototypeChain: aa,
  getSafeProp: D1,
  toSafeFlatObject: F1,
  reduceDescriptors: dd,
  freezeMethods: y_,
  toObjectSet: E_,
  toCamelCase: g_,
  noop: S_,
  toFiniteNumber: w_,
  findKey: o_,
  global: Tn,
  isContextDefined: fd,
  isSpecCompliantForm: v_,
  toJSONObject: A_,
  isAsyncFn: O_,
  isThenable: T_,
  setImmediate: hd,
  asap: R_,
  isIterable: pd,
  isSafeIterable: C_
}, P_ = h.toObjectSet([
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
]), L_ = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  let n, r, s;
  return e && e.split(`
`).forEach(function(i) {
    s = i.indexOf(":"), n = i.substring(0, s).trim().toLowerCase(), r = i.substring(s + 1).trim();
    const a = h.hasOwnProp(t, n);
    !n || a && h.hasOwnProp(P_, n) || (n === "set-cookie" ? a ? t[n].push(r) : t[n] = [r] : t[n] = a ? t[n] + ", " + r : r);
  }), t;
};
function I_(e) {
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
const x_ = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), N_ = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function ca(e, t) {
  return h.isArray(e) ? e.map((n) => ca(n, t)) : I_(String(e).replace(t, ""));
}
const k_ = (e) => ca(e, x_), M_ = (e) => ca(e, N_);
function md(e) {
  const t = /* @__PURE__ */ Object.create(null);
  return h.forEach(e.toJSON(), (n, r) => {
    t[r] = M_(n);
  }), t;
}
const Ql = Symbol("internals");
function ir(e) {
  return e && String(e).trim().toLowerCase();
}
function ps(e) {
  return e === !1 || e == null ? e : h.isArray(e) ? e.map(ps) : k_(String(e));
}
function D_(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const F_ = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function Ho(e) {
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
function U_(e) {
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
function j_(e) {
  const t = /* @__PURE__ */ Object.create(null), n = String(e);
  let r = 0, s = !1, o = !1;
  function i(a) {
    const l = Ho(n.slice(r, a)), c = l.indexOf("=");
    if (c < 1)
      return;
    const u = Ho(l.slice(0, c));
    if (!F_.test(u))
      return;
    const f = u.toLowerCase();
    if (f === "__proto__" || f === "constructor" || f === "prototype")
      return;
    const p = Ho(l.slice(c + 1));
    t[f] = U_(p);
  }
  for (let a = 0; a < n.length; a++) {
    const l = n.charCodeAt(a);
    s ? o ? o = !1 : l === 92 ? o = !0 : l === 34 && (s = !1) : l === 34 ? s = !0 : (l === 44 || l === 59) && (i(a), r = a + 1);
  }
  return i(n.length), t;
}
const $_ = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim()), H_ = "__Proto__", Zl = (e) => e === "__proto__" ? H_ : e;
function Vo(e, t, n, r, s) {
  if (h.isFunction(r))
    return r.call(e, t, n);
  if (s && (t = n), !!h.isString(t)) {
    if (h.isString(r))
      return t.indexOf(r) !== -1;
    if (h.isRegExp(r))
      return r.test(t);
  }
}
function V_(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function B_(e, t) {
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
      const u = ir(l);
      if (!u)
        return;
      const f = h.findKey(s, u);
      (!f || s[f] === void 0 || c === !0 || c === void 0 && s[f] !== !1) && (s[Zl(f || l)] = ps(a));
    }
    const i = (a, l) => h.forEach(a, (c, u) => o(c, u, l));
    if (h.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (h.isString(t) && (t = t.trim()) && !$_(t))
      i(L_(t), n);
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
    if (t = ir(t), t) {
      const r = h.findKey(this, t);
      if (r) {
        const s = this[r];
        if (!n)
          return s;
        if (n === !0)
          return D_(s);
        if (h.isFunction(n))
          return n.call(this, s, r);
        if (h.isRegExp(n))
          return n.exec(s);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = ir(t), t) {
      const r = h.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || Vo(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let s = !1;
    function o(i) {
      if (i = ir(i), i) {
        const a = h.findKey(r, i);
        a && (!n || Vo(r, r[a], a, n)) && (delete r[a], s = !0);
      }
    }
    return h.isArray(t) ? t.forEach(o) : o(t), s;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, s = !1;
    for (; r--; ) {
      const o = n[r];
      (!t || Vo(this, this[o], o, t, !0)) && (delete this[o], s = !0);
    }
    return s;
  }
  normalize(t) {
    const n = this, r = /* @__PURE__ */ Object.create(null);
    return h.forEach(this, (s, o) => {
      const i = h.findKey(r, o);
      if (i) {
        n[i] = ps(s), delete n[o];
        return;
      }
      const a = Zl(t ? V_(o) : String(o).trim());
      a !== o && delete n[o], n[a] = ps(s), r[a] = !0;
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
    return j_(t);
  }
  static concat(t, ...n) {
    const r = new this(t);
    return n.forEach((s) => r.set(s)), r;
  }
  static accessor(t) {
    const r = (this[Ql] = this[Ql] = {
      accessors: {}
    }).accessors, s = this.prototype;
    function o(i) {
      const a = ir(i);
      r[a] || (B_(s, i), r[a] = !0);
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
const zt = "[REDACTED ****]", ec = ["httpAgent", "httpsAgent"], W_ = 100;
function uo(e) {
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
function tc(e) {
  if (!h.isObject(e))
    return !1;
  try {
    return !(h.isPlainObject(e) || h.isArray(e) || uo(e) || h.isDate(e) || h.isRegExp(e) || h.isURLSearchParams(e));
  } catch {
    return !0;
  }
}
function is(e, t, n) {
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
function K_(e) {
  try {
    return h.isObject(is(e, "sockets")) && h.isObject(is(e, "freeSockets")) && h.isObject(is(e, "requests")) && h.isFunction(is(e, "addRequest", !0)) && !h.isPlainObject(e) && !uo(e);
  } catch {
    return !1;
  }
}
function z_(e) {
  let t;
  try {
    const r = e.constructor;
    t = r && r.name;
  } catch {
  }
  return `[${typeof t == "string" && t.length > 0 && t.length <= W_ ? t : "Agent"}]`;
}
function q_(e) {
  const t = /* @__PURE__ */ new Set();
  if (h.isObject(e))
    for (const n of ec) {
      let r;
      try {
        r = Object.getOwnPropertyDescriptor(e, n);
      } catch {
        continue;
      }
      r && "value" in r && tc(r.value) && t.add(r.value);
    }
  return (n, r) => h.isObject(n) && (t.has(n) || ec.includes(r) && tc(n) || K_(n)) ? z_(n) : n;
}
function G_(e, t, n) {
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
      if (!h.isPlainObject(i) && uo(i))
        return s.pop(), i;
      a = /* @__PURE__ */ Object.create(null);
      for (const l of Object.keys(i)) {
        const c = r.has(l.toLowerCase()) ? zt : o(n(i[l], l));
        h.isUndefined(c) || (a[l] = c);
      }
    }
    return s.pop(), a;
  };
  return o(e);
}
function Y_(e) {
  return e instanceof B ? !0 : !(e instanceof Error) && Object.prototype.toString.call(e) !== "[object Error]" ? !1 : h.hasOwnProp(e, "isAxiosError") && e.isAxiosError === !0;
}
function J_(e) {
  return e === "__proto__" || e === "constructor" || e === "prototype";
}
const X_ = 100;
function Q_(e) {
  return h.isArrayBuffer(e) || h.isArrayBufferView(e) || h.isBlob(e) || h.isFile(e);
}
function nc(e) {
  const t = new Array(e);
  return Object.defineProperty(t, "toJSON", { __proto__: null, value: void 0 }), t;
}
function rc(e, t, n) {
  Object.defineProperty(e, t, {
    __proto__: null,
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
const sc = typeof Set < "u" ? Set.prototype.values : null, gd = {
  "[object Number]": Number.prototype.valueOf,
  "[object String]": String.prototype.valueOf,
  "[object Boolean]": Boolean.prototype.valueOf
};
h.isFunction(h.global.BigInt) && (gd["[object BigInt]"] = h.global.BigInt.prototype.valueOf);
function Z_(e) {
  const t = gd[Object.prototype.toString.call(e)];
  if (t)
    try {
      return { value: t.call(e) };
    } catch {
      return;
    }
}
function oc(e, t, n) {
  const r = new Set((n || []).map((i) => String(i).toLowerCase())), s = /* @__PURE__ */ new Set(), o = (i, a, l, c) => {
    if (typeof i == "bigint")
      return i.toString();
    if (typeof i == "function" || typeof i == "symbol")
      return;
    if (i === null || typeof i != "object")
      return i;
    if (l > X_ || Q_(i) || h.isStream(i) || h.isReadableStream(i) || Y_(i) || s.has(i))
      return;
    let u;
    if (!c && uo(i))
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
    const f = Z_(i);
    if (f)
      return o(f.value, a, l, !0);
    let p;
    if (sc && (i instanceof Set || Object.prototype.toString.call(i) === "[object Set]"))
      try {
        p = sc.call(i);
      } catch {
      }
    s.add(i);
    const y = (A, C) => {
      const S = String(C);
      if (r.has(S))
        return zt;
      const E = o(A, S, l + 1, !1);
      return h.isUndefined(E) ? null : E;
    };
    let O;
    if (p) {
      O = nc(0);
      for (const A of p)
        rc(O, O.length, y(A, O.length));
    } else if (h.isArray(i)) {
      O = nc(i.length);
      for (let A = 0; A < O.length; A++)
        rc(O, A, h.hasOwnProp(i, A) ? y(i[A], A) : null);
    } else {
      O = /* @__PURE__ */ Object.create(null);
      for (const [A, C] of Object.entries(i)) {
        if (J_(A))
          continue;
        const S = r.has(A.toLowerCase()) ? zt : o(C, A, l + 1, !1);
        h.isUndefined(S) || (O[A] = S);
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
function e2(e, t) {
  if (!e || typeof e != "object")
    return;
  const n = h.isArray(t) ? t : [], r = new Set(n.map((o) => String(o).toLowerCase())), s = /* @__PURE__ */ Object.create(null);
  if (h.hasOwnProp(e, "status") && (s.status = e.status), h.hasOwnProp(e, "statusText") && (s.statusText = r.has("statustext") ? zt : e.statusText), h.hasOwnProp(e, "headers") && e.headers != null)
    if (r.has("headers"))
      s.headers = zt;
    else {
      const o = oc(e.headers, "headers", n);
      h.isUndefined(o) || (s.headers = o);
    }
  if (h.hasOwnProp(e, "data"))
    if (r.has("data"))
      s.data = zt;
    else {
      const o = oc(e.data, "data", n);
      h.isUndefined(o) || (s.data = o);
    }
  return s;
}
function ic(e) {
  try {
    return String(e);
  } catch {
    return "";
  }
}
function t2(e) {
  return e.errors.map((n) => {
    try {
      return n && n.message ? ic(n.message) : ic(n);
    } catch {
      return "";
    }
  }).filter(Boolean).join("; ") || e.name || "AggregateError";
}
const n2 = `
Caused by: `, Oi = Symbol("causeStack");
function r2(e, t) {
  const n = h.hasOwnProp(e, Oi) && e[Oi];
  return n && t.endsWith(n) ? t.length - n.length : -1;
}
function s2(e, t) {
  try {
    const n = t && t.stack;
    if (typeof n != "string" || !n)
      return;
    const r = e.stack;
    if (typeof r != "string" || !r)
      return;
    const s = n2 + n;
    e.stack = r + s, Object.defineProperty(e, Oi, { __proto__: null, value: s });
  } catch {
  }
}
let B = class _d extends Error {
  static from(t, n, r, s, o, i) {
    let a = t.message;
    !a && h.isArray(t.errors) && t.errors.length && (a = t2(t));
    const l = new _d(a, n || t.code, r, s, o);
    return Object.defineProperty(l, "cause", {
      __proto__: null,
      value: t,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), l.name = t.name, s2(l, t), t.status != null && l.status == null && (l.status = t.status), i && Object.assign(l, i), l;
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
    const t = this.config, n = t && h.hasOwnProp(t, "redact") ? t.redact : void 0, r = q_(t), s = h.isArray(n) && n.length > 0 ? G_(t, n, r) : h.toJSONObject(t, r), o = t && h.hasOwnProp(t, "serializeErrorResponse") && t.serializeErrorResponse === !0, i = {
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
        a = l ? e2(l, n) : void 0;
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
const o2 = null, bd = 100;
function Ti(e) {
  return h.isPlainObject(e) || h.isArray(e);
}
function yd(e) {
  return h.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Bo(e, t, n) {
  return e ? e.concat(t).map(function(s, o) {
    return s = yd(s), !n && o ? "[" + s + "]" : s;
  }).join(n ? "." : "") : t;
}
function i2(e) {
  return h.isArray(e) && !e.some(Ti);
}
const a2 = h.toFlatObject(h, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function fo(e, t, n) {
  if (!h.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData();
  const r = (E, w) => {
    const g = h.getSafeProp(n, E);
    return h.isUndefined(g) ? w : g;
  }, s = r("metaTokens", !0), o = r("visitor") || A, i = r("dots", !1), a = r("indexes", !1), l = r("Blob") || typeof Blob < "u" && Blob, c = r("maxDepth", bd), u = l && h.isSpecCompliantForm(t), f = [];
  if (!h.isFunction(o))
    throw new TypeError("visitor must be a function");
  function p(E) {
    if (E === null) return "";
    if (h.isDate(E))
      return E.toISOString();
    if (h.isBoolean(E))
      return E.toString();
    if (!u && h.isBlob(E))
      throw new B("Blob is not supported. Use a Buffer instead.");
    if (h.isArrayBuffer(E) || h.isTypedArray(E)) {
      if (u && typeof l == "function")
        return new l([E]);
      throw new B(
        "Blob is not supported. Use a Buffer instead.",
        B.ERR_NOT_SUPPORT
      );
    }
    return E;
  }
  function y(E) {
    if (E > c)
      throw new B(
        "Object is too deeply nested (" + E + " levels). Max depth: " + c,
        B.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
  }
  function O(E, w) {
    if (c === 1 / 0)
      return JSON.stringify(E);
    const g = [];
    return JSON.stringify(E, function(x, T) {
      if (!h.isObject(T))
        return T;
      for (; g.length && g[g.length - 1] !== this; )
        g.pop();
      return g.push(T), y(w + g.length - 1), T;
    });
  }
  function A(E, w, g) {
    let L = E;
    if (h.isReactNative(t) && h.isReactNativeBlob(E))
      return t.append(Bo(g, w, i), p(E)), !1;
    if (E && !g && typeof E == "object") {
      if (h.endsWith(w, "{}"))
        w = s ? w : w.slice(0, -2), E = O(E, 1);
      else if (h.isArray(E) && i2(E) || (h.isFileList(E) || h.endsWith(w, "[]")) && (L = h.toArray(E)))
        return w = yd(w), L.forEach(function(T, F) {
          !(h.isUndefined(T) || T === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            a === !0 ? Bo([w], F, i) : a === null ? w : w + "[]",
            p(T)
          );
        }), !1;
    }
    return Ti(E) ? !0 : (t.append(Bo(g, w, i), p(E)), !1);
  }
  const C = Object.assign(a2, {
    defaultVisitor: A,
    convertValue: p,
    isVisitable: Ti
  });
  function S(E, w, g = 0) {
    if (!h.isUndefined(E)) {
      if (y(g), f.indexOf(E) !== -1)
        throw new Error("Circular reference detected in " + w.join("."));
      f.push(E), h.forEach(E, function(x, T) {
        (!(h.isUndefined(x) || x === null) && o.call(t, x, h.isString(T) ? T.trim() : T, w, C)) === !0 && S(x, w ? w.concat(T) : [T], g + 1);
      }), f.pop();
    }
  }
  if (!h.isObject(e))
    throw new TypeError("data must be an object");
  return S(e), t;
}
function ac(e) {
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
function ua(e, t) {
  this._pairs = [], e && fo(e, this, t);
}
const Ed = ua.prototype;
Ed.append = function(t, n) {
  this._pairs.push([t, n]);
};
Ed.toString = function(t) {
  const n = t ? (r) => t.call(this, r, ac) : ac;
  return this._pairs.map(function(s) {
    return n(s[0]) + "=" + n(s[1]);
  }, "").join("&");
};
function l2(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Sd(e, t, n) {
  if (!t)
    return e;
  e = e || "";
  const r = h.isFunction(n) ? {
    serialize: n
  } : n, s = h.getSafeProp(r, "encode") || l2, o = h.getSafeProp(r, "serialize");
  let i;
  if (o ? i = o(t, r) : i = h.isURLSearchParams(t) ? t.toString() : new ua(t, r).toString(s), i) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
const ar = Symbol("internals");
function wd(e) {
  return e ? e.length : 0;
}
function lc(e) {
  if (e)
    for (; e.length && e[e.length - 1] === null; )
      e.pop();
}
function c2(e) {
  return typeof e == "string" && e !== "" && String(Number(e)) === e ? Number(e) : e;
}
function lr(e, t) {
  const n = e.handlers, r = wd(n);
  n !== t.handlersRef ? (t.handlersRef = n, t.handlerEntries.clear()) : r !== t.handlersLength && (r ? t.handlerEntries.forEach(function(o, i) {
    n[o.index] !== o.handler && t.handlerEntries.delete(i);
  }) : t.handlerEntries.clear()), t.handlersLength = r;
}
class cc {
  constructor() {
    this.handlers = [], this[ar] = {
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
    }, o = this[ar];
    this.handlers == null && (this.handlers = []), lr(this, o);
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
    const n = this[ar];
    lr(this, n);
    const r = c2(t), s = n.handlerEntries.get(r);
    if (s) {
      if (n.handlerEntries.delete(r), this.handlers[s.index] !== s.handler)
        return;
      this.handlers[s.index] = null, n.iterationDepth || (lc(this.handlers), n.handlersLength = this.handlers.length);
    }
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = [], lr(this, this[ar]));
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
    const n = this[ar];
    lr(this, n), n.iterationDepth++;
    try {
      h.forEach(this.handlers, function(s) {
        s !== null && t(s);
      });
    } finally {
      --n.iterationDepth || (lr(this, n), lc(this.handlers), n.handlersLength = wd(this.handlers));
    }
  }
}
const fa = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0,
  advertiseZstdAcceptEncoding: !1,
  validateStatusUndefinedResolves: !0,
  encodeBasicAuthUsername: !1
}, u2 = typeof URLSearchParams < "u" ? URLSearchParams : ua, f2 = typeof FormData < "u" ? FormData : null, d2 = typeof Blob < "u" ? Blob : null, h2 = {
  isBrowser: !0,
  classes: {
    URLSearchParams: u2,
    FormData: f2,
    Blob: d2
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, da = typeof window < "u" && typeof document < "u", Ri = typeof navigator == "object" && navigator || void 0, p2 = da && (!Ri || ["ReactNative", "NativeScript", "NS"].indexOf(Ri.product) < 0), m2 = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", g2 = da && window.location.href || "http://localhost", _2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: da,
  hasStandardBrowserEnv: p2,
  hasStandardBrowserWebWorkerEnv: m2,
  navigator: Ri,
  origin: g2
}, Symbol.toStringTag, { value: "Module" })), Le = {
  ..._2,
  ...h2
};
function b2(e, t) {
  return fo(e, new Le.classes.URLSearchParams(), {
    visitor: function(n, r, s, o) {
      return Le.isNode && h.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : o.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
const uc = bd;
function vd(e) {
  if (e > uc)
    throw new B(
      "FormData field is too deeply nested (" + e + " levels). Max depth: " + uc,
      B.ERR_FORM_DATA_DEPTH_EXCEEDED
    );
}
function y2(e) {
  const t = [], n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  for (; (r = n.exec(e)) !== null; )
    vd(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
  return t;
}
function Ad(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const s = n.length;
  let o;
  for (r = 0; r < s; r++)
    o = n[r], t[o] = e[o];
  return t;
}
function Od(e) {
  if (!h.isArray(e)) return e;
  const t = Object.keys(e);
  return t.length !== e.length || t.some((n, r) => n !== String(r)) ? Ad(e) : e;
}
function E2(e) {
  const t = [e];
  for (; t.length; ) {
    const n = t.pop();
    Object.keys(n).forEach((r) => {
      const s = n[r] = Od(n[r]);
      (h.isArray(s) || h.isPlainObject(s)) && t.push(s);
    });
  }
  return e;
}
function Td(e) {
  function t(n, r, s, o) {
    vd(o);
    let i = n[o++];
    if (i === "__proto__") return !0;
    const a = Number.isFinite(+i), l = o >= n.length;
    return i = !i && h.isArray(s) ? s.length : i, l ? (h.hasOwnProp(s, i) ? (s[i] = Od(s[i]), s[i] = h.isArray(s[i]) ? s[i].concat(r) : [s[i], r]) : s[i] = r, !a) : ((!h.hasOwnProp(s, i) || !h.isObject(s[i])) && (s[i] = []), t(n, r, s[i], o) && h.isArray(s[i]) && (s[i] = Ad(s[i])), !a);
  }
  if (h.isFormData(e) && h.isFunction(e.entries)) {
    const n = {};
    return h.forEachEntry(e, (r, s) => {
      t(y2(r), s, n, 0);
    }), E2(n);
  }
  return null;
}
const Rd = Object.freeze([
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
]), Un = (e, t) => e != null && h.hasOwnProp(e, t) ? e[t] : void 0;
function S2(e, t, n) {
  if (h.isString(e))
    try {
      return (t || JSON.parse)(e), h.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const tr = {
  transitional: fa,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", s = r.indexOf("application/json") > -1, o = h.isObject(t);
      if (o && h.isHTMLForm(t) && (t = new FormData(t)), h.isFormData(t))
        return s ? JSON.stringify(Td(t)) : t;
      if (h.isArrayBuffer(t) || h.isBuffer(t) || h.isStream(t) || h.isFile(t) || h.isBlob(t) || h.isReadableStream(t))
        return t;
      if (h.isArrayBufferView(t))
        return t.buffer;
      if (h.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let a;
      if (o) {
        const l = Un(this, "formSerializer");
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return b2(t, l).toString();
        if ((a = h.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const c = Un(this, "env"), u = c && c.FormData;
          return fo(
            a ? { "files[]": t } : t,
            u && new u(),
            l
          );
        }
      }
      return o || s ? (n.setContentType("application/json", !1), S2(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = Un(this, "transitional") || tr.transitional, r = n && n.forcedJSONParsing, s = Un(this, "responseType"), o = s === "json";
      if (h.isResponse(t) || h.isReadableStream(t))
        return t;
      if (t && h.isString(t) && (r && !s || o)) {
        const a = !(n && n.silentJSONParsing) && o;
        try {
          return JSON.parse(t, Un(this, "parseReviver"));
        } catch (l) {
          if (a)
            throw l.name === "SyntaxError" ? B.from(l, B.ERR_BAD_RESPONSE, this, null, Un(this, "response")) : l;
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
h.forEach(Rd, (e) => {
  tr.headers[e] = {};
});
function Wo(e, t) {
  const n = this || tr, r = t || n, s = Be.from(r.headers);
  let o = r.data;
  return h.forEach(e, function(a) {
    o = a.call(n, o, s.normalize(), t ? t.status : void 0);
  }), s.normalize(), o;
}
function Cd(e) {
  return !!(e && e.__CANCEL__);
}
let Gr = class extends B {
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
function Pd(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new B(
    "Request failed with status code " + n.status,
    n.status >= 400 && n.status < 500 ? B.ERR_BAD_REQUEST : B.ERR_BAD_RESPONSE,
    n.config,
    n.request,
    n
  ));
}
const w2 = /[\t\n\r]/g;
function Ld(e) {
  if (typeof e != "string")
    return e;
  let t = 0;
  for (; t < e.length && e.charCodeAt(t) <= 32; )
    t++;
  return e.slice(t).replace(w2, "");
}
function Ko(e) {
  const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1].toLowerCase() || "";
}
const fc = (e) => {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, Id = Le.hasStandardBrowserEnv ? (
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
          return fc(s.slice(o + 1));
      }
      return null;
    },
    async readAsync(e) {
      try {
        const t = typeof window < "u" && window.cookieStore;
        if (t && h.isFunction(t.get)) {
          const n = await t.get(e);
          return n ? fc(n.value) : null;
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
function v2(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let s = 0, o = 0, i;
  return t = t !== void 0 ? t : 1e3, function(l) {
    const c = Date.now(), u = r[o];
    i || (i = c), n[s] = l, r[s] = c;
    let f = o, p = 0;
    for (; f !== s; )
      p += n[f++], f = f % e;
    if (s = (s + 1) % e, s === o && (o = (o + 1) % e), c - i < t)
      return;
    const y = u && c - u;
    return y ? Math.round(p * 1e3 / y) : void 0;
  };
}
function A2(e, t) {
  let n = 0, r = 1e3 / t, s, o;
  const i = (u, f = Date.now()) => {
    n = f, s = null, o && (clearTimeout(o), o = null), e(...u);
  };
  return [(...u) => {
    const f = Date.now(), p = f - n;
    p >= r ? i(u, f) : (s = u, o || (o = setTimeout(() => {
      o = null, i(s);
    }, r - p)));
  }, () => s && i(s), (...u) => i(u)];
}
const Fs = (e, t, n = 3) => {
  let r = 0;
  const s = v2(50, 250);
  return A2((o) => {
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
}, dc = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, hc = (e, t = h.asap) => (...n) => t(() => e(...n)), O2 = Le.hasStandardBrowserEnv ? /* @__PURE__ */ ((e) => (t) => (t = new URL(t, document.baseURI || Le.origin), e.protocol === t.protocol && e.host === t.host && e.port === t.port))(new URL(Le.origin)) : () => !0;
function T2(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function R2(e, t) {
  if (!t)
    return e;
  let n = e.length;
  for (; n > 0 && e.charCodeAt(n - 1) === 47; )
    n--;
  return n === 0 ? "/" + t.replace(/^[/\\\t\n\r]+/, "") : e.slice(0, n) + "/" + t.replace(/^\/+/, "");
}
const C2 = /^https?:(?!\/\/)/i;
function P2(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (t, n, r = "") => `${n}${r}${zt}`);
}
function L2(e) {
  const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${zt}@`), n = t.indexOf("#"), s = (n === -1 ? t : t.slice(0, n)).replace(
    /([?&][^=&#]*=)[^&#]*/g,
    `$1${zt}`
  );
  return n === -1 ? s : `${s}#${P2(t.slice(n + 1))}`;
}
function pc(e, t) {
  if (typeof e == "string") {
    const n = Ld(e);
    if (C2.test(n))
      throw new B(
        `Invalid URL ${JSON.stringify(L2(n))}: missing "//" after protocol`,
        B.ERR_INVALID_URL,
        t
      );
  }
}
function xd(e, t, n, r) {
  pc(t, r);
  let s = !T2(t);
  return e && (s || n === !1) ? (pc(e, r), R2(e, t)) : t;
}
function I2(e) {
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
const { propertyIsEnumerable: x2 } = Object.prototype, mc = (e) => e instanceof Be ? { ...e } : e, Us = (e) => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(
  Object.getOwnPropertySymbols(e).filter((t) => {
    const n = Object.getOwnPropertyDescriptor(e, t);
    return n && n.enumerable;
  })
) : Object.keys(e), N2 = (e, t) => {
  const n = Us(e), r = Us(t);
  if (n.length === 0) return r;
  for (let s = 0, o = r.length; s < o; s++)
    x2.call(e, r[s]) || n.push(r[s]);
  return n;
};
function k2(e, t) {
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
    const { base: a, source: l, result: c } = n.pop(), u = new Set(Us(a)), f = new Set(Us(l));
    (/* @__PURE__ */ new Set([...u, ...f])).forEach((y) => {
      if (y === "__proto__" || y === "constructor" || y === "prototype") return;
      const O = f.has(y), A = O ? l[y] : void 0, C = (!O || h.isPlainObject(A)) && u.has(y) ? a[y] : void 0;
      c[y] = O ? o(C, A) : o(void 0, C);
    });
  }
  return I2(i), i;
}
function hn(e, t, n, r) {
  return h.isPlainObject(e) && h.isPlainObject(t) ? h.merge.call({ caseless: r }, e, t) : h.isPlainObject(t) ? h.merge({}, t) : h.isArray(t) ? t.slice() : t;
}
function Nd(e, t, n, r) {
  if (h.isUndefined(t)) {
    if (!h.isUndefined(e))
      return hn(void 0, e, n, r);
  } else return hn(e, t, n, r);
}
function zo(e, t) {
  if (!h.isUndefined(t))
    return hn(void 0, t);
}
function Ae(e, t) {
  if (h.isUndefined(t)) {
    if (!h.isUndefined(e))
      return hn(void 0, e);
  } else return hn(void 0, t);
}
function M2(e, t, n) {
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
function Ci(e, t, n, r, s) {
  if (h.hasOwnProp(s, n))
    return hn(e, t);
  if (h.hasOwnProp(r, n))
    return hn(void 0, e);
}
function D2(e, t, n) {
  return Nd(mc(e), mc(t), n, !0);
}
const F2 = Object.freeze({
  __proto__: null,
  value: Object.prototype.hasOwnProperty,
  enumerable: !1,
  writable: !0,
  configurable: !0
}), gc = {
  url: zo,
  method: zo,
  data: zo,
  baseURL: Ae,
  transformRequest: Ae,
  transformResponse: Ae,
  params: k2,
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
  validateStatus: Ci,
  headers: D2
};
function Mn(e, t) {
  return kd(e, t, !1);
}
function U2(e, t, n) {
  const r = kd(e, t, !0);
  return r.url = n, r;
}
function kd(e, t, n) {
  e = e || {}, t = t || {};
  const r = /* @__PURE__ */ Object.create(null);
  Object.defineProperty(r, "hasOwnProperty", F2);
  const s = N2(e, t);
  for (let o = 0, i = s.length; o < i; o++) {
    const a = s[o];
    if (a === "__proto__" || a === "constructor" || a === "prototype" || n && a === "url") continue;
    const l = h.hasOwnProp(gc, a) ? gc[a] : Nd, c = h.hasOwnProp(e, a) ? e[a] : void 0, u = h.hasOwnProp(t, a) ? t[a] : void 0, f = l === Ci ? l(c, u, a, e, t) : l(c, u, a);
    h.isUndefined(f) && l !== Ci || (r[a] = f);
  }
  return h.hasOwnProp(t, "validateStatus") && h.isUndefined(t.validateStatus) && M2(e, t, "validateStatusUndefinedResolves") === !1 && (h.hasOwnProp(e, "validateStatus") ? r.validateStatus = hn(void 0, e.validateStatus) : delete r.validateStatus), r;
}
const j2 = ["content-type", "content-length"];
function $2(e, t, n) {
  if (n !== "content-only") {
    e.set(t);
    return;
  }
  Object.entries(t || {}).forEach(([r, s]) => {
    j2.includes(r.toLowerCase()) && e.set(r, s);
  });
}
const _c = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), H2 = (e) => Id.read(e);
function Md(e, t = H2) {
  const n = Mn({}, e), r = (y) => h.hasOwnProp(n, y) ? n[y] : void 0, s = r("data");
  let o = r("withXSRFToken");
  const i = r("xsrfHeaderName"), a = r("xsrfCookieName");
  let l = r("headers");
  const c = r("auth"), u = r("baseURL"), f = r("allowAbsoluteUrls"), p = r("url");
  if (n.headers = l = Be.from(l), n.url = Sd(
    xd(u, p, f, n),
    r("params"),
    r("paramsSerializer")
  ), c) {
    const y = h.getSafeProp(c, "username") || "", O = h.getSafeProp(c, "password") || "", A = r("transitional"), C = A && h.hasOwnProp(A, "encodeBasicAuthUsername") && A.encodeBasicAuthUsername === !0;
    try {
      l.set(
        "Authorization",
        // Preserve legacy username bytes unless the caller opts in to UTF-8.
        "Basic " + btoa(
          (C ? _c(y) : y) + ":" + (O ? _c(O) : "")
        )
      );
    } catch (S) {
      throw B.from(S, B.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (h.isFormData(s)) {
    const y = h.getSafeProp(s, "getHeaders");
    Le.hasStandardBrowserEnv || Le.hasStandardBrowserWebWorkerEnv || h.isReactNative(s) ? l.setContentType(void 0) : h.isFunction(y) && $2(l, y.call(s), r("formDataHeaderPolicy"));
  }
  if (Le.hasStandardBrowserEnv && (h.isFunction(o) && (o = o(n)), o === !0 || o == null && O2(n.url))) {
    const O = i && a && t(a);
    O && l.set(i, O);
  }
  return n;
}
const V2 = typeof XMLHttpRequest < "u", B2 = V2 && function(e) {
  return new Promise(function(n, r) {
    let s;
    try {
      const F = Le.hasStandardBrowserEnv && typeof window < "u" && window.cookieStore;
      s = F && h.isFunction(F.get);
    } catch {
    }
    let o;
    const i = Md(
      e,
      s ? (F) => (o = F, null) : void 0
    );
    let a = i.data;
    const l = Be.from(i.headers).normalize();
    let { responseType: c, onUploadProgress: u, onDownloadProgress: f } = i, p, y, O, A, C, S, E;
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
        S && S();
      } catch (F) {
        setTimeout(() => {
          throw F;
        });
      }
      g && (A && g.removeEventListener("progress", A), g.upload && (O && g.upload.removeEventListener("progress", O), C && g.upload.removeEventListener("loadend", C))), i.cancelToken && i.cancelToken.unsubscribe(p), i.signal && i.signal.removeEventListener("abort", p);
    }
    let g = new XMLHttpRequest();
    g.open(i.method.toUpperCase(), i.url, !0), g.timeout = i.timeout;
    function L(F) {
      if (!g)
        return;
      if (g.status === 0 && (Ko(Ld(i.url)) || Ko(Le.origin)) !== "file" && !(g.responseURL && g.responseURL.startsWith("file:"))) {
        r(new B("Request aborted", B.ECONNABORTED, e, g)), w(), g = null;
        return;
      }
      try {
        F ? E && E(F) : S && S();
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
      Pd(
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
      const W = i.transitional || fa;
      i.timeoutErrorMessage && (I = i.timeoutErrorMessage), r(
        new B(
          I,
          W.clarifyTimeoutError ? B.ETIMEDOUT : B.ECONNABORTED,
          e,
          g
        )
      ), w(), g = null;
    }, a === void 0 && l.setContentType(null), h.isUndefined(i.withCredentials) || (g.withCredentials = !!i.withCredentials), c && c !== "json" && (g.responseType = i.responseType), f && ([A, S, E] = Fs(
      f,
      !0
    ), g.addEventListener("progress", A)), u && g.upload && ([O, C] = Fs(u), g.upload.addEventListener("progress", O), g.upload.addEventListener("loadend", C)), i.cancelToken || i.signal) {
      if (p = (F) => {
        if (!g)
          return;
        r(!F || F.type ? new Gr(null, e, g) : F);
        const I = g;
        w(), g = null, I.abort();
      }, i.cancelToken && i.cancelToken.subscribe(p), !g) return;
      i.signal && (i.signal.aborted ? p() : i.signal.addEventListener("abort", p));
    }
    if (!g) return;
    const x = Ko(i.url);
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
        md(l),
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
      Id.readAsync(o).then((K) => {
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
}, W2 = (e, t) => {
  if (e = e ? e.filter(Boolean) : [], !t && !e.length)
    return;
  const n = new AbortController();
  let r = !1;
  const s = function(l) {
    if (!r) {
      r = !0, i();
      const c = l instanceof Error ? l : this.reason;
      n.abort(
        c instanceof B ? c : new Gr(c instanceof Error ? c.message : c)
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
}, K2 = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, s;
  for (; r < n; )
    s = r + t, yield e.slice(r, s), r = s;
}, z2 = async function* (e, t) {
  for await (const n of q2(e))
    yield* K2(n, t);
}, q2 = async function* (e) {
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
}, bc = (e, t, n, r) => {
  const s = z2(e, t);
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
            let p = o += f;
            n(p);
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
}, nn = `\r
`, yc = (e) => String(e).replace(/\r\n|\r|\n/g, nn), Ec = (e) => String(e).replace(
  /[\r\n"]/g,
  (t) => t === "\r" ? "%0D" : t === `
` ? "%0A" : "%22"
), cr = (e, t) => {
  let n = 0;
  for (let r = 0; r < e.length; r++) {
    const s = e.charCodeAt(r);
    t && (s === 13 || s === 10) ? (s === 13 && e.charCodeAt(r + 1) === 10 && r++, n += 2) : s < 128 ? n++ : s < 2048 ? n += 2 : s >= 55296 && s <= 56319 && e.charCodeAt(r + 1) >= 56320 && e.charCodeAt(r + 1) <= 57343 ? (n += 4, r++) : n += 3;
  }
  return n;
};
class ms extends TypeError {
  constructor(t, n) {
    super(t), this.name = "FormDataError", this.reason = n;
  }
}
function G2(e, t, n, r, s) {
  if (!h.isFunction(t))
    throw new ms("Blob is not supported", "blob");
  if (!h.isString(s) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(s) || / $/.test(s))
    throw new ms("Invalid multipart boundary", "boundary");
  const o = "--" + s + "--" + nn;
  let i = o.length;
  const a = [], l = (u) => {
    if (i + u > n) throw r();
  };
  l(0);
  for (const [u, f] of e) {
    const p = h.isString(f), y = p ? cr(f, !0) : f.size;
    if (!Number.isFinite(y) || y < 0)
      throw new ms("Unsupported FormData part size", "part");
    l(
      y + cr(u, !0) + (!p && f.name ? cr(f.name, !1) : 0) + (!p && f.type ? cr(f.type, !1) : 0)
    );
    let O = "--" + s + nn + 'Content-Disposition: form-data; name="' + Ec(yc(u)) + '"';
    p || (O += '; filename="' + Ec(h.isString(f.name) ? f.name : "blob") + '"' + nn + "Content-Type: " + String(f.type || "application/octet-stream").replace(/[\r\n]/g, "")), O += nn + nn;
    const A = cr(O, !1) + y + nn.length;
    l(A), i += A, a.push({ header: O, value: f, isString: p });
  }
  const c = [];
  for (const u of a)
    c.push(u.header, u.isString ? yc(u.value) : u.value, nn);
  return c.push(o), new t(c, { type: "multipart/form-data; boundary=" + s });
}
function Y2(e, t, n, r, s) {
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
    return G2(e, t, n, r, s);
  } catch (o) {
    if (o instanceof ms) {
      const i = o.reason === "boundary" ? B.ERR_BAD_OPTION_VALUE : B.ERR_BAD_REQUEST;
      throw new B(o.message, i);
    }
    throw o;
  }
}
const Sc = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, Dd = (e, t, n) => t + 2 < n && Sc(e.charCodeAt(t + 1)) && Sc(e.charCodeAt(t + 2)), wc = (e) => e <= 57 ? e - 48 : (e & 223) - 55, J2 = (e) => e >= 65 && e <= 90 || // A-Z
e >= 97 && e <= 122 || // a-z
e >= 48 && e <= 57 || // 0-9
e === 43 || // +
e === 47 || // /
e === 45 || // - (base64url)
e === 95, X2 = (e) => e === 9 || e === 10 || e === 12 || e === 13 || e === 32, Q2 = (e) => {
  const t = Math.floor(e / 4), n = e % 4;
  return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
}, Z2 = (e) => {
  const t = e.length;
  let n = 0;
  return t > 0 && e.charCodeAt(t - 1) === 61 && (n++, t > 1 && e.charCodeAt(t - 2) === 61 && n++), Math.floor((t - n) * 3 / 4);
}, eb = (e) => {
  const t = e.length;
  let n = 0, r = 0, s = !1;
  for (let o = 0; o < t; o++) {
    let i = e.charCodeAt(o);
    if (i === 37 && Dd(e, o, t) && (i = wc(e.charCodeAt(o + 1)) * 16 + wc(e.charCodeAt(o + 2)), o += 2), !X2(i)) {
      if (i === 61) {
        r++;
        continue;
      }
      if (!J2(i) || r > 0) {
        s = !0;
        continue;
      }
      n++;
    }
  }
  return s || r > 2 || r > 0 && (n + r) % 4 !== 0 || n % 4 === 1 ? Z2(e) : Q2(n);
}, tb = (e, t, n) => {
  if (!e || typeof e != "string" || !/^data:/i.test(e)) return 0;
  const r = e.indexOf(",");
  if (r < 0) return 0;
  const s = e.slice(5, r), o = e.slice(r + 1);
  if (n.test(s))
    return t(o);
  let a = 0;
  for (let l = 0, c = o.length; l < c; l++) {
    const u = o.charCodeAt(l);
    if (u === 37 && Dd(o, l, c))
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
function nb(e) {
  const t = typeof e == "string" ? e.indexOf("#") : -1;
  return tb(
    t === -1 ? e : e.slice(0, t),
    eb,
    /; *base64[\t\n\f\r ]*$/i
  );
}
const ha = "1.23.0", vc = 64 * 1024, Ac = {
  cache: "default",
  redirect: "follow",
  referrer: "about:client",
  referrerPolicy: "",
  mode: "cors",
  integrity: "",
  keepalive: !1,
  priority: "auto",
  window: null
}, { isFunction: zn } = h, rb = (e) => encodeURIComponent(e).replace(
  /%([0-9A-F]{2})/gi,
  (t, n) => String.fromCharCode(parseInt(n, 16))
), Oc = (e) => {
  if (!h.isString(e))
    return e;
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, as = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, Tc = (e) => {
  if (!h.isString(e) || !/^multipart\/form-data(?:\s*;|$)/i.test(e.trim()))
    return;
  const t = Be.parseParameters(e);
  return h.hasOwnProp(t, "boundary") && t.boundary !== "" ? t.boundary : void 0;
}, Fd = (e) => {
  try {
    if (e !== null && (typeof e == "object" || typeof e == "function")) {
      const t = e.then;
      zn(t) && t.call(e, void 0, h.noop);
    }
  } catch {
  }
}, sb = (e) => {
  if (e != null)
    try {
      const t = e.cancel;
      zn(t) && Fd(t.call(e));
    } catch {
    }
}, ob = (e) => {
  const t = e.indexOf("://");
  let n = e;
  return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, ib = (e) => {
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
  const s = h.hasOwnProp(e, "fetch") ? e.fetch : void 0, { Request: o, Response: i, Blob: a } = e, l = s ? zn(s) : typeof fetch == "function", c = zn(o), u = zn(i);
  if (!l)
    return !1;
  const f = l && zn(n), p = l && (typeof r == "function" ? /* @__PURE__ */ ((w) => (g) => w.encode(g))(new r()) : async (w) => new Uint8Array(await new o(w).arrayBuffer())), y = c && f && as(() => {
    let w = !1;
    const g = new o(Le.origin, {
      body: new n(),
      method: "POST",
      get duplex() {
        return w = !0, "half";
      }
    }), L = g.headers.has("Content-Type");
    return g.body != null && Fd(g.body.cancel()), w && !L;
  }), O = u && f && as(() => {
    const w = new i("").body;
    try {
      return h.isReadableStream(w);
    } finally {
      sb(w);
    }
  }), A = Object.assign(/* @__PURE__ */ Object.create(null), Ac);
  c && !as(() => new o(Le.origin, A)) && (delete A.cache, as(() => new o(Le.origin, A)) || (A.cache = Ac.cache));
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
  const S = async (w) => {
    if (w == null)
      return 0;
    if (h.isBlob(w))
      return w.size;
    if (h.isArrayBufferView(w) || h.isArrayBuffer(w))
      return w.byteLength;
    if (h.isURLSearchParams(w) && (w = w + ""), h.isString(w))
      return (await p(w)).byteLength;
  }, E = async (w, g) => {
    const L = h.toFiniteNumber(w.getContentLength());
    return L ?? S(g);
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
      maxBodyLength: Q,
      maxRedirects: ie
    } = Md(w);
    const _e = h.isNumber(ee) && ee > -1, q = h.isNumber(Q) && Q > -1, X = (se) => h.hasOwnProp(w, se) ? w[se] : void 0;
    let oe = s || fetch;
    M = M ? (M + "").toLowerCase() : "text";
    let ce = W2(
      [T, F && F.toAbortSignal()],
      I
    ), le = null;
    const Me = ce && ce.unsubscribe && (() => {
      ce.unsubscribe();
    });
    let De, Je = null, rt = null;
    const st = () => new B(
      "Request body larger than maxBodyLength limit",
      B.ERR_BAD_REQUEST,
      w,
      le
    );
    try {
      let se;
      const Fe = X("auth");
      if (Fe) {
        const $ = h.getSafeProp(Fe, "username") || "", z = h.getSafeProp(Fe, "password") || "";
        se = {
          username: $,
          password: z
        };
      }
      let _;
      if (ob(g)) {
        if (_ = new URL(g, Le.origin), !se && (_.username || _.password)) {
          const $ = Oc(_.username), z = Oc(_.password);
          se = {
            username: $,
            password: z
          };
        }
        (_.username || _.password) && (_.username = "", _.password = "", g = _.href);
      }
      if (se && (Y.delete("authorization"), Y.set(
        "Authorization",
        "Basic " + btoa(rb((se.username || "") + ":" + (se.password || "")))
      )), _e && _ && _.protocol === "data:" && nb(_.href) > ee)
        throw new B(
          "maxContentLength size of " + ee + " exceeded",
          B.ERR_BAD_RESPONSE,
          w,
          le
        );
      const b = h.isSpecCompliantForm(x) && Be.from(X("headers")).getContentType(), R = Tc(b);
      if (h.isSpecCompliantForm(x) && L !== "get" && L !== "head" && (q || K && y || R !== void 0) && (x = Y2(
        x,
        a,
        q ? Q : 1 / 0,
        st,
        R
      ), Y.setContentType(R === void 0 ? x.type : b), De = x.size), q && L !== "get" && L !== "head") {
        const $ = await S(x);
        if (typeof $ == "number" && isFinite($) && (De = $, $ > Q))
          throw st();
      }
      const U = q && (h.isReadableStream(x) || h.isStream(x)), N = ($, z, J) => bc(
        $,
        vc,
        (P) => {
          if (q && P > Q)
            throw Je = st();
          z && z(P);
        },
        J
      );
      if (y && L !== "get" && L !== "head" && (K || U)) {
        if (De = De ?? await E(Y, x), De !== 0 || U) {
          let $ = new o(g, {
            method: "POST",
            body: x,
            duplex: "half"
          }), z;
          if (h.isFormData(x) && (z = $.headers.get("content-type")) && Y.setContentType(z), $.body) {
            const [J, P] = K && dc(
              De,
              Fs(hc(K))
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
      h.isFormData(x) && Tc(Y.getContentType()) === void 0 && Y.delete("content-type"), !Le.hasStandardBrowserEnv && !Le.hasStandardBrowserWebWorkerEnv && Y.set("User-Agent", "axios/" + ha, !1);
      const V = Re == null ? Re : Object.assign(/* @__PURE__ */ Object.create(null), Re);
      V && (delete V.body, delete V.headers, delete V.method, delete V.signal, delete V.duplex, delete V.credentials);
      const d = Object.assign(/* @__PURE__ */ Object.create(null), V, {
        signal: ce,
        method: L.toUpperCase(),
        headers: md(Y.normalize()),
        body: x,
        duplex: "half",
        credentials: D ? ae : void 0
      });
      c && (h.forEach(A, ($, z) => {
        d[z] === void 0 && (d[z] = $);
      }), d.signal === void 0 && (d.signal = null), d.body === void 0 && (d.body = null)), ie === 0 && (d.redirect = "manual", V && (V.redirect = "manual")), le = c && new o(g, d);
      let m = await (c ? oe(le, V) : oe(g, d));
      const v = Be.from(m.headers);
      if (_e) {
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
      if (O && m.body && (W || _e || j && Me)) {
        const $ = {};
        ["status", "statusText", "headers"].forEach((re) => {
          $[re] = m[re];
        });
        const z = h.toFiniteNumber(v.getContentLength()), [J, P] = W && dc(
          z,
          Fs(hc(W), !0)
        ) || [];
        let k = 0;
        const ne = (re) => {
          if (_e && (k = re, k > ee))
            throw rt = new B(
              "maxContentLength size of " + ee + " exceeded",
              B.ERR_BAD_RESPONSE,
              w,
              le
            );
          J && J(re);
        };
        m = new i(
          bc(m.body, vc, ne, () => {
            P && P(), Me && Me();
          }),
          $
        );
      }
      M = M || "text";
      let H = await C[h.findKey(C, M) || "text"](
        m,
        w
      );
      if (_e && !O && !j) {
        let $;
        if (H != null && (typeof H.byteLength == "number" ? $ = H.byteLength : typeof H.size == "number" ? $ = H.size : typeof H == "string" && ($ = typeof r == "function" ? new r().encode(H).byteLength : H.length)), typeof $ == "number" && $ > ee)
          throw new B(
            "maxContentLength size of " + ee + " exceeded",
            B.ERR_BAD_RESPONSE,
            w,
            le
          );
      }
      return !j && Me && Me(), await new Promise(($, z) => {
        Pd($, z, {
          data: H,
          headers: Be.from(m.headers),
          status: m.status,
          statusText: m.statusText,
          config: w,
          request: le
        });
      });
    } catch (se) {
      if (Me && Me(), ce && ce.aborted && ce.reason instanceof B) {
        const Fe = ce.reason;
        throw Fe.config = w, le && (Fe.request = le), se !== Fe && Object.defineProperty(Fe, "cause", {
          __proto__: null,
          value: se,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), Fe;
      }
      if (Je)
        throw le && !Je.request && (Je.request = le), Je;
      if (rt)
        throw rt;
      if (se instanceof B)
        throw le && !se.request && (se.request = le), se;
      if (se && se.name === "TypeError" && /Load failed|fetch/i.test(se.message)) {
        const Fe = new B(
          "Network Error",
          B.ERR_NETWORK,
          w,
          le,
          se && se.response
        );
        throw Object.defineProperty(Fe, "cause", {
          __proto__: null,
          value: se.cause || se,
          writable: !0,
          enumerable: !1,
          configurable: !0
        }), Fe;
      }
      throw B.from(se, se && se.code, w, le, se && se.response);
    }
  };
}, ab = /* @__PURE__ */ new Map(), Ud = /* @__PURE__ */ new WeakSet(), lb = (e) => {
  const t = ib(e);
  return t && Ud.add(t), t;
}, cb = (e) => Ud.has(e), jd = (e) => {
  const t = /* @__PURE__ */ Object.create(null), n = e && h.hasOwnProp(e, "env") && e.env;
  ["fetch", "Request", "Response", "Blob"].forEach((y) => {
    n && h.hasOwnProp(n, y) && (t[y] = n[y]);
  });
  const { fetch: r, Request: s, Response: o, Blob: i } = t, a = [s, o, r, i];
  let l = a.length, c = l, u, f, p = ab;
  for (; c--; )
    u = a[c], f = p.get(u), f === void 0 && p.set(u, f = c ? /* @__PURE__ */ new Map() : lb(t)), p = f;
  return f;
};
jd();
const Ur = {
  http: o2,
  xhr: B2,
  fetch: {
    get: jd
  }
};
h.forEach(Ur, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { __proto__: null, value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { __proto__: null, value: t });
  }
});
const Rc = (e) => `- ${e}`, ub = (e) => h.isFunction(e) || e === null || e === !1;
function fb(e, t) {
  e = h.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, s;
  const o = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let a;
    if (s = r, !ub(r) && (s = Ur[(a = String(r)).toLowerCase()], s === void 0))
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
` + i.map(Rc).join(`
`) : " " + Rc(i[0]) : "as no adapter specified";
    throw new B(
      "There is no suitable adapter to dispatch the request " + a,
      B.ERR_NOT_SUPPORT
    );
  }
  return s;
}
function db(e) {
  return !!e && (e === Ur.xhr || e === Ur.http || cb(e));
}
const jr = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: fb,
  /**
   * Check whether a resolved adapter is a built-in one.
   * @type {Function}
   */
  isBuiltinAdapter: db,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Ur
};
function $d(e, t) {
  const n = h.getSafeProp(e, "url");
  if (n != null || h.getSafeProp(e, "baseURL"))
    return;
  const r = t(), s = jr.adapters.http;
  if (!(s && r === s && h.getSafeProp(e, "socketPath")) && jr.isBuiltinAdapter(r))
    throw new B(
      `Invalid URL: url cannot be ${n === null ? "null" : "undefined"} when baseURL is not set`,
      B.ERR_INVALID_URL,
      e
    );
}
function qo(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Gr(null, e);
}
function hb() {
  return typeof performance < "u" && h.isFunction(performance.now) ? () => performance.now() : Date.now;
}
function Cc(e, t) {
  return Math.max(0, Math.round(e() - t));
}
function Go(e) {
  const t = h.toSafeFlatObject(e);
  if (qo(t), t.headers = Be.from(h.getSafeProp(t, "headers")), t.data = Wo.call(t, t.transformRequest), ["post", "put", "patch"].indexOf(t.method) !== -1) {
    const o = t.data;
    t.headers.setContentType(
      h.isBlob(o) || h.isFile(o) ? o.type || "application/octet-stream" : "application/x-www-form-urlencoded",
      !1
    );
  }
  const n = jr.getAdapter(t.adapter || tr.adapter, t);
  $d(t, () => n);
  const r = hb(), s = r();
  return n(t).then(
    function(i) {
      qo(t), i.duration = Cc(r, s), t.response = i;
      try {
        i.data = Wo.call(t, t.transformResponse, i);
      } finally {
        delete t.response;
      }
      return i.headers = Be.from(i.headers), i;
    },
    function(i) {
      if (!Cd(i) && (qo(t), i && i.response)) {
        i.response.duration = Cc(r, s), t.response = i.response;
        try {
          i.response.data = Wo.call(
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
const ho = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  ho[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Pc = {};
ho.transitional = function(t, n, r) {
  function s(o, i) {
    return "[Axios v" + ha + "] Transitional option '" + o + "'" + i + (r ? ". " + r : "");
  }
  return (o, i, a) => {
    if (t === !1)
      throw new B(
        s(i, " has been removed" + (n ? " in " + n : "")),
        B.ERR_DEPRECATED
      );
    return n && !Pc[i] && (Pc[i] = !0, console.warn(
      s(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(o, i, a) : !0;
  };
};
ho.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function pb(e, t, n) {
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
const gs = {
  assertOptions: pb,
  validators: ho
}, je = gs.validators, Yo = (e) => {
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
let Pn = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new cc(),
      response: new cc()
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
`, a + 1), c = l === -1 ? i : i.slice(l + 1), u = String(r.stack), f = r2(r, u), p = f === -1 ? u : u.slice(0, f), y = f === -1 ? "" : u.slice(f);
            p.endsWith(c) || (r.stack = p + `
` + i + y);
          }
        } catch {
        }
      throw r;
    }
  }
  _request(t, n) {
    typeof t == "string" ? n = U2(
      this.defaults,
      h.isObject(n) || h.isFunction(n) ? n : {},
      t
    ) : n = Mn(this.defaults, t || {});
    const { transitional: r, paramsSerializer: s, headers: o } = n;
    r !== void 0 && gs.assertOptions(
      r,
      {
        silentJSONParsing: je.transitional(je.boolean),
        forcedJSONParsing: je.transitional(je.boolean),
        clarifyTimeoutError: je.transitional(je.boolean),
        legacyInterceptorReqResOrdering: je.transitional(je.boolean),
        advertiseZstdAcceptEncoding: je.transitional(je.boolean),
        validateStatusUndefinedResolves: je.transitional(je.boolean),
        encodeBasicAuthUsername: je.transitional(je.boolean)
      },
      !1
    ), s != null && (h.isFunction(s) ? n.paramsSerializer = {
      serialize: s
    } : gs.assertOptions(
      s,
      {
        encode: je.function,
        serialize: je.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (h.hasOwnProp(this.defaults, "allowAbsoluteUrls") && this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), gs.assertOptions(
      n,
      {
        baseUrl: je.spelling("baseURL"),
        withXsrfToken: je.spelling("withXSRFToken"),
        serializeErrorResponse: je.boolean
      },
      !0
    ), n.method = (h.getSafeProp(n, "method") || h.getSafeProp(this.defaults, "method") || "get").toLowerCase();
    const i = h.getSafeProp(o, "common"), a = h.getSafeProp(o, n.method), l = o && h.merge(
      Yo(i) ? i : void 0,
      Yo(a) ? a : void 0
    );
    o && h.forEach(Rd.concat("common"), (C) => {
      Yo(h.getSafeProp(o, C)) && delete o[C];
    }), n.headers = Be.concat(l, o);
    const c = [];
    let u = !0;
    this.interceptors.request.forEach(function(S) {
      if (typeof S.runWhen == "function" && S.runWhen(n) === !1)
        return;
      u = u && S.synchronous;
      const E = n.transitional || fa;
      E && E.legacyInterceptorReqResOrdering ? c.unshift(S.fulfilled, S.rejected) : c.push(S.fulfilled, S.rejected);
    });
    const f = [];
    this.interceptors.response.forEach(function(S) {
      f.push(S.fulfilled, S.rejected);
    });
    let p, y = 0, O;
    if (!u) {
      const C = [Go.bind(this), void 0];
      for (C.unshift(...c), C.push(...f), O = C.length, p = Promise.resolve(n); y < O; )
        p = p.then(C[y++], C[y++]);
      return p;
    }
    O = c.length;
    let A = n;
    for (; y < O; ) {
      const C = c[y++], S = c[y++];
      try {
        A = C ? C(A) : A;
      } catch (E) {
        if (!S) {
          p = Promise.reject(E);
          break;
        }
        try {
          const w = S.call(this, E);
          h.isThenable(w) && (p = Promise.resolve(w).then(
            () => Go.call(this, A)
          ));
        } catch (w) {
          p = Promise.reject(w);
        }
        break;
      }
    }
    if (!p)
      try {
        p = Go.call(this, A);
      } catch (C) {
        p = Promise.reject(C);
      }
    for (y = 0, O = f.length; y < O; )
      p = p.then(f[y++], f[y++]);
    return p;
  }
  getUri(t) {
    t = Mn(this.defaults, t), $d(
      t,
      () => jr.getAdapter(t.adapter || tr.adapter, t)
    );
    const n = xd(t.baseURL, t.url, t.allowAbsoluteUrls, t);
    return Sd(n, t.params, t.paramsSerializer);
  }
};
h.forEach(["delete", "get", "head", "options"], function(t) {
  Pn.prototype[t] = async function(n, r) {
    return this.request(
      Mn(r || {}, {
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
        Mn(a || {}, {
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
  Pn.prototype[t] = n(), t !== "query" && (Pn.prototype[t + "Form"] = n(!0));
});
let mb = class Hd {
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
      r.reason || (r.reason = new Gr(o, i, a), n(r.reason));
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
      token: new Hd(function(s) {
        t = s;
      }),
      cancel: t
    };
  }
};
function gb(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function _b(e) {
  return h.isObject(e) && e.isAxiosError === !0;
}
const _s = {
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
Object.entries(_s).forEach(([e, t]) => {
  _s[t] === void 0 && (_s[t] = e);
});
function Vd(e) {
  const t = new Pn(e), n = ad(Pn.prototype.request, t);
  return h.extend(n, Pn.prototype, t, { allOwnKeys: !0 }), h.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(s) {
    return Vd(Mn(e, s));
  }, n;
}
const Pe = Vd(tr);
Pe.Axios = Pn;
Pe.CanceledError = Gr;
Pe.CancelToken = mb;
Pe.isCancel = Cd;
Pe.VERSION = ha;
Pe.toFormData = fo;
Pe.AxiosError = B;
Pe.Cancel = Pe.CanceledError;
Pe.all = function(t) {
  return Promise.all(t);
};
Pe.spread = gb;
Pe.isAxiosError = _b;
Pe.mergeConfig = Mn;
Pe.AxiosHeaders = Be;
Pe.formToJSON = (e) => Td(h.isHTMLForm(e) ? new FormData(e) : e);
Pe.getAdapter = jr.getAdapter;
Pe.HttpStatusCode = _s;
Pe.default = Pe;
const {
  Axios: n5,
  AxiosError: r5,
  CanceledError: s5,
  isCancel: o5,
  CancelToken: i5,
  VERSION: a5,
  all: l5,
  Cancel: c5,
  isAxiosError: u5,
  spread: f5,
  toFormData: d5,
  AxiosHeaders: h5,
  HttpStatusCode: p5,
  formToJSON: m5,
  getAdapter: g5,
  mergeConfig: _5,
  create: b5
} = Pe, bb = "X-Admin-UI-Request", yb = "X-User-UI-Request";
function Lc(e) {
  return e === "/admin" || e.startsWith("/admin/") || e === "/api/v1/admin" || e.startsWith("/api/v1/admin/");
}
function Bd(e) {
  const t = e.trim();
  if (!t) return "";
  try {
    const n = typeof window < "u" ? window.location.origin : "http://localhost";
    return new URL(t, n).pathname;
  } catch {
    return t.split(/[?#]/, 1)[0];
  }
}
function Eb(e) {
  const t = Bd(e);
  return t ? t === "/api/v1" || t.startsWith("/api/v1/") ? t.slice(7) || "/" : t.startsWith("/") ? t : `/${t}` : "";
}
function Sb(e) {
  const t = Eb(e);
  return t ? t === "/auth/me" || t === "/auth/revoke-all-sessions" || t === "/auth/oauth/bind-token" || t === "/user" || t.startsWith("/user/") || t === "/keys" || t.startsWith("/keys/") || t === "/groups/available" || t === "/groups/rates" || t === "/channels/available" || t === "/usage" || t.startsWith("/usage/") || t === "/announcements" || t.startsWith("/announcements/") || t === "/redeem" || t.startsWith("/redeem/") || t === "/subscriptions" || t.startsWith("/subscriptions/") || t === "/channel-monitors" || t.startsWith("/channel-monitors/") ? !0 : t.startsWith("/payment/") ? !(t.startsWith("/payment/public") || t.startsWith("/payment/webhook")) : !1 : !1;
}
function wb(e, t) {
  const n = typeof window < "u" ? window.location.pathname : "";
  return Lc(Bd(e)) || Lc(n);
}
function vb(e) {
  return Sb(e);
}
const Ic = "/api/v1", Ab = Ob();
function Wd(e) {
  return e.startsWith("/") ? e : `/${e}`;
}
function Ob(e) {
  const n = (String(Ic).trim() || Ic).replace(/\/+$/, "");
  return /^[a-z][a-z\d+.-]*:\/\//i.test(n) || n.startsWith("//") ? n : Wd(n);
}
function js() {
  return Ab;
}
function y5(e) {
  const t = Wd(e);
  try {
    return `${typeof window > "u" ? new URL(js()).origin : new URL(js(), window.location.origin).origin}${t}`;
  } catch {
    return t;
  }
}
const pa = "auth_token", Tb = "auth_user", po = "refresh_token", ma = "token_expires_at", Rb = "sub2api-auth-token-refresh", xc = 3e4, Kd = 1e3, Cb = 1e3, Pb = 25;
let ur = null;
function mo() {
  const e = localStorage.getItem(Tb);
  if (!e)
    return null;
  try {
    const t = Number(JSON.parse(e).id);
    return Number.isFinite(t) && t > 0 ? t : null;
  } catch {
    return null;
  }
}
function Lb() {
  const e = localStorage.getItem(po);
  if (!e)
    throw new Error("No refresh token available");
  return {
    accessToken: localStorage.getItem(pa),
    refreshToken: e,
    expiresAt: Number(localStorage.getItem(ma)),
    userID: mo()
  };
}
function Ib(e) {
  const t = localStorage.getItem(pa), n = localStorage.getItem(po), r = Number(localStorage.getItem(ma));
  return !t || !n || !Number.isFinite(r) || r <= Date.now() || mo() !== e.userID ? null : {
    access_token: t,
    refresh_token: n,
    expires_in: Math.max(1, Math.ceil((r - Date.now()) / 1e3)),
    token_type: "Bearer"
  };
}
function $s(e, t) {
  const n = Ib(e);
  return n && (n.refresh_token !== e.refreshToken || t && e.accessToken !== t && n.access_token === e.accessToken) ? n : null;
}
async function xb(e, t, n = Date.now() + Kd) {
  for (; Date.now() < n; ) {
    const r = $s(e, t);
    if (r)
      return r;
    await new Promise((s) => window.setTimeout(s, Pb));
  }
  return $s(e, t);
}
function Nb(e) {
  localStorage.setItem(pa, e.access_token), localStorage.setItem(ma, String(Date.now() + e.expires_in * 1e3)), localStorage.setItem(po, e.refresh_token);
}
async function kb(e, t, n = !1) {
  var s;
  const r = Date.now() + xc + Cb;
  try {
    const i = (await Pe.post(
      `${js()}/auth/refresh`,
      { refresh_token: e.refreshToken },
      { headers: { "Content-Type": "application/json" }, timeout: xc }
    )).data;
    if (i.code !== 0 || !i.data)
      throw new Error(i.message || "Token refresh failed");
    if (localStorage.getItem(po) !== e.refreshToken || mo() !== e.userID) {
      const a = $s(e, t);
      if (a)
        return a;
      throw new Error("Session changed during token refresh");
    }
    return Nb(i.data), i.data;
  } catch (o) {
    const i = (s = o.response) == null ? void 0 : s.status, a = typeof i == "number" && i >= 400 && i < 500, l = await xb(
      e,
      t,
      a && n ? r : Date.now() + Kd
    );
    if (l)
      return l;
    throw o;
  }
}
async function Mb(e) {
  const t = Lb(), n = async (r = !1) => {
    const s = $s(t, e.failedAccessToken);
    return s || kb(t, e.failedAccessToken, r);
  };
  return typeof navigator < "u" && navigator.locks ? navigator.locks.request(Rb, () => n(!1)) : n(!0);
}
function zd(e = {}) {
  if (ur)
    return ur;
  const t = Mb(e);
  ur = t;
  const n = () => {
    ur === t && (ur = null);
  };
  return t.then(n, n), t;
}
const de = Pe.create({
  baseURL: js(),
  withCredentials: !0,
  timeout: 3e4,
  headers: {
    "Content-Type": "application/json"
  }
}), Db = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "UTC";
  }
};
de.interceptors.request.use(
  (e) => {
    const t = localStorage.getItem("auth_token");
    if (t && e.headers && (e.headers.Authorization = `Bearer ${t}`), e.headers && (e.headers["Accept-Language"] = id()), e.method === "get" && (e.params || (e.params = {}), e.params.timezone = Db()), e.headers) {
      const n = String(e.url || "");
      wb(n) && (e.headers[bb] = "1"), vb(n) && (e.headers[yb] = "1");
    }
    return e;
  },
  (e) => Promise.reject(e)
);
const Fb = (e) => {
  const t = e == null ? void 0 : e["retry-after"];
  if (!(typeof t != "string" || !/^\d+$/.test(t.trim())))
    return Number(t.trim());
};
de.interceptors.response.use(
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
    if (e.code === "ERR_CANCELED" || Pe.isCancel(e))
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
        const p = localStorage.getItem("refresh_token"), y = c.includes("/auth/login") || c.includes("/auth/register") || c.includes("/auth/refresh");
        if (p && !y) {
          const E = localStorage.getItem("auth_user");
          t._retry = !0;
          try {
            const w = t.headers, g = (w == null ? void 0 : w.Authorization) ?? (w == null ? void 0 : w.authorization), L = typeof g == "string" && g.startsWith("Bearer ") ? g.slice(7) : null, x = await zd({ failedAccessToken: L });
            return t.headers && (t.headers.Authorization = `Bearer ${x.access_token}`), de(t);
          } catch (w) {
            if (localStorage.getItem("refresh_token") !== p || localStorage.getItem("auth_user") !== E)
              return Promise.reject({
                status: 401,
                code: "AUTH_SESSION_CHANGED",
                message: "Authentication session changed while refreshing."
              });
            if (Pe.isAxiosError(w)) {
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
        const O = !!localStorage.getItem("auth_token"), A = (i = e.config) == null ? void 0 : i.headers, C = (A == null ? void 0 : A.Authorization) ?? (A == null ? void 0 : A.authorization), S = typeof C == "string" ? C.trim() !== "" : Array.isArray(C) ? C.length > 0 : !!C;
        localStorage.removeItem("auth_token"), localStorage.removeItem("refresh_token"), localStorage.removeItem("auth_user"), localStorage.removeItem("token_expires_at"), (O || S) && !y && sessionStorage.setItem("auth_expired", "1"), window.location.pathname.includes("/login") || (window.location.href = "/login");
      }
      return Promise.reject({
        status: a,
        code: u.code,
        reason: u.reason,
        error: u.error,
        message: u.message || u.detail || e.message,
        metadata: u.metadata,
        retry_after_seconds: Fb(e.response.headers)
      });
    }
    return Promise.reject({
      status: 0,
      code: e.code || "ERR_NETWORK",
      message: "Network error. Please check your connection."
    });
  }
);
async function Ub() {
  const { data: e } = await de.get("/admin/system/version");
  return e;
}
async function qd(e = !1) {
  const { data: t } = await de.get("/admin/system/check-updates", {
    params: e ? { force: "true" } : void 0
  });
  return t;
}
async function jb() {
  const { data: e } = await de.get(
    "/admin/system/rollback-versions"
  );
  return e;
}
const Gd = 900 * 1e3;
async function $b() {
  const { data: e } = await de.post("/admin/system/update", void 0, {
    timeout: Gd
  });
  return e;
}
async function Hb(e) {
  const { data: t } = await de.post(
    "/admin/system/rollback",
    e ? { version: e } : void 0,
    { timeout: Gd }
  );
  return t;
}
async function Vb() {
  const { data: e } = await de.post("/admin/system/restart");
  return e;
}
const E5 = {
  getVersion: Ub,
  checkUpdates: qd,
  performUpdate: $b,
  getRollbackVersions: jb,
  rollback: Hb,
  restartService: Vb
};
function ga(e) {
  return "requires_2fa" in e && e.requires_2fa === !0;
}
function go(e) {
  localStorage.setItem("auth_token", e);
}
function _o(e) {
  localStorage.setItem("refresh_token", e);
}
function bo(e) {
  const t = Date.now() + e * 1e3;
  localStorage.setItem("token_expires_at", String(t));
}
function Yd() {
  return localStorage.getItem("auth_token");
}
function Jd() {
  return localStorage.getItem("refresh_token");
}
function Bb() {
  const e = localStorage.getItem("token_expires_at");
  return e ? parseInt(e, 10) : null;
}
function Xd() {
  localStorage.removeItem("auth_token"), localStorage.removeItem("refresh_token"), localStorage.removeItem("auth_user"), localStorage.removeItem("token_expires_at");
}
async function Wb(e) {
  const { data: t } = await de.post("/auth/login", e);
  return ga(t) || (go(t.access_token), t.refresh_token && _o(t.refresh_token), t.expires_in && bo(t.expires_in), localStorage.setItem("auth_user", JSON.stringify(t.user))), t;
}
async function Kb(e) {
  const { data: t } = await de.post("/auth/login/2fa", e);
  return go(t.access_token), t.refresh_token && _o(t.refresh_token), t.expires_in && bo(t.expires_in), localStorage.setItem("auth_user", JSON.stringify(t.user)), t;
}
async function zb(e) {
  const { data: t } = await de.post("/auth/register", e);
  return go(t.access_token), t.refresh_token && _o(t.refresh_token), t.expires_in && bo(t.expires_in), localStorage.setItem("auth_user", JSON.stringify(t.user)), t;
}
async function qb() {
  return de.get("/auth/me");
}
async function Gb() {
  const e = Jd();
  if (e)
    try {
      await de.post("/auth/logout", { refresh_token: e });
    } catch {
    }
  Xd();
}
function Qd(e) {
  const t = {};
  return typeof (e == null ? void 0 : e.adoptDisplayName) == "boolean" && (t.adopt_display_name = e.adoptDisplayName), typeof (e == null ? void 0 : e.adoptAvatar) == "boolean" && (t.adopt_avatar = e.adoptAvatar), t;
}
function Yb(e) {
  return typeof e.access_token == "string" && e.access_token.trim().length > 0;
}
function Jb(e) {
  return Yb(e) ? "login" : "bind";
}
function Xb(e) {
  return Jb(e);
}
function Qb(e) {
  return e.error === "invitation_required";
}
function Zb(e) {
  return !!(e.suggested_display_name || e.suggested_avatar_url);
}
async function ey() {
  return zd();
}
async function ty() {
  const { data: e } = await de.post("/auth/revoke-all-sessions");
  return e;
}
function ny() {
  return Yd() !== null;
}
async function Zd() {
  const { data: e } = await de.get("/settings/public");
  return e;
}
async function ry(e) {
  const { data: t } = await de.post("/auth/send-verify-code", e);
  return t;
}
async function sy(e) {
  const { data: t } = await de.post(
    "/auth/oauth/pending/send-verify-code",
    e
  );
  return t;
}
async function oy(e) {
  const { data: t } = await de.post("/auth/validate-promo-code", { code: e });
  return t;
}
async function iy(e) {
  const { data: t } = await de.post("/auth/validate-invitation-code", { code: e });
  return t;
}
async function ay(e) {
  const { data: t } = await de.post("/auth/forgot-password", e);
  return t;
}
async function ly(e) {
  const { data: t } = await de.post("/auth/reset-password", e);
  return t;
}
async function cy(e, t, n) {
  return eh(e, t, n);
}
async function uy(e, t, n) {
  return th(e, t, n);
}
async function fy(e, t, n) {
  return nh(e, t, n);
}
async function yo(e, t, n, r) {
  const s = r == null ? void 0 : r.trim(), { data: o } = await de.post(
    `/auth/oauth/${e}/complete-registration`,
    {
      invitation_code: t,
      ...s ? { aff_code: s } : {},
      ...Qd(n)
    }
  );
  return o;
}
async function eh(e, t, n) {
  return yo("linuxdo", e, t, n);
}
async function th(e, t, n) {
  return yo("oidc", e, t, n);
}
async function nh(e, t, n) {
  return yo("wechat", e, t, n);
}
async function dy(e, t, n) {
  return yo("dingtalk", e, t, n);
}
async function rh(e) {
  const { data: t } = await de.post(
    "/auth/oauth/pending/exchange",
    Qd(e)
  );
  return t;
}
async function hy(e) {
  return rh(e);
}
const jn = {
  login: Wb,
  login2FA: Kb,
  isTotp2FARequired: ga,
  register: zb,
  getCurrentUser: qb,
  logout: Gb,
  isAuthenticated: ny,
  setAuthToken: go,
  setRefreshToken: _o,
  setTokenExpiresAt: bo,
  getAuthToken: Yd,
  getRefreshToken: Jd,
  getTokenExpiresAt: Bb,
  clearAuthToken: Xd,
  getPublicSettings: Zd,
  sendVerifyCode: ry,
  sendPendingOAuthVerifyCode: sy,
  validatePromoCode: oy,
  validateInvitationCode: iy,
  forgotPassword: ay,
  resetPassword: ly,
  refreshToken: ey,
  revokeAllSessions: ty,
  getPendingOAuthBindLoginKind: Xb,
  isPendingOAuthCreateAccountRequired: Qb,
  hasPendingOAuthSuggestedProfile: Zb,
  completePendingOAuthBindLogin: rh,
  createPendingLinuxDoOAuthAccount: eh,
  createPendingOIDCOAuthAccount: th,
  createPendingWeChatOAuthAccount: nh,
  exchangePendingOAuthCompletion: hy,
  completeLinuxDoOAuthRegistration: cy,
  completeOIDCOAuthRegistration: uy,
  completeWeChatOAuthRegistration: fy,
  createPendingDingTalkOAuthAccount: dy
}, Nc = "零一 API", sh = /* @__PURE__ */ df("app", () => {
  const e = /* @__PURE__ */ he(!1), t = /* @__PURE__ */ he(!1), n = /* @__PURE__ */ he(0), r = /* @__PURE__ */ he(!1), s = /* @__PURE__ */ he([]), o = /* @__PURE__ */ he(!1), i = /* @__PURE__ */ he(!1), a = /* @__PURE__ */ he(Nc), l = /* @__PURE__ */ he(""), c = /* @__PURE__ */ he(""), u = /* @__PURE__ */ he(""), f = /* @__PURE__ */ he(""), p = /* @__PURE__ */ he(""), y = /* @__PURE__ */ he(null);
  let O = null, A = null, C = 0;
  const S = /* @__PURE__ */ he(!1), E = /* @__PURE__ */ he(!1), w = /* @__PURE__ */ he(""), g = /* @__PURE__ */ he(""), L = /* @__PURE__ */ he(!1), x = /* @__PURE__ */ he("source"), T = /* @__PURE__ */ he(null);
  let F = 0;
  const I = Ie(() => s.value.length > 0), W = Ie(() => {
    var b;
    return ((b = y.value) == null ? void 0 : b.backend_mode_enabled) ?? !1;
  }), K = /* @__PURE__ */ he(0);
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
  function Q(b, R, U) {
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
    return Q("success", b, R);
  }
  function _e(b, R = 5e3) {
    return Q("error", b, R);
  }
  function q(b, R = 3e3) {
    return Q("info", b, R);
  }
  function X(b, R = 4e3) {
    return Q("warning", b, R);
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
  async function Me(b, R) {
    ee(!0);
    try {
      return await b();
    } catch (U) {
      const N = R || U.message || Yn.global.t("common.unknownError");
      return _e(N), null;
    } finally {
      ee(!1);
    }
  }
  function De() {
    e.value = !1, r.value = !1, K.value = 0, s.value = [];
  }
  async function Je(b = !1) {
    if (S.value && !b)
      return {
        current_version: w.value,
        latest_version: g.value,
        has_update: L.value,
        build_type: x.value,
        release_info: T.value || void 0,
        cached: !0
      };
    if (E.value)
      return null;
    E.value = !0;
    try {
      const R = await qd(b);
      return w.value = R.current_version, g.value = R.latest_version, L.value = R.has_update, x.value = R.build_type || "source", T.value = R.release_info || null, S.value = !0, R;
    } catch (R) {
      return console.error("Failed to fetch version:", R), null;
    } finally {
      E.value = !1;
    }
  }
  function rt() {
    S.value = !1, L.value = !1;
  }
  function st(b) {
    typeof window < "u" && (window.__APP_CONFIG__ = { ...b }), y.value = b, a.value = b.site_name || Nc, l.value = b.site_logo || "", c.value = b.version || "", u.value = b.contact_info || "", f.value = b.api_base_url || "", p.value = b.doc_url || "", o.value = !0;
  }
  function se(b = !1) {
    if (O)
      return b && !A && (C += 1, A = O.then(() => se(!0)).finally(() => {
        A = null;
      })), b ? A : O;
    if (b && (C += 1), !o.value && !b && window.__APP_CONFIG__)
      return st(window.__APP_CONFIG__), Promise.resolve(window.__APP_CONFIG__);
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
        doc_url: p.value,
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
      U = Zd();
    } catch (D) {
      return console.error("Failed to fetch public settings:", D), i.value = !1, Promise.resolve(null);
    }
    const N = U.then((D) => (R === C && st(D), D)).catch((D) => (console.error("Failed to fetch public settings:", D), null)).finally(() => {
      O === N && (O = null, i.value = !1);
    });
    return O = N, N;
  }
  function Fe() {
    C += 1, o.value = !1, y.value = null;
  }
  function _() {
    return window.__APP_CONFIG__ ? (st(window.__APP_CONFIG__), !0) : !1;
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
    docUrl: p,
    cachedPublicSettings: y,
    // Version state
    versionLoaded: S,
    versionLoading: E,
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
    showToast: Q,
    showSuccess: ie,
    showError: _e,
    showInfo: q,
    showWarning: X,
    hideToast: oe,
    clearAllToasts: ce,
    withLoading: le,
    withLoadingAndError: Me,
    reset: De,
    // Version actions
    fetchVersion: Je,
    clearVersionCache: rt,
    // Public settings actions
    fetchPublicSettings: se,
    clearPublicSettingsCache: Fe,
    initFromInjectedConfig: _
  };
}), py = {
  class: "pointer-events-none fixed right-4 top-4 z-[9999] space-y-3",
  "aria-live": "polite",
  "aria-atomic": "true"
}, my = { class: "p-4" }, gy = { class: "flex items-start gap-3" }, _y = { class: "mt-0.5 flex-shrink-0" }, by = { class: "min-w-0 flex-1" }, yy = {
  key: 0,
  class: "text-sm font-semibold text-gray-900 dark:text-white"
}, Ey = ["onClick"], Sy = {
  key: 0,
  class: "h-1 bg-gray-100 dark:bg-dark-700"
}, wy = /* @__PURE__ */ Qn({
  __name: "Toast",
  setup(e) {
    const t = sh(), n = Ie(() => t.toasts), r = (l) => {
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
    return (l, c) => ($t(), Rs(sp, { to: "body" }, [
      _t("div", py, [
        Ve(Lm, {
          "enter-active-class": "transition ease-out duration-300",
          "enter-from-class": "opacity-0 translate-x-full",
          "enter-to-class": "opacity-100 translate-x-0",
          "leave-active-class": "transition ease-in duration-200",
          "leave-from-class": "opacity-100 translate-x-0",
          "leave-to-class": "opacity-0 translate-x-full"
        }, {
          default: _u(() => [
            ($t(!0), hr(We, null, bp(n.value, (u) => ($t(), hr("div", {
              key: u.id,
              class: an([
                "pointer-events-auto min-w-[320px] max-w-md overflow-hidden rounded-lg border shadow-card",
                "bg-white dark:bg-dark-800",
                o(u.type)
              ])
            }, [
              _t("div", my, [
                _t("div", gy, [
                  _t("div", _y, [
                    Ve(fl, {
                      name: r(u.type),
                      size: "md",
                      class: an(s(u.type)),
                      "aria-hidden": "true"
                    }, null, 8, ["name", "class"])
                  ]),
                  _t("div", by, [
                    u.title ? ($t(), hr("p", yy, Qo(u.title), 1)) : li("", !0),
                    _t("p", {
                      class: an([
                        "text-sm leading-relaxed",
                        u.title ? "mt-1 text-gray-600 dark:text-gray-300" : "text-gray-900 dark:text-white"
                      ])
                    }, Qo(u.message), 3)
                  ]),
                  _t("button", {
                    onClick: (f) => a(u.id),
                    class: "-m-1 flex-shrink-0 rounded p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:text-gray-500 dark:hover:bg-dark-700 dark:hover:text-gray-300",
                    "aria-label": "Close notification"
                  }, [
                    Ve(fl, {
                      name: "x",
                      size: "sm"
                    })
                  ], 8, Ey)
                ])
              ]),
              u.duration ? ($t(), hr("div", Sy, [
                _t("div", {
                  class: an(["h-full toast-progress", i(u.type)]),
                  style: qs({ animationDuration: `${u.duration}ms` })
                }, null, 6)
              ])) : li("", !0)
            ], 2))), 128))
          ]),
          _: 1
        })
      ])
    ]));
  }
}), vy = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [r, s] of t)
    n[r] = s;
  return n;
}, Ay = /* @__PURE__ */ vy(wy, [["__scopeId", "data-v-fc5fa96e"]]);
function oh() {
  if (!window.PublicKeyCredential || !navigator.credentials)
    throw new Error("Passkeys are not supported by this browser");
}
function wr(e) {
  const t = e.replace(/-/g, "+").replace(/_/g, "/"), n = t + "=".repeat((4 - t.length % 4) % 4), r = atob(n);
  return Uint8Array.from(r, (o) => o.charCodeAt(0)).buffer;
}
function on(e) {
  if (e === null) return null;
  const t = new Uint8Array(e);
  let n = "";
  for (const r of t) n += String.fromCharCode(r);
  return btoa(n).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function Oy(e) {
  const t = { ...e };
  t.challenge = wr(String(t.challenge));
  const n = { ...t.user };
  return n.id = wr(String(n.id)), t.user = n, Array.isArray(t.excludeCredentials) && (t.excludeCredentials = t.excludeCredentials.map((r) => ({
    ...r,
    id: wr(String(r.id))
  }))), t;
}
function Ty(e) {
  const t = { ...e };
  return t.challenge = wr(String(t.challenge)), Array.isArray(t.allowCredentials) && (t.allowCredentials = t.allowCredentials.map((n) => ({
    ...n,
    id: wr(String(n.id))
  }))), t;
}
function Ry(e) {
  const t = e.response;
  return {
    id: e.id,
    rawId: on(e.rawId),
    type: e.type,
    authenticatorAttachment: e.authenticatorAttachment,
    clientExtensionResults: e.getClientExtensionResults(),
    response: {
      attestationObject: on(t.attestationObject),
      clientDataJSON: on(t.clientDataJSON),
      transports: typeof t.getTransports == "function" ? t.getTransports() : []
    }
  };
}
function Cy(e) {
  const t = e.response;
  return {
    id: e.id,
    rawId: on(e.rawId),
    type: e.type,
    authenticatorAttachment: e.authenticatorAttachment,
    clientExtensionResults: e.getClientExtensionResults(),
    response: {
      authenticatorData: on(t.authenticatorData),
      clientDataJSON: on(t.clientDataJSON),
      signature: on(t.signature),
      userHandle: on(t.userHandle)
    }
  };
}
async function Py(e) {
  oh();
  const { data: t } = e ? await de.post("/auth/passkey/login/begin", e) : await de.post("/auth/passkey/login/begin"), n = await navigator.credentials.get({
    publicKey: Ty(t.options.publicKey)
  });
  if (!(n instanceof PublicKeyCredential))
    throw new Error("Passkey sign-in was cancelled");
  const { data: r } = await de.post("/auth/passkey/login/finish", {
    session_token: t.session_token,
    credential: Cy(n)
  });
  return r;
}
async function Ly(e, t) {
  oh();
  const { data: n } = await de.post(
    "/user/passkeys/register/begin",
    { password: t }
  ), r = await navigator.credentials.create({
    publicKey: Oy(n.options.publicKey)
  });
  if (!(r instanceof PublicKeyCredential))
    throw new Error("Passkey creation was cancelled");
  const { data: s } = await de.post(
    "/user/passkeys/register/finish",
    {
      session_token: n.session_token,
      name: e,
      credential: Ry(r)
    }
  );
  return s;
}
async function Iy() {
  const { data: e } = await de.get("/user/passkeys");
  return e;
}
async function xy(e, t) {
  await de.patch(`/user/passkeys/${e}`, { name: t });
}
async function Ny(e, t) {
  await de.delete(`/user/passkeys/${e}`, { data: { password: t } });
}
const ky = {
  isSupported: () => !!(window.PublicKeyCredential && navigator.credentials),
  login: Py,
  register: Ly,
  list: Iy,
  rename: xy,
  remove: Ny
}, $n = "auth_token", Jo = "auth_user", ls = "refresh_token", cs = "token_expires_at", vr = "pending_auth_session", My = 60 * 1e3, Dy = 120 * 1e3;
function kc() {
  return Object.assign(new Error("Authentication session changed while refreshing."), {
    code: "AUTH_SESSION_CHANGED"
  });
}
function Mc(e) {
  return (e == null ? void 0 : e.code) === "AUTH_SESSION_CHANGED";
}
function Fy(e) {
  return e === "pending_oauth_token" ? "pending_oauth_token" : "pending_auth_token";
}
function Dc() {
  const e = localStorage.getItem(vr);
  if (!e)
    return null;
  try {
    const t = JSON.parse(e), n = typeof (t == null ? void 0 : t.provider) == "string" ? t.provider.trim() : "";
    return n ? {
      token: typeof (t == null ? void 0 : t.token) == "string" ? t.token : "",
      token_field: Fy(t == null ? void 0 : t.token_field),
      provider: n,
      redirect: typeof (t == null ? void 0 : t.redirect) == "string" ? t.redirect : void 0,
      adoption_required: typeof (t == null ? void 0 : t.adoption_required) == "boolean" ? t.adoption_required : void 0,
      suggested_display_name: typeof (t == null ? void 0 : t.suggested_display_name) == "string" ? t.suggested_display_name : void 0,
      suggested_avatar_url: typeof (t == null ? void 0 : t.suggested_avatar_url) == "string" ? t.suggested_avatar_url : void 0
    } : (localStorage.removeItem(vr), null);
  } catch {
    return localStorage.removeItem(vr), null;
  }
}
function Uy(e) {
  localStorage.setItem(vr, JSON.stringify(e));
}
function Fc() {
  localStorage.removeItem(vr);
}
const jy = /* @__PURE__ */ df("auth", () => {
  const e = /* @__PURE__ */ he(null), t = /* @__PURE__ */ he(null), n = /* @__PURE__ */ he(null), r = /* @__PURE__ */ he(null), s = /* @__PURE__ */ he("standard"), o = /* @__PURE__ */ he(null);
  let i = null, a = null, l = 0, c = 0, u = 0;
  const f = Ie(() => !!t.value && !!e.value), p = Ie(() => {
    var q;
    return ((q = e.value) == null ? void 0 : q.role) === "admin";
  }), y = Ie(() => s.value === "simple"), O = Ie(() => o.value !== null);
  function A(q, X) {
    const { run_mode: oe, ...ce } = q;
    return s.value = X ?? (oe === "simple" ? "simple" : "standard"), e.value = ce, localStorage.setItem(
      Jo,
      JSON.stringify({ ...ce, run_mode: s.value })
    ), e.value;
  }
  function C(q) {
    const X = localStorage.getItem($n), oe = localStorage.getItem(Jo), ce = localStorage.getItem(ls), le = localStorage.getItem(cs);
    if (o.value = Dc(), X && oe)
      try {
        const Me = JSON.parse(oe);
        return l++, t.value = X, A(Me, q), n.value = ce, r.value = le ? parseInt(le, 10) : null, !0;
      } catch (Me) {
        console.error("Failed to parse saved user data:", Me), _e({ preservePendingAuthSession: !0 });
      }
    return !1;
  }
  function S(q) {
    s.value = q;
  }
  function E() {
    C() && (ie().catch((q) => {
      console.error("Failed to refresh user on init:", q);
    }), w(), n.value && r.value !== null && L(r.value));
  }
  function w() {
    g(), i = setInterval(() => {
      t.value && ie().catch((q) => {
        console.error("Auto-refresh user failed:", q);
      });
    }, My);
  }
  function g() {
    i && (clearInterval(i), i = null);
  }
  function L(q) {
    a && (clearTimeout(a), a = null);
    const X = Date.now(), oe = Math.max(0, q - X - Dy);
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
    r.value = X, localStorage.setItem(cs, String(X)), L(X);
  }
  async function T() {
    if (n.value)
      try {
        const q = await jn.refreshToken();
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
      const X = await jn.login(q);
      return ga(X) || M(X), X;
    } catch (X) {
      throw _e({ preservePendingAuthSession: o.value !== null }), X;
    }
  }
  async function W(q, X) {
    try {
      const oe = await jn.login2FA({ temp_token: q, totp_code: X });
      return M(oe), e.value;
    } catch (oe) {
      throw _e({ preservePendingAuthSession: o.value !== null }), oe;
    }
  }
  async function K(q) {
    try {
      const X = await ky.login(q);
      return M(X), e.value;
    } catch (X) {
      throw _e({ preservePendingAuthSession: o.value !== null }), X;
    }
  }
  function M(q) {
    l++, t.value = q.access_token, q.refresh_token && (n.value = q.refresh_token, localStorage.setItem(ls, q.refresh_token)), A(q.user), localStorage.setItem($n, q.access_token), ee(), w(), q.refresh_token && q.expires_in && x(q.expires_in);
  }
  async function Y(q) {
    try {
      const X = await jn.register(q);
      return M(X), e.value;
    } catch (X) {
      throw _e({ preservePendingAuthSession: o.value !== null }), X;
    }
  }
  async function ae(q) {
    const X = ++l;
    g(), F(), t.value = null, e.value = null, s.value = "standard", t.value = q, localStorage.setItem($n, q);
    const oe = localStorage.getItem(ls), ce = localStorage.getItem(cs);
    oe && (n.value = oe), ce && (r.value = parseInt(ce, 10));
    try {
      const le = await ie();
      if (X !== l) throw kc();
      return w(), oe && r.value !== null && L(r.value), ee(), le;
    } catch (le) {
      throw X === l && !Mc(le) && _e({ preservePendingAuthSession: o.value !== null }), le;
    }
  }
  function Re(q) {
    if (o.value = q, q) {
      Uy(q);
      return;
    }
    Fc();
  }
  function ee() {
    Re(null);
  }
  async function Q() {
    try {
      await jn.logout();
    } catch (q) {
      console.warn("Logout API call failed, clearing local session anyway", q);
    } finally {
      _e();
    }
  }
  async function ie() {
    if (!t.value)
      throw new Error("Not authenticated");
    const q = l, X = ++c, oe = localStorage.getItem($n);
    try {
      const ce = await jn.getCurrentUser(), le = localStorage.getItem($n);
      if (q !== l || oe !== le && (!le || mo() !== ce.data.id))
        throw kc();
      return X < u && e.value ? e.value : (u = X, A(ce.data));
    } catch (ce) {
      throw (ce == null ? void 0 : ce.status) === 401 && q === l && X === c && !Mc(ce) && _e({ preservePendingAuthSession: o.value !== null }), ce;
    }
  }
  function _e(q) {
    if (l++, g(), F(), t.value = null, n.value = null, r.value = null, e.value = null, s.value = "standard", localStorage.removeItem($n), localStorage.removeItem(Jo), localStorage.removeItem(ls), localStorage.removeItem(cs), q != null && q.preservePendingAuthSession) {
      o.value = Dc();
      return;
    }
    o.value = null, Fc();
  }
  return {
    // State
    user: e,
    token: t,
    runMode: /* @__PURE__ */ Tr(s),
    pendingAuthSession: /* @__PURE__ */ Tr(o),
    // Computed
    isAuthenticated: f,
    isAdmin: p,
    isSimpleMode: y,
    hasPendingAuthSession: O,
    // Actions
    login: I,
    loginWithPasskey: K,
    login2FA: W,
    register: Y,
    setToken: ae,
    logout: Q,
    checkAuth: E,
    hydrateAuthSnapshot: C,
    setRunModeSnapshot: S,
    refreshUser: ie,
    setPendingAuthSession: Re,
    clearPendingAuthSession: ee
  };
}), $y = {
  "admin-usage": () => import("./UsageView-C89arzgR.js"),
  "user-usage": () => import("./UsageView-BSpS9Crr.js"),
  "risk-control": () => import("./RiskControlView-BwSLz9PC.js"),
  "payment-result": () => import("./PaymentResultView-DBaHniPs.js")
}, Xo = /* @__PURE__ */ new WeakMap();
function S5(e) {
  return {
    name: "ZeroOnePage-" + e,
    render: () => Kt("div", { "data-zero-one-page": e }),
    mounted() {
      var S;
      const t = this.$el, n = this.$router, r = this.$route.name, s = Wm(), o = jy(s);
      sh(s).initFromInjectedConfig(), o.hydrateAuthSnapshot(((S = this.$pinia._s.get("auth")) == null ? void 0 : S.runMode) === "simple" ? "simple" : "standard");
      const i = /* @__PURE__ */ au(this.$route), a = new Proxy({}, {
        get: (E, w) => Reflect.get(i.value, w)
      }), l = n.afterEach((E, w, g) => {
        !g && E.name === r && (i.value = E);
      }), c = window.__ZERO_ONE_NAVIGATION_RECONCILIATION__;
      let u = !0, f, p;
      const y = document.createElement("link");
      y.rel = "stylesheet", y.href = new URL(
        /* @vite-ignore */
        "./console-pages.css",
        import.meta.url
      ).href, document.head.append(y), Xo.set(t, () => {
        u = !1, l(), p == null || p(), f == null || f(), Km(s), y.remove();
      });
      function O() {
        return (localStorage.getItem("sub2api_locale") || document.documentElement.lang).startsWith("zh") ? "zh" : "en";
      }
      function A() {
        const E = O();
        E !== Yn.global.locale.value && od(E).then(() => {
          u && O() === E && (Yn.global.locale.value = E);
        });
      }
      function C(E) {
        if (!u) return;
        const w = Hm({
          render: () => [Kt(E, { key: i.value.fullPath }), Kt(Ay)]
        });
        w.use(s), w.use(Yn), w.component("RouterLink", n0), w.provide(so, n), w.provide(Ji, a), w.mount(t), f = () => w.unmount(), p = c == null ? void 0 : c.register("console-" + e, A);
      }
      Promise.all([$y[e](), N1()]).then(([E]) => C(E.default)).catch(() => {
        if (!u) return;
        const E = document.createElement("button");
        E.className = "btn btn-secondary", E.textContent = document.documentElement.lang.startsWith("zh") ? "加载失败，点击重试" : "Loading failed. Retry", E.onclick = () => window.location.reload(), t.replaceChildren(E);
      });
    },
    beforeUnmount() {
      var n;
      const t = this.$el;
      (n = Xo.get(t)) == null || n(), Xo.delete(t);
    }
  };
}
export {
  S5 as $,
  Hr as A,
  qy as B,
  Qy as C,
  de as D,
  vy as E,
  We as F,
  ki as G,
  au as H,
  Hy as I,
  du as J,
  Wy as K,
  sp as L,
  Kt as M,
  sm as N,
  ue as O,
  Js as P,
  Jy as Q,
  y5 as R,
  E5 as S,
  zy as T,
  Yn as U,
  id as V,
  df as W,
  jy as X,
  Pu as Y,
  Xy as Z,
  fl as _,
  Lu as a,
  _t as b,
  hr as c,
  Qn as d,
  br as e,
  By as f,
  li as g,
  bp as h,
  Ve as i,
  Ky as j,
  Vy as k,
  Ie as l,
  $t as m,
  an as n,
  Wi as o,
  qp as p,
  Rs as q,
  he as r,
  _u as s,
  Qo as t,
  oa as u,
  Gy as v,
  un as w,
  qs as x,
  sh as y,
  Yy as z
};
