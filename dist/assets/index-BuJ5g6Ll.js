function FS(n, r) {
  for (var i = 0; i < r.length; i++) {
    const l = r[i]
    if (typeof l != 'string' && !Array.isArray(l)) {
      for (const u in l)
        if (u !== 'default' && !(u in n)) {
          const s = Object.getOwnPropertyDescriptor(l, u)
          s &&
            Object.defineProperty(
              n,
              u,
              s.get ? s : { enumerable: !0, get: () => l[u] }
            )
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(n, Symbol.toStringTag, { value: 'Module' })
  )
}
;(function () {
  const r = document.createElement('link').relList
  if (r && r.supports && r.supports('modulepreload')) return
  for (const u of document.querySelectorAll('link[rel="modulepreload"]')) l(u)
  new MutationObserver((u) => {
    for (const s of u)
      if (s.type === 'childList')
        for (const d of s.addedNodes)
          d.tagName === 'LINK' && d.rel === 'modulepreload' && l(d)
  }).observe(document, { childList: !0, subtree: !0 })
  function i(u) {
    const s = {}
    return (
      u.integrity && (s.integrity = u.integrity),
      u.referrerPolicy && (s.referrerPolicy = u.referrerPolicy),
      u.crossOrigin === 'use-credentials'
        ? (s.credentials = 'include')
        : u.crossOrigin === 'anonymous'
          ? (s.credentials = 'omit')
          : (s.credentials = 'same-origin'),
      s
    )
  }
  function l(u) {
    if (u.ep) return
    u.ep = !0
    const s = i(u)
    fetch(u.href, s)
  }
})()
function Lo(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, 'default')
    ? n.default
    : n
}
var Nf = { exports: {} },
  mo = {}
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Im
function qS() {
  if (Im) return mo
  Im = 1
  var n = Symbol.for('react.transitional.element'),
    r = Symbol.for('react.fragment')
  function i(l, u, s) {
    var d = null
    if (
      (s !== void 0 && (d = '' + s),
      u.key !== void 0 && (d = '' + u.key),
      'key' in u)
    ) {
      s = {}
      for (var g in u) g !== 'key' && (s[g] = u[g])
    } else s = u
    return (
      (u = s.ref),
      { $$typeof: n, type: l, key: d, ref: u !== void 0 ? u : null, props: s }
    )
  }
  return (mo.Fragment = r), (mo.jsx = i), (mo.jsxs = i), mo
}
var Wm
function GS() {
  return Wm || ((Wm = 1), (Nf.exports = qS())), Nf.exports
}
var pn = GS(),
  jf = { exports: {} },
  Be = {}
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Jm
function PS() {
  if (Jm) return Be
  Jm = 1
  var n = Symbol.for('react.transitional.element'),
    r = Symbol.for('react.portal'),
    i = Symbol.for('react.fragment'),
    l = Symbol.for('react.strict_mode'),
    u = Symbol.for('react.profiler'),
    s = Symbol.for('react.consumer'),
    d = Symbol.for('react.context'),
    g = Symbol.for('react.forward_ref'),
    h = Symbol.for('react.suspense'),
    v = Symbol.for('react.memo'),
    m = Symbol.for('react.lazy'),
    S = Symbol.iterator
  function b(T) {
    return T === null || typeof T != 'object'
      ? null
      : ((T = (S && T[S]) || T['@@iterator']),
        typeof T == 'function' ? T : null)
  }
  var w = {
      isMounted: function () {
        return !1
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    x = Object.assign,
    O = {}
  function C(T, q, ee) {
    ;(this.props = T),
      (this.context = q),
      (this.refs = O),
      (this.updater = ee || w)
  }
  ;(C.prototype.isReactComponent = {}),
    (C.prototype.setState = function (T, q) {
      if (typeof T != 'object' && typeof T != 'function' && T != null)
        throw Error(
          'takes an object of state variables to update or a function which returns an object of state variables.'
        )
      this.updater.enqueueSetState(this, T, q, 'setState')
    }),
    (C.prototype.forceUpdate = function (T) {
      this.updater.enqueueForceUpdate(this, T, 'forceUpdate')
    })
  function A() {}
  A.prototype = C.prototype
  function R(T, q, ee) {
    ;(this.props = T),
      (this.context = q),
      (this.refs = O),
      (this.updater = ee || w)
  }
  var N = (R.prototype = new A())
  ;(N.constructor = R), x(N, C.prototype), (N.isPureReactComponent = !0)
  var H = Array.isArray,
    M = { H: null, A: null, T: null, S: null, V: null },
    j = Object.prototype.hasOwnProperty
  function _(T, q, ee, J, I, ue) {
    return (
      (ee = ue.ref),
      {
        $$typeof: n,
        type: T,
        key: q,
        ref: ee !== void 0 ? ee : null,
        props: ue,
      }
    )
  }
  function G(T, q) {
    return _(T.type, q, void 0, void 0, void 0, T.props)
  }
  function P(T) {
    return typeof T == 'object' && T !== null && T.$$typeof === n
  }
  function Y(T) {
    var q = { '=': '=0', ':': '=2' }
    return (
      '$' +
      T.replace(/[=:]/g, function (ee) {
        return q[ee]
      })
    )
  }
  var te = /\/+/g
  function W(T, q) {
    return typeof T == 'object' && T !== null && T.key != null
      ? Y('' + T.key)
      : q.toString(36)
  }
  function ae() {}
  function k(T) {
    switch (T.status) {
      case 'fulfilled':
        return T.value
      case 'rejected':
        throw T.reason
      default:
        switch (
          (typeof T.status == 'string'
            ? T.then(ae, ae)
            : ((T.status = 'pending'),
              T.then(
                function (q) {
                  T.status === 'pending' &&
                    ((T.status = 'fulfilled'), (T.value = q))
                },
                function (q) {
                  T.status === 'pending' &&
                    ((T.status = 'rejected'), (T.reason = q))
                }
              )),
          T.status)
        ) {
          case 'fulfilled':
            return T.value
          case 'rejected':
            throw T.reason
        }
    }
    throw T
  }
  function ne(T, q, ee, J, I) {
    var ue = typeof T
    ;(ue === 'undefined' || ue === 'boolean') && (T = null)
    var ce = !1
    if (T === null) ce = !0
    else
      switch (ue) {
        case 'bigint':
        case 'string':
        case 'number':
          ce = !0
          break
        case 'object':
          switch (T.$$typeof) {
            case n:
            case r:
              ce = !0
              break
            case m:
              return (ce = T._init), ne(ce(T._payload), q, ee, J, I)
          }
      }
    if (ce)
      return (
        (I = I(T)),
        (ce = J === '' ? '.' + W(T, 0) : J),
        H(I)
          ? ((ee = ''),
            ce != null && (ee = ce.replace(te, '$&/') + '/'),
            ne(I, q, ee, '', function (Se) {
              return Se
            }))
          : I != null &&
            (P(I) &&
              (I = G(
                I,
                ee +
                  (I.key == null || (T && T.key === I.key)
                    ? ''
                    : ('' + I.key).replace(te, '$&/') + '/') +
                  ce
              )),
            q.push(I)),
        1
      )
    ce = 0
    var he = J === '' ? '.' : J + ':'
    if (H(T))
      for (var de = 0; de < T.length; de++)
        (J = T[de]), (ue = he + W(J, de)), (ce += ne(J, q, ee, ue, I))
    else if (((de = b(T)), typeof de == 'function'))
      for (T = de.call(T), de = 0; !(J = T.next()).done; )
        (J = J.value), (ue = he + W(J, de++)), (ce += ne(J, q, ee, ue, I))
    else if (ue === 'object') {
      if (typeof T.then == 'function') return ne(k(T), q, ee, J, I)
      throw (
        ((q = String(T)),
        Error(
          'Objects are not valid as a React child (found: ' +
            (q === '[object Object]'
              ? 'object with keys {' + Object.keys(T).join(', ') + '}'
              : q) +
            '). If you meant to render a collection of children, use an array instead.'
        ))
      )
    }
    return ce
  }
  function $(T, q, ee) {
    if (T == null) return T
    var J = [],
      I = 0
    return (
      ne(T, J, '', '', function (ue) {
        return q.call(ee, ue, I++)
      }),
      J
    )
  }
  function L(T) {
    if (T._status === -1) {
      var q = T._result
      ;(q = q()),
        q.then(
          function (ee) {
            ;(T._status === 0 || T._status === -1) &&
              ((T._status = 1), (T._result = ee))
          },
          function (ee) {
            ;(T._status === 0 || T._status === -1) &&
              ((T._status = 2), (T._result = ee))
          }
        ),
        T._status === -1 && ((T._status = 0), (T._result = q))
    }
    if (T._status === 1) return T._result.default
    throw T._result
  }
  var Z =
    typeof reportError == 'function'
      ? reportError
      : function (T) {
          if (
            typeof window == 'object' &&
            typeof window.ErrorEvent == 'function'
          ) {
            var q = new window.ErrorEvent('error', {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof T == 'object' &&
                T !== null &&
                typeof T.message == 'string'
                  ? String(T.message)
                  : String(T),
              error: T,
            })
            if (!window.dispatchEvent(q)) return
          } else if (
            typeof process == 'object' &&
            typeof process.emit == 'function'
          ) {
            process.emit('uncaughtException', T)
            return
          }
          console.error(T)
        }
  function oe() {}
  return (
    (Be.Children = {
      map: $,
      forEach: function (T, q, ee) {
        $(
          T,
          function () {
            q.apply(this, arguments)
          },
          ee
        )
      },
      count: function (T) {
        var q = 0
        return (
          $(T, function () {
            q++
          }),
          q
        )
      },
      toArray: function (T) {
        return (
          $(T, function (q) {
            return q
          }) || []
        )
      },
      only: function (T) {
        if (!P(T))
          throw Error(
            'React.Children.only expected to receive a single React element child.'
          )
        return T
      },
    }),
    (Be.Component = C),
    (Be.Fragment = i),
    (Be.Profiler = u),
    (Be.PureComponent = R),
    (Be.StrictMode = l),
    (Be.Suspense = h),
    (Be.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = M),
    (Be.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (T) {
        return M.H.useMemoCache(T)
      },
    }),
    (Be.cache = function (T) {
      return function () {
        return T.apply(null, arguments)
      }
    }),
    (Be.cloneElement = function (T, q, ee) {
      if (T == null)
        throw Error(
          'The argument must be a React element, but you passed ' + T + '.'
        )
      var J = x({}, T.props),
        I = T.key,
        ue = void 0
      if (q != null)
        for (ce in (q.ref !== void 0 && (ue = void 0),
        q.key !== void 0 && (I = '' + q.key),
        q))
          !j.call(q, ce) ||
            ce === 'key' ||
            ce === '__self' ||
            ce === '__source' ||
            (ce === 'ref' && q.ref === void 0) ||
            (J[ce] = q[ce])
      var ce = arguments.length - 2
      if (ce === 1) J.children = ee
      else if (1 < ce) {
        for (var he = Array(ce), de = 0; de < ce; de++)
          he[de] = arguments[de + 2]
        J.children = he
      }
      return _(T.type, I, void 0, void 0, ue, J)
    }),
    (Be.createContext = function (T) {
      return (
        (T = {
          $$typeof: d,
          _currentValue: T,
          _currentValue2: T,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (T.Provider = T),
        (T.Consumer = { $$typeof: s, _context: T }),
        T
      )
    }),
    (Be.createElement = function (T, q, ee) {
      var J,
        I = {},
        ue = null
      if (q != null)
        for (J in (q.key !== void 0 && (ue = '' + q.key), q))
          j.call(q, J) &&
            J !== 'key' &&
            J !== '__self' &&
            J !== '__source' &&
            (I[J] = q[J])
      var ce = arguments.length - 2
      if (ce === 1) I.children = ee
      else if (1 < ce) {
        for (var he = Array(ce), de = 0; de < ce; de++)
          he[de] = arguments[de + 2]
        I.children = he
      }
      if (T && T.defaultProps)
        for (J in ((ce = T.defaultProps), ce)) I[J] === void 0 && (I[J] = ce[J])
      return _(T, ue, void 0, void 0, null, I)
    }),
    (Be.createRef = function () {
      return { current: null }
    }),
    (Be.forwardRef = function (T) {
      return { $$typeof: g, render: T }
    }),
    (Be.isValidElement = P),
    (Be.lazy = function (T) {
      return { $$typeof: m, _payload: { _status: -1, _result: T }, _init: L }
    }),
    (Be.memo = function (T, q) {
      return { $$typeof: v, type: T, compare: q === void 0 ? null : q }
    }),
    (Be.startTransition = function (T) {
      var q = M.T,
        ee = {}
      M.T = ee
      try {
        var J = T(),
          I = M.S
        I !== null && I(ee, J),
          typeof J == 'object' &&
            J !== null &&
            typeof J.then == 'function' &&
            J.then(oe, Z)
      } catch (ue) {
        Z(ue)
      } finally {
        M.T = q
      }
    }),
    (Be.unstable_useCacheRefresh = function () {
      return M.H.useCacheRefresh()
    }),
    (Be.use = function (T) {
      return M.H.use(T)
    }),
    (Be.useActionState = function (T, q, ee) {
      return M.H.useActionState(T, q, ee)
    }),
    (Be.useCallback = function (T, q) {
      return M.H.useCallback(T, q)
    }),
    (Be.useContext = function (T) {
      return M.H.useContext(T)
    }),
    (Be.useDebugValue = function () {}),
    (Be.useDeferredValue = function (T, q) {
      return M.H.useDeferredValue(T, q)
    }),
    (Be.useEffect = function (T, q, ee) {
      var J = M.H
      if (typeof ee == 'function')
        throw Error(
          'useEffect CRUD overload is not enabled in this build of React.'
        )
      return J.useEffect(T, q)
    }),
    (Be.useId = function () {
      return M.H.useId()
    }),
    (Be.useImperativeHandle = function (T, q, ee) {
      return M.H.useImperativeHandle(T, q, ee)
    }),
    (Be.useInsertionEffect = function (T, q) {
      return M.H.useInsertionEffect(T, q)
    }),
    (Be.useLayoutEffect = function (T, q) {
      return M.H.useLayoutEffect(T, q)
    }),
    (Be.useMemo = function (T, q) {
      return M.H.useMemo(T, q)
    }),
    (Be.useOptimistic = function (T, q) {
      return M.H.useOptimistic(T, q)
    }),
    (Be.useReducer = function (T, q, ee) {
      return M.H.useReducer(T, q, ee)
    }),
    (Be.useRef = function (T) {
      return M.H.useRef(T)
    }),
    (Be.useState = function (T) {
      return M.H.useState(T)
    }),
    (Be.useSyncExternalStore = function (T, q, ee) {
      return M.H.useSyncExternalStore(T, q, ee)
    }),
    (Be.useTransition = function () {
      return M.H.useTransition()
    }),
    (Be.version = '19.1.0'),
    Be
  )
}
var e0
function rv() {
  return e0 || ((e0 = 1), (jf.exports = PS())), jf.exports
}
var p = rv()
const ze = Lo(p),
  Oc = FS({ __proto__: null, default: ze }, [p])
var Df = { exports: {} },
  po = {},
  Hf = { exports: {} },
  Bf = {}
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var t0
function XS() {
  return (
    t0 ||
      ((t0 = 1),
      (function (n) {
        function r($, L) {
          var Z = $.length
          $.push(L)
          e: for (; 0 < Z; ) {
            var oe = (Z - 1) >>> 1,
              T = $[oe]
            if (0 < u(T, L)) ($[oe] = L), ($[Z] = T), (Z = oe)
            else break e
          }
        }
        function i($) {
          return $.length === 0 ? null : $[0]
        }
        function l($) {
          if ($.length === 0) return null
          var L = $[0],
            Z = $.pop()
          if (Z !== L) {
            $[0] = Z
            e: for (var oe = 0, T = $.length, q = T >>> 1; oe < q; ) {
              var ee = 2 * (oe + 1) - 1,
                J = $[ee],
                I = ee + 1,
                ue = $[I]
              if (0 > u(J, Z))
                I < T && 0 > u(ue, J)
                  ? (($[oe] = ue), ($[I] = Z), (oe = I))
                  : (($[oe] = J), ($[ee] = Z), (oe = ee))
              else if (I < T && 0 > u(ue, Z)) ($[oe] = ue), ($[I] = Z), (oe = I)
              else break e
            }
          }
          return L
        }
        function u($, L) {
          var Z = $.sortIndex - L.sortIndex
          return Z !== 0 ? Z : $.id - L.id
        }
        if (
          ((n.unstable_now = void 0),
          typeof performance == 'object' &&
            typeof performance.now == 'function')
        ) {
          var s = performance
          n.unstable_now = function () {
            return s.now()
          }
        } else {
          var d = Date,
            g = d.now()
          n.unstable_now = function () {
            return d.now() - g
          }
        }
        var h = [],
          v = [],
          m = 1,
          S = null,
          b = 3,
          w = !1,
          x = !1,
          O = !1,
          C = !1,
          A = typeof setTimeout == 'function' ? setTimeout : null,
          R = typeof clearTimeout == 'function' ? clearTimeout : null,
          N = typeof setImmediate < 'u' ? setImmediate : null
        function H($) {
          for (var L = i(v); L !== null; ) {
            if (L.callback === null) l(v)
            else if (L.startTime <= $)
              l(v), (L.sortIndex = L.expirationTime), r(h, L)
            else break
            L = i(v)
          }
        }
        function M($) {
          if (((O = !1), H($), !x))
            if (i(h) !== null) (x = !0), j || ((j = !0), W())
            else {
              var L = i(v)
              L !== null && ne(M, L.startTime - $)
            }
        }
        var j = !1,
          _ = -1,
          G = 5,
          P = -1
        function Y() {
          return C ? !0 : !(n.unstable_now() - P < G)
        }
        function te() {
          if (((C = !1), j)) {
            var $ = n.unstable_now()
            P = $
            var L = !0
            try {
              e: {
                ;(x = !1), O && ((O = !1), R(_), (_ = -1)), (w = !0)
                var Z = b
                try {
                  t: {
                    for (
                      H($), S = i(h);
                      S !== null && !(S.expirationTime > $ && Y());

                    ) {
                      var oe = S.callback
                      if (typeof oe == 'function') {
                        ;(S.callback = null), (b = S.priorityLevel)
                        var T = oe(S.expirationTime <= $)
                        if ((($ = n.unstable_now()), typeof T == 'function')) {
                          ;(S.callback = T), H($), (L = !0)
                          break t
                        }
                        S === i(h) && l(h), H($)
                      } else l(h)
                      S = i(h)
                    }
                    if (S !== null) L = !0
                    else {
                      var q = i(v)
                      q !== null && ne(M, q.startTime - $), (L = !1)
                    }
                  }
                  break e
                } finally {
                  ;(S = null), (b = Z), (w = !1)
                }
                L = void 0
              }
            } finally {
              L ? W() : (j = !1)
            }
          }
        }
        var W
        if (typeof N == 'function')
          W = function () {
            N(te)
          }
        else if (typeof MessageChannel < 'u') {
          var ae = new MessageChannel(),
            k = ae.port2
          ;(ae.port1.onmessage = te),
            (W = function () {
              k.postMessage(null)
            })
        } else
          W = function () {
            A(te, 0)
          }
        function ne($, L) {
          _ = A(function () {
            $(n.unstable_now())
          }, L)
        }
        ;(n.unstable_IdlePriority = 5),
          (n.unstable_ImmediatePriority = 1),
          (n.unstable_LowPriority = 4),
          (n.unstable_NormalPriority = 3),
          (n.unstable_Profiling = null),
          (n.unstable_UserBlockingPriority = 2),
          (n.unstable_cancelCallback = function ($) {
            $.callback = null
          }),
          (n.unstable_forceFrameRate = function ($) {
            0 > $ || 125 < $
              ? console.error(
                  'forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported'
                )
              : (G = 0 < $ ? Math.floor(1e3 / $) : 5)
          }),
          (n.unstable_getCurrentPriorityLevel = function () {
            return b
          }),
          (n.unstable_next = function ($) {
            switch (b) {
              case 1:
              case 2:
              case 3:
                var L = 3
                break
              default:
                L = b
            }
            var Z = b
            b = L
            try {
              return $()
            } finally {
              b = Z
            }
          }),
          (n.unstable_requestPaint = function () {
            C = !0
          }),
          (n.unstable_runWithPriority = function ($, L) {
            switch ($) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break
              default:
                $ = 3
            }
            var Z = b
            b = $
            try {
              return L()
            } finally {
              b = Z
            }
          }),
          (n.unstable_scheduleCallback = function ($, L, Z) {
            var oe = n.unstable_now()
            switch (
              (typeof Z == 'object' && Z !== null
                ? ((Z = Z.delay),
                  (Z = typeof Z == 'number' && 0 < Z ? oe + Z : oe))
                : (Z = oe),
              $)
            ) {
              case 1:
                var T = -1
                break
              case 2:
                T = 250
                break
              case 5:
                T = 1073741823
                break
              case 4:
                T = 1e4
                break
              default:
                T = 5e3
            }
            return (
              (T = Z + T),
              ($ = {
                id: m++,
                callback: L,
                priorityLevel: $,
                startTime: Z,
                expirationTime: T,
                sortIndex: -1,
              }),
              Z > oe
                ? (($.sortIndex = Z),
                  r(v, $),
                  i(h) === null &&
                    $ === i(v) &&
                    (O ? (R(_), (_ = -1)) : (O = !0), ne(M, Z - oe)))
                : (($.sortIndex = T),
                  r(h, $),
                  x || w || ((x = !0), j || ((j = !0), W()))),
              $
            )
          }),
          (n.unstable_shouldYield = Y),
          (n.unstable_wrapCallback = function ($) {
            var L = b
            return function () {
              var Z = b
              b = L
              try {
                return $.apply(this, arguments)
              } finally {
                b = Z
              }
            }
          })
      })(Bf)),
    Bf
  )
}
var n0
function YS() {
  return n0 || ((n0 = 1), (Hf.exports = XS())), Hf.exports
}
var Lf = { exports: {} },
  mn = {}
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var a0
function kS() {
  if (a0) return mn
  a0 = 1
  var n = rv()
  function r(h) {
    var v = 'https://react.dev/errors/' + h
    if (1 < arguments.length) {
      v += '?args[]=' + encodeURIComponent(arguments[1])
      for (var m = 2; m < arguments.length; m++)
        v += '&args[]=' + encodeURIComponent(arguments[m])
    }
    return (
      'Minified React error #' +
      h +
      '; visit ' +
      v +
      ' for the full message or use the non-minified dev environment for full errors and additional helpful warnings.'
    )
  }
  function i() {}
  var l = {
      d: {
        f: i,
        r: function () {
          throw Error(r(522))
        },
        D: i,
        C: i,
        L: i,
        m: i,
        X: i,
        S: i,
        M: i,
      },
      p: 0,
      findDOMNode: null,
    },
    u = Symbol.for('react.portal')
  function s(h, v, m) {
    var S =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null
    return {
      $$typeof: u,
      key: S == null ? null : '' + S,
      children: h,
      containerInfo: v,
      implementation: m,
    }
  }
  var d = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
  function g(h, v) {
    if (h === 'font') return ''
    if (typeof v == 'string') return v === 'use-credentials' ? v : ''
  }
  return (
    (mn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = l),
    (mn.createPortal = function (h, v) {
      var m =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null
      if (!v || (v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11))
        throw Error(r(299))
      return s(h, v, null, m)
    }),
    (mn.flushSync = function (h) {
      var v = d.T,
        m = l.p
      try {
        if (((d.T = null), (l.p = 2), h)) return h()
      } finally {
        ;(d.T = v), (l.p = m), l.d.f()
      }
    }),
    (mn.preconnect = function (h, v) {
      typeof h == 'string' &&
        (v
          ? ((v = v.crossOrigin),
            (v =
              typeof v == 'string'
                ? v === 'use-credentials'
                  ? v
                  : ''
                : void 0))
          : (v = null),
        l.d.C(h, v))
    }),
    (mn.prefetchDNS = function (h) {
      typeof h == 'string' && l.d.D(h)
    }),
    (mn.preinit = function (h, v) {
      if (typeof h == 'string' && v && typeof v.as == 'string') {
        var m = v.as,
          S = g(m, v.crossOrigin),
          b = typeof v.integrity == 'string' ? v.integrity : void 0,
          w = typeof v.fetchPriority == 'string' ? v.fetchPriority : void 0
        m === 'style'
          ? l.d.S(h, typeof v.precedence == 'string' ? v.precedence : void 0, {
              crossOrigin: S,
              integrity: b,
              fetchPriority: w,
            })
          : m === 'script' &&
            l.d.X(h, {
              crossOrigin: S,
              integrity: b,
              fetchPriority: w,
              nonce: typeof v.nonce == 'string' ? v.nonce : void 0,
            })
      }
    }),
    (mn.preinitModule = function (h, v) {
      if (typeof h == 'string')
        if (typeof v == 'object' && v !== null) {
          if (v.as == null || v.as === 'script') {
            var m = g(v.as, v.crossOrigin)
            l.d.M(h, {
              crossOrigin: m,
              integrity: typeof v.integrity == 'string' ? v.integrity : void 0,
              nonce: typeof v.nonce == 'string' ? v.nonce : void 0,
            })
          }
        } else v == null && l.d.M(h)
    }),
    (mn.preload = function (h, v) {
      if (
        typeof h == 'string' &&
        typeof v == 'object' &&
        v !== null &&
        typeof v.as == 'string'
      ) {
        var m = v.as,
          S = g(m, v.crossOrigin)
        l.d.L(h, m, {
          crossOrigin: S,
          integrity: typeof v.integrity == 'string' ? v.integrity : void 0,
          nonce: typeof v.nonce == 'string' ? v.nonce : void 0,
          type: typeof v.type == 'string' ? v.type : void 0,
          fetchPriority:
            typeof v.fetchPriority == 'string' ? v.fetchPriority : void 0,
          referrerPolicy:
            typeof v.referrerPolicy == 'string' ? v.referrerPolicy : void 0,
          imageSrcSet:
            typeof v.imageSrcSet == 'string' ? v.imageSrcSet : void 0,
          imageSizes: typeof v.imageSizes == 'string' ? v.imageSizes : void 0,
          media: typeof v.media == 'string' ? v.media : void 0,
        })
      }
    }),
    (mn.preloadModule = function (h, v) {
      if (typeof h == 'string')
        if (v) {
          var m = g(v.as, v.crossOrigin)
          l.d.m(h, {
            as: typeof v.as == 'string' && v.as !== 'script' ? v.as : void 0,
            crossOrigin: m,
            integrity: typeof v.integrity == 'string' ? v.integrity : void 0,
          })
        } else l.d.m(h)
    }),
    (mn.requestFormReset = function (h) {
      l.d.r(h)
    }),
    (mn.unstable_batchedUpdates = function (h, v) {
      return h(v)
    }),
    (mn.useFormState = function (h, v, m) {
      return d.H.useFormState(h, v, m)
    }),
    (mn.useFormStatus = function () {
      return d.H.useHostTransitionStatus()
    }),
    (mn.version = '19.1.0'),
    mn
  )
}
var r0
function Pp() {
  if (r0) return Lf.exports
  r0 = 1
  function n() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > 'u' ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != 'function'
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)
      } catch (r) {
        console.error(r)
      }
  }
  return n(), (Lf.exports = kS()), Lf.exports
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var i0
function QS() {
  if (i0) return po
  i0 = 1
  var n = YS(),
    r = rv(),
    i = Pp()
  function l(e) {
    var t = 'https://react.dev/errors/' + e
    if (1 < arguments.length) {
      t += '?args[]=' + encodeURIComponent(arguments[1])
      for (var a = 2; a < arguments.length; a++)
        t += '&args[]=' + encodeURIComponent(arguments[a])
    }
    return (
      'Minified React error #' +
      e +
      '; visit ' +
      t +
      ' for the full message or use the non-minified dev environment for full errors and additional helpful warnings.'
    )
  }
  function u(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11))
  }
  function s(e) {
    var t = e,
      a = e
    if (e.alternate) for (; t.return; ) t = t.return
    else {
      e = t
      do (t = e), (t.flags & 4098) !== 0 && (a = t.return), (e = t.return)
      while (e)
    }
    return t.tag === 3 ? a : null
  }
  function d(e) {
    if (e.tag === 13) {
      var t = e.memoizedState
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated
    }
    return null
  }
  function g(e) {
    if (s(e) !== e) throw Error(l(188))
  }
  function h(e) {
    var t = e.alternate
    if (!t) {
      if (((t = s(e)), t === null)) throw Error(l(188))
      return t !== e ? null : e
    }
    for (var a = e, o = t; ; ) {
      var c = a.return
      if (c === null) break
      var f = c.alternate
      if (f === null) {
        if (((o = c.return), o !== null)) {
          a = o
          continue
        }
        break
      }
      if (c.child === f.child) {
        for (f = c.child; f; ) {
          if (f === a) return g(c), e
          if (f === o) return g(c), t
          f = f.sibling
        }
        throw Error(l(188))
      }
      if (a.return !== o.return) (a = c), (o = f)
      else {
        for (var y = !1, E = c.child; E; ) {
          if (E === a) {
            ;(y = !0), (a = c), (o = f)
            break
          }
          if (E === o) {
            ;(y = !0), (o = c), (a = f)
            break
          }
          E = E.sibling
        }
        if (!y) {
          for (E = f.child; E; ) {
            if (E === a) {
              ;(y = !0), (a = f), (o = c)
              break
            }
            if (E === o) {
              ;(y = !0), (o = f), (a = c)
              break
            }
            E = E.sibling
          }
          if (!y) throw Error(l(189))
        }
      }
      if (a.alternate !== o) throw Error(l(190))
    }
    if (a.tag !== 3) throw Error(l(188))
    return a.stateNode.current === a ? e : t
  }
  function v(e) {
    var t = e.tag
    if (t === 5 || t === 26 || t === 27 || t === 6) return e
    for (e = e.child; e !== null; ) {
      if (((t = v(e)), t !== null)) return t
      e = e.sibling
    }
    return null
  }
  var m = Object.assign,
    S = Symbol.for('react.element'),
    b = Symbol.for('react.transitional.element'),
    w = Symbol.for('react.portal'),
    x = Symbol.for('react.fragment'),
    O = Symbol.for('react.strict_mode'),
    C = Symbol.for('react.profiler'),
    A = Symbol.for('react.provider'),
    R = Symbol.for('react.consumer'),
    N = Symbol.for('react.context'),
    H = Symbol.for('react.forward_ref'),
    M = Symbol.for('react.suspense'),
    j = Symbol.for('react.suspense_list'),
    _ = Symbol.for('react.memo'),
    G = Symbol.for('react.lazy'),
    P = Symbol.for('react.activity'),
    Y = Symbol.for('react.memo_cache_sentinel'),
    te = Symbol.iterator
  function W(e) {
    return e === null || typeof e != 'object'
      ? null
      : ((e = (te && e[te]) || e['@@iterator']),
        typeof e == 'function' ? e : null)
  }
  var ae = Symbol.for('react.client.reference')
  function k(e) {
    if (e == null) return null
    if (typeof e == 'function')
      return e.$$typeof === ae ? null : e.displayName || e.name || null
    if (typeof e == 'string') return e
    switch (e) {
      case x:
        return 'Fragment'
      case C:
        return 'Profiler'
      case O:
        return 'StrictMode'
      case M:
        return 'Suspense'
      case j:
        return 'SuspenseList'
      case P:
        return 'Activity'
    }
    if (typeof e == 'object')
      switch (e.$$typeof) {
        case w:
          return 'Portal'
        case N:
          return (e.displayName || 'Context') + '.Provider'
        case R:
          return (e._context.displayName || 'Context') + '.Consumer'
        case H:
          var t = e.render
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ''),
              (e = e !== '' ? 'ForwardRef(' + e + ')' : 'ForwardRef')),
            e
          )
        case _:
          return (
            (t = e.displayName || null), t !== null ? t : k(e.type) || 'Memo'
          )
        case G:
          ;(t = e._payload), (e = e._init)
          try {
            return k(e(t))
          } catch {}
      }
    return null
  }
  var ne = Array.isArray,
    $ = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    L = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    Z = { pending: !1, data: null, method: null, action: null },
    oe = [],
    T = -1
  function q(e) {
    return { current: e }
  }
  function ee(e) {
    0 > T || ((e.current = oe[T]), (oe[T] = null), T--)
  }
  function J(e, t) {
    T++, (oe[T] = e.current), (e.current = t)
  }
  var I = q(null),
    ue = q(null),
    ce = q(null),
    he = q(null)
  function de(e, t) {
    switch ((J(ce, t), J(ue, e), J(I, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Om(e) : 0
        break
      default:
        if (((e = t.tagName), (t = t.namespaceURI))) (t = Om(t)), (e = Tm(t, e))
        else
          switch (e) {
            case 'svg':
              e = 1
              break
            case 'math':
              e = 2
              break
            default:
              e = 0
          }
    }
    ee(I), J(I, e)
  }
  function Se() {
    ee(I), ee(ue), ee(ce)
  }
  function Le(e) {
    e.memoizedState !== null && J(he, e)
    var t = I.current,
      a = Tm(t, e.type)
    t !== a && (J(ue, e), J(I, a))
  }
  function He(e) {
    ue.current === e && (ee(I), ee(ue)),
      he.current === e && (ee(he), (so._currentValue = Z))
  }
  var Ce = Object.prototype.hasOwnProperty,
    Ve = n.unstable_scheduleCallback,
    qe = n.unstable_cancelCallback,
    _e = n.unstable_shouldYield,
    xe = n.unstable_requestPaint,
    pe = n.unstable_now,
    De = n.unstable_getCurrentPriorityLevel,
    Pe = n.unstable_ImmediatePriority,
    _t = n.unstable_UserBlockingPriority,
    je = n.unstable_NormalPriority,
    at = n.unstable_LowPriority,
    Re = n.unstable_IdlePriority,
    Ut = n.log,
    zt = n.unstable_setDisableYieldValue,
    ct = null,
    rt = null
  function Et(e) {
    if (
      (typeof Ut == 'function' && zt(e),
      rt && typeof rt.setStrictMode == 'function')
    )
      try {
        rt.setStrictMode(ct, e)
      } catch {}
  }
  var st = Math.clz32 ? Math.clz32 : et,
    Xt = Math.log,
    vt = Math.LN2
  function et(e) {
    return (e >>>= 0), e === 0 ? 32 : (31 - ((Xt(e) / vt) | 0)) | 0
  }
  var Me = 256,
    Oe = 4194304
  function Ot(e) {
    var t = e & 42
    if (t !== 0) return t
    switch (e & -e) {
      case 1:
        return 1
      case 2:
        return 2
      case 4:
        return 4
      case 8:
        return 8
      case 16:
        return 16
      case 32:
        return 32
      case 64:
        return 64
      case 128:
        return 128
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194048
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560
      case 67108864:
        return 67108864
      case 134217728:
        return 134217728
      case 268435456:
        return 268435456
      case 536870912:
        return 536870912
      case 1073741824:
        return 0
      default:
        return e
    }
  }
  function ve(e, t, a) {
    var o = e.pendingLanes
    if (o === 0) return 0
    var c = 0,
      f = e.suspendedLanes,
      y = e.pingedLanes
    e = e.warmLanes
    var E = o & 134217727
    return (
      E !== 0
        ? ((o = E & ~f),
          o !== 0
            ? (c = Ot(o))
            : ((y &= E),
              y !== 0
                ? (c = Ot(y))
                : a || ((a = E & ~e), a !== 0 && (c = Ot(a)))))
        : ((E = o & ~f),
          E !== 0
            ? (c = Ot(E))
            : y !== 0
              ? (c = Ot(y))
              : a || ((a = o & ~e), a !== 0 && (c = Ot(a)))),
      c === 0
        ? 0
        : t !== 0 &&
            t !== c &&
            (t & f) === 0 &&
            ((f = c & -c),
            (a = t & -t),
            f >= a || (f === 32 && (a & 4194048) !== 0))
          ? t
          : c
    )
  }
  function ye(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0
  }
  function $t(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1
      default:
        return -1
    }
  }
  function Jn() {
    var e = Me
    return (Me <<= 1), (Me & 4194048) === 0 && (Me = 256), e
  }
  function ha() {
    var e = Oe
    return (Oe <<= 1), (Oe & 62914560) === 0 && (Oe = 4194304), e
  }
  function Va(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e)
    return t
  }
  function ma(e, t) {
    ;(e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0))
  }
  function wn(e, t, a, o, c, f) {
    var y = e.pendingLanes
    ;(e.pendingLanes = a),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= a),
      (e.entangledLanes &= a),
      (e.errorRecoveryDisabledLanes &= a),
      (e.shellSuspendCounter = 0)
    var E = e.entanglements,
      z = e.expirationTimes,
      F = e.hiddenUpdates
    for (a = y & ~a; 0 < a; ) {
      var re = 31 - st(a),
        le = 1 << re
      ;(E[re] = 0), (z[re] = -1)
      var X = F[re]
      if (X !== null)
        for (F[re] = null, re = 0; re < X.length; re++) {
          var Q = X[re]
          Q !== null && (Q.lane &= -536870913)
        }
      a &= ~le
    }
    o !== 0 && It(e, o, 0),
      f !== 0 && c === 0 && e.tag !== 0 && (e.suspendedLanes |= f & ~(y & ~t))
  }
  function It(e, t, a) {
    ;(e.pendingLanes |= t), (e.suspendedLanes &= ~t)
    var o = 31 - st(t)
    ;(e.entangledLanes |= t),
      (e.entanglements[o] = e.entanglements[o] | 1073741824 | (a & 4194090))
  }
  function jn(e, t) {
    var a = (e.entangledLanes |= t)
    for (e = e.entanglements; a; ) {
      var o = 31 - st(a),
        c = 1 << o
      ;(c & t) | (e[o] & t) && (e[o] |= t), (a &= ~c)
    }
  }
  function Tt(e) {
    switch (e) {
      case 2:
        e = 1
        break
      case 8:
        e = 4
        break
      case 32:
        e = 16
        break
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128
        break
      case 268435456:
        e = 134217728
        break
      default:
        e = 0
    }
    return e
  }
  function vn(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    )
  }
  function We() {
    var e = L.p
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : Xm(e.type))
  }
  function Ke(e, t) {
    var a = L.p
    try {
      return (L.p = e), t()
    } finally {
      L.p = a
    }
  }
  var bt = Math.random().toString(36).slice(2),
    St = '__reactFiber$' + bt,
    Ht = '__reactProps$' + bt,
    Xe = '__reactContainer$' + bt,
    pa = '__reactEvents$' + bt,
    Ua = '__reactListeners$' + bt,
    it = '__reactHandles$' + bt,
    wt = '__reactResources$' + bt,
    Yt = '__reactMarker$' + bt
  function kt(e) {
    delete e[St], delete e[Ht], delete e[pa], delete e[Ua], delete e[it]
  }
  function nn(e) {
    var t = e[St]
    if (t) return t
    for (var a = e.parentNode; a; ) {
      if ((t = a[Xe] || a[St])) {
        if (
          ((a = t.alternate),
          t.child !== null || (a !== null && a.child !== null))
        )
          for (e = _m(e); e !== null; ) {
            if ((a = e[St])) return a
            e = _m(e)
          }
        return t
      }
      ;(e = a), (a = e.parentNode)
    }
    return null
  }
  function On(e) {
    if ((e = e[St] || e[Xe])) {
      var t = e.tag
      if (t === 5 || t === 6 || t === 13 || t === 26 || t === 27 || t === 3)
        return e
    }
    return null
  }
  function gn(e) {
    var t = e.tag
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode
    throw Error(l(33))
  }
  function an(e) {
    var t = e[wt]
    return (
      t ||
        (t = e[wt] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    )
  }
  function tt(e) {
    e[Yt] = !0
  }
  var ya = new Set(),
    ea = {}
  function Bt(e, t) {
    Rt(e, t), Rt(e + 'Capture', t)
  }
  function Rt(e, t) {
    for (ea[e] = t, e = 0; e < t.length; e++) ya.add(t[e])
  }
  var mi = RegExp(
      '^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$'
    ),
    pi = {},
    Ma = {}
  function yi(e) {
    return Ce.call(Ma, e)
      ? !0
      : Ce.call(pi, e)
        ? !1
        : mi.test(e)
          ? (Ma[e] = !0)
          : ((pi[e] = !0), !1)
  }
  function cr(e, t, a) {
    if (yi(t))
      if (a === null) e.removeAttribute(t)
      else {
        switch (typeof a) {
          case 'undefined':
          case 'function':
          case 'symbol':
            e.removeAttribute(t)
            return
          case 'boolean':
            var o = t.toLowerCase().slice(0, 5)
            if (o !== 'data-' && o !== 'aria-') {
              e.removeAttribute(t)
              return
            }
        }
        e.setAttribute(t, '' + a)
      }
  }
  function Fa(e, t, a) {
    if (a === null) e.removeAttribute(t)
    else {
      switch (typeof a) {
        case 'undefined':
        case 'function':
        case 'symbol':
        case 'boolean':
          e.removeAttribute(t)
          return
      }
      e.setAttribute(t, '' + a)
    }
  }
  function Tn(e, t, a, o) {
    if (o === null) e.removeAttribute(a)
    else {
      switch (typeof o) {
        case 'undefined':
        case 'function':
        case 'symbol':
        case 'boolean':
          e.removeAttribute(a)
          return
      }
      e.setAttributeNS(t, a, '' + o)
    }
  }
  var ba, Fr
  function Dn(e) {
    if (ba === void 0)
      try {
        throw Error()
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/)
        ;(ba = (t && t[1]) || ''),
          (Fr =
            -1 <
            a.stack.indexOf(`
    at`)
              ? ' (<anonymous>)'
              : -1 < a.stack.indexOf('@')
                ? '@unknown:0:0'
                : '')
      }
    return (
      `
` +
      ba +
      e +
      Fr
    )
  }
  var Hn = !1
  function sr(e, t) {
    if (!e || Hn) return ''
    Hn = !0
    var a = Error.prepareStackTrace
    Error.prepareStackTrace = void 0
    try {
      var o = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var le = function () {
                throw Error()
              }
              if (
                (Object.defineProperty(le.prototype, 'props', {
                  set: function () {
                    throw Error()
                  },
                }),
                typeof Reflect == 'object' && Reflect.construct)
              ) {
                try {
                  Reflect.construct(le, [])
                } catch (Q) {
                  var X = Q
                }
                Reflect.construct(e, [], le)
              } else {
                try {
                  le.call()
                } catch (Q) {
                  X = Q
                }
                e.call(le.prototype)
              }
            } else {
              try {
                throw Error()
              } catch (Q) {
                X = Q
              }
              ;(le = e()) &&
                typeof le.catch == 'function' &&
                le.catch(function () {})
            }
          } catch (Q) {
            if (Q && X && typeof Q.stack == 'string') return [Q.stack, X.stack]
          }
          return [null, null]
        },
      }
      o.DetermineComponentFrameRoot.displayName = 'DetermineComponentFrameRoot'
      var c = Object.getOwnPropertyDescriptor(
        o.DetermineComponentFrameRoot,
        'name'
      )
      c &&
        c.configurable &&
        Object.defineProperty(o.DetermineComponentFrameRoot, 'name', {
          value: 'DetermineComponentFrameRoot',
        })
      var f = o.DetermineComponentFrameRoot(),
        y = f[0],
        E = f[1]
      if (y && E) {
        var z = y.split(`
`),
          F = E.split(`
`)
        for (
          c = o = 0;
          o < z.length && !z[o].includes('DetermineComponentFrameRoot');

        )
          o++
        for (; c < F.length && !F[c].includes('DetermineComponentFrameRoot'); )
          c++
        if (o === z.length || c === F.length)
          for (
            o = z.length - 1, c = F.length - 1;
            1 <= o && 0 <= c && z[o] !== F[c];

          )
            c--
        for (; 1 <= o && 0 <= c; o--, c--)
          if (z[o] !== F[c]) {
            if (o !== 1 || c !== 1)
              do
                if ((o--, c--, 0 > c || z[o] !== F[c])) {
                  var re =
                    `
` + z[o].replace(' at new ', ' at ')
                  return (
                    e.displayName &&
                      re.includes('<anonymous>') &&
                      (re = re.replace('<anonymous>', e.displayName)),
                    re
                  )
                }
              while (1 <= o && 0 <= c)
            break
          }
      }
    } finally {
      ;(Hn = !1), (Error.prepareStackTrace = a)
    }
    return (a = e ? e.displayName || e.name : '') ? Dn(a) : ''
  }
  function bi(e) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Dn(e.type)
      case 16:
        return Dn('Lazy')
      case 13:
        return Dn('Suspense')
      case 19:
        return Dn('SuspenseList')
      case 0:
      case 15:
        return sr(e.type, !1)
      case 11:
        return sr(e.type.render, !1)
      case 1:
        return sr(e.type, !0)
      case 31:
        return Dn('Activity')
      default:
        return ''
    }
  }
  function Bn(e) {
    try {
      var t = ''
      do (t += bi(e)), (e = e.return)
      while (e)
      return t
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      )
    }
  }
  function At(e) {
    switch (typeof e) {
      case 'bigint':
      case 'boolean':
      case 'number':
      case 'string':
      case 'undefined':
        return e
      case 'object':
        return e
      default:
        return ''
    }
  }
  function qa(e) {
    var t = e.type
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === 'input' &&
      (t === 'checkbox' || t === 'radio')
    )
  }
  function fr(e) {
    var t = qa(e) ? 'checked' : 'value',
      a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      o = '' + e[t]
    if (
      !e.hasOwnProperty(t) &&
      typeof a < 'u' &&
      typeof a.get == 'function' &&
      typeof a.set == 'function'
    ) {
      var c = a.get,
        f = a.set
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return c.call(this)
          },
          set: function (y) {
            ;(o = '' + y), f.call(this, y)
          },
        }),
        Object.defineProperty(e, t, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return o
          },
          setValue: function (y) {
            o = '' + y
          },
          stopTracking: function () {
            ;(e._valueTracker = null), delete e[t]
          },
        }
      )
    }
  }
  function Cn(e) {
    e._valueTracker || (e._valueTracker = fr(e))
  }
  function Si(e) {
    if (!e) return !1
    var t = e._valueTracker
    if (!t) return !0
    var a = t.getValue(),
      o = ''
    return (
      e && (o = qa(e) ? (e.checked ? 'true' : 'false') : e.value),
      (e = o),
      e !== a ? (t.setValue(e), !0) : !1
    )
  }
  function Ga(e) {
    if (
      ((e = e || (typeof document < 'u' ? document : void 0)), typeof e > 'u')
    )
      return null
    try {
      return e.activeElement || e.body
    } catch {
      return e.body
    }
  }
  var El = /[\n"\\]/g
  function rn(e) {
    return e.replace(El, function (t) {
      return '\\' + t.charCodeAt(0).toString(16) + ' '
    })
  }
  function qr(e, t, a, o, c, f, y, E) {
    ;(e.name = ''),
      y != null &&
      typeof y != 'function' &&
      typeof y != 'symbol' &&
      typeof y != 'boolean'
        ? (e.type = y)
        : e.removeAttribute('type'),
      t != null
        ? y === 'number'
          ? ((t === 0 && e.value === '') || e.value != t) &&
            (e.value = '' + At(t))
          : e.value !== '' + At(t) && (e.value = '' + At(t))
        : (y !== 'submit' && y !== 'reset') || e.removeAttribute('value'),
      t != null
        ? Gr(e, y, At(t))
        : a != null
          ? Gr(e, y, At(a))
          : o != null && e.removeAttribute('value'),
      c == null && f != null && (e.defaultChecked = !!f),
      c != null &&
        (e.checked = c && typeof c != 'function' && typeof c != 'symbol'),
      E != null &&
      typeof E != 'function' &&
      typeof E != 'symbol' &&
      typeof E != 'boolean'
        ? (e.name = '' + At(E))
        : e.removeAttribute('name')
  }
  function Ci(e, t, a, o, c, f, y, E) {
    if (
      (f != null &&
        typeof f != 'function' &&
        typeof f != 'symbol' &&
        typeof f != 'boolean' &&
        (e.type = f),
      t != null || a != null)
    ) {
      if (!((f !== 'submit' && f !== 'reset') || t != null)) return
      ;(a = a != null ? '' + At(a) : ''),
        (t = t != null ? '' + At(t) : a),
        E || t === e.value || (e.value = t),
        (e.defaultValue = t)
    }
    ;(o = o ?? c),
      (o = typeof o != 'function' && typeof o != 'symbol' && !!o),
      (e.checked = E ? e.checked : !!o),
      (e.defaultChecked = !!o),
      y != null &&
        typeof y != 'function' &&
        typeof y != 'symbol' &&
        typeof y != 'boolean' &&
        (e.name = y)
  }
  function Gr(e, t, a) {
    ;(t === 'number' && Ga(e.ownerDocument) === e) ||
      e.defaultValue === '' + a ||
      (e.defaultValue = '' + a)
  }
  function Sa(e, t, a, o) {
    if (((e = e.options), t)) {
      t = {}
      for (var c = 0; c < a.length; c++) t['$' + a[c]] = !0
      for (a = 0; a < e.length; a++)
        (c = t.hasOwnProperty('$' + e[a].value)),
          e[a].selected !== c && (e[a].selected = c),
          c && o && (e[a].defaultSelected = !0)
    } else {
      for (a = '' + At(a), t = null, c = 0; c < e.length; c++) {
        if (e[c].value === a) {
          ;(e[c].selected = !0), o && (e[c].defaultSelected = !0)
          return
        }
        t !== null || e[c].disabled || (t = e[c])
      }
      t !== null && (t.selected = !0)
    }
  }
  function Ei(e, t, a) {
    if (
      t != null &&
      ((t = '' + At(t)), t !== e.value && (e.value = t), a == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t)
      return
    }
    e.defaultValue = a != null ? '' + At(a) : ''
  }
  function xi(e, t, a, o) {
    if (t == null) {
      if (o != null) {
        if (a != null) throw Error(l(92))
        if (ne(o)) {
          if (1 < o.length) throw Error(l(93))
          o = o[0]
        }
        a = o
      }
      a == null && (a = ''), (t = a)
    }
    ;(a = At(t)),
      (e.defaultValue = a),
      (o = e.textContent),
      o === a && o !== '' && o !== null && (e.value = o)
  }
  function Ca(e, t) {
    if (t) {
      var a = e.firstChild
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t
        return
      }
    }
    e.textContent = t
  }
  var xl = new Set(
    'animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp'.split(
      ' '
    )
  )
  function wi(e, t, a) {
    var o = t.indexOf('--') === 0
    a == null || typeof a == 'boolean' || a === ''
      ? o
        ? e.setProperty(t, '')
        : t === 'float'
          ? (e.cssFloat = '')
          : (e[t] = '')
      : o
        ? e.setProperty(t, a)
        : typeof a != 'number' || a === 0 || xl.has(t)
          ? t === 'float'
            ? (e.cssFloat = a)
            : (e[t] = ('' + a).trim())
          : (e[t] = a + 'px')
  }
  function dr(e, t, a) {
    if (t != null && typeof t != 'object') throw Error(l(62))
    if (((e = e.style), a != null)) {
      for (var o in a)
        !a.hasOwnProperty(o) ||
          (t != null && t.hasOwnProperty(o)) ||
          (o.indexOf('--') === 0
            ? e.setProperty(o, '')
            : o === 'float'
              ? (e.cssFloat = '')
              : (e[o] = ''))
      for (var c in t)
        (o = t[c]), t.hasOwnProperty(c) && a[c] !== o && wi(e, c, o)
    } else for (var f in t) t.hasOwnProperty(f) && wi(e, f, t[f])
  }
  function Rn(e) {
    if (e.indexOf('-') === -1) return !1
    switch (e) {
      case 'annotation-xml':
      case 'color-profile':
      case 'font-face':
      case 'font-face-src':
      case 'font-face-uri':
      case 'font-face-format':
      case 'font-face-name':
      case 'missing-glyph':
        return !1
      default:
        return !0
    }
  }
  var wl = new Map([
      ['acceptCharset', 'accept-charset'],
      ['htmlFor', 'for'],
      ['httpEquiv', 'http-equiv'],
      ['crossOrigin', 'crossorigin'],
      ['accentHeight', 'accent-height'],
      ['alignmentBaseline', 'alignment-baseline'],
      ['arabicForm', 'arabic-form'],
      ['baselineShift', 'baseline-shift'],
      ['capHeight', 'cap-height'],
      ['clipPath', 'clip-path'],
      ['clipRule', 'clip-rule'],
      ['colorInterpolation', 'color-interpolation'],
      ['colorInterpolationFilters', 'color-interpolation-filters'],
      ['colorProfile', 'color-profile'],
      ['colorRendering', 'color-rendering'],
      ['dominantBaseline', 'dominant-baseline'],
      ['enableBackground', 'enable-background'],
      ['fillOpacity', 'fill-opacity'],
      ['fillRule', 'fill-rule'],
      ['floodColor', 'flood-color'],
      ['floodOpacity', 'flood-opacity'],
      ['fontFamily', 'font-family'],
      ['fontSize', 'font-size'],
      ['fontSizeAdjust', 'font-size-adjust'],
      ['fontStretch', 'font-stretch'],
      ['fontStyle', 'font-style'],
      ['fontVariant', 'font-variant'],
      ['fontWeight', 'font-weight'],
      ['glyphName', 'glyph-name'],
      ['glyphOrientationHorizontal', 'glyph-orientation-horizontal'],
      ['glyphOrientationVertical', 'glyph-orientation-vertical'],
      ['horizAdvX', 'horiz-adv-x'],
      ['horizOriginX', 'horiz-origin-x'],
      ['imageRendering', 'image-rendering'],
      ['letterSpacing', 'letter-spacing'],
      ['lightingColor', 'lighting-color'],
      ['markerEnd', 'marker-end'],
      ['markerMid', 'marker-mid'],
      ['markerStart', 'marker-start'],
      ['overlinePosition', 'overline-position'],
      ['overlineThickness', 'overline-thickness'],
      ['paintOrder', 'paint-order'],
      ['panose-1', 'panose-1'],
      ['pointerEvents', 'pointer-events'],
      ['renderingIntent', 'rendering-intent'],
      ['shapeRendering', 'shape-rendering'],
      ['stopColor', 'stop-color'],
      ['stopOpacity', 'stop-opacity'],
      ['strikethroughPosition', 'strikethrough-position'],
      ['strikethroughThickness', 'strikethrough-thickness'],
      ['strokeDasharray', 'stroke-dasharray'],
      ['strokeDashoffset', 'stroke-dashoffset'],
      ['strokeLinecap', 'stroke-linecap'],
      ['strokeLinejoin', 'stroke-linejoin'],
      ['strokeMiterlimit', 'stroke-miterlimit'],
      ['strokeOpacity', 'stroke-opacity'],
      ['strokeWidth', 'stroke-width'],
      ['textAnchor', 'text-anchor'],
      ['textDecoration', 'text-decoration'],
      ['textRendering', 'text-rendering'],
      ['transformOrigin', 'transform-origin'],
      ['underlinePosition', 'underline-position'],
      ['underlineThickness', 'underline-thickness'],
      ['unicodeBidi', 'unicode-bidi'],
      ['unicodeRange', 'unicode-range'],
      ['unitsPerEm', 'units-per-em'],
      ['vAlphabetic', 'v-alphabetic'],
      ['vHanging', 'v-hanging'],
      ['vIdeographic', 'v-ideographic'],
      ['vMathematical', 'v-mathematical'],
      ['vectorEffect', 'vector-effect'],
      ['vertAdvY', 'vert-adv-y'],
      ['vertOriginX', 'vert-origin-x'],
      ['vertOriginY', 'vert-origin-y'],
      ['wordSpacing', 'word-spacing'],
      ['writingMode', 'writing-mode'],
      ['xmlnsXlink', 'xmlns:xlink'],
      ['xHeight', 'x-height'],
    ]),
    Qo =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i
  function Pr(e) {
    return Qo.test('' + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e
  }
  var Wt = null
  function _a(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    )
  }
  var Ln = null,
    En = null
  function Pa(e) {
    var t = On(e)
    if (t && (e = t.stateNode)) {
      var a = e[Ht] || null
      e: switch (((e = t.stateNode), t.type)) {
        case 'input':
          if (
            (qr(
              e,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name
            ),
            (t = a.name),
            a.type === 'radio' && t != null)
          ) {
            for (a = e; a.parentNode; ) a = a.parentNode
            for (
              a = a.querySelectorAll(
                'input[name="' + rn('' + t) + '"][type="radio"]'
              ),
                t = 0;
              t < a.length;
              t++
            ) {
              var o = a[t]
              if (o !== e && o.form === e.form) {
                var c = o[Ht] || null
                if (!c) throw Error(l(90))
                qr(
                  o,
                  c.value,
                  c.defaultValue,
                  c.defaultValue,
                  c.checked,
                  c.defaultChecked,
                  c.type,
                  c.name
                )
              }
            }
            for (t = 0; t < a.length; t++)
              (o = a[t]), o.form === e.form && Si(o)
          }
          break e
        case 'textarea':
          Ei(e, a.value, a.defaultValue)
          break e
        case 'select':
          ;(t = a.value), t != null && Sa(e, !!a.multiple, t, !1)
      }
    }
  }
  var vr = !1
  function Xr(e, t, a) {
    if (vr) return e(t, a)
    vr = !0
    try {
      var o = e(t)
      return o
    } finally {
      if (
        ((vr = !1),
        (Ln !== null || En !== null) &&
          (_u(), Ln && ((t = Ln), (e = En), (En = Ln = null), Pa(t), e)))
      )
        for (t = 0; t < e.length; t++) Pa(e[t])
    }
  }
  function Xa(e, t) {
    var a = e.stateNode
    if (a === null) return null
    var o = a[Ht] || null
    if (o === null) return null
    a = o[t]
    e: switch (t) {
      case 'onClick':
      case 'onClickCapture':
      case 'onDoubleClick':
      case 'onDoubleClickCapture':
      case 'onMouseDown':
      case 'onMouseDownCapture':
      case 'onMouseMove':
      case 'onMouseMoveCapture':
      case 'onMouseUp':
      case 'onMouseUpCapture':
      case 'onMouseEnter':
        ;(o = !o.disabled) ||
          ((e = e.type),
          (o = !(
            e === 'button' ||
            e === 'input' ||
            e === 'select' ||
            e === 'textarea'
          ))),
          (e = !o)
        break e
      default:
        e = !1
    }
    if (e) return null
    if (a && typeof a != 'function') throw Error(l(231, t, typeof a))
    return a
  }
  var fe = !(
      typeof window > 'u' ||
      typeof window.document > 'u' ||
      typeof window.document.createElement > 'u'
    ),
    Ee = !1
  if (fe)
    try {
      var lt = {}
      Object.defineProperty(lt, 'passive', {
        get: function () {
          Ee = !0
        },
      }),
        window.addEventListener('test', lt, lt),
        window.removeEventListener('test', lt, lt)
    } catch {
      Ee = !1
    }
  var ot = null,
    gt = null,
    Ya = null
  function Oi() {
    if (Ya) return Ya
    var e,
      t = gt,
      a = t.length,
      o,
      c = 'value' in ot ? ot.value : ot.textContent,
      f = c.length
    for (e = 0; e < a && t[e] === c[e]; e++);
    var y = a - e
    for (o = 1; o <= y && t[a - o] === c[f - o]; o++);
    return (Ya = c.slice(e, 1 < o ? 1 - o : void 0))
  }
  function Yr(e) {
    var t = e.keyCode
    return (
      'charCode' in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    )
  }
  function ka() {
    return !0
  }
  function _v() {
    return !1
  }
  function An(e) {
    function t(a, o, c, f, y) {
      ;(this._reactName = a),
        (this._targetInst = c),
        (this.type = o),
        (this.nativeEvent = f),
        (this.target = y),
        (this.currentTarget = null)
      for (var E in e)
        e.hasOwnProperty(E) && ((a = e[E]), (this[E] = a ? a(f) : f[E]))
      return (
        (this.isDefaultPrevented = (
          f.defaultPrevented != null ? f.defaultPrevented : f.returnValue === !1
        )
          ? ka
          : _v),
        (this.isPropagationStopped = _v),
        this
      )
    }
    return (
      m(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0
          var a = this.nativeEvent
          a &&
            (a.preventDefault
              ? a.preventDefault()
              : typeof a.returnValue != 'unknown' && (a.returnValue = !1),
            (this.isDefaultPrevented = ka))
        },
        stopPropagation: function () {
          var a = this.nativeEvent
          a &&
            (a.stopPropagation
              ? a.stopPropagation()
              : typeof a.cancelBubble != 'unknown' && (a.cancelBubble = !0),
            (this.isPropagationStopped = ka))
        },
        persist: function () {},
        isPersistent: ka,
      }),
      t
    )
  }
  var kr = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now()
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Zo = An(kr),
    Ol = m({}, kr, { view: 0, detail: 0 }),
    Fb = An(Ol),
    Bc,
    Lc,
    Tl,
    Ko = m({}, Ol, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Uc,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget
      },
      movementX: function (e) {
        return 'movementX' in e
          ? e.movementX
          : (e !== Tl &&
              (Tl && e.type === 'mousemove'
                ? ((Bc = e.screenX - Tl.screenX), (Lc = e.screenY - Tl.screenY))
                : (Lc = Bc = 0),
              (Tl = e)),
            Bc)
      },
      movementY: function (e) {
        return 'movementY' in e ? e.movementY : Lc
      },
    }),
    zv = An(Ko),
    qb = m({}, Ko, { dataTransfer: 0 }),
    Gb = An(qb),
    Pb = m({}, Ol, { relatedTarget: 0 }),
    Vc = An(Pb),
    Xb = m({}, kr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Yb = An(Xb),
    kb = m({}, kr, {
      clipboardData: function (e) {
        return 'clipboardData' in e ? e.clipboardData : window.clipboardData
      },
    }),
    Qb = An(kb),
    Zb = m({}, kr, { data: 0 }),
    $v = An(Zb),
    Kb = {
      Esc: 'Escape',
      Spacebar: ' ',
      Left: 'ArrowLeft',
      Up: 'ArrowUp',
      Right: 'ArrowRight',
      Down: 'ArrowDown',
      Del: 'Delete',
      Win: 'OS',
      Menu: 'ContextMenu',
      Apps: 'ContextMenu',
      Scroll: 'ScrollLock',
      MozPrintableKey: 'Unidentified',
    },
    Ib = {
      8: 'Backspace',
      9: 'Tab',
      12: 'Clear',
      13: 'Enter',
      16: 'Shift',
      17: 'Control',
      18: 'Alt',
      19: 'Pause',
      20: 'CapsLock',
      27: 'Escape',
      32: ' ',
      33: 'PageUp',
      34: 'PageDown',
      35: 'End',
      36: 'Home',
      37: 'ArrowLeft',
      38: 'ArrowUp',
      39: 'ArrowRight',
      40: 'ArrowDown',
      45: 'Insert',
      46: 'Delete',
      112: 'F1',
      113: 'F2',
      114: 'F3',
      115: 'F4',
      116: 'F5',
      117: 'F6',
      118: 'F7',
      119: 'F8',
      120: 'F9',
      121: 'F10',
      122: 'F11',
      123: 'F12',
      144: 'NumLock',
      145: 'ScrollLock',
      224: 'Meta',
    },
    Wb = {
      Alt: 'altKey',
      Control: 'ctrlKey',
      Meta: 'metaKey',
      Shift: 'shiftKey',
    }
  function Jb(e) {
    var t = this.nativeEvent
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = Wb[e])
        ? !!t[e]
        : !1
  }
  function Uc() {
    return Jb
  }
  var e1 = m({}, Ol, {
      key: function (e) {
        if (e.key) {
          var t = Kb[e.key] || e.key
          if (t !== 'Unidentified') return t
        }
        return e.type === 'keypress'
          ? ((e = Yr(e)), e === 13 ? 'Enter' : String.fromCharCode(e))
          : e.type === 'keydown' || e.type === 'keyup'
            ? Ib[e.keyCode] || 'Unidentified'
            : ''
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Uc,
      charCode: function (e) {
        return e.type === 'keypress' ? Yr(e) : 0
      },
      keyCode: function (e) {
        return e.type === 'keydown' || e.type === 'keyup' ? e.keyCode : 0
      },
      which: function (e) {
        return e.type === 'keypress'
          ? Yr(e)
          : e.type === 'keydown' || e.type === 'keyup'
            ? e.keyCode
            : 0
      },
    }),
    t1 = An(e1),
    n1 = m({}, Ko, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Nv = An(n1),
    a1 = m({}, Ol, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Uc,
    }),
    r1 = An(a1),
    i1 = m({}, kr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    l1 = An(i1),
    o1 = m({}, Ko, {
      deltaX: function (e) {
        return 'deltaX' in e
          ? e.deltaX
          : 'wheelDeltaX' in e
            ? -e.wheelDeltaX
            : 0
      },
      deltaY: function (e) {
        return 'deltaY' in e
          ? e.deltaY
          : 'wheelDeltaY' in e
            ? -e.wheelDeltaY
            : 'wheelDelta' in e
              ? -e.wheelDelta
              : 0
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    u1 = An(o1),
    c1 = m({}, kr, { newState: 0, oldState: 0 }),
    s1 = An(c1),
    f1 = [9, 13, 27, 32],
    Fc = fe && 'CompositionEvent' in window,
    Rl = null
  fe && 'documentMode' in document && (Rl = document.documentMode)
  var d1 = fe && 'TextEvent' in window && !Rl,
    jv = fe && (!Fc || (Rl && 8 < Rl && 11 >= Rl)),
    Dv = ' ',
    Hv = !1
  function Bv(e, t) {
    switch (e) {
      case 'keyup':
        return f1.indexOf(t.keyCode) !== -1
      case 'keydown':
        return t.keyCode !== 229
      case 'keypress':
      case 'mousedown':
      case 'focusout':
        return !0
      default:
        return !1
    }
  }
  function Lv(e) {
    return (e = e.detail), typeof e == 'object' && 'data' in e ? e.data : null
  }
  var Ti = !1
  function v1(e, t) {
    switch (e) {
      case 'compositionend':
        return Lv(t)
      case 'keypress':
        return t.which !== 32 ? null : ((Hv = !0), Dv)
      case 'textInput':
        return (e = t.data), e === Dv && Hv ? null : e
      default:
        return null
    }
  }
  function g1(e, t) {
    if (Ti)
      return e === 'compositionend' || (!Fc && Bv(e, t))
        ? ((e = Oi()), (Ya = gt = ot = null), (Ti = !1), e)
        : null
    switch (e) {
      case 'paste':
        return null
      case 'keypress':
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char
          if (t.which) return String.fromCharCode(t.which)
        }
        return null
      case 'compositionend':
        return jv && t.locale !== 'ko' ? null : t.data
      default:
        return null
    }
  }
  var h1 = {
    color: !0,
    date: !0,
    datetime: !0,
    'datetime-local': !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  }
  function Vv(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase()
    return t === 'input' ? !!h1[e.type] : t === 'textarea'
  }
  function Uv(e, t, a, o) {
    Ln ? (En ? En.push(o) : (En = [o])) : (Ln = o),
      (t = Hu(t, 'onChange')),
      0 < t.length &&
        ((a = new Zo('onChange', 'change', null, a, o)),
        e.push({ event: a, listeners: t }))
  }
  var Al = null,
    Ml = null
  function m1(e) {
    Sm(e, 0)
  }
  function Io(e) {
    var t = gn(e)
    if (Si(t)) return e
  }
  function Fv(e, t) {
    if (e === 'change') return t
  }
  var qv = !1
  if (fe) {
    var qc
    if (fe) {
      var Gc = 'oninput' in document
      if (!Gc) {
        var Gv = document.createElement('div')
        Gv.setAttribute('oninput', 'return;'),
          (Gc = typeof Gv.oninput == 'function')
      }
      qc = Gc
    } else qc = !1
    qv = qc && (!document.documentMode || 9 < document.documentMode)
  }
  function Pv() {
    Al && (Al.detachEvent('onpropertychange', Xv), (Ml = Al = null))
  }
  function Xv(e) {
    if (e.propertyName === 'value' && Io(Ml)) {
      var t = []
      Uv(t, Ml, e, _a(e)), Xr(m1, t)
    }
  }
  function p1(e, t, a) {
    e === 'focusin'
      ? (Pv(), (Al = t), (Ml = a), Al.attachEvent('onpropertychange', Xv))
      : e === 'focusout' && Pv()
  }
  function y1(e) {
    if (e === 'selectionchange' || e === 'keyup' || e === 'keydown')
      return Io(Ml)
  }
  function b1(e, t) {
    if (e === 'click') return Io(t)
  }
  function S1(e, t) {
    if (e === 'input' || e === 'change') return Io(t)
  }
  function C1(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t)
  }
  var Vn = typeof Object.is == 'function' ? Object.is : C1
  function _l(e, t) {
    if (Vn(e, t)) return !0
    if (
      typeof e != 'object' ||
      e === null ||
      typeof t != 'object' ||
      t === null
    )
      return !1
    var a = Object.keys(e),
      o = Object.keys(t)
    if (a.length !== o.length) return !1
    for (o = 0; o < a.length; o++) {
      var c = a[o]
      if (!Ce.call(t, c) || !Vn(e[c], t[c])) return !1
    }
    return !0
  }
  function Yv(e) {
    for (; e && e.firstChild; ) e = e.firstChild
    return e
  }
  function kv(e, t) {
    var a = Yv(e)
    e = 0
    for (var o; a; ) {
      if (a.nodeType === 3) {
        if (((o = e + a.textContent.length), e <= t && o >= t))
          return { node: a, offset: t - e }
        e = o
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling
            break e
          }
          a = a.parentNode
        }
        a = void 0
      }
      a = Yv(a)
    }
  }
  function Qv(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? Qv(e, t.parentNode)
            : 'contains' in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1
  }
  function Zv(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window
    for (var t = Ga(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == 'string'
      } catch {
        a = !1
      }
      if (a) e = t.contentWindow
      else break
      t = Ga(e.document)
    }
    return t
  }
  function Pc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase()
    return (
      t &&
      ((t === 'input' &&
        (e.type === 'text' ||
          e.type === 'search' ||
          e.type === 'tel' ||
          e.type === 'url' ||
          e.type === 'password')) ||
        t === 'textarea' ||
        e.contentEditable === 'true')
    )
  }
  var E1 = fe && 'documentMode' in document && 11 >= document.documentMode,
    Ri = null,
    Xc = null,
    zl = null,
    Yc = !1
  function Kv(e, t, a) {
    var o = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument
    Yc ||
      Ri == null ||
      Ri !== Ga(o) ||
      ((o = Ri),
      'selectionStart' in o && Pc(o)
        ? (o = { start: o.selectionStart, end: o.selectionEnd })
        : ((o = (
            (o.ownerDocument && o.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (o = {
            anchorNode: o.anchorNode,
            anchorOffset: o.anchorOffset,
            focusNode: o.focusNode,
            focusOffset: o.focusOffset,
          })),
      (zl && _l(zl, o)) ||
        ((zl = o),
        (o = Hu(Xc, 'onSelect')),
        0 < o.length &&
          ((t = new Zo('onSelect', 'select', null, t, a)),
          e.push({ event: t, listeners: o }),
          (t.target = Ri))))
  }
  function Qr(e, t) {
    var a = {}
    return (
      (a[e.toLowerCase()] = t.toLowerCase()),
      (a['Webkit' + e] = 'webkit' + t),
      (a['Moz' + e] = 'moz' + t),
      a
    )
  }
  var Ai = {
      animationend: Qr('Animation', 'AnimationEnd'),
      animationiteration: Qr('Animation', 'AnimationIteration'),
      animationstart: Qr('Animation', 'AnimationStart'),
      transitionrun: Qr('Transition', 'TransitionRun'),
      transitionstart: Qr('Transition', 'TransitionStart'),
      transitioncancel: Qr('Transition', 'TransitionCancel'),
      transitionend: Qr('Transition', 'TransitionEnd'),
    },
    kc = {},
    Iv = {}
  fe &&
    ((Iv = document.createElement('div').style),
    'AnimationEvent' in window ||
      (delete Ai.animationend.animation,
      delete Ai.animationiteration.animation,
      delete Ai.animationstart.animation),
    'TransitionEvent' in window || delete Ai.transitionend.transition)
  function Zr(e) {
    if (kc[e]) return kc[e]
    if (!Ai[e]) return e
    var t = Ai[e],
      a
    for (a in t) if (t.hasOwnProperty(a) && a in Iv) return (kc[e] = t[a])
    return e
  }
  var Wv = Zr('animationend'),
    Jv = Zr('animationiteration'),
    eg = Zr('animationstart'),
    x1 = Zr('transitionrun'),
    w1 = Zr('transitionstart'),
    O1 = Zr('transitioncancel'),
    tg = Zr('transitionend'),
    ng = new Map(),
    Qc =
      'abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel'.split(
        ' '
      )
  Qc.push('scrollEnd')
  function Ea(e, t) {
    ng.set(e, t), Bt(t, [e])
  }
  var ag = new WeakMap()
  function ta(e, t) {
    if (typeof e == 'object' && e !== null) {
      var a = ag.get(e)
      return a !== void 0
        ? a
        : ((t = { value: e, source: t, stack: Bn(t) }), ag.set(e, t), t)
    }
    return { value: e, source: t, stack: Bn(t) }
  }
  var na = [],
    Mi = 0,
    Zc = 0
  function Wo() {
    for (var e = Mi, t = (Zc = Mi = 0); t < e; ) {
      var a = na[t]
      na[t++] = null
      var o = na[t]
      na[t++] = null
      var c = na[t]
      na[t++] = null
      var f = na[t]
      if (((na[t++] = null), o !== null && c !== null)) {
        var y = o.pending
        y === null ? (c.next = c) : ((c.next = y.next), (y.next = c)),
          (o.pending = c)
      }
      f !== 0 && rg(a, c, f)
    }
  }
  function Jo(e, t, a, o) {
    ;(na[Mi++] = e),
      (na[Mi++] = t),
      (na[Mi++] = a),
      (na[Mi++] = o),
      (Zc |= o),
      (e.lanes |= o),
      (e = e.alternate),
      e !== null && (e.lanes |= o)
  }
  function Kc(e, t, a, o) {
    return Jo(e, t, a, o), eu(e)
  }
  function _i(e, t) {
    return Jo(e, null, null, t), eu(e)
  }
  function rg(e, t, a) {
    e.lanes |= a
    var o = e.alternate
    o !== null && (o.lanes |= a)
    for (var c = !1, f = e.return; f !== null; )
      (f.childLanes |= a),
        (o = f.alternate),
        o !== null && (o.childLanes |= a),
        f.tag === 22 &&
          ((e = f.stateNode), e === null || e._visibility & 1 || (c = !0)),
        (e = f),
        (f = f.return)
    return e.tag === 3
      ? ((f = e.stateNode),
        c &&
          t !== null &&
          ((c = 31 - st(a)),
          (e = f.hiddenUpdates),
          (o = e[c]),
          o === null ? (e[c] = [t]) : o.push(t),
          (t.lane = a | 536870912)),
        f)
      : null
  }
  function eu(e) {
    if (50 < no) throw ((no = 0), (nf = null), Error(l(185)))
    for (var t = e.return; t !== null; ) (e = t), (t = e.return)
    return e.tag === 3 ? e.stateNode : null
  }
  var zi = {}
  function T1(e, t, a, o) {
    ;(this.tag = e),
      (this.key = a),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = o),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null)
  }
  function Un(e, t, a, o) {
    return new T1(e, t, a, o)
  }
  function Ic(e) {
    return (e = e.prototype), !(!e || !e.isReactComponent)
  }
  function Qa(e, t) {
    var a = e.alternate
    return (
      a === null
        ? ((a = Un(e.tag, t, e.key, e.mode)),
          (a.elementType = e.elementType),
          (a.type = e.type),
          (a.stateNode = e.stateNode),
          (a.alternate = e),
          (e.alternate = a))
        : ((a.pendingProps = t),
          (a.type = e.type),
          (a.flags = 0),
          (a.subtreeFlags = 0),
          (a.deletions = null)),
      (a.flags = e.flags & 65011712),
      (a.childLanes = e.childLanes),
      (a.lanes = e.lanes),
      (a.child = e.child),
      (a.memoizedProps = e.memoizedProps),
      (a.memoizedState = e.memoizedState),
      (a.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (a.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (a.sibling = e.sibling),
      (a.index = e.index),
      (a.ref = e.ref),
      (a.refCleanup = e.refCleanup),
      a
    )
  }
  function ig(e, t) {
    e.flags &= 65011714
    var a = e.alternate
    return (
      a === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = a.childLanes),
          (e.lanes = a.lanes),
          (e.child = a.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = a.memoizedProps),
          (e.memoizedState = a.memoizedState),
          (e.updateQueue = a.updateQueue),
          (e.type = a.type),
          (t = a.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    )
  }
  function tu(e, t, a, o, c, f) {
    var y = 0
    if (((o = e), typeof e == 'function')) Ic(e) && (y = 1)
    else if (typeof e == 'string')
      y = AS(e, a, I.current)
        ? 26
        : e === 'html' || e === 'head' || e === 'body'
          ? 27
          : 5
    else
      e: switch (e) {
        case P:
          return (e = Un(31, a, t, c)), (e.elementType = P), (e.lanes = f), e
        case x:
          return Kr(a.children, c, f, t)
        case O:
          ;(y = 8), (c |= 24)
          break
        case C:
          return (
            (e = Un(12, a, t, c | 2)), (e.elementType = C), (e.lanes = f), e
          )
        case M:
          return (e = Un(13, a, t, c)), (e.elementType = M), (e.lanes = f), e
        case j:
          return (e = Un(19, a, t, c)), (e.elementType = j), (e.lanes = f), e
        default:
          if (typeof e == 'object' && e !== null)
            switch (e.$$typeof) {
              case A:
              case N:
                y = 10
                break e
              case R:
                y = 9
                break e
              case H:
                y = 11
                break e
              case _:
                y = 14
                break e
              case G:
                ;(y = 16), (o = null)
                break e
            }
          ;(y = 29),
            (a = Error(l(130, e === null ? 'null' : typeof e, ''))),
            (o = null)
      }
    return (
      (t = Un(y, a, t, c)), (t.elementType = e), (t.type = o), (t.lanes = f), t
    )
  }
  function Kr(e, t, a, o) {
    return (e = Un(7, e, o, t)), (e.lanes = a), e
  }
  function Wc(e, t, a) {
    return (e = Un(6, e, null, t)), (e.lanes = a), e
  }
  function Jc(e, t, a) {
    return (
      (t = Un(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = a),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    )
  }
  var $i = [],
    Ni = 0,
    nu = null,
    au = 0,
    aa = [],
    ra = 0,
    Ir = null,
    Za = 1,
    Ka = ''
  function Wr(e, t) {
    ;($i[Ni++] = au), ($i[Ni++] = nu), (nu = e), (au = t)
  }
  function lg(e, t, a) {
    ;(aa[ra++] = Za), (aa[ra++] = Ka), (aa[ra++] = Ir), (Ir = e)
    var o = Za
    e = Ka
    var c = 32 - st(o) - 1
    ;(o &= ~(1 << c)), (a += 1)
    var f = 32 - st(t) + c
    if (30 < f) {
      var y = c - (c % 5)
      ;(f = (o & ((1 << y) - 1)).toString(32)),
        (o >>= y),
        (c -= y),
        (Za = (1 << (32 - st(t) + c)) | (a << c) | o),
        (Ka = f + e)
    } else (Za = (1 << f) | (a << c) | o), (Ka = e)
  }
  function es(e) {
    e.return !== null && (Wr(e, 1), lg(e, 1, 0))
  }
  function ts(e) {
    for (; e === nu; )
      (nu = $i[--Ni]), ($i[Ni] = null), (au = $i[--Ni]), ($i[Ni] = null)
    for (; e === Ir; )
      (Ir = aa[--ra]),
        (aa[ra] = null),
        (Ka = aa[--ra]),
        (aa[ra] = null),
        (Za = aa[--ra]),
        (aa[ra] = null)
  }
  var xn = null,
    Lt = null,
    nt = !1,
    Jr = null,
    za = !1,
    ns = Error(l(519))
  function ei(e) {
    var t = Error(l(418, ''))
    throw (jl(ta(t, e)), ns)
  }
  function og(e) {
    var t = e.stateNode,
      a = e.type,
      o = e.memoizedProps
    switch (((t[St] = e), (t[Ht] = o), a)) {
      case 'dialog':
        ke('cancel', t), ke('close', t)
        break
      case 'iframe':
      case 'object':
      case 'embed':
        ke('load', t)
        break
      case 'video':
      case 'audio':
        for (a = 0; a < ro.length; a++) ke(ro[a], t)
        break
      case 'source':
        ke('error', t)
        break
      case 'img':
      case 'image':
      case 'link':
        ke('error', t), ke('load', t)
        break
      case 'details':
        ke('toggle', t)
        break
      case 'input':
        ke('invalid', t),
          Ci(
            t,
            o.value,
            o.defaultValue,
            o.checked,
            o.defaultChecked,
            o.type,
            o.name,
            !0
          ),
          Cn(t)
        break
      case 'select':
        ke('invalid', t)
        break
      case 'textarea':
        ke('invalid', t), xi(t, o.value, o.defaultValue, o.children), Cn(t)
    }
    ;(a = o.children),
      (typeof a != 'string' && typeof a != 'number' && typeof a != 'bigint') ||
      t.textContent === '' + a ||
      o.suppressHydrationWarning === !0 ||
      wm(t.textContent, a)
        ? (o.popover != null && (ke('beforetoggle', t), ke('toggle', t)),
          o.onScroll != null && ke('scroll', t),
          o.onScrollEnd != null && ke('scrollend', t),
          o.onClick != null && (t.onclick = Bu),
          (t = !0))
        : (t = !1),
      t || ei(e)
  }
  function ug(e) {
    for (xn = e.return; xn; )
      switch (xn.tag) {
        case 5:
        case 13:
          za = !1
          return
        case 27:
        case 3:
          za = !0
          return
        default:
          xn = xn.return
      }
  }
  function $l(e) {
    if (e !== xn) return !1
    if (!nt) return ug(e), (nt = !0), !1
    var t = e.tag,
      a
    if (
      ((a = t !== 3 && t !== 27) &&
        ((a = t === 5) &&
          ((a = e.type),
          (a =
            !(a !== 'form' && a !== 'button') || bf(e.type, e.memoizedProps))),
        (a = !a)),
      a && Lt && ei(e),
      ug(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(l(317))
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8)
            if (((a = e.data), a === '/$')) {
              if (t === 0) {
                Lt = wa(e.nextSibling)
                break e
              }
              t--
            } else (a !== '$' && a !== '$!' && a !== '$?') || t++
          e = e.nextSibling
        }
        Lt = null
      }
    } else
      t === 27
        ? ((t = Lt), Mr(e.type) ? ((e = xf), (xf = null), (Lt = e)) : (Lt = t))
        : (Lt = xn ? wa(e.stateNode.nextSibling) : null)
    return !0
  }
  function Nl() {
    ;(Lt = xn = null), (nt = !1)
  }
  function cg() {
    var e = Jr
    return (
      e !== null &&
        (zn === null ? (zn = e) : zn.push.apply(zn, e), (Jr = null)),
      e
    )
  }
  function jl(e) {
    Jr === null ? (Jr = [e]) : Jr.push(e)
  }
  var as = q(null),
    ti = null,
    Ia = null
  function gr(e, t, a) {
    J(as, t._currentValue), (t._currentValue = a)
  }
  function Wa(e) {
    ;(e._currentValue = as.current), ee(as)
  }
  function rs(e, t, a) {
    for (; e !== null; ) {
      var o = e.alternate
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), o !== null && (o.childLanes |= t))
          : o !== null && (o.childLanes & t) !== t && (o.childLanes |= t),
        e === a)
      )
        break
      e = e.return
    }
  }
  function is(e, t, a, o) {
    var c = e.child
    for (c !== null && (c.return = e); c !== null; ) {
      var f = c.dependencies
      if (f !== null) {
        var y = c.child
        f = f.firstContext
        e: for (; f !== null; ) {
          var E = f
          f = c
          for (var z = 0; z < t.length; z++)
            if (E.context === t[z]) {
              ;(f.lanes |= a),
                (E = f.alternate),
                E !== null && (E.lanes |= a),
                rs(f.return, a, e),
                o || (y = null)
              break e
            }
          f = E.next
        }
      } else if (c.tag === 18) {
        if (((y = c.return), y === null)) throw Error(l(341))
        ;(y.lanes |= a),
          (f = y.alternate),
          f !== null && (f.lanes |= a),
          rs(y, a, e),
          (y = null)
      } else y = c.child
      if (y !== null) y.return = c
      else
        for (y = c; y !== null; ) {
          if (y === e) {
            y = null
            break
          }
          if (((c = y.sibling), c !== null)) {
            ;(c.return = y.return), (y = c)
            break
          }
          y = y.return
        }
      c = y
    }
  }
  function Dl(e, t, a, o) {
    e = null
    for (var c = t, f = !1; c !== null; ) {
      if (!f) {
        if ((c.flags & 524288) !== 0) f = !0
        else if ((c.flags & 262144) !== 0) break
      }
      if (c.tag === 10) {
        var y = c.alternate
        if (y === null) throw Error(l(387))
        if (((y = y.memoizedProps), y !== null)) {
          var E = c.type
          Vn(c.pendingProps.value, y.value) ||
            (e !== null ? e.push(E) : (e = [E]))
        }
      } else if (c === he.current) {
        if (((y = c.alternate), y === null)) throw Error(l(387))
        y.memoizedState.memoizedState !== c.memoizedState.memoizedState &&
          (e !== null ? e.push(so) : (e = [so]))
      }
      c = c.return
    }
    e !== null && is(t, e, a, o), (t.flags |= 262144)
  }
  function ru(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Vn(e.context._currentValue, e.memoizedValue)) return !0
      e = e.next
    }
    return !1
  }
  function ni(e) {
    ;(ti = e),
      (Ia = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null)
  }
  function hn(e) {
    return sg(ti, e)
  }
  function iu(e, t) {
    return ti === null && ni(e), sg(e, t)
  }
  function sg(e, t) {
    var a = t._currentValue
    if (((t = { context: t, memoizedValue: a, next: null }), Ia === null)) {
      if (e === null) throw Error(l(308))
      ;(Ia = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288)
    } else Ia = Ia.next = t
    return a
  }
  var R1 =
      typeof AbortController < 'u'
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (a, o) {
                  e.push(o)
                },
              })
            this.abort = function () {
              ;(t.aborted = !0),
                e.forEach(function (a) {
                  return a()
                })
            }
          },
    A1 = n.unstable_scheduleCallback,
    M1 = n.unstable_NormalPriority,
    Jt = {
      $$typeof: N,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    }
  function ls() {
    return { controller: new R1(), data: new Map(), refCount: 0 }
  }
  function Hl(e) {
    e.refCount--,
      e.refCount === 0 &&
        A1(M1, function () {
          e.controller.abort()
        })
  }
  var Bl = null,
    os = 0,
    ji = 0,
    Di = null
  function _1(e, t) {
    if (Bl === null) {
      var a = (Bl = [])
      ;(os = 0),
        (ji = sf()),
        (Di = {
          status: 'pending',
          value: void 0,
          then: function (o) {
            a.push(o)
          },
        })
    }
    return os++, t.then(fg, fg), t
  }
  function fg() {
    if (--os === 0 && Bl !== null) {
      Di !== null && (Di.status = 'fulfilled')
      var e = Bl
      ;(Bl = null), (ji = 0), (Di = null)
      for (var t = 0; t < e.length; t++) (0, e[t])()
    }
  }
  function z1(e, t) {
    var a = [],
      o = {
        status: 'pending',
        value: null,
        reason: null,
        then: function (c) {
          a.push(c)
        },
      }
    return (
      e.then(
        function () {
          ;(o.status = 'fulfilled'), (o.value = t)
          for (var c = 0; c < a.length; c++) (0, a[c])(t)
        },
        function (c) {
          for (o.status = 'rejected', o.reason = c, c = 0; c < a.length; c++)
            (0, a[c])(void 0)
        }
      ),
      o
    )
  }
  var dg = $.S
  $.S = function (e, t) {
    typeof t == 'object' &&
      t !== null &&
      typeof t.then == 'function' &&
      _1(e, t),
      dg !== null && dg(e, t)
  }
  var ai = q(null)
  function us() {
    var e = ai.current
    return e !== null ? e : xt.pooledCache
  }
  function lu(e, t) {
    t === null ? J(ai, ai.current) : J(ai, t.pool)
  }
  function vg() {
    var e = us()
    return e === null ? null : { parent: Jt._currentValue, pool: e }
  }
  var Ll = Error(l(460)),
    gg = Error(l(474)),
    ou = Error(l(542)),
    cs = { then: function () {} }
  function hg(e) {
    return (e = e.status), e === 'fulfilled' || e === 'rejected'
  }
  function uu() {}
  function mg(e, t, a) {
    switch (
      ((a = e[a]),
      a === void 0 ? e.push(t) : a !== t && (t.then(uu, uu), (t = a)),
      t.status)
    ) {
      case 'fulfilled':
        return t.value
      case 'rejected':
        throw ((e = t.reason), yg(e), e)
      default:
        if (typeof t.status == 'string') t.then(uu, uu)
        else {
          if (((e = xt), e !== null && 100 < e.shellSuspendCounter))
            throw Error(l(482))
          ;(e = t),
            (e.status = 'pending'),
            e.then(
              function (o) {
                if (t.status === 'pending') {
                  var c = t
                  ;(c.status = 'fulfilled'), (c.value = o)
                }
              },
              function (o) {
                if (t.status === 'pending') {
                  var c = t
                  ;(c.status = 'rejected'), (c.reason = o)
                }
              }
            )
        }
        switch (t.status) {
          case 'fulfilled':
            return t.value
          case 'rejected':
            throw ((e = t.reason), yg(e), e)
        }
        throw ((Vl = t), Ll)
    }
  }
  var Vl = null
  function pg() {
    if (Vl === null) throw Error(l(459))
    var e = Vl
    return (Vl = null), e
  }
  function yg(e) {
    if (e === Ll || e === ou) throw Error(l(483))
  }
  var hr = !1
  function ss(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    }
  }
  function fs(e, t) {
    ;(e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        })
  }
  function mr(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null }
  }
  function pr(e, t, a) {
    var o = e.updateQueue
    if (o === null) return null
    if (((o = o.shared), (ft & 2) !== 0)) {
      var c = o.pending
      return (
        c === null ? (t.next = t) : ((t.next = c.next), (c.next = t)),
        (o.pending = t),
        (t = eu(e)),
        rg(e, null, a),
        t
      )
    }
    return Jo(e, o, t, a), eu(e)
  }
  function Ul(e, t, a) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (a & 4194048) !== 0))
    ) {
      var o = t.lanes
      ;(o &= e.pendingLanes), (a |= o), (t.lanes = a), jn(e, a)
    }
  }
  function ds(e, t) {
    var a = e.updateQueue,
      o = e.alternate
    if (o !== null && ((o = o.updateQueue), a === o)) {
      var c = null,
        f = null
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var y = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null,
          }
          f === null ? (c = f = y) : (f = f.next = y), (a = a.next)
        } while (a !== null)
        f === null ? (c = f = t) : (f = f.next = t)
      } else c = f = t
      ;(a = {
        baseState: o.baseState,
        firstBaseUpdate: c,
        lastBaseUpdate: f,
        shared: o.shared,
        callbacks: o.callbacks,
      }),
        (e.updateQueue = a)
      return
    }
    ;(e = a.lastBaseUpdate),
      e === null ? (a.firstBaseUpdate = t) : (e.next = t),
      (a.lastBaseUpdate = t)
  }
  var vs = !1
  function Fl() {
    if (vs) {
      var e = Di
      if (e !== null) throw e
    }
  }
  function ql(e, t, a, o) {
    vs = !1
    var c = e.updateQueue
    hr = !1
    var f = c.firstBaseUpdate,
      y = c.lastBaseUpdate,
      E = c.shared.pending
    if (E !== null) {
      c.shared.pending = null
      var z = E,
        F = z.next
      ;(z.next = null), y === null ? (f = F) : (y.next = F), (y = z)
      var re = e.alternate
      re !== null &&
        ((re = re.updateQueue),
        (E = re.lastBaseUpdate),
        E !== y &&
          (E === null ? (re.firstBaseUpdate = F) : (E.next = F),
          (re.lastBaseUpdate = z)))
    }
    if (f !== null) {
      var le = c.baseState
      ;(y = 0), (re = F = z = null), (E = f)
      do {
        var X = E.lane & -536870913,
          Q = X !== E.lane
        if (Q ? (Ie & X) === X : (o & X) === X) {
          X !== 0 && X === ji && (vs = !0),
            re !== null &&
              (re = re.next =
                {
                  lane: 0,
                  tag: E.tag,
                  payload: E.payload,
                  callback: null,
                  next: null,
                })
          e: {
            var Ae = e,
              we = E
            X = t
            var pt = a
            switch (we.tag) {
              case 1:
                if (((Ae = we.payload), typeof Ae == 'function')) {
                  le = Ae.call(pt, le, X)
                  break e
                }
                le = Ae
                break e
              case 3:
                Ae.flags = (Ae.flags & -65537) | 128
              case 0:
                if (
                  ((Ae = we.payload),
                  (X = typeof Ae == 'function' ? Ae.call(pt, le, X) : Ae),
                  X == null)
                )
                  break e
                le = m({}, le, X)
                break e
              case 2:
                hr = !0
            }
          }
          ;(X = E.callback),
            X !== null &&
              ((e.flags |= 64),
              Q && (e.flags |= 8192),
              (Q = c.callbacks),
              Q === null ? (c.callbacks = [X]) : Q.push(X))
        } else
          (Q = {
            lane: X,
            tag: E.tag,
            payload: E.payload,
            callback: E.callback,
            next: null,
          }),
            re === null ? ((F = re = Q), (z = le)) : (re = re.next = Q),
            (y |= X)
        if (((E = E.next), E === null)) {
          if (((E = c.shared.pending), E === null)) break
          ;(Q = E),
            (E = Q.next),
            (Q.next = null),
            (c.lastBaseUpdate = Q),
            (c.shared.pending = null)
        }
      } while (!0)
      re === null && (z = le),
        (c.baseState = z),
        (c.firstBaseUpdate = F),
        (c.lastBaseUpdate = re),
        f === null && (c.shared.lanes = 0),
        (Or |= y),
        (e.lanes = y),
        (e.memoizedState = le)
    }
  }
  function bg(e, t) {
    if (typeof e != 'function') throw Error(l(191, e))
    e.call(t)
  }
  function Sg(e, t) {
    var a = e.callbacks
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++) bg(a[e], t)
  }
  var Hi = q(null),
    cu = q(0)
  function Cg(e, t) {
    ;(e = ir), J(cu, e), J(Hi, t), (ir = e | t.baseLanes)
  }
  function gs() {
    J(cu, ir), J(Hi, Hi.current)
  }
  function hs() {
    ;(ir = cu.current), ee(Hi), ee(cu)
  }
  var yr = 0,
    Ue = null,
    ht = null,
    Qt = null,
    su = !1,
    Bi = !1,
    ri = !1,
    fu = 0,
    Gl = 0,
    Li = null,
    $1 = 0
  function Ft() {
    throw Error(l(321))
  }
  function ms(e, t) {
    if (t === null) return !1
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!Vn(e[a], t[a])) return !1
    return !0
  }
  function ps(e, t, a, o, c, f) {
    return (
      (yr = f),
      (Ue = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      ($.H = e === null || e.memoizedState === null ? rh : ih),
      (ri = !1),
      (f = a(o, c)),
      (ri = !1),
      Bi && (f = xg(t, a, o, c)),
      Eg(e),
      f
    )
  }
  function Eg(e) {
    $.H = pu
    var t = ht !== null && ht.next !== null
    if (((yr = 0), (Qt = ht = Ue = null), (su = !1), (Gl = 0), (Li = null), t))
      throw Error(l(300))
    e === null || ln || ((e = e.dependencies), e !== null && ru(e) && (ln = !0))
  }
  function xg(e, t, a, o) {
    Ue = e
    var c = 0
    do {
      if ((Bi && (Li = null), (Gl = 0), (Bi = !1), 25 <= c)) throw Error(l(301))
      if (((c += 1), (Qt = ht = null), e.updateQueue != null)) {
        var f = e.updateQueue
        ;(f.lastEffect = null),
          (f.events = null),
          (f.stores = null),
          f.memoCache != null && (f.memoCache.index = 0)
      }
      ;($.H = V1), (f = t(a, o))
    } while (Bi)
    return f
  }
  function N1() {
    var e = $.H,
      t = e.useState()[0]
    return (
      (t = typeof t.then == 'function' ? Pl(t) : t),
      (e = e.useState()[0]),
      (ht !== null ? ht.memoizedState : null) !== e && (Ue.flags |= 1024),
      t
    )
  }
  function ys() {
    var e = fu !== 0
    return (fu = 0), e
  }
  function bs(e, t, a) {
    ;(t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~a)
  }
  function Ss(e) {
    if (su) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue
        t !== null && (t.pending = null), (e = e.next)
      }
      su = !1
    }
    ;(yr = 0), (Qt = ht = Ue = null), (Bi = !1), (Gl = fu = 0), (Li = null)
  }
  function Mn() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    }
    return Qt === null ? (Ue.memoizedState = Qt = e) : (Qt = Qt.next = e), Qt
  }
  function Zt() {
    if (ht === null) {
      var e = Ue.alternate
      e = e !== null ? e.memoizedState : null
    } else e = ht.next
    var t = Qt === null ? Ue.memoizedState : Qt.next
    if (t !== null) (Qt = t), (ht = e)
    else {
      if (e === null)
        throw Ue.alternate === null ? Error(l(467)) : Error(l(310))
      ;(ht = e),
        (e = {
          memoizedState: ht.memoizedState,
          baseState: ht.baseState,
          baseQueue: ht.baseQueue,
          queue: ht.queue,
          next: null,
        }),
        Qt === null ? (Ue.memoizedState = Qt = e) : (Qt = Qt.next = e)
    }
    return Qt
  }
  function Cs() {
    return { lastEffect: null, events: null, stores: null, memoCache: null }
  }
  function Pl(e) {
    var t = Gl
    return (
      (Gl += 1),
      Li === null && (Li = []),
      (e = mg(Li, e, t)),
      (t = Ue),
      (Qt === null ? t.memoizedState : Qt.next) === null &&
        ((t = t.alternate),
        ($.H = t === null || t.memoizedState === null ? rh : ih)),
      e
    )
  }
  function du(e) {
    if (e !== null && typeof e == 'object') {
      if (typeof e.then == 'function') return Pl(e)
      if (e.$$typeof === N) return hn(e)
    }
    throw Error(l(438, String(e)))
  }
  function Es(e) {
    var t = null,
      a = Ue.updateQueue
    if ((a !== null && (t = a.memoCache), t == null)) {
      var o = Ue.alternate
      o !== null &&
        ((o = o.updateQueue),
        o !== null &&
          ((o = o.memoCache),
          o != null &&
            (t = {
              data: o.data.map(function (c) {
                return c.slice()
              }),
              index: 0,
            })))
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      a === null && ((a = Cs()), (Ue.updateQueue = a)),
      (a.memoCache = t),
      (a = t.data[t.index]),
      a === void 0)
    )
      for (a = t.data[t.index] = Array(e), o = 0; o < e; o++) a[o] = Y
    return t.index++, a
  }
  function Ja(e, t) {
    return typeof t == 'function' ? t(e) : t
  }
  function vu(e) {
    var t = Zt()
    return xs(t, ht, e)
  }
  function xs(e, t, a) {
    var o = e.queue
    if (o === null) throw Error(l(311))
    o.lastRenderedReducer = a
    var c = e.baseQueue,
      f = o.pending
    if (f !== null) {
      if (c !== null) {
        var y = c.next
        ;(c.next = f.next), (f.next = y)
      }
      ;(t.baseQueue = c = f), (o.pending = null)
    }
    if (((f = e.baseState), c === null)) e.memoizedState = f
    else {
      t = c.next
      var E = (y = null),
        z = null,
        F = t,
        re = !1
      do {
        var le = F.lane & -536870913
        if (le !== F.lane ? (Ie & le) === le : (yr & le) === le) {
          var X = F.revertLane
          if (X === 0)
            z !== null &&
              (z = z.next =
                {
                  lane: 0,
                  revertLane: 0,
                  action: F.action,
                  hasEagerState: F.hasEagerState,
                  eagerState: F.eagerState,
                  next: null,
                }),
              le === ji && (re = !0)
          else if ((yr & X) === X) {
            ;(F = F.next), X === ji && (re = !0)
            continue
          } else
            (le = {
              lane: 0,
              revertLane: F.revertLane,
              action: F.action,
              hasEagerState: F.hasEagerState,
              eagerState: F.eagerState,
              next: null,
            }),
              z === null ? ((E = z = le), (y = f)) : (z = z.next = le),
              (Ue.lanes |= X),
              (Or |= X)
          ;(le = F.action),
            ri && a(f, le),
            (f = F.hasEagerState ? F.eagerState : a(f, le))
        } else
          (X = {
            lane: le,
            revertLane: F.revertLane,
            action: F.action,
            hasEagerState: F.hasEagerState,
            eagerState: F.eagerState,
            next: null,
          }),
            z === null ? ((E = z = X), (y = f)) : (z = z.next = X),
            (Ue.lanes |= le),
            (Or |= le)
        F = F.next
      } while (F !== null && F !== t)
      if (
        (z === null ? (y = f) : (z.next = E),
        !Vn(f, e.memoizedState) && ((ln = !0), re && ((a = Di), a !== null)))
      )
        throw a
      ;(e.memoizedState = f),
        (e.baseState = y),
        (e.baseQueue = z),
        (o.lastRenderedState = f)
    }
    return c === null && (o.lanes = 0), [e.memoizedState, o.dispatch]
  }
  function ws(e) {
    var t = Zt(),
      a = t.queue
    if (a === null) throw Error(l(311))
    a.lastRenderedReducer = e
    var o = a.dispatch,
      c = a.pending,
      f = t.memoizedState
    if (c !== null) {
      a.pending = null
      var y = (c = c.next)
      do (f = e(f, y.action)), (y = y.next)
      while (y !== c)
      Vn(f, t.memoizedState) || (ln = !0),
        (t.memoizedState = f),
        t.baseQueue === null && (t.baseState = f),
        (a.lastRenderedState = f)
    }
    return [f, o]
  }
  function wg(e, t, a) {
    var o = Ue,
      c = Zt(),
      f = nt
    if (f) {
      if (a === void 0) throw Error(l(407))
      a = a()
    } else a = t()
    var y = !Vn((ht || c).memoizedState, a)
    y && ((c.memoizedState = a), (ln = !0)), (c = c.queue)
    var E = Rg.bind(null, o, c, e)
    if (
      (Xl(2048, 8, E, [e]),
      c.getSnapshot !== t || y || (Qt !== null && Qt.memoizedState.tag & 1))
    ) {
      if (
        ((o.flags |= 2048),
        Vi(9, gu(), Tg.bind(null, o, c, a, t), null),
        xt === null)
      )
        throw Error(l(349))
      f || (yr & 124) !== 0 || Og(o, t, a)
    }
    return a
  }
  function Og(e, t, a) {
    ;(e.flags |= 16384),
      (e = { getSnapshot: t, value: a }),
      (t = Ue.updateQueue),
      t === null
        ? ((t = Cs()), (Ue.updateQueue = t), (t.stores = [e]))
        : ((a = t.stores), a === null ? (t.stores = [e]) : a.push(e))
  }
  function Tg(e, t, a, o) {
    ;(t.value = a), (t.getSnapshot = o), Ag(t) && Mg(e)
  }
  function Rg(e, t, a) {
    return a(function () {
      Ag(t) && Mg(e)
    })
  }
  function Ag(e) {
    var t = e.getSnapshot
    e = e.value
    try {
      var a = t()
      return !Vn(e, a)
    } catch {
      return !0
    }
  }
  function Mg(e) {
    var t = _i(e, 2)
    t !== null && Xn(t, e, 2)
  }
  function Os(e) {
    var t = Mn()
    if (typeof e == 'function') {
      var a = e
      if (((e = a()), ri)) {
        Et(!0)
        try {
          a()
        } finally {
          Et(!1)
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ja,
        lastRenderedState: e,
      }),
      t
    )
  }
  function _g(e, t, a, o) {
    return (e.baseState = a), xs(e, ht, typeof o == 'function' ? o : Ja)
  }
  function j1(e, t, a, o, c) {
    if (mu(e)) throw Error(l(485))
    if (((e = t.action), e !== null)) {
      var f = {
        payload: c,
        action: e,
        next: null,
        isTransition: !0,
        status: 'pending',
        value: null,
        reason: null,
        listeners: [],
        then: function (y) {
          f.listeners.push(y)
        },
      }
      $.T !== null ? a(!0) : (f.isTransition = !1),
        o(f),
        (a = t.pending),
        a === null
          ? ((f.next = t.pending = f), zg(t, f))
          : ((f.next = a.next), (t.pending = a.next = f))
    }
  }
  function zg(e, t) {
    var a = t.action,
      o = t.payload,
      c = e.state
    if (t.isTransition) {
      var f = $.T,
        y = {}
      $.T = y
      try {
        var E = a(c, o),
          z = $.S
        z !== null && z(y, E), $g(e, t, E)
      } catch (F) {
        Ts(e, t, F)
      } finally {
        $.T = f
      }
    } else
      try {
        ;(f = a(c, o)), $g(e, t, f)
      } catch (F) {
        Ts(e, t, F)
      }
  }
  function $g(e, t, a) {
    a !== null && typeof a == 'object' && typeof a.then == 'function'
      ? a.then(
          function (o) {
            Ng(e, t, o)
          },
          function (o) {
            return Ts(e, t, o)
          }
        )
      : Ng(e, t, a)
  }
  function Ng(e, t, a) {
    ;(t.status = 'fulfilled'),
      (t.value = a),
      jg(t),
      (e.state = a),
      (t = e.pending),
      t !== null &&
        ((a = t.next),
        a === t ? (e.pending = null) : ((a = a.next), (t.next = a), zg(e, a)))
  }
  function Ts(e, t, a) {
    var o = e.pending
    if (((e.pending = null), o !== null)) {
      o = o.next
      do (t.status = 'rejected'), (t.reason = a), jg(t), (t = t.next)
      while (t !== o)
    }
    e.action = null
  }
  function jg(e) {
    e = e.listeners
    for (var t = 0; t < e.length; t++) (0, e[t])()
  }
  function Dg(e, t) {
    return t
  }
  function Hg(e, t) {
    if (nt) {
      var a = xt.formState
      if (a !== null) {
        e: {
          var o = Ue
          if (nt) {
            if (Lt) {
              t: {
                for (var c = Lt, f = za; c.nodeType !== 8; ) {
                  if (!f) {
                    c = null
                    break t
                  }
                  if (((c = wa(c.nextSibling)), c === null)) {
                    c = null
                    break t
                  }
                }
                ;(f = c.data), (c = f === 'F!' || f === 'F' ? c : null)
              }
              if (c) {
                ;(Lt = wa(c.nextSibling)), (o = c.data === 'F!')
                break e
              }
            }
            ei(o)
          }
          o = !1
        }
        o && (t = a[0])
      }
    }
    return (
      (a = Mn()),
      (a.memoizedState = a.baseState = t),
      (o = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Dg,
        lastRenderedState: t,
      }),
      (a.queue = o),
      (a = th.bind(null, Ue, o)),
      (o.dispatch = a),
      (o = Os(!1)),
      (f = zs.bind(null, Ue, !1, o.queue)),
      (o = Mn()),
      (c = { state: t, dispatch: null, action: e, pending: null }),
      (o.queue = c),
      (a = j1.bind(null, Ue, c, f, a)),
      (c.dispatch = a),
      (o.memoizedState = e),
      [t, a, !1]
    )
  }
  function Bg(e) {
    var t = Zt()
    return Lg(t, ht, e)
  }
  function Lg(e, t, a) {
    if (
      ((t = xs(e, t, Dg)[0]),
      (e = vu(Ja)[0]),
      typeof t == 'object' && t !== null && typeof t.then == 'function')
    )
      try {
        var o = Pl(t)
      } catch (y) {
        throw y === Ll ? ou : y
      }
    else o = t
    t = Zt()
    var c = t.queue,
      f = c.dispatch
    return (
      a !== t.memoizedState &&
        ((Ue.flags |= 2048), Vi(9, gu(), D1.bind(null, c, a), null)),
      [o, f, e]
    )
  }
  function D1(e, t) {
    e.action = t
  }
  function Vg(e) {
    var t = Zt(),
      a = ht
    if (a !== null) return Lg(t, a, e)
    Zt(), (t = t.memoizedState), (a = Zt())
    var o = a.queue.dispatch
    return (a.memoizedState = e), [t, o, !1]
  }
  function Vi(e, t, a, o) {
    return (
      (e = { tag: e, create: a, deps: o, inst: t, next: null }),
      (t = Ue.updateQueue),
      t === null && ((t = Cs()), (Ue.updateQueue = t)),
      (a = t.lastEffect),
      a === null
        ? (t.lastEffect = e.next = e)
        : ((o = a.next), (a.next = e), (e.next = o), (t.lastEffect = e)),
      e
    )
  }
  function gu() {
    return { destroy: void 0, resource: void 0 }
  }
  function Ug() {
    return Zt().memoizedState
  }
  function hu(e, t, a, o) {
    var c = Mn()
    ;(o = o === void 0 ? null : o),
      (Ue.flags |= e),
      (c.memoizedState = Vi(1 | t, gu(), a, o))
  }
  function Xl(e, t, a, o) {
    var c = Zt()
    o = o === void 0 ? null : o
    var f = c.memoizedState.inst
    ht !== null && o !== null && ms(o, ht.memoizedState.deps)
      ? (c.memoizedState = Vi(t, f, a, o))
      : ((Ue.flags |= e), (c.memoizedState = Vi(1 | t, f, a, o)))
  }
  function Fg(e, t) {
    hu(8390656, 8, e, t)
  }
  function qg(e, t) {
    Xl(2048, 8, e, t)
  }
  function Gg(e, t) {
    return Xl(4, 2, e, t)
  }
  function Pg(e, t) {
    return Xl(4, 4, e, t)
  }
  function Xg(e, t) {
    if (typeof t == 'function') {
      e = e()
      var a = t(e)
      return function () {
        typeof a == 'function' ? a() : t(null)
      }
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null
        }
      )
  }
  function Yg(e, t, a) {
    ;(a = a != null ? a.concat([e]) : null), Xl(4, 4, Xg.bind(null, t, e), a)
  }
  function Rs() {}
  function kg(e, t) {
    var a = Zt()
    t = t === void 0 ? null : t
    var o = a.memoizedState
    return t !== null && ms(t, o[1]) ? o[0] : ((a.memoizedState = [e, t]), e)
  }
  function Qg(e, t) {
    var a = Zt()
    t = t === void 0 ? null : t
    var o = a.memoizedState
    if (t !== null && ms(t, o[1])) return o[0]
    if (((o = e()), ri)) {
      Et(!0)
      try {
        e()
      } finally {
        Et(!1)
      }
    }
    return (a.memoizedState = [o, t]), o
  }
  function As(e, t, a) {
    return a === void 0 || (yr & 1073741824) !== 0
      ? (e.memoizedState = t)
      : ((e.memoizedState = a), (e = Ih()), (Ue.lanes |= e), (Or |= e), a)
  }
  function Zg(e, t, a, o) {
    return Vn(a, t)
      ? a
      : Hi.current !== null
        ? ((e = As(e, a, o)), Vn(e, t) || (ln = !0), e)
        : (yr & 42) === 0
          ? ((ln = !0), (e.memoizedState = a))
          : ((e = Ih()), (Ue.lanes |= e), (Or |= e), t)
  }
  function Kg(e, t, a, o, c) {
    var f = L.p
    L.p = f !== 0 && 8 > f ? f : 8
    var y = $.T,
      E = {}
    ;($.T = E), zs(e, !1, t, a)
    try {
      var z = c(),
        F = $.S
      if (
        (F !== null && F(E, z),
        z !== null && typeof z == 'object' && typeof z.then == 'function')
      ) {
        var re = z1(z, o)
        Yl(e, t, re, Pn(e))
      } else Yl(e, t, o, Pn(e))
    } catch (le) {
      Yl(e, t, { then: function () {}, status: 'rejected', reason: le }, Pn())
    } finally {
      ;(L.p = f), ($.T = y)
    }
  }
  function H1() {}
  function Ms(e, t, a, o) {
    if (e.tag !== 5) throw Error(l(476))
    var c = Ig(e).queue
    Kg(
      e,
      c,
      t,
      Z,
      a === null
        ? H1
        : function () {
            return Wg(e), a(o)
          }
    )
  }
  function Ig(e) {
    var t = e.memoizedState
    if (t !== null) return t
    t = {
      memoizedState: Z,
      baseState: Z,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ja,
        lastRenderedState: Z,
      },
      next: null,
    }
    var a = {}
    return (
      (t.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ja,
          lastRenderedState: a,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    )
  }
  function Wg(e) {
    var t = Ig(e).next.queue
    Yl(e, t, {}, Pn())
  }
  function _s() {
    return hn(so)
  }
  function Jg() {
    return Zt().memoizedState
  }
  function eh() {
    return Zt().memoizedState
  }
  function B1(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = Pn()
          e = mr(a)
          var o = pr(t, e, a)
          o !== null && (Xn(o, t, a), Ul(o, t, a)),
            (t = { cache: ls() }),
            (e.payload = t)
          return
      }
      t = t.return
    }
  }
  function L1(e, t, a) {
    var o = Pn()
    ;(a = {
      lane: o,
      revertLane: 0,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      mu(e)
        ? nh(t, a)
        : ((a = Kc(e, t, a, o)), a !== null && (Xn(a, e, o), ah(a, t, o)))
  }
  function th(e, t, a) {
    var o = Pn()
    Yl(e, t, a, o)
  }
  function Yl(e, t, a, o) {
    var c = {
      lane: o,
      revertLane: 0,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }
    if (mu(e)) nh(t, c)
    else {
      var f = e.alternate
      if (
        e.lanes === 0 &&
        (f === null || f.lanes === 0) &&
        ((f = t.lastRenderedReducer), f !== null)
      )
        try {
          var y = t.lastRenderedState,
            E = f(y, a)
          if (((c.hasEagerState = !0), (c.eagerState = E), Vn(E, y)))
            return Jo(e, t, c, 0), xt === null && Wo(), !1
        } catch {
        } finally {
        }
      if (((a = Kc(e, t, c, o)), a !== null))
        return Xn(a, e, o), ah(a, t, o), !0
    }
    return !1
  }
  function zs(e, t, a, o) {
    if (
      ((o = {
        lane: 2,
        revertLane: sf(),
        action: o,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      mu(e))
    ) {
      if (t) throw Error(l(479))
    } else (t = Kc(e, a, o, 2)), t !== null && Xn(t, e, 2)
  }
  function mu(e) {
    var t = e.alternate
    return e === Ue || (t !== null && t === Ue)
  }
  function nh(e, t) {
    Bi = su = !0
    var a = e.pending
    a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
      (e.pending = t)
  }
  function ah(e, t, a) {
    if ((a & 4194048) !== 0) {
      var o = t.lanes
      ;(o &= e.pendingLanes), (a |= o), (t.lanes = a), jn(e, a)
    }
  }
  var pu = {
      readContext: hn,
      use: du,
      useCallback: Ft,
      useContext: Ft,
      useEffect: Ft,
      useImperativeHandle: Ft,
      useLayoutEffect: Ft,
      useInsertionEffect: Ft,
      useMemo: Ft,
      useReducer: Ft,
      useRef: Ft,
      useState: Ft,
      useDebugValue: Ft,
      useDeferredValue: Ft,
      useTransition: Ft,
      useSyncExternalStore: Ft,
      useId: Ft,
      useHostTransitionStatus: Ft,
      useFormState: Ft,
      useActionState: Ft,
      useOptimistic: Ft,
      useMemoCache: Ft,
      useCacheRefresh: Ft,
    },
    rh = {
      readContext: hn,
      use: du,
      useCallback: function (e, t) {
        return (Mn().memoizedState = [e, t === void 0 ? null : t]), e
      },
      useContext: hn,
      useEffect: Fg,
      useImperativeHandle: function (e, t, a) {
        ;(a = a != null ? a.concat([e]) : null),
          hu(4194308, 4, Xg.bind(null, t, e), a)
      },
      useLayoutEffect: function (e, t) {
        return hu(4194308, 4, e, t)
      },
      useInsertionEffect: function (e, t) {
        hu(4, 2, e, t)
      },
      useMemo: function (e, t) {
        var a = Mn()
        t = t === void 0 ? null : t
        var o = e()
        if (ri) {
          Et(!0)
          try {
            e()
          } finally {
            Et(!1)
          }
        }
        return (a.memoizedState = [o, t]), o
      },
      useReducer: function (e, t, a) {
        var o = Mn()
        if (a !== void 0) {
          var c = a(t)
          if (ri) {
            Et(!0)
            try {
              a(t)
            } finally {
              Et(!1)
            }
          }
        } else c = t
        return (
          (o.memoizedState = o.baseState = c),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: c,
          }),
          (o.queue = e),
          (e = e.dispatch = L1.bind(null, Ue, e)),
          [o.memoizedState, e]
        )
      },
      useRef: function (e) {
        var t = Mn()
        return (e = { current: e }), (t.memoizedState = e)
      },
      useState: function (e) {
        e = Os(e)
        var t = e.queue,
          a = th.bind(null, Ue, t)
        return (t.dispatch = a), [e.memoizedState, a]
      },
      useDebugValue: Rs,
      useDeferredValue: function (e, t) {
        var a = Mn()
        return As(a, e, t)
      },
      useTransition: function () {
        var e = Os(!1)
        return (
          (e = Kg.bind(null, Ue, e.queue, !0, !1)),
          (Mn().memoizedState = e),
          [!1, e]
        )
      },
      useSyncExternalStore: function (e, t, a) {
        var o = Ue,
          c = Mn()
        if (nt) {
          if (a === void 0) throw Error(l(407))
          a = a()
        } else {
          if (((a = t()), xt === null)) throw Error(l(349))
          ;(Ie & 124) !== 0 || Og(o, t, a)
        }
        c.memoizedState = a
        var f = { value: a, getSnapshot: t }
        return (
          (c.queue = f),
          Fg(Rg.bind(null, o, f, e), [e]),
          (o.flags |= 2048),
          Vi(9, gu(), Tg.bind(null, o, f, a, t), null),
          a
        )
      },
      useId: function () {
        var e = Mn(),
          t = xt.identifierPrefix
        if (nt) {
          var a = Ka,
            o = Za
          ;(a = (o & ~(1 << (32 - st(o) - 1))).toString(32) + a),
            (t = '«' + t + 'R' + a),
            (a = fu++),
            0 < a && (t += 'H' + a.toString(32)),
            (t += '»')
        } else (a = $1++), (t = '«' + t + 'r' + a.toString(32) + '»')
        return (e.memoizedState = t)
      },
      useHostTransitionStatus: _s,
      useFormState: Hg,
      useActionState: Hg,
      useOptimistic: function (e) {
        var t = Mn()
        t.memoizedState = t.baseState = e
        var a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        }
        return (
          (t.queue = a),
          (t = zs.bind(null, Ue, !0, a)),
          (a.dispatch = t),
          [e, t]
        )
      },
      useMemoCache: Es,
      useCacheRefresh: function () {
        return (Mn().memoizedState = B1.bind(null, Ue))
      },
    },
    ih = {
      readContext: hn,
      use: du,
      useCallback: kg,
      useContext: hn,
      useEffect: qg,
      useImperativeHandle: Yg,
      useInsertionEffect: Gg,
      useLayoutEffect: Pg,
      useMemo: Qg,
      useReducer: vu,
      useRef: Ug,
      useState: function () {
        return vu(Ja)
      },
      useDebugValue: Rs,
      useDeferredValue: function (e, t) {
        var a = Zt()
        return Zg(a, ht.memoizedState, e, t)
      },
      useTransition: function () {
        var e = vu(Ja)[0],
          t = Zt().memoizedState
        return [typeof e == 'boolean' ? e : Pl(e), t]
      },
      useSyncExternalStore: wg,
      useId: Jg,
      useHostTransitionStatus: _s,
      useFormState: Bg,
      useActionState: Bg,
      useOptimistic: function (e, t) {
        var a = Zt()
        return _g(a, ht, e, t)
      },
      useMemoCache: Es,
      useCacheRefresh: eh,
    },
    V1 = {
      readContext: hn,
      use: du,
      useCallback: kg,
      useContext: hn,
      useEffect: qg,
      useImperativeHandle: Yg,
      useInsertionEffect: Gg,
      useLayoutEffect: Pg,
      useMemo: Qg,
      useReducer: ws,
      useRef: Ug,
      useState: function () {
        return ws(Ja)
      },
      useDebugValue: Rs,
      useDeferredValue: function (e, t) {
        var a = Zt()
        return ht === null ? As(a, e, t) : Zg(a, ht.memoizedState, e, t)
      },
      useTransition: function () {
        var e = ws(Ja)[0],
          t = Zt().memoizedState
        return [typeof e == 'boolean' ? e : Pl(e), t]
      },
      useSyncExternalStore: wg,
      useId: Jg,
      useHostTransitionStatus: _s,
      useFormState: Vg,
      useActionState: Vg,
      useOptimistic: function (e, t) {
        var a = Zt()
        return ht !== null
          ? _g(a, ht, e, t)
          : ((a.baseState = e), [e, a.queue.dispatch])
      },
      useMemoCache: Es,
      useCacheRefresh: eh,
    },
    Ui = null,
    kl = 0
  function yu(e) {
    var t = kl
    return (kl += 1), Ui === null && (Ui = []), mg(Ui, e, t)
  }
  function Ql(e, t) {
    ;(t = t.props.ref), (e.ref = t !== void 0 ? t : null)
  }
  function bu(e, t) {
    throw t.$$typeof === S
      ? Error(l(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          l(
            31,
            e === '[object Object]'
              ? 'object with keys {' + Object.keys(t).join(', ') + '}'
              : e
          )
        ))
  }
  function lh(e) {
    var t = e._init
    return t(e._payload)
  }
  function oh(e) {
    function t(B, D) {
      if (e) {
        var U = B.deletions
        U === null ? ((B.deletions = [D]), (B.flags |= 16)) : U.push(D)
      }
    }
    function a(B, D) {
      if (!e) return null
      for (; D !== null; ) t(B, D), (D = D.sibling)
      return null
    }
    function o(B) {
      for (var D = new Map(); B !== null; )
        B.key !== null ? D.set(B.key, B) : D.set(B.index, B), (B = B.sibling)
      return D
    }
    function c(B, D) {
      return (B = Qa(B, D)), (B.index = 0), (B.sibling = null), B
    }
    function f(B, D, U) {
      return (
        (B.index = U),
        e
          ? ((U = B.alternate),
            U !== null
              ? ((U = U.index), U < D ? ((B.flags |= 67108866), D) : U)
              : ((B.flags |= 67108866), D))
          : ((B.flags |= 1048576), D)
      )
    }
    function y(B) {
      return e && B.alternate === null && (B.flags |= 67108866), B
    }
    function E(B, D, U, ie) {
      return D === null || D.tag !== 6
        ? ((D = Wc(U, B.mode, ie)), (D.return = B), D)
        : ((D = c(D, U)), (D.return = B), D)
    }
    function z(B, D, U, ie) {
      var ge = U.type
      return ge === x
        ? re(B, D, U.props.children, ie, U.key)
        : D !== null &&
            (D.elementType === ge ||
              (typeof ge == 'object' &&
                ge !== null &&
                ge.$$typeof === G &&
                lh(ge) === D.type))
          ? ((D = c(D, U.props)), Ql(D, U), (D.return = B), D)
          : ((D = tu(U.type, U.key, U.props, null, B.mode, ie)),
            Ql(D, U),
            (D.return = B),
            D)
    }
    function F(B, D, U, ie) {
      return D === null ||
        D.tag !== 4 ||
        D.stateNode.containerInfo !== U.containerInfo ||
        D.stateNode.implementation !== U.implementation
        ? ((D = Jc(U, B.mode, ie)), (D.return = B), D)
        : ((D = c(D, U.children || [])), (D.return = B), D)
    }
    function re(B, D, U, ie, ge) {
      return D === null || D.tag !== 7
        ? ((D = Kr(U, B.mode, ie, ge)), (D.return = B), D)
        : ((D = c(D, U)), (D.return = B), D)
    }
    function le(B, D, U) {
      if (
        (typeof D == 'string' && D !== '') ||
        typeof D == 'number' ||
        typeof D == 'bigint'
      )
        return (D = Wc('' + D, B.mode, U)), (D.return = B), D
      if (typeof D == 'object' && D !== null) {
        switch (D.$$typeof) {
          case b:
            return (
              (U = tu(D.type, D.key, D.props, null, B.mode, U)),
              Ql(U, D),
              (U.return = B),
              U
            )
          case w:
            return (D = Jc(D, B.mode, U)), (D.return = B), D
          case G:
            var ie = D._init
            return (D = ie(D._payload)), le(B, D, U)
        }
        if (ne(D) || W(D))
          return (D = Kr(D, B.mode, U, null)), (D.return = B), D
        if (typeof D.then == 'function') return le(B, yu(D), U)
        if (D.$$typeof === N) return le(B, iu(B, D), U)
        bu(B, D)
      }
      return null
    }
    function X(B, D, U, ie) {
      var ge = D !== null ? D.key : null
      if (
        (typeof U == 'string' && U !== '') ||
        typeof U == 'number' ||
        typeof U == 'bigint'
      )
        return ge !== null ? null : E(B, D, '' + U, ie)
      if (typeof U == 'object' && U !== null) {
        switch (U.$$typeof) {
          case b:
            return U.key === ge ? z(B, D, U, ie) : null
          case w:
            return U.key === ge ? F(B, D, U, ie) : null
          case G:
            return (ge = U._init), (U = ge(U._payload)), X(B, D, U, ie)
        }
        if (ne(U) || W(U)) return ge !== null ? null : re(B, D, U, ie, null)
        if (typeof U.then == 'function') return X(B, D, yu(U), ie)
        if (U.$$typeof === N) return X(B, D, iu(B, U), ie)
        bu(B, U)
      }
      return null
    }
    function Q(B, D, U, ie, ge) {
      if (
        (typeof ie == 'string' && ie !== '') ||
        typeof ie == 'number' ||
        typeof ie == 'bigint'
      )
        return (B = B.get(U) || null), E(D, B, '' + ie, ge)
      if (typeof ie == 'object' && ie !== null) {
        switch (ie.$$typeof) {
          case b:
            return (
              (B = B.get(ie.key === null ? U : ie.key) || null), z(D, B, ie, ge)
            )
          case w:
            return (
              (B = B.get(ie.key === null ? U : ie.key) || null), F(D, B, ie, ge)
            )
          case G:
            var Ge = ie._init
            return (ie = Ge(ie._payload)), Q(B, D, U, ie, ge)
        }
        if (ne(ie) || W(ie))
          return (B = B.get(U) || null), re(D, B, ie, ge, null)
        if (typeof ie.then == 'function') return Q(B, D, U, yu(ie), ge)
        if (ie.$$typeof === N) return Q(B, D, U, iu(D, ie), ge)
        bu(D, ie)
      }
      return null
    }
    function Ae(B, D, U, ie) {
      for (
        var ge = null, Ge = null, me = D, Te = (D = 0), un = null;
        me !== null && Te < U.length;
        Te++
      ) {
        me.index > Te ? ((un = me), (me = null)) : (un = me.sibling)
        var Je = X(B, me, U[Te], ie)
        if (Je === null) {
          me === null && (me = un)
          break
        }
        e && me && Je.alternate === null && t(B, me),
          (D = f(Je, D, Te)),
          Ge === null ? (ge = Je) : (Ge.sibling = Je),
          (Ge = Je),
          (me = un)
      }
      if (Te === U.length) return a(B, me), nt && Wr(B, Te), ge
      if (me === null) {
        for (; Te < U.length; Te++)
          (me = le(B, U[Te], ie)),
            me !== null &&
              ((D = f(me, D, Te)),
              Ge === null ? (ge = me) : (Ge.sibling = me),
              (Ge = me))
        return nt && Wr(B, Te), ge
      }
      for (me = o(me); Te < U.length; Te++)
        (un = Q(me, B, Te, U[Te], ie)),
          un !== null &&
            (e &&
              un.alternate !== null &&
              me.delete(un.key === null ? Te : un.key),
            (D = f(un, D, Te)),
            Ge === null ? (ge = un) : (Ge.sibling = un),
            (Ge = un))
      return (
        e &&
          me.forEach(function (jr) {
            return t(B, jr)
          }),
        nt && Wr(B, Te),
        ge
      )
    }
    function we(B, D, U, ie) {
      if (U == null) throw Error(l(151))
      for (
        var ge = null,
          Ge = null,
          me = D,
          Te = (D = 0),
          un = null,
          Je = U.next();
        me !== null && !Je.done;
        Te++, Je = U.next()
      ) {
        me.index > Te ? ((un = me), (me = null)) : (un = me.sibling)
        var jr = X(B, me, Je.value, ie)
        if (jr === null) {
          me === null && (me = un)
          break
        }
        e && me && jr.alternate === null && t(B, me),
          (D = f(jr, D, Te)),
          Ge === null ? (ge = jr) : (Ge.sibling = jr),
          (Ge = jr),
          (me = un)
      }
      if (Je.done) return a(B, me), nt && Wr(B, Te), ge
      if (me === null) {
        for (; !Je.done; Te++, Je = U.next())
          (Je = le(B, Je.value, ie)),
            Je !== null &&
              ((D = f(Je, D, Te)),
              Ge === null ? (ge = Je) : (Ge.sibling = Je),
              (Ge = Je))
        return nt && Wr(B, Te), ge
      }
      for (me = o(me); !Je.done; Te++, Je = U.next())
        (Je = Q(me, B, Te, Je.value, ie)),
          Je !== null &&
            (e &&
              Je.alternate !== null &&
              me.delete(Je.key === null ? Te : Je.key),
            (D = f(Je, D, Te)),
            Ge === null ? (ge = Je) : (Ge.sibling = Je),
            (Ge = Je))
      return (
        e &&
          me.forEach(function (US) {
            return t(B, US)
          }),
        nt && Wr(B, Te),
        ge
      )
    }
    function pt(B, D, U, ie) {
      if (
        (typeof U == 'object' &&
          U !== null &&
          U.type === x &&
          U.key === null &&
          (U = U.props.children),
        typeof U == 'object' && U !== null)
      ) {
        switch (U.$$typeof) {
          case b:
            e: {
              for (var ge = U.key; D !== null; ) {
                if (D.key === ge) {
                  if (((ge = U.type), ge === x)) {
                    if (D.tag === 7) {
                      a(B, D.sibling),
                        (ie = c(D, U.props.children)),
                        (ie.return = B),
                        (B = ie)
                      break e
                    }
                  } else if (
                    D.elementType === ge ||
                    (typeof ge == 'object' &&
                      ge !== null &&
                      ge.$$typeof === G &&
                      lh(ge) === D.type)
                  ) {
                    a(B, D.sibling),
                      (ie = c(D, U.props)),
                      Ql(ie, U),
                      (ie.return = B),
                      (B = ie)
                    break e
                  }
                  a(B, D)
                  break
                } else t(B, D)
                D = D.sibling
              }
              U.type === x
                ? ((ie = Kr(U.props.children, B.mode, ie, U.key)),
                  (ie.return = B),
                  (B = ie))
                : ((ie = tu(U.type, U.key, U.props, null, B.mode, ie)),
                  Ql(ie, U),
                  (ie.return = B),
                  (B = ie))
            }
            return y(B)
          case w:
            e: {
              for (ge = U.key; D !== null; ) {
                if (D.key === ge)
                  if (
                    D.tag === 4 &&
                    D.stateNode.containerInfo === U.containerInfo &&
                    D.stateNode.implementation === U.implementation
                  ) {
                    a(B, D.sibling),
                      (ie = c(D, U.children || [])),
                      (ie.return = B),
                      (B = ie)
                    break e
                  } else {
                    a(B, D)
                    break
                  }
                else t(B, D)
                D = D.sibling
              }
              ;(ie = Jc(U, B.mode, ie)), (ie.return = B), (B = ie)
            }
            return y(B)
          case G:
            return (ge = U._init), (U = ge(U._payload)), pt(B, D, U, ie)
        }
        if (ne(U)) return Ae(B, D, U, ie)
        if (W(U)) {
          if (((ge = W(U)), typeof ge != 'function')) throw Error(l(150))
          return (U = ge.call(U)), we(B, D, U, ie)
        }
        if (typeof U.then == 'function') return pt(B, D, yu(U), ie)
        if (U.$$typeof === N) return pt(B, D, iu(B, U), ie)
        bu(B, U)
      }
      return (typeof U == 'string' && U !== '') ||
        typeof U == 'number' ||
        typeof U == 'bigint'
        ? ((U = '' + U),
          D !== null && D.tag === 6
            ? (a(B, D.sibling), (ie = c(D, U)), (ie.return = B), (B = ie))
            : (a(B, D), (ie = Wc(U, B.mode, ie)), (ie.return = B), (B = ie)),
          y(B))
        : a(B, D)
    }
    return function (B, D, U, ie) {
      try {
        kl = 0
        var ge = pt(B, D, U, ie)
        return (Ui = null), ge
      } catch (me) {
        if (me === Ll || me === ou) throw me
        var Ge = Un(29, me, null, B.mode)
        return (Ge.lanes = ie), (Ge.return = B), Ge
      } finally {
      }
    }
  }
  var Fi = oh(!0),
    uh = oh(!1),
    ia = q(null),
    $a = null
  function br(e) {
    var t = e.alternate
    J(en, en.current & 1),
      J(ia, e),
      $a === null &&
        (t === null || Hi.current !== null || t.memoizedState !== null) &&
        ($a = e)
  }
  function ch(e) {
    if (e.tag === 22) {
      if ((J(en, en.current), J(ia, e), $a === null)) {
        var t = e.alternate
        t !== null && t.memoizedState !== null && ($a = e)
      }
    } else Sr()
  }
  function Sr() {
    J(en, en.current), J(ia, ia.current)
  }
  function er(e) {
    ee(ia), $a === e && ($a = null), ee(en)
  }
  var en = q(0)
  function Su(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState
        if (
          a !== null &&
          ((a = a.dehydrated), a === null || a.data === '$?' || Ef(a))
        )
          return t
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t
      } else if (t.child !== null) {
        ;(t.child.return = t), (t = t.child)
        continue
      }
      if (t === e) break
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null
        t = t.return
      }
      ;(t.sibling.return = t.return), (t = t.sibling)
    }
    return null
  }
  function $s(e, t, a, o) {
    ;(t = e.memoizedState),
      (a = a(o, t)),
      (a = a == null ? t : m({}, t, a)),
      (e.memoizedState = a),
      e.lanes === 0 && (e.updateQueue.baseState = a)
  }
  var Ns = {
    enqueueSetState: function (e, t, a) {
      e = e._reactInternals
      var o = Pn(),
        c = mr(o)
      ;(c.payload = t),
        a != null && (c.callback = a),
        (t = pr(e, c, o)),
        t !== null && (Xn(t, e, o), Ul(t, e, o))
    },
    enqueueReplaceState: function (e, t, a) {
      e = e._reactInternals
      var o = Pn(),
        c = mr(o)
      ;(c.tag = 1),
        (c.payload = t),
        a != null && (c.callback = a),
        (t = pr(e, c, o)),
        t !== null && (Xn(t, e, o), Ul(t, e, o))
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals
      var a = Pn(),
        o = mr(a)
      ;(o.tag = 2),
        t != null && (o.callback = t),
        (t = pr(e, o, a)),
        t !== null && (Xn(t, e, a), Ul(t, e, a))
    },
  }
  function sh(e, t, a, o, c, f, y) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == 'function'
        ? e.shouldComponentUpdate(o, f, y)
        : t.prototype && t.prototype.isPureReactComponent
          ? !_l(a, o) || !_l(c, f)
          : !0
    )
  }
  function fh(e, t, a, o) {
    ;(e = t.state),
      typeof t.componentWillReceiveProps == 'function' &&
        t.componentWillReceiveProps(a, o),
      typeof t.UNSAFE_componentWillReceiveProps == 'function' &&
        t.UNSAFE_componentWillReceiveProps(a, o),
      t.state !== e && Ns.enqueueReplaceState(t, t.state, null)
  }
  function ii(e, t) {
    var a = t
    if ('ref' in t) {
      a = {}
      for (var o in t) o !== 'ref' && (a[o] = t[o])
    }
    if ((e = e.defaultProps)) {
      a === t && (a = m({}, a))
      for (var c in e) a[c] === void 0 && (a[c] = e[c])
    }
    return a
  }
  var Cu =
    typeof reportError == 'function'
      ? reportError
      : function (e) {
          if (
            typeof window == 'object' &&
            typeof window.ErrorEvent == 'function'
          ) {
            var t = new window.ErrorEvent('error', {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof e == 'object' &&
                e !== null &&
                typeof e.message == 'string'
                  ? String(e.message)
                  : String(e),
              error: e,
            })
            if (!window.dispatchEvent(t)) return
          } else if (
            typeof process == 'object' &&
            typeof process.emit == 'function'
          ) {
            process.emit('uncaughtException', e)
            return
          }
          console.error(e)
        }
  function dh(e) {
    Cu(e)
  }
  function vh(e) {
    console.error(e)
  }
  function gh(e) {
    Cu(e)
  }
  function Eu(e, t) {
    try {
      var a = e.onUncaughtError
      a(t.value, { componentStack: t.stack })
    } catch (o) {
      setTimeout(function () {
        throw o
      })
    }
  }
  function hh(e, t, a) {
    try {
      var o = e.onCaughtError
      o(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      })
    } catch (c) {
      setTimeout(function () {
        throw c
      })
    }
  }
  function js(e, t, a) {
    return (
      (a = mr(a)),
      (a.tag = 3),
      (a.payload = { element: null }),
      (a.callback = function () {
        Eu(e, t)
      }),
      a
    )
  }
  function mh(e) {
    return (e = mr(e)), (e.tag = 3), e
  }
  function ph(e, t, a, o) {
    var c = a.type.getDerivedStateFromError
    if (typeof c == 'function') {
      var f = o.value
      ;(e.payload = function () {
        return c(f)
      }),
        (e.callback = function () {
          hh(t, a, o)
        })
    }
    var y = a.stateNode
    y !== null &&
      typeof y.componentDidCatch == 'function' &&
      (e.callback = function () {
        hh(t, a, o),
          typeof c != 'function' &&
            (Tr === null ? (Tr = new Set([this])) : Tr.add(this))
        var E = o.stack
        this.componentDidCatch(o.value, { componentStack: E !== null ? E : '' })
      })
  }
  function U1(e, t, a, o, c) {
    if (
      ((a.flags |= 32768),
      o !== null && typeof o == 'object' && typeof o.then == 'function')
    ) {
      if (
        ((t = a.alternate),
        t !== null && Dl(t, a, c, !0),
        (a = ia.current),
        a !== null)
      ) {
        switch (a.tag) {
          case 13:
            return (
              $a === null ? rf() : a.alternate === null && Vt === 0 && (Vt = 3),
              (a.flags &= -257),
              (a.flags |= 65536),
              (a.lanes = c),
              o === cs
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null ? (a.updateQueue = new Set([o])) : t.add(o),
                  of(e, o, c)),
              !1
            )
          case 22:
            return (
              (a.flags |= 65536),
              o === cs
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([o]),
                      }),
                      (a.updateQueue = t))
                    : ((a = t.retryQueue),
                      a === null ? (t.retryQueue = new Set([o])) : a.add(o)),
                  of(e, o, c)),
              !1
            )
        }
        throw Error(l(435, a.tag))
      }
      return of(e, o, c), rf(), !1
    }
    if (nt)
      return (
        (t = ia.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = c),
            o !== ns && ((e = Error(l(422), { cause: o })), jl(ta(e, a))))
          : (o !== ns && ((t = Error(l(423), { cause: o })), jl(ta(t, a))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (c &= -c),
            (e.lanes |= c),
            (o = ta(o, a)),
            (c = js(e.stateNode, o, c)),
            ds(e, c),
            Vt !== 4 && (Vt = 2)),
        !1
      )
    var f = Error(l(520), { cause: o })
    if (
      ((f = ta(f, a)),
      to === null ? (to = [f]) : to.push(f),
      Vt !== 4 && (Vt = 2),
      t === null)
    )
      return !0
    ;(o = ta(o, a)), (a = t)
    do {
      switch (a.tag) {
        case 3:
          return (
            (a.flags |= 65536),
            (e = c & -c),
            (a.lanes |= e),
            (e = js(a.stateNode, o, e)),
            ds(a, e),
            !1
          )
        case 1:
          if (
            ((t = a.type),
            (f = a.stateNode),
            (a.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == 'function' ||
                (f !== null &&
                  typeof f.componentDidCatch == 'function' &&
                  (Tr === null || !Tr.has(f)))))
          )
            return (
              (a.flags |= 65536),
              (c &= -c),
              (a.lanes |= c),
              (c = mh(c)),
              ph(c, e, a, o),
              ds(a, c),
              !1
            )
      }
      a = a.return
    } while (a !== null)
    return !1
  }
  var yh = Error(l(461)),
    ln = !1
  function sn(e, t, a, o) {
    t.child = e === null ? uh(t, null, a, o) : Fi(t, e.child, a, o)
  }
  function bh(e, t, a, o, c) {
    a = a.render
    var f = t.ref
    if ('ref' in o) {
      var y = {}
      for (var E in o) E !== 'ref' && (y[E] = o[E])
    } else y = o
    return (
      ni(t),
      (o = ps(e, t, a, y, f, c)),
      (E = ys()),
      e !== null && !ln
        ? (bs(e, t, c), tr(e, t, c))
        : (nt && E && es(t), (t.flags |= 1), sn(e, t, o, c), t.child)
    )
  }
  function Sh(e, t, a, o, c) {
    if (e === null) {
      var f = a.type
      return typeof f == 'function' &&
        !Ic(f) &&
        f.defaultProps === void 0 &&
        a.compare === null
        ? ((t.tag = 15), (t.type = f), Ch(e, t, f, o, c))
        : ((e = tu(a.type, null, o, t, t.mode, c)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e))
    }
    if (((f = e.child), !qs(e, c))) {
      var y = f.memoizedProps
      if (
        ((a = a.compare), (a = a !== null ? a : _l), a(y, o) && e.ref === t.ref)
      )
        return tr(e, t, c)
    }
    return (
      (t.flags |= 1),
      (e = Qa(f, o)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    )
  }
  function Ch(e, t, a, o, c) {
    if (e !== null) {
      var f = e.memoizedProps
      if (_l(f, o) && e.ref === t.ref)
        if (((ln = !1), (t.pendingProps = o = f), qs(e, c)))
          (e.flags & 131072) !== 0 && (ln = !0)
        else return (t.lanes = e.lanes), tr(e, t, c)
    }
    return Ds(e, t, a, o, c)
  }
  function Eh(e, t, a) {
    var o = t.pendingProps,
      c = o.children,
      f = e !== null ? e.memoizedState : null
    if (o.mode === 'hidden') {
      if ((t.flags & 128) !== 0) {
        if (((o = f !== null ? f.baseLanes | a : a), e !== null)) {
          for (c = t.child = e.child, f = 0; c !== null; )
            (f = f | c.lanes | c.childLanes), (c = c.sibling)
          t.childLanes = f & ~o
        } else (t.childLanes = 0), (t.child = null)
        return xh(e, t, o, a)
      }
      if ((a & 536870912) !== 0)
        (t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && lu(t, f !== null ? f.cachePool : null),
          f !== null ? Cg(t, f) : gs(),
          ch(t)
      else
        return (
          (t.lanes = t.childLanes = 536870912),
          xh(e, t, f !== null ? f.baseLanes | a : a, a)
        )
    } else
      f !== null
        ? (lu(t, f.cachePool), Cg(t, f), Sr(), (t.memoizedState = null))
        : (e !== null && lu(t, null), gs(), Sr())
    return sn(e, t, c, a), t.child
  }
  function xh(e, t, a, o) {
    var c = us()
    return (
      (c = c === null ? null : { parent: Jt._currentValue, pool: c }),
      (t.memoizedState = { baseLanes: a, cachePool: c }),
      e !== null && lu(t, null),
      gs(),
      ch(t),
      e !== null && Dl(e, t, o, !0),
      null
    )
  }
  function xu(e, t) {
    var a = t.ref
    if (a === null) e !== null && e.ref !== null && (t.flags |= 4194816)
    else {
      if (typeof a != 'function' && typeof a != 'object') throw Error(l(284))
      ;(e === null || e.ref !== a) && (t.flags |= 4194816)
    }
  }
  function Ds(e, t, a, o, c) {
    return (
      ni(t),
      (a = ps(e, t, a, o, void 0, c)),
      (o = ys()),
      e !== null && !ln
        ? (bs(e, t, c), tr(e, t, c))
        : (nt && o && es(t), (t.flags |= 1), sn(e, t, a, c), t.child)
    )
  }
  function wh(e, t, a, o, c, f) {
    return (
      ni(t),
      (t.updateQueue = null),
      (a = xg(t, o, a, c)),
      Eg(e),
      (o = ys()),
      e !== null && !ln
        ? (bs(e, t, f), tr(e, t, f))
        : (nt && o && es(t), (t.flags |= 1), sn(e, t, a, f), t.child)
    )
  }
  function Oh(e, t, a, o, c) {
    if ((ni(t), t.stateNode === null)) {
      var f = zi,
        y = a.contextType
      typeof y == 'object' && y !== null && (f = hn(y)),
        (f = new a(o, f)),
        (t.memoizedState =
          f.state !== null && f.state !== void 0 ? f.state : null),
        (f.updater = Ns),
        (t.stateNode = f),
        (f._reactInternals = t),
        (f = t.stateNode),
        (f.props = o),
        (f.state = t.memoizedState),
        (f.refs = {}),
        ss(t),
        (y = a.contextType),
        (f.context = typeof y == 'object' && y !== null ? hn(y) : zi),
        (f.state = t.memoizedState),
        (y = a.getDerivedStateFromProps),
        typeof y == 'function' && ($s(t, a, y, o), (f.state = t.memoizedState)),
        typeof a.getDerivedStateFromProps == 'function' ||
          typeof f.getSnapshotBeforeUpdate == 'function' ||
          (typeof f.UNSAFE_componentWillMount != 'function' &&
            typeof f.componentWillMount != 'function') ||
          ((y = f.state),
          typeof f.componentWillMount == 'function' && f.componentWillMount(),
          typeof f.UNSAFE_componentWillMount == 'function' &&
            f.UNSAFE_componentWillMount(),
          y !== f.state && Ns.enqueueReplaceState(f, f.state, null),
          ql(t, o, f, c),
          Fl(),
          (f.state = t.memoizedState)),
        typeof f.componentDidMount == 'function' && (t.flags |= 4194308),
        (o = !0)
    } else if (e === null) {
      f = t.stateNode
      var E = t.memoizedProps,
        z = ii(a, E)
      f.props = z
      var F = f.context,
        re = a.contextType
      ;(y = zi), typeof re == 'object' && re !== null && (y = hn(re))
      var le = a.getDerivedStateFromProps
      ;(re =
        typeof le == 'function' ||
        typeof f.getSnapshotBeforeUpdate == 'function'),
        (E = t.pendingProps !== E),
        re ||
          (typeof f.UNSAFE_componentWillReceiveProps != 'function' &&
            typeof f.componentWillReceiveProps != 'function') ||
          ((E || F !== y) && fh(t, f, o, y)),
        (hr = !1)
      var X = t.memoizedState
      ;(f.state = X),
        ql(t, o, f, c),
        Fl(),
        (F = t.memoizedState),
        E || X !== F || hr
          ? (typeof le == 'function' &&
              ($s(t, a, le, o), (F = t.memoizedState)),
            (z = hr || sh(t, a, z, o, X, F, y))
              ? (re ||
                  (typeof f.UNSAFE_componentWillMount != 'function' &&
                    typeof f.componentWillMount != 'function') ||
                  (typeof f.componentWillMount == 'function' &&
                    f.componentWillMount(),
                  typeof f.UNSAFE_componentWillMount == 'function' &&
                    f.UNSAFE_componentWillMount()),
                typeof f.componentDidMount == 'function' &&
                  (t.flags |= 4194308))
              : (typeof f.componentDidMount == 'function' &&
                  (t.flags |= 4194308),
                (t.memoizedProps = o),
                (t.memoizedState = F)),
            (f.props = o),
            (f.state = F),
            (f.context = y),
            (o = z))
          : (typeof f.componentDidMount == 'function' && (t.flags |= 4194308),
            (o = !1))
    } else {
      ;(f = t.stateNode),
        fs(e, t),
        (y = t.memoizedProps),
        (re = ii(a, y)),
        (f.props = re),
        (le = t.pendingProps),
        (X = f.context),
        (F = a.contextType),
        (z = zi),
        typeof F == 'object' && F !== null && (z = hn(F)),
        (E = a.getDerivedStateFromProps),
        (F =
          typeof E == 'function' ||
          typeof f.getSnapshotBeforeUpdate == 'function') ||
          (typeof f.UNSAFE_componentWillReceiveProps != 'function' &&
            typeof f.componentWillReceiveProps != 'function') ||
          ((y !== le || X !== z) && fh(t, f, o, z)),
        (hr = !1),
        (X = t.memoizedState),
        (f.state = X),
        ql(t, o, f, c),
        Fl()
      var Q = t.memoizedState
      y !== le ||
      X !== Q ||
      hr ||
      (e !== null && e.dependencies !== null && ru(e.dependencies))
        ? (typeof E == 'function' && ($s(t, a, E, o), (Q = t.memoizedState)),
          (re =
            hr ||
            sh(t, a, re, o, X, Q, z) ||
            (e !== null && e.dependencies !== null && ru(e.dependencies)))
            ? (F ||
                (typeof f.UNSAFE_componentWillUpdate != 'function' &&
                  typeof f.componentWillUpdate != 'function') ||
                (typeof f.componentWillUpdate == 'function' &&
                  f.componentWillUpdate(o, Q, z),
                typeof f.UNSAFE_componentWillUpdate == 'function' &&
                  f.UNSAFE_componentWillUpdate(o, Q, z)),
              typeof f.componentDidUpdate == 'function' && (t.flags |= 4),
              typeof f.getSnapshotBeforeUpdate == 'function' &&
                (t.flags |= 1024))
            : (typeof f.componentDidUpdate != 'function' ||
                (y === e.memoizedProps && X === e.memoizedState) ||
                (t.flags |= 4),
              typeof f.getSnapshotBeforeUpdate != 'function' ||
                (y === e.memoizedProps && X === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = o),
              (t.memoizedState = Q)),
          (f.props = o),
          (f.state = Q),
          (f.context = z),
          (o = re))
        : (typeof f.componentDidUpdate != 'function' ||
            (y === e.memoizedProps && X === e.memoizedState) ||
            (t.flags |= 4),
          typeof f.getSnapshotBeforeUpdate != 'function' ||
            (y === e.memoizedProps && X === e.memoizedState) ||
            (t.flags |= 1024),
          (o = !1))
    }
    return (
      (f = o),
      xu(e, t),
      (o = (t.flags & 128) !== 0),
      f || o
        ? ((f = t.stateNode),
          (a =
            o && typeof a.getDerivedStateFromError != 'function'
              ? null
              : f.render()),
          (t.flags |= 1),
          e !== null && o
            ? ((t.child = Fi(t, e.child, null, c)),
              (t.child = Fi(t, null, a, c)))
            : sn(e, t, a, c),
          (t.memoizedState = f.state),
          (e = t.child))
        : (e = tr(e, t, c)),
      e
    )
  }
  function Th(e, t, a, o) {
    return Nl(), (t.flags |= 256), sn(e, t, a, o), t.child
  }
  var Hs = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  }
  function Bs(e) {
    return { baseLanes: e, cachePool: vg() }
  }
  function Ls(e, t, a) {
    return (e = e !== null ? e.childLanes & ~a : 0), t && (e |= la), e
  }
  function Rh(e, t, a) {
    var o = t.pendingProps,
      c = !1,
      f = (t.flags & 128) !== 0,
      y
    if (
      ((y = f) ||
        (y =
          e !== null && e.memoizedState === null ? !1 : (en.current & 2) !== 0),
      y && ((c = !0), (t.flags &= -129)),
      (y = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (nt) {
        if ((c ? br(t) : Sr(), nt)) {
          var E = Lt,
            z
          if ((z = E)) {
            e: {
              for (z = E, E = za; z.nodeType !== 8; ) {
                if (!E) {
                  E = null
                  break e
                }
                if (((z = wa(z.nextSibling)), z === null)) {
                  E = null
                  break e
                }
              }
              E = z
            }
            E !== null
              ? ((t.memoizedState = {
                  dehydrated: E,
                  treeContext: Ir !== null ? { id: Za, overflow: Ka } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (z = Un(18, null, null, 0)),
                (z.stateNode = E),
                (z.return = t),
                (t.child = z),
                (xn = t),
                (Lt = null),
                (z = !0))
              : (z = !1)
          }
          z || ei(t)
        }
        if (
          ((E = t.memoizedState),
          E !== null && ((E = E.dehydrated), E !== null))
        )
          return Ef(E) ? (t.lanes = 32) : (t.lanes = 536870912), null
        er(t)
      }
      return (
        (E = o.children),
        (o = o.fallback),
        c
          ? (Sr(),
            (c = t.mode),
            (E = wu({ mode: 'hidden', children: E }, c)),
            (o = Kr(o, c, a, null)),
            (E.return = t),
            (o.return = t),
            (E.sibling = o),
            (t.child = E),
            (c = t.child),
            (c.memoizedState = Bs(a)),
            (c.childLanes = Ls(e, y, a)),
            (t.memoizedState = Hs),
            o)
          : (br(t), Vs(t, E))
      )
    }
    if (
      ((z = e.memoizedState), z !== null && ((E = z.dehydrated), E !== null))
    ) {
      if (f)
        t.flags & 256
          ? (br(t), (t.flags &= -257), (t = Us(e, t, a)))
          : t.memoizedState !== null
            ? (Sr(), (t.child = e.child), (t.flags |= 128), (t = null))
            : (Sr(),
              (c = o.fallback),
              (E = t.mode),
              (o = wu({ mode: 'visible', children: o.children }, E)),
              (c = Kr(c, E, a, null)),
              (c.flags |= 2),
              (o.return = t),
              (c.return = t),
              (o.sibling = c),
              (t.child = o),
              Fi(t, e.child, null, a),
              (o = t.child),
              (o.memoizedState = Bs(a)),
              (o.childLanes = Ls(e, y, a)),
              (t.memoizedState = Hs),
              (t = c))
      else if ((br(t), Ef(E))) {
        if (((y = E.nextSibling && E.nextSibling.dataset), y)) var F = y.dgst
        ;(y = F),
          (o = Error(l(419))),
          (o.stack = ''),
          (o.digest = y),
          jl({ value: o, source: null, stack: null }),
          (t = Us(e, t, a))
      } else if (
        (ln || Dl(e, t, a, !1), (y = (a & e.childLanes) !== 0), ln || y)
      ) {
        if (
          ((y = xt),
          y !== null &&
            ((o = a & -a),
            (o = (o & 42) !== 0 ? 1 : Tt(o)),
            (o = (o & (y.suspendedLanes | a)) !== 0 ? 0 : o),
            o !== 0 && o !== z.retryLane))
        )
          throw ((z.retryLane = o), _i(e, o), Xn(y, e, o), yh)
        E.data === '$?' || rf(), (t = Us(e, t, a))
      } else
        E.data === '$?'
          ? ((t.flags |= 192), (t.child = e.child), (t = null))
          : ((e = z.treeContext),
            (Lt = wa(E.nextSibling)),
            (xn = t),
            (nt = !0),
            (Jr = null),
            (za = !1),
            e !== null &&
              ((aa[ra++] = Za),
              (aa[ra++] = Ka),
              (aa[ra++] = Ir),
              (Za = e.id),
              (Ka = e.overflow),
              (Ir = t)),
            (t = Vs(t, o.children)),
            (t.flags |= 4096))
      return t
    }
    return c
      ? (Sr(),
        (c = o.fallback),
        (E = t.mode),
        (z = e.child),
        (F = z.sibling),
        (o = Qa(z, { mode: 'hidden', children: o.children })),
        (o.subtreeFlags = z.subtreeFlags & 65011712),
        F !== null ? (c = Qa(F, c)) : ((c = Kr(c, E, a, null)), (c.flags |= 2)),
        (c.return = t),
        (o.return = t),
        (o.sibling = c),
        (t.child = o),
        (o = c),
        (c = t.child),
        (E = e.child.memoizedState),
        E === null
          ? (E = Bs(a))
          : ((z = E.cachePool),
            z !== null
              ? ((F = Jt._currentValue),
                (z = z.parent !== F ? { parent: F, pool: F } : z))
              : (z = vg()),
            (E = { baseLanes: E.baseLanes | a, cachePool: z })),
        (c.memoizedState = E),
        (c.childLanes = Ls(e, y, a)),
        (t.memoizedState = Hs),
        o)
      : (br(t),
        (a = e.child),
        (e = a.sibling),
        (a = Qa(a, { mode: 'visible', children: o.children })),
        (a.return = t),
        (a.sibling = null),
        e !== null &&
          ((y = t.deletions),
          y === null ? ((t.deletions = [e]), (t.flags |= 16)) : y.push(e)),
        (t.child = a),
        (t.memoizedState = null),
        a)
  }
  function Vs(e, t) {
    return (
      (t = wu({ mode: 'visible', children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    )
  }
  function wu(e, t) {
    return (
      (e = Un(22, e, null, t)),
      (e.lanes = 0),
      (e.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
      e
    )
  }
  function Us(e, t, a) {
    return (
      Fi(t, e.child, null, a),
      (e = Vs(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    )
  }
  function Ah(e, t, a) {
    e.lanes |= t
    var o = e.alternate
    o !== null && (o.lanes |= t), rs(e.return, t, a)
  }
  function Fs(e, t, a, o, c) {
    var f = e.memoizedState
    f === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: o,
          tail: a,
          tailMode: c,
        })
      : ((f.isBackwards = t),
        (f.rendering = null),
        (f.renderingStartTime = 0),
        (f.last = o),
        (f.tail = a),
        (f.tailMode = c))
  }
  function Mh(e, t, a) {
    var o = t.pendingProps,
      c = o.revealOrder,
      f = o.tail
    if ((sn(e, t, o.children, a), (o = en.current), (o & 2) !== 0))
      (o = (o & 1) | 2), (t.flags |= 128)
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && Ah(e, a, t)
          else if (e.tag === 19) Ah(e, a, t)
          else if (e.child !== null) {
            ;(e.child.return = e), (e = e.child)
            continue
          }
          if (e === t) break e
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e
            e = e.return
          }
          ;(e.sibling.return = e.return), (e = e.sibling)
        }
      o &= 1
    }
    switch ((J(en, o), c)) {
      case 'forwards':
        for (a = t.child, c = null; a !== null; )
          (e = a.alternate),
            e !== null && Su(e) === null && (c = a),
            (a = a.sibling)
        ;(a = c),
          a === null
            ? ((c = t.child), (t.child = null))
            : ((c = a.sibling), (a.sibling = null)),
          Fs(t, !1, c, a, f)
        break
      case 'backwards':
        for (a = null, c = t.child, t.child = null; c !== null; ) {
          if (((e = c.alternate), e !== null && Su(e) === null)) {
            t.child = c
            break
          }
          ;(e = c.sibling), (c.sibling = a), (a = c), (c = e)
        }
        Fs(t, !0, a, null, f)
        break
      case 'together':
        Fs(t, !1, null, null, void 0)
        break
      default:
        t.memoizedState = null
    }
    return t.child
  }
  function tr(e, t, a) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (Or |= t.lanes),
      (a & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((Dl(e, t, a, !1), (a & t.childLanes) === 0)) return null
      } else return null
    if (e !== null && t.child !== e.child) throw Error(l(153))
    if (t.child !== null) {
      for (
        e = t.child, a = Qa(e, e.pendingProps), t.child = a, a.return = t;
        e.sibling !== null;

      )
        (e = e.sibling), (a = a.sibling = Qa(e, e.pendingProps)), (a.return = t)
      a.sibling = null
    }
    return t.child
  }
  function qs(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && ru(e)))
  }
  function F1(e, t, a) {
    switch (t.tag) {
      case 3:
        de(t, t.stateNode.containerInfo), gr(t, Jt, e.memoizedState.cache), Nl()
        break
      case 27:
      case 5:
        Le(t)
        break
      case 4:
        de(t, t.stateNode.containerInfo)
        break
      case 10:
        gr(t, t.type, t.memoizedProps.value)
        break
      case 13:
        var o = t.memoizedState
        if (o !== null)
          return o.dehydrated !== null
            ? (br(t), (t.flags |= 128), null)
            : (a & t.child.childLanes) !== 0
              ? Rh(e, t, a)
              : (br(t), (e = tr(e, t, a)), e !== null ? e.sibling : null)
        br(t)
        break
      case 19:
        var c = (e.flags & 128) !== 0
        if (
          ((o = (a & t.childLanes) !== 0),
          o || (Dl(e, t, a, !1), (o = (a & t.childLanes) !== 0)),
          c)
        ) {
          if (o) return Mh(e, t, a)
          t.flags |= 128
        }
        if (
          ((c = t.memoizedState),
          c !== null &&
            ((c.rendering = null), (c.tail = null), (c.lastEffect = null)),
          J(en, en.current),
          o)
        )
          break
        return null
      case 22:
      case 23:
        return (t.lanes = 0), Eh(e, t, a)
      case 24:
        gr(t, Jt, e.memoizedState.cache)
    }
    return tr(e, t, a)
  }
  function _h(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) ln = !0
      else {
        if (!qs(e, a) && (t.flags & 128) === 0) return (ln = !1), F1(e, t, a)
        ln = (e.flags & 131072) !== 0
      }
    else (ln = !1), nt && (t.flags & 1048576) !== 0 && lg(t, au, t.index)
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          e = t.pendingProps
          var o = t.elementType,
            c = o._init
          if (((o = c(o._payload)), (t.type = o), typeof o == 'function'))
            Ic(o)
              ? ((e = ii(o, e)), (t.tag = 1), (t = Oh(null, t, o, e, a)))
              : ((t.tag = 0), (t = Ds(null, t, o, e, a)))
          else {
            if (o != null) {
              if (((c = o.$$typeof), c === H)) {
                ;(t.tag = 11), (t = bh(null, t, o, e, a))
                break e
              } else if (c === _) {
                ;(t.tag = 14), (t = Sh(null, t, o, e, a))
                break e
              }
            }
            throw ((t = k(o) || o), Error(l(306, t, '')))
          }
        }
        return t
      case 0:
        return Ds(e, t, t.type, t.pendingProps, a)
      case 1:
        return (o = t.type), (c = ii(o, t.pendingProps)), Oh(e, t, o, c, a)
      case 3:
        e: {
          if ((de(t, t.stateNode.containerInfo), e === null))
            throw Error(l(387))
          o = t.pendingProps
          var f = t.memoizedState
          ;(c = f.element), fs(e, t), ql(t, o, null, a)
          var y = t.memoizedState
          if (
            ((o = y.cache),
            gr(t, Jt, o),
            o !== f.cache && is(t, [Jt], a, !0),
            Fl(),
            (o = y.element),
            f.isDehydrated)
          )
            if (
              ((f = { element: o, isDehydrated: !1, cache: y.cache }),
              (t.updateQueue.baseState = f),
              (t.memoizedState = f),
              t.flags & 256)
            ) {
              t = Th(e, t, o, a)
              break e
            } else if (o !== c) {
              ;(c = ta(Error(l(424)), t)), jl(c), (t = Th(e, t, o, a))
              break e
            } else {
              switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                case 9:
                  e = e.body
                  break
                default:
                  e = e.nodeName === 'HTML' ? e.ownerDocument.body : e
              }
              for (
                Lt = wa(e.firstChild),
                  xn = t,
                  nt = !0,
                  Jr = null,
                  za = !0,
                  a = uh(t, null, o, a),
                  t.child = a;
                a;

              )
                (a.flags = (a.flags & -3) | 4096), (a = a.sibling)
            }
          else {
            if ((Nl(), o === c)) {
              t = tr(e, t, a)
              break e
            }
            sn(e, t, o, a)
          }
          t = t.child
        }
        return t
      case 26:
        return (
          xu(e, t),
          e === null
            ? (a = jm(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = a)
              : nt ||
                ((a = t.type),
                (e = t.pendingProps),
                (o = Lu(ce.current).createElement(a)),
                (o[St] = t),
                (o[Ht] = e),
                dn(o, a, e),
                tt(o),
                (t.stateNode = o))
            : (t.memoizedState = jm(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState
              )),
          null
        )
      case 27:
        return (
          Le(t),
          e === null &&
            nt &&
            ((o = t.stateNode = zm(t.type, t.pendingProps, ce.current)),
            (xn = t),
            (za = !0),
            (c = Lt),
            Mr(t.type) ? ((xf = c), (Lt = wa(o.firstChild))) : (Lt = c)),
          sn(e, t, t.pendingProps.children, a),
          xu(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        )
      case 5:
        return (
          e === null &&
            nt &&
            ((c = o = Lt) &&
              ((o = hS(o, t.type, t.pendingProps, za)),
              o !== null
                ? ((t.stateNode = o),
                  (xn = t),
                  (Lt = wa(o.firstChild)),
                  (za = !1),
                  (c = !0))
                : (c = !1)),
            c || ei(t)),
          Le(t),
          (c = t.type),
          (f = t.pendingProps),
          (y = e !== null ? e.memoizedProps : null),
          (o = f.children),
          bf(c, f) ? (o = null) : y !== null && bf(c, y) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((c = ps(e, t, N1, null, null, a)), (so._currentValue = c)),
          xu(e, t),
          sn(e, t, o, a),
          t.child
        )
      case 6:
        return (
          e === null &&
            nt &&
            ((e = a = Lt) &&
              ((a = mS(a, t.pendingProps, za)),
              a !== null
                ? ((t.stateNode = a), (xn = t), (Lt = null), (e = !0))
                : (e = !1)),
            e || ei(t)),
          null
        )
      case 13:
        return Rh(e, t, a)
      case 4:
        return (
          de(t, t.stateNode.containerInfo),
          (o = t.pendingProps),
          e === null ? (t.child = Fi(t, null, o, a)) : sn(e, t, o, a),
          t.child
        )
      case 11:
        return bh(e, t, t.type, t.pendingProps, a)
      case 7:
        return sn(e, t, t.pendingProps, a), t.child
      case 8:
        return sn(e, t, t.pendingProps.children, a), t.child
      case 12:
        return sn(e, t, t.pendingProps.children, a), t.child
      case 10:
        return (
          (o = t.pendingProps),
          gr(t, t.type, o.value),
          sn(e, t, o.children, a),
          t.child
        )
      case 9:
        return (
          (c = t.type._context),
          (o = t.pendingProps.children),
          ni(t),
          (c = hn(c)),
          (o = o(c)),
          (t.flags |= 1),
          sn(e, t, o, a),
          t.child
        )
      case 14:
        return Sh(e, t, t.type, t.pendingProps, a)
      case 15:
        return Ch(e, t, t.type, t.pendingProps, a)
      case 19:
        return Mh(e, t, a)
      case 31:
        return (
          (o = t.pendingProps),
          (a = t.mode),
          (o = { mode: o.mode, children: o.children }),
          e === null
            ? ((a = wu(o, a)),
              (a.ref = t.ref),
              (t.child = a),
              (a.return = t),
              (t = a))
            : ((a = Qa(e.child, o)),
              (a.ref = t.ref),
              (t.child = a),
              (a.return = t),
              (t = a)),
          t
        )
      case 22:
        return Eh(e, t, a)
      case 24:
        return (
          ni(t),
          (o = hn(Jt)),
          e === null
            ? ((c = us()),
              c === null &&
                ((c = xt),
                (f = ls()),
                (c.pooledCache = f),
                f.refCount++,
                f !== null && (c.pooledCacheLanes |= a),
                (c = f)),
              (t.memoizedState = { parent: o, cache: c }),
              ss(t),
              gr(t, Jt, c))
            : ((e.lanes & a) !== 0 && (fs(e, t), ql(t, null, null, a), Fl()),
              (c = e.memoizedState),
              (f = t.memoizedState),
              c.parent !== o
                ? ((c = { parent: o, cache: o }),
                  (t.memoizedState = c),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = c),
                  gr(t, Jt, o))
                : ((o = f.cache),
                  gr(t, Jt, o),
                  o !== c.cache && is(t, [Jt], a, !0))),
          sn(e, t, t.pendingProps.children, a),
          t.child
        )
      case 29:
        throw t.pendingProps
    }
    throw Error(l(156, t.tag))
  }
  function nr(e) {
    e.flags |= 4
  }
  function zh(e, t) {
    if (t.type !== 'stylesheet' || (t.state.loading & 4) !== 0)
      e.flags &= -16777217
    else if (((e.flags |= 16777216), !Vm(t))) {
      if (
        ((t = ia.current),
        t !== null &&
          ((Ie & 4194048) === Ie
            ? $a !== null
            : ((Ie & 62914560) !== Ie && (Ie & 536870912) === 0) || t !== $a))
      )
        throw ((Vl = cs), gg)
      e.flags |= 8192
    }
  }
  function Ou(e, t) {
    t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? ha() : 536870912), (e.lanes |= t), (Xi |= t))
  }
  function Zl(e, t) {
    if (!nt)
      switch (e.tailMode) {
        case 'hidden':
          t = e.tail
          for (var a = null; t !== null; )
            t.alternate !== null && (a = t), (t = t.sibling)
          a === null ? (e.tail = null) : (a.sibling = null)
          break
        case 'collapsed':
          a = e.tail
          for (var o = null; a !== null; )
            a.alternate !== null && (o = a), (a = a.sibling)
          o === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (o.sibling = null)
      }
  }
  function Nt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      a = 0,
      o = 0
    if (t)
      for (var c = e.child; c !== null; )
        (a |= c.lanes | c.childLanes),
          (o |= c.subtreeFlags & 65011712),
          (o |= c.flags & 65011712),
          (c.return = e),
          (c = c.sibling)
    else
      for (c = e.child; c !== null; )
        (a |= c.lanes | c.childLanes),
          (o |= c.subtreeFlags),
          (o |= c.flags),
          (c.return = e),
          (c = c.sibling)
    return (e.subtreeFlags |= o), (e.childLanes = a), t
  }
  function q1(e, t, a) {
    var o = t.pendingProps
    switch ((ts(t), t.tag)) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Nt(t), null
      case 1:
        return Nt(t), null
      case 3:
        return (
          (a = t.stateNode),
          (o = null),
          e !== null && (o = e.memoizedState.cache),
          t.memoizedState.cache !== o && (t.flags |= 2048),
          Wa(Jt),
          Se(),
          a.pendingContext &&
            ((a.context = a.pendingContext), (a.pendingContext = null)),
          (e === null || e.child === null) &&
            ($l(t)
              ? nr(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), cg())),
          Nt(t),
          null
        )
      case 26:
        return (
          (a = t.memoizedState),
          e === null
            ? (nr(t),
              a !== null ? (Nt(t), zh(t, a)) : (Nt(t), (t.flags &= -16777217)))
            : a
              ? a !== e.memoizedState
                ? (nr(t), Nt(t), zh(t, a))
                : (Nt(t), (t.flags &= -16777217))
              : (e.memoizedProps !== o && nr(t), Nt(t), (t.flags &= -16777217)),
          null
        )
      case 27:
        He(t), (a = ce.current)
        var c = t.type
        if (e !== null && t.stateNode != null) e.memoizedProps !== o && nr(t)
        else {
          if (!o) {
            if (t.stateNode === null) throw Error(l(166))
            return Nt(t), null
          }
          ;(e = I.current),
            $l(t) ? og(t) : ((e = zm(c, o, a)), (t.stateNode = e), nr(t))
        }
        return Nt(t), null
      case 5:
        if ((He(t), (a = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== o && nr(t)
        else {
          if (!o) {
            if (t.stateNode === null) throw Error(l(166))
            return Nt(t), null
          }
          if (((e = I.current), $l(t))) og(t)
          else {
            switch (((c = Lu(ce.current)), e)) {
              case 1:
                e = c.createElementNS('http://www.w3.org/2000/svg', a)
                break
              case 2:
                e = c.createElementNS('http://www.w3.org/1998/Math/MathML', a)
                break
              default:
                switch (a) {
                  case 'svg':
                    e = c.createElementNS('http://www.w3.org/2000/svg', a)
                    break
                  case 'math':
                    e = c.createElementNS(
                      'http://www.w3.org/1998/Math/MathML',
                      a
                    )
                    break
                  case 'script':
                    ;(e = c.createElement('div')),
                      (e.innerHTML = '<script><\/script>'),
                      (e = e.removeChild(e.firstChild))
                    break
                  case 'select':
                    ;(e =
                      typeof o.is == 'string'
                        ? c.createElement('select', { is: o.is })
                        : c.createElement('select')),
                      o.multiple
                        ? (e.multiple = !0)
                        : o.size && (e.size = o.size)
                    break
                  default:
                    e =
                      typeof o.is == 'string'
                        ? c.createElement(a, { is: o.is })
                        : c.createElement(a)
                }
            }
            ;(e[St] = t), (e[Ht] = o)
            e: for (c = t.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6) e.appendChild(c.stateNode)
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                ;(c.child.return = c), (c = c.child)
                continue
              }
              if (c === t) break e
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === t) break e
                c = c.return
              }
              ;(c.sibling.return = c.return), (c = c.sibling)
            }
            t.stateNode = e
            e: switch ((dn(e, a, o), a)) {
              case 'button':
              case 'input':
              case 'select':
              case 'textarea':
                e = !!o.autoFocus
                break e
              case 'img':
                e = !0
                break e
              default:
                e = !1
            }
            e && nr(t)
          }
        }
        return Nt(t), (t.flags &= -16777217), null
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== o && nr(t)
        else {
          if (typeof o != 'string' && t.stateNode === null) throw Error(l(166))
          if (((e = ce.current), $l(t))) {
            if (
              ((e = t.stateNode),
              (a = t.memoizedProps),
              (o = null),
              (c = xn),
              c !== null)
            )
              switch (c.tag) {
                case 27:
                case 5:
                  o = c.memoizedProps
              }
            ;(e[St] = t),
              (e = !!(
                e.nodeValue === a ||
                (o !== null && o.suppressHydrationWarning === !0) ||
                wm(e.nodeValue, a)
              )),
              e || ei(t)
          } else (e = Lu(e).createTextNode(o)), (e[St] = t), (t.stateNode = e)
        }
        return Nt(t), null
      case 13:
        if (
          ((o = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((c = $l(t)), o !== null && o.dehydrated !== null)) {
            if (e === null) {
              if (!c) throw Error(l(318))
              if (
                ((c = t.memoizedState),
                (c = c !== null ? c.dehydrated : null),
                !c)
              )
                throw Error(l(317))
              c[St] = t
            } else
              Nl(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4)
            Nt(t), (c = !1)
          } else
            (c = cg()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = c),
              (c = !0)
          if (!c) return t.flags & 256 ? (er(t), t) : (er(t), null)
        }
        if ((er(t), (t.flags & 128) !== 0)) return (t.lanes = a), t
        if (
          ((a = o !== null), (e = e !== null && e.memoizedState !== null), a)
        ) {
          ;(o = t.child),
            (c = null),
            o.alternate !== null &&
              o.alternate.memoizedState !== null &&
              o.alternate.memoizedState.cachePool !== null &&
              (c = o.alternate.memoizedState.cachePool.pool)
          var f = null
          o.memoizedState !== null &&
            o.memoizedState.cachePool !== null &&
            (f = o.memoizedState.cachePool.pool),
            f !== c && (o.flags |= 2048)
        }
        return (
          a !== e && a && (t.child.flags |= 8192),
          Ou(t, t.updateQueue),
          Nt(t),
          null
        )
      case 4:
        return Se(), e === null && gf(t.stateNode.containerInfo), Nt(t), null
      case 10:
        return Wa(t.type), Nt(t), null
      case 19:
        if ((ee(en), (c = t.memoizedState), c === null)) return Nt(t), null
        if (((o = (t.flags & 128) !== 0), (f = c.rendering), f === null))
          if (o) Zl(c, !1)
          else {
            if (Vt !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((f = Su(e)), f !== null)) {
                  for (
                    t.flags |= 128,
                      Zl(c, !1),
                      e = f.updateQueue,
                      t.updateQueue = e,
                      Ou(t, e),
                      t.subtreeFlags = 0,
                      e = a,
                      a = t.child;
                    a !== null;

                  )
                    ig(a, e), (a = a.sibling)
                  return J(en, (en.current & 1) | 2), t.child
                }
                e = e.sibling
              }
            c.tail !== null &&
              pe() > Au &&
              ((t.flags |= 128), (o = !0), Zl(c, !1), (t.lanes = 4194304))
          }
        else {
          if (!o)
            if (((e = Su(f)), e !== null)) {
              if (
                ((t.flags |= 128),
                (o = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                Ou(t, e),
                Zl(c, !0),
                c.tail === null &&
                  c.tailMode === 'hidden' &&
                  !f.alternate &&
                  !nt)
              )
                return Nt(t), null
            } else
              2 * pe() - c.renderingStartTime > Au &&
                a !== 536870912 &&
                ((t.flags |= 128), (o = !0), Zl(c, !1), (t.lanes = 4194304))
          c.isBackwards
            ? ((f.sibling = t.child), (t.child = f))
            : ((e = c.last),
              e !== null ? (e.sibling = f) : (t.child = f),
              (c.last = f))
        }
        return c.tail !== null
          ? ((t = c.tail),
            (c.rendering = t),
            (c.tail = t.sibling),
            (c.renderingStartTime = pe()),
            (t.sibling = null),
            (e = en.current),
            J(en, o ? (e & 1) | 2 : e & 1),
            t)
          : (Nt(t), null)
      case 22:
      case 23:
        return (
          er(t),
          hs(),
          (o = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== o && (t.flags |= 8192)
            : o && (t.flags |= 8192),
          o
            ? (a & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (Nt(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Nt(t),
          (a = t.updateQueue),
          a !== null && Ou(t, a.retryQueue),
          (a = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          (o = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (o = t.memoizedState.cachePool.pool),
          o !== a && (t.flags |= 2048),
          e !== null && ee(ai),
          null
        )
      case 24:
        return (
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          Wa(Jt),
          Nt(t),
          null
        )
      case 25:
        return null
      case 30:
        return null
    }
    throw Error(l(156, t.tag))
  }
  function G1(e, t) {
    switch ((ts(t), t.tag)) {
      case 1:
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        )
      case 3:
        return (
          Wa(Jt),
          Se(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        )
      case 26:
      case 27:
      case 5:
        return He(t), null
      case 13:
        if (
          (er(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(l(340))
          Nl()
        }
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        )
      case 19:
        return ee(en), null
      case 4:
        return Se(), null
      case 10:
        return Wa(t.type), null
      case 22:
      case 23:
        return (
          er(t),
          hs(),
          e !== null && ee(ai),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        )
      case 24:
        return Wa(Jt), null
      case 25:
        return null
      default:
        return null
    }
  }
  function $h(e, t) {
    switch ((ts(t), t.tag)) {
      case 3:
        Wa(Jt), Se()
        break
      case 26:
      case 27:
      case 5:
        He(t)
        break
      case 4:
        Se()
        break
      case 13:
        er(t)
        break
      case 19:
        ee(en)
        break
      case 10:
        Wa(t.type)
        break
      case 22:
      case 23:
        er(t), hs(), e !== null && ee(ai)
        break
      case 24:
        Wa(Jt)
    }
  }
  function Kl(e, t) {
    try {
      var a = t.updateQueue,
        o = a !== null ? a.lastEffect : null
      if (o !== null) {
        var c = o.next
        a = c
        do {
          if ((a.tag & e) === e) {
            o = void 0
            var f = a.create,
              y = a.inst
            ;(o = f()), (y.destroy = o)
          }
          a = a.next
        } while (a !== c)
      }
    } catch (E) {
      Ct(t, t.return, E)
    }
  }
  function Cr(e, t, a) {
    try {
      var o = t.updateQueue,
        c = o !== null ? o.lastEffect : null
      if (c !== null) {
        var f = c.next
        o = f
        do {
          if ((o.tag & e) === e) {
            var y = o.inst,
              E = y.destroy
            if (E !== void 0) {
              ;(y.destroy = void 0), (c = t)
              var z = a,
                F = E
              try {
                F()
              } catch (re) {
                Ct(c, z, re)
              }
            }
          }
          o = o.next
        } while (o !== f)
      }
    } catch (re) {
      Ct(t, t.return, re)
    }
  }
  function Nh(e) {
    var t = e.updateQueue
    if (t !== null) {
      var a = e.stateNode
      try {
        Sg(t, a)
      } catch (o) {
        Ct(e, e.return, o)
      }
    }
  }
  function jh(e, t, a) {
    ;(a.props = ii(e.type, e.memoizedProps)), (a.state = e.memoizedState)
    try {
      a.componentWillUnmount()
    } catch (o) {
      Ct(e, t, o)
    }
  }
  function Il(e, t) {
    try {
      var a = e.ref
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var o = e.stateNode
            break
          case 30:
            o = e.stateNode
            break
          default:
            o = e.stateNode
        }
        typeof a == 'function' ? (e.refCleanup = a(o)) : (a.current = o)
      }
    } catch (c) {
      Ct(e, t, c)
    }
  }
  function Na(e, t) {
    var a = e.ref,
      o = e.refCleanup
    if (a !== null)
      if (typeof o == 'function')
        try {
          o()
        } catch (c) {
          Ct(e, t, c)
        } finally {
          ;(e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null)
        }
      else if (typeof a == 'function')
        try {
          a(null)
        } catch (c) {
          Ct(e, t, c)
        }
      else a.current = null
  }
  function Dh(e) {
    var t = e.type,
      a = e.memoizedProps,
      o = e.stateNode
    try {
      e: switch (t) {
        case 'button':
        case 'input':
        case 'select':
        case 'textarea':
          a.autoFocus && o.focus()
          break e
        case 'img':
          a.src ? (o.src = a.src) : a.srcSet && (o.srcset = a.srcSet)
      }
    } catch (c) {
      Ct(e, e.return, c)
    }
  }
  function Gs(e, t, a) {
    try {
      var o = e.stateNode
      sS(o, e.type, a, t), (o[Ht] = t)
    } catch (c) {
      Ct(e, e.return, c)
    }
  }
  function Hh(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && Mr(e.type)) ||
      e.tag === 4
    )
  }
  function Ps(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || Hh(e.return)) return null
        e = e.return
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

      ) {
        if (
          (e.tag === 27 && Mr(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e
        ;(e.child.return = e), (e = e.child)
      }
      if (!(e.flags & 2)) return e.stateNode
    }
  }
  function Xs(e, t, a) {
    var o = e.tag
    if (o === 5 || o === 6)
      (e = e.stateNode),
        t
          ? (a.nodeType === 9
              ? a.body
              : a.nodeName === 'HTML'
                ? a.ownerDocument.body
                : a
            ).insertBefore(e, t)
          : ((t =
              a.nodeType === 9
                ? a.body
                : a.nodeName === 'HTML'
                  ? a.ownerDocument.body
                  : a),
            t.appendChild(e),
            (a = a._reactRootContainer),
            a != null || t.onclick !== null || (t.onclick = Bu))
    else if (
      o !== 4 &&
      (o === 27 && Mr(e.type) && ((a = e.stateNode), (t = null)),
      (e = e.child),
      e !== null)
    )
      for (Xs(e, t, a), e = e.sibling; e !== null; )
        Xs(e, t, a), (e = e.sibling)
  }
  function Tu(e, t, a) {
    var o = e.tag
    if (o === 5 || o === 6)
      (e = e.stateNode), t ? a.insertBefore(e, t) : a.appendChild(e)
    else if (
      o !== 4 &&
      (o === 27 && Mr(e.type) && (a = e.stateNode), (e = e.child), e !== null)
    )
      for (Tu(e, t, a), e = e.sibling; e !== null; )
        Tu(e, t, a), (e = e.sibling)
  }
  function Bh(e) {
    var t = e.stateNode,
      a = e.memoizedProps
    try {
      for (var o = e.type, c = t.attributes; c.length; )
        t.removeAttributeNode(c[0])
      dn(t, o, a), (t[St] = e), (t[Ht] = a)
    } catch (f) {
      Ct(e, e.return, f)
    }
  }
  var ar = !1,
    qt = !1,
    Ys = !1,
    Lh = typeof WeakSet == 'function' ? WeakSet : Set,
    on = null
  function P1(e, t) {
    if (((e = e.containerInfo), (pf = Pu), (e = Zv(e)), Pc(e))) {
      if ('selectionStart' in e)
        var a = { start: e.selectionStart, end: e.selectionEnd }
      else
        e: {
          a = ((a = e.ownerDocument) && a.defaultView) || window
          var o = a.getSelection && a.getSelection()
          if (o && o.rangeCount !== 0) {
            a = o.anchorNode
            var c = o.anchorOffset,
              f = o.focusNode
            o = o.focusOffset
            try {
              a.nodeType, f.nodeType
            } catch {
              a = null
              break e
            }
            var y = 0,
              E = -1,
              z = -1,
              F = 0,
              re = 0,
              le = e,
              X = null
            t: for (;;) {
              for (
                var Q;
                le !== a || (c !== 0 && le.nodeType !== 3) || (E = y + c),
                  le !== f || (o !== 0 && le.nodeType !== 3) || (z = y + o),
                  le.nodeType === 3 && (y += le.nodeValue.length),
                  (Q = le.firstChild) !== null;

              )
                (X = le), (le = Q)
              for (;;) {
                if (le === e) break t
                if (
                  (X === a && ++F === c && (E = y),
                  X === f && ++re === o && (z = y),
                  (Q = le.nextSibling) !== null)
                )
                  break
                ;(le = X), (X = le.parentNode)
              }
              le = Q
            }
            a = E === -1 || z === -1 ? null : { start: E, end: z }
          } else a = null
        }
      a = a || { start: 0, end: 0 }
    } else a = null
    for (
      yf = { focusedElem: e, selectionRange: a }, Pu = !1, on = t;
      on !== null;

    )
      if (
        ((t = on), (e = t.child), (t.subtreeFlags & 1024) !== 0 && e !== null)
      )
        (e.return = t), (on = e)
      else
        for (; on !== null; ) {
          switch (((t = on), (f = t.alternate), (e = t.flags), t.tag)) {
            case 0:
              break
            case 11:
            case 15:
              break
            case 1:
              if ((e & 1024) !== 0 && f !== null) {
                ;(e = void 0),
                  (a = t),
                  (c = f.memoizedProps),
                  (f = f.memoizedState),
                  (o = a.stateNode)
                try {
                  var Ae = ii(a.type, c, a.elementType === a.type)
                  ;(e = o.getSnapshotBeforeUpdate(Ae, f)),
                    (o.__reactInternalSnapshotBeforeUpdate = e)
                } catch (we) {
                  Ct(a, a.return, we)
                }
              }
              break
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = t.stateNode.containerInfo), (a = e.nodeType), a === 9)
                )
                  Cf(e)
                else if (a === 1)
                  switch (e.nodeName) {
                    case 'HEAD':
                    case 'HTML':
                    case 'BODY':
                      Cf(e)
                      break
                    default:
                      e.textContent = ''
                  }
              }
              break
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break
            default:
              if ((e & 1024) !== 0) throw Error(l(163))
          }
          if (((e = t.sibling), e !== null)) {
            ;(e.return = t.return), (on = e)
            break
          }
          on = t.return
        }
  }
  function Vh(e, t, a) {
    var o = a.flags
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Er(e, a), o & 4 && Kl(5, a)
        break
      case 1:
        if ((Er(e, a), o & 4))
          if (((e = a.stateNode), t === null))
            try {
              e.componentDidMount()
            } catch (y) {
              Ct(a, a.return, y)
            }
          else {
            var c = ii(a.type, t.memoizedProps)
            t = t.memoizedState
            try {
              e.componentDidUpdate(c, t, e.__reactInternalSnapshotBeforeUpdate)
            } catch (y) {
              Ct(a, a.return, y)
            }
          }
        o & 64 && Nh(a), o & 512 && Il(a, a.return)
        break
      case 3:
        if ((Er(e, a), o & 64 && ((e = a.updateQueue), e !== null))) {
          if (((t = null), a.child !== null))
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode
                break
              case 1:
                t = a.child.stateNode
            }
          try {
            Sg(e, t)
          } catch (y) {
            Ct(a, a.return, y)
          }
        }
        break
      case 27:
        t === null && o & 4 && Bh(a)
      case 26:
      case 5:
        Er(e, a), t === null && o & 4 && Dh(a), o & 512 && Il(a, a.return)
        break
      case 12:
        Er(e, a)
        break
      case 13:
        Er(e, a),
          o & 4 && qh(e, a),
          o & 64 &&
            ((e = a.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((a = J1.bind(null, a)), pS(e, a))))
        break
      case 22:
        if (((o = a.memoizedState !== null || ar), !o)) {
          ;(t = (t !== null && t.memoizedState !== null) || qt), (c = ar)
          var f = qt
          ;(ar = o),
            (qt = t) && !f ? xr(e, a, (a.subtreeFlags & 8772) !== 0) : Er(e, a),
            (ar = c),
            (qt = f)
        }
        break
      case 30:
        break
      default:
        Er(e, a)
    }
  }
  function Uh(e) {
    var t = e.alternate
    t !== null && ((e.alternate = null), Uh(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && kt(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null)
  }
  var Mt = null,
    _n = !1
  function rr(e, t, a) {
    for (a = a.child; a !== null; ) Fh(e, t, a), (a = a.sibling)
  }
  function Fh(e, t, a) {
    if (rt && typeof rt.onCommitFiberUnmount == 'function')
      try {
        rt.onCommitFiberUnmount(ct, a)
      } catch {}
    switch (a.tag) {
      case 26:
        qt || Na(a, t),
          rr(e, t, a),
          a.memoizedState
            ? a.memoizedState.count--
            : a.stateNode && ((a = a.stateNode), a.parentNode.removeChild(a))
        break
      case 27:
        qt || Na(a, t)
        var o = Mt,
          c = _n
        Mr(a.type) && ((Mt = a.stateNode), (_n = !1)),
          rr(e, t, a),
          lo(a.stateNode),
          (Mt = o),
          (_n = c)
        break
      case 5:
        qt || Na(a, t)
      case 6:
        if (
          ((o = Mt),
          (c = _n),
          (Mt = null),
          rr(e, t, a),
          (Mt = o),
          (_n = c),
          Mt !== null)
        )
          if (_n)
            try {
              ;(Mt.nodeType === 9
                ? Mt.body
                : Mt.nodeName === 'HTML'
                  ? Mt.ownerDocument.body
                  : Mt
              ).removeChild(a.stateNode)
            } catch (f) {
              Ct(a, t, f)
            }
          else
            try {
              Mt.removeChild(a.stateNode)
            } catch (f) {
              Ct(a, t, f)
            }
        break
      case 18:
        Mt !== null &&
          (_n
            ? ((e = Mt),
              Mm(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === 'HTML'
                    ? e.ownerDocument.body
                    : e,
                a.stateNode
              ),
              ho(e))
            : Mm(Mt, a.stateNode))
        break
      case 4:
        ;(o = Mt),
          (c = _n),
          (Mt = a.stateNode.containerInfo),
          (_n = !0),
          rr(e, t, a),
          (Mt = o),
          (_n = c)
        break
      case 0:
      case 11:
      case 14:
      case 15:
        qt || Cr(2, a, t), qt || Cr(4, a, t), rr(e, t, a)
        break
      case 1:
        qt ||
          (Na(a, t),
          (o = a.stateNode),
          typeof o.componentWillUnmount == 'function' && jh(a, t, o)),
          rr(e, t, a)
        break
      case 21:
        rr(e, t, a)
        break
      case 22:
        ;(qt = (o = qt) || a.memoizedState !== null), rr(e, t, a), (qt = o)
        break
      default:
        rr(e, t, a)
    }
  }
  function qh(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        ho(e)
      } catch (a) {
        Ct(t, t.return, a)
      }
  }
  function X1(e) {
    switch (e.tag) {
      case 13:
      case 19:
        var t = e.stateNode
        return t === null && (t = e.stateNode = new Lh()), t
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new Lh()),
          t
        )
      default:
        throw Error(l(435, e.tag))
    }
  }
  function ks(e, t) {
    var a = X1(e)
    t.forEach(function (o) {
      var c = eS.bind(null, e, o)
      a.has(o) || (a.add(o), o.then(c, c))
    })
  }
  function Fn(e, t) {
    var a = t.deletions
    if (a !== null)
      for (var o = 0; o < a.length; o++) {
        var c = a[o],
          f = e,
          y = t,
          E = y
        e: for (; E !== null; ) {
          switch (E.tag) {
            case 27:
              if (Mr(E.type)) {
                ;(Mt = E.stateNode), (_n = !1)
                break e
              }
              break
            case 5:
              ;(Mt = E.stateNode), (_n = !1)
              break e
            case 3:
            case 4:
              ;(Mt = E.stateNode.containerInfo), (_n = !0)
              break e
          }
          E = E.return
        }
        if (Mt === null) throw Error(l(160))
        Fh(f, y, c),
          (Mt = null),
          (_n = !1),
          (f = c.alternate),
          f !== null && (f.return = null),
          (c.return = null)
      }
    if (t.subtreeFlags & 13878)
      for (t = t.child; t !== null; ) Gh(t, e), (t = t.sibling)
  }
  var xa = null
  function Gh(e, t) {
    var a = e.alternate,
      o = e.flags
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Fn(t, e),
          qn(e),
          o & 4 && (Cr(3, e, e.return), Kl(3, e), Cr(5, e, e.return))
        break
      case 1:
        Fn(t, e),
          qn(e),
          o & 512 && (qt || a === null || Na(a, a.return)),
          o & 64 &&
            ar &&
            ((e = e.updateQueue),
            e !== null &&
              ((o = e.callbacks),
              o !== null &&
                ((a = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = a === null ? o : a.concat(o)))))
        break
      case 26:
        var c = xa
        if (
          (Fn(t, e),
          qn(e),
          o & 512 && (qt || a === null || Na(a, a.return)),
          o & 4)
        ) {
          var f = a !== null ? a.memoizedState : null
          if (((o = e.memoizedState), a === null))
            if (o === null)
              if (e.stateNode === null) {
                e: {
                  ;(o = e.type),
                    (a = e.memoizedProps),
                    (c = c.ownerDocument || c)
                  t: switch (o) {
                    case 'title':
                      ;(f = c.getElementsByTagName('title')[0]),
                        (!f ||
                          f[Yt] ||
                          f[St] ||
                          f.namespaceURI === 'http://www.w3.org/2000/svg' ||
                          f.hasAttribute('itemprop')) &&
                          ((f = c.createElement(o)),
                          c.head.insertBefore(
                            f,
                            c.querySelector('head > title')
                          )),
                        dn(f, o, a),
                        (f[St] = e),
                        tt(f),
                        (o = f)
                      break e
                    case 'link':
                      var y = Bm('link', 'href', c).get(o + (a.href || ''))
                      if (y) {
                        for (var E = 0; E < y.length; E++)
                          if (
                            ((f = y[E]),
                            f.getAttribute('href') ===
                              (a.href == null || a.href === ''
                                ? null
                                : a.href) &&
                              f.getAttribute('rel') ===
                                (a.rel == null ? null : a.rel) &&
                              f.getAttribute('title') ===
                                (a.title == null ? null : a.title) &&
                              f.getAttribute('crossorigin') ===
                                (a.crossOrigin == null ? null : a.crossOrigin))
                          ) {
                            y.splice(E, 1)
                            break t
                          }
                      }
                      ;(f = c.createElement(o)),
                        dn(f, o, a),
                        c.head.appendChild(f)
                      break
                    case 'meta':
                      if (
                        (y = Bm('meta', 'content', c).get(
                          o + (a.content || '')
                        ))
                      ) {
                        for (E = 0; E < y.length; E++)
                          if (
                            ((f = y[E]),
                            f.getAttribute('content') ===
                              (a.content == null ? null : '' + a.content) &&
                              f.getAttribute('name') ===
                                (a.name == null ? null : a.name) &&
                              f.getAttribute('property') ===
                                (a.property == null ? null : a.property) &&
                              f.getAttribute('http-equiv') ===
                                (a.httpEquiv == null ? null : a.httpEquiv) &&
                              f.getAttribute('charset') ===
                                (a.charSet == null ? null : a.charSet))
                          ) {
                            y.splice(E, 1)
                            break t
                          }
                      }
                      ;(f = c.createElement(o)),
                        dn(f, o, a),
                        c.head.appendChild(f)
                      break
                    default:
                      throw Error(l(468, o))
                  }
                  ;(f[St] = e), tt(f), (o = f)
                }
                e.stateNode = o
              } else Lm(c, e.type, e.stateNode)
            else e.stateNode = Hm(c, o, e.memoizedProps)
          else
            f !== o
              ? (f === null
                  ? a.stateNode !== null &&
                    ((a = a.stateNode), a.parentNode.removeChild(a))
                  : f.count--,
                o === null
                  ? Lm(c, e.type, e.stateNode)
                  : Hm(c, o, e.memoizedProps))
              : o === null &&
                e.stateNode !== null &&
                Gs(e, e.memoizedProps, a.memoizedProps)
        }
        break
      case 27:
        Fn(t, e),
          qn(e),
          o & 512 && (qt || a === null || Na(a, a.return)),
          a !== null && o & 4 && Gs(e, e.memoizedProps, a.memoizedProps)
        break
      case 5:
        if (
          (Fn(t, e),
          qn(e),
          o & 512 && (qt || a === null || Na(a, a.return)),
          e.flags & 32)
        ) {
          c = e.stateNode
          try {
            Ca(c, '')
          } catch (Q) {
            Ct(e, e.return, Q)
          }
        }
        o & 4 &&
          e.stateNode != null &&
          ((c = e.memoizedProps), Gs(e, c, a !== null ? a.memoizedProps : c)),
          o & 1024 && (Ys = !0)
        break
      case 6:
        if ((Fn(t, e), qn(e), o & 4)) {
          if (e.stateNode === null) throw Error(l(162))
          ;(o = e.memoizedProps), (a = e.stateNode)
          try {
            a.nodeValue = o
          } catch (Q) {
            Ct(e, e.return, Q)
          }
        }
        break
      case 3:
        if (
          ((Fu = null),
          (c = xa),
          (xa = Vu(t.containerInfo)),
          Fn(t, e),
          (xa = c),
          qn(e),
          o & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            ho(t.containerInfo)
          } catch (Q) {
            Ct(e, e.return, Q)
          }
        Ys && ((Ys = !1), Ph(e))
        break
      case 4:
        ;(o = xa),
          (xa = Vu(e.stateNode.containerInfo)),
          Fn(t, e),
          qn(e),
          (xa = o)
        break
      case 12:
        Fn(t, e), qn(e)
        break
      case 13:
        Fn(t, e),
          qn(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (Js = pe()),
          o & 4 &&
            ((o = e.updateQueue),
            o !== null && ((e.updateQueue = null), ks(e, o)))
        break
      case 22:
        c = e.memoizedState !== null
        var z = a !== null && a.memoizedState !== null,
          F = ar,
          re = qt
        if (
          ((ar = F || c),
          (qt = re || z),
          Fn(t, e),
          (qt = re),
          (ar = F),
          qn(e),
          o & 8192)
        )
          e: for (
            t = e.stateNode,
              t._visibility = c ? t._visibility & -2 : t._visibility | 1,
              c && (a === null || z || ar || qt || li(e)),
              a = null,
              t = e;
            ;

          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                z = a = t
                try {
                  if (((f = z.stateNode), c))
                    (y = f.style),
                      typeof y.setProperty == 'function'
                        ? y.setProperty('display', 'none', 'important')
                        : (y.display = 'none')
                  else {
                    E = z.stateNode
                    var le = z.memoizedProps.style,
                      X =
                        le != null && le.hasOwnProperty('display')
                          ? le.display
                          : null
                    E.style.display =
                      X == null || typeof X == 'boolean' ? '' : ('' + X).trim()
                  }
                } catch (Q) {
                  Ct(z, z.return, Q)
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                z = t
                try {
                  z.stateNode.nodeValue = c ? '' : z.memoizedProps
                } catch (Q) {
                  Ct(z, z.return, Q)
                }
              }
            } else if (
              ((t.tag !== 22 && t.tag !== 23) ||
                t.memoizedState === null ||
                t === e) &&
              t.child !== null
            ) {
              ;(t.child.return = t), (t = t.child)
              continue
            }
            if (t === e) break e
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e
              a === t && (a = null), (t = t.return)
            }
            a === t && (a = null),
              (t.sibling.return = t.return),
              (t = t.sibling)
          }
        o & 4 &&
          ((o = e.updateQueue),
          o !== null &&
            ((a = o.retryQueue),
            a !== null && ((o.retryQueue = null), ks(e, a))))
        break
      case 19:
        Fn(t, e),
          qn(e),
          o & 4 &&
            ((o = e.updateQueue),
            o !== null && ((e.updateQueue = null), ks(e, o)))
        break
      case 30:
        break
      case 21:
        break
      default:
        Fn(t, e), qn(e)
    }
  }
  function qn(e) {
    var t = e.flags
    if (t & 2) {
      try {
        for (var a, o = e.return; o !== null; ) {
          if (Hh(o)) {
            a = o
            break
          }
          o = o.return
        }
        if (a == null) throw Error(l(160))
        switch (a.tag) {
          case 27:
            var c = a.stateNode,
              f = Ps(e)
            Tu(e, f, c)
            break
          case 5:
            var y = a.stateNode
            a.flags & 32 && (Ca(y, ''), (a.flags &= -33))
            var E = Ps(e)
            Tu(e, E, y)
            break
          case 3:
          case 4:
            var z = a.stateNode.containerInfo,
              F = Ps(e)
            Xs(e, F, z)
            break
          default:
            throw Error(l(161))
        }
      } catch (re) {
        Ct(e, e.return, re)
      }
      e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
  }
  function Ph(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e
        Ph(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (e = e.sibling)
      }
  }
  function Er(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; ) Vh(e, t.alternate, t), (t = t.sibling)
  }
  function li(e) {
    for (e = e.child; e !== null; ) {
      var t = e
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Cr(4, t, t.return), li(t)
          break
        case 1:
          Na(t, t.return)
          var a = t.stateNode
          typeof a.componentWillUnmount == 'function' && jh(t, t.return, a),
            li(t)
          break
        case 27:
          lo(t.stateNode)
        case 26:
        case 5:
          Na(t, t.return), li(t)
          break
        case 22:
          t.memoizedState === null && li(t)
          break
        case 30:
          li(t)
          break
        default:
          li(t)
      }
      e = e.sibling
    }
  }
  function xr(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var o = t.alternate,
        c = e,
        f = t,
        y = f.flags
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          xr(c, f, a), Kl(4, f)
          break
        case 1:
          if (
            (xr(c, f, a),
            (o = f),
            (c = o.stateNode),
            typeof c.componentDidMount == 'function')
          )
            try {
              c.componentDidMount()
            } catch (F) {
              Ct(o, o.return, F)
            }
          if (((o = f), (c = o.updateQueue), c !== null)) {
            var E = o.stateNode
            try {
              var z = c.shared.hiddenCallbacks
              if (z !== null)
                for (c.shared.hiddenCallbacks = null, c = 0; c < z.length; c++)
                  bg(z[c], E)
            } catch (F) {
              Ct(o, o.return, F)
            }
          }
          a && y & 64 && Nh(f), Il(f, f.return)
          break
        case 27:
          Bh(f)
        case 26:
        case 5:
          xr(c, f, a), a && o === null && y & 4 && Dh(f), Il(f, f.return)
          break
        case 12:
          xr(c, f, a)
          break
        case 13:
          xr(c, f, a), a && y & 4 && qh(c, f)
          break
        case 22:
          f.memoizedState === null && xr(c, f, a), Il(f, f.return)
          break
        case 30:
          break
        default:
          xr(c, f, a)
      }
      t = t.sibling
    }
  }
  function Qs(e, t) {
    var a = null
    e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (a = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== a && (e != null && e.refCount++, a != null && Hl(a))
  }
  function Zs(e, t) {
    ;(e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && Hl(e))
  }
  function ja(e, t, a, o) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) Xh(e, t, a, o), (t = t.sibling)
  }
  function Xh(e, t, a, o) {
    var c = t.flags
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ja(e, t, a, o), c & 2048 && Kl(9, t)
        break
      case 1:
        ja(e, t, a, o)
        break
      case 3:
        ja(e, t, a, o),
          c & 2048 &&
            ((e = null),
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== e && (t.refCount++, e != null && Hl(e)))
        break
      case 12:
        if (c & 2048) {
          ja(e, t, a, o), (e = t.stateNode)
          try {
            var f = t.memoizedProps,
              y = f.id,
              E = f.onPostCommit
            typeof E == 'function' &&
              E(
                y,
                t.alternate === null ? 'mount' : 'update',
                e.passiveEffectDuration,
                -0
              )
          } catch (z) {
            Ct(t, t.return, z)
          }
        } else ja(e, t, a, o)
        break
      case 13:
        ja(e, t, a, o)
        break
      case 23:
        break
      case 22:
        ;(f = t.stateNode),
          (y = t.alternate),
          t.memoizedState !== null
            ? f._visibility & 2
              ? ja(e, t, a, o)
              : Wl(e, t)
            : f._visibility & 2
              ? ja(e, t, a, o)
              : ((f._visibility |= 2),
                qi(e, t, a, o, (t.subtreeFlags & 10256) !== 0)),
          c & 2048 && Qs(y, t)
        break
      case 24:
        ja(e, t, a, o), c & 2048 && Zs(t.alternate, t)
        break
      default:
        ja(e, t, a, o)
    }
  }
  function qi(e, t, a, o, c) {
    for (c = c && (t.subtreeFlags & 10256) !== 0, t = t.child; t !== null; ) {
      var f = e,
        y = t,
        E = a,
        z = o,
        F = y.flags
      switch (y.tag) {
        case 0:
        case 11:
        case 15:
          qi(f, y, E, z, c), Kl(8, y)
          break
        case 23:
          break
        case 22:
          var re = y.stateNode
          y.memoizedState !== null
            ? re._visibility & 2
              ? qi(f, y, E, z, c)
              : Wl(f, y)
            : ((re._visibility |= 2), qi(f, y, E, z, c)),
            c && F & 2048 && Qs(y.alternate, y)
          break
        case 24:
          qi(f, y, E, z, c), c && F & 2048 && Zs(y.alternate, y)
          break
        default:
          qi(f, y, E, z, c)
      }
      t = t.sibling
    }
  }
  function Wl(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e,
          o = t,
          c = o.flags
        switch (o.tag) {
          case 22:
            Wl(a, o), c & 2048 && Qs(o.alternate, o)
            break
          case 24:
            Wl(a, o), c & 2048 && Zs(o.alternate, o)
            break
          default:
            Wl(a, o)
        }
        t = t.sibling
      }
  }
  var Jl = 8192
  function Gi(e) {
    if (e.subtreeFlags & Jl)
      for (e = e.child; e !== null; ) Yh(e), (e = e.sibling)
  }
  function Yh(e) {
    switch (e.tag) {
      case 26:
        Gi(e),
          e.flags & Jl &&
            e.memoizedState !== null &&
            _S(xa, e.memoizedState, e.memoizedProps)
        break
      case 5:
        Gi(e)
        break
      case 3:
      case 4:
        var t = xa
        ;(xa = Vu(e.stateNode.containerInfo)), Gi(e), (xa = t)
        break
      case 22:
        e.memoizedState === null &&
          ((t = e.alternate),
          t !== null && t.memoizedState !== null
            ? ((t = Jl), (Jl = 16777216), Gi(e), (Jl = t))
            : Gi(e))
        break
      default:
        Gi(e)
    }
  }
  function kh(e) {
    var t = e.alternate
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null
      do (t = e.sibling), (e.sibling = null), (e = t)
      while (e !== null)
    }
  }
  function eo(e) {
    var t = e.deletions
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var o = t[a]
          ;(on = o), Zh(o, e)
        }
      kh(e)
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) Qh(e), (e = e.sibling)
  }
  function Qh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        eo(e), e.flags & 2048 && Cr(9, e, e.return)
        break
      case 3:
        eo(e)
        break
      case 12:
        eo(e)
        break
      case 22:
        var t = e.stateNode
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), Ru(e))
          : eo(e)
        break
      default:
        eo(e)
    }
  }
  function Ru(e) {
    var t = e.deletions
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var o = t[a]
          ;(on = o), Zh(o, e)
        }
      kh(e)
    }
    for (e = e.child; e !== null; ) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          Cr(8, t, t.return), Ru(t)
          break
        case 22:
          ;(a = t.stateNode),
            a._visibility & 2 && ((a._visibility &= -3), Ru(t))
          break
        default:
          Ru(t)
      }
      e = e.sibling
    }
  }
  function Zh(e, t) {
    for (; on !== null; ) {
      var a = on
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Cr(8, a, t)
          break
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var o = a.memoizedState.cachePool.pool
            o != null && o.refCount++
          }
          break
        case 24:
          Hl(a.memoizedState.cache)
      }
      if (((o = a.child), o !== null)) (o.return = a), (on = o)
      else
        e: for (a = e; on !== null; ) {
          o = on
          var c = o.sibling,
            f = o.return
          if ((Uh(o), o === a)) {
            on = null
            break e
          }
          if (c !== null) {
            ;(c.return = f), (on = c)
            break e
          }
          on = f
        }
    }
  }
  var Y1 = {
      getCacheForType: function (e) {
        var t = hn(Jt),
          a = t.data.get(e)
        return a === void 0 && ((a = e()), t.data.set(e, a)), a
      },
    },
    k1 = typeof WeakMap == 'function' ? WeakMap : Map,
    ft = 0,
    xt = null,
    Ye = null,
    Ie = 0,
    dt = 0,
    Gn = null,
    wr = !1,
    Pi = !1,
    Ks = !1,
    ir = 0,
    Vt = 0,
    Or = 0,
    oi = 0,
    Is = 0,
    la = 0,
    Xi = 0,
    to = null,
    zn = null,
    Ws = !1,
    Js = 0,
    Au = 1 / 0,
    Mu = null,
    Tr = null,
    fn = 0,
    Rr = null,
    Yi = null,
    ki = 0,
    ef = 0,
    tf = null,
    Kh = null,
    no = 0,
    nf = null
  function Pn() {
    if ((ft & 2) !== 0 && Ie !== 0) return Ie & -Ie
    if ($.T !== null) {
      var e = ji
      return e !== 0 ? e : sf()
    }
    return We()
  }
  function Ih() {
    la === 0 && (la = (Ie & 536870912) === 0 || nt ? Jn() : 536870912)
    var e = ia.current
    return e !== null && (e.flags |= 32), la
  }
  function Xn(e, t, a) {
    ;((e === xt && (dt === 2 || dt === 9)) || e.cancelPendingCommit !== null) &&
      (Qi(e, 0), Ar(e, Ie, la, !1)),
      ma(e, a),
      ((ft & 2) === 0 || e !== xt) &&
        (e === xt &&
          ((ft & 2) === 0 && (oi |= a), Vt === 4 && Ar(e, Ie, la, !1)),
        Da(e))
  }
  function Wh(e, t, a) {
    if ((ft & 6) !== 0) throw Error(l(327))
    var o = (!a && (t & 124) === 0 && (t & e.expiredLanes) === 0) || ye(e, t),
      c = o ? K1(e, t) : lf(e, t, !0),
      f = o
    do {
      if (c === 0) {
        Pi && !o && Ar(e, t, 0, !1)
        break
      } else {
        if (((a = e.current.alternate), f && !Q1(a))) {
          ;(c = lf(e, t, !1)), (f = !1)
          continue
        }
        if (c === 2) {
          if (((f = t), e.errorRecoveryDisabledLanes & f)) var y = 0
          else
            (y = e.pendingLanes & -536870913),
              (y = y !== 0 ? y : y & 536870912 ? 536870912 : 0)
          if (y !== 0) {
            t = y
            e: {
              var E = e
              c = to
              var z = E.current.memoizedState.isDehydrated
              if ((z && (Qi(E, y).flags |= 256), (y = lf(E, y, !1)), y !== 2)) {
                if (Ks && !z) {
                  ;(E.errorRecoveryDisabledLanes |= f), (oi |= f), (c = 4)
                  break e
                }
                ;(f = zn),
                  (zn = c),
                  f !== null && (zn === null ? (zn = f) : zn.push.apply(zn, f))
              }
              c = y
            }
            if (((f = !1), c !== 2)) continue
          }
        }
        if (c === 1) {
          Qi(e, 0), Ar(e, t, 0, !0)
          break
        }
        e: {
          switch (((o = e), (f = c), f)) {
            case 0:
            case 1:
              throw Error(l(345))
            case 4:
              if ((t & 4194048) !== t) break
            case 6:
              Ar(o, t, la, !wr)
              break e
            case 2:
              zn = null
              break
            case 3:
            case 5:
              break
            default:
              throw Error(l(329))
          }
          if ((t & 62914560) === t && ((c = Js + 300 - pe()), 10 < c)) {
            if ((Ar(o, t, la, !wr), ve(o, 0, !0) !== 0)) break e
            o.timeoutHandle = Rm(
              Jh.bind(null, o, a, zn, Mu, Ws, t, la, oi, Xi, wr, f, 2, -0, 0),
              c
            )
            break e
          }
          Jh(o, a, zn, Mu, Ws, t, la, oi, Xi, wr, f, 0, -0, 0)
        }
      }
      break
    } while (!0)
    Da(e)
  }
  function Jh(e, t, a, o, c, f, y, E, z, F, re, le, X, Q) {
    if (
      ((e.timeoutHandle = -1),
      (le = t.subtreeFlags),
      (le & 8192 || (le & 16785408) === 16785408) &&
        ((co = { stylesheets: null, count: 0, unsuspend: MS }),
        Yh(t),
        (le = zS()),
        le !== null))
    ) {
      ;(e.cancelPendingCommit = le(
        lm.bind(null, e, t, f, a, o, c, y, E, z, re, 1, X, Q)
      )),
        Ar(e, f, y, !F)
      return
    }
    lm(e, t, f, a, o, c, y, E, z)
  }
  function Q1(e) {
    for (var t = e; ; ) {
      var a = t.tag
      if (
        (a === 0 || a === 11 || a === 15) &&
        t.flags & 16384 &&
        ((a = t.updateQueue), a !== null && ((a = a.stores), a !== null))
      )
        for (var o = 0; o < a.length; o++) {
          var c = a[o],
            f = c.getSnapshot
          c = c.value
          try {
            if (!Vn(f(), c)) return !1
          } catch {
            return !1
          }
        }
      if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
        (a.return = t), (t = a)
      else {
        if (t === e) break
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0
          t = t.return
        }
        ;(t.sibling.return = t.return), (t = t.sibling)
      }
    }
    return !0
  }
  function Ar(e, t, a, o) {
    ;(t &= ~Is),
      (t &= ~oi),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      o && (e.warmLanes |= t),
      (o = e.expirationTimes)
    for (var c = t; 0 < c; ) {
      var f = 31 - st(c),
        y = 1 << f
      ;(o[f] = -1), (c &= ~y)
    }
    a !== 0 && It(e, a, t)
  }
  function _u() {
    return (ft & 6) === 0 ? (ao(0), !1) : !0
  }
  function af() {
    if (Ye !== null) {
      if (dt === 0) var e = Ye.return
      else (e = Ye), (Ia = ti = null), Ss(e), (Ui = null), (kl = 0), (e = Ye)
      for (; e !== null; ) $h(e.alternate, e), (e = e.return)
      Ye = null
    }
  }
  function Qi(e, t) {
    var a = e.timeoutHandle
    a !== -1 && ((e.timeoutHandle = -1), dS(a)),
      (a = e.cancelPendingCommit),
      a !== null && ((e.cancelPendingCommit = null), a()),
      af(),
      (xt = e),
      (Ye = a = Qa(e.current, null)),
      (Ie = t),
      (dt = 0),
      (Gn = null),
      (wr = !1),
      (Pi = ye(e, t)),
      (Ks = !1),
      (Xi = la = Is = oi = Or = Vt = 0),
      (zn = to = null),
      (Ws = !1),
      (t & 8) !== 0 && (t |= t & 32)
    var o = e.entangledLanes
    if (o !== 0)
      for (e = e.entanglements, o &= t; 0 < o; ) {
        var c = 31 - st(o),
          f = 1 << c
        ;(t |= e[c]), (o &= ~f)
      }
    return (ir = t), Wo(), a
  }
  function em(e, t) {
    ;(Ue = null),
      ($.H = pu),
      t === Ll || t === ou
        ? ((t = pg()), (dt = 3))
        : t === gg
          ? ((t = pg()), (dt = 4))
          : (dt =
              t === yh
                ? 8
                : t !== null &&
                    typeof t == 'object' &&
                    typeof t.then == 'function'
                  ? 6
                  : 1),
      (Gn = t),
      Ye === null && ((Vt = 1), Eu(e, ta(t, e.current)))
  }
  function tm() {
    var e = $.H
    return ($.H = pu), e === null ? pu : e
  }
  function nm() {
    var e = $.A
    return ($.A = Y1), e
  }
  function rf() {
    ;(Vt = 4),
      wr || ((Ie & 4194048) !== Ie && ia.current !== null) || (Pi = !0),
      ((Or & 134217727) === 0 && (oi & 134217727) === 0) ||
        xt === null ||
        Ar(xt, Ie, la, !1)
  }
  function lf(e, t, a) {
    var o = ft
    ft |= 2
    var c = tm(),
      f = nm()
    ;(xt !== e || Ie !== t) && ((Mu = null), Qi(e, t)), (t = !1)
    var y = Vt
    e: do
      try {
        if (dt !== 0 && Ye !== null) {
          var E = Ye,
            z = Gn
          switch (dt) {
            case 8:
              af(), (y = 6)
              break e
            case 3:
            case 2:
            case 9:
            case 6:
              ia.current === null && (t = !0)
              var F = dt
              if (((dt = 0), (Gn = null), Zi(e, E, z, F), a && Pi)) {
                y = 0
                break e
              }
              break
            default:
              ;(F = dt), (dt = 0), (Gn = null), Zi(e, E, z, F)
          }
        }
        Z1(), (y = Vt)
        break
      } catch (re) {
        em(e, re)
      }
    while (!0)
    return (
      t && e.shellSuspendCounter++,
      (Ia = ti = null),
      (ft = o),
      ($.H = c),
      ($.A = f),
      Ye === null && ((xt = null), (Ie = 0), Wo()),
      y
    )
  }
  function Z1() {
    for (; Ye !== null; ) am(Ye)
  }
  function K1(e, t) {
    var a = ft
    ft |= 2
    var o = tm(),
      c = nm()
    xt !== e || Ie !== t
      ? ((Mu = null), (Au = pe() + 500), Qi(e, t))
      : (Pi = ye(e, t))
    e: do
      try {
        if (dt !== 0 && Ye !== null) {
          t = Ye
          var f = Gn
          t: switch (dt) {
            case 1:
              ;(dt = 0), (Gn = null), Zi(e, t, f, 1)
              break
            case 2:
            case 9:
              if (hg(f)) {
                ;(dt = 0), (Gn = null), rm(t)
                break
              }
              ;(t = function () {
                ;(dt !== 2 && dt !== 9) || xt !== e || (dt = 7), Da(e)
              }),
                f.then(t, t)
              break e
            case 3:
              dt = 7
              break e
            case 4:
              dt = 5
              break e
            case 7:
              hg(f)
                ? ((dt = 0), (Gn = null), rm(t))
                : ((dt = 0), (Gn = null), Zi(e, t, f, 7))
              break
            case 5:
              var y = null
              switch (Ye.tag) {
                case 26:
                  y = Ye.memoizedState
                case 5:
                case 27:
                  var E = Ye
                  if (!y || Vm(y)) {
                    ;(dt = 0), (Gn = null)
                    var z = E.sibling
                    if (z !== null) Ye = z
                    else {
                      var F = E.return
                      F !== null ? ((Ye = F), zu(F)) : (Ye = null)
                    }
                    break t
                  }
              }
              ;(dt = 0), (Gn = null), Zi(e, t, f, 5)
              break
            case 6:
              ;(dt = 0), (Gn = null), Zi(e, t, f, 6)
              break
            case 8:
              af(), (Vt = 6)
              break e
            default:
              throw Error(l(462))
          }
        }
        I1()
        break
      } catch (re) {
        em(e, re)
      }
    while (!0)
    return (
      (Ia = ti = null),
      ($.H = o),
      ($.A = c),
      (ft = a),
      Ye !== null ? 0 : ((xt = null), (Ie = 0), Wo(), Vt)
    )
  }
  function I1() {
    for (; Ye !== null && !_e(); ) am(Ye)
  }
  function am(e) {
    var t = _h(e.alternate, e, ir)
    ;(e.memoizedProps = e.pendingProps), t === null ? zu(e) : (Ye = t)
  }
  function rm(e) {
    var t = e,
      a = t.alternate
    switch (t.tag) {
      case 15:
      case 0:
        t = wh(a, t, t.pendingProps, t.type, void 0, Ie)
        break
      case 11:
        t = wh(a, t, t.pendingProps, t.type.render, t.ref, Ie)
        break
      case 5:
        Ss(t)
      default:
        $h(a, t), (t = Ye = ig(t, ir)), (t = _h(a, t, ir))
    }
    ;(e.memoizedProps = e.pendingProps), t === null ? zu(e) : (Ye = t)
  }
  function Zi(e, t, a, o) {
    ;(Ia = ti = null), Ss(t), (Ui = null), (kl = 0)
    var c = t.return
    try {
      if (U1(e, c, t, a, Ie)) {
        ;(Vt = 1), Eu(e, ta(a, e.current)), (Ye = null)
        return
      }
    } catch (f) {
      if (c !== null) throw ((Ye = c), f)
      ;(Vt = 1), Eu(e, ta(a, e.current)), (Ye = null)
      return
    }
    t.flags & 32768
      ? (nt || o === 1
          ? (e = !0)
          : Pi || (Ie & 536870912) !== 0
            ? (e = !1)
            : ((wr = e = !0),
              (o === 2 || o === 9 || o === 3 || o === 6) &&
                ((o = ia.current),
                o !== null && o.tag === 13 && (o.flags |= 16384))),
        im(t, e))
      : zu(t)
  }
  function zu(e) {
    var t = e
    do {
      if ((t.flags & 32768) !== 0) {
        im(t, wr)
        return
      }
      e = t.return
      var a = q1(t.alternate, t, ir)
      if (a !== null) {
        Ye = a
        return
      }
      if (((t = t.sibling), t !== null)) {
        Ye = t
        return
      }
      Ye = t = e
    } while (t !== null)
    Vt === 0 && (Vt = 5)
  }
  function im(e, t) {
    do {
      var a = G1(e.alternate, e)
      if (a !== null) {
        ;(a.flags &= 32767), (Ye = a)
        return
      }
      if (
        ((a = e.return),
        a !== null &&
          ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        Ye = e
        return
      }
      Ye = e = a
    } while (e !== null)
    ;(Vt = 6), (Ye = null)
  }
  function lm(e, t, a, o, c, f, y, E, z) {
    e.cancelPendingCommit = null
    do $u()
    while (fn !== 0)
    if ((ft & 6) !== 0) throw Error(l(327))
    if (t !== null) {
      if (t === e.current) throw Error(l(177))
      if (
        ((f = t.lanes | t.childLanes),
        (f |= Zc),
        wn(e, a, f, y, E, z),
        e === xt && ((Ye = xt = null), (Ie = 0)),
        (Yi = t),
        (Rr = e),
        (ki = a),
        (ef = f),
        (tf = c),
        (Kh = o),
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            tS(je, function () {
              return fm(), null
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (o = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || o)
      ) {
        ;(o = $.T), ($.T = null), (c = L.p), (L.p = 2), (y = ft), (ft |= 4)
        try {
          P1(e, t, a)
        } finally {
          ;(ft = y), (L.p = c), ($.T = o)
        }
      }
      ;(fn = 1), om(), um(), cm()
    }
  }
  function om() {
    if (fn === 1) {
      fn = 0
      var e = Rr,
        t = Yi,
        a = (t.flags & 13878) !== 0
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        ;(a = $.T), ($.T = null)
        var o = L.p
        L.p = 2
        var c = ft
        ft |= 4
        try {
          Gh(t, e)
          var f = yf,
            y = Zv(e.containerInfo),
            E = f.focusedElem,
            z = f.selectionRange
          if (
            y !== E &&
            E &&
            E.ownerDocument &&
            Qv(E.ownerDocument.documentElement, E)
          ) {
            if (z !== null && Pc(E)) {
              var F = z.start,
                re = z.end
              if ((re === void 0 && (re = F), 'selectionStart' in E))
                (E.selectionStart = F),
                  (E.selectionEnd = Math.min(re, E.value.length))
              else {
                var le = E.ownerDocument || document,
                  X = (le && le.defaultView) || window
                if (X.getSelection) {
                  var Q = X.getSelection(),
                    Ae = E.textContent.length,
                    we = Math.min(z.start, Ae),
                    pt = z.end === void 0 ? we : Math.min(z.end, Ae)
                  !Q.extend && we > pt && ((y = pt), (pt = we), (we = y))
                  var B = kv(E, we),
                    D = kv(E, pt)
                  if (
                    B &&
                    D &&
                    (Q.rangeCount !== 1 ||
                      Q.anchorNode !== B.node ||
                      Q.anchorOffset !== B.offset ||
                      Q.focusNode !== D.node ||
                      Q.focusOffset !== D.offset)
                  ) {
                    var U = le.createRange()
                    U.setStart(B.node, B.offset),
                      Q.removeAllRanges(),
                      we > pt
                        ? (Q.addRange(U), Q.extend(D.node, D.offset))
                        : (U.setEnd(D.node, D.offset), Q.addRange(U))
                  }
                }
              }
            }
            for (le = [], Q = E; (Q = Q.parentNode); )
              Q.nodeType === 1 &&
                le.push({ element: Q, left: Q.scrollLeft, top: Q.scrollTop })
            for (
              typeof E.focus == 'function' && E.focus(), E = 0;
              E < le.length;
              E++
            ) {
              var ie = le[E]
              ;(ie.element.scrollLeft = ie.left),
                (ie.element.scrollTop = ie.top)
            }
          }
          ;(Pu = !!pf), (yf = pf = null)
        } finally {
          ;(ft = c), (L.p = o), ($.T = a)
        }
      }
      ;(e.current = t), (fn = 2)
    }
  }
  function um() {
    if (fn === 2) {
      fn = 0
      var e = Rr,
        t = Yi,
        a = (t.flags & 8772) !== 0
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        ;(a = $.T), ($.T = null)
        var o = L.p
        L.p = 2
        var c = ft
        ft |= 4
        try {
          Vh(e, t.alternate, t)
        } finally {
          ;(ft = c), (L.p = o), ($.T = a)
        }
      }
      fn = 3
    }
  }
  function cm() {
    if (fn === 4 || fn === 3) {
      ;(fn = 0), xe()
      var e = Rr,
        t = Yi,
        a = ki,
        o = Kh
      ;(t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (fn = 5)
        : ((fn = 0), (Yi = Rr = null), sm(e, e.pendingLanes))
      var c = e.pendingLanes
      if (
        (c === 0 && (Tr = null),
        vn(a),
        (t = t.stateNode),
        rt && typeof rt.onCommitFiberRoot == 'function')
      )
        try {
          rt.onCommitFiberRoot(ct, t, void 0, (t.current.flags & 128) === 128)
        } catch {}
      if (o !== null) {
        ;(t = $.T), (c = L.p), (L.p = 2), ($.T = null)
        try {
          for (var f = e.onRecoverableError, y = 0; y < o.length; y++) {
            var E = o[y]
            f(E.value, { componentStack: E.stack })
          }
        } finally {
          ;($.T = t), (L.p = c)
        }
      }
      ;(ki & 3) !== 0 && $u(),
        Da(e),
        (c = e.pendingLanes),
        (a & 4194090) !== 0 && (c & 42) !== 0
          ? e === nf
            ? no++
            : ((no = 0), (nf = e))
          : (no = 0),
        ao(0)
    }
  }
  function sm(e, t) {
    ;(e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), Hl(t)))
  }
  function $u(e) {
    return om(), um(), cm(), fm()
  }
  function fm() {
    if (fn !== 5) return !1
    var e = Rr,
      t = ef
    ef = 0
    var a = vn(ki),
      o = $.T,
      c = L.p
    try {
      ;(L.p = 32 > a ? 32 : a), ($.T = null), (a = tf), (tf = null)
      var f = Rr,
        y = ki
      if (((fn = 0), (Yi = Rr = null), (ki = 0), (ft & 6) !== 0))
        throw Error(l(331))
      var E = ft
      if (
        ((ft |= 4),
        Qh(f.current),
        Xh(f, f.current, y, a),
        (ft = E),
        ao(0, !1),
        rt && typeof rt.onPostCommitFiberRoot == 'function')
      )
        try {
          rt.onPostCommitFiberRoot(ct, f)
        } catch {}
      return !0
    } finally {
      ;(L.p = c), ($.T = o), sm(e, t)
    }
  }
  function dm(e, t, a) {
    ;(t = ta(a, t)),
      (t = js(e.stateNode, t, 2)),
      (e = pr(e, t, 2)),
      e !== null && (ma(e, 2), Da(e))
  }
  function Ct(e, t, a) {
    if (e.tag === 3) dm(e, e, a)
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          dm(t, e, a)
          break
        } else if (t.tag === 1) {
          var o = t.stateNode
          if (
            typeof t.type.getDerivedStateFromError == 'function' ||
            (typeof o.componentDidCatch == 'function' &&
              (Tr === null || !Tr.has(o)))
          ) {
            ;(e = ta(a, e)),
              (a = mh(2)),
              (o = pr(t, a, 2)),
              o !== null && (ph(a, o, t, e), ma(o, 2), Da(o))
            break
          }
        }
        t = t.return
      }
  }
  function of(e, t, a) {
    var o = e.pingCache
    if (o === null) {
      o = e.pingCache = new k1()
      var c = new Set()
      o.set(t, c)
    } else (c = o.get(t)), c === void 0 && ((c = new Set()), o.set(t, c))
    c.has(a) ||
      ((Ks = !0), c.add(a), (e = W1.bind(null, e, t, a)), t.then(e, e))
  }
  function W1(e, t, a) {
    var o = e.pingCache
    o !== null && o.delete(t),
      (e.pingedLanes |= e.suspendedLanes & a),
      (e.warmLanes &= ~a),
      xt === e &&
        (Ie & a) === a &&
        (Vt === 4 || (Vt === 3 && (Ie & 62914560) === Ie && 300 > pe() - Js)
          ? (ft & 2) === 0 && Qi(e, 0)
          : (Is |= a),
        Xi === Ie && (Xi = 0)),
      Da(e)
  }
  function vm(e, t) {
    t === 0 && (t = ha()), (e = _i(e, t)), e !== null && (ma(e, t), Da(e))
  }
  function J1(e) {
    var t = e.memoizedState,
      a = 0
    t !== null && (a = t.retryLane), vm(e, a)
  }
  function eS(e, t) {
    var a = 0
    switch (e.tag) {
      case 13:
        var o = e.stateNode,
          c = e.memoizedState
        c !== null && (a = c.retryLane)
        break
      case 19:
        o = e.stateNode
        break
      case 22:
        o = e.stateNode._retryCache
        break
      default:
        throw Error(l(314))
    }
    o !== null && o.delete(t), vm(e, a)
  }
  function tS(e, t) {
    return Ve(e, t)
  }
  var Nu = null,
    Ki = null,
    uf = !1,
    ju = !1,
    cf = !1,
    ui = 0
  function Da(e) {
    e !== Ki &&
      e.next === null &&
      (Ki === null ? (Nu = Ki = e) : (Ki = Ki.next = e)),
      (ju = !0),
      uf || ((uf = !0), aS())
  }
  function ao(e, t) {
    if (!cf && ju) {
      cf = !0
      do
        for (var a = !1, o = Nu; o !== null; ) {
          if (e !== 0) {
            var c = o.pendingLanes
            if (c === 0) var f = 0
            else {
              var y = o.suspendedLanes,
                E = o.pingedLanes
              ;(f = (1 << (31 - st(42 | e) + 1)) - 1),
                (f &= c & ~(y & ~E)),
                (f = f & 201326741 ? (f & 201326741) | 1 : f ? f | 2 : 0)
            }
            f !== 0 && ((a = !0), pm(o, f))
          } else
            (f = Ie),
              (f = ve(
                o,
                o === xt ? f : 0,
                o.cancelPendingCommit !== null || o.timeoutHandle !== -1
              )),
              (f & 3) === 0 || ye(o, f) || ((a = !0), pm(o, f))
          o = o.next
        }
      while (a)
      cf = !1
    }
  }
  function nS() {
    gm()
  }
  function gm() {
    ju = uf = !1
    var e = 0
    ui !== 0 && (fS() && (e = ui), (ui = 0))
    for (var t = pe(), a = null, o = Nu; o !== null; ) {
      var c = o.next,
        f = hm(o, t)
      f === 0
        ? ((o.next = null),
          a === null ? (Nu = c) : (a.next = c),
          c === null && (Ki = a))
        : ((a = o), (e !== 0 || (f & 3) !== 0) && (ju = !0)),
        (o = c)
    }
    ao(e)
  }
  function hm(e, t) {
    for (
      var a = e.suspendedLanes,
        o = e.pingedLanes,
        c = e.expirationTimes,
        f = e.pendingLanes & -62914561;
      0 < f;

    ) {
      var y = 31 - st(f),
        E = 1 << y,
        z = c[y]
      z === -1
        ? ((E & a) === 0 || (E & o) !== 0) && (c[y] = $t(E, t))
        : z <= t && (e.expiredLanes |= E),
        (f &= ~E)
    }
    if (
      ((t = xt),
      (a = Ie),
      (a = ve(
        e,
        e === t ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      )),
      (o = e.callbackNode),
      a === 0 ||
        (e === t && (dt === 2 || dt === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        o !== null && o !== null && qe(o),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      )
    if ((a & 3) === 0 || ye(e, a)) {
      if (((t = a & -a), t === e.callbackPriority)) return t
      switch ((o !== null && qe(o), vn(a))) {
        case 2:
        case 8:
          a = _t
          break
        case 32:
          a = je
          break
        case 268435456:
          a = Re
          break
        default:
          a = je
      }
      return (
        (o = mm.bind(null, e)),
        (a = Ve(a, o)),
        (e.callbackPriority = t),
        (e.callbackNode = a),
        t
      )
    }
    return (
      o !== null && o !== null && qe(o),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    )
  }
  function mm(e, t) {
    if (fn !== 0 && fn !== 5)
      return (e.callbackNode = null), (e.callbackPriority = 0), null
    var a = e.callbackNode
    if ($u() && e.callbackNode !== a) return null
    var o = Ie
    return (
      (o = ve(
        e,
        e === xt ? o : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      )),
      o === 0
        ? null
        : (Wh(e, o, t),
          hm(e, pe()),
          e.callbackNode != null && e.callbackNode === a
            ? mm.bind(null, e)
            : null)
    )
  }
  function pm(e, t) {
    if ($u()) return null
    Wh(e, t, !0)
  }
  function aS() {
    vS(function () {
      ;(ft & 6) !== 0 ? Ve(Pe, nS) : gm()
    })
  }
  function sf() {
    return ui === 0 && (ui = Jn()), ui
  }
  function ym(e) {
    return e == null || typeof e == 'symbol' || typeof e == 'boolean'
      ? null
      : typeof e == 'function'
        ? e
        : Pr('' + e)
  }
  function bm(e, t) {
    var a = t.ownerDocument.createElement('input')
    return (
      (a.name = t.name),
      (a.value = t.value),
      e.id && a.setAttribute('form', e.id),
      t.parentNode.insertBefore(a, t),
      (e = new FormData(e)),
      a.parentNode.removeChild(a),
      e
    )
  }
  function rS(e, t, a, o, c) {
    if (t === 'submit' && a && a.stateNode === c) {
      var f = ym((c[Ht] || null).action),
        y = o.submitter
      y &&
        ((t = (t = y[Ht] || null)
          ? ym(t.formAction)
          : y.getAttribute('formAction')),
        t !== null && ((f = t), (y = null)))
      var E = new Zo('action', 'action', null, o, c)
      e.push({
        event: E,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (o.defaultPrevented) {
                if (ui !== 0) {
                  var z = y ? bm(c, y) : new FormData(c)
                  Ms(
                    a,
                    { pending: !0, data: z, method: c.method, action: f },
                    null,
                    z
                  )
                }
              } else
                typeof f == 'function' &&
                  (E.preventDefault(),
                  (z = y ? bm(c, y) : new FormData(c)),
                  Ms(
                    a,
                    { pending: !0, data: z, method: c.method, action: f },
                    f,
                    z
                  ))
            },
            currentTarget: c,
          },
        ],
      })
    }
  }
  for (var ff = 0; ff < Qc.length; ff++) {
    var df = Qc[ff],
      iS = df.toLowerCase(),
      lS = df[0].toUpperCase() + df.slice(1)
    Ea(iS, 'on' + lS)
  }
  Ea(Wv, 'onAnimationEnd'),
    Ea(Jv, 'onAnimationIteration'),
    Ea(eg, 'onAnimationStart'),
    Ea('dblclick', 'onDoubleClick'),
    Ea('focusin', 'onFocus'),
    Ea('focusout', 'onBlur'),
    Ea(x1, 'onTransitionRun'),
    Ea(w1, 'onTransitionStart'),
    Ea(O1, 'onTransitionCancel'),
    Ea(tg, 'onTransitionEnd'),
    Rt('onMouseEnter', ['mouseout', 'mouseover']),
    Rt('onMouseLeave', ['mouseout', 'mouseover']),
    Rt('onPointerEnter', ['pointerout', 'pointerover']),
    Rt('onPointerLeave', ['pointerout', 'pointerover']),
    Bt(
      'onChange',
      'change click focusin focusout input keydown keyup selectionchange'.split(
        ' '
      )
    ),
    Bt(
      'onSelect',
      'focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange'.split(
        ' '
      )
    ),
    Bt('onBeforeInput', ['compositionend', 'keypress', 'textInput', 'paste']),
    Bt(
      'onCompositionEnd',
      'compositionend focusout keydown keypress keyup mousedown'.split(' ')
    ),
    Bt(
      'onCompositionStart',
      'compositionstart focusout keydown keypress keyup mousedown'.split(' ')
    ),
    Bt(
      'onCompositionUpdate',
      'compositionupdate focusout keydown keypress keyup mousedown'.split(' ')
    )
  var ro =
      'abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting'.split(
        ' '
      ),
    oS = new Set(
      'beforetoggle cancel close invalid load scroll scrollend toggle'
        .split(' ')
        .concat(ro)
    )
  function Sm(e, t) {
    t = (t & 4) !== 0
    for (var a = 0; a < e.length; a++) {
      var o = e[a],
        c = o.event
      o = o.listeners
      e: {
        var f = void 0
        if (t)
          for (var y = o.length - 1; 0 <= y; y--) {
            var E = o[y],
              z = E.instance,
              F = E.currentTarget
            if (((E = E.listener), z !== f && c.isPropagationStopped())) break e
            ;(f = E), (c.currentTarget = F)
            try {
              f(c)
            } catch (re) {
              Cu(re)
            }
            ;(c.currentTarget = null), (f = z)
          }
        else
          for (y = 0; y < o.length; y++) {
            if (
              ((E = o[y]),
              (z = E.instance),
              (F = E.currentTarget),
              (E = E.listener),
              z !== f && c.isPropagationStopped())
            )
              break e
            ;(f = E), (c.currentTarget = F)
            try {
              f(c)
            } catch (re) {
              Cu(re)
            }
            ;(c.currentTarget = null), (f = z)
          }
      }
    }
  }
  function ke(e, t) {
    var a = t[pa]
    a === void 0 && (a = t[pa] = new Set())
    var o = e + '__bubble'
    a.has(o) || (Cm(t, e, 2, !1), a.add(o))
  }
  function vf(e, t, a) {
    var o = 0
    t && (o |= 4), Cm(a, e, o, t)
  }
  var Du = '_reactListening' + Math.random().toString(36).slice(2)
  function gf(e) {
    if (!e[Du]) {
      ;(e[Du] = !0),
        ya.forEach(function (a) {
          a !== 'selectionchange' && (oS.has(a) || vf(a, !1, e), vf(a, !0, e))
        })
      var t = e.nodeType === 9 ? e : e.ownerDocument
      t === null || t[Du] || ((t[Du] = !0), vf('selectionchange', !1, t))
    }
  }
  function Cm(e, t, a, o) {
    switch (Xm(t)) {
      case 2:
        var c = jS
        break
      case 8:
        c = DS
        break
      default:
        c = Af
    }
    ;(a = c.bind(null, t, a, e)),
      (c = void 0),
      !Ee ||
        (t !== 'touchstart' && t !== 'touchmove' && t !== 'wheel') ||
        (c = !0),
      o
        ? c !== void 0
          ? e.addEventListener(t, a, { capture: !0, passive: c })
          : e.addEventListener(t, a, !0)
        : c !== void 0
          ? e.addEventListener(t, a, { passive: c })
          : e.addEventListener(t, a, !1)
  }
  function hf(e, t, a, o, c) {
    var f = o
    if ((t & 1) === 0 && (t & 2) === 0 && o !== null)
      e: for (;;) {
        if (o === null) return
        var y = o.tag
        if (y === 3 || y === 4) {
          var E = o.stateNode.containerInfo
          if (E === c) break
          if (y === 4)
            for (y = o.return; y !== null; ) {
              var z = y.tag
              if ((z === 3 || z === 4) && y.stateNode.containerInfo === c)
                return
              y = y.return
            }
          for (; E !== null; ) {
            if (((y = nn(E)), y === null)) return
            if (((z = y.tag), z === 5 || z === 6 || z === 26 || z === 27)) {
              o = f = y
              continue e
            }
            E = E.parentNode
          }
        }
        o = o.return
      }
    Xr(function () {
      var F = f,
        re = _a(a),
        le = []
      e: {
        var X = ng.get(e)
        if (X !== void 0) {
          var Q = Zo,
            Ae = e
          switch (e) {
            case 'keypress':
              if (Yr(a) === 0) break e
            case 'keydown':
            case 'keyup':
              Q = t1
              break
            case 'focusin':
              ;(Ae = 'focus'), (Q = Vc)
              break
            case 'focusout':
              ;(Ae = 'blur'), (Q = Vc)
              break
            case 'beforeblur':
            case 'afterblur':
              Q = Vc
              break
            case 'click':
              if (a.button === 2) break e
            case 'auxclick':
            case 'dblclick':
            case 'mousedown':
            case 'mousemove':
            case 'mouseup':
            case 'mouseout':
            case 'mouseover':
            case 'contextmenu':
              Q = zv
              break
            case 'drag':
            case 'dragend':
            case 'dragenter':
            case 'dragexit':
            case 'dragleave':
            case 'dragover':
            case 'dragstart':
            case 'drop':
              Q = Gb
              break
            case 'touchcancel':
            case 'touchend':
            case 'touchmove':
            case 'touchstart':
              Q = r1
              break
            case Wv:
            case Jv:
            case eg:
              Q = Yb
              break
            case tg:
              Q = l1
              break
            case 'scroll':
            case 'scrollend':
              Q = Fb
              break
            case 'wheel':
              Q = u1
              break
            case 'copy':
            case 'cut':
            case 'paste':
              Q = Qb
              break
            case 'gotpointercapture':
            case 'lostpointercapture':
            case 'pointercancel':
            case 'pointerdown':
            case 'pointermove':
            case 'pointerout':
            case 'pointerover':
            case 'pointerup':
              Q = Nv
              break
            case 'toggle':
            case 'beforetoggle':
              Q = s1
          }
          var we = (t & 4) !== 0,
            pt = !we && (e === 'scroll' || e === 'scrollend'),
            B = we ? (X !== null ? X + 'Capture' : null) : X
          we = []
          for (var D = F, U; D !== null; ) {
            var ie = D
            if (
              ((U = ie.stateNode),
              (ie = ie.tag),
              (ie !== 5 && ie !== 26 && ie !== 27) ||
                U === null ||
                B === null ||
                ((ie = Xa(D, B)), ie != null && we.push(io(D, ie, U))),
              pt)
            )
              break
            D = D.return
          }
          0 < we.length &&
            ((X = new Q(X, Ae, null, a, re)),
            le.push({ event: X, listeners: we }))
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((X = e === 'mouseover' || e === 'pointerover'),
            (Q = e === 'mouseout' || e === 'pointerout'),
            X &&
              a !== Wt &&
              (Ae = a.relatedTarget || a.fromElement) &&
              (nn(Ae) || Ae[Xe]))
          )
            break e
          if (
            (Q || X) &&
            ((X =
              re.window === re
                ? re
                : (X = re.ownerDocument)
                  ? X.defaultView || X.parentWindow
                  : window),
            Q
              ? ((Ae = a.relatedTarget || a.toElement),
                (Q = F),
                (Ae = Ae ? nn(Ae) : null),
                Ae !== null &&
                  ((pt = s(Ae)),
                  (we = Ae.tag),
                  Ae !== pt || (we !== 5 && we !== 27 && we !== 6)) &&
                  (Ae = null))
              : ((Q = null), (Ae = F)),
            Q !== Ae)
          ) {
            if (
              ((we = zv),
              (ie = 'onMouseLeave'),
              (B = 'onMouseEnter'),
              (D = 'mouse'),
              (e === 'pointerout' || e === 'pointerover') &&
                ((we = Nv),
                (ie = 'onPointerLeave'),
                (B = 'onPointerEnter'),
                (D = 'pointer')),
              (pt = Q == null ? X : gn(Q)),
              (U = Ae == null ? X : gn(Ae)),
              (X = new we(ie, D + 'leave', Q, a, re)),
              (X.target = pt),
              (X.relatedTarget = U),
              (ie = null),
              nn(re) === F &&
                ((we = new we(B, D + 'enter', Ae, a, re)),
                (we.target = U),
                (we.relatedTarget = pt),
                (ie = we)),
              (pt = ie),
              Q && Ae)
            )
              t: {
                for (we = Q, B = Ae, D = 0, U = we; U; U = Ii(U)) D++
                for (U = 0, ie = B; ie; ie = Ii(ie)) U++
                for (; 0 < D - U; ) (we = Ii(we)), D--
                for (; 0 < U - D; ) (B = Ii(B)), U--
                for (; D--; ) {
                  if (we === B || (B !== null && we === B.alternate)) break t
                  ;(we = Ii(we)), (B = Ii(B))
                }
                we = null
              }
            else we = null
            Q !== null && Em(le, X, Q, we, !1),
              Ae !== null && pt !== null && Em(le, pt, Ae, we, !0)
          }
        }
        e: {
          if (
            ((X = F ? gn(F) : window),
            (Q = X.nodeName && X.nodeName.toLowerCase()),
            Q === 'select' || (Q === 'input' && X.type === 'file'))
          )
            var ge = Fv
          else if (Vv(X))
            if (qv) ge = S1
            else {
              ge = y1
              var Ge = p1
            }
          else
            (Q = X.nodeName),
              !Q ||
              Q.toLowerCase() !== 'input' ||
              (X.type !== 'checkbox' && X.type !== 'radio')
                ? F && Rn(F.elementType) && (ge = Fv)
                : (ge = b1)
          if (ge && (ge = ge(e, F))) {
            Uv(le, ge, a, re)
            break e
          }
          Ge && Ge(e, X, F),
            e === 'focusout' &&
              F &&
              X.type === 'number' &&
              F.memoizedProps.value != null &&
              Gr(X, 'number', X.value)
        }
        switch (((Ge = F ? gn(F) : window), e)) {
          case 'focusin':
            ;(Vv(Ge) || Ge.contentEditable === 'true') &&
              ((Ri = Ge), (Xc = F), (zl = null))
            break
          case 'focusout':
            zl = Xc = Ri = null
            break
          case 'mousedown':
            Yc = !0
            break
          case 'contextmenu':
          case 'mouseup':
          case 'dragend':
            ;(Yc = !1), Kv(le, a, re)
            break
          case 'selectionchange':
            if (E1) break
          case 'keydown':
          case 'keyup':
            Kv(le, a, re)
        }
        var me
        if (Fc)
          e: {
            switch (e) {
              case 'compositionstart':
                var Te = 'onCompositionStart'
                break e
              case 'compositionend':
                Te = 'onCompositionEnd'
                break e
              case 'compositionupdate':
                Te = 'onCompositionUpdate'
                break e
            }
            Te = void 0
          }
        else
          Ti
            ? Bv(e, a) && (Te = 'onCompositionEnd')
            : e === 'keydown' &&
              a.keyCode === 229 &&
              (Te = 'onCompositionStart')
        Te &&
          (jv &&
            a.locale !== 'ko' &&
            (Ti || Te !== 'onCompositionStart'
              ? Te === 'onCompositionEnd' && Ti && (me = Oi())
              : ((ot = re),
                (gt = 'value' in ot ? ot.value : ot.textContent),
                (Ti = !0))),
          (Ge = Hu(F, Te)),
          0 < Ge.length &&
            ((Te = new $v(Te, e, null, a, re)),
            le.push({ event: Te, listeners: Ge }),
            me
              ? (Te.data = me)
              : ((me = Lv(a)), me !== null && (Te.data = me)))),
          (me = d1 ? v1(e, a) : g1(e, a)) &&
            ((Te = Hu(F, 'onBeforeInput')),
            0 < Te.length &&
              ((Ge = new $v('onBeforeInput', 'beforeinput', null, a, re)),
              le.push({ event: Ge, listeners: Te }),
              (Ge.data = me))),
          rS(le, e, F, a, re)
      }
      Sm(le, t)
    })
  }
  function io(e, t, a) {
    return { instance: e, listener: t, currentTarget: a }
  }
  function Hu(e, t) {
    for (var a = t + 'Capture', o = []; e !== null; ) {
      var c = e,
        f = c.stateNode
      if (
        ((c = c.tag),
        (c !== 5 && c !== 26 && c !== 27) ||
          f === null ||
          ((c = Xa(e, a)),
          c != null && o.unshift(io(e, c, f)),
          (c = Xa(e, t)),
          c != null && o.push(io(e, c, f))),
        e.tag === 3)
      )
        return o
      e = e.return
    }
    return []
  }
  function Ii(e) {
    if (e === null) return null
    do e = e.return
    while (e && e.tag !== 5 && e.tag !== 27)
    return e || null
  }
  function Em(e, t, a, o, c) {
    for (var f = t._reactName, y = []; a !== null && a !== o; ) {
      var E = a,
        z = E.alternate,
        F = E.stateNode
      if (((E = E.tag), z !== null && z === o)) break
      ;(E !== 5 && E !== 26 && E !== 27) ||
        F === null ||
        ((z = F),
        c
          ? ((F = Xa(a, f)), F != null && y.unshift(io(a, F, z)))
          : c || ((F = Xa(a, f)), F != null && y.push(io(a, F, z)))),
        (a = a.return)
    }
    y.length !== 0 && e.push({ event: t, listeners: y })
  }
  var uS = /\r\n?/g,
    cS = /\u0000|\uFFFD/g
  function xm(e) {
    return (typeof e == 'string' ? e : '' + e)
      .replace(
        uS,
        `
`
      )
      .replace(cS, '')
  }
  function wm(e, t) {
    return (t = xm(t)), xm(e) === t
  }
  function Bu() {}
  function mt(e, t, a, o, c, f) {
    switch (a) {
      case 'children':
        typeof o == 'string'
          ? t === 'body' || (t === 'textarea' && o === '') || Ca(e, o)
          : (typeof o == 'number' || typeof o == 'bigint') &&
            t !== 'body' &&
            Ca(e, '' + o)
        break
      case 'className':
        Fa(e, 'class', o)
        break
      case 'tabIndex':
        Fa(e, 'tabindex', o)
        break
      case 'dir':
      case 'role':
      case 'viewBox':
      case 'width':
      case 'height':
        Fa(e, a, o)
        break
      case 'style':
        dr(e, o, f)
        break
      case 'data':
        if (t !== 'object') {
          Fa(e, 'data', o)
          break
        }
      case 'src':
      case 'href':
        if (o === '' && (t !== 'a' || a !== 'href')) {
          e.removeAttribute(a)
          break
        }
        if (
          o == null ||
          typeof o == 'function' ||
          typeof o == 'symbol' ||
          typeof o == 'boolean'
        ) {
          e.removeAttribute(a)
          break
        }
        ;(o = Pr('' + o)), e.setAttribute(a, o)
        break
      case 'action':
      case 'formAction':
        if (typeof o == 'function') {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          )
          break
        } else
          typeof f == 'function' &&
            (a === 'formAction'
              ? (t !== 'input' && mt(e, t, 'name', c.name, c, null),
                mt(e, t, 'formEncType', c.formEncType, c, null),
                mt(e, t, 'formMethod', c.formMethod, c, null),
                mt(e, t, 'formTarget', c.formTarget, c, null))
              : (mt(e, t, 'encType', c.encType, c, null),
                mt(e, t, 'method', c.method, c, null),
                mt(e, t, 'target', c.target, c, null)))
        if (o == null || typeof o == 'symbol' || typeof o == 'boolean') {
          e.removeAttribute(a)
          break
        }
        ;(o = Pr('' + o)), e.setAttribute(a, o)
        break
      case 'onClick':
        o != null && (e.onclick = Bu)
        break
      case 'onScroll':
        o != null && ke('scroll', e)
        break
      case 'onScrollEnd':
        o != null && ke('scrollend', e)
        break
      case 'dangerouslySetInnerHTML':
        if (o != null) {
          if (typeof o != 'object' || !('__html' in o)) throw Error(l(61))
          if (((a = o.__html), a != null)) {
            if (c.children != null) throw Error(l(60))
            e.innerHTML = a
          }
        }
        break
      case 'multiple':
        e.multiple = o && typeof o != 'function' && typeof o != 'symbol'
        break
      case 'muted':
        e.muted = o && typeof o != 'function' && typeof o != 'symbol'
        break
      case 'suppressContentEditableWarning':
      case 'suppressHydrationWarning':
      case 'defaultValue':
      case 'defaultChecked':
      case 'innerHTML':
      case 'ref':
        break
      case 'autoFocus':
        break
      case 'xlinkHref':
        if (
          o == null ||
          typeof o == 'function' ||
          typeof o == 'boolean' ||
          typeof o == 'symbol'
        ) {
          e.removeAttribute('xlink:href')
          break
        }
        ;(a = Pr('' + o)),
          e.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', a)
        break
      case 'contentEditable':
      case 'spellCheck':
      case 'draggable':
      case 'value':
      case 'autoReverse':
      case 'externalResourcesRequired':
      case 'focusable':
      case 'preserveAlpha':
        o != null && typeof o != 'function' && typeof o != 'symbol'
          ? e.setAttribute(a, '' + o)
          : e.removeAttribute(a)
        break
      case 'inert':
      case 'allowFullScreen':
      case 'async':
      case 'autoPlay':
      case 'controls':
      case 'default':
      case 'defer':
      case 'disabled':
      case 'disablePictureInPicture':
      case 'disableRemotePlayback':
      case 'formNoValidate':
      case 'hidden':
      case 'loop':
      case 'noModule':
      case 'noValidate':
      case 'open':
      case 'playsInline':
      case 'readOnly':
      case 'required':
      case 'reversed':
      case 'scoped':
      case 'seamless':
      case 'itemScope':
        o && typeof o != 'function' && typeof o != 'symbol'
          ? e.setAttribute(a, '')
          : e.removeAttribute(a)
        break
      case 'capture':
      case 'download':
        o === !0
          ? e.setAttribute(a, '')
          : o !== !1 &&
              o != null &&
              typeof o != 'function' &&
              typeof o != 'symbol'
            ? e.setAttribute(a, o)
            : e.removeAttribute(a)
        break
      case 'cols':
      case 'rows':
      case 'size':
      case 'span':
        o != null &&
        typeof o != 'function' &&
        typeof o != 'symbol' &&
        !isNaN(o) &&
        1 <= o
          ? e.setAttribute(a, o)
          : e.removeAttribute(a)
        break
      case 'rowSpan':
      case 'start':
        o == null || typeof o == 'function' || typeof o == 'symbol' || isNaN(o)
          ? e.removeAttribute(a)
          : e.setAttribute(a, o)
        break
      case 'popover':
        ke('beforetoggle', e), ke('toggle', e), cr(e, 'popover', o)
        break
      case 'xlinkActuate':
        Tn(e, 'http://www.w3.org/1999/xlink', 'xlink:actuate', o)
        break
      case 'xlinkArcrole':
        Tn(e, 'http://www.w3.org/1999/xlink', 'xlink:arcrole', o)
        break
      case 'xlinkRole':
        Tn(e, 'http://www.w3.org/1999/xlink', 'xlink:role', o)
        break
      case 'xlinkShow':
        Tn(e, 'http://www.w3.org/1999/xlink', 'xlink:show', o)
        break
      case 'xlinkTitle':
        Tn(e, 'http://www.w3.org/1999/xlink', 'xlink:title', o)
        break
      case 'xlinkType':
        Tn(e, 'http://www.w3.org/1999/xlink', 'xlink:type', o)
        break
      case 'xmlBase':
        Tn(e, 'http://www.w3.org/XML/1998/namespace', 'xml:base', o)
        break
      case 'xmlLang':
        Tn(e, 'http://www.w3.org/XML/1998/namespace', 'xml:lang', o)
        break
      case 'xmlSpace':
        Tn(e, 'http://www.w3.org/XML/1998/namespace', 'xml:space', o)
        break
      case 'is':
        cr(e, 'is', o)
        break
      case 'innerText':
      case 'textContent':
        break
      default:
        ;(!(2 < a.length) ||
          (a[0] !== 'o' && a[0] !== 'O') ||
          (a[1] !== 'n' && a[1] !== 'N')) &&
          ((a = wl.get(a) || a), cr(e, a, o))
    }
  }
  function mf(e, t, a, o, c, f) {
    switch (a) {
      case 'style':
        dr(e, o, f)
        break
      case 'dangerouslySetInnerHTML':
        if (o != null) {
          if (typeof o != 'object' || !('__html' in o)) throw Error(l(61))
          if (((a = o.__html), a != null)) {
            if (c.children != null) throw Error(l(60))
            e.innerHTML = a
          }
        }
        break
      case 'children':
        typeof o == 'string'
          ? Ca(e, o)
          : (typeof o == 'number' || typeof o == 'bigint') && Ca(e, '' + o)
        break
      case 'onScroll':
        o != null && ke('scroll', e)
        break
      case 'onScrollEnd':
        o != null && ke('scrollend', e)
        break
      case 'onClick':
        o != null && (e.onclick = Bu)
        break
      case 'suppressContentEditableWarning':
      case 'suppressHydrationWarning':
      case 'innerHTML':
      case 'ref':
        break
      case 'innerText':
      case 'textContent':
        break
      default:
        if (!ea.hasOwnProperty(a))
          e: {
            if (
              a[0] === 'o' &&
              a[1] === 'n' &&
              ((c = a.endsWith('Capture')),
              (t = a.slice(2, c ? a.length - 7 : void 0)),
              (f = e[Ht] || null),
              (f = f != null ? f[a] : null),
              typeof f == 'function' && e.removeEventListener(t, f, c),
              typeof o == 'function')
            ) {
              typeof f != 'function' &&
                f !== null &&
                (a in e
                  ? (e[a] = null)
                  : e.hasAttribute(a) && e.removeAttribute(a)),
                e.addEventListener(t, o, c)
              break e
            }
            a in e ? (e[a] = o) : o === !0 ? e.setAttribute(a, '') : cr(e, a, o)
          }
    }
  }
  function dn(e, t, a) {
    switch (t) {
      case 'div':
      case 'span':
      case 'svg':
      case 'path':
      case 'a':
      case 'g':
      case 'p':
      case 'li':
        break
      case 'img':
        ke('error', e), ke('load', e)
        var o = !1,
          c = !1,
          f
        for (f in a)
          if (a.hasOwnProperty(f)) {
            var y = a[f]
            if (y != null)
              switch (f) {
                case 'src':
                  o = !0
                  break
                case 'srcSet':
                  c = !0
                  break
                case 'children':
                case 'dangerouslySetInnerHTML':
                  throw Error(l(137, t))
                default:
                  mt(e, t, f, y, a, null)
              }
          }
        c && mt(e, t, 'srcSet', a.srcSet, a, null),
          o && mt(e, t, 'src', a.src, a, null)
        return
      case 'input':
        ke('invalid', e)
        var E = (f = y = c = null),
          z = null,
          F = null
        for (o in a)
          if (a.hasOwnProperty(o)) {
            var re = a[o]
            if (re != null)
              switch (o) {
                case 'name':
                  c = re
                  break
                case 'type':
                  y = re
                  break
                case 'checked':
                  z = re
                  break
                case 'defaultChecked':
                  F = re
                  break
                case 'value':
                  f = re
                  break
                case 'defaultValue':
                  E = re
                  break
                case 'children':
                case 'dangerouslySetInnerHTML':
                  if (re != null) throw Error(l(137, t))
                  break
                default:
                  mt(e, t, o, re, a, null)
              }
          }
        Ci(e, f, E, z, F, y, c, !1), Cn(e)
        return
      case 'select':
        ke('invalid', e), (o = y = f = null)
        for (c in a)
          if (a.hasOwnProperty(c) && ((E = a[c]), E != null))
            switch (c) {
              case 'value':
                f = E
                break
              case 'defaultValue':
                y = E
                break
              case 'multiple':
                o = E
              default:
                mt(e, t, c, E, a, null)
            }
        ;(t = f),
          (a = y),
          (e.multiple = !!o),
          t != null ? Sa(e, !!o, t, !1) : a != null && Sa(e, !!o, a, !0)
        return
      case 'textarea':
        ke('invalid', e), (f = c = o = null)
        for (y in a)
          if (a.hasOwnProperty(y) && ((E = a[y]), E != null))
            switch (y) {
              case 'value':
                o = E
                break
              case 'defaultValue':
                c = E
                break
              case 'children':
                f = E
                break
              case 'dangerouslySetInnerHTML':
                if (E != null) throw Error(l(91))
                break
              default:
                mt(e, t, y, E, a, null)
            }
        xi(e, o, c, f), Cn(e)
        return
      case 'option':
        for (z in a)
          if (a.hasOwnProperty(z) && ((o = a[z]), o != null))
            switch (z) {
              case 'selected':
                e.selected = o && typeof o != 'function' && typeof o != 'symbol'
                break
              default:
                mt(e, t, z, o, a, null)
            }
        return
      case 'dialog':
        ke('beforetoggle', e), ke('toggle', e), ke('cancel', e), ke('close', e)
        break
      case 'iframe':
      case 'object':
        ke('load', e)
        break
      case 'video':
      case 'audio':
        for (o = 0; o < ro.length; o++) ke(ro[o], e)
        break
      case 'image':
        ke('error', e), ke('load', e)
        break
      case 'details':
        ke('toggle', e)
        break
      case 'embed':
      case 'source':
      case 'link':
        ke('error', e), ke('load', e)
      case 'area':
      case 'base':
      case 'br':
      case 'col':
      case 'hr':
      case 'keygen':
      case 'meta':
      case 'param':
      case 'track':
      case 'wbr':
      case 'menuitem':
        for (F in a)
          if (a.hasOwnProperty(F) && ((o = a[F]), o != null))
            switch (F) {
              case 'children':
              case 'dangerouslySetInnerHTML':
                throw Error(l(137, t))
              default:
                mt(e, t, F, o, a, null)
            }
        return
      default:
        if (Rn(t)) {
          for (re in a)
            a.hasOwnProperty(re) &&
              ((o = a[re]), o !== void 0 && mf(e, t, re, o, a, void 0))
          return
        }
    }
    for (E in a)
      a.hasOwnProperty(E) && ((o = a[E]), o != null && mt(e, t, E, o, a, null))
  }
  function sS(e, t, a, o) {
    switch (t) {
      case 'div':
      case 'span':
      case 'svg':
      case 'path':
      case 'a':
      case 'g':
      case 'p':
      case 'li':
        break
      case 'input':
        var c = null,
          f = null,
          y = null,
          E = null,
          z = null,
          F = null,
          re = null
        for (Q in a) {
          var le = a[Q]
          if (a.hasOwnProperty(Q) && le != null)
            switch (Q) {
              case 'checked':
                break
              case 'value':
                break
              case 'defaultValue':
                z = le
              default:
                o.hasOwnProperty(Q) || mt(e, t, Q, null, o, le)
            }
        }
        for (var X in o) {
          var Q = o[X]
          if (((le = a[X]), o.hasOwnProperty(X) && (Q != null || le != null)))
            switch (X) {
              case 'type':
                f = Q
                break
              case 'name':
                c = Q
                break
              case 'checked':
                F = Q
                break
              case 'defaultChecked':
                re = Q
                break
              case 'value':
                y = Q
                break
              case 'defaultValue':
                E = Q
                break
              case 'children':
              case 'dangerouslySetInnerHTML':
                if (Q != null) throw Error(l(137, t))
                break
              default:
                Q !== le && mt(e, t, X, Q, o, le)
            }
        }
        qr(e, y, E, z, F, re, f, c)
        return
      case 'select':
        Q = y = E = X = null
        for (f in a)
          if (((z = a[f]), a.hasOwnProperty(f) && z != null))
            switch (f) {
              case 'value':
                break
              case 'multiple':
                Q = z
              default:
                o.hasOwnProperty(f) || mt(e, t, f, null, o, z)
            }
        for (c in o)
          if (
            ((f = o[c]),
            (z = a[c]),
            o.hasOwnProperty(c) && (f != null || z != null))
          )
            switch (c) {
              case 'value':
                X = f
                break
              case 'defaultValue':
                E = f
                break
              case 'multiple':
                y = f
              default:
                f !== z && mt(e, t, c, f, o, z)
            }
        ;(t = E),
          (a = y),
          (o = Q),
          X != null
            ? Sa(e, !!a, X, !1)
            : !!o != !!a &&
              (t != null ? Sa(e, !!a, t, !0) : Sa(e, !!a, a ? [] : '', !1))
        return
      case 'textarea':
        Q = X = null
        for (E in a)
          if (
            ((c = a[E]),
            a.hasOwnProperty(E) && c != null && !o.hasOwnProperty(E))
          )
            switch (E) {
              case 'value':
                break
              case 'children':
                break
              default:
                mt(e, t, E, null, o, c)
            }
        for (y in o)
          if (
            ((c = o[y]),
            (f = a[y]),
            o.hasOwnProperty(y) && (c != null || f != null))
          )
            switch (y) {
              case 'value':
                X = c
                break
              case 'defaultValue':
                Q = c
                break
              case 'children':
                break
              case 'dangerouslySetInnerHTML':
                if (c != null) throw Error(l(91))
                break
              default:
                c !== f && mt(e, t, y, c, o, f)
            }
        Ei(e, X, Q)
        return
      case 'option':
        for (var Ae in a)
          if (
            ((X = a[Ae]),
            a.hasOwnProperty(Ae) && X != null && !o.hasOwnProperty(Ae))
          )
            switch (Ae) {
              case 'selected':
                e.selected = !1
                break
              default:
                mt(e, t, Ae, null, o, X)
            }
        for (z in o)
          if (
            ((X = o[z]),
            (Q = a[z]),
            o.hasOwnProperty(z) && X !== Q && (X != null || Q != null))
          )
            switch (z) {
              case 'selected':
                e.selected = X && typeof X != 'function' && typeof X != 'symbol'
                break
              default:
                mt(e, t, z, X, o, Q)
            }
        return
      case 'img':
      case 'link':
      case 'area':
      case 'base':
      case 'br':
      case 'col':
      case 'embed':
      case 'hr':
      case 'keygen':
      case 'meta':
      case 'param':
      case 'source':
      case 'track':
      case 'wbr':
      case 'menuitem':
        for (var we in a)
          (X = a[we]),
            a.hasOwnProperty(we) &&
              X != null &&
              !o.hasOwnProperty(we) &&
              mt(e, t, we, null, o, X)
        for (F in o)
          if (
            ((X = o[F]),
            (Q = a[F]),
            o.hasOwnProperty(F) && X !== Q && (X != null || Q != null))
          )
            switch (F) {
              case 'children':
              case 'dangerouslySetInnerHTML':
                if (X != null) throw Error(l(137, t))
                break
              default:
                mt(e, t, F, X, o, Q)
            }
        return
      default:
        if (Rn(t)) {
          for (var pt in a)
            (X = a[pt]),
              a.hasOwnProperty(pt) &&
                X !== void 0 &&
                !o.hasOwnProperty(pt) &&
                mf(e, t, pt, void 0, o, X)
          for (re in o)
            (X = o[re]),
              (Q = a[re]),
              !o.hasOwnProperty(re) ||
                X === Q ||
                (X === void 0 && Q === void 0) ||
                mf(e, t, re, X, o, Q)
          return
        }
    }
    for (var B in a)
      (X = a[B]),
        a.hasOwnProperty(B) &&
          X != null &&
          !o.hasOwnProperty(B) &&
          mt(e, t, B, null, o, X)
    for (le in o)
      (X = o[le]),
        (Q = a[le]),
        !o.hasOwnProperty(le) ||
          X === Q ||
          (X == null && Q == null) ||
          mt(e, t, le, X, o, Q)
  }
  var pf = null,
    yf = null
  function Lu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument
  }
  function Om(e) {
    switch (e) {
      case 'http://www.w3.org/2000/svg':
        return 1
      case 'http://www.w3.org/1998/Math/MathML':
        return 2
      default:
        return 0
    }
  }
  function Tm(e, t) {
    if (e === 0)
      switch (t) {
        case 'svg':
          return 1
        case 'math':
          return 2
        default:
          return 0
      }
    return e === 1 && t === 'foreignObject' ? 0 : e
  }
  function bf(e, t) {
    return (
      e === 'textarea' ||
      e === 'noscript' ||
      typeof t.children == 'string' ||
      typeof t.children == 'number' ||
      typeof t.children == 'bigint' ||
      (typeof t.dangerouslySetInnerHTML == 'object' &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    )
  }
  var Sf = null
  function fS() {
    var e = window.event
    return e && e.type === 'popstate'
      ? e === Sf
        ? !1
        : ((Sf = e), !0)
      : ((Sf = null), !1)
  }
  var Rm = typeof setTimeout == 'function' ? setTimeout : void 0,
    dS = typeof clearTimeout == 'function' ? clearTimeout : void 0,
    Am = typeof Promise == 'function' ? Promise : void 0,
    vS =
      typeof queueMicrotask == 'function'
        ? queueMicrotask
        : typeof Am < 'u'
          ? function (e) {
              return Am.resolve(null).then(e).catch(gS)
            }
          : Rm
  function gS(e) {
    setTimeout(function () {
      throw e
    })
  }
  function Mr(e) {
    return e === 'head'
  }
  function Mm(e, t) {
    var a = t,
      o = 0,
      c = 0
    do {
      var f = a.nextSibling
      if ((e.removeChild(a), f && f.nodeType === 8))
        if (((a = f.data), a === '/$')) {
          if (0 < o && 8 > o) {
            a = o
            var y = e.ownerDocument
            if ((a & 1 && lo(y.documentElement), a & 2 && lo(y.body), a & 4))
              for (a = y.head, lo(a), y = a.firstChild; y; ) {
                var E = y.nextSibling,
                  z = y.nodeName
                y[Yt] ||
                  z === 'SCRIPT' ||
                  z === 'STYLE' ||
                  (z === 'LINK' && y.rel.toLowerCase() === 'stylesheet') ||
                  a.removeChild(y),
                  (y = E)
              }
          }
          if (c === 0) {
            e.removeChild(f), ho(t)
            return
          }
          c--
        } else
          a === '$' || a === '$?' || a === '$!'
            ? c++
            : (o = a.charCodeAt(0) - 48)
      else o = 0
      a = f
    } while (a)
    ho(t)
  }
  function Cf(e) {
    var t = e.firstChild
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t
      switch (((t = t.nextSibling), a.nodeName)) {
        case 'HTML':
        case 'HEAD':
        case 'BODY':
          Cf(a), kt(a)
          continue
        case 'SCRIPT':
        case 'STYLE':
          continue
        case 'LINK':
          if (a.rel.toLowerCase() === 'stylesheet') continue
      }
      e.removeChild(a)
    }
  }
  function hS(e, t, a, o) {
    for (; e.nodeType === 1; ) {
      var c = a
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!o && (e.nodeName !== 'INPUT' || e.type !== 'hidden')) break
      } else if (o) {
        if (!e[Yt])
          switch (t) {
            case 'meta':
              if (!e.hasAttribute('itemprop')) break
              return e
            case 'link':
              if (
                ((f = e.getAttribute('rel')),
                f === 'stylesheet' && e.hasAttribute('data-precedence'))
              )
                break
              if (
                f !== c.rel ||
                e.getAttribute('href') !==
                  (c.href == null || c.href === '' ? null : c.href) ||
                e.getAttribute('crossorigin') !==
                  (c.crossOrigin == null ? null : c.crossOrigin) ||
                e.getAttribute('title') !== (c.title == null ? null : c.title)
              )
                break
              return e
            case 'style':
              if (e.hasAttribute('data-precedence')) break
              return e
            case 'script':
              if (
                ((f = e.getAttribute('src')),
                (f !== (c.src == null ? null : c.src) ||
                  e.getAttribute('type') !== (c.type == null ? null : c.type) ||
                  e.getAttribute('crossorigin') !==
                    (c.crossOrigin == null ? null : c.crossOrigin)) &&
                  f &&
                  e.hasAttribute('async') &&
                  !e.hasAttribute('itemprop'))
              )
                break
              return e
            default:
              return e
          }
      } else if (t === 'input' && e.type === 'hidden') {
        var f = c.name == null ? null : '' + c.name
        if (c.type === 'hidden' && e.getAttribute('name') === f) return e
      } else return e
      if (((e = wa(e.nextSibling)), e === null)) break
    }
    return null
  }
  function mS(e, t, a) {
    if (t === '') return null
    for (; e.nodeType !== 3; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== 'INPUT' || e.type !== 'hidden') &&
          !a) ||
        ((e = wa(e.nextSibling)), e === null)
      )
        return null
    return e
  }
  function Ef(e) {
    return (
      e.data === '$!' ||
      (e.data === '$?' && e.ownerDocument.readyState === 'complete')
    )
  }
  function pS(e, t) {
    var a = e.ownerDocument
    if (e.data !== '$?' || a.readyState === 'complete') t()
    else {
      var o = function () {
        t(), a.removeEventListener('DOMContentLoaded', o)
      }
      a.addEventListener('DOMContentLoaded', o), (e._reactRetry = o)
    }
  }
  function wa(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType
      if (t === 1 || t === 3) break
      if (t === 8) {
        if (
          ((t = e.data),
          t === '$' || t === '$!' || t === '$?' || t === 'F!' || t === 'F')
        )
          break
        if (t === '/$') return null
      }
    }
    return e
  }
  var xf = null
  function _m(e) {
    e = e.previousSibling
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data
        if (a === '$' || a === '$!' || a === '$?') {
          if (t === 0) return e
          t--
        } else a === '/$' && t++
      }
      e = e.previousSibling
    }
    return null
  }
  function zm(e, t, a) {
    switch (((t = Lu(a)), e)) {
      case 'html':
        if (((e = t.documentElement), !e)) throw Error(l(452))
        return e
      case 'head':
        if (((e = t.head), !e)) throw Error(l(453))
        return e
      case 'body':
        if (((e = t.body), !e)) throw Error(l(454))
        return e
      default:
        throw Error(l(451))
    }
  }
  function lo(e) {
    for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0])
    kt(e)
  }
  var oa = new Map(),
    $m = new Set()
  function Vu(e) {
    return typeof e.getRootNode == 'function'
      ? e.getRootNode()
      : e.nodeType === 9
        ? e
        : e.ownerDocument
  }
  var lr = L.d
  L.d = { f: yS, r: bS, D: SS, C: CS, L: ES, m: xS, X: OS, S: wS, M: TS }
  function yS() {
    var e = lr.f(),
      t = _u()
    return e || t
  }
  function bS(e) {
    var t = On(e)
    t !== null && t.tag === 5 && t.type === 'form' ? Wg(t) : lr.r(e)
  }
  var Wi = typeof document > 'u' ? null : document
  function Nm(e, t, a) {
    var o = Wi
    if (o && typeof t == 'string' && t) {
      var c = rn(t)
      ;(c = 'link[rel="' + e + '"][href="' + c + '"]'),
        typeof a == 'string' && (c += '[crossorigin="' + a + '"]'),
        $m.has(c) ||
          ($m.add(c),
          (e = { rel: e, crossOrigin: a, href: t }),
          o.querySelector(c) === null &&
            ((t = o.createElement('link')),
            dn(t, 'link', e),
            tt(t),
            o.head.appendChild(t)))
    }
  }
  function SS(e) {
    lr.D(e), Nm('dns-prefetch', e, null)
  }
  function CS(e, t) {
    lr.C(e, t), Nm('preconnect', e, t)
  }
  function ES(e, t, a) {
    lr.L(e, t, a)
    var o = Wi
    if (o && e && t) {
      var c = 'link[rel="preload"][as="' + rn(t) + '"]'
      t === 'image' && a && a.imageSrcSet
        ? ((c += '[imagesrcset="' + rn(a.imageSrcSet) + '"]'),
          typeof a.imageSizes == 'string' &&
            (c += '[imagesizes="' + rn(a.imageSizes) + '"]'))
        : (c += '[href="' + rn(e) + '"]')
      var f = c
      switch (t) {
        case 'style':
          f = Ji(e)
          break
        case 'script':
          f = el(e)
      }
      oa.has(f) ||
        ((e = m(
          {
            rel: 'preload',
            href: t === 'image' && a && a.imageSrcSet ? void 0 : e,
            as: t,
          },
          a
        )),
        oa.set(f, e),
        o.querySelector(c) !== null ||
          (t === 'style' && o.querySelector(oo(f))) ||
          (t === 'script' && o.querySelector(uo(f))) ||
          ((t = o.createElement('link')),
          dn(t, 'link', e),
          tt(t),
          o.head.appendChild(t)))
    }
  }
  function xS(e, t) {
    lr.m(e, t)
    var a = Wi
    if (a && e) {
      var o = t && typeof t.as == 'string' ? t.as : 'script',
        c =
          'link[rel="modulepreload"][as="' + rn(o) + '"][href="' + rn(e) + '"]',
        f = c
      switch (o) {
        case 'audioworklet':
        case 'paintworklet':
        case 'serviceworker':
        case 'sharedworker':
        case 'worker':
        case 'script':
          f = el(e)
      }
      if (
        !oa.has(f) &&
        ((e = m({ rel: 'modulepreload', href: e }, t)),
        oa.set(f, e),
        a.querySelector(c) === null)
      ) {
        switch (o) {
          case 'audioworklet':
          case 'paintworklet':
          case 'serviceworker':
          case 'sharedworker':
          case 'worker':
          case 'script':
            if (a.querySelector(uo(f))) return
        }
        ;(o = a.createElement('link')),
          dn(o, 'link', e),
          tt(o),
          a.head.appendChild(o)
      }
    }
  }
  function wS(e, t, a) {
    lr.S(e, t, a)
    var o = Wi
    if (o && e) {
      var c = an(o).hoistableStyles,
        f = Ji(e)
      t = t || 'default'
      var y = c.get(f)
      if (!y) {
        var E = { loading: 0, preload: null }
        if ((y = o.querySelector(oo(f)))) E.loading = 5
        else {
          ;(e = m({ rel: 'stylesheet', href: e, 'data-precedence': t }, a)),
            (a = oa.get(f)) && wf(e, a)
          var z = (y = o.createElement('link'))
          tt(z),
            dn(z, 'link', e),
            (z._p = new Promise(function (F, re) {
              ;(z.onload = F), (z.onerror = re)
            })),
            z.addEventListener('load', function () {
              E.loading |= 1
            }),
            z.addEventListener('error', function () {
              E.loading |= 2
            }),
            (E.loading |= 4),
            Uu(y, t, o)
        }
        ;(y = { type: 'stylesheet', instance: y, count: 1, state: E }),
          c.set(f, y)
      }
    }
  }
  function OS(e, t) {
    lr.X(e, t)
    var a = Wi
    if (a && e) {
      var o = an(a).hoistableScripts,
        c = el(e),
        f = o.get(c)
      f ||
        ((f = a.querySelector(uo(c))),
        f ||
          ((e = m({ src: e, async: !0 }, t)),
          (t = oa.get(c)) && Of(e, t),
          (f = a.createElement('script')),
          tt(f),
          dn(f, 'link', e),
          a.head.appendChild(f)),
        (f = { type: 'script', instance: f, count: 1, state: null }),
        o.set(c, f))
    }
  }
  function TS(e, t) {
    lr.M(e, t)
    var a = Wi
    if (a && e) {
      var o = an(a).hoistableScripts,
        c = el(e),
        f = o.get(c)
      f ||
        ((f = a.querySelector(uo(c))),
        f ||
          ((e = m({ src: e, async: !0, type: 'module' }, t)),
          (t = oa.get(c)) && Of(e, t),
          (f = a.createElement('script')),
          tt(f),
          dn(f, 'link', e),
          a.head.appendChild(f)),
        (f = { type: 'script', instance: f, count: 1, state: null }),
        o.set(c, f))
    }
  }
  function jm(e, t, a, o) {
    var c = (c = ce.current) ? Vu(c) : null
    if (!c) throw Error(l(446))
    switch (e) {
      case 'meta':
      case 'title':
        return null
      case 'style':
        return typeof a.precedence == 'string' && typeof a.href == 'string'
          ? ((t = Ji(a.href)),
            (a = an(c).hoistableStyles),
            (o = a.get(t)),
            o ||
              ((o = { type: 'style', instance: null, count: 0, state: null }),
              a.set(t, o)),
            o)
          : { type: 'void', instance: null, count: 0, state: null }
      case 'link':
        if (
          a.rel === 'stylesheet' &&
          typeof a.href == 'string' &&
          typeof a.precedence == 'string'
        ) {
          e = Ji(a.href)
          var f = an(c).hoistableStyles,
            y = f.get(e)
          if (
            (y ||
              ((c = c.ownerDocument || c),
              (y = {
                type: 'stylesheet',
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              f.set(e, y),
              (f = c.querySelector(oo(e))) &&
                !f._p &&
                ((y.instance = f), (y.state.loading = 5)),
              oa.has(e) ||
                ((a = {
                  rel: 'preload',
                  as: 'style',
                  href: a.href,
                  crossOrigin: a.crossOrigin,
                  integrity: a.integrity,
                  media: a.media,
                  hrefLang: a.hrefLang,
                  referrerPolicy: a.referrerPolicy,
                }),
                oa.set(e, a),
                f || RS(c, e, a, y.state))),
            t && o === null)
          )
            throw Error(l(528, ''))
          return y
        }
        if (t && o !== null) throw Error(l(529, ''))
        return null
      case 'script':
        return (
          (t = a.async),
          (a = a.src),
          typeof a == 'string' &&
          t &&
          typeof t != 'function' &&
          typeof t != 'symbol'
            ? ((t = el(a)),
              (a = an(c).hoistableScripts),
              (o = a.get(t)),
              o ||
                ((o = {
                  type: 'script',
                  instance: null,
                  count: 0,
                  state: null,
                }),
                a.set(t, o)),
              o)
            : { type: 'void', instance: null, count: 0, state: null }
        )
      default:
        throw Error(l(444, e))
    }
  }
  function Ji(e) {
    return 'href="' + rn(e) + '"'
  }
  function oo(e) {
    return 'link[rel="stylesheet"][' + e + ']'
  }
  function Dm(e) {
    return m({}, e, { 'data-precedence': e.precedence, precedence: null })
  }
  function RS(e, t, a, o) {
    e.querySelector('link[rel="preload"][as="style"][' + t + ']')
      ? (o.loading = 1)
      : ((t = e.createElement('link')),
        (o.preload = t),
        t.addEventListener('load', function () {
          return (o.loading |= 1)
        }),
        t.addEventListener('error', function () {
          return (o.loading |= 2)
        }),
        dn(t, 'link', a),
        tt(t),
        e.head.appendChild(t))
  }
  function el(e) {
    return '[src="' + rn(e) + '"]'
  }
  function uo(e) {
    return 'script[async]' + e
  }
  function Hm(e, t, a) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case 'style':
          var o = e.querySelector('style[data-href~="' + rn(a.href) + '"]')
          if (o) return (t.instance = o), tt(o), o
          var c = m({}, a, {
            'data-href': a.href,
            'data-precedence': a.precedence,
            href: null,
            precedence: null,
          })
          return (
            (o = (e.ownerDocument || e).createElement('style')),
            tt(o),
            dn(o, 'style', c),
            Uu(o, a.precedence, e),
            (t.instance = o)
          )
        case 'stylesheet':
          c = Ji(a.href)
          var f = e.querySelector(oo(c))
          if (f) return (t.state.loading |= 4), (t.instance = f), tt(f), f
          ;(o = Dm(a)),
            (c = oa.get(c)) && wf(o, c),
            (f = (e.ownerDocument || e).createElement('link')),
            tt(f)
          var y = f
          return (
            (y._p = new Promise(function (E, z) {
              ;(y.onload = E), (y.onerror = z)
            })),
            dn(f, 'link', o),
            (t.state.loading |= 4),
            Uu(f, a.precedence, e),
            (t.instance = f)
          )
        case 'script':
          return (
            (f = el(a.src)),
            (c = e.querySelector(uo(f)))
              ? ((t.instance = c), tt(c), c)
              : ((o = a),
                (c = oa.get(f)) && ((o = m({}, a)), Of(o, c)),
                (e = e.ownerDocument || e),
                (c = e.createElement('script')),
                tt(c),
                dn(c, 'link', o),
                e.head.appendChild(c),
                (t.instance = c))
          )
        case 'void':
          return null
        default:
          throw Error(l(443, t.type))
      }
    else
      t.type === 'stylesheet' &&
        (t.state.loading & 4) === 0 &&
        ((o = t.instance), (t.state.loading |= 4), Uu(o, a.precedence, e))
    return t.instance
  }
  function Uu(e, t, a) {
    for (
      var o = a.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]'
        ),
        c = o.length ? o[o.length - 1] : null,
        f = c,
        y = 0;
      y < o.length;
      y++
    ) {
      var E = o[y]
      if (E.dataset.precedence === t) f = E
      else if (f !== c) break
    }
    f
      ? f.parentNode.insertBefore(e, f.nextSibling)
      : ((t = a.nodeType === 9 ? a.head : a), t.insertBefore(e, t.firstChild))
  }
  function wf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title)
  }
  function Of(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity)
  }
  var Fu = null
  function Bm(e, t, a) {
    if (Fu === null) {
      var o = new Map(),
        c = (Fu = new Map())
      c.set(a, o)
    } else (c = Fu), (o = c.get(a)), o || ((o = new Map()), c.set(a, o))
    if (o.has(e)) return o
    for (
      o.set(e, null), a = a.getElementsByTagName(e), c = 0;
      c < a.length;
      c++
    ) {
      var f = a[c]
      if (
        !(
          f[Yt] ||
          f[St] ||
          (e === 'link' && f.getAttribute('rel') === 'stylesheet')
        ) &&
        f.namespaceURI !== 'http://www.w3.org/2000/svg'
      ) {
        var y = f.getAttribute(t) || ''
        y = e + y
        var E = o.get(y)
        E ? E.push(f) : o.set(y, [f])
      }
    }
    return o
  }
  function Lm(e, t, a) {
    ;(e = e.ownerDocument || e),
      e.head.insertBefore(
        a,
        t === 'title' ? e.querySelector('head > title') : null
      )
  }
  function AS(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1
    switch (e) {
      case 'meta':
      case 'title':
        return !0
      case 'style':
        if (
          typeof t.precedence != 'string' ||
          typeof t.href != 'string' ||
          t.href === ''
        )
          break
        return !0
      case 'link':
        if (
          typeof t.rel != 'string' ||
          typeof t.href != 'string' ||
          t.href === '' ||
          t.onLoad ||
          t.onError
        )
          break
        switch (t.rel) {
          case 'stylesheet':
            return (
              (e = t.disabled), typeof t.precedence == 'string' && e == null
            )
          default:
            return !0
        }
      case 'script':
        if (
          t.async &&
          typeof t.async != 'function' &&
          typeof t.async != 'symbol' &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == 'string'
        )
          return !0
    }
    return !1
  }
  function Vm(e) {
    return !(e.type === 'stylesheet' && (e.state.loading & 3) === 0)
  }
  var co = null
  function MS() {}
  function _S(e, t, a) {
    if (co === null) throw Error(l(475))
    var o = co
    if (
      t.type === 'stylesheet' &&
      (typeof a.media != 'string' || matchMedia(a.media).matches !== !1) &&
      (t.state.loading & 4) === 0
    ) {
      if (t.instance === null) {
        var c = Ji(a.href),
          f = e.querySelector(oo(c))
        if (f) {
          ;(e = f._p),
            e !== null &&
              typeof e == 'object' &&
              typeof e.then == 'function' &&
              (o.count++, (o = qu.bind(o)), e.then(o, o)),
            (t.state.loading |= 4),
            (t.instance = f),
            tt(f)
          return
        }
        ;(f = e.ownerDocument || e),
          (a = Dm(a)),
          (c = oa.get(c)) && wf(a, c),
          (f = f.createElement('link')),
          tt(f)
        var y = f
        ;(y._p = new Promise(function (E, z) {
          ;(y.onload = E), (y.onerror = z)
        })),
          dn(f, 'link', a),
          (t.instance = f)
      }
      o.stylesheets === null && (o.stylesheets = new Map()),
        o.stylesheets.set(t, e),
        (e = t.state.preload) &&
          (t.state.loading & 3) === 0 &&
          (o.count++,
          (t = qu.bind(o)),
          e.addEventListener('load', t),
          e.addEventListener('error', t))
    }
  }
  function zS() {
    if (co === null) throw Error(l(475))
    var e = co
    return (
      e.stylesheets && e.count === 0 && Tf(e, e.stylesheets),
      0 < e.count
        ? function (t) {
            var a = setTimeout(function () {
              if ((e.stylesheets && Tf(e, e.stylesheets), e.unsuspend)) {
                var o = e.unsuspend
                ;(e.unsuspend = null), o()
              }
            }, 6e4)
            return (
              (e.unsuspend = t),
              function () {
                ;(e.unsuspend = null), clearTimeout(a)
              }
            )
          }
        : null
    )
  }
  function qu() {
    if ((this.count--, this.count === 0)) {
      if (this.stylesheets) Tf(this, this.stylesheets)
      else if (this.unsuspend) {
        var e = this.unsuspend
        ;(this.unsuspend = null), e()
      }
    }
  }
  var Gu = null
  function Tf(e, t) {
    ;(e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++, (Gu = new Map()), t.forEach($S, e), (Gu = null), qu.call(e))
  }
  function $S(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Gu.get(e)
      if (a) var o = a.get(null)
      else {
        ;(a = new Map()), Gu.set(e, a)
        for (
          var c = e.querySelectorAll(
              'link[data-precedence],style[data-precedence]'
            ),
            f = 0;
          f < c.length;
          f++
        ) {
          var y = c[f]
          ;(y.nodeName === 'LINK' || y.getAttribute('media') !== 'not all') &&
            (a.set(y.dataset.precedence, y), (o = y))
        }
        o && a.set(null, o)
      }
      ;(c = t.instance),
        (y = c.getAttribute('data-precedence')),
        (f = a.get(y) || o),
        f === o && a.set(null, c),
        a.set(y, c),
        this.count++,
        (o = qu.bind(this)),
        c.addEventListener('load', o),
        c.addEventListener('error', o),
        f
          ? f.parentNode.insertBefore(c, f.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(c, e.firstChild)),
        (t.state.loading |= 4)
    }
  }
  var so = {
    $$typeof: N,
    Provider: null,
    Consumer: null,
    _currentValue: Z,
    _currentValue2: Z,
    _threadCount: 0,
  }
  function NS(e, t, a, o, c, f, y, E) {
    ;(this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Va(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Va(0)),
      (this.hiddenUpdates = Va(null)),
      (this.identifierPrefix = o),
      (this.onUncaughtError = c),
      (this.onCaughtError = f),
      (this.onRecoverableError = y),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = E),
      (this.incompleteTransitions = new Map())
  }
  function Um(e, t, a, o, c, f, y, E, z, F, re, le) {
    return (
      (e = new NS(e, t, a, y, E, z, F, le)),
      (t = 1),
      f === !0 && (t |= 24),
      (f = Un(3, null, null, t)),
      (e.current = f),
      (f.stateNode = e),
      (t = ls()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (f.memoizedState = { element: o, isDehydrated: a, cache: t }),
      ss(f),
      e
    )
  }
  function Fm(e) {
    return e ? ((e = zi), e) : zi
  }
  function qm(e, t, a, o, c, f) {
    ;(c = Fm(c)),
      o.context === null ? (o.context = c) : (o.pendingContext = c),
      (o = mr(t)),
      (o.payload = { element: a }),
      (f = f === void 0 ? null : f),
      f !== null && (o.callback = f),
      (a = pr(e, o, t)),
      a !== null && (Xn(a, e, t), Ul(a, e, t))
  }
  function Gm(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var a = e.retryLane
      e.retryLane = a !== 0 && a < t ? a : t
    }
  }
  function Rf(e, t) {
    Gm(e, t), (e = e.alternate) && Gm(e, t)
  }
  function Pm(e) {
    if (e.tag === 13) {
      var t = _i(e, 67108864)
      t !== null && Xn(t, e, 67108864), Rf(e, 67108864)
    }
  }
  var Pu = !0
  function jS(e, t, a, o) {
    var c = $.T
    $.T = null
    var f = L.p
    try {
      ;(L.p = 2), Af(e, t, a, o)
    } finally {
      ;(L.p = f), ($.T = c)
    }
  }
  function DS(e, t, a, o) {
    var c = $.T
    $.T = null
    var f = L.p
    try {
      ;(L.p = 8), Af(e, t, a, o)
    } finally {
      ;(L.p = f), ($.T = c)
    }
  }
  function Af(e, t, a, o) {
    if (Pu) {
      var c = Mf(o)
      if (c === null) hf(e, t, o, Xu, a), Ym(e, o)
      else if (BS(c, e, t, a, o)) o.stopPropagation()
      else if ((Ym(e, o), t & 4 && -1 < HS.indexOf(e))) {
        for (; c !== null; ) {
          var f = On(c)
          if (f !== null)
            switch (f.tag) {
              case 3:
                if (((f = f.stateNode), f.current.memoizedState.isDehydrated)) {
                  var y = Ot(f.pendingLanes)
                  if (y !== 0) {
                    var E = f
                    for (E.pendingLanes |= 2, E.entangledLanes |= 2; y; ) {
                      var z = 1 << (31 - st(y))
                      ;(E.entanglements[1] |= z), (y &= ~z)
                    }
                    Da(f), (ft & 6) === 0 && ((Au = pe() + 500), ao(0))
                  }
                }
                break
              case 13:
                ;(E = _i(f, 2)), E !== null && Xn(E, f, 2), _u(), Rf(f, 2)
            }
          if (((f = Mf(o)), f === null && hf(e, t, o, Xu, a), f === c)) break
          c = f
        }
        c !== null && o.stopPropagation()
      } else hf(e, t, o, null, a)
    }
  }
  function Mf(e) {
    return (e = _a(e)), _f(e)
  }
  var Xu = null
  function _f(e) {
    if (((Xu = null), (e = nn(e)), e !== null)) {
      var t = s(e)
      if (t === null) e = null
      else {
        var a = t.tag
        if (a === 13) {
          if (((e = d(t)), e !== null)) return e
          e = null
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null
          e = null
        } else t !== e && (e = null)
      }
    }
    return (Xu = e), null
  }
  function Xm(e) {
    switch (e) {
      case 'beforetoggle':
      case 'cancel':
      case 'click':
      case 'close':
      case 'contextmenu':
      case 'copy':
      case 'cut':
      case 'auxclick':
      case 'dblclick':
      case 'dragend':
      case 'dragstart':
      case 'drop':
      case 'focusin':
      case 'focusout':
      case 'input':
      case 'invalid':
      case 'keydown':
      case 'keypress':
      case 'keyup':
      case 'mousedown':
      case 'mouseup':
      case 'paste':
      case 'pause':
      case 'play':
      case 'pointercancel':
      case 'pointerdown':
      case 'pointerup':
      case 'ratechange':
      case 'reset':
      case 'resize':
      case 'seeked':
      case 'submit':
      case 'toggle':
      case 'touchcancel':
      case 'touchend':
      case 'touchstart':
      case 'volumechange':
      case 'change':
      case 'selectionchange':
      case 'textInput':
      case 'compositionstart':
      case 'compositionend':
      case 'compositionupdate':
      case 'beforeblur':
      case 'afterblur':
      case 'beforeinput':
      case 'blur':
      case 'fullscreenchange':
      case 'focus':
      case 'hashchange':
      case 'popstate':
      case 'select':
      case 'selectstart':
        return 2
      case 'drag':
      case 'dragenter':
      case 'dragexit':
      case 'dragleave':
      case 'dragover':
      case 'mousemove':
      case 'mouseout':
      case 'mouseover':
      case 'pointermove':
      case 'pointerout':
      case 'pointerover':
      case 'scroll':
      case 'touchmove':
      case 'wheel':
      case 'mouseenter':
      case 'mouseleave':
      case 'pointerenter':
      case 'pointerleave':
        return 8
      case 'message':
        switch (De()) {
          case Pe:
            return 2
          case _t:
            return 8
          case je:
          case at:
            return 32
          case Re:
            return 268435456
          default:
            return 32
        }
      default:
        return 32
    }
  }
  var zf = !1,
    _r = null,
    zr = null,
    $r = null,
    fo = new Map(),
    vo = new Map(),
    Nr = [],
    HS =
      'mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset'.split(
        ' '
      )
  function Ym(e, t) {
    switch (e) {
      case 'focusin':
      case 'focusout':
        _r = null
        break
      case 'dragenter':
      case 'dragleave':
        zr = null
        break
      case 'mouseover':
      case 'mouseout':
        $r = null
        break
      case 'pointerover':
      case 'pointerout':
        fo.delete(t.pointerId)
        break
      case 'gotpointercapture':
      case 'lostpointercapture':
        vo.delete(t.pointerId)
    }
  }
  function go(e, t, a, o, c, f) {
    return e === null || e.nativeEvent !== f
      ? ((e = {
          blockedOn: t,
          domEventName: a,
          eventSystemFlags: o,
          nativeEvent: f,
          targetContainers: [c],
        }),
        t !== null && ((t = On(t)), t !== null && Pm(t)),
        e)
      : ((e.eventSystemFlags |= o),
        (t = e.targetContainers),
        c !== null && t.indexOf(c) === -1 && t.push(c),
        e)
  }
  function BS(e, t, a, o, c) {
    switch (t) {
      case 'focusin':
        return (_r = go(_r, e, t, a, o, c)), !0
      case 'dragenter':
        return (zr = go(zr, e, t, a, o, c)), !0
      case 'mouseover':
        return ($r = go($r, e, t, a, o, c)), !0
      case 'pointerover':
        var f = c.pointerId
        return fo.set(f, go(fo.get(f) || null, e, t, a, o, c)), !0
      case 'gotpointercapture':
        return (
          (f = c.pointerId), vo.set(f, go(vo.get(f) || null, e, t, a, o, c)), !0
        )
    }
    return !1
  }
  function km(e) {
    var t = nn(e.target)
    if (t !== null) {
      var a = s(t)
      if (a !== null) {
        if (((t = a.tag), t === 13)) {
          if (((t = d(a)), t !== null)) {
            ;(e.blockedOn = t),
              Ke(e.priority, function () {
                if (a.tag === 13) {
                  var o = Pn()
                  o = Tt(o)
                  var c = _i(a, o)
                  c !== null && Xn(c, a, o), Rf(a, o)
                }
              })
            return
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null
          return
        }
      }
    }
    e.blockedOn = null
  }
  function Yu(e) {
    if (e.blockedOn !== null) return !1
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = Mf(e.nativeEvent)
      if (a === null) {
        a = e.nativeEvent
        var o = new a.constructor(a.type, a)
        ;(Wt = o), a.target.dispatchEvent(o), (Wt = null)
      } else return (t = On(a)), t !== null && Pm(t), (e.blockedOn = a), !1
      t.shift()
    }
    return !0
  }
  function Qm(e, t, a) {
    Yu(e) && a.delete(t)
  }
  function LS() {
    ;(zf = !1),
      _r !== null && Yu(_r) && (_r = null),
      zr !== null && Yu(zr) && (zr = null),
      $r !== null && Yu($r) && ($r = null),
      fo.forEach(Qm),
      vo.forEach(Qm)
  }
  function ku(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      zf ||
        ((zf = !0), n.unstable_scheduleCallback(n.unstable_NormalPriority, LS)))
  }
  var Qu = null
  function Zm(e) {
    Qu !== e &&
      ((Qu = e),
      n.unstable_scheduleCallback(n.unstable_NormalPriority, function () {
        Qu === e && (Qu = null)
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t],
            o = e[t + 1],
            c = e[t + 2]
          if (typeof o != 'function') {
            if (_f(o || a) === null) continue
            break
          }
          var f = On(a)
          f !== null &&
            (e.splice(t, 3),
            (t -= 3),
            Ms(f, { pending: !0, data: c, method: a.method, action: o }, o, c))
        }
      }))
  }
  function ho(e) {
    function t(z) {
      return ku(z, e)
    }
    _r !== null && ku(_r, e),
      zr !== null && ku(zr, e),
      $r !== null && ku($r, e),
      fo.forEach(t),
      vo.forEach(t)
    for (var a = 0; a < Nr.length; a++) {
      var o = Nr[a]
      o.blockedOn === e && (o.blockedOn = null)
    }
    for (; 0 < Nr.length && ((a = Nr[0]), a.blockedOn === null); )
      km(a), a.blockedOn === null && Nr.shift()
    if (((a = (e.ownerDocument || e).$$reactFormReplay), a != null))
      for (o = 0; o < a.length; o += 3) {
        var c = a[o],
          f = a[o + 1],
          y = c[Ht] || null
        if (typeof f == 'function') y || Zm(a)
        else if (y) {
          var E = null
          if (f && f.hasAttribute('formAction')) {
            if (((c = f), (y = f[Ht] || null))) E = y.formAction
            else if (_f(c) !== null) continue
          } else E = y.action
          typeof E == 'function' ? (a[o + 1] = E) : (a.splice(o, 3), (o -= 3)),
            Zm(a)
        }
      }
  }
  function $f(e) {
    this._internalRoot = e
  }
  ;(Zu.prototype.render = $f.prototype.render =
    function (e) {
      var t = this._internalRoot
      if (t === null) throw Error(l(409))
      var a = t.current,
        o = Pn()
      qm(a, o, e, t, null, null)
    }),
    (Zu.prototype.unmount = $f.prototype.unmount =
      function () {
        var e = this._internalRoot
        if (e !== null) {
          this._internalRoot = null
          var t = e.containerInfo
          qm(e.current, 2, null, e, null, null), _u(), (t[Xe] = null)
        }
      })
  function Zu(e) {
    this._internalRoot = e
  }
  Zu.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = We()
      e = { blockedOn: null, target: e, priority: t }
      for (var a = 0; a < Nr.length && t !== 0 && t < Nr[a].priority; a++);
      Nr.splice(a, 0, e), a === 0 && km(e)
    }
  }
  var Km = r.version
  if (Km !== '19.1.0') throw Error(l(527, Km, '19.1.0'))
  L.findDOMNode = function (e) {
    var t = e._reactInternals
    if (t === void 0)
      throw typeof e.render == 'function'
        ? Error(l(188))
        : ((e = Object.keys(e).join(',')), Error(l(268, e)))
    return (
      (e = h(t)),
      (e = e !== null ? v(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    )
  }
  var VS = {
    bundleType: 0,
    version: '19.1.0',
    rendererPackageName: 'react-dom',
    currentDispatcherRef: $,
    reconcilerVersion: '19.1.0',
  }
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < 'u') {
    var Ku = __REACT_DEVTOOLS_GLOBAL_HOOK__
    if (!Ku.isDisabled && Ku.supportsFiber)
      try {
        ;(ct = Ku.inject(VS)), (rt = Ku)
      } catch {}
  }
  return (
    (po.createRoot = function (e, t) {
      if (!u(e)) throw Error(l(299))
      var a = !1,
        o = '',
        c = dh,
        f = vh,
        y = gh,
        E = null
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (a = !0),
          t.identifierPrefix !== void 0 && (o = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (c = t.onUncaughtError),
          t.onCaughtError !== void 0 && (f = t.onCaughtError),
          t.onRecoverableError !== void 0 && (y = t.onRecoverableError),
          t.unstable_transitionCallbacks !== void 0 &&
            (E = t.unstable_transitionCallbacks)),
        (t = Um(e, 1, !1, null, null, a, o, c, f, y, E, null)),
        (e[Xe] = t.current),
        gf(e),
        new $f(t)
      )
    }),
    (po.hydrateRoot = function (e, t, a) {
      if (!u(e)) throw Error(l(299))
      var o = !1,
        c = '',
        f = dh,
        y = vh,
        E = gh,
        z = null,
        F = null
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (o = !0),
          a.identifierPrefix !== void 0 && (c = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (f = a.onUncaughtError),
          a.onCaughtError !== void 0 && (y = a.onCaughtError),
          a.onRecoverableError !== void 0 && (E = a.onRecoverableError),
          a.unstable_transitionCallbacks !== void 0 &&
            (z = a.unstable_transitionCallbacks),
          a.formState !== void 0 && (F = a.formState)),
        (t = Um(e, 1, !0, t, a ?? null, o, c, f, y, E, z, F)),
        (t.context = Fm(null)),
        (a = t.current),
        (o = Pn()),
        (o = Tt(o)),
        (c = mr(o)),
        (c.callback = null),
        pr(a, c, o),
        (a = o),
        (t.current.lanes = a),
        ma(t, a),
        Da(t),
        (e[Xe] = t.current),
        gf(e),
        new Zu(t)
      )
    }),
    (po.version = '19.1.0'),
    po
  )
}
var l0
function ZS() {
  if (l0) return Df.exports
  l0 = 1
  function n() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > 'u' ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != 'function'
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)
      } catch (r) {
        console.error(r)
      }
  }
  return n(), (Df.exports = QS()), Df.exports
}
var KS = ZS()
const IS = Lo(KS)
var Vf = { exports: {} }
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/ var o0
function WS() {
  return (
    o0 ||
      ((o0 = 1),
      (function (n) {
        ;(function () {
          var r = {}.hasOwnProperty
          function i() {
            for (var s = '', d = 0; d < arguments.length; d++) {
              var g = arguments[d]
              g && (s = u(s, l(g)))
            }
            return s
          }
          function l(s) {
            if (typeof s == 'string' || typeof s == 'number') return s
            if (typeof s != 'object') return ''
            if (Array.isArray(s)) return i.apply(null, s)
            if (
              s.toString !== Object.prototype.toString &&
              !s.toString.toString().includes('[native code]')
            )
              return s.toString()
            var d = ''
            for (var g in s) r.call(s, g) && s[g] && (d = u(d, g))
            return d
          }
          function u(s, d) {
            return d ? (s ? s + ' ' + d : s + d) : s
          }
          n.exports
            ? ((i.default = i), (n.exports = i))
            : (window.classNames = i)
        })()
      })(Vf)),
    Vf.exports
  )
}
var JS = WS()
const $e = Lo(JS)
function Dt() {
  return (
    (Dt = Object.assign
      ? Object.assign.bind()
      : function (n) {
          for (var r = 1; r < arguments.length; r++) {
            var i = arguments[r]
            for (var l in i) ({}).hasOwnProperty.call(i, l) && (n[l] = i[l])
          }
          return n
        }),
    Dt.apply(null, arguments)
  )
}
function Ne(n) {
  '@babel/helpers - typeof'
  return (
    (Ne =
      typeof Symbol == 'function' && typeof Symbol.iterator == 'symbol'
        ? function (r) {
            return typeof r
          }
        : function (r) {
            return r &&
              typeof Symbol == 'function' &&
              r.constructor === Symbol &&
              r !== Symbol.prototype
              ? 'symbol'
              : typeof r
          }),
    Ne(n)
  )
}
var eC = Symbol.for('react.element'),
  tC = Symbol.for('react.transitional.element'),
  nC = Symbol.for('react.fragment')
function Xp(n) {
  return (
    n &&
    Ne(n) === 'object' &&
    (n.$$typeof === eC || n.$$typeof === tC) &&
    n.type === nC
  )
}
function ur(n) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
    i = []
  return (
    ze.Children.forEach(n, function (l) {
      ;(l == null && !r.keepEmpty) ||
        (Array.isArray(l)
          ? (i = i.concat(ur(l)))
          : Xp(l) && l.props
            ? (i = i.concat(ur(l.props.children, r)))
            : i.push(l))
    }),
    i
  )
}
var gd = {},
  aC = function (r) {}
function rC(n, r) {}
function iC(n, r) {}
function lC() {
  gd = {}
}
function Yp(n, r, i) {
  !r && !gd[i] && (n(!1, i), (gd[i] = !0))
}
function In(n, r) {
  Yp(rC, n, r)
}
function oC(n, r) {
  Yp(iC, n, r)
}
In.preMessage = aC
In.resetWarned = lC
In.noteOnce = oC
function uC(n, r) {
  if (Ne(n) != 'object' || !n) return n
  var i = n[Symbol.toPrimitive]
  if (i !== void 0) {
    var l = i.call(n, r)
    if (Ne(l) != 'object') return l
    throw new TypeError('@@toPrimitive must return a primitive value.')
  }
  return (r === 'string' ? String : Number)(n)
}
function kp(n) {
  var r = uC(n, 'string')
  return Ne(r) == 'symbol' ? r : r + ''
}
function V(n, r, i) {
  return (
    (r = kp(r)) in n
      ? Object.defineProperty(n, r, {
          value: i,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (n[r] = i),
    n
  )
}
function u0(n, r) {
  var i = Object.keys(n)
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(n)
    r &&
      (l = l.filter(function (u) {
        return Object.getOwnPropertyDescriptor(n, u).enumerable
      })),
      i.push.apply(i, l)
  }
  return i
}
function K(n) {
  for (var r = 1; r < arguments.length; r++) {
    var i = arguments[r] != null ? arguments[r] : {}
    r % 2
      ? u0(Object(i), !0).forEach(function (l) {
          V(n, l, i[l])
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(i))
        : u0(Object(i)).forEach(function (l) {
            Object.defineProperty(n, l, Object.getOwnPropertyDescriptor(i, l))
          })
  }
  return n
}
var Qp = Pp()
const c0 = Lo(Qp)
function To(n) {
  return n instanceof HTMLElement || n instanceof SVGElement
}
function cC(n) {
  return n && Ne(n) === 'object' && To(n.nativeElement)
    ? n.nativeElement
    : To(n)
      ? n
      : null
}
function uc(n) {
  var r = cC(n)
  if (r) return r
  if (n instanceof ze.Component) {
    var i
    return (i = c0.findDOMNode) === null || i === void 0
      ? void 0
      : i.call(c0, n)
  }
  return null
}
var Uf = { exports: {} },
  ut = {}
/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var s0
function sC() {
  if (s0) return ut
  s0 = 1
  var n = Symbol.for('react.element'),
    r = Symbol.for('react.portal'),
    i = Symbol.for('react.fragment'),
    l = Symbol.for('react.strict_mode'),
    u = Symbol.for('react.profiler'),
    s = Symbol.for('react.provider'),
    d = Symbol.for('react.context'),
    g = Symbol.for('react.server_context'),
    h = Symbol.for('react.forward_ref'),
    v = Symbol.for('react.suspense'),
    m = Symbol.for('react.suspense_list'),
    S = Symbol.for('react.memo'),
    b = Symbol.for('react.lazy'),
    w = Symbol.for('react.offscreen'),
    x
  x = Symbol.for('react.module.reference')
  function O(C) {
    if (typeof C == 'object' && C !== null) {
      var A = C.$$typeof
      switch (A) {
        case n:
          switch (((C = C.type), C)) {
            case i:
            case u:
            case l:
            case v:
            case m:
              return C
            default:
              switch (((C = C && C.$$typeof), C)) {
                case g:
                case d:
                case h:
                case b:
                case S:
                case s:
                  return C
                default:
                  return A
              }
          }
        case r:
          return A
      }
    }
  }
  return (
    (ut.ContextConsumer = d),
    (ut.ContextProvider = s),
    (ut.Element = n),
    (ut.ForwardRef = h),
    (ut.Fragment = i),
    (ut.Lazy = b),
    (ut.Memo = S),
    (ut.Portal = r),
    (ut.Profiler = u),
    (ut.StrictMode = l),
    (ut.Suspense = v),
    (ut.SuspenseList = m),
    (ut.isAsyncMode = function () {
      return !1
    }),
    (ut.isConcurrentMode = function () {
      return !1
    }),
    (ut.isContextConsumer = function (C) {
      return O(C) === d
    }),
    (ut.isContextProvider = function (C) {
      return O(C) === s
    }),
    (ut.isElement = function (C) {
      return typeof C == 'object' && C !== null && C.$$typeof === n
    }),
    (ut.isForwardRef = function (C) {
      return O(C) === h
    }),
    (ut.isFragment = function (C) {
      return O(C) === i
    }),
    (ut.isLazy = function (C) {
      return O(C) === b
    }),
    (ut.isMemo = function (C) {
      return O(C) === S
    }),
    (ut.isPortal = function (C) {
      return O(C) === r
    }),
    (ut.isProfiler = function (C) {
      return O(C) === u
    }),
    (ut.isStrictMode = function (C) {
      return O(C) === l
    }),
    (ut.isSuspense = function (C) {
      return O(C) === v
    }),
    (ut.isSuspenseList = function (C) {
      return O(C) === m
    }),
    (ut.isValidElementType = function (C) {
      return (
        typeof C == 'string' ||
        typeof C == 'function' ||
        C === i ||
        C === u ||
        C === l ||
        C === v ||
        C === m ||
        C === w ||
        (typeof C == 'object' &&
          C !== null &&
          (C.$$typeof === b ||
            C.$$typeof === S ||
            C.$$typeof === s ||
            C.$$typeof === d ||
            C.$$typeof === h ||
            C.$$typeof === x ||
            C.getModuleId !== void 0))
      )
    }),
    (ut.typeOf = O),
    ut
  )
}
var f0
function fC() {
  return f0 || ((f0 = 1), (Uf.exports = sC())), Uf.exports
}
var Ff = fC()
function iv(n, r, i) {
  var l = p.useRef({})
  return (
    (!('value' in l.current) || i(l.current.condition, r)) &&
      ((l.current.value = n()), (l.current.condition = r)),
    l.current.value
  )
}
var dC = Number(p.version.split('.')[0]),
  lv = function (r, i) {
    typeof r == 'function'
      ? r(i)
      : Ne(r) === 'object' && r && 'current' in r && (r.current = i)
  },
  Tc = function () {
    for (var r = arguments.length, i = new Array(r), l = 0; l < r; l++)
      i[l] = arguments[l]
    var u = i.filter(Boolean)
    return u.length <= 1
      ? u[0]
      : function (s) {
          i.forEach(function (d) {
            lv(d, s)
          })
        }
  },
  ov = function () {
    for (var r = arguments.length, i = new Array(r), l = 0; l < r; l++)
      i[l] = arguments[l]
    return iv(
      function () {
        return Tc.apply(void 0, i)
      },
      i,
      function (u, s) {
        return (
          u.length !== s.length ||
          u.every(function (d, g) {
            return d !== s[g]
          })
        )
      }
    )
  },
  Rc = function (r) {
    var i, l
    if (!r) return !1
    if (Zp(r) && dC >= 19) return !0
    var u = Ff.isMemo(r) ? r.type.type : r.type
    return !(
      (typeof u == 'function' &&
        !((i = u.prototype) !== null && i !== void 0 && i.render) &&
        u.$$typeof !== Ff.ForwardRef) ||
      (typeof r == 'function' &&
        !((l = r.prototype) !== null && l !== void 0 && l.render) &&
        r.$$typeof !== Ff.ForwardRef)
    )
  }
function Zp(n) {
  return p.isValidElement(n) && !Xp(n)
}
var uv = function (r) {
    if (r && Zp(r)) {
      var i = r
      return i.props.propertyIsEnumerable('ref') ? i.props.ref : i.ref
    }
    return null
  },
  hd = p.createContext(null)
function vC(n) {
  var r = n.children,
    i = n.onBatchResize,
    l = p.useRef(0),
    u = p.useRef([]),
    s = p.useContext(hd),
    d = p.useCallback(
      function (g, h, v) {
        l.current += 1
        var m = l.current
        u.current.push({ size: g, element: h, data: v }),
          Promise.resolve().then(function () {
            m === l.current && (i == null || i(u.current), (u.current = []))
          }),
          s == null || s(g, h, v)
      },
      [i, s]
    )
  return p.createElement(hd.Provider, { value: d }, r)
}
var Kp = (function () {
    if (typeof Map < 'u') return Map
    function n(r, i) {
      var l = -1
      return (
        r.some(function (u, s) {
          return u[0] === i ? ((l = s), !0) : !1
        }),
        l
      )
    }
    return (function () {
      function r() {
        this.__entries__ = []
      }
      return (
        Object.defineProperty(r.prototype, 'size', {
          get: function () {
            return this.__entries__.length
          },
          enumerable: !0,
          configurable: !0,
        }),
        (r.prototype.get = function (i) {
          var l = n(this.__entries__, i),
            u = this.__entries__[l]
          return u && u[1]
        }),
        (r.prototype.set = function (i, l) {
          var u = n(this.__entries__, i)
          ~u ? (this.__entries__[u][1] = l) : this.__entries__.push([i, l])
        }),
        (r.prototype.delete = function (i) {
          var l = this.__entries__,
            u = n(l, i)
          ~u && l.splice(u, 1)
        }),
        (r.prototype.has = function (i) {
          return !!~n(this.__entries__, i)
        }),
        (r.prototype.clear = function () {
          this.__entries__.splice(0)
        }),
        (r.prototype.forEach = function (i, l) {
          l === void 0 && (l = null)
          for (var u = 0, s = this.__entries__; u < s.length; u++) {
            var d = s[u]
            i.call(l, d[1], d[0])
          }
        }),
        r
      )
    })()
  })(),
  md =
    typeof window < 'u' &&
    typeof document < 'u' &&
    window.document === document,
  hc = (function () {
    return typeof global < 'u' && global.Math === Math
      ? global
      : typeof self < 'u' && self.Math === Math
        ? self
        : typeof window < 'u' && window.Math === Math
          ? window
          : Function('return this')()
  })(),
  gC = (function () {
    return typeof requestAnimationFrame == 'function'
      ? requestAnimationFrame.bind(hc)
      : function (n) {
          return setTimeout(function () {
            return n(Date.now())
          }, 1e3 / 60)
        }
  })(),
  hC = 2
function mC(n, r) {
  var i = !1,
    l = !1,
    u = 0
  function s() {
    i && ((i = !1), n()), l && g()
  }
  function d() {
    gC(s)
  }
  function g() {
    var h = Date.now()
    if (i) {
      if (h - u < hC) return
      l = !0
    } else (i = !0), (l = !1), setTimeout(d, r)
    u = h
  }
  return g
}
var pC = 20,
  yC = ['top', 'right', 'bottom', 'left', 'width', 'height', 'size', 'weight'],
  bC = typeof MutationObserver < 'u',
  SC = (function () {
    function n() {
      ;(this.connected_ = !1),
        (this.mutationEventsAdded_ = !1),
        (this.mutationsObserver_ = null),
        (this.observers_ = []),
        (this.onTransitionEnd_ = this.onTransitionEnd_.bind(this)),
        (this.refresh = mC(this.refresh.bind(this), pC))
    }
    return (
      (n.prototype.addObserver = function (r) {
        ~this.observers_.indexOf(r) || this.observers_.push(r),
          this.connected_ || this.connect_()
      }),
      (n.prototype.removeObserver = function (r) {
        var i = this.observers_,
          l = i.indexOf(r)
        ~l && i.splice(l, 1), !i.length && this.connected_ && this.disconnect_()
      }),
      (n.prototype.refresh = function () {
        var r = this.updateObservers_()
        r && this.refresh()
      }),
      (n.prototype.updateObservers_ = function () {
        var r = this.observers_.filter(function (i) {
          return i.gatherActive(), i.hasActive()
        })
        return (
          r.forEach(function (i) {
            return i.broadcastActive()
          }),
          r.length > 0
        )
      }),
      (n.prototype.connect_ = function () {
        !md ||
          this.connected_ ||
          (document.addEventListener('transitionend', this.onTransitionEnd_),
          window.addEventListener('resize', this.refresh),
          bC
            ? ((this.mutationsObserver_ = new MutationObserver(this.refresh)),
              this.mutationsObserver_.observe(document, {
                attributes: !0,
                childList: !0,
                characterData: !0,
                subtree: !0,
              }))
            : (document.addEventListener('DOMSubtreeModified', this.refresh),
              (this.mutationEventsAdded_ = !0)),
          (this.connected_ = !0))
      }),
      (n.prototype.disconnect_ = function () {
        !md ||
          !this.connected_ ||
          (document.removeEventListener('transitionend', this.onTransitionEnd_),
          window.removeEventListener('resize', this.refresh),
          this.mutationsObserver_ && this.mutationsObserver_.disconnect(),
          this.mutationEventsAdded_ &&
            document.removeEventListener('DOMSubtreeModified', this.refresh),
          (this.mutationsObserver_ = null),
          (this.mutationEventsAdded_ = !1),
          (this.connected_ = !1))
      }),
      (n.prototype.onTransitionEnd_ = function (r) {
        var i = r.propertyName,
          l = i === void 0 ? '' : i,
          u = yC.some(function (s) {
            return !!~l.indexOf(s)
          })
        u && this.refresh()
      }),
      (n.getInstance = function () {
        return this.instance_ || (this.instance_ = new n()), this.instance_
      }),
      (n.instance_ = null),
      n
    )
  })(),
  Ip = function (n, r) {
    for (var i = 0, l = Object.keys(r); i < l.length; i++) {
      var u = l[i]
      Object.defineProperty(n, u, {
        value: r[u],
        enumerable: !1,
        writable: !1,
        configurable: !0,
      })
    }
    return n
  },
  dl = function (n) {
    var r = n && n.ownerDocument && n.ownerDocument.defaultView
    return r || hc
  },
  Wp = Ac(0, 0, 0, 0)
function mc(n) {
  return parseFloat(n) || 0
}
function d0(n) {
  for (var r = [], i = 1; i < arguments.length; i++) r[i - 1] = arguments[i]
  return r.reduce(function (l, u) {
    var s = n['border-' + u + '-width']
    return l + mc(s)
  }, 0)
}
function CC(n) {
  for (
    var r = ['top', 'right', 'bottom', 'left'], i = {}, l = 0, u = r;
    l < u.length;
    l++
  ) {
    var s = u[l],
      d = n['padding-' + s]
    i[s] = mc(d)
  }
  return i
}
function EC(n) {
  var r = n.getBBox()
  return Ac(0, 0, r.width, r.height)
}
function xC(n) {
  var r = n.clientWidth,
    i = n.clientHeight
  if (!r && !i) return Wp
  var l = dl(n).getComputedStyle(n),
    u = CC(l),
    s = u.left + u.right,
    d = u.top + u.bottom,
    g = mc(l.width),
    h = mc(l.height)
  if (
    (l.boxSizing === 'border-box' &&
      (Math.round(g + s) !== r && (g -= d0(l, 'left', 'right') + s),
      Math.round(h + d) !== i && (h -= d0(l, 'top', 'bottom') + d)),
    !OC(n))
  ) {
    var v = Math.round(g + s) - r,
      m = Math.round(h + d) - i
    Math.abs(v) !== 1 && (g -= v), Math.abs(m) !== 1 && (h -= m)
  }
  return Ac(u.left, u.top, g, h)
}
var wC = (function () {
  return typeof SVGGraphicsElement < 'u'
    ? function (n) {
        return n instanceof dl(n).SVGGraphicsElement
      }
    : function (n) {
        return n instanceof dl(n).SVGElement && typeof n.getBBox == 'function'
      }
})()
function OC(n) {
  return n === dl(n).document.documentElement
}
function TC(n) {
  return md ? (wC(n) ? EC(n) : xC(n)) : Wp
}
function RC(n) {
  var r = n.x,
    i = n.y,
    l = n.width,
    u = n.height,
    s = typeof DOMRectReadOnly < 'u' ? DOMRectReadOnly : Object,
    d = Object.create(s.prototype)
  return (
    Ip(d, {
      x: r,
      y: i,
      width: l,
      height: u,
      top: i,
      right: r + l,
      bottom: u + i,
      left: r,
    }),
    d
  )
}
function Ac(n, r, i, l) {
  return { x: n, y: r, width: i, height: l }
}
var AC = (function () {
    function n(r) {
      ;(this.broadcastWidth = 0),
        (this.broadcastHeight = 0),
        (this.contentRect_ = Ac(0, 0, 0, 0)),
        (this.target = r)
    }
    return (
      (n.prototype.isActive = function () {
        var r = TC(this.target)
        return (
          (this.contentRect_ = r),
          r.width !== this.broadcastWidth || r.height !== this.broadcastHeight
        )
      }),
      (n.prototype.broadcastRect = function () {
        var r = this.contentRect_
        return (
          (this.broadcastWidth = r.width), (this.broadcastHeight = r.height), r
        )
      }),
      n
    )
  })(),
  MC = (function () {
    function n(r, i) {
      var l = RC(i)
      Ip(this, { target: r, contentRect: l })
    }
    return n
  })(),
  _C = (function () {
    function n(r, i, l) {
      if (
        ((this.activeObservations_ = []),
        (this.observations_ = new Kp()),
        typeof r != 'function')
      )
        throw new TypeError(
          'The callback provided as parameter 1 is not a function.'
        )
      ;(this.callback_ = r), (this.controller_ = i), (this.callbackCtx_ = l)
    }
    return (
      (n.prototype.observe = function (r) {
        if (!arguments.length)
          throw new TypeError('1 argument required, but only 0 present.')
        if (!(typeof Element > 'u' || !(Element instanceof Object))) {
          if (!(r instanceof dl(r).Element))
            throw new TypeError('parameter 1 is not of type "Element".')
          var i = this.observations_
          i.has(r) ||
            (i.set(r, new AC(r)),
            this.controller_.addObserver(this),
            this.controller_.refresh())
        }
      }),
      (n.prototype.unobserve = function (r) {
        if (!arguments.length)
          throw new TypeError('1 argument required, but only 0 present.')
        if (!(typeof Element > 'u' || !(Element instanceof Object))) {
          if (!(r instanceof dl(r).Element))
            throw new TypeError('parameter 1 is not of type "Element".')
          var i = this.observations_
          i.has(r) &&
            (i.delete(r), i.size || this.controller_.removeObserver(this))
        }
      }),
      (n.prototype.disconnect = function () {
        this.clearActive(),
          this.observations_.clear(),
          this.controller_.removeObserver(this)
      }),
      (n.prototype.gatherActive = function () {
        var r = this
        this.clearActive(),
          this.observations_.forEach(function (i) {
            i.isActive() && r.activeObservations_.push(i)
          })
      }),
      (n.prototype.broadcastActive = function () {
        if (this.hasActive()) {
          var r = this.callbackCtx_,
            i = this.activeObservations_.map(function (l) {
              return new MC(l.target, l.broadcastRect())
            })
          this.callback_.call(r, i, r), this.clearActive()
        }
      }),
      (n.prototype.clearActive = function () {
        this.activeObservations_.splice(0)
      }),
      (n.prototype.hasActive = function () {
        return this.activeObservations_.length > 0
      }),
      n
    )
  })(),
  Jp = typeof WeakMap < 'u' ? new WeakMap() : new Kp(),
  ey = (function () {
    function n(r) {
      if (!(this instanceof n))
        throw new TypeError('Cannot call a class as a function.')
      if (!arguments.length)
        throw new TypeError('1 argument required, but only 0 present.')
      var i = SC.getInstance(),
        l = new _C(r, i, this)
      Jp.set(this, l)
    }
    return n
  })()
;['observe', 'unobserve', 'disconnect'].forEach(function (n) {
  ey.prototype[n] = function () {
    var r
    return (r = Jp.get(this))[n].apply(r, arguments)
  }
})
var zC = (function () {
    return typeof hc.ResizeObserver < 'u' ? hc.ResizeObserver : ey
  })(),
  Br = new Map()
function $C(n) {
  n.forEach(function (r) {
    var i,
      l = r.target
    ;(i = Br.get(l)) === null ||
      i === void 0 ||
      i.forEach(function (u) {
        return u(l)
      })
  })
}
var ty = new zC($C)
function NC(n, r) {
  Br.has(n) || (Br.set(n, new Set()), ty.observe(n)), Br.get(n).add(r)
}
function jC(n, r) {
  Br.has(n) &&
    (Br.get(n).delete(r), Br.get(n).size || (ty.unobserve(n), Br.delete(n)))
}
function bn(n, r) {
  if (!(n instanceof r))
    throw new TypeError('Cannot call a class as a function')
}
function v0(n, r) {
  for (var i = 0; i < r.length; i++) {
    var l = r[i]
    ;(l.enumerable = l.enumerable || !1),
      (l.configurable = !0),
      'value' in l && (l.writable = !0),
      Object.defineProperty(n, kp(l.key), l)
  }
}
function Sn(n, r, i) {
  return (
    r && v0(n.prototype, r),
    i && v0(n, i),
    Object.defineProperty(n, 'prototype', { writable: !1 }),
    n
  )
}
function Ro(n, r) {
  return (
    (Ro = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (i, l) {
          return (i.__proto__ = l), i
        }),
    Ro(n, r)
  )
}
function vi(n, r) {
  if (typeof r != 'function' && r !== null)
    throw new TypeError('Super expression must either be null or a function')
  ;(n.prototype = Object.create(r && r.prototype, {
    constructor: { value: n, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(n, 'prototype', { writable: !1 }),
    r && Ro(n, r)
}
function Ao(n) {
  return (
    (Ao = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r)
        }),
    Ao(n)
  )
}
function cv() {
  try {
    var n = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {})
    )
  } catch {}
  return (cv = function () {
    return !!n
  })()
}
function Fe(n) {
  if (n === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called"
    )
  return n
}
function DC(n, r) {
  if (r && (Ne(r) == 'object' || typeof r == 'function')) return r
  if (r !== void 0)
    throw new TypeError(
      'Derived constructors may only return object or undefined'
    )
  return Fe(n)
}
function gi(n) {
  var r = cv()
  return function () {
    var i,
      l = Ao(n)
    if (r) {
      var u = Ao(this).constructor
      i = Reflect.construct(l, arguments, u)
    } else i = l.apply(this, arguments)
    return DC(this, i)
  }
}
var HC = (function (n) {
  vi(i, n)
  var r = gi(i)
  function i() {
    return bn(this, i), r.apply(this, arguments)
  }
  return (
    Sn(i, [
      {
        key: 'render',
        value: function () {
          return this.props.children
        },
      },
    ]),
    i
  )
})(p.Component)
function BC(n, r) {
  var i = n.children,
    l = n.disabled,
    u = p.useRef(null),
    s = p.useRef(null),
    d = p.useContext(hd),
    g = typeof i == 'function',
    h = g ? i(u) : i,
    v = p.useRef({ width: -1, height: -1, offsetWidth: -1, offsetHeight: -1 }),
    m = !g && p.isValidElement(h) && Rc(h),
    S = m ? uv(h) : null,
    b = ov(S, u),
    w = function () {
      var A
      return (
        uc(u.current) ||
        (u.current && Ne(u.current) === 'object'
          ? uc(
              (A = u.current) === null || A === void 0
                ? void 0
                : A.nativeElement
            )
          : null) ||
        uc(s.current)
      )
    }
  p.useImperativeHandle(r, function () {
    return w()
  })
  var x = p.useRef(n)
  x.current = n
  var O = p.useCallback(function (C) {
    var A = x.current,
      R = A.onResize,
      N = A.data,
      H = C.getBoundingClientRect(),
      M = H.width,
      j = H.height,
      _ = C.offsetWidth,
      G = C.offsetHeight,
      P = Math.floor(M),
      Y = Math.floor(j)
    if (
      v.current.width !== P ||
      v.current.height !== Y ||
      v.current.offsetWidth !== _ ||
      v.current.offsetHeight !== G
    ) {
      var te = { width: P, height: Y, offsetWidth: _, offsetHeight: G }
      v.current = te
      var W = _ === Math.round(M) ? M : _,
        ae = G === Math.round(j) ? j : G,
        k = K(K({}, te), {}, { offsetWidth: W, offsetHeight: ae })
      d == null || d(k, C, N),
        R &&
          Promise.resolve().then(function () {
            R(k, C)
          })
    }
  }, [])
  return (
    p.useEffect(
      function () {
        var C = w()
        return (
          C && !l && NC(C, O),
          function () {
            return jC(C, O)
          }
        )
      },
      [u.current, l]
    ),
    p.createElement(HC, { ref: s }, m ? p.cloneElement(h, { ref: b }) : h)
  )
}
var LC = p.forwardRef(BC),
  VC = 'rc-observer-key'
function UC(n, r) {
  var i = n.children,
    l = typeof i == 'function' ? [i] : ur(i)
  return l.map(function (u, s) {
    var d = (u == null ? void 0 : u.key) || ''.concat(VC, '-').concat(s)
    return p.createElement(
      LC,
      Dt({}, n, { key: d, ref: s === 0 ? r : void 0 }),
      u
    )
  })
}
var Vo = p.forwardRef(UC)
Vo.Collection = vC
function pd(n, r) {
  ;(r == null || r > n.length) && (r = n.length)
  for (var i = 0, l = Array(r); i < r; i++) l[i] = n[i]
  return l
}
function FC(n) {
  if (Array.isArray(n)) return pd(n)
}
function ny(n) {
  if (
    (typeof Symbol < 'u' && n[Symbol.iterator] != null) ||
    n['@@iterator'] != null
  )
    return Array.from(n)
}
function sv(n, r) {
  if (n) {
    if (typeof n == 'string') return pd(n, r)
    var i = {}.toString.call(n).slice(8, -1)
    return (
      i === 'Object' && n.constructor && (i = n.constructor.name),
      i === 'Map' || i === 'Set'
        ? Array.from(n)
        : i === 'Arguments' ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)
          ? pd(n, r)
          : void 0
    )
  }
}
function qC() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}
function be(n) {
  return FC(n) || ny(n) || sv(n) || qC()
}
var ay = function (r) {
    return +setTimeout(r, 16)
  },
  ry = function (r) {
    return clearTimeout(r)
  }
typeof window < 'u' &&
  'requestAnimationFrame' in window &&
  ((ay = function (r) {
    return window.requestAnimationFrame(r)
  }),
  (ry = function (r) {
    return window.cancelAnimationFrame(r)
  }))
var g0 = 0,
  fv = new Map()
function iy(n) {
  fv.delete(n)
}
var Mo = function (r) {
  var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1
  g0 += 1
  var l = g0
  function u(s) {
    if (s === 0) iy(l), r()
    else {
      var d = ay(function () {
        u(s - 1)
      })
      fv.set(l, d)
    }
  }
  return u(i), l
}
Mo.cancel = function (n) {
  var r = fv.get(n)
  return iy(n), ry(r)
}
function ly(n) {
  if (Array.isArray(n)) return n
}
function GC(n, r) {
  var i =
    n == null
      ? null
      : (typeof Symbol < 'u' && n[Symbol.iterator]) || n['@@iterator']
  if (i != null) {
    var l,
      u,
      s,
      d,
      g = [],
      h = !0,
      v = !1
    try {
      if (((s = (i = i.call(n)).next), r === 0)) {
        if (Object(i) !== i) return
        h = !1
      } else
        for (
          ;
          !(h = (l = s.call(i)).done) && (g.push(l.value), g.length !== r);
          h = !0
        );
    } catch (m) {
      ;(v = !0), (u = m)
    } finally {
      try {
        if (!h && i.return != null && ((d = i.return()), Object(d) !== d))
          return
      } finally {
        if (v) throw u
      }
    }
    return g
  }
}
function oy() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}
function se(n, r) {
  return ly(n) || GC(n, r) || sv(n, r) || oy()
}
function _o(n) {
  for (var r = 0, i, l = 0, u = n.length; u >= 4; ++l, u -= 4)
    (i =
      (n.charCodeAt(l) & 255) |
      ((n.charCodeAt(++l) & 255) << 8) |
      ((n.charCodeAt(++l) & 255) << 16) |
      ((n.charCodeAt(++l) & 255) << 24)),
      (i = (i & 65535) * 1540483477 + (((i >>> 16) * 59797) << 16)),
      (i ^= i >>> 24),
      (r =
        ((i & 65535) * 1540483477 + (((i >>> 16) * 59797) << 16)) ^
        ((r & 65535) * 1540483477 + (((r >>> 16) * 59797) << 16)))
  switch (u) {
    case 3:
      r ^= (n.charCodeAt(l + 2) & 255) << 16
    case 2:
      r ^= (n.charCodeAt(l + 1) & 255) << 8
    case 1:
      ;(r ^= n.charCodeAt(l) & 255),
        (r = (r & 65535) * 1540483477 + (((r >>> 16) * 59797) << 16))
  }
  return (
    (r ^= r >>> 13),
    (r = (r & 65535) * 1540483477 + (((r >>> 16) * 59797) << 16)),
    ((r ^ (r >>> 15)) >>> 0).toString(36)
  )
}
function $n() {
  return !!(
    typeof window < 'u' &&
    window.document &&
    window.document.createElement
  )
}
function PC(n, r) {
  if (!n) return !1
  if (n.contains) return n.contains(r)
  for (var i = r; i; ) {
    if (i === n) return !0
    i = i.parentNode
  }
  return !1
}
var h0 = 'data-rc-order',
  m0 = 'data-rc-priority',
  XC = 'rc-util-key',
  yd = new Map()
function uy() {
  var n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
    r = n.mark
  return r ? (r.startsWith('data-') ? r : 'data-'.concat(r)) : XC
}
function Mc(n) {
  if (n.attachTo) return n.attachTo
  var r = document.querySelector('head')
  return r || document.body
}
function YC(n) {
  return n === 'queue' ? 'prependQueue' : n ? 'prepend' : 'append'
}
function dv(n) {
  return Array.from((yd.get(n) || n).children).filter(function (r) {
    return r.tagName === 'STYLE'
  })
}
function cy(n) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}
  if (!$n()) return null
  var i = r.csp,
    l = r.prepend,
    u = r.priority,
    s = u === void 0 ? 0 : u,
    d = YC(l),
    g = d === 'prependQueue',
    h = document.createElement('style')
  h.setAttribute(h0, d),
    g && s && h.setAttribute(m0, ''.concat(s)),
    i != null && i.nonce && (h.nonce = i == null ? void 0 : i.nonce),
    (h.innerHTML = n)
  var v = Mc(r),
    m = v.firstChild
  if (l) {
    if (g) {
      var S = (r.styles || dv(v)).filter(function (b) {
        if (!['prepend', 'prependQueue'].includes(b.getAttribute(h0))) return !1
        var w = Number(b.getAttribute(m0) || 0)
        return s >= w
      })
      if (S.length) return v.insertBefore(h, S[S.length - 1].nextSibling), h
    }
    v.insertBefore(h, m)
  } else v.appendChild(h)
  return h
}
function sy(n) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
    i = Mc(r)
  return (r.styles || dv(i)).find(function (l) {
    return l.getAttribute(uy(r)) === n
  })
}
function zo(n) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
    i = sy(n, r)
  if (i) {
    var l = Mc(r)
    l.removeChild(i)
  }
}
function kC(n, r) {
  var i = yd.get(n)
  if (!i || !PC(document, i)) {
    var l = cy('', r),
      u = l.parentNode
    yd.set(n, u), n.removeChild(l)
  }
}
function or(n, r) {
  var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
    l = Mc(i),
    u = dv(l),
    s = K(K({}, i), {}, { styles: u })
  kC(l, s)
  var d = sy(r, s)
  if (d) {
    var g, h
    if (
      (g = s.csp) !== null &&
      g !== void 0 &&
      g.nonce &&
      d.nonce !== ((h = s.csp) === null || h === void 0 ? void 0 : h.nonce)
    ) {
      var v
      d.nonce = (v = s.csp) === null || v === void 0 ? void 0 : v.nonce
    }
    return d.innerHTML !== n && (d.innerHTML = n), d
  }
  var m = cy(n, s)
  return m.setAttribute(uy(s), r), m
}
function QC(n, r) {
  if (n == null) return {}
  var i = {}
  for (var l in n)
    if ({}.hasOwnProperty.call(n, l)) {
      if (r.indexOf(l) !== -1) continue
      i[l] = n[l]
    }
  return i
}
function Wn(n, r) {
  if (n == null) return {}
  var i,
    l,
    u = QC(n, r)
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(n)
    for (l = 0; l < s.length; l++)
      (i = s[l]),
        r.indexOf(i) === -1 &&
          {}.propertyIsEnumerable.call(n, i) &&
          (u[i] = n[i])
  }
  return u
}
function bd(n, r) {
  var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1,
    l = new Set()
  function u(s, d) {
    var g = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1,
      h = l.has(s)
    if ((In(!h, 'Warning: There may be circular references'), h)) return !1
    if (s === d) return !0
    if (i && g > 1) return !1
    l.add(s)
    var v = g + 1
    if (Array.isArray(s)) {
      if (!Array.isArray(d) || s.length !== d.length) return !1
      for (var m = 0; m < s.length; m++) if (!u(s[m], d[m], v)) return !1
      return !0
    }
    if (s && d && Ne(s) === 'object' && Ne(d) === 'object') {
      var S = Object.keys(s)
      return S.length !== Object.keys(d).length
        ? !1
        : S.every(function (b) {
            return u(s[b], d[b], v)
          })
    }
    return !1
  }
  return u(n, r)
}
var ZC = '%'
function Sd(n) {
  return n.join(ZC)
}
var KC = (function () {
    function n(r) {
      bn(this, n),
        V(this, 'instanceId', void 0),
        V(this, 'cache', new Map()),
        (this.instanceId = r)
    }
    return (
      Sn(n, [
        {
          key: 'get',
          value: function (i) {
            return this.opGet(Sd(i))
          },
        },
        {
          key: 'opGet',
          value: function (i) {
            return this.cache.get(i) || null
          },
        },
        {
          key: 'update',
          value: function (i, l) {
            return this.opUpdate(Sd(i), l)
          },
        },
        {
          key: 'opUpdate',
          value: function (i, l) {
            var u = this.cache.get(i),
              s = l(u)
            s === null ? this.cache.delete(i) : this.cache.set(i, s)
          },
        },
      ]),
      n
    )
  })(),
  vl = 'data-token-hash',
  Ra = 'data-css-hash',
  Lr = '__cssinjs_instance__'
function IC() {
  var n = Math.random().toString(12).slice(2)
  if (typeof document < 'u' && document.head && document.body) {
    var r = document.body.querySelectorAll('style['.concat(Ra, ']')) || [],
      i = document.head.firstChild
    Array.from(r).forEach(function (u) {
      ;(u[Lr] = u[Lr] || n), u[Lr] === n && document.head.insertBefore(u, i)
    })
    var l = {}
    Array.from(document.querySelectorAll('style['.concat(Ra, ']'))).forEach(
      function (u) {
        var s = u.getAttribute(Ra)
        if (l[s]) {
          if (u[Lr] === n) {
            var d
            ;(d = u.parentNode) === null || d === void 0 || d.removeChild(u)
          }
        } else l[s] = !0
      }
    )
  }
  return new KC(n)
}
var Uo = p.createContext({ hashPriority: 'low', cache: IC(), defaultCache: !0 })
function WC(n, r) {
  if (n.length !== r.length) return !1
  for (var i = 0; i < n.length; i++) if (n[i] !== r[i]) return !1
  return !0
}
var vv = (function () {
  function n() {
    bn(this, n),
      V(this, 'cache', void 0),
      V(this, 'keys', void 0),
      V(this, 'cacheCallTimes', void 0),
      (this.cache = new Map()),
      (this.keys = []),
      (this.cacheCallTimes = 0)
  }
  return (
    Sn(n, [
      {
        key: 'size',
        value: function () {
          return this.keys.length
        },
      },
      {
        key: 'internalGet',
        value: function (i) {
          var l,
            u,
            s =
              arguments.length > 1 && arguments[1] !== void 0
                ? arguments[1]
                : !1,
            d = { map: this.cache }
          return (
            i.forEach(function (g) {
              if (!d) d = void 0
              else {
                var h
                d =
                  (h = d) === null ||
                  h === void 0 ||
                  (h = h.map) === null ||
                  h === void 0
                    ? void 0
                    : h.get(g)
              }
            }),
            (l = d) !== null &&
              l !== void 0 &&
              l.value &&
              s &&
              (d.value[1] = this.cacheCallTimes++),
            (u = d) === null || u === void 0 ? void 0 : u.value
          )
        },
      },
      {
        key: 'get',
        value: function (i) {
          var l
          return (l = this.internalGet(i, !0)) === null || l === void 0
            ? void 0
            : l[0]
        },
      },
      {
        key: 'has',
        value: function (i) {
          return !!this.internalGet(i)
        },
      },
      {
        key: 'set',
        value: function (i, l) {
          var u = this
          if (!this.has(i)) {
            if (this.size() + 1 > n.MAX_CACHE_SIZE + n.MAX_CACHE_OFFSET) {
              var s = this.keys.reduce(
                  function (v, m) {
                    var S = se(v, 2),
                      b = S[1]
                    return u.internalGet(m)[1] < b
                      ? [m, u.internalGet(m)[1]]
                      : v
                  },
                  [this.keys[0], this.cacheCallTimes]
                ),
                d = se(s, 1),
                g = d[0]
              this.delete(g)
            }
            this.keys.push(i)
          }
          var h = this.cache
          i.forEach(function (v, m) {
            if (m === i.length - 1) h.set(v, { value: [l, u.cacheCallTimes++] })
            else {
              var S = h.get(v)
              S ? S.map || (S.map = new Map()) : h.set(v, { map: new Map() }),
                (h = h.get(v).map)
            }
          })
        },
      },
      {
        key: 'deleteByPath',
        value: function (i, l) {
          var u = i.get(l[0])
          if (l.length === 1) {
            var s
            return (
              u.map ? i.set(l[0], { map: u.map }) : i.delete(l[0]),
              (s = u.value) === null || s === void 0 ? void 0 : s[0]
            )
          }
          var d = this.deleteByPath(u.map, l.slice(1))
          return (!u.map || u.map.size === 0) && !u.value && i.delete(l[0]), d
        },
      },
      {
        key: 'delete',
        value: function (i) {
          if (this.has(i))
            return (
              (this.keys = this.keys.filter(function (l) {
                return !WC(l, i)
              })),
              this.deleteByPath(this.cache, i)
            )
        },
      },
    ]),
    n
  )
})()
V(vv, 'MAX_CACHE_SIZE', 20)
V(vv, 'MAX_CACHE_OFFSET', 5)
var p0 = 0,
  fy = (function () {
    function n(r) {
      bn(this, n),
        V(this, 'derivatives', void 0),
        V(this, 'id', void 0),
        (this.derivatives = Array.isArray(r) ? r : [r]),
        (this.id = p0),
        r.length === 0 && (r.length > 0, void 0),
        (p0 += 1)
    }
    return (
      Sn(n, [
        {
          key: 'getDerivativeToken',
          value: function (i) {
            return this.derivatives.reduce(
              function (l, u) {
                return u(i, l)
              },
              void 0
            )
          },
        },
      ]),
      n
    )
  })(),
  qf = new vv()
function Cd(n) {
  var r = Array.isArray(n) ? n : [n]
  return qf.has(r) || qf.set(r, new fy(r)), qf.get(r)
}
var JC = new WeakMap(),
  Gf = {}
function eE(n, r) {
  for (var i = JC, l = 0; l < r.length; l += 1) {
    var u = r[l]
    i.has(u) || i.set(u, new WeakMap()), (i = i.get(u))
  }
  return i.has(Gf) || i.set(Gf, n()), i.get(Gf)
}
var y0 = new WeakMap()
function xo(n) {
  var r = y0.get(n) || ''
  return (
    r ||
      (Object.keys(n).forEach(function (i) {
        var l = n[i]
        ;(r += i),
          l instanceof fy
            ? (r += l.id)
            : l && Ne(l) === 'object'
              ? (r += xo(l))
              : (r += l)
      }),
      (r = _o(r)),
      y0.set(n, r)),
    r
  )
}
function b0(n, r) {
  return _o(''.concat(r, '_').concat(xo(n)))
}
var Ed = $n()
function Ze(n) {
  return typeof n == 'number' ? ''.concat(n, 'px') : n
}
function pc(n, r, i) {
  var l,
    u = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {},
    s = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !1
  if (s) return n
  var d = K(K({}, u), {}, ((l = {}), V(l, vl, r), V(l, Ra, i), l)),
    g = Object.keys(d)
      .map(function (h) {
        var v = d[h]
        return v ? ''.concat(h, '="').concat(v, '"') : null
      })
      .filter(function (h) {
        return h
      })
      .join(' ')
  return '<style '.concat(g, '>').concat(n, '</style>')
}
var cc = function (r) {
    var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : ''
    return '--'
      .concat(i ? ''.concat(i, '-') : '')
      .concat(r)
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
      .replace(/([A-Z]+)([A-Z][a-z0-9]+)/g, '$1-$2')
      .replace(/([a-z])([A-Z0-9])/g, '$1-$2')
      .toLowerCase()
  },
  tE = function (r, i, l) {
    return Object.keys(r).length
      ? '.'
          .concat(i)
          .concat(l != null && l.scope ? '.'.concat(l.scope) : '', '{')
          .concat(
            Object.entries(r)
              .map(function (u) {
                var s = se(u, 2),
                  d = s[0],
                  g = s[1]
                return ''.concat(d, ':').concat(g, ';')
              })
              .join(''),
            '}'
          )
      : ''
  },
  dy = function (r, i, l) {
    var u = {},
      s = {}
    return (
      Object.entries(r).forEach(function (d) {
        var g,
          h,
          v = se(d, 2),
          m = v[0],
          S = v[1]
        if (l != null && (g = l.preserve) !== null && g !== void 0 && g[m])
          s[m] = S
        else if (
          (typeof S == 'string' || typeof S == 'number') &&
          !(l != null && (h = l.ignore) !== null && h !== void 0 && h[m])
        ) {
          var b,
            w = cc(m, l == null ? void 0 : l.prefix)
          ;(u[w] =
            typeof S == 'number' &&
            !(l != null && (b = l.unitless) !== null && b !== void 0 && b[m])
              ? ''.concat(S, 'px')
              : String(S)),
            (s[m] = 'var('.concat(w, ')'))
        }
      }),
      [s, tE(u, i, { scope: l == null ? void 0 : l.scope })]
    )
  },
  S0 = $n() ? p.useLayoutEffect : p.useEffect,
  jt = function (r, i) {
    var l = p.useRef(!0)
    S0(function () {
      return r(l.current)
    }, i),
      S0(function () {
        return (
          (l.current = !1),
          function () {
            l.current = !0
          }
        )
      }, [])
  },
  C0 = function (r, i) {
    jt(function (l) {
      if (!l) return r()
    }, i)
  },
  nE = K({}, Oc),
  E0 = nE.useInsertionEffect,
  aE = function (r, i, l) {
    p.useMemo(r, l),
      jt(function () {
        return i(!0)
      }, l)
  },
  rE = E0
    ? function (n, r, i) {
        return E0(function () {
          return n(), r()
        }, i)
      }
    : aE,
  iE = K({}, Oc),
  lE = iE.useInsertionEffect,
  oE = function (r) {
    var i = [],
      l = !1
    function u(s) {
      l || i.push(s)
    }
    return (
      p.useEffect(function () {
        return (
          (l = !1),
          function () {
            ;(l = !0),
              i.length &&
                i.forEach(function (s) {
                  return s()
                })
          }
        )
      }, r),
      u
    )
  },
  uE = function () {
    return function (r) {
      r()
    }
  },
  cE = typeof lE < 'u' ? oE : uE
function gv(n, r, i, l, u) {
  var s = p.useContext(Uo),
    d = s.cache,
    g = [n].concat(be(r)),
    h = Sd(g),
    v = cE([h]),
    m = function (x) {
      d.opUpdate(h, function (O) {
        var C = O || [void 0, void 0],
          A = se(C, 2),
          R = A[0],
          N = R === void 0 ? 0 : R,
          H = A[1],
          M = H,
          j = M || i(),
          _ = [N, j]
        return x ? x(_) : _
      })
    }
  p.useMemo(
    function () {
      m()
    },
    [h]
  )
  var S = d.opGet(h),
    b = S[1]
  return (
    rE(
      function () {
        u == null || u(b)
      },
      function (w) {
        return (
          m(function (x) {
            var O = se(x, 2),
              C = O[0],
              A = O[1]
            return w && C === 0 && (u == null || u(b)), [C + 1, A]
          }),
          function () {
            d.opUpdate(h, function (x) {
              var O = x || [],
                C = se(O, 2),
                A = C[0],
                R = A === void 0 ? 0 : A,
                N = C[1],
                H = R - 1
              return H === 0
                ? (v(function () {
                    ;(w || !d.opGet(h)) && (l == null || l(N, !1))
                  }),
                  null)
                : [R - 1, N]
            })
          }
        )
      },
      [h]
    ),
    b
  )
}
var sE = {},
  fE = 'css',
  si = new Map()
function dE(n) {
  si.set(n, (si.get(n) || 0) + 1)
}
function vE(n, r) {
  if (typeof document < 'u') {
    var i = document.querySelectorAll('style['.concat(vl, '="').concat(n, '"]'))
    i.forEach(function (l) {
      if (l[Lr] === r) {
        var u
        ;(u = l.parentNode) === null || u === void 0 || u.removeChild(l)
      }
    })
  }
}
var gE = 0
function hE(n, r) {
  si.set(n, (si.get(n) || 0) - 1)
  var i = Array.from(si.keys()),
    l = i.filter(function (u) {
      var s = si.get(u) || 0
      return s <= 0
    })
  i.length - l.length > gE &&
    l.forEach(function (u) {
      vE(u, r), si.delete(u)
    })
}
var mE = function (r, i, l, u) {
    var s = l.getDerivativeToken(r),
      d = K(K({}, s), i)
    return u && (d = u(d)), d
  },
  vy = 'token'
function pE(n, r) {
  var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
    l = p.useContext(Uo),
    u = l.cache.instanceId,
    s = l.container,
    d = i.salt,
    g = d === void 0 ? '' : d,
    h = i.override,
    v = h === void 0 ? sE : h,
    m = i.formatToken,
    S = i.getComputedToken,
    b = i.cssVar,
    w = eE(function () {
      return Object.assign.apply(Object, [{}].concat(be(r)))
    }, r),
    x = xo(w),
    O = xo(v),
    C = b ? xo(b) : '',
    A = gv(
      vy,
      [g, n.id, x, O, C],
      function () {
        var R,
          N = S ? S(w, v, n) : mE(w, v, n, m),
          H = K({}, N),
          M = ''
        if (b) {
          var j = dy(N, b.key, {
              prefix: b.prefix,
              ignore: b.ignore,
              unitless: b.unitless,
              preserve: b.preserve,
            }),
            _ = se(j, 2)
          ;(N = _[0]), (M = _[1])
        }
        var G = b0(N, g)
        ;(N._tokenKey = G), (H._tokenKey = b0(H, g))
        var P =
          (R = b == null ? void 0 : b.key) !== null && R !== void 0 ? R : G
        ;(N._themeKey = P), dE(P)
        var Y = ''.concat(fE, '-').concat(_o(G))
        return (N._hashId = Y), [N, Y, H, M, (b == null ? void 0 : b.key) || '']
      },
      function (R) {
        hE(R[0]._themeKey, u)
      },
      function (R) {
        var N = se(R, 4),
          H = N[0],
          M = N[3]
        if (b && M) {
          var j = or(M, _o('css-variables-'.concat(H._themeKey)), {
            mark: Ra,
            prepend: 'queue',
            attachTo: s,
            priority: -999,
          })
          ;(j[Lr] = u), j.setAttribute(vl, H._themeKey)
        }
      }
    )
  return A
}
var yE = function (r, i, l) {
    var u = se(r, 5),
      s = u[2],
      d = u[3],
      g = u[4],
      h = l || {},
      v = h.plain
    if (!d) return null
    var m = s._tokenKey,
      S = -999,
      b = { 'data-rc-order': 'prependQueue', 'data-rc-priority': ''.concat(S) },
      w = pc(d, g, m, b, v)
    return [S, m, w]
  },
  bE = {
    animationIterationCount: 1,
    borderImageOutset: 1,
    borderImageSlice: 1,
    borderImageWidth: 1,
    boxFlex: 1,
    boxFlexGroup: 1,
    boxOrdinalGroup: 1,
    columnCount: 1,
    columns: 1,
    flex: 1,
    flexGrow: 1,
    flexPositive: 1,
    flexShrink: 1,
    flexNegative: 1,
    flexOrder: 1,
    gridRow: 1,
    gridRowEnd: 1,
    gridRowSpan: 1,
    gridRowStart: 1,
    gridColumn: 1,
    gridColumnEnd: 1,
    gridColumnSpan: 1,
    gridColumnStart: 1,
    msGridRow: 1,
    msGridRowSpan: 1,
    msGridColumn: 1,
    msGridColumnSpan: 1,
    fontWeight: 1,
    lineHeight: 1,
    opacity: 1,
    order: 1,
    orphans: 1,
    tabSize: 1,
    widows: 1,
    zIndex: 1,
    zoom: 1,
    WebkitLineClamp: 1,
    fillOpacity: 1,
    floodOpacity: 1,
    stopOpacity: 1,
    strokeDasharray: 1,
    strokeDashoffset: 1,
    strokeMiterlimit: 1,
    strokeOpacity: 1,
    strokeWidth: 1,
  },
  gy = 'comm',
  hy = 'rule',
  my = 'decl',
  SE = '@import',
  CE = '@namespace',
  EE = '@keyframes',
  xE = '@layer',
  py = Math.abs,
  hv = String.fromCharCode
function yy(n) {
  return n.trim()
}
function sc(n, r, i) {
  return n.replace(r, i)
}
function wE(n, r, i) {
  return n.indexOf(r, i)
}
function sl(n, r) {
  return n.charCodeAt(r) | 0
}
function gl(n, r, i) {
  return n.slice(r, i)
}
function Ha(n) {
  return n.length
}
function OE(n) {
  return n.length
}
function Iu(n, r) {
  return r.push(n), n
}
var _c = 1,
  hl = 1,
  by = 0,
  fa = 0,
  Kt = 0,
  bl = ''
function mv(n, r, i, l, u, s, d, g) {
  return {
    value: n,
    root: r,
    parent: i,
    type: l,
    props: u,
    children: s,
    line: _c,
    column: hl,
    length: d,
    return: '',
    siblings: g,
  }
}
function TE() {
  return Kt
}
function RE() {
  return (
    (Kt = fa > 0 ? sl(bl, --fa) : 0), hl--, Kt === 10 && ((hl = 1), _c--), Kt
  )
}
function Aa() {
  return (
    (Kt = fa < by ? sl(bl, fa++) : 0), hl++, Kt === 10 && ((hl = 1), _c++), Kt
  )
}
function Vr() {
  return sl(bl, fa)
}
function fc() {
  return fa
}
function zc(n, r) {
  return gl(bl, n, r)
}
function $o(n) {
  switch (n) {
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    case 59:
    case 123:
    case 125:
      return 4
    case 58:
      return 3
    case 34:
    case 39:
    case 40:
    case 91:
      return 2
    case 41:
    case 93:
      return 1
  }
  return 0
}
function AE(n) {
  return (_c = hl = 1), (by = Ha((bl = n))), (fa = 0), []
}
function ME(n) {
  return (bl = ''), n
}
function Pf(n) {
  return yy(zc(fa - 1, xd(n === 91 ? n + 2 : n === 40 ? n + 1 : n)))
}
function _E(n) {
  for (; (Kt = Vr()) && Kt < 33; ) Aa()
  return $o(n) > 2 || $o(Kt) > 3 ? '' : ' '
}
function zE(n, r) {
  for (
    ;
    --r &&
    Aa() &&
    !(Kt < 48 || Kt > 102 || (Kt > 57 && Kt < 65) || (Kt > 70 && Kt < 97));

  );
  return zc(n, fc() + (r < 6 && Vr() == 32 && Aa() == 32))
}
function xd(n) {
  for (; Aa(); )
    switch (Kt) {
      case n:
        return fa
      case 34:
      case 39:
        n !== 34 && n !== 39 && xd(Kt)
        break
      case 40:
        n === 41 && xd(n)
        break
      case 92:
        Aa()
        break
    }
  return fa
}
function $E(n, r) {
  for (; Aa() && n + Kt !== 57; ) if (n + Kt === 84 && Vr() === 47) break
  return '/*' + zc(r, fa - 1) + '*' + hv(n === 47 ? n : Aa())
}
function NE(n) {
  for (; !$o(Vr()); ) Aa()
  return zc(n, fa)
}
function jE(n) {
  return ME(dc('', null, null, null, [''], (n = AE(n)), 0, [0], n))
}
function dc(n, r, i, l, u, s, d, g, h) {
  for (
    var v = 0,
      m = 0,
      S = d,
      b = 0,
      w = 0,
      x = 0,
      O = 1,
      C = 1,
      A = 1,
      R = 0,
      N = '',
      H = u,
      M = s,
      j = l,
      _ = N;
    C;

  )
    switch (((x = R), (R = Aa()))) {
      case 40:
        if (x != 108 && sl(_, S - 1) == 58) {
          wE((_ += sc(Pf(R), '&', '&\f')), '&\f', py(v ? g[v - 1] : 0)) != -1 &&
            (A = -1)
          break
        }
      case 34:
      case 39:
      case 91:
        _ += Pf(R)
        break
      case 9:
      case 10:
      case 13:
      case 32:
        _ += _E(x)
        break
      case 92:
        _ += zE(fc() - 1, 7)
        continue
      case 47:
        switch (Vr()) {
          case 42:
          case 47:
            Iu(DE($E(Aa(), fc()), r, i, h), h),
              ($o(x || 1) == 5 || $o(Vr() || 1) == 5) &&
                Ha(_) &&
                gl(_, -1, void 0) !== ' ' &&
                (_ += ' ')
            break
          default:
            _ += '/'
        }
        break
      case 123 * O:
        g[v++] = Ha(_) * A
      case 125 * O:
      case 59:
      case 0:
        switch (R) {
          case 0:
          case 125:
            C = 0
          case 59 + m:
            A == -1 && (_ = sc(_, /\f/g, '')),
              w > 0 &&
                (Ha(_) - S || (O === 0 && x === 47)) &&
                Iu(
                  w > 32
                    ? w0(_ + ';', l, i, S - 1, h)
                    : w0(sc(_, ' ', '') + ';', l, i, S - 2, h),
                  h
                )
            break
          case 59:
            _ += ';'
          default:
            if (
              (Iu(
                (j = x0(_, r, i, v, m, u, g, N, (H = []), (M = []), S, s)),
                s
              ),
              R === 123)
            )
              if (m === 0) dc(_, r, j, j, H, s, S, g, M)
              else {
                switch (b) {
                  case 99:
                    if (sl(_, 3) === 110) break
                  case 108:
                    if (sl(_, 2) === 97) break
                  default:
                    m = 0
                  case 100:
                  case 109:
                  case 115:
                }
                m
                  ? dc(
                      n,
                      j,
                      j,
                      l && Iu(x0(n, j, j, 0, 0, u, g, N, u, (H = []), S, M), M),
                      u,
                      M,
                      S,
                      g,
                      l ? H : M
                    )
                  : dc(_, j, j, j, [''], M, 0, g, M)
              }
        }
        ;(v = m = w = 0), (O = A = 1), (N = _ = ''), (S = d)
        break
      case 58:
        ;(S = 1 + Ha(_)), (w = x)
      default:
        if (O < 1) {
          if (R == 123) --O
          else if (R == 125 && O++ == 0 && RE() == 125) continue
        }
        switch (((_ += hv(R)), R * O)) {
          case 38:
            A = m > 0 ? 1 : ((_ += '\f'), -1)
            break
          case 44:
            ;(g[v++] = (Ha(_) - 1) * A), (A = 1)
            break
          case 64:
            Vr() === 45 && (_ += Pf(Aa())),
              (b = Vr()),
              (m = S = Ha((N = _ += NE(fc())))),
              R++
            break
          case 45:
            x === 45 && Ha(_) == 2 && (O = 0)
        }
    }
  return s
}
function x0(n, r, i, l, u, s, d, g, h, v, m, S) {
  for (
    var b = u - 1, w = u === 0 ? s : [''], x = OE(w), O = 0, C = 0, A = 0;
    O < l;
    ++O
  )
    for (var R = 0, N = gl(n, b + 1, (b = py((C = d[O])))), H = n; R < x; ++R)
      (H = yy(C > 0 ? w[R] + ' ' + N : sc(N, /&\f/g, w[R]))) && (h[A++] = H)
  return mv(n, r, i, u === 0 ? hy : g, h, v, m, S)
}
function DE(n, r, i, l) {
  return mv(n, r, i, gy, hv(TE()), gl(n, 2, -2), 0, l)
}
function w0(n, r, i, l, u) {
  return mv(n, r, i, my, gl(n, 0, l), gl(n, l + 1, -1), l, u)
}
function wd(n, r) {
  for (var i = '', l = 0; l < n.length; l++) i += r(n[l], l, n, r) || ''
  return i
}
function HE(n, r, i, l) {
  switch (n.type) {
    case xE:
      if (n.children.length) break
    case SE:
    case CE:
    case my:
      return (n.return = n.return || n.value)
    case gy:
      return ''
    case EE:
      return (n.return = n.value + '{' + wd(n.children, l) + '}')
    case hy:
      if (!Ha((n.value = n.props.join(',')))) return ''
  }
  return Ha((i = wd(n.children, l))) ? (n.return = n.value + '{' + i + '}') : ''
}
var O0 = 'data-ant-cssinjs-cache-path',
  Sy = '_FILE_STYLE__',
  di,
  Cy = !0
function BE() {
  if (!di && ((di = {}), $n())) {
    var n = document.createElement('div')
    ;(n.className = O0),
      (n.style.position = 'fixed'),
      (n.style.visibility = 'hidden'),
      (n.style.top = '-9999px'),
      document.body.appendChild(n)
    var r = getComputedStyle(n).content || ''
    ;(r = r.replace(/^"/, '').replace(/"$/, '')),
      r.split(';').forEach(function (u) {
        var s = u.split(':'),
          d = se(s, 2),
          g = d[0],
          h = d[1]
        di[g] = h
      })
    var i = document.querySelector('style['.concat(O0, ']'))
    if (i) {
      var l
      ;(Cy = !1),
        (l = i.parentNode) === null || l === void 0 || l.removeChild(i)
    }
    document.body.removeChild(n)
  }
}
function LE(n) {
  return BE(), !!di[n]
}
function VE(n) {
  var r = di[n],
    i = null
  if (r && $n())
    if (Cy) i = Sy
    else {
      var l = document.querySelector(
        'style['.concat(Ra, '="').concat(di[n], '"]')
      )
      l ? (i = l.innerHTML) : delete di[n]
    }
  return [i, r]
}
var UE = '_skip_check_',
  Ey = '_multi_value_'
function vc(n) {
  var r = wd(jE(n), HE)
  return r.replace(/\{%%%\:[^;];}/g, ';')
}
function FE(n) {
  return Ne(n) === 'object' && n && (UE in n || Ey in n)
}
function T0(n, r, i) {
  if (!r) return n
  var l = '.'.concat(r),
    u = i === 'low' ? ':where('.concat(l, ')') : l,
    s = n.split(',').map(function (d) {
      var g,
        h = d.trim().split(/\s+/),
        v = h[0] || '',
        m =
          ((g = v.match(/^\w+/)) === null || g === void 0 ? void 0 : g[0]) || ''
      return (
        (v = ''.concat(m).concat(u).concat(v.slice(m.length))),
        [v].concat(be(h.slice(1))).join(' ')
      )
    })
  return s.join(',')
}
var qE = function n(r) {
  var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
    l =
      arguments.length > 2 && arguments[2] !== void 0
        ? arguments[2]
        : { root: !0, parentSelectors: [] },
    u = l.root,
    s = l.injectHash,
    d = l.parentSelectors,
    g = i.hashId,
    h = i.layer
  i.path
  var v = i.hashPriority,
    m = i.transformers,
    S = m === void 0 ? [] : m
  i.linters
  var b = '',
    w = {}
  function x(A) {
    var R = A.getName(g)
    if (!w[R]) {
      var N = n(A.style, i, { root: !1, parentSelectors: d }),
        H = se(N, 1),
        M = H[0]
      w[R] = '@keyframes '.concat(A.getName(g)).concat(M)
    }
  }
  function O(A) {
    var R = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : []
    return (
      A.forEach(function (N) {
        Array.isArray(N) ? O(N, R) : N && R.push(N)
      }),
      R
    )
  }
  var C = O(Array.isArray(r) ? r : [r])
  return (
    C.forEach(function (A) {
      var R = typeof A == 'string' && !u ? {} : A
      if (typeof R == 'string')
        b += ''.concat(
          R,
          `
`
        )
      else if (R._keyframe) x(R)
      else {
        var N = S.reduce(function (H, M) {
          var j
          return (
            (M == null || (j = M.visit) === null || j === void 0
              ? void 0
              : j.call(M, H)) || H
          )
        }, R)
        Object.keys(N).forEach(function (H) {
          var M = N[H]
          if (
            Ne(M) === 'object' &&
            M &&
            (H !== 'animationName' || !M._keyframe) &&
            !FE(M)
          ) {
            var j = !1,
              _ = H.trim(),
              G = !1
            ;(u || s) && g
              ? _.startsWith('@')
                ? (j = !0)
                : _ === '&'
                  ? (_ = T0('', g, v))
                  : (_ = T0(H, g, v))
              : u && !g && (_ === '&' || _ === '') && ((_ = ''), (G = !0))
            var P = n(M, i, {
                root: G,
                injectHash: j,
                parentSelectors: [].concat(be(d), [_]),
              }),
              Y = se(P, 2),
              te = Y[0],
              W = Y[1]
            ;(w = K(K({}, w), W)), (b += ''.concat(_).concat(te))
          } else {
            let ne = function ($, L) {
              var Z = $.replace(/[A-Z]/g, function (T) {
                  return '-'.concat(T.toLowerCase())
                }),
                oe = L
              !bE[$] &&
                typeof oe == 'number' &&
                oe !== 0 &&
                (oe = ''.concat(oe, 'px')),
                $ === 'animationName' &&
                  L !== null &&
                  L !== void 0 &&
                  L._keyframe &&
                  (x(L), (oe = L.getName(g))),
                (b += ''.concat(Z, ':').concat(oe, ';'))
            }
            var ae,
              k =
                (ae = M == null ? void 0 : M.value) !== null && ae !== void 0
                  ? ae
                  : M
            Ne(M) === 'object' &&
            M !== null &&
            M !== void 0 &&
            M[Ey] &&
            Array.isArray(k)
              ? k.forEach(function ($) {
                  ne(H, $)
                })
              : ne(H, k)
          }
        })
      }
    }),
    u
      ? h &&
        (b && (b = '@layer '.concat(h.name, ' {').concat(b, '}')),
        h.dependencies &&
          (w['@layer '.concat(h.name)] = h.dependencies.map(function (A) {
            return '@layer '.concat(A, ', ').concat(h.name, ';')
          }).join(`
`)))
      : (b = '{'.concat(b, '}')),
    [b, w]
  )
}
function xy(n, r) {
  return _o(''.concat(n.join('%')).concat(r))
}
function GE() {
  return null
}
var wy = 'style'
function Od(n, r) {
  var i = n.token,
    l = n.path,
    u = n.hashId,
    s = n.layer,
    d = n.nonce,
    g = n.clientOnly,
    h = n.order,
    v = h === void 0 ? 0 : h,
    m = p.useContext(Uo),
    S = m.autoClear
  m.mock
  var b = m.defaultCache,
    w = m.hashPriority,
    x = m.container,
    O = m.ssrInline,
    C = m.transformers,
    A = m.linters,
    R = m.cache,
    N = m.layer,
    H = i._tokenKey,
    M = [H]
  N && M.push('layer'), M.push.apply(M, be(l))
  var j = Ed,
    _ = gv(
      wy,
      M,
      function () {
        var W = M.join('|')
        if (LE(W)) {
          var ae = VE(W),
            k = se(ae, 2),
            ne = k[0],
            $ = k[1]
          if (ne) return [ne, H, $, {}, g, v]
        }
        var L = r(),
          Z = qE(L, {
            hashId: u,
            hashPriority: w,
            layer: N ? s : void 0,
            path: l.join('-'),
            transformers: C,
            linters: A,
          }),
          oe = se(Z, 2),
          T = oe[0],
          q = oe[1],
          ee = vc(T),
          J = xy(M, ee)
        return [ee, H, J, q, g, v]
      },
      function (W, ae) {
        var k = se(W, 3),
          ne = k[2]
        ;(ae || S) && Ed && zo(ne, { mark: Ra })
      },
      function (W) {
        var ae = se(W, 4),
          k = ae[0]
        ae[1]
        var ne = ae[2],
          $ = ae[3]
        if (j && k !== Sy) {
          var L = {
              mark: Ra,
              prepend: N ? !1 : 'queue',
              attachTo: x,
              priority: v,
            },
            Z = typeof d == 'function' ? d() : d
          Z && (L.csp = { nonce: Z })
          var oe = [],
            T = []
          Object.keys($).forEach(function (ee) {
            ee.startsWith('@layer') ? oe.push(ee) : T.push(ee)
          }),
            oe.forEach(function (ee) {
              or(
                vc($[ee]),
                '_layer-'.concat(ee),
                K(K({}, L), {}, { prepend: !0 })
              )
            })
          var q = or(k, ne, L)
          ;(q[Lr] = R.instanceId),
            q.setAttribute(vl, H),
            T.forEach(function (ee) {
              or(vc($[ee]), '_effect-'.concat(ee), L)
            })
        }
      }
    ),
    G = se(_, 3),
    P = G[0],
    Y = G[1],
    te = G[2]
  return function (W) {
    var ae
    if (!O || j || !b) ae = p.createElement(GE, null)
    else {
      var k
      ae = p.createElement(
        'style',
        Dt({}, ((k = {}), V(k, vl, Y), V(k, Ra, te), k), {
          dangerouslySetInnerHTML: { __html: P },
        })
      )
    }
    return p.createElement(p.Fragment, null, ae, W)
  }
}
var PE = function (r, i, l) {
    var u = se(r, 6),
      s = u[0],
      d = u[1],
      g = u[2],
      h = u[3],
      v = u[4],
      m = u[5],
      S = l || {},
      b = S.plain
    if (v) return null
    var w = s,
      x = { 'data-rc-order': 'prependQueue', 'data-rc-priority': ''.concat(m) }
    return (
      (w = pc(s, d, g, x, b)),
      h &&
        Object.keys(h).forEach(function (O) {
          if (!i[O]) {
            i[O] = !0
            var C = vc(h[O]),
              A = pc(C, d, '_effect-'.concat(O), x, b)
            O.startsWith('@layer') ? (w = A + w) : (w += A)
          }
        }),
      [m, g, w]
    )
  },
  Oy = 'cssVar',
  XE = function (r, i) {
    var l = r.key,
      u = r.prefix,
      s = r.unitless,
      d = r.ignore,
      g = r.token,
      h = r.scope,
      v = h === void 0 ? '' : h,
      m = p.useContext(Uo),
      S = m.cache.instanceId,
      b = m.container,
      w = g._tokenKey,
      x = [].concat(be(r.path), [l, v, w]),
      O = gv(
        Oy,
        x,
        function () {
          var C = i(),
            A = dy(C, l, { prefix: u, unitless: s, ignore: d, scope: v }),
            R = se(A, 2),
            N = R[0],
            H = R[1],
            M = xy(x, H)
          return [N, H, M, l]
        },
        function (C) {
          var A = se(C, 3),
            R = A[2]
          Ed && zo(R, { mark: Ra })
        },
        function (C) {
          var A = se(C, 3),
            R = A[1],
            N = A[2]
          if (R) {
            var H = or(R, N, {
              mark: Ra,
              prepend: 'queue',
              attachTo: b,
              priority: -999,
            })
            ;(H[Lr] = S), H.setAttribute(vl, l)
          }
        }
      )
    return O
  },
  YE = function (r, i, l) {
    var u = se(r, 4),
      s = u[1],
      d = u[2],
      g = u[3],
      h = l || {},
      v = h.plain
    if (!s) return null
    var m = -999,
      S = { 'data-rc-order': 'prependQueue', 'data-rc-priority': ''.concat(m) },
      b = pc(s, g, d, S, v)
    return [m, d, b]
  },
  yo
;(yo = {}), V(yo, wy, PE), V(yo, vy, yE), V(yo, Oy, YE)
var va = (function () {
  function n(r, i) {
    bn(this, n),
      V(this, 'name', void 0),
      V(this, 'style', void 0),
      V(this, '_keyframe', !0),
      (this.name = r),
      (this.style = i)
  }
  return (
    Sn(n, [
      {
        key: 'getName',
        value: function () {
          var i =
            arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : ''
          return i ? ''.concat(i, '-').concat(this.name) : this.name
        },
      },
    ]),
    n
  )
})()
function tl(n) {
  return (n.notSplit = !0), n
}
tl(['borderTop', 'borderBottom']),
  tl(['borderTop']),
  tl(['borderBottom']),
  tl(['borderLeft', 'borderRight']),
  tl(['borderLeft']),
  tl(['borderRight'])
var pv = p.createContext({})
function kE(n) {
  return ly(n) || ny(n) || sv(n) || oy()
}
function Ba(n, r) {
  for (var i = n, l = 0; l < r.length; l += 1) {
    if (i == null) return
    i = i[r[l]]
  }
  return i
}
function Ty(n, r, i, l) {
  if (!r.length) return i
  var u = kE(r),
    s = u[0],
    d = u.slice(1),
    g
  return (
    !n && typeof s == 'number'
      ? (g = [])
      : Array.isArray(n)
        ? (g = be(n))
        : (g = K({}, n)),
    l && i === void 0 && d.length === 1
      ? delete g[s][d[0]]
      : (g[s] = Ty(g[s], d, i, l)),
    g
  )
}
function Oa(n, r, i) {
  var l = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1
  return r.length && l && i === void 0 && !Ba(n, r.slice(0, -1))
    ? n
    : Ty(n, r, i, l)
}
function QE(n) {
  return (
    Ne(n) === 'object' &&
    n !== null &&
    Object.getPrototypeOf(n) === Object.prototype
  )
}
function R0(n) {
  return Array.isArray(n) ? [] : {}
}
var ZE = typeof Reflect > 'u' ? Object.keys : Reflect.ownKeys
function ol() {
  for (var n = arguments.length, r = new Array(n), i = 0; i < n; i++)
    r[i] = arguments[i]
  var l = R0(r[0])
  return (
    r.forEach(function (u) {
      function s(d, g) {
        var h = new Set(g),
          v = Ba(u, d),
          m = Array.isArray(v)
        if (m || QE(v)) {
          if (!h.has(v)) {
            h.add(v)
            var S = Ba(l, d)
            m
              ? (l = Oa(l, d, []))
              : (!S || Ne(S) !== 'object') && (l = Oa(l, d, R0(v))),
              ZE(v).forEach(function (b) {
                s([].concat(be(d), [b]), h)
              })
          }
        } else l = Oa(l, d, v)
      }
      s([])
    }),
    l
  )
}
function KE() {}
const IE = p.createContext({}),
  Ry = () => {
    const n = () => {}
    return (n.deprecated = KE), n
  },
  WE = p.createContext(void 0)
var JE = {
    items_per_page: '/ page',
    jump_to: 'Go to',
    jump_to_confirm: 'confirm',
    page: 'Page',
    prev_page: 'Previous Page',
    next_page: 'Next Page',
    prev_5: 'Previous 5 Pages',
    next_5: 'Next 5 Pages',
    prev_3: 'Previous 3 Pages',
    next_3: 'Next 3 Pages',
    page_size: 'Page Size',
  },
  ex = {
    yearFormat: 'YYYY',
    dayFormat: 'D',
    cellMeridiemFormat: 'A',
    monthBeforeYear: !0,
  },
  tx = K(
    K({}, ex),
    {},
    {
      locale: 'en_US',
      today: 'Today',
      now: 'Now',
      backToToday: 'Back to today',
      ok: 'OK',
      clear: 'Clear',
      week: 'Week',
      month: 'Month',
      year: 'Year',
      timeSelect: 'select time',
      dateSelect: 'select date',
      weekSelect: 'Choose a week',
      monthSelect: 'Choose a month',
      yearSelect: 'Choose a year',
      decadeSelect: 'Choose a decade',
      dateFormat: 'M/D/YYYY',
      dateTimeFormat: 'M/D/YYYY HH:mm:ss',
      previousMonth: 'Previous month (PageUp)',
      nextMonth: 'Next month (PageDown)',
      previousYear: 'Last year (Control + left)',
      nextYear: 'Next year (Control + right)',
      previousDecade: 'Last decade',
      nextDecade: 'Next decade',
      previousCentury: 'Last century',
      nextCentury: 'Next century',
    }
  )
const Ay = {
    placeholder: 'Select time',
    rangePlaceholder: ['Start time', 'End time'],
  },
  A0 = {
    lang: Object.assign(
      {
        placeholder: 'Select date',
        yearPlaceholder: 'Select year',
        quarterPlaceholder: 'Select quarter',
        monthPlaceholder: 'Select month',
        weekPlaceholder: 'Select week',
        rangePlaceholder: ['Start date', 'End date'],
        rangeYearPlaceholder: ['Start year', 'End year'],
        rangeQuarterPlaceholder: ['Start quarter', 'End quarter'],
        rangeMonthPlaceholder: ['Start month', 'End month'],
        rangeWeekPlaceholder: ['Start week', 'End week'],
      },
      tx
    ),
    timePickerLocale: Object.assign({}, Ay),
  },
  Yn = '${label} is not a valid ${type}',
  ml = {
    locale: 'en',
    Pagination: JE,
    DatePicker: A0,
    TimePicker: Ay,
    Calendar: A0,
    global: { placeholder: 'Please select', close: 'Close' },
    Table: {
      filterTitle: 'Filter menu',
      filterConfirm: 'OK',
      filterReset: 'Reset',
      filterEmptyText: 'No filters',
      filterCheckAll: 'Select all items',
      filterSearchPlaceholder: 'Search in filters',
      emptyText: 'No data',
      selectAll: 'Select current page',
      selectInvert: 'Invert current page',
      selectNone: 'Clear all data',
      selectionAll: 'Select all data',
      sortTitle: 'Sort',
      expand: 'Expand row',
      collapse: 'Collapse row',
      triggerDesc: 'Click to sort descending',
      triggerAsc: 'Click to sort ascending',
      cancelSort: 'Click to cancel sorting',
    },
    Tour: { Next: 'Next', Previous: 'Previous', Finish: 'Finish' },
    Modal: { okText: 'OK', cancelText: 'Cancel', justOkText: 'OK' },
    Popconfirm: { okText: 'OK', cancelText: 'Cancel' },
    Transfer: {
      titles: ['', ''],
      searchPlaceholder: 'Search here',
      itemUnit: 'item',
      itemsUnit: 'items',
      remove: 'Remove',
      selectCurrent: 'Select current page',
      removeCurrent: 'Remove current page',
      selectAll: 'Select all data',
      deselectAll: 'Deselect all data',
      removeAll: 'Remove all data',
      selectInvert: 'Invert current page',
    },
    Upload: {
      uploading: 'Uploading...',
      removeFile: 'Remove file',
      uploadError: 'Upload error',
      previewFile: 'Preview file',
      downloadFile: 'Download file',
    },
    Empty: { description: 'No data' },
    Icon: { icon: 'icon' },
    Text: {
      edit: 'Edit',
      copy: 'Copy',
      copied: 'Copied',
      expand: 'Expand',
      collapse: 'Collapse',
    },
    Form: {
      optional: '(optional)',
      defaultValidateMessages: {
        default: 'Field validation error for ${label}',
        required: 'Please enter ${label}',
        enum: '${label} must be one of [${enum}]',
        whitespace: '${label} cannot be a blank character',
        date: {
          format: '${label} date format is invalid',
          parse: '${label} cannot be converted to a date',
          invalid: '${label} is an invalid date',
        },
        types: {
          string: Yn,
          method: Yn,
          array: Yn,
          object: Yn,
          number: Yn,
          date: Yn,
          boolean: Yn,
          integer: Yn,
          float: Yn,
          regexp: Yn,
          email: Yn,
          url: Yn,
          hex: Yn,
        },
        string: {
          len: '${label} must be ${len} characters',
          min: '${label} must be at least ${min} characters',
          max: '${label} must be up to ${max} characters',
          range: '${label} must be between ${min}-${max} characters',
        },
        number: {
          len: '${label} must be equal to ${len}',
          min: '${label} must be minimum ${min}',
          max: '${label} must be maximum ${max}',
          range: '${label} must be between ${min}-${max}',
        },
        array: {
          len: 'Must be ${len} ${label}',
          min: 'At least ${min} ${label}',
          max: 'At most ${max} ${label}',
          range: 'The amount of ${label} must be between ${min}-${max}',
        },
        pattern: { mismatch: '${label} does not match the pattern ${pattern}' },
      },
    },
    Image: { preview: 'Preview' },
    QRCode: {
      expired: 'QR code expired',
      refresh: 'Refresh',
      scanned: 'Scanned',
    },
    ColorPicker: {
      presetEmpty: 'Empty',
      transparent: 'Transparent',
      singleColor: 'Single',
      gradientColor: 'Gradient',
    },
  }
Object.assign({}, ml.Modal)
let gc = []
const M0 = () =>
  gc.reduce((n, r) => Object.assign(Object.assign({}, n), r), ml.Modal)
function nx(n) {
  if (n) {
    const r = Object.assign({}, n)
    return (
      gc.push(r),
      M0(),
      () => {
        ;(gc = gc.filter((i) => i !== r)), M0()
      }
    )
  }
  Object.assign({}, ml.Modal)
}
const yv = p.createContext(void 0),
  ax = (n, r) => {
    const i = p.useContext(yv),
      l = p.useMemo(() => {
        var s
        const d = ml[n],
          g = (s = i == null ? void 0 : i[n]) !== null && s !== void 0 ? s : {}
        return Object.assign(
          Object.assign({}, typeof d == 'function' ? d() : d),
          g || {}
        )
      }, [n, r, i]),
      u = p.useMemo(() => {
        const s = i == null ? void 0 : i.locale
        return i != null && i.exist && !s ? ml.locale : s
      }, [i])
    return [l, u]
  },
  rx = 'internalMark',
  ix = (n) => {
    const { locale: r = {}, children: i, _ANT_MARK__: l } = n
    p.useEffect(() => nx(r == null ? void 0 : r.Modal), [r])
    const u = p.useMemo(
      () => Object.assign(Object.assign({}, r), { exist: !0 }),
      [r]
    )
    return p.createElement(yv.Provider, { value: u }, i)
  },
  My = {
    blue: '#1677FF',
    purple: '#722ED1',
    cyan: '#13C2C2',
    green: '#52C41A',
    magenta: '#EB2F96',
    pink: '#EB2F96',
    red: '#F5222D',
    orange: '#FA8C16',
    yellow: '#FADB14',
    volcano: '#FA541C',
    geekblue: '#2F54EB',
    gold: '#FAAD14',
    lime: '#A0D911',
  },
  No = Object.assign(Object.assign({}, My), {
    colorPrimary: '#1677ff',
    colorSuccess: '#52c41a',
    colorWarning: '#faad14',
    colorError: '#ff4d4f',
    colorInfo: '#1677ff',
    colorLink: '',
    colorTextBase: '',
    colorBgBase: '',
    fontFamily: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol',
'Noto Color Emoji'`,
    fontFamilyCode:
      "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace",
    fontSize: 14,
    lineWidth: 1,
    lineType: 'solid',
    motionUnit: 0.1,
    motionBase: 0,
    motionEaseOutCirc: 'cubic-bezier(0.08, 0.82, 0.17, 1)',
    motionEaseInOutCirc: 'cubic-bezier(0.78, 0.14, 0.15, 0.86)',
    motionEaseOut: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
    motionEaseInOut: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
    motionEaseOutBack: 'cubic-bezier(0.12, 0.4, 0.29, 1.46)',
    motionEaseInBack: 'cubic-bezier(0.71, -0.46, 0.88, 0.6)',
    motionEaseInQuint: 'cubic-bezier(0.755, 0.05, 0.855, 0.06)',
    motionEaseOutQuint: 'cubic-bezier(0.23, 1, 0.32, 1)',
    borderRadius: 6,
    sizeUnit: 4,
    sizeStep: 4,
    sizePopupArrow: 16,
    controlHeight: 32,
    zIndexBase: 0,
    zIndexPopupBase: 1e3,
    opacityImage: 1,
    wireframe: !1,
    motion: !0,
  }),
  cn = Math.round
function Xf(n, r) {
  const i =
      n
        .replace(/^[^(]*\((.*)/, '$1')
        .replace(/\).*/, '')
        .match(/\d*\.?\d+%?/g) || [],
    l = i.map((u) => parseFloat(u))
  for (let u = 0; u < 3; u += 1) l[u] = r(l[u] || 0, i[u] || '', u)
  return i[3] ? (l[3] = i[3].includes('%') ? l[3] / 100 : l[3]) : (l[3] = 1), l
}
const _0 = (n, r, i) => (i === 0 ? n : n / 100)
function bo(n, r) {
  const i = r || 255
  return n > i ? i : n < 0 ? 0 : n
}
class Pt {
  constructor(r) {
    V(this, 'isValid', !0),
      V(this, 'r', 0),
      V(this, 'g', 0),
      V(this, 'b', 0),
      V(this, 'a', 1),
      V(this, '_h', void 0),
      V(this, '_s', void 0),
      V(this, '_l', void 0),
      V(this, '_v', void 0),
      V(this, '_max', void 0),
      V(this, '_min', void 0),
      V(this, '_brightness', void 0)
    function i(u) {
      return u[0] in r && u[1] in r && u[2] in r
    }
    if (r)
      if (typeof r == 'string') {
        let s = function (d) {
          return u.startsWith(d)
        }
        var l = s
        const u = r.trim()
        ;/^#?[A-F\d]{3,8}$/i.test(u)
          ? this.fromHexString(u)
          : s('rgb')
            ? this.fromRgbString(u)
            : s('hsl')
              ? this.fromHslString(u)
              : (s('hsv') || s('hsb')) && this.fromHsvString(u)
      } else if (r instanceof Pt)
        (this.r = r.r),
          (this.g = r.g),
          (this.b = r.b),
          (this.a = r.a),
          (this._h = r._h),
          (this._s = r._s),
          (this._l = r._l),
          (this._v = r._v)
      else if (i('rgb'))
        (this.r = bo(r.r)),
          (this.g = bo(r.g)),
          (this.b = bo(r.b)),
          (this.a = typeof r.a == 'number' ? bo(r.a, 1) : 1)
      else if (i('hsl')) this.fromHsl(r)
      else if (i('hsv')) this.fromHsv(r)
      else
        throw new Error(
          '@ant-design/fast-color: unsupported input ' + JSON.stringify(r)
        )
  }
  setR(r) {
    return this._sc('r', r)
  }
  setG(r) {
    return this._sc('g', r)
  }
  setB(r) {
    return this._sc('b', r)
  }
  setA(r) {
    return this._sc('a', r, 1)
  }
  setHue(r) {
    const i = this.toHsv()
    return (i.h = r), this._c(i)
  }
  getLuminance() {
    function r(s) {
      const d = s / 255
      return d <= 0.03928 ? d / 12.92 : Math.pow((d + 0.055) / 1.055, 2.4)
    }
    const i = r(this.r),
      l = r(this.g),
      u = r(this.b)
    return 0.2126 * i + 0.7152 * l + 0.0722 * u
  }
  getHue() {
    if (typeof this._h > 'u') {
      const r = this.getMax() - this.getMin()
      r === 0
        ? (this._h = 0)
        : (this._h = cn(
            60 *
              (this.r === this.getMax()
                ? (this.g - this.b) / r + (this.g < this.b ? 6 : 0)
                : this.g === this.getMax()
                  ? (this.b - this.r) / r + 2
                  : (this.r - this.g) / r + 4)
          ))
    }
    return this._h
  }
  getSaturation() {
    if (typeof this._s > 'u') {
      const r = this.getMax() - this.getMin()
      r === 0 ? (this._s = 0) : (this._s = r / this.getMax())
    }
    return this._s
  }
  getLightness() {
    return (
      typeof this._l > 'u' && (this._l = (this.getMax() + this.getMin()) / 510),
      this._l
    )
  }
  getValue() {
    return typeof this._v > 'u' && (this._v = this.getMax() / 255), this._v
  }
  getBrightness() {
    return (
      typeof this._brightness > 'u' &&
        (this._brightness = (this.r * 299 + this.g * 587 + this.b * 114) / 1e3),
      this._brightness
    )
  }
  darken(r = 10) {
    const i = this.getHue(),
      l = this.getSaturation()
    let u = this.getLightness() - r / 100
    return u < 0 && (u = 0), this._c({ h: i, s: l, l: u, a: this.a })
  }
  lighten(r = 10) {
    const i = this.getHue(),
      l = this.getSaturation()
    let u = this.getLightness() + r / 100
    return u > 1 && (u = 1), this._c({ h: i, s: l, l: u, a: this.a })
  }
  mix(r, i = 50) {
    const l = this._c(r),
      u = i / 100,
      s = (g) => (l[g] - this[g]) * u + this[g],
      d = {
        r: cn(s('r')),
        g: cn(s('g')),
        b: cn(s('b')),
        a: cn(s('a') * 100) / 100,
      }
    return this._c(d)
  }
  tint(r = 10) {
    return this.mix({ r: 255, g: 255, b: 255, a: 1 }, r)
  }
  shade(r = 10) {
    return this.mix({ r: 0, g: 0, b: 0, a: 1 }, r)
  }
  onBackground(r) {
    const i = this._c(r),
      l = this.a + i.a * (1 - this.a),
      u = (s) => cn((this[s] * this.a + i[s] * i.a * (1 - this.a)) / l)
    return this._c({ r: u('r'), g: u('g'), b: u('b'), a: l })
  }
  isDark() {
    return this.getBrightness() < 128
  }
  isLight() {
    return this.getBrightness() >= 128
  }
  equals(r) {
    return this.r === r.r && this.g === r.g && this.b === r.b && this.a === r.a
  }
  clone() {
    return this._c(this)
  }
  toHexString() {
    let r = '#'
    const i = (this.r || 0).toString(16)
    r += i.length === 2 ? i : '0' + i
    const l = (this.g || 0).toString(16)
    r += l.length === 2 ? l : '0' + l
    const u = (this.b || 0).toString(16)
    if (
      ((r += u.length === 2 ? u : '0' + u),
      typeof this.a == 'number' && this.a >= 0 && this.a < 1)
    ) {
      const s = cn(this.a * 255).toString(16)
      r += s.length === 2 ? s : '0' + s
    }
    return r
  }
  toHsl() {
    return {
      h: this.getHue(),
      s: this.getSaturation(),
      l: this.getLightness(),
      a: this.a,
    }
  }
  toHslString() {
    const r = this.getHue(),
      i = cn(this.getSaturation() * 100),
      l = cn(this.getLightness() * 100)
    return this.a !== 1
      ? `hsla(${r},${i}%,${l}%,${this.a})`
      : `hsl(${r},${i}%,${l}%)`
  }
  toHsv() {
    return {
      h: this.getHue(),
      s: this.getSaturation(),
      v: this.getValue(),
      a: this.a,
    }
  }
  toRgb() {
    return { r: this.r, g: this.g, b: this.b, a: this.a }
  }
  toRgbString() {
    return this.a !== 1
      ? `rgba(${this.r},${this.g},${this.b},${this.a})`
      : `rgb(${this.r},${this.g},${this.b})`
  }
  toString() {
    return this.toRgbString()
  }
  _sc(r, i, l) {
    const u = this.clone()
    return (u[r] = bo(i, l)), u
  }
  _c(r) {
    return new this.constructor(r)
  }
  getMax() {
    return (
      typeof this._max > 'u' && (this._max = Math.max(this.r, this.g, this.b)),
      this._max
    )
  }
  getMin() {
    return (
      typeof this._min > 'u' && (this._min = Math.min(this.r, this.g, this.b)),
      this._min
    )
  }
  fromHexString(r) {
    const i = r.replace('#', '')
    function l(u, s) {
      return parseInt(i[u] + i[s || u], 16)
    }
    i.length < 6
      ? ((this.r = l(0)),
        (this.g = l(1)),
        (this.b = l(2)),
        (this.a = i[3] ? l(3) / 255 : 1))
      : ((this.r = l(0, 1)),
        (this.g = l(2, 3)),
        (this.b = l(4, 5)),
        (this.a = i[6] ? l(6, 7) / 255 : 1))
  }
  fromHsl({ h: r, s: i, l, a: u }) {
    if (
      ((this._h = r % 360),
      (this._s = i),
      (this._l = l),
      (this.a = typeof u == 'number' ? u : 1),
      i <= 0)
    ) {
      const b = cn(l * 255)
      ;(this.r = b), (this.g = b), (this.b = b)
    }
    let s = 0,
      d = 0,
      g = 0
    const h = r / 60,
      v = (1 - Math.abs(2 * l - 1)) * i,
      m = v * (1 - Math.abs((h % 2) - 1))
    h >= 0 && h < 1
      ? ((s = v), (d = m))
      : h >= 1 && h < 2
        ? ((s = m), (d = v))
        : h >= 2 && h < 3
          ? ((d = v), (g = m))
          : h >= 3 && h < 4
            ? ((d = m), (g = v))
            : h >= 4 && h < 5
              ? ((s = m), (g = v))
              : h >= 5 && h < 6 && ((s = v), (g = m))
    const S = l - v / 2
    ;(this.r = cn((s + S) * 255)),
      (this.g = cn((d + S) * 255)),
      (this.b = cn((g + S) * 255))
  }
  fromHsv({ h: r, s: i, v: l, a: u }) {
    ;(this._h = r % 360),
      (this._s = i),
      (this._v = l),
      (this.a = typeof u == 'number' ? u : 1)
    const s = cn(l * 255)
    if (((this.r = s), (this.g = s), (this.b = s), i <= 0)) return
    const d = r / 60,
      g = Math.floor(d),
      h = d - g,
      v = cn(l * (1 - i) * 255),
      m = cn(l * (1 - i * h) * 255),
      S = cn(l * (1 - i * (1 - h)) * 255)
    switch (g) {
      case 0:
        ;(this.g = S), (this.b = v)
        break
      case 1:
        ;(this.r = m), (this.b = v)
        break
      case 2:
        ;(this.r = v), (this.b = S)
        break
      case 3:
        ;(this.r = v), (this.g = m)
        break
      case 4:
        ;(this.r = S), (this.g = v)
        break
      case 5:
      default:
        ;(this.g = v), (this.b = m)
        break
    }
  }
  fromHsvString(r) {
    const i = Xf(r, _0)
    this.fromHsv({ h: i[0], s: i[1], v: i[2], a: i[3] })
  }
  fromHslString(r) {
    const i = Xf(r, _0)
    this.fromHsl({ h: i[0], s: i[1], l: i[2], a: i[3] })
  }
  fromRgbString(r) {
    const i = Xf(r, (l, u) => (u.includes('%') ? cn((l / 100) * 255) : l))
    ;(this.r = i[0]), (this.g = i[1]), (this.b = i[2]), (this.a = i[3])
  }
}
var Wu = 2,
  z0 = 0.16,
  lx = 0.05,
  ox = 0.05,
  ux = 0.15,
  _y = 5,
  zy = 4,
  cx = [
    { index: 7, amount: 15 },
    { index: 6, amount: 25 },
    { index: 5, amount: 30 },
    { index: 5, amount: 45 },
    { index: 5, amount: 65 },
    { index: 5, amount: 85 },
    { index: 4, amount: 90 },
    { index: 3, amount: 95 },
    { index: 2, amount: 97 },
    { index: 1, amount: 98 },
  ]
function $0(n, r, i) {
  var l
  return (
    Math.round(n.h) >= 60 && Math.round(n.h) <= 240
      ? (l = i ? Math.round(n.h) - Wu * r : Math.round(n.h) + Wu * r)
      : (l = i ? Math.round(n.h) + Wu * r : Math.round(n.h) - Wu * r),
    l < 0 ? (l += 360) : l >= 360 && (l -= 360),
    l
  )
}
function N0(n, r, i) {
  if (n.h === 0 && n.s === 0) return n.s
  var l
  return (
    i ? (l = n.s - z0 * r) : r === zy ? (l = n.s + z0) : (l = n.s + lx * r),
    l > 1 && (l = 1),
    i && r === _y && l > 0.1 && (l = 0.1),
    l < 0.06 && (l = 0.06),
    Math.round(l * 100) / 100
  )
}
function j0(n, r, i) {
  var l
  return (
    i ? (l = n.v + ox * r) : (l = n.v - ux * r),
    (l = Math.max(0, Math.min(1, l))),
    Math.round(l * 100) / 100
  )
}
function jo(n) {
  for (
    var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
      i = [],
      l = new Pt(n),
      u = l.toHsv(),
      s = _y;
    s > 0;
    s -= 1
  ) {
    var d = new Pt({ h: $0(u, s, !0), s: N0(u, s, !0), v: j0(u, s, !0) })
    i.push(d)
  }
  i.push(l)
  for (var g = 1; g <= zy; g += 1) {
    var h = new Pt({ h: $0(u, g), s: N0(u, g), v: j0(u, g) })
    i.push(h)
  }
  return r.theme === 'dark'
    ? cx.map(function (v) {
        var m = v.index,
          S = v.amount
        return new Pt(r.backgroundColor || '#141414').mix(i[m], S).toHexString()
      })
    : i.map(function (v) {
        return v.toHexString()
      })
}
var Yf = {
    red: '#F5222D',
    volcano: '#FA541C',
    orange: '#FA8C16',
    gold: '#FAAD14',
    yellow: '#FADB14',
    lime: '#A0D911',
    green: '#52C41A',
    cyan: '#13C2C2',
    blue: '#1677FF',
    geekblue: '#2F54EB',
    purple: '#722ED1',
    magenta: '#EB2F96',
    grey: '#666666',
  },
  Td = [
    '#fff1f0',
    '#ffccc7',
    '#ffa39e',
    '#ff7875',
    '#ff4d4f',
    '#f5222d',
    '#cf1322',
    '#a8071a',
    '#820014',
    '#5c0011',
  ]
Td.primary = Td[5]
var Rd = [
  '#fff2e8',
  '#ffd8bf',
  '#ffbb96',
  '#ff9c6e',
  '#ff7a45',
  '#fa541c',
  '#d4380d',
  '#ad2102',
  '#871400',
  '#610b00',
]
Rd.primary = Rd[5]
var Ad = [
  '#fff7e6',
  '#ffe7ba',
  '#ffd591',
  '#ffc069',
  '#ffa940',
  '#fa8c16',
  '#d46b08',
  '#ad4e00',
  '#873800',
  '#612500',
]
Ad.primary = Ad[5]
var yc = [
  '#fffbe6',
  '#fff1b8',
  '#ffe58f',
  '#ffd666',
  '#ffc53d',
  '#faad14',
  '#d48806',
  '#ad6800',
  '#874d00',
  '#613400',
]
yc.primary = yc[5]
var Md = [
  '#feffe6',
  '#ffffb8',
  '#fffb8f',
  '#fff566',
  '#ffec3d',
  '#fadb14',
  '#d4b106',
  '#ad8b00',
  '#876800',
  '#614700',
]
Md.primary = Md[5]
var _d = [
  '#fcffe6',
  '#f4ffb8',
  '#eaff8f',
  '#d3f261',
  '#bae637',
  '#a0d911',
  '#7cb305',
  '#5b8c00',
  '#3f6600',
  '#254000',
]
_d.primary = _d[5]
var zd = [
  '#f6ffed',
  '#d9f7be',
  '#b7eb8f',
  '#95de64',
  '#73d13d',
  '#52c41a',
  '#389e0d',
  '#237804',
  '#135200',
  '#092b00',
]
zd.primary = zd[5]
var $d = [
  '#e6fffb',
  '#b5f5ec',
  '#87e8de',
  '#5cdbd3',
  '#36cfc9',
  '#13c2c2',
  '#08979c',
  '#006d75',
  '#00474f',
  '#002329',
]
$d.primary = $d[5]
var bc = [
  '#e6f4ff',
  '#bae0ff',
  '#91caff',
  '#69b1ff',
  '#4096ff',
  '#1677ff',
  '#0958d9',
  '#003eb3',
  '#002c8c',
  '#001d66',
]
bc.primary = bc[5]
var Nd = [
  '#f0f5ff',
  '#d6e4ff',
  '#adc6ff',
  '#85a5ff',
  '#597ef7',
  '#2f54eb',
  '#1d39c4',
  '#10239e',
  '#061178',
  '#030852',
]
Nd.primary = Nd[5]
var jd = [
  '#f9f0ff',
  '#efdbff',
  '#d3adf7',
  '#b37feb',
  '#9254de',
  '#722ed1',
  '#531dab',
  '#391085',
  '#22075e',
  '#120338',
]
jd.primary = jd[5]
var Dd = [
  '#fff0f6',
  '#ffd6e7',
  '#ffadd2',
  '#ff85c0',
  '#f759ab',
  '#eb2f96',
  '#c41d7f',
  '#9e1068',
  '#780650',
  '#520339',
]
Dd.primary = Dd[5]
var Hd = [
  '#a6a6a6',
  '#999999',
  '#8c8c8c',
  '#808080',
  '#737373',
  '#666666',
  '#404040',
  '#1a1a1a',
  '#000000',
  '#000000',
]
Hd.primary = Hd[5]
var kf = {
  red: Td,
  volcano: Rd,
  orange: Ad,
  gold: yc,
  yellow: Md,
  lime: _d,
  green: zd,
  cyan: $d,
  blue: bc,
  geekblue: Nd,
  purple: jd,
  magenta: Dd,
  grey: Hd,
}
function sx(n, { generateColorPalettes: r, generateNeutralColorPalettes: i }) {
  const {
      colorSuccess: l,
      colorWarning: u,
      colorError: s,
      colorInfo: d,
      colorPrimary: g,
      colorBgBase: h,
      colorTextBase: v,
    } = n,
    m = r(g),
    S = r(l),
    b = r(u),
    w = r(s),
    x = r(d),
    O = i(h, v),
    C = n.colorLink || n.colorInfo,
    A = r(C),
    R = new Pt(w[1]).mix(new Pt(w[3]), 50).toHexString()
  return Object.assign(Object.assign({}, O), {
    colorPrimaryBg: m[1],
    colorPrimaryBgHover: m[2],
    colorPrimaryBorder: m[3],
    colorPrimaryBorderHover: m[4],
    colorPrimaryHover: m[5],
    colorPrimary: m[6],
    colorPrimaryActive: m[7],
    colorPrimaryTextHover: m[8],
    colorPrimaryText: m[9],
    colorPrimaryTextActive: m[10],
    colorSuccessBg: S[1],
    colorSuccessBgHover: S[2],
    colorSuccessBorder: S[3],
    colorSuccessBorderHover: S[4],
    colorSuccessHover: S[4],
    colorSuccess: S[6],
    colorSuccessActive: S[7],
    colorSuccessTextHover: S[8],
    colorSuccessText: S[9],
    colorSuccessTextActive: S[10],
    colorErrorBg: w[1],
    colorErrorBgHover: w[2],
    colorErrorBgFilledHover: R,
    colorErrorBgActive: w[3],
    colorErrorBorder: w[3],
    colorErrorBorderHover: w[4],
    colorErrorHover: w[5],
    colorError: w[6],
    colorErrorActive: w[7],
    colorErrorTextHover: w[8],
    colorErrorText: w[9],
    colorErrorTextActive: w[10],
    colorWarningBg: b[1],
    colorWarningBgHover: b[2],
    colorWarningBorder: b[3],
    colorWarningBorderHover: b[4],
    colorWarningHover: b[4],
    colorWarning: b[6],
    colorWarningActive: b[7],
    colorWarningTextHover: b[8],
    colorWarningText: b[9],
    colorWarningTextActive: b[10],
    colorInfoBg: x[1],
    colorInfoBgHover: x[2],
    colorInfoBorder: x[3],
    colorInfoBorderHover: x[4],
    colorInfoHover: x[4],
    colorInfo: x[6],
    colorInfoActive: x[7],
    colorInfoTextHover: x[8],
    colorInfoText: x[9],
    colorInfoTextActive: x[10],
    colorLinkHover: A[4],
    colorLink: A[6],
    colorLinkActive: A[7],
    colorBgMask: new Pt('#000').setA(0.45).toRgbString(),
    colorWhite: '#fff',
  })
}
const fx = (n) => {
  let r = n,
    i = n,
    l = n,
    u = n
  return (
    n < 6 && n >= 5
      ? (r = n + 1)
      : n < 16 && n >= 6
        ? (r = n + 2)
        : n >= 16 && (r = 16),
    n < 7 && n >= 5
      ? (i = 4)
      : n < 8 && n >= 7
        ? (i = 5)
        : n < 14 && n >= 8
          ? (i = 6)
          : n < 16 && n >= 14
            ? (i = 7)
            : n >= 16 && (i = 8),
    n < 6 && n >= 2 ? (l = 1) : n >= 6 && (l = 2),
    n > 4 && n < 8 ? (u = 4) : n >= 8 && (u = 6),
    {
      borderRadius: n,
      borderRadiusXS: l,
      borderRadiusSM: i,
      borderRadiusLG: r,
      borderRadiusOuter: u,
    }
  )
}
function dx(n) {
  const { motionUnit: r, motionBase: i, borderRadius: l, lineWidth: u } = n
  return Object.assign(
    {
      motionDurationFast: `${(i + r).toFixed(1)}s`,
      motionDurationMid: `${(i + r * 2).toFixed(1)}s`,
      motionDurationSlow: `${(i + r * 3).toFixed(1)}s`,
      lineWidthBold: u + 1,
    },
    fx(l)
  )
}
const vx = (n) => {
  const { controlHeight: r } = n
  return {
    controlHeightSM: r * 0.75,
    controlHeightXS: r * 0.5,
    controlHeightLG: r * 1.25,
  }
}
function gx(n) {
  return (n + 8) / n
}
function hx(n) {
  const r = Array.from({ length: 10 }).map((i, l) => {
    const u = l - 1,
      s = n * Math.pow(Math.E, u / 5),
      d = l > 1 ? Math.floor(s) : Math.ceil(s)
    return Math.floor(d / 2) * 2
  })
  return (r[1] = n), r.map((i) => ({ size: i, lineHeight: gx(i) }))
}
const mx = (n) => {
  const r = hx(n),
    i = r.map((m) => m.size),
    l = r.map((m) => m.lineHeight),
    u = i[1],
    s = i[0],
    d = i[2],
    g = l[1],
    h = l[0],
    v = l[2]
  return {
    fontSizeSM: s,
    fontSize: u,
    fontSizeLG: d,
    fontSizeXL: i[3],
    fontSizeHeading1: i[6],
    fontSizeHeading2: i[5],
    fontSizeHeading3: i[4],
    fontSizeHeading4: i[3],
    fontSizeHeading5: i[2],
    lineHeight: g,
    lineHeightLG: v,
    lineHeightSM: h,
    fontHeight: Math.round(g * u),
    fontHeightLG: Math.round(v * d),
    fontHeightSM: Math.round(h * s),
    lineHeightHeading1: l[6],
    lineHeightHeading2: l[5],
    lineHeightHeading3: l[4],
    lineHeightHeading4: l[3],
    lineHeightHeading5: l[2],
  }
}
function px(n) {
  const { sizeUnit: r, sizeStep: i } = n
  return {
    sizeXXL: r * (i + 8),
    sizeXL: r * (i + 4),
    sizeLG: r * (i + 2),
    sizeMD: r * (i + 1),
    sizeMS: r * i,
    size: r * i,
    sizeSM: r * (i - 1),
    sizeXS: r * (i - 2),
    sizeXXS: r * (i - 3),
  }
}
const ua = (n, r) => new Pt(n).setA(r).toRgbString(),
  So = (n, r) => new Pt(n).darken(r).toHexString(),
  yx = (n) => {
    const r = jo(n)
    return {
      1: r[0],
      2: r[1],
      3: r[2],
      4: r[3],
      5: r[4],
      6: r[5],
      7: r[6],
      8: r[4],
      9: r[5],
      10: r[6],
    }
  },
  bx = (n, r) => {
    const i = n || '#fff',
      l = r || '#000'
    return {
      colorBgBase: i,
      colorTextBase: l,
      colorText: ua(l, 0.88),
      colorTextSecondary: ua(l, 0.65),
      colorTextTertiary: ua(l, 0.45),
      colorTextQuaternary: ua(l, 0.25),
      colorFill: ua(l, 0.15),
      colorFillSecondary: ua(l, 0.06),
      colorFillTertiary: ua(l, 0.04),
      colorFillQuaternary: ua(l, 0.02),
      colorBgSolid: ua(l, 1),
      colorBgSolidHover: ua(l, 0.75),
      colorBgSolidActive: ua(l, 0.95),
      colorBgLayout: So(i, 4),
      colorBgContainer: So(i, 0),
      colorBgElevated: So(i, 0),
      colorBgSpotlight: ua(l, 0.85),
      colorBgBlur: 'transparent',
      colorBorder: So(i, 15),
      colorBorderSecondary: So(i, 6),
    }
  }
function Sx(n) {
  ;(Yf.pink = Yf.magenta), (kf.pink = kf.magenta)
  const r = Object.keys(My)
    .map((i) => {
      const l = n[i] === Yf[i] ? kf[i] : jo(n[i])
      return Array.from({ length: 10 }, () => 1).reduce(
        (u, s, d) => (
          (u[`${i}-${d + 1}`] = l[d]), (u[`${i}${d + 1}`] = l[d]), u
        ),
        {}
      )
    })
    .reduce((i, l) => ((i = Object.assign(Object.assign({}, i), l)), i), {})
  return Object.assign(
    Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(Object.assign({}, n), r),
            sx(n, {
              generateColorPalettes: yx,
              generateNeutralColorPalettes: bx,
            })
          ),
          mx(n.fontSize)
        ),
        px(n)
      ),
      vx(n)
    ),
    dx(n)
  )
}
const $y = Cd(Sx),
  Bd = { token: No, override: { override: No }, hashed: !0 },
  Ny = ze.createContext(Bd),
  Ld = 'ant',
  bv = 'anticon',
  Cx = ['outlined', 'borderless', 'filled', 'underlined'],
  Ex = (n, r) => r || (n ? `${Ld}-${n}` : Ld),
  Nn = p.createContext({ getPrefixCls: Ex, iconPrefixCls: bv }),
  { Consumer: xA } = Nn,
  D0 = {}
function Fo(n) {
  const r = p.useContext(Nn),
    { getPrefixCls: i, direction: l, getPopupContainer: u } = r,
    s = r[n]
  return Object.assign(Object.assign({ classNames: D0, styles: D0 }, s), {
    getPrefixCls: i,
    direction: l,
    getPopupContainer: u,
  })
}
const xx = `-ant-${Date.now()}-${Math.random()}`
function wx(n, r) {
  const i = {},
    l = (d, g) => {
      let h = d.clone()
      return (h = (g == null ? void 0 : g(h)) || h), h.toRgbString()
    },
    u = (d, g) => {
      const h = new Pt(d),
        v = jo(h.toRgbString())
      ;(i[`${g}-color`] = l(h)),
        (i[`${g}-color-disabled`] = v[1]),
        (i[`${g}-color-hover`] = v[4]),
        (i[`${g}-color-active`] = v[6]),
        (i[`${g}-color-outline`] = h.clone().setA(0.2).toRgbString()),
        (i[`${g}-color-deprecated-bg`] = v[0]),
        (i[`${g}-color-deprecated-border`] = v[2])
    }
  if (r.primaryColor) {
    u(r.primaryColor, 'primary')
    const d = new Pt(r.primaryColor),
      g = jo(d.toRgbString())
    g.forEach((v, m) => {
      i[`primary-${m + 1}`] = v
    }),
      (i['primary-color-deprecated-l-35'] = l(d, (v) => v.lighten(35))),
      (i['primary-color-deprecated-l-20'] = l(d, (v) => v.lighten(20))),
      (i['primary-color-deprecated-t-20'] = l(d, (v) => v.tint(20))),
      (i['primary-color-deprecated-t-50'] = l(d, (v) => v.tint(50))),
      (i['primary-color-deprecated-f-12'] = l(d, (v) => v.setA(v.a * 0.12)))
    const h = new Pt(g[0])
    ;(i['primary-color-active-deprecated-f-30'] = l(h, (v) =>
      v.setA(v.a * 0.3)
    )),
      (i['primary-color-active-deprecated-d-02'] = l(h, (v) => v.darken(2)))
  }
  return (
    r.successColor && u(r.successColor, 'success'),
    r.warningColor && u(r.warningColor, 'warning'),
    r.errorColor && u(r.errorColor, 'error'),
    r.infoColor && u(r.infoColor, 'info'),
    `
  :root {
    ${Object.keys(i).map((d) => `--${n}-${d}: ${i[d]};`).join(`
`)}
  }
  `.trim()
  )
}
function Ox(n, r) {
  const i = wx(n, r)
  $n() && or(i, `${xx}-dynamic-theme`)
}
const Sc = p.createContext(!1),
  Tx = ({ children: n, disabled: r }) => {
    const i = p.useContext(Sc)
    return p.createElement(Sc.Provider, { value: r ?? i }, n)
  },
  pl = p.createContext(void 0),
  Rx = ({ children: n, size: r }) => {
    const i = p.useContext(pl)
    return p.createElement(pl.Provider, { value: r || i }, n)
  }
function Ax() {
  const n = p.useContext(Sc),
    r = p.useContext(pl)
  return { componentDisabled: n, componentSize: r }
}
var jy = Sn(function n() {
    bn(this, n)
  }),
  Dy = 'CALC_UNIT',
  Mx = new RegExp(Dy, 'g')
function Qf(n) {
  return typeof n == 'number' ? ''.concat(n).concat(Dy) : n
}
var _x = (function (n) {
    vi(i, n)
    var r = gi(i)
    function i(l, u) {
      var s
      bn(this, i),
        (s = r.call(this)),
        V(Fe(s), 'result', ''),
        V(Fe(s), 'unitlessCssVar', void 0),
        V(Fe(s), 'lowPriority', void 0)
      var d = Ne(l)
      return (
        (s.unitlessCssVar = u),
        l instanceof i
          ? (s.result = '('.concat(l.result, ')'))
          : d === 'number'
            ? (s.result = Qf(l))
            : d === 'string' && (s.result = l),
        s
      )
    }
    return (
      Sn(i, [
        {
          key: 'add',
          value: function (u) {
            return (
              u instanceof i
                ? (this.result = ''
                    .concat(this.result, ' + ')
                    .concat(u.getResult()))
                : (typeof u == 'number' || typeof u == 'string') &&
                  (this.result = ''.concat(this.result, ' + ').concat(Qf(u))),
              (this.lowPriority = !0),
              this
            )
          },
        },
        {
          key: 'sub',
          value: function (u) {
            return (
              u instanceof i
                ? (this.result = ''
                    .concat(this.result, ' - ')
                    .concat(u.getResult()))
                : (typeof u == 'number' || typeof u == 'string') &&
                  (this.result = ''.concat(this.result, ' - ').concat(Qf(u))),
              (this.lowPriority = !0),
              this
            )
          },
        },
        {
          key: 'mul',
          value: function (u) {
            return (
              this.lowPriority && (this.result = '('.concat(this.result, ')')),
              u instanceof i
                ? (this.result = ''
                    .concat(this.result, ' * ')
                    .concat(u.getResult(!0)))
                : (typeof u == 'number' || typeof u == 'string') &&
                  (this.result = ''.concat(this.result, ' * ').concat(u)),
              (this.lowPriority = !1),
              this
            )
          },
        },
        {
          key: 'div',
          value: function (u) {
            return (
              this.lowPriority && (this.result = '('.concat(this.result, ')')),
              u instanceof i
                ? (this.result = ''
                    .concat(this.result, ' / ')
                    .concat(u.getResult(!0)))
                : (typeof u == 'number' || typeof u == 'string') &&
                  (this.result = ''.concat(this.result, ' / ').concat(u)),
              (this.lowPriority = !1),
              this
            )
          },
        },
        {
          key: 'getResult',
          value: function (u) {
            return this.lowPriority || u
              ? '('.concat(this.result, ')')
              : this.result
          },
        },
        {
          key: 'equal',
          value: function (u) {
            var s = this,
              d = u || {},
              g = d.unit,
              h = !0
            return (
              typeof g == 'boolean'
                ? (h = g)
                : Array.from(this.unitlessCssVar).some(function (v) {
                    return s.result.includes(v)
                  }) && (h = !1),
              (this.result = this.result.replace(Mx, h ? 'px' : '')),
              typeof this.lowPriority < 'u'
                ? 'calc('.concat(this.result, ')')
                : this.result
            )
          },
        },
      ]),
      i
    )
  })(jy),
  zx = (function (n) {
    vi(i, n)
    var r = gi(i)
    function i(l) {
      var u
      return (
        bn(this, i),
        (u = r.call(this)),
        V(Fe(u), 'result', 0),
        l instanceof i
          ? (u.result = l.result)
          : typeof l == 'number' && (u.result = l),
        u
      )
    }
    return (
      Sn(i, [
        {
          key: 'add',
          value: function (u) {
            return (
              u instanceof i
                ? (this.result += u.result)
                : typeof u == 'number' && (this.result += u),
              this
            )
          },
        },
        {
          key: 'sub',
          value: function (u) {
            return (
              u instanceof i
                ? (this.result -= u.result)
                : typeof u == 'number' && (this.result -= u),
              this
            )
          },
        },
        {
          key: 'mul',
          value: function (u) {
            return (
              u instanceof i
                ? (this.result *= u.result)
                : typeof u == 'number' && (this.result *= u),
              this
            )
          },
        },
        {
          key: 'div',
          value: function (u) {
            return (
              u instanceof i
                ? (this.result /= u.result)
                : typeof u == 'number' && (this.result /= u),
              this
            )
          },
        },
        {
          key: 'equal',
          value: function () {
            return this.result
          },
        },
      ]),
      i
    )
  })(jy),
  $x = function (r, i) {
    var l = r === 'css' ? _x : zx
    return function (u) {
      return new l(u, i)
    }
  },
  H0 = function (r, i) {
    return ''.concat(
      [
        i,
        r
          .replace(/([A-Z]+)([A-Z][a-z]+)/g, '$1-$2')
          .replace(/([a-z])([A-Z])/g, '$1-$2'),
      ]
        .filter(Boolean)
        .join('-')
    )
  }
function Zn(n) {
  var r = p.useRef()
  r.current = n
  var i = p.useCallback(function () {
    for (var l, u = arguments.length, s = new Array(u), d = 0; d < u; d++)
      s[d] = arguments[d]
    return (l = r.current) === null || l === void 0
      ? void 0
      : l.call.apply(l, [r].concat(s))
  }, [])
  return i
}
function Do(n) {
  var r = p.useRef(!1),
    i = p.useState(n),
    l = se(i, 2),
    u = l[0],
    s = l[1]
  p.useEffect(function () {
    return (
      (r.current = !1),
      function () {
        r.current = !0
      }
    )
  }, [])
  function d(g, h) {
    ;(h && r.current) || s(g)
  }
  return [u, d]
}
function Zf(n) {
  return n !== void 0
}
function Ho(n, r) {
  var i = r || {},
    l = i.defaultValue,
    u = i.value,
    s = i.onChange,
    d = i.postState,
    g = Do(function () {
      return Zf(u)
        ? u
        : Zf(l)
          ? typeof l == 'function'
            ? l()
            : l
          : typeof n == 'function'
            ? n()
            : n
    }),
    h = se(g, 2),
    v = h[0],
    m = h[1],
    S = u !== void 0 ? u : v,
    b = d ? d(S) : S,
    w = Zn(s),
    x = Do([S]),
    O = se(x, 2),
    C = O[0],
    A = O[1]
  C0(
    function () {
      var N = C[0]
      v !== N && w(v, N)
    },
    [C]
  ),
    C0(
      function () {
        Zf(u) || m(u)
      },
      [u]
    )
  var R = Zn(function (N, H) {
    m(N, H), A([S], H)
  })
  return [b, R]
}
function B0(n, r, i, l) {
  var u = K({}, r[n])
  if (l != null && l.deprecatedTokens) {
    var s = l.deprecatedTokens
    s.forEach(function (g) {
      var h = se(g, 2),
        v = h[0],
        m = h[1]
      if ((u != null && u[v]) || (u != null && u[m])) {
        var S
        ;((S = u[m]) !== null && S !== void 0) ||
          (u[m] = u == null ? void 0 : u[v])
      }
    })
  }
  var d = K(K({}, i), u)
  return (
    Object.keys(d).forEach(function (g) {
      d[g] === r[g] && delete d[g]
    }),
    d
  )
}
var Hy = typeof CSSINJS_STATISTIC < 'u',
  Vd = !0
function La() {
  for (var n = arguments.length, r = new Array(n), i = 0; i < n; i++)
    r[i] = arguments[i]
  if (!Hy) return Object.assign.apply(Object, [{}].concat(r))
  Vd = !1
  var l = {}
  return (
    r.forEach(function (u) {
      if (Ne(u) === 'object') {
        var s = Object.keys(u)
        s.forEach(function (d) {
          Object.defineProperty(l, d, {
            configurable: !0,
            enumerable: !0,
            get: function () {
              return u[d]
            },
          })
        })
      }
    }),
    (Vd = !0),
    l
  )
}
var L0 = {}
function Nx() {}
var jx = function (r) {
  var i,
    l = r,
    u = Nx
  return (
    Hy &&
      typeof Proxy < 'u' &&
      ((i = new Set()),
      (l = new Proxy(r, {
        get: function (d, g) {
          if (Vd) {
            var h
            ;(h = i) === null || h === void 0 || h.add(g)
          }
          return d[g]
        },
      })),
      (u = function (d, g) {
        var h
        L0[d] = {
          global: Array.from(i),
          component: K(
            K({}, (h = L0[d]) === null || h === void 0 ? void 0 : h.component),
            g
          ),
        }
      })),
    { token: l, keys: i, flush: u }
  )
}
function V0(n, r, i) {
  if (typeof i == 'function') {
    var l
    return i(La(r, (l = r[n]) !== null && l !== void 0 ? l : {}))
  }
  return i ?? {}
}
function Dx(n) {
  return n === 'js'
    ? { max: Math.max, min: Math.min }
    : {
        max: function () {
          for (var i = arguments.length, l = new Array(i), u = 0; u < i; u++)
            l[u] = arguments[u]
          return 'max('.concat(
            l
              .map(function (s) {
                return Ze(s)
              })
              .join(','),
            ')'
          )
        },
        min: function () {
          for (var i = arguments.length, l = new Array(i), u = 0; u < i; u++)
            l[u] = arguments[u]
          return 'min('.concat(
            l
              .map(function (s) {
                return Ze(s)
              })
              .join(','),
            ')'
          )
        },
      }
}
var Hx = 1e3 * 60 * 10,
  Bx = (function () {
    function n() {
      bn(this, n),
        V(this, 'map', new Map()),
        V(this, 'objectIDMap', new WeakMap()),
        V(this, 'nextID', 0),
        V(this, 'lastAccessBeat', new Map()),
        V(this, 'accessBeat', 0)
    }
    return (
      Sn(n, [
        {
          key: 'set',
          value: function (i, l) {
            this.clear()
            var u = this.getCompositeKey(i)
            this.map.set(u, l), this.lastAccessBeat.set(u, Date.now())
          },
        },
        {
          key: 'get',
          value: function (i) {
            var l = this.getCompositeKey(i),
              u = this.map.get(l)
            return (
              this.lastAccessBeat.set(l, Date.now()), (this.accessBeat += 1), u
            )
          },
        },
        {
          key: 'getCompositeKey',
          value: function (i) {
            var l = this,
              u = i.map(function (s) {
                return s && Ne(s) === 'object'
                  ? 'obj_'.concat(l.getObjectID(s))
                  : ''.concat(Ne(s), '_').concat(s)
              })
            return u.join('|')
          },
        },
        {
          key: 'getObjectID',
          value: function (i) {
            if (this.objectIDMap.has(i)) return this.objectIDMap.get(i)
            var l = this.nextID
            return this.objectIDMap.set(i, l), (this.nextID += 1), l
          },
        },
        {
          key: 'clear',
          value: function () {
            var i = this
            if (this.accessBeat > 1e4) {
              var l = Date.now()
              this.lastAccessBeat.forEach(function (u, s) {
                l - u > Hx && (i.map.delete(s), i.lastAccessBeat.delete(s))
              }),
                (this.accessBeat = 0)
            }
          },
        },
      ]),
      n
    )
  })(),
  U0 = new Bx()
function Lx(n, r) {
  return ze.useMemo(function () {
    var i = U0.get(r)
    if (i) return i
    var l = n()
    return U0.set(r, l), l
  }, r)
}
var Vx = function () {
  return {}
}
function Ux(n) {
  var r = n.useCSP,
    i = r === void 0 ? Vx : r,
    l = n.useToken,
    u = n.usePrefix,
    s = n.getResetStyles,
    d = n.getCommonStyle,
    g = n.getCompUnitless
  function h(b, w, x, O) {
    var C = Array.isArray(b) ? b[0] : b
    function A(G) {
      return ''
        .concat(String(C))
        .concat(G.slice(0, 1).toUpperCase())
        .concat(G.slice(1))
    }
    var R = (O == null ? void 0 : O.unitless) || {},
      N = typeof g == 'function' ? g(b) : {},
      H = K(K({}, N), {}, V({}, A('zIndexPopup'), !0))
    Object.keys(R).forEach(function (G) {
      H[A(G)] = R[G]
    })
    var M = K(K({}, O), {}, { unitless: H, prefixToken: A }),
      j = m(b, w, x, M),
      _ = v(C, x, M)
    return function (G) {
      var P =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : G,
        Y = j(G, P),
        te = se(Y, 2),
        W = te[1],
        ae = _(P),
        k = se(ae, 2),
        ne = k[0],
        $ = k[1]
      return [ne, W, $]
    }
  }
  function v(b, w, x) {
    var O = x.unitless,
      C = x.injectStyle,
      A = C === void 0 ? !0 : C,
      R = x.prefixToken,
      N = x.ignore,
      H = function (_) {
        var G = _.rootCls,
          P = _.cssVar,
          Y = P === void 0 ? {} : P,
          te = l(),
          W = te.realToken
        return (
          XE(
            {
              path: [b],
              prefix: Y.prefix,
              key: Y.key,
              unitless: O,
              ignore: N,
              token: W,
              scope: G,
            },
            function () {
              var ae = V0(b, W, w),
                k = B0(b, W, ae, {
                  deprecatedTokens: x == null ? void 0 : x.deprecatedTokens,
                })
              return (
                Object.keys(ae).forEach(function (ne) {
                  ;(k[R(ne)] = k[ne]), delete k[ne]
                }),
                k
              )
            }
          ),
          null
        )
      },
      M = function (_) {
        var G = l(),
          P = G.cssVar
        return [
          function (Y) {
            return A && P
              ? ze.createElement(
                  ze.Fragment,
                  null,
                  ze.createElement(H, { rootCls: _, cssVar: P, component: b }),
                  Y
                )
              : Y
          },
          P == null ? void 0 : P.key,
        ]
      }
    return M
  }
  function m(b, w, x) {
    var O = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {},
      C = Array.isArray(b) ? b : [b, b],
      A = se(C, 1),
      R = A[0],
      N = C.join('-'),
      H = n.layer || { name: 'antd' }
    return function (M) {
      var j =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : M,
        _ = l(),
        G = _.theme,
        P = _.realToken,
        Y = _.hashId,
        te = _.token,
        W = _.cssVar,
        ae = u(),
        k = ae.rootPrefixCls,
        ne = ae.iconPrefixCls,
        $ = i(),
        L = W ? 'css' : 'js',
        Z = Lx(
          function () {
            var I = new Set()
            return (
              W &&
                Object.keys(O.unitless || {}).forEach(function (ue) {
                  I.add(cc(ue, W.prefix)), I.add(cc(ue, H0(R, W.prefix)))
                }),
              $x(L, I)
            )
          },
          [L, R, W == null ? void 0 : W.prefix]
        ),
        oe = Dx(L),
        T = oe.max,
        q = oe.min,
        ee = {
          theme: G,
          token: te,
          hashId: Y,
          nonce: function () {
            return $.nonce
          },
          clientOnly: O.clientOnly,
          layer: H,
          order: O.order || -999,
        }
      typeof s == 'function' &&
        Od(
          K(K({}, ee), {}, { clientOnly: !1, path: ['Shared', k] }),
          function () {
            return s(te, {
              prefix: { rootPrefixCls: k, iconPrefixCls: ne },
              csp: $,
            })
          }
        )
      var J = Od(K(K({}, ee), {}, { path: [N, M, ne] }), function () {
        if (O.injectStyle === !1) return []
        var I = jx(te),
          ue = I.token,
          ce = I.flush,
          he = V0(R, P, x),
          de = '.'.concat(M),
          Se = B0(R, P, he, { deprecatedTokens: O.deprecatedTokens })
        W &&
          he &&
          Ne(he) === 'object' &&
          Object.keys(he).forEach(function (Ve) {
            he[Ve] = 'var('.concat(cc(Ve, H0(R, W.prefix)), ')')
          })
        var Le = La(
            ue,
            {
              componentCls: de,
              prefixCls: M,
              iconCls: '.'.concat(ne),
              antCls: '.'.concat(k),
              calc: Z,
              max: T,
              min: q,
            },
            W ? he : Se
          ),
          He = w(Le, {
            hashId: Y,
            prefixCls: M,
            rootPrefixCls: k,
            iconPrefixCls: ne,
          })
        ce(R, Se)
        var Ce = typeof d == 'function' ? d(Le, M, j, O.resetFont) : null
        return [O.resetStyle === !1 ? null : Ce, He]
      })
      return [J, Y]
    }
  }
  function S(b, w, x) {
    var O = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {},
      C = m(b, w, x, K({ resetStyle: !1, order: -998 }, O)),
      A = function (N) {
        var H = N.prefixCls,
          M = N.rootCls,
          j = M === void 0 ? H : M
        return C(H, j), null
      }
    return A
  }
  return { genStyleHooks: h, genSubStyleComponent: S, genComponentStyleHook: m }
}
const Cc = [
    'blue',
    'purple',
    'cyan',
    'green',
    'magenta',
    'pink',
    'red',
    'orange',
    'yellow',
    'volcano',
    'geekblue',
    'lime',
    'gold',
  ],
  Fx = '5.25.4'
function Kf(n) {
  return n >= 0 && n <= 255
}
function Ju(n, r) {
  const { r: i, g: l, b: u, a: s } = new Pt(n).toRgb()
  if (s < 1) return n
  const { r: d, g, b: h } = new Pt(r).toRgb()
  for (let v = 0.01; v <= 1; v += 0.01) {
    const m = Math.round((i - d * (1 - v)) / v),
      S = Math.round((l - g * (1 - v)) / v),
      b = Math.round((u - h * (1 - v)) / v)
    if (Kf(m) && Kf(S) && Kf(b))
      return new Pt({
        r: m,
        g: S,
        b,
        a: Math.round(v * 100) / 100,
      }).toRgbString()
  }
  return new Pt({ r: i, g: l, b: u, a: 1 }).toRgbString()
}
var qx = function (n, r) {
  var i = {}
  for (var l in n)
    Object.prototype.hasOwnProperty.call(n, l) &&
      r.indexOf(l) < 0 &&
      (i[l] = n[l])
  if (n != null && typeof Object.getOwnPropertySymbols == 'function')
    for (var u = 0, l = Object.getOwnPropertySymbols(n); u < l.length; u++)
      r.indexOf(l[u]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(n, l[u]) &&
        (i[l[u]] = n[l[u]])
  return i
}
function By(n) {
  const { override: r } = n,
    i = qx(n, ['override']),
    l = Object.assign({}, r)
  Object.keys(No).forEach((b) => {
    delete l[b]
  })
  const u = Object.assign(Object.assign({}, i), l),
    s = 480,
    d = 576,
    g = 768,
    h = 992,
    v = 1200,
    m = 1600
  if (u.motion === !1) {
    const b = '0s'
    ;(u.motionDurationFast = b),
      (u.motionDurationMid = b),
      (u.motionDurationSlow = b)
  }
  return Object.assign(
    Object.assign(Object.assign({}, u), {
      colorFillContent: u.colorFillSecondary,
      colorFillContentHover: u.colorFill,
      colorFillAlter: u.colorFillQuaternary,
      colorBgContainerDisabled: u.colorFillTertiary,
      colorBorderBg: u.colorBgContainer,
      colorSplit: Ju(u.colorBorderSecondary, u.colorBgContainer),
      colorTextPlaceholder: u.colorTextQuaternary,
      colorTextDisabled: u.colorTextQuaternary,
      colorTextHeading: u.colorText,
      colorTextLabel: u.colorTextSecondary,
      colorTextDescription: u.colorTextTertiary,
      colorTextLightSolid: u.colorWhite,
      colorHighlight: u.colorError,
      colorBgTextHover: u.colorFillSecondary,
      colorBgTextActive: u.colorFill,
      colorIcon: u.colorTextTertiary,
      colorIconHover: u.colorText,
      colorErrorOutline: Ju(u.colorErrorBg, u.colorBgContainer),
      colorWarningOutline: Ju(u.colorWarningBg, u.colorBgContainer),
      fontSizeIcon: u.fontSizeSM,
      lineWidthFocus: u.lineWidth * 3,
      lineWidth: u.lineWidth,
      controlOutlineWidth: u.lineWidth * 2,
      controlInteractiveSize: u.controlHeight / 2,
      controlItemBgHover: u.colorFillTertiary,
      controlItemBgActive: u.colorPrimaryBg,
      controlItemBgActiveHover: u.colorPrimaryBgHover,
      controlItemBgActiveDisabled: u.colorFill,
      controlTmpOutline: u.colorFillQuaternary,
      controlOutline: Ju(u.colorPrimaryBg, u.colorBgContainer),
      lineType: u.lineType,
      borderRadius: u.borderRadius,
      borderRadiusXS: u.borderRadiusXS,
      borderRadiusSM: u.borderRadiusSM,
      borderRadiusLG: u.borderRadiusLG,
      fontWeightStrong: 600,
      opacityLoading: 0.65,
      linkDecoration: 'none',
      linkHoverDecoration: 'none',
      linkFocusDecoration: 'none',
      controlPaddingHorizontal: 12,
      controlPaddingHorizontalSM: 8,
      paddingXXS: u.sizeXXS,
      paddingXS: u.sizeXS,
      paddingSM: u.sizeSM,
      padding: u.size,
      paddingMD: u.sizeMD,
      paddingLG: u.sizeLG,
      paddingXL: u.sizeXL,
      paddingContentHorizontalLG: u.sizeLG,
      paddingContentVerticalLG: u.sizeMS,
      paddingContentHorizontal: u.sizeMS,
      paddingContentVertical: u.sizeSM,
      paddingContentHorizontalSM: u.size,
      paddingContentVerticalSM: u.sizeXS,
      marginXXS: u.sizeXXS,
      marginXS: u.sizeXS,
      marginSM: u.sizeSM,
      margin: u.size,
      marginMD: u.sizeMD,
      marginLG: u.sizeLG,
      marginXL: u.sizeXL,
      marginXXL: u.sizeXXL,
      boxShadow: `
      0 6px 16px 0 rgba(0, 0, 0, 0.08),
      0 3px 6px -4px rgba(0, 0, 0, 0.12),
      0 9px 28px 8px rgba(0, 0, 0, 0.05)
    `,
      boxShadowSecondary: `
      0 6px 16px 0 rgba(0, 0, 0, 0.08),
      0 3px 6px -4px rgba(0, 0, 0, 0.12),
      0 9px 28px 8px rgba(0, 0, 0, 0.05)
    `,
      boxShadowTertiary: `
      0 1px 2px 0 rgba(0, 0, 0, 0.03),
      0 1px 6px -1px rgba(0, 0, 0, 0.02),
      0 2px 4px 0 rgba(0, 0, 0, 0.02)
    `,
      screenXS: s,
      screenXSMin: s,
      screenXSMax: d - 1,
      screenSM: d,
      screenSMMin: d,
      screenSMMax: g - 1,
      screenMD: g,
      screenMDMin: g,
      screenMDMax: h - 1,
      screenLG: h,
      screenLGMin: h,
      screenLGMax: v - 1,
      screenXL: v,
      screenXLMin: v,
      screenXLMax: m - 1,
      screenXXL: m,
      screenXXLMin: m,
      boxShadowPopoverArrow: '2px 2px 5px rgba(0, 0, 0, 0.05)',
      boxShadowCard: `
      0 1px 2px -2px ${new Pt('rgba(0, 0, 0, 0.16)').toRgbString()},
      0 3px 6px 0 ${new Pt('rgba(0, 0, 0, 0.12)').toRgbString()},
      0 5px 12px 4px ${new Pt('rgba(0, 0, 0, 0.09)').toRgbString()}
    `,
      boxShadowDrawerRight: `
      -6px 0 16px 0 rgba(0, 0, 0, 0.08),
      -3px 0 6px -4px rgba(0, 0, 0, 0.12),
      -9px 0 28px 8px rgba(0, 0, 0, 0.05)
    `,
      boxShadowDrawerLeft: `
      6px 0 16px 0 rgba(0, 0, 0, 0.08),
      3px 0 6px -4px rgba(0, 0, 0, 0.12),
      9px 0 28px 8px rgba(0, 0, 0, 0.05)
    `,
      boxShadowDrawerUp: `
      0 6px 16px 0 rgba(0, 0, 0, 0.08),
      0 3px 6px -4px rgba(0, 0, 0, 0.12),
      0 9px 28px 8px rgba(0, 0, 0, 0.05)
    `,
      boxShadowDrawerDown: `
      0 -6px 16px 0 rgba(0, 0, 0, 0.08),
      0 -3px 6px -4px rgba(0, 0, 0, 0.12),
      0 -9px 28px 8px rgba(0, 0, 0, 0.05)
    `,
      boxShadowTabsOverflowLeft: 'inset 10px 0 8px -8px rgba(0, 0, 0, 0.08)',
      boxShadowTabsOverflowRight: 'inset -10px 0 8px -8px rgba(0, 0, 0, 0.08)',
      boxShadowTabsOverflowTop: 'inset 0 10px 8px -8px rgba(0, 0, 0, 0.08)',
      boxShadowTabsOverflowBottom: 'inset 0 -10px 8px -8px rgba(0, 0, 0, 0.08)',
    }),
    l
  )
}
var F0 = function (n, r) {
  var i = {}
  for (var l in n)
    Object.prototype.hasOwnProperty.call(n, l) &&
      r.indexOf(l) < 0 &&
      (i[l] = n[l])
  if (n != null && typeof Object.getOwnPropertySymbols == 'function')
    for (var u = 0, l = Object.getOwnPropertySymbols(n); u < l.length; u++)
      r.indexOf(l[u]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(n, l[u]) &&
        (i[l[u]] = n[l[u]])
  return i
}
const Ly = {
    lineHeight: !0,
    lineHeightSM: !0,
    lineHeightLG: !0,
    lineHeightHeading1: !0,
    lineHeightHeading2: !0,
    lineHeightHeading3: !0,
    lineHeightHeading4: !0,
    lineHeightHeading5: !0,
    opacityLoading: !0,
    fontWeightStrong: !0,
    zIndexPopupBase: !0,
    zIndexBase: !0,
    opacityImage: !0,
  },
  Gx = {
    size: !0,
    sizeSM: !0,
    sizeLG: !0,
    sizeMD: !0,
    sizeXS: !0,
    sizeXXS: !0,
    sizeMS: !0,
    sizeXL: !0,
    sizeXXL: !0,
    sizeUnit: !0,
    sizeStep: !0,
    motionBase: !0,
    motionUnit: !0,
  },
  Px = {
    screenXS: !0,
    screenXSMin: !0,
    screenXSMax: !0,
    screenSM: !0,
    screenSMMin: !0,
    screenSMMax: !0,
    screenMD: !0,
    screenMDMin: !0,
    screenMDMax: !0,
    screenLG: !0,
    screenLGMin: !0,
    screenLGMax: !0,
    screenXL: !0,
    screenXLMin: !0,
    screenXLMax: !0,
    screenXXL: !0,
    screenXXLMin: !0,
  },
  Vy = (n, r, i) => {
    const l = i.getDerivativeToken(n),
      { override: u } = r,
      s = F0(r, ['override'])
    let d = Object.assign(Object.assign({}, l), { override: u })
    return (
      (d = By(d)),
      s &&
        Object.entries(s).forEach(([g, h]) => {
          const { theme: v } = h,
            m = F0(h, ['theme'])
          let S = m
          v &&
            (S = Vy(
              Object.assign(Object.assign({}, d), m),
              { override: m },
              v
            )),
            (d[g] = S)
        }),
      d
    )
  }
function Sl() {
  const {
      token: n,
      hashed: r,
      theme: i,
      override: l,
      cssVar: u,
    } = ze.useContext(Ny),
    s = `${Fx}-${r || ''}`,
    d = i || $y,
    [g, h, v] = pE(d, [No, n], {
      salt: s,
      override: l,
      getComputedToken: Vy,
      formatToken: By,
      cssVar: u && {
        prefix: u.prefix,
        key: u.key,
        unitless: Ly,
        ignore: Gx,
        preserve: Px,
      },
    })
  return [d, v, r ? h : '', g, u]
}
const Sv = (n, r = !1) => ({
    boxSizing: 'border-box',
    margin: 0,
    padding: 0,
    color: n.colorText,
    fontSize: n.fontSize,
    lineHeight: n.lineHeight,
    listStyle: 'none',
    fontFamily: r ? 'inherit' : n.fontFamily,
  }),
  Xx = () => ({
    display: 'inline-flex',
    alignItems: 'center',
    color: 'inherit',
    fontStyle: 'normal',
    lineHeight: 0,
    textAlign: 'center',
    textTransform: 'none',
    verticalAlign: '-0.125em',
    textRendering: 'optimizeLegibility',
    '-webkit-font-smoothing': 'antialiased',
    '-moz-osx-font-smoothing': 'grayscale',
    '> *': { lineHeight: 1 },
    svg: { display: 'inline-block' },
  }),
  Yx = () => ({
    '&::before': { display: 'table', content: '""' },
    '&::after': { display: 'table', clear: 'both', content: '""' },
  }),
  kx = (n) => ({
    a: {
      color: n.colorLink,
      textDecoration: n.linkDecoration,
      backgroundColor: 'transparent',
      outline: 'none',
      cursor: 'pointer',
      transition: `color ${n.motionDurationSlow}`,
      '-webkit-text-decoration-skip': 'objects',
      '&:hover': { color: n.colorLinkHover },
      '&:active': { color: n.colorLinkActive },
      '&:active, &:hover': {
        textDecoration: n.linkHoverDecoration,
        outline: 0,
      },
      '&:focus': { textDecoration: n.linkFocusDecoration, outline: 0 },
      '&[disabled]': { color: n.colorTextDisabled, cursor: 'not-allowed' },
    },
  }),
  Qx = (n, r, i, l) => {
    const u = `[class^="${r}"], [class*=" ${r}"]`,
      s = i ? `.${i}` : u,
      d = {
        boxSizing: 'border-box',
        '&::before, &::after': { boxSizing: 'border-box' },
      }
    let g = {}
    return (
      l !== !1 && (g = { fontFamily: n.fontFamily, fontSize: n.fontSize }),
      { [s]: Object.assign(Object.assign(Object.assign({}, g), d), { [u]: d }) }
    )
  },
  Zx = (n, r) => ({
    outline: `${Ze(n.lineWidthFocus)} solid ${n.colorPrimaryBorder}`,
    outlineOffset: r ?? 1,
    transition: 'outline-offset 0s, outline 0s',
  }),
  Kx = (n, r) => ({ '&:focus-visible': Object.assign({}, Zx(n, r)) }),
  Uy = (n) => ({
    [`.${n}`]: Object.assign(Object.assign({}, Xx()), {
      [`.${n} .${n}-icon`]: { display: 'block' },
    }),
  }),
  Fy = (n) =>
    Object.assign(
      Object.assign(
        {
          color: n.colorLink,
          textDecoration: n.linkDecoration,
          outline: 'none',
          cursor: 'pointer',
          transition: `all ${n.motionDurationSlow}`,
          border: 0,
          padding: 0,
          background: 'none',
          userSelect: 'none',
        },
        Kx(n)
      ),
      {
        '&:focus, &:hover': { color: n.colorLinkHover },
        '&:active': { color: n.colorLinkActive },
      }
    ),
  { genStyleHooks: Ur } = Ux({
    usePrefix: () => {
      const { getPrefixCls: n, iconPrefixCls: r } = p.useContext(Nn)
      return { rootPrefixCls: n(), iconPrefixCls: r }
    },
    useToken: () => {
      const [n, r, i, l, u] = Sl()
      return { theme: n, realToken: r, hashId: i, token: l, cssVar: u }
    },
    useCSP: () => {
      const { csp: n } = p.useContext(Nn)
      return n ?? {}
    },
    getResetStyles: (n, r) => {
      var i
      const l = kx(n)
      return [
        l,
        { '&': l },
        Uy(
          (i = r == null ? void 0 : r.prefix.iconPrefixCls) !== null &&
            i !== void 0
            ? i
            : bv
        ),
      ]
    },
    getCommonStyle: Qx,
    getCompUnitless: () => Ly,
  })
function Ix(n, r) {
  return Cc.reduce((i, l) => {
    const u = n[`${l}1`],
      s = n[`${l}3`],
      d = n[`${l}6`],
      g = n[`${l}7`]
    return Object.assign(
      Object.assign({}, i),
      r(l, { lightColor: u, lightBorderColor: s, darkColor: d, textColor: g })
    )
  }, {})
}
const Wx = (n, r) => {
    const [i, l] = Sl()
    return Od(
      {
        token: l,
        hashId: '',
        path: ['ant-design-icons', n],
        nonce: () => (r == null ? void 0 : r.nonce),
        layer: { name: 'antd' },
      },
      () => [Uy(n)]
    )
  },
  Jx = Object.assign({}, Oc),
  { useId: q0 } = Jx,
  e2 = () => '',
  t2 = typeof q0 > 'u' ? e2 : q0
function n2(n, r, i) {
  var l
  Ry()
  const u = n || {},
    s =
      u.inherit === !1 || !r
        ? Object.assign(Object.assign({}, Bd), {
            hashed:
              (l = r == null ? void 0 : r.hashed) !== null && l !== void 0
                ? l
                : Bd.hashed,
            cssVar: r == null ? void 0 : r.cssVar,
          })
        : r,
    d = t2()
  return iv(
    () => {
      var g, h
      if (!n) return r
      const v = Object.assign({}, s.components)
      Object.keys(n.components || {}).forEach((b) => {
        v[b] = Object.assign(Object.assign({}, v[b]), n.components[b])
      })
      const m = `css-var-${d.replace(/:/g, '')}`,
        S =
          ((g = u.cssVar) !== null && g !== void 0 ? g : s.cssVar) &&
          Object.assign(
            Object.assign(
              Object.assign(
                { prefix: i == null ? void 0 : i.prefixCls },
                typeof s.cssVar == 'object' ? s.cssVar : {}
              ),
              typeof u.cssVar == 'object' ? u.cssVar : {}
            ),
            {
              key:
                (typeof u.cssVar == 'object' &&
                  ((h = u.cssVar) === null || h === void 0 ? void 0 : h.key)) ||
                m,
            }
          )
      return Object.assign(Object.assign(Object.assign({}, s), u), {
        token: Object.assign(Object.assign({}, s.token), u.token),
        components: v,
        cssVar: S,
      })
    },
    [u, s],
    (g, h) =>
      g.some((v, m) => {
        const S = h[m]
        return !bd(v, S, !0)
      })
  )
}
var a2 = ['children'],
  qy = p.createContext({})
function r2(n) {
  var r = n.children,
    i = Wn(n, a2)
  return p.createElement(qy.Provider, { value: i }, r)
}
var i2 = (function (n) {
  vi(i, n)
  var r = gi(i)
  function i() {
    return bn(this, i), r.apply(this, arguments)
  }
  return (
    Sn(i, [
      {
        key: 'render',
        value: function () {
          return this.props.children
        },
      },
    ]),
    i
  )
})(p.Component)
function l2(n) {
  var r = p.useReducer(function (g) {
      return g + 1
    }, 0),
    i = se(r, 2),
    l = i[1],
    u = p.useRef(n),
    s = Zn(function () {
      return u.current
    }),
    d = Zn(function (g) {
      ;(u.current = typeof g == 'function' ? g(u.current) : g), l()
    })
  return [s, d]
}
var Hr = 'none',
  ec = 'appear',
  tc = 'enter',
  nc = 'leave',
  G0 = 'none',
  Ta = 'prepare',
  ul = 'start',
  cl = 'active',
  Cv = 'end',
  Gy = 'prepared'
function P0(n, r) {
  var i = {}
  return (
    (i[n.toLowerCase()] = r.toLowerCase()),
    (i['Webkit'.concat(n)] = 'webkit'.concat(r)),
    (i['Moz'.concat(n)] = 'moz'.concat(r)),
    (i['ms'.concat(n)] = 'MS'.concat(r)),
    (i['O'.concat(n)] = 'o'.concat(r.toLowerCase())),
    i
  )
}
function o2(n, r) {
  var i = {
    animationend: P0('Animation', 'AnimationEnd'),
    transitionend: P0('Transition', 'TransitionEnd'),
  }
  return (
    n &&
      ('AnimationEvent' in r || delete i.animationend.animation,
      'TransitionEvent' in r || delete i.transitionend.transition),
    i
  )
}
var u2 = o2($n(), typeof window < 'u' ? window : {}),
  Py = {}
if ($n()) {
  var c2 = document.createElement('div')
  Py = c2.style
}
var ac = {}
function Xy(n) {
  if (ac[n]) return ac[n]
  var r = u2[n]
  if (r)
    for (var i = Object.keys(r), l = i.length, u = 0; u < l; u += 1) {
      var s = i[u]
      if (Object.prototype.hasOwnProperty.call(r, s) && s in Py)
        return (ac[n] = r[s]), ac[n]
    }
  return ''
}
var Yy = Xy('animationend'),
  ky = Xy('transitionend'),
  Qy = !!(Yy && ky),
  X0 = Yy || 'animationend',
  Y0 = ky || 'transitionend'
function k0(n, r) {
  if (!n) return null
  if (Ne(n) === 'object') {
    var i = r.replace(/-\w/g, function (l) {
      return l[1].toUpperCase()
    })
    return n[i]
  }
  return ''.concat(n, '-').concat(r)
}
const s2 = function (n) {
  var r = p.useRef()
  function i(u) {
    u && (u.removeEventListener(Y0, n), u.removeEventListener(X0, n))
  }
  function l(u) {
    r.current && r.current !== u && i(r.current),
      u &&
        u !== r.current &&
        (u.addEventListener(Y0, n), u.addEventListener(X0, n), (r.current = u))
  }
  return (
    p.useEffect(function () {
      return function () {
        i(r.current)
      }
    }, []),
    [l, i]
  )
}
var Zy = $n() ? p.useLayoutEffect : p.useEffect
const f2 = function () {
  var n = p.useRef(null)
  function r() {
    Mo.cancel(n.current)
  }
  function i(l) {
    var u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 2
    r()
    var s = Mo(function () {
      u <= 1
        ? l({
            isCanceled: function () {
              return s !== n.current
            },
          })
        : i(l, u - 1)
    })
    n.current = s
  }
  return (
    p.useEffect(function () {
      return function () {
        r()
      }
    }, []),
    [i, r]
  )
}
var d2 = [Ta, ul, cl, Cv],
  v2 = [Ta, Gy],
  Ky = !1,
  g2 = !0
function Iy(n) {
  return n === cl || n === Cv
}
const h2 = function (n, r, i) {
  var l = Do(G0),
    u = se(l, 2),
    s = u[0],
    d = u[1],
    g = f2(),
    h = se(g, 2),
    v = h[0],
    m = h[1]
  function S() {
    d(Ta, !0)
  }
  var b = r ? v2 : d2
  return (
    Zy(
      function () {
        if (s !== G0 && s !== Cv) {
          var w = b.indexOf(s),
            x = b[w + 1],
            O = i(s)
          O === Ky
            ? d(x, !0)
            : x &&
              v(function (C) {
                function A() {
                  C.isCanceled() || d(x, !0)
                }
                O === !0 ? A() : Promise.resolve(O).then(A)
              })
        }
      },
      [n, s]
    ),
    p.useEffect(function () {
      return function () {
        m()
      }
    }, []),
    [S, s]
  )
}
function m2(n, r, i, l) {
  var u = l.motionEnter,
    s = u === void 0 ? !0 : u,
    d = l.motionAppear,
    g = d === void 0 ? !0 : d,
    h = l.motionLeave,
    v = h === void 0 ? !0 : h,
    m = l.motionDeadline,
    S = l.motionLeaveImmediately,
    b = l.onAppearPrepare,
    w = l.onEnterPrepare,
    x = l.onLeavePrepare,
    O = l.onAppearStart,
    C = l.onEnterStart,
    A = l.onLeaveStart,
    R = l.onAppearActive,
    N = l.onEnterActive,
    H = l.onLeaveActive,
    M = l.onAppearEnd,
    j = l.onEnterEnd,
    _ = l.onLeaveEnd,
    G = l.onVisibleChanged,
    P = Do(),
    Y = se(P, 2),
    te = Y[0],
    W = Y[1],
    ae = l2(Hr),
    k = se(ae, 2),
    ne = k[0],
    $ = k[1],
    L = Do(null),
    Z = se(L, 2),
    oe = Z[0],
    T = Z[1],
    q = ne(),
    ee = p.useRef(!1),
    J = p.useRef(null)
  function I() {
    return i()
  }
  var ue = p.useRef(!1)
  function ce() {
    $(Hr), T(null, !0)
  }
  var he = Zn(function (je) {
      var at = ne()
      if (at !== Hr) {
        var Re = I()
        if (!(je && !je.deadline && je.target !== Re)) {
          var Ut = ue.current,
            zt
          at === ec && Ut
            ? (zt = M == null ? void 0 : M(Re, je))
            : at === tc && Ut
              ? (zt = j == null ? void 0 : j(Re, je))
              : at === nc && Ut && (zt = _ == null ? void 0 : _(Re, je)),
            Ut && zt !== !1 && ce()
        }
      }
    }),
    de = s2(he),
    Se = se(de, 1),
    Le = Se[0],
    He = function (at) {
      switch (at) {
        case ec:
          return V(V(V({}, Ta, b), ul, O), cl, R)
        case tc:
          return V(V(V({}, Ta, w), ul, C), cl, N)
        case nc:
          return V(V(V({}, Ta, x), ul, A), cl, H)
        default:
          return {}
      }
    },
    Ce = p.useMemo(
      function () {
        return He(q)
      },
      [q]
    ),
    Ve = h2(q, !n, function (je) {
      if (je === Ta) {
        var at = Ce[Ta]
        return at ? at(I()) : Ky
      }
      if (xe in Ce) {
        var Re
        T(
          ((Re = Ce[xe]) === null || Re === void 0
            ? void 0
            : Re.call(Ce, I(), null)) || null
        )
      }
      return (
        xe === cl &&
          q !== Hr &&
          (Le(I()),
          m > 0 &&
            (clearTimeout(J.current),
            (J.current = setTimeout(function () {
              he({ deadline: !0 })
            }, m)))),
        xe === Gy && ce(),
        g2
      )
    }),
    qe = se(Ve, 2),
    _e = qe[0],
    xe = qe[1],
    pe = Iy(xe)
  ue.current = pe
  var De = p.useRef(null)
  Zy(
    function () {
      if (!(ee.current && De.current === r)) {
        W(r)
        var je = ee.current
        ee.current = !0
        var at
        !je && r && g && (at = ec),
          je && r && s && (at = tc),
          ((je && !r && v) || (!je && S && !r && v)) && (at = nc)
        var Re = He(at)
        at && (n || Re[Ta]) ? ($(at), _e()) : $(Hr), (De.current = r)
      }
    },
    [r]
  ),
    p.useEffect(
      function () {
        ;((q === ec && !g) || (q === tc && !s) || (q === nc && !v)) && $(Hr)
      },
      [g, s, v]
    ),
    p.useEffect(function () {
      return function () {
        ;(ee.current = !1), clearTimeout(J.current)
      }
    }, [])
  var Pe = p.useRef(!1)
  p.useEffect(
    function () {
      te && (Pe.current = !0),
        te !== void 0 &&
          q === Hr &&
          ((Pe.current || te) && (G == null || G(te)), (Pe.current = !0))
    },
    [te, q]
  )
  var _t = oe
  return (
    Ce[Ta] && xe === ul && (_t = K({ transition: 'none' }, _t)),
    [q, xe, _t, te ?? r]
  )
}
function p2(n) {
  var r = n
  Ne(n) === 'object' && (r = n.transitionSupport)
  function i(u, s) {
    return !!(u.motionName && r && s !== !1)
  }
  var l = p.forwardRef(function (u, s) {
    var d = u.visible,
      g = d === void 0 ? !0 : d,
      h = u.removeOnLeave,
      v = h === void 0 ? !0 : h,
      m = u.forceRender,
      S = u.children,
      b = u.motionName,
      w = u.leavedClassName,
      x = u.eventProps,
      O = p.useContext(qy),
      C = O.motion,
      A = i(u, C),
      R = p.useRef(),
      N = p.useRef()
    function H() {
      try {
        return R.current instanceof HTMLElement ? R.current : uc(N.current)
      } catch {
        return null
      }
    }
    var M = m2(A, g, H, u),
      j = se(M, 4),
      _ = j[0],
      G = j[1],
      P = j[2],
      Y = j[3],
      te = p.useRef(Y)
    Y && (te.current = !0)
    var W = p.useCallback(
        function (Z) {
          ;(R.current = Z), lv(s, Z)
        },
        [s]
      ),
      ae,
      k = K(K({}, x), {}, { visible: g })
    if (!S) ae = null
    else if (_ === Hr)
      Y
        ? (ae = S(K({}, k), W))
        : !v && te.current && w
          ? (ae = S(K(K({}, k), {}, { className: w }), W))
          : m || (!v && !w)
            ? (ae = S(K(K({}, k), {}, { style: { display: 'none' } }), W))
            : (ae = null)
    else {
      var ne
      G === Ta
        ? (ne = 'prepare')
        : Iy(G)
          ? (ne = 'active')
          : G === ul && (ne = 'start')
      var $ = k0(b, ''.concat(_, '-').concat(ne))
      ae = S(
        K(
          K({}, k),
          {},
          {
            className: $e(
              k0(b, _),
              V(V({}, $, $ && ne), b, typeof b == 'string')
            ),
            style: P,
          }
        ),
        W
      )
    }
    if (p.isValidElement(ae) && Rc(ae)) {
      var L = uv(ae)
      L || (ae = p.cloneElement(ae, { ref: W }))
    }
    return p.createElement(i2, { ref: N }, ae)
  })
  return (l.displayName = 'CSSMotion'), l
}
const Ev = p2(Qy)
var Ud = 'add',
  Fd = 'keep',
  qd = 'remove',
  If = 'removed'
function y2(n) {
  var r
  return (
    n && Ne(n) === 'object' && 'key' in n ? (r = n) : (r = { key: n }),
    K(K({}, r), {}, { key: String(r.key) })
  )
}
function Gd() {
  var n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : []
  return n.map(y2)
}
function b2() {
  var n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
    r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [],
    i = [],
    l = 0,
    u = r.length,
    s = Gd(n),
    d = Gd(r)
  s.forEach(function (v) {
    for (var m = !1, S = l; S < u; S += 1) {
      var b = d[S]
      if (b.key === v.key) {
        l < S &&
          ((i = i.concat(
            d.slice(l, S).map(function (w) {
              return K(K({}, w), {}, { status: Ud })
            })
          )),
          (l = S)),
          i.push(K(K({}, b), {}, { status: Fd })),
          (l += 1),
          (m = !0)
        break
      }
    }
    m || i.push(K(K({}, v), {}, { status: qd }))
  }),
    l < u &&
      (i = i.concat(
        d.slice(l).map(function (v) {
          return K(K({}, v), {}, { status: Ud })
        })
      ))
  var g = {}
  i.forEach(function (v) {
    var m = v.key
    g[m] = (g[m] || 0) + 1
  })
  var h = Object.keys(g).filter(function (v) {
    return g[v] > 1
  })
  return (
    h.forEach(function (v) {
      ;(i = i.filter(function (m) {
        var S = m.key,
          b = m.status
        return S !== v || b !== qd
      })),
        i.forEach(function (m) {
          m.key === v && (m.status = Fd)
        })
    }),
    i
  )
}
var S2 = ['component', 'children', 'onVisibleChanged', 'onAllRemoved'],
  C2 = ['status'],
  E2 = [
    'eventProps',
    'visible',
    'children',
    'motionName',
    'motionAppear',
    'motionEnter',
    'motionLeave',
    'motionLeaveImmediately',
    'motionDeadline',
    'removeOnLeave',
    'leavedClassName',
    'onAppearPrepare',
    'onAppearStart',
    'onAppearActive',
    'onAppearEnd',
    'onEnterStart',
    'onEnterActive',
    'onEnterEnd',
    'onLeaveStart',
    'onLeaveActive',
    'onLeaveEnd',
  ]
function x2(n) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Ev,
    i = (function (l) {
      vi(s, l)
      var u = gi(s)
      function s() {
        var d
        bn(this, s)
        for (var g = arguments.length, h = new Array(g), v = 0; v < g; v++)
          h[v] = arguments[v]
        return (
          (d = u.call.apply(u, [this].concat(h))),
          V(Fe(d), 'state', { keyEntities: [] }),
          V(Fe(d), 'removeKey', function (m) {
            d.setState(
              function (S) {
                var b = S.keyEntities.map(function (w) {
                  return w.key !== m ? w : K(K({}, w), {}, { status: If })
                })
                return { keyEntities: b }
              },
              function () {
                var S = d.state.keyEntities,
                  b = S.filter(function (w) {
                    var x = w.status
                    return x !== If
                  }).length
                b === 0 && d.props.onAllRemoved && d.props.onAllRemoved()
              }
            )
          }),
          d
        )
      }
      return (
        Sn(
          s,
          [
            {
              key: 'render',
              value: function () {
                var g = this,
                  h = this.state.keyEntities,
                  v = this.props,
                  m = v.component,
                  S = v.children,
                  b = v.onVisibleChanged
                v.onAllRemoved
                var w = Wn(v, S2),
                  x = m || p.Fragment,
                  O = {}
                return (
                  E2.forEach(function (C) {
                    ;(O[C] = w[C]), delete w[C]
                  }),
                  delete w.keys,
                  p.createElement(
                    x,
                    w,
                    h.map(function (C, A) {
                      var R = C.status,
                        N = Wn(C, C2),
                        H = R === Ud || R === Fd
                      return p.createElement(
                        r,
                        Dt({}, O, {
                          key: N.key,
                          visible: H,
                          eventProps: N,
                          onVisibleChanged: function (j) {
                            b == null || b(j, { key: N.key }),
                              j || g.removeKey(N.key)
                          },
                        }),
                        function (M, j) {
                          return S(K(K({}, M), {}, { index: A }), j)
                        }
                      )
                    })
                  )
                )
              },
            },
          ],
          [
            {
              key: 'getDerivedStateFromProps',
              value: function (g, h) {
                var v = g.keys,
                  m = h.keyEntities,
                  S = Gd(v),
                  b = b2(m, S)
                return {
                  keyEntities: b.filter(function (w) {
                    var x = m.find(function (O) {
                      var C = O.key
                      return w.key === C
                    })
                    return !(x && x.status === If && w.status === qd)
                  }),
                }
              },
            },
          ]
        ),
        s
      )
    })(p.Component)
  return V(i, 'defaultProps', { component: 'div' }), i
}
x2(Qy)
function w2(n) {
  const { children: r } = n,
    [, i] = Sl(),
    { motion: l } = i,
    u = p.useRef(!1)
  return (
    (u.current = u.current || l === !1),
    u.current ? p.createElement(r2, { motion: l }, r) : r
  )
}
const O2 = () => null
var T2 = function (n, r) {
  var i = {}
  for (var l in n)
    Object.prototype.hasOwnProperty.call(n, l) &&
      r.indexOf(l) < 0 &&
      (i[l] = n[l])
  if (n != null && typeof Object.getOwnPropertySymbols == 'function')
    for (var u = 0, l = Object.getOwnPropertySymbols(n); u < l.length; u++)
      r.indexOf(l[u]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(n, l[u]) &&
        (i[l[u]] = n[l[u]])
  return i
}
const R2 = [
  'getTargetContainer',
  'getPopupContainer',
  'renderEmpty',
  'input',
  'pagination',
  'form',
  'select',
  'button',
]
let Wy
function A2() {
  return Wy || Ld
}
function M2(n) {
  return Object.keys(n).some((r) => r.endsWith('Color'))
}
const _2 = (n) => {
    const { prefixCls: r, iconPrefixCls: i, theme: l, holderRender: u } = n
    r !== void 0 && (Wy = r), l && M2(l) && Ox(A2(), l)
  },
  z2 = (n) => {
    const {
        children: r,
        csp: i,
        autoInsertSpaceInButton: l,
        alert: u,
        anchor: s,
        form: d,
        locale: g,
        componentSize: h,
        direction: v,
        space: m,
        splitter: S,
        virtual: b,
        dropdownMatchSelectWidth: w,
        popupMatchSelectWidth: x,
        popupOverflow: O,
        legacyLocale: C,
        parentContext: A,
        iconPrefixCls: R,
        theme: N,
        componentDisabled: H,
        segmented: M,
        statistic: j,
        spin: _,
        calendar: G,
        carousel: P,
        cascader: Y,
        collapse: te,
        typography: W,
        checkbox: ae,
        descriptions: k,
        divider: ne,
        drawer: $,
        skeleton: L,
        steps: Z,
        image: oe,
        layout: T,
        list: q,
        mentions: ee,
        modal: J,
        progress: I,
        result: ue,
        slider: ce,
        breadcrumb: he,
        menu: de,
        pagination: Se,
        input: Le,
        textArea: He,
        empty: Ce,
        badge: Ve,
        radio: qe,
        rate: _e,
        switch: xe,
        transfer: pe,
        avatar: De,
        message: Pe,
        tag: _t,
        table: je,
        card: at,
        tabs: Re,
        timeline: Ut,
        timePicker: zt,
        upload: ct,
        notification: rt,
        tree: Et,
        colorPicker: st,
        datePicker: Xt,
        rangePicker: vt,
        flex: et,
        wave: Me,
        dropdown: Oe,
        warning: Ot,
        tour: ve,
        tooltip: ye,
        popover: $t,
        popconfirm: Jn,
        floatButtonGroup: ha,
        variant: Va,
        inputNumber: ma,
        treeSelect: wn,
      } = n,
      It = p.useCallback(
        (it, wt) => {
          const { prefixCls: Yt } = n
          if (wt) return wt
          const kt = Yt || A.getPrefixCls('')
          return it ? `${kt}-${it}` : kt
        },
        [A.getPrefixCls, n.prefixCls]
      ),
      jn = R || A.iconPrefixCls || bv,
      Tt = i || A.csp
    Wx(jn, Tt)
    const vn = n2(N, A.theme, { prefixCls: It('') }),
      We = {
        csp: Tt,
        autoInsertSpaceInButton: l,
        alert: u,
        anchor: s,
        locale: g || C,
        direction: v,
        space: m,
        splitter: S,
        virtual: b,
        popupMatchSelectWidth: x ?? w,
        popupOverflow: O,
        getPrefixCls: It,
        iconPrefixCls: jn,
        theme: vn,
        segmented: M,
        statistic: j,
        spin: _,
        calendar: G,
        carousel: P,
        cascader: Y,
        collapse: te,
        typography: W,
        checkbox: ae,
        descriptions: k,
        divider: ne,
        drawer: $,
        skeleton: L,
        steps: Z,
        image: oe,
        input: Le,
        textArea: He,
        layout: T,
        list: q,
        mentions: ee,
        modal: J,
        progress: I,
        result: ue,
        slider: ce,
        breadcrumb: he,
        menu: de,
        pagination: Se,
        empty: Ce,
        badge: Ve,
        radio: qe,
        rate: _e,
        switch: xe,
        transfer: pe,
        avatar: De,
        message: Pe,
        tag: _t,
        table: je,
        card: at,
        tabs: Re,
        timeline: Ut,
        timePicker: zt,
        upload: ct,
        notification: rt,
        tree: Et,
        colorPicker: st,
        datePicker: Xt,
        rangePicker: vt,
        flex: et,
        wave: Me,
        dropdown: Oe,
        warning: Ot,
        tour: ve,
        tooltip: ye,
        popover: $t,
        popconfirm: Jn,
        floatButtonGroup: ha,
        variant: Va,
        inputNumber: ma,
        treeSelect: wn,
      },
      Ke = Object.assign({}, A)
    Object.keys(We).forEach((it) => {
      We[it] !== void 0 && (Ke[it] = We[it])
    }),
      R2.forEach((it) => {
        const wt = n[it]
        wt && (Ke[it] = wt)
      }),
      typeof l < 'u' &&
        (Ke.button = Object.assign({ autoInsertSpace: l }, Ke.button))
    const bt = iv(
        () => Ke,
        Ke,
        (it, wt) => {
          const Yt = Object.keys(it),
            kt = Object.keys(wt)
          return Yt.length !== kt.length || Yt.some((nn) => it[nn] !== wt[nn])
        }
      ),
      { layer: St } = p.useContext(Uo),
      Ht = p.useMemo(
        () => ({ prefixCls: jn, csp: Tt, layer: St ? 'antd' : void 0 }),
        [jn, Tt, St]
      )
    let Xe = p.createElement(
      p.Fragment,
      null,
      p.createElement(O2, { dropdownMatchSelectWidth: w }),
      r
    )
    const pa = p.useMemo(() => {
      var it, wt, Yt, kt
      return ol(
        ((it = ml.Form) === null || it === void 0
          ? void 0
          : it.defaultValidateMessages) || {},
        ((Yt =
          (wt = bt.locale) === null || wt === void 0 ? void 0 : wt.Form) ===
          null || Yt === void 0
          ? void 0
          : Yt.defaultValidateMessages) || {},
        ((kt = bt.form) === null || kt === void 0
          ? void 0
          : kt.validateMessages) || {},
        (d == null ? void 0 : d.validateMessages) || {}
      )
    }, [bt, d == null ? void 0 : d.validateMessages])
    Object.keys(pa).length > 0 &&
      (Xe = p.createElement(WE.Provider, { value: pa }, Xe)),
      g && (Xe = p.createElement(ix, { locale: g, _ANT_MARK__: rx }, Xe)),
      (Xe = p.createElement(pv.Provider, { value: Ht }, Xe)),
      h && (Xe = p.createElement(Rx, { size: h }, Xe)),
      (Xe = p.createElement(w2, null, Xe))
    const Ua = p.useMemo(() => {
      const it = vn || {},
        { algorithm: wt, token: Yt, components: kt, cssVar: nn } = it,
        On = T2(it, ['algorithm', 'token', 'components', 'cssVar']),
        gn = wt && (!Array.isArray(wt) || wt.length > 0) ? Cd(wt) : $y,
        an = {}
      Object.entries(kt || {}).forEach(([ya, ea]) => {
        const Bt = Object.assign({}, ea)
        'algorithm' in Bt &&
          (Bt.algorithm === !0
            ? (Bt.theme = gn)
            : (Array.isArray(Bt.algorithm) ||
                typeof Bt.algorithm == 'function') &&
              (Bt.theme = Cd(Bt.algorithm)),
          delete Bt.algorithm),
          (an[ya] = Bt)
      })
      const tt = Object.assign(Object.assign({}, No), Yt)
      return Object.assign(Object.assign({}, On), {
        theme: gn,
        token: tt,
        components: an,
        override: Object.assign({ override: tt }, an),
        cssVar: nn,
      })
    }, [vn])
    return (
      N && (Xe = p.createElement(Ny.Provider, { value: Ua }, Xe)),
      bt.warning &&
        (Xe = p.createElement(IE.Provider, { value: bt.warning }, Xe)),
      H !== void 0 && (Xe = p.createElement(Tx, { disabled: H }, Xe)),
      p.createElement(Nn.Provider, { value: bt }, Xe)
    )
  },
  qo = (n) => {
    const r = p.useContext(Nn),
      i = p.useContext(yv)
    return p.createElement(
      z2,
      Object.assign({ parentContext: r, legacyLocale: i }, n)
    )
  }
qo.ConfigContext = Nn
qo.SizeContext = pl
qo.config = _2
qo.useConfig = Ax
Object.defineProperty(qo, 'SizeContext', { get: () => pl })
function Jy(n) {
  var r
  return n == null || (r = n.getRootNode) === null || r === void 0
    ? void 0
    : r.call(n)
}
function $2(n) {
  return Jy(n) instanceof ShadowRoot
}
function Ec(n) {
  return $2(n) ? Jy(n) : null
}
function N2(n) {
  return n.replace(/-(.)/g, function (r, i) {
    return i.toUpperCase()
  })
}
function j2(n, r) {
  In(n, '[@ant-design/icons] '.concat(r))
}
function Q0(n) {
  return (
    Ne(n) === 'object' &&
    typeof n.name == 'string' &&
    typeof n.theme == 'string' &&
    (Ne(n.icon) === 'object' || typeof n.icon == 'function')
  )
}
function Z0() {
  var n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}
  return Object.keys(n).reduce(function (r, i) {
    var l = n[i]
    switch (i) {
      case 'class':
        ;(r.className = l), delete r.class
        break
      default:
        delete r[i], (r[N2(i)] = l)
    }
    return r
  }, {})
}
function Pd(n, r, i) {
  return i
    ? ze.createElement(
        n.tag,
        K(K({ key: r }, Z0(n.attrs)), i),
        (n.children || []).map(function (l, u) {
          return Pd(l, ''.concat(r, '-').concat(n.tag, '-').concat(u))
        })
      )
    : ze.createElement(
        n.tag,
        K({ key: r }, Z0(n.attrs)),
        (n.children || []).map(function (l, u) {
          return Pd(l, ''.concat(r, '-').concat(n.tag, '-').concat(u))
        })
      )
}
function eb(n) {
  return jo(n)[0]
}
function tb(n) {
  return n ? (Array.isArray(n) ? n : [n]) : []
}
var D2 = `
.anticon {
  display: inline-flex;
  align-items: center;
  color: inherit;
  font-style: normal;
  line-height: 0;
  text-align: center;
  text-transform: none;
  vertical-align: -0.125em;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.anticon > * {
  line-height: 1;
}

.anticon svg {
  display: inline-block;
}

.anticon::before {
  display: none;
}

.anticon .anticon-icon {
  display: block;
}

.anticon[tabindex] {
  cursor: pointer;
}

.anticon-spin::before,
.anticon-spin {
  display: inline-block;
  -webkit-animation: loadingCircle 1s infinite linear;
  animation: loadingCircle 1s infinite linear;
}

@-webkit-keyframes loadingCircle {
  100% {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
}

@keyframes loadingCircle {
  100% {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
}
`,
  H2 = function (r) {
    var i = p.useContext(pv),
      l = i.csp,
      u = i.prefixCls,
      s = i.layer,
      d = D2
    u && (d = d.replace(/anticon/g, u)),
      s &&
        (d = '@layer '
          .concat(
            s,
            ` {
`
          )
          .concat(
            d,
            `
}`
          )),
      p.useEffect(function () {
        var g = r.current,
          h = Ec(g)
        or(d, '@ant-design-icons', { prepend: !s, csp: l, attachTo: h })
      }, [])
  },
  B2 = [
    'icon',
    'className',
    'onClick',
    'style',
    'primaryColor',
    'secondaryColor',
  ],
  wo = { primaryColor: '#333', secondaryColor: '#E6E6E6', calculated: !1 }
function L2(n) {
  var r = n.primaryColor,
    i = n.secondaryColor
  ;(wo.primaryColor = r),
    (wo.secondaryColor = i || eb(r)),
    (wo.calculated = !!i)
}
function V2() {
  return K({}, wo)
}
var Cl = function (r) {
  var i = r.icon,
    l = r.className,
    u = r.onClick,
    s = r.style,
    d = r.primaryColor,
    g = r.secondaryColor,
    h = Wn(r, B2),
    v = p.useRef(),
    m = wo
  if (
    (d && (m = { primaryColor: d, secondaryColor: g || eb(d) }),
    H2(v),
    j2(Q0(i), 'icon should be icon definiton, but got '.concat(i)),
    !Q0(i))
  )
    return null
  var S = i
  return (
    S &&
      typeof S.icon == 'function' &&
      (S = K(K({}, S), {}, { icon: S.icon(m.primaryColor, m.secondaryColor) })),
    Pd(
      S.icon,
      'svg-'.concat(S.name),
      K(
        K(
          {
            className: l,
            onClick: u,
            style: s,
            'data-icon': S.name,
            width: '1em',
            height: '1em',
            fill: 'currentColor',
            'aria-hidden': 'true',
          },
          h
        ),
        {},
        { ref: v }
      )
    )
  )
}
Cl.displayName = 'IconReact'
Cl.getTwoToneColors = V2
Cl.setTwoToneColors = L2
function nb(n) {
  var r = tb(n),
    i = se(r, 2),
    l = i[0],
    u = i[1]
  return Cl.setTwoToneColors({ primaryColor: l, secondaryColor: u })
}
function U2() {
  var n = Cl.getTwoToneColors()
  return n.calculated ? [n.primaryColor, n.secondaryColor] : n.primaryColor
}
var F2 = [
  'className',
  'icon',
  'spin',
  'rotate',
  'tabIndex',
  'onClick',
  'twoToneColor',
]
nb(bc.primary)
var ga = p.forwardRef(function (n, r) {
  var i = n.className,
    l = n.icon,
    u = n.spin,
    s = n.rotate,
    d = n.tabIndex,
    g = n.onClick,
    h = n.twoToneColor,
    v = Wn(n, F2),
    m = p.useContext(pv),
    S = m.prefixCls,
    b = S === void 0 ? 'anticon' : S,
    w = m.rootClassName,
    x = $e(
      w,
      b,
      V(
        V({}, ''.concat(b, '-').concat(l.name), !!l.name),
        ''.concat(b, '-spin'),
        !!u || l.name === 'loading'
      ),
      i
    ),
    O = d
  O === void 0 && g && (O = -1)
  var C = s
      ? {
          msTransform: 'rotate('.concat(s, 'deg)'),
          transform: 'rotate('.concat(s, 'deg)'),
        }
      : void 0,
    A = tb(h),
    R = se(A, 2),
    N = R[0],
    H = R[1]
  return p.createElement(
    'span',
    Dt({ role: 'img', 'aria-label': l.name }, v, {
      ref: r,
      tabIndex: O,
      onClick: g,
      className: x,
    }),
    p.createElement(Cl, {
      icon: l,
      primaryColor: N,
      secondaryColor: H,
      style: C,
    })
  )
})
ga.displayName = 'AntdIcon'
ga.getTwoToneColor = U2
ga.setTwoToneColor = nb
var q2 = {
    icon: {
      tag: 'svg',
      attrs: {
        'fill-rule': 'evenodd',
        viewBox: '64 64 896 896',
        focusable: 'false',
      },
      children: [
        {
          tag: 'path',
          attrs: {
            d: 'M512 64c247.4 0 448 200.6 448 448S759.4 960 512 960 64 759.4 64 512 264.6 64 512 64zm127.98 274.82h-.04l-.08.06L512 466.75 384.14 338.88c-.04-.05-.06-.06-.08-.06a.12.12 0 00-.07 0c-.03 0-.05.01-.09.05l-45.02 45.02a.2.2 0 00-.05.09.12.12 0 000 .07v.02a.27.27 0 00.06.06L466.75 512 338.88 639.86c-.05.04-.06.06-.06.08a.12.12 0 000 .07c0 .03.01.05.05.09l45.02 45.02a.2.2 0 00.09.05.12.12 0 00.07 0c.02 0 .04-.01.08-.05L512 557.25l127.86 127.87c.04.04.06.05.08.05a.12.12 0 00.07 0c.03 0 .05-.01.09-.05l45.02-45.02a.2.2 0 00.05-.09.12.12 0 000-.07v-.02a.27.27 0 00-.05-.06L557.25 512l127.87-127.86c.04-.04.05-.06.05-.08a.12.12 0 000-.07c0-.03-.01-.05-.05-.09l-45.02-45.02a.2.2 0 00-.09-.05.12.12 0 00-.07 0z',
          },
        },
      ],
    },
    name: 'close-circle',
    theme: 'filled',
  },
  G2 = function (r, i) {
    return p.createElement(ga, Dt({}, r, { ref: i, icon: q2 }))
  },
  P2 = p.forwardRef(G2)
function X2(n) {
  return n && ze.isValidElement(n) && n.type === ze.Fragment
}
const Y2 = (n, r, i) =>
  ze.isValidElement(n)
    ? ze.cloneElement(n, typeof i == 'function' ? i(n.props || {}) : i)
    : r
function ab(n, r) {
  return Y2(n, n, r)
}
const k2 = (n) => {
  const [, , , , r] = Sl()
  return r ? `${n}-css-var` : ''
}
var K0 = { ENTER: 13, ESC: 27 },
  Q2 = {
    icon: {
      tag: 'svg',
      attrs: { viewBox: '0 0 1024 1024', focusable: 'false' },
      children: [
        {
          tag: 'path',
          attrs: {
            d: 'M988 548c-19.9 0-36-16.1-36-36 0-59.4-11.6-117-34.6-171.3a440.45 440.45 0 00-94.3-139.9 437.71 437.71 0 00-139.9-94.3C629 83.6 571.4 72 512 72c-19.9 0-36-16.1-36-36s16.1-36 36-36c69.1 0 136.2 13.5 199.3 40.3C772.3 66 827 103 874 150c47 47 83.9 101.8 109.7 162.7 26.7 63.1 40.2 130.2 40.2 199.3.1 19.9-16 36-35.9 36z',
          },
        },
      ],
    },
    name: 'loading',
    theme: 'outlined',
  },
  Z2 = function (r, i) {
    return p.createElement(ga, Dt({}, r, { ref: i, icon: Q2 }))
  },
  K2 = p.forwardRef(Z2)
const rb = ze.createContext(void 0),
  ci = 100,
  ib = {
    Modal: ci,
    Drawer: ci,
    Popover: ci,
    Popconfirm: ci,
    Tooltip: ci,
    Tour: ci,
    FloatButton: ci,
  },
  I2 = {
    SelectLike: 50,
    Dropdown: 50,
    DatePicker: 50,
    Menu: 50,
    ImagePreview: 1,
  }
function W2(n) {
  return n in ib
}
const J2 = (n, r) => {
  const [, i] = Sl(),
    l = ze.useContext(rb),
    u = W2(n)
  let s
  if (r !== void 0) s = [r, r]
  else {
    let d = l ?? 0
    u ? (d += (l ? 0 : i.zIndexPopupBase) + ib[n]) : (d += I2[n]),
      (s = [l === void 0 ? r : d, d])
  }
  return s
}
function lb(n, r) {
  ;(this.v = n), (this.k = r)
}
function yn(n, r, i, l) {
  var u = Object.defineProperty
  try {
    u({}, '', {})
  } catch {
    u = 0
  }
  ;(yn = function (d, g, h, v) {
    if (g)
      u
        ? u(d, g, { value: h, enumerable: !v, configurable: !v, writable: !v })
        : (d[g] = h)
    else {
      var m = function (b, w) {
        yn(d, b, function (x) {
          return this._invoke(b, w, x)
        })
      }
      m('next', 0), m('throw', 1), m('return', 2)
    }
  }),
    yn(n, r, i, l)
}
function xv() {
  /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var n,
    r,
    i = typeof Symbol == 'function' ? Symbol : {},
    l = i.iterator || '@@iterator',
    u = i.toStringTag || '@@toStringTag'
  function s(w, x, O, C) {
    var A = x && x.prototype instanceof g ? x : g,
      R = Object.create(A.prototype)
    return (
      yn(
        R,
        '_invoke',
        (function (N, H, M) {
          var j,
            _,
            G,
            P = 0,
            Y = M || [],
            te = !1,
            W = {
              p: 0,
              n: 0,
              v: n,
              a: ae,
              f: ae.bind(n, 4),
              d: function (ne, $) {
                return (j = ne), (_ = 0), (G = n), (W.n = $), d
              },
            }
          function ae(k, ne) {
            for (_ = k, G = ne, r = 0; !te && P && !$ && r < Y.length; r++) {
              var $,
                L = Y[r],
                Z = W.p,
                oe = L[2]
              k > 3
                ? ($ = oe === ne) &&
                  ((_ = L[4] || 3),
                  (G = L[5] === n ? L[3] : L[5]),
                  (L[4] = 3),
                  (L[5] = n))
                : L[0] <= Z &&
                  (($ = k < 2 && Z < L[1])
                    ? ((_ = 0), (W.v = ne), (W.n = L[1]))
                    : Z < oe &&
                      ($ = k < 3 || L[0] > ne || ne > oe) &&
                      ((L[4] = k), (L[5] = ne), (W.n = oe), (_ = 0)))
            }
            if ($ || k > 1) return d
            throw ((te = !0), ne)
          }
          return function (k, ne, $) {
            if (P > 1) throw TypeError('Generator is already running')
            for (
              te && ne === 1 && ae(ne, $), _ = ne, G = $;
              (r = _ < 2 ? n : G) || !te;

            ) {
              j ||
                (_
                  ? _ < 3
                    ? (_ > 1 && (W.n = -1), ae(_, G))
                    : (W.n = G)
                  : (W.v = G))
              try {
                if (((P = 2), j)) {
                  if ((_ || (k = 'next'), (r = j[k]))) {
                    if (!(r = r.call(j, G)))
                      throw TypeError('iterator result is not an object')
                    if (!r.done) return r
                    ;(G = r.value), _ < 2 && (_ = 0)
                  } else
                    _ === 1 && (r = j.return) && r.call(j),
                      _ < 2 &&
                        ((G = TypeError(
                          "The iterator does not provide a '" + k + "' method"
                        )),
                        (_ = 1))
                  j = n
                } else if ((r = (te = W.n < 0) ? G : N.call(H, W)) !== d) break
              } catch (L) {
                ;(j = n), (_ = 1), (G = L)
              } finally {
                P = 1
              }
            }
            return { value: r, done: te }
          }
        })(w, O, C),
        !0
      ),
      R
    )
  }
  var d = {}
  function g() {}
  function h() {}
  function v() {}
  r = Object.getPrototypeOf
  var m = [][l]
      ? r(r([][l]()))
      : (yn((r = {}), l, function () {
          return this
        }),
        r),
    S = (v.prototype = g.prototype = Object.create(m))
  function b(w) {
    return (
      Object.setPrototypeOf
        ? Object.setPrototypeOf(w, v)
        : ((w.__proto__ = v), yn(w, u, 'GeneratorFunction')),
      (w.prototype = Object.create(S)),
      w
    )
  }
  return (
    (h.prototype = v),
    yn(S, 'constructor', v),
    yn(v, 'constructor', h),
    (h.displayName = 'GeneratorFunction'),
    yn(v, u, 'GeneratorFunction'),
    yn(S),
    yn(S, u, 'Generator'),
    yn(S, l, function () {
      return this
    }),
    yn(S, 'toString', function () {
      return '[object Generator]'
    }),
    (xv = function () {
      return { w: s, m: b }
    })()
  )
}
function xc(n, r) {
  function i(u, s, d, g) {
    try {
      var h = n[u](s),
        v = h.value
      return v instanceof lb
        ? r.resolve(v.v).then(
            function (m) {
              i('next', m, d, g)
            },
            function (m) {
              i('throw', m, d, g)
            }
          )
        : r.resolve(v).then(
            function (m) {
              ;(h.value = m), d(h)
            },
            function (m) {
              return i('throw', m, d, g)
            }
          )
    } catch (m) {
      g(m)
    }
  }
  var l
  this.next ||
    (yn(xc.prototype),
    yn(
      xc.prototype,
      (typeof Symbol == 'function' && Symbol.asyncIterator) || '@asyncIterator',
      function () {
        return this
      }
    )),
    yn(
      this,
      '_invoke',
      function (u, s, d) {
        function g() {
          return new r(function (h, v) {
            i(u, d, h, v)
          })
        }
        return (l = l ? l.then(g, g) : g())
      },
      !0
    )
}
function ob(n, r, i, l, u) {
  return new xc(xv().w(n, r, i, l), u || Promise)
}
function ew(n, r, i, l, u) {
  var s = ob(n, r, i, l, u)
  return s.next().then(function (d) {
    return d.done ? d.value : s.next()
  })
}
function tw(n) {
  var r = Object(n),
    i = []
  for (var l in r) i.unshift(l)
  return function u() {
    for (; i.length; )
      if ((l = i.pop()) in r) return (u.value = l), (u.done = !1), u
    return (u.done = !0), u
  }
}
function I0(n) {
  if (n != null) {
    var r = n[(typeof Symbol == 'function' && Symbol.iterator) || '@@iterator'],
      i = 0
    if (r) return r.call(n)
    if (typeof n.next == 'function') return n
    if (!isNaN(n.length))
      return {
        next: function () {
          return (
            n && i >= n.length && (n = void 0), { value: n && n[i++], done: !n }
          )
        },
      }
  }
  throw new TypeError(Ne(n) + ' is not iterable')
}
function da() {
  var n = xv(),
    r = n.m(da),
    i = (Object.getPrototypeOf ? Object.getPrototypeOf(r) : r.__proto__)
      .constructor
  function l(d) {
    var g = typeof d == 'function' && d.constructor
    return !!g && (g === i || (g.displayName || g.name) === 'GeneratorFunction')
  }
  var u = { throw: 1, return: 2, break: 3, continue: 3 }
  function s(d) {
    var g, h
    return function (v) {
      g ||
        ((g = {
          stop: function () {
            return h(v.a, 2)
          },
          catch: function () {
            return v.v
          },
          abrupt: function (S, b) {
            return h(v.a, u[S], b)
          },
          delegateYield: function (S, b, w) {
            return (g.resultName = b), h(v.d, I0(S), w)
          },
          finish: function (S) {
            return h(v.f, S)
          },
        }),
        (h = function (S, b, w) {
          ;(v.p = g.prev), (v.n = g.next)
          try {
            return S(b, w)
          } finally {
            g.next = v.n
          }
        })),
        g.resultName && ((g[g.resultName] = v.v), (g.resultName = void 0)),
        (g.sent = v.v),
        (g.next = v.n)
      try {
        return d.call(this, g)
      } finally {
        ;(v.p = g.prev), (v.n = g.next)
      }
    }
  }
  return (da = function () {
    return {
      wrap: function (h, v, m, S) {
        return n.w(s(h), v, m, S && S.reverse())
      },
      isGeneratorFunction: l,
      mark: n.m,
      awrap: function (h, v) {
        return new lb(h, v)
      },
      AsyncIterator: xc,
      async: function (h, v, m, S, b) {
        return (l(v) ? ob : ew)(s(h), v, m, S, b)
      },
      keys: tw,
      values: I0,
    }
  })()
}
function W0(n, r, i, l, u, s, d) {
  try {
    var g = n[s](d),
      h = g.value
  } catch (v) {
    return void i(v)
  }
  g.done ? r(h) : Promise.resolve(h).then(l, u)
}
function Go(n) {
  return function () {
    var r = this,
      i = arguments
    return new Promise(function (l, u) {
      var s = n.apply(r, i)
      function d(h) {
        W0(s, l, u, d, g, 'next', h)
      }
      function g(h) {
        W0(s, l, u, d, g, 'throw', h)
      }
      d(void 0)
    })
  }
}
const nw = (n, r, i) => (i !== void 0 ? i : `${n}-${r}`)
function $c(n, r) {
  var i = Object.assign({}, n)
  return (
    Array.isArray(r) &&
      r.forEach(function (l) {
        delete i[l]
      }),
    i
  )
}
const aw = function (n) {
    if (!n) return !1
    if (n instanceof Element) {
      if (n.offsetParent) return !0
      if (n.getBBox) {
        var r = n.getBBox(),
          i = r.width,
          l = r.height
        if (i || l) return !0
      }
      if (n.getBoundingClientRect) {
        var u = n.getBoundingClientRect(),
          s = u.width,
          d = u.height
        if (s || d) return !0
      }
    }
    return !1
  },
  ub = (n) => {
    const r = ze.useContext(pl)
    return ze.useMemo(
      () =>
        n
          ? typeof n == 'string'
            ? (n ?? r)
            : typeof n == 'function'
              ? n(r)
              : r
          : r,
      [n, r]
    )
  },
  rw = (n) => {
    const { componentCls: r } = n
    return {
      [r]: {
        '&-block': { display: 'flex', width: '100%' },
        '&-vertical': { flexDirection: 'column' },
      },
    }
  },
  iw = (n) => {
    const { componentCls: r, antCls: i } = n
    return {
      [r]: {
        display: 'inline-flex',
        '&-rtl': { direction: 'rtl' },
        '&-vertical': { flexDirection: 'column' },
        '&-align': {
          flexDirection: 'column',
          '&-center': { alignItems: 'center' },
          '&-start': { alignItems: 'flex-start' },
          '&-end': { alignItems: 'flex-end' },
          '&-baseline': { alignItems: 'baseline' },
        },
        [`${r}-item:empty`]: { display: 'none' },
        [`${r}-item > ${i}-badge-not-a-wrapper:only-child`]: {
          display: 'block',
        },
      },
    }
  },
  lw = (n) => {
    const { componentCls: r } = n
    return {
      [r]: {
        '&-gap-row-small': { rowGap: n.spaceGapSmallSize },
        '&-gap-row-middle': { rowGap: n.spaceGapMiddleSize },
        '&-gap-row-large': { rowGap: n.spaceGapLargeSize },
        '&-gap-col-small': { columnGap: n.spaceGapSmallSize },
        '&-gap-col-middle': { columnGap: n.spaceGapMiddleSize },
        '&-gap-col-large': { columnGap: n.spaceGapLargeSize },
      },
    }
  },
  cb = Ur(
    'Space',
    (n) => {
      const r = La(n, {
        spaceGapSmallSize: n.paddingXS,
        spaceGapMiddleSize: n.padding,
        spaceGapLargeSize: n.paddingLG,
      })
      return [iw(r), lw(r), rw(r)]
    },
    () => ({}),
    { resetStyle: !1 }
  )
var sb = function (n, r) {
  var i = {}
  for (var l in n)
    Object.prototype.hasOwnProperty.call(n, l) &&
      r.indexOf(l) < 0 &&
      (i[l] = n[l])
  if (n != null && typeof Object.getOwnPropertySymbols == 'function')
    for (var u = 0, l = Object.getOwnPropertySymbols(n); u < l.length; u++)
      r.indexOf(l[u]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(n, l[u]) &&
        (i[l[u]] = n[l[u]])
  return i
}
const Nc = p.createContext(null),
  ow = (n, r) => {
    const i = p.useContext(Nc),
      l = p.useMemo(() => {
        if (!i) return ''
        const { compactDirection: u, isFirstItem: s, isLastItem: d } = i,
          g = u === 'vertical' ? '-vertical-' : '-'
        return $e(`${n}-compact${g}item`, {
          [`${n}-compact${g}first-item`]: s,
          [`${n}-compact${g}last-item`]: d,
          [`${n}-compact${g}item-rtl`]: r === 'rtl',
        })
      }, [n, r, i])
    return {
      compactSize: i == null ? void 0 : i.compactSize,
      compactDirection: i == null ? void 0 : i.compactDirection,
      compactItemClassnames: l,
    }
  },
  uw = (n) => {
    const { children: r } = n
    return p.createElement(Nc.Provider, { value: null }, r)
  },
  cw = (n) => {
    const { children: r } = n,
      i = sb(n, ['children'])
    return p.createElement(Nc.Provider, { value: p.useMemo(() => i, [i]) }, r)
  },
  sw = (n) => {
    const { getPrefixCls: r, direction: i } = p.useContext(Nn),
      {
        size: l,
        direction: u,
        block: s,
        prefixCls: d,
        className: g,
        rootClassName: h,
        children: v,
      } = n,
      m = sb(n, [
        'size',
        'direction',
        'block',
        'prefixCls',
        'className',
        'rootClassName',
        'children',
      ]),
      S = ub((N) => l ?? N),
      b = r('space-compact', d),
      [w, x] = cb(b),
      O = $e(
        b,
        x,
        {
          [`${b}-rtl`]: i === 'rtl',
          [`${b}-block`]: s,
          [`${b}-vertical`]: u === 'vertical',
        },
        g,
        h
      ),
      C = p.useContext(Nc),
      A = ur(v),
      R = p.useMemo(
        () =>
          A.map((N, H) => {
            const M = (N == null ? void 0 : N.key) || `${b}-item-${H}`
            return p.createElement(
              cw,
              {
                key: M,
                compactSize: S,
                compactDirection: u,
                isFirstItem:
                  H === 0 && (!C || (C == null ? void 0 : C.isFirstItem)),
                isLastItem:
                  H === A.length - 1 &&
                  (!C || (C == null ? void 0 : C.isLastItem)),
              },
              N
            )
          }),
        [l, A, C]
      )
    return A.length === 0
      ? null
      : w(p.createElement('div', Object.assign({ className: O }, m), R))
  }
var fw = {
    icon: {
      tag: 'svg',
      attrs: { viewBox: '64 64 896 896', focusable: 'false' },
      children: [
        {
          tag: 'path',
          attrs: {
            d: 'M765.7 486.8L314.9 134.7A7.97 7.97 0 00302 141v77.3c0 4.9 2.3 9.6 6.1 12.6l360 281.1-360 281.1c-3.9 3-6.1 7.7-6.1 12.6V883c0 6.7 7.7 10.4 12.9 6.3l450.8-352.1a31.96 31.96 0 000-50.4z',
          },
        },
      ],
    },
    name: 'right',
    theme: 'outlined',
  },
  dw = function (r, i) {
    return p.createElement(ga, Dt({}, r, { ref: i, icon: fw }))
  },
  J0 = p.forwardRef(dw)
const vw = (n) => ({ animationDuration: n, animationFillMode: 'both' }),
  gw = (n) => ({ animationDuration: n, animationFillMode: 'both' }),
  hw = (n, r, i, l, u = !1) => {
    const s = u ? '&' : ''
    return {
      [`
      ${s}${n}-enter,
      ${s}${n}-appear
    `]: Object.assign(Object.assign({}, vw(l)), {
        animationPlayState: 'paused',
      }),
      [`${s}${n}-leave`]: Object.assign(Object.assign({}, gw(l)), {
        animationPlayState: 'paused',
      }),
      [`
      ${s}${n}-enter${n}-enter-active,
      ${s}${n}-appear${n}-appear-active
    `]: { animationName: r, animationPlayState: 'running' },
      [`${s}${n}-leave${n}-leave-active`]: {
        animationName: i,
        animationPlayState: 'running',
        pointerEvents: 'none',
      },
    }
  },
  mw = new va('antZoomIn', {
    '0%': { transform: 'scale(0.2)', opacity: 0 },
    '100%': { transform: 'scale(1)', opacity: 1 },
  }),
  pw = new va('antZoomOut', {
    '0%': { transform: 'scale(1)' },
    '100%': { transform: 'scale(0.2)', opacity: 0 },
  }),
  ep = new va('antZoomBigIn', {
    '0%': { transform: 'scale(0.8)', opacity: 0 },
    '100%': { transform: 'scale(1)', opacity: 1 },
  }),
  tp = new va('antZoomBigOut', {
    '0%': { transform: 'scale(1)' },
    '100%': { transform: 'scale(0.8)', opacity: 0 },
  }),
  yw = new va('antZoomUpIn', {
    '0%': { transform: 'scale(0.8)', transformOrigin: '50% 0%', opacity: 0 },
    '100%': { transform: 'scale(1)', transformOrigin: '50% 0%' },
  }),
  bw = new va('antZoomUpOut', {
    '0%': { transform: 'scale(1)', transformOrigin: '50% 0%' },
    '100%': { transform: 'scale(0.8)', transformOrigin: '50% 0%', opacity: 0 },
  }),
  Sw = new va('antZoomLeftIn', {
    '0%': { transform: 'scale(0.8)', transformOrigin: '0% 50%', opacity: 0 },
    '100%': { transform: 'scale(1)', transformOrigin: '0% 50%' },
  }),
  Cw = new va('antZoomLeftOut', {
    '0%': { transform: 'scale(1)', transformOrigin: '0% 50%' },
    '100%': { transform: 'scale(0.8)', transformOrigin: '0% 50%', opacity: 0 },
  }),
  Ew = new va('antZoomRightIn', {
    '0%': { transform: 'scale(0.8)', transformOrigin: '100% 50%', opacity: 0 },
    '100%': { transform: 'scale(1)', transformOrigin: '100% 50%' },
  }),
  xw = new va('antZoomRightOut', {
    '0%': { transform: 'scale(1)', transformOrigin: '100% 50%' },
    '100%': {
      transform: 'scale(0.8)',
      transformOrigin: '100% 50%',
      opacity: 0,
    },
  }),
  ww = new va('antZoomDownIn', {
    '0%': { transform: 'scale(0.8)', transformOrigin: '50% 100%', opacity: 0 },
    '100%': { transform: 'scale(1)', transformOrigin: '50% 100%' },
  }),
  Ow = new va('antZoomDownOut', {
    '0%': { transform: 'scale(1)', transformOrigin: '50% 100%' },
    '100%': {
      transform: 'scale(0.8)',
      transformOrigin: '50% 100%',
      opacity: 0,
    },
  }),
  Tw = {
    zoom: { inKeyframes: mw, outKeyframes: pw },
    'zoom-big': { inKeyframes: ep, outKeyframes: tp },
    'zoom-big-fast': { inKeyframes: ep, outKeyframes: tp },
    'zoom-left': { inKeyframes: Sw, outKeyframes: Cw },
    'zoom-right': { inKeyframes: Ew, outKeyframes: xw },
    'zoom-up': { inKeyframes: yw, outKeyframes: bw },
    'zoom-down': { inKeyframes: ww, outKeyframes: Ow },
  },
  Rw = (n, r) => {
    const { antCls: i } = n,
      l = `${i}-${r}`,
      { inKeyframes: u, outKeyframes: s } = Tw[r]
    return [
      hw(l, u, s, n.motionDurationFast),
      {
        [`
        ${l}-enter,
        ${l}-appear
      `]: {
          transform: 'scale(0)',
          opacity: 0,
          animationTimingFunction: n.motionEaseOutCirc,
          '&-prepare': { transform: 'none' },
        },
        [`${l}-leave`]: { animationTimingFunction: n.motionEaseInOutCirc },
      },
    ]
  }
function Aw(n, r, i) {
  const { focusElCls: l, focus: u, borderElCls: s } = i,
    d = s ? '> *' : '',
    g = ['hover', u ? 'focus' : null, 'active']
      .filter(Boolean)
      .map((h) => `&:${h} ${d}`)
      .join(',')
  return {
    [`&-item:not(${r}-last-item)`]: {
      marginInlineEnd: n.calc(n.lineWidth).mul(-1).equal(),
    },
    '&-item': Object.assign(
      Object.assign(
        { [g]: { zIndex: 2 } },
        l ? { [`&${l}`]: { zIndex: 2 } } : {}
      ),
      { [`&[disabled] ${d}`]: { zIndex: 0 } }
    ),
  }
}
function Mw(n, r, i) {
  const { borderElCls: l } = i,
    u = l ? `> ${l}` : ''
  return {
    [`&-item:not(${r}-first-item):not(${r}-last-item) ${u}`]: {
      borderRadius: 0,
    },
    [`&-item:not(${r}-last-item)${r}-first-item`]: {
      [`& ${u}, &${n}-sm ${u}, &${n}-lg ${u}`]: {
        borderStartEndRadius: 0,
        borderEndEndRadius: 0,
      },
    },
    [`&-item:not(${r}-first-item)${r}-last-item`]: {
      [`& ${u}, &${n}-sm ${u}, &${n}-lg ${u}`]: {
        borderStartStartRadius: 0,
        borderEndStartRadius: 0,
      },
    },
  }
}
function _w(n, r = { focus: !0 }) {
  const { componentCls: i } = n,
    l = `${i}-compact`
  return { [l]: Object.assign(Object.assign({}, Aw(n, l, r)), Mw(i, l, r)) }
}
var fb = p.createContext(null),
  np = []
function zw(n, r) {
  var i = p.useState(function () {
      if (!$n()) return null
      var x = document.createElement('div')
      return x
    }),
    l = se(i, 1),
    u = l[0],
    s = p.useRef(!1),
    d = p.useContext(fb),
    g = p.useState(np),
    h = se(g, 2),
    v = h[0],
    m = h[1],
    S =
      d ||
      (s.current
        ? void 0
        : function (x) {
            m(function (O) {
              var C = [x].concat(be(O))
              return C
            })
          })
  function b() {
    u.parentElement || document.body.appendChild(u), (s.current = !0)
  }
  function w() {
    var x
    ;(x = u.parentElement) === null || x === void 0 || x.removeChild(u),
      (s.current = !1)
  }
  return (
    jt(
      function () {
        return n ? (d ? d(b) : b()) : w(), w
      },
      [n]
    ),
    jt(
      function () {
        v.length &&
          (v.forEach(function (x) {
            return x()
          }),
          m(np))
      },
      [v]
    ),
    [u, S]
  )
}
function $w(n) {
  var r = 'rc-scrollbar-measure-'.concat(
      Math.random().toString(36).substring(7)
    ),
    i = document.createElement('div')
  i.id = r
  var l = i.style
  ;(l.position = 'absolute'),
    (l.left = '0'),
    (l.top = '0'),
    (l.width = '100px'),
    (l.height = '100px'),
    (l.overflow = 'scroll')
  var u, s
  if (n) {
    var d = getComputedStyle(n)
    ;(l.scrollbarColor = d.scrollbarColor),
      (l.scrollbarWidth = d.scrollbarWidth)
    var g = getComputedStyle(n, '::-webkit-scrollbar'),
      h = parseInt(g.width, 10),
      v = parseInt(g.height, 10)
    try {
      var m = h ? 'width: '.concat(g.width, ';') : '',
        S = v ? 'height: '.concat(g.height, ';') : ''
      or(
        `
#`
          .concat(
            r,
            `::-webkit-scrollbar {
`
          )
          .concat(
            m,
            `
`
          )
          .concat(
            S,
            `
}`
          ),
        r
      )
    } catch (x) {
      console.error(x), (u = h), (s = v)
    }
  }
  document.body.appendChild(i)
  var b = n && u && !isNaN(u) ? u : i.offsetWidth - i.clientWidth,
    w = n && s && !isNaN(s) ? s : i.offsetHeight - i.clientHeight
  return document.body.removeChild(i), zo(r), { width: b, height: w }
}
function Nw(n) {
  return typeof document > 'u' || !n || !(n instanceof Element)
    ? { width: 0, height: 0 }
    : $w(n)
}
function jw() {
  return (
    document.body.scrollHeight >
      (window.innerHeight || document.documentElement.clientHeight) &&
    window.innerWidth > document.body.offsetWidth
  )
}
var Dw = 'rc-util-locker-'.concat(Date.now()),
  ap = 0
function Hw(n) {
  var r = !!n,
    i = p.useState(function () {
      return (ap += 1), ''.concat(Dw, '_').concat(ap)
    }),
    l = se(i, 1),
    u = l[0]
  jt(
    function () {
      if (r) {
        var s = Nw(document.body).width,
          d = jw()
        or(
          `
html body {
  overflow-y: hidden;
  `.concat(
            d ? 'width: calc(100% - '.concat(s, 'px);') : '',
            `
}`
          ),
          u
        )
      } else zo(u)
      return function () {
        zo(u)
      }
    },
    [r, u]
  )
}
var Bw = !1
function Lw(n) {
  return Bw
}
var rp = function (r) {
    return r === !1
      ? !1
      : !$n() || !r
        ? null
        : typeof r == 'string'
          ? document.querySelector(r)
          : typeof r == 'function'
            ? r()
            : r
  },
  db = p.forwardRef(function (n, r) {
    var i = n.open,
      l = n.autoLock,
      u = n.getContainer
    n.debug
    var s = n.autoDestroy,
      d = s === void 0 ? !0 : s,
      g = n.children,
      h = p.useState(i),
      v = se(h, 2),
      m = v[0],
      S = v[1],
      b = m || i
    p.useEffect(
      function () {
        ;(d || i) && S(i)
      },
      [i, d]
    )
    var w = p.useState(function () {
        return rp(u)
      }),
      x = se(w, 2),
      O = x[0],
      C = x[1]
    p.useEffect(function () {
      var te = rp(u)
      C(te ?? null)
    })
    var A = zw(b && !O),
      R = se(A, 2),
      N = R[0],
      H = R[1],
      M = O ?? N
    Hw(l && i && $n() && (M === N || M === document.body))
    var j = null
    if (g && Rc(g) && r) {
      var _ = g
      j = _.ref
    }
    var G = ov(j, r)
    if (!b || !$n() || O === void 0) return null
    var P = M === !1 || Lw(),
      Y = g
    return (
      r && (Y = p.cloneElement(g, { ref: G })),
      p.createElement(fb.Provider, { value: H }, P ? Y : Qp.createPortal(Y, M))
    )
  })
function Vw() {
  var n = K({}, Oc)
  return n.useId
}
var ip = 0,
  lp = Vw()
const vb = lp
  ? function (r) {
      var i = lp()
      return r || i
    }
  : function (r) {
      var i = p.useState('ssr-id'),
        l = se(i, 2),
        u = l[0],
        s = l[1]
      return (
        p.useEffect(function () {
          var d = ip
          ;(ip += 1), s('rc_unique_'.concat(d))
        }, []),
        r || u
      )
    }
var fi = 'RC_FORM_INTERNAL_HOOKS',
  yt = function () {
    In(
      !1,
      'Can not find FormContext. Please make sure you wrap Field under Form.'
    )
  },
  yl = p.createContext({
    getFieldValue: yt,
    getFieldsValue: yt,
    getFieldError: yt,
    getFieldWarning: yt,
    getFieldsError: yt,
    isFieldsTouched: yt,
    isFieldTouched: yt,
    isFieldValidating: yt,
    isFieldsValidating: yt,
    resetFields: yt,
    setFields: yt,
    setFieldValue: yt,
    setFieldsValue: yt,
    validateFields: yt,
    submit: yt,
    getInternalHooks: function () {
      return (
        yt(),
        {
          dispatch: yt,
          initEntityValue: yt,
          registerField: yt,
          useSubscribe: yt,
          setInitialValues: yt,
          destroyForm: yt,
          setCallbacks: yt,
          registerWatch: yt,
          getFields: yt,
          setValidateMessages: yt,
          setPreserve: yt,
          getInitialValue: yt,
        }
      )
    },
  }),
  wc = p.createContext(null)
function Xd(n) {
  return n == null ? [] : Array.isArray(n) ? n : [n]
}
function Uw(n) {
  return n && !!n._init
}
function Yd() {
  return {
    default: 'Validation error on field %s',
    required: '%s is required',
    enum: '%s must be one of %s',
    whitespace: '%s cannot be empty',
    date: {
      format: '%s date %s is invalid for format %s',
      parse: '%s date could not be parsed, %s is invalid ',
      invalid: '%s date %s is invalid',
    },
    types: {
      string: '%s is not a %s',
      method: '%s is not a %s (function)',
      array: '%s is not an %s',
      object: '%s is not an %s',
      number: '%s is not a %s',
      date: '%s is not a %s',
      boolean: '%s is not a %s',
      integer: '%s is not an %s',
      float: '%s is not a %s',
      regexp: '%s is not a valid %s',
      email: '%s is not a valid %s',
      url: '%s is not a valid %s',
      hex: '%s is not a valid %s',
    },
    string: {
      len: '%s must be exactly %s characters',
      min: '%s must be at least %s characters',
      max: '%s cannot be longer than %s characters',
      range: '%s must be between %s and %s characters',
    },
    number: {
      len: '%s must equal %s',
      min: '%s cannot be less than %s',
      max: '%s cannot be greater than %s',
      range: '%s must be between %s and %s',
    },
    array: {
      len: '%s must be exactly %s in length',
      min: '%s cannot be less than %s in length',
      max: '%s cannot be greater than %s in length',
      range: '%s must be between %s and %s in length',
    },
    pattern: { mismatch: '%s value %s does not match pattern %s' },
    clone: function () {
      var r = JSON.parse(JSON.stringify(this))
      return (r.clone = this.clone), r
    },
  }
}
var kd = Yd()
function Fw(n) {
  try {
    return Function.toString.call(n).indexOf('[native code]') !== -1
  } catch {
    return typeof n == 'function'
  }
}
function qw(n, r, i) {
  if (cv()) return Reflect.construct.apply(null, arguments)
  var l = [null]
  l.push.apply(l, r)
  var u = new (n.bind.apply(n, l))()
  return i && Ro(u, i.prototype), u
}
function Qd(n) {
  var r = typeof Map == 'function' ? new Map() : void 0
  return (
    (Qd = function (l) {
      if (l === null || !Fw(l)) return l
      if (typeof l != 'function')
        throw new TypeError(
          'Super expression must either be null or a function'
        )
      if (r !== void 0) {
        if (r.has(l)) return r.get(l)
        r.set(l, u)
      }
      function u() {
        return qw(l, arguments, Ao(this).constructor)
      }
      return (
        (u.prototype = Object.create(l.prototype, {
          constructor: {
            value: u,
            enumerable: !1,
            writable: !0,
            configurable: !0,
          },
        })),
        Ro(u, l)
      )
    }),
    Qd(n)
  )
}
var Gw = /%[sdj%]/g,
  Pw = function () {}
function Zd(n) {
  if (!n || !n.length) return null
  var r = {}
  return (
    n.forEach(function (i) {
      var l = i.field
      ;(r[l] = r[l] || []), r[l].push(i)
    }),
    r
  )
}
function Kn(n) {
  for (
    var r = arguments.length, i = new Array(r > 1 ? r - 1 : 0), l = 1;
    l < r;
    l++
  )
    i[l - 1] = arguments[l]
  var u = 0,
    s = i.length
  if (typeof n == 'function') return n.apply(null, i)
  if (typeof n == 'string') {
    var d = n.replace(Gw, function (g) {
      if (g === '%%') return '%'
      if (u >= s) return g
      switch (g) {
        case '%s':
          return String(i[u++])
        case '%d':
          return Number(i[u++])
        case '%j':
          try {
            return JSON.stringify(i[u++])
          } catch {
            return '[Circular]'
          }
          break
        default:
          return g
      }
    })
    return d
  }
  return n
}
function Xw(n) {
  return (
    n === 'string' ||
    n === 'url' ||
    n === 'hex' ||
    n === 'email' ||
    n === 'date' ||
    n === 'pattern'
  )
}
function tn(n, r) {
  return !!(
    n == null ||
    (r === 'array' && Array.isArray(n) && !n.length) ||
    (Xw(r) && typeof n == 'string' && !n)
  )
}
function Yw(n, r, i) {
  var l = [],
    u = 0,
    s = n.length
  function d(g) {
    l.push.apply(l, be(g || [])), u++, u === s && i(l)
  }
  n.forEach(function (g) {
    r(g, d)
  })
}
function op(n, r, i) {
  var l = 0,
    u = n.length
  function s(d) {
    if (d && d.length) {
      i(d)
      return
    }
    var g = l
    ;(l = l + 1), g < u ? r(n[g], s) : i([])
  }
  s([])
}
function kw(n) {
  var r = []
  return (
    Object.keys(n).forEach(function (i) {
      r.push.apply(r, be(n[i] || []))
    }),
    r
  )
}
var up = (function (n) {
  vi(i, n)
  var r = gi(i)
  function i(l, u) {
    var s
    return (
      bn(this, i),
      (s = r.call(this, 'Async Validation Error')),
      V(Fe(s), 'errors', void 0),
      V(Fe(s), 'fields', void 0),
      (s.errors = l),
      (s.fields = u),
      s
    )
  }
  return Sn(i)
})(Qd(Error))
function Qw(n, r, i, l, u) {
  if (r.first) {
    var s = new Promise(function (b, w) {
      var x = function (A) {
          return l(A), A.length ? w(new up(A, Zd(A))) : b(u)
        },
        O = kw(n)
      op(O, i, x)
    })
    return (
      s.catch(function (b) {
        return b
      }),
      s
    )
  }
  var d = r.firstFields === !0 ? Object.keys(n) : r.firstFields || [],
    g = Object.keys(n),
    h = g.length,
    v = 0,
    m = [],
    S = new Promise(function (b, w) {
      var x = function (C) {
        if ((m.push.apply(m, C), v++, v === h))
          return l(m), m.length ? w(new up(m, Zd(m))) : b(u)
      }
      g.length || (l(m), b(u)),
        g.forEach(function (O) {
          var C = n[O]
          d.indexOf(O) !== -1 ? op(C, i, x) : Yw(C, i, x)
        })
    })
  return (
    S.catch(function (b) {
      return b
    }),
    S
  )
}
function Zw(n) {
  return !!(n && n.message !== void 0)
}
function Kw(n, r) {
  for (var i = n, l = 0; l < r.length; l++) {
    if (i == null) return i
    i = i[r[l]]
  }
  return i
}
function cp(n, r) {
  return function (i) {
    var l
    return (
      n.fullFields
        ? (l = Kw(r, n.fullFields))
        : (l = r[i.field || n.fullField]),
      Zw(i)
        ? ((i.field = i.field || n.fullField), (i.fieldValue = l), i)
        : {
            message: typeof i == 'function' ? i() : i,
            fieldValue: l,
            field: i.field || n.fullField,
          }
    )
  }
}
function sp(n, r) {
  if (r) {
    for (var i in r)
      if (r.hasOwnProperty(i)) {
        var l = r[i]
        Ne(l) === 'object' && Ne(n[i]) === 'object'
          ? (n[i] = K(K({}, n[i]), l))
          : (n[i] = l)
      }
  }
  return n
}
var nl = 'enum',
  Iw = function (r, i, l, u, s) {
    ;(r[nl] = Array.isArray(r[nl]) ? r[nl] : []),
      r[nl].indexOf(i) === -1 &&
        u.push(Kn(s.messages[nl], r.fullField, r[nl].join(', ')))
  },
  Ww = function (r, i, l, u, s) {
    if (r.pattern) {
      if (r.pattern instanceof RegExp)
        (r.pattern.lastIndex = 0),
          r.pattern.test(i) ||
            u.push(Kn(s.messages.pattern.mismatch, r.fullField, i, r.pattern))
      else if (typeof r.pattern == 'string') {
        var d = new RegExp(r.pattern)
        d.test(i) ||
          u.push(Kn(s.messages.pattern.mismatch, r.fullField, i, r.pattern))
      }
    }
  },
  Jw = function (r, i, l, u, s) {
    var d = typeof r.len == 'number',
      g = typeof r.min == 'number',
      h = typeof r.max == 'number',
      v = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g,
      m = i,
      S = null,
      b = typeof i == 'number',
      w = typeof i == 'string',
      x = Array.isArray(i)
    if ((b ? (S = 'number') : w ? (S = 'string') : x && (S = 'array'), !S))
      return !1
    x && (m = i.length),
      w && (m = i.replace(v, '_').length),
      d
        ? m !== r.len && u.push(Kn(s.messages[S].len, r.fullField, r.len))
        : g && !h && m < r.min
          ? u.push(Kn(s.messages[S].min, r.fullField, r.min))
          : h && !g && m > r.max
            ? u.push(Kn(s.messages[S].max, r.fullField, r.max))
            : g &&
              h &&
              (m < r.min || m > r.max) &&
              u.push(Kn(s.messages[S].range, r.fullField, r.min, r.max))
  },
  gb = function (r, i, l, u, s, d) {
    r.required &&
      (!l.hasOwnProperty(r.field) || tn(i, d || r.type)) &&
      u.push(Kn(s.messages.required, r.fullField))
  },
  rc
const eO = function () {
  if (rc) return rc
  var n = '[a-fA-F\\d:]',
    r = function (j) {
      return j && j.includeBoundaries
        ? '(?:(?<=\\s|^)(?='.concat(n, ')|(?<=').concat(n, ')(?=\\s|$))')
        : ''
    },
    i =
      '(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}',
    l = '[a-fA-F\\d]{1,4}',
    u = [
      '(?:'.concat(l, ':){7}(?:').concat(l, '|:)'),
      '(?:'.concat(l, ':){6}(?:').concat(i, '|:').concat(l, '|:)'),
      '(?:'.concat(l, ':){5}(?::').concat(i, '|(?::').concat(l, '){1,2}|:)'),
      '(?:'
        .concat(l, ':){4}(?:(?::')
        .concat(l, '){0,1}:')
        .concat(i, '|(?::')
        .concat(l, '){1,3}|:)'),
      '(?:'
        .concat(l, ':){3}(?:(?::')
        .concat(l, '){0,2}:')
        .concat(i, '|(?::')
        .concat(l, '){1,4}|:)'),
      '(?:'
        .concat(l, ':){2}(?:(?::')
        .concat(l, '){0,3}:')
        .concat(i, '|(?::')
        .concat(l, '){1,5}|:)'),
      '(?:'
        .concat(l, ':){1}(?:(?::')
        .concat(l, '){0,4}:')
        .concat(i, '|(?::')
        .concat(l, '){1,6}|:)'),
      '(?::(?:(?::'
        .concat(l, '){0,5}:')
        .concat(i, '|(?::')
        .concat(l, '){1,7}|:))'),
    ],
    s = '(?:%[0-9a-zA-Z]{1,})?',
    d = '(?:'.concat(u.join('|'), ')').concat(s),
    g = new RegExp('(?:^'.concat(i, '$)|(?:^').concat(d, '$)')),
    h = new RegExp('^'.concat(i, '$')),
    v = new RegExp('^'.concat(d, '$')),
    m = function (j) {
      return j && j.exact
        ? g
        : new RegExp(
            '(?:'
              .concat(r(j))
              .concat(i)
              .concat(r(j), ')|(?:')
              .concat(r(j))
              .concat(d)
              .concat(r(j), ')'),
            'g'
          )
    }
  ;(m.v4 = function (M) {
    return M && M.exact
      ? h
      : new RegExp(''.concat(r(M)).concat(i).concat(r(M)), 'g')
  }),
    (m.v6 = function (M) {
      return M && M.exact
        ? v
        : new RegExp(''.concat(r(M)).concat(d).concat(r(M)), 'g')
    })
  var S = '(?:(?:[a-z]+:)?//)',
    b = '(?:\\S+(?::\\S*)?@)?',
    w = m.v4().source,
    x = m.v6().source,
    O = '(?:(?:[a-z\\u00a1-\\uffff0-9][-_]*)*[a-z\\u00a1-\\uffff0-9]+)',
    C = '(?:\\.(?:[a-z\\u00a1-\\uffff0-9]-*)*[a-z\\u00a1-\\uffff0-9]+)*',
    A = '(?:\\.(?:[a-z\\u00a1-\\uffff]{2,}))',
    R = '(?::\\d{2,5})?',
    N = '(?:[/?#][^\\s"]*)?',
    H = '(?:'
      .concat(S, '|www\\.)')
      .concat(b, '(?:localhost|')
      .concat(w, '|')
      .concat(x, '|')
      .concat(O)
      .concat(C)
      .concat(A, ')')
      .concat(R)
      .concat(N)
  return (rc = new RegExp('(?:^'.concat(H, '$)'), 'i')), rc
}
var fp = {
    email:
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+\.)+[a-zA-Z\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]{2,}))$/,
    hex: /^#?([a-f0-9]{6}|[a-f0-9]{3})$/i,
  },
  Eo = {
    integer: function (r) {
      return Eo.number(r) && parseInt(r, 10) === r
    },
    float: function (r) {
      return Eo.number(r) && !Eo.integer(r)
    },
    array: function (r) {
      return Array.isArray(r)
    },
    regexp: function (r) {
      if (r instanceof RegExp) return !0
      try {
        return !!new RegExp(r)
      } catch {
        return !1
      }
    },
    date: function (r) {
      return (
        typeof r.getTime == 'function' &&
        typeof r.getMonth == 'function' &&
        typeof r.getYear == 'function' &&
        !isNaN(r.getTime())
      )
    },
    number: function (r) {
      return isNaN(r) ? !1 : typeof r == 'number'
    },
    object: function (r) {
      return Ne(r) === 'object' && !Eo.array(r)
    },
    method: function (r) {
      return typeof r == 'function'
    },
    email: function (r) {
      return typeof r == 'string' && r.length <= 320 && !!r.match(fp.email)
    },
    url: function (r) {
      return typeof r == 'string' && r.length <= 2048 && !!r.match(eO())
    },
    hex: function (r) {
      return typeof r == 'string' && !!r.match(fp.hex)
    },
  },
  tO = function (r, i, l, u, s) {
    if (r.required && i === void 0) {
      gb(r, i, l, u, s)
      return
    }
    var d = [
        'integer',
        'float',
        'array',
        'regexp',
        'object',
        'method',
        'email',
        'number',
        'date',
        'url',
        'hex',
      ],
      g = r.type
    d.indexOf(g) > -1
      ? Eo[g](i) || u.push(Kn(s.messages.types[g], r.fullField, r.type))
      : g &&
        Ne(i) !== r.type &&
        u.push(Kn(s.messages.types[g], r.fullField, r.type))
  },
  nO = function (r, i, l, u, s) {
    ;(/^\s+$/.test(i) || i === '') &&
      u.push(Kn(s.messages.whitespace, r.fullField))
  }
const Qe = {
  required: gb,
  whitespace: nO,
  type: tO,
  range: Jw,
  enum: Iw,
  pattern: Ww,
}
var aO = function (r, i, l, u, s) {
    var d = [],
      g = r.required || (!r.required && u.hasOwnProperty(r.field))
    if (g) {
      if (tn(i) && !r.required) return l()
      Qe.required(r, i, u, d, s)
    }
    l(d)
  },
  rO = function (r, i, l, u, s) {
    var d = [],
      g = r.required || (!r.required && u.hasOwnProperty(r.field))
    if (g) {
      if (i == null && !r.required) return l()
      Qe.required(r, i, u, d, s, 'array'),
        i != null && (Qe.type(r, i, u, d, s), Qe.range(r, i, u, d, s))
    }
    l(d)
  },
  iO = function (r, i, l, u, s) {
    var d = [],
      g = r.required || (!r.required && u.hasOwnProperty(r.field))
    if (g) {
      if (tn(i) && !r.required) return l()
      Qe.required(r, i, u, d, s), i !== void 0 && Qe.type(r, i, u, d, s)
    }
    l(d)
  },
  lO = function (r, i, l, u, s) {
    var d = [],
      g = r.required || (!r.required && u.hasOwnProperty(r.field))
    if (g) {
      if (tn(i, 'date') && !r.required) return l()
      if ((Qe.required(r, i, u, d, s), !tn(i, 'date'))) {
        var h
        i instanceof Date ? (h = i) : (h = new Date(i)),
          Qe.type(r, h, u, d, s),
          h && Qe.range(r, h.getTime(), u, d, s)
      }
    }
    l(d)
  },
  oO = 'enum',
  uO = function (r, i, l, u, s) {
    var d = [],
      g = r.required || (!r.required && u.hasOwnProperty(r.field))
    if (g) {
      if (tn(i) && !r.required) return l()
      Qe.required(r, i, u, d, s), i !== void 0 && Qe[oO](r, i, u, d, s)
    }
    l(d)
  },
  cO = function (r, i, l, u, s) {
    var d = [],
      g = r.required || (!r.required && u.hasOwnProperty(r.field))
    if (g) {
      if (tn(i) && !r.required) return l()
      Qe.required(r, i, u, d, s),
        i !== void 0 && (Qe.type(r, i, u, d, s), Qe.range(r, i, u, d, s))
    }
    l(d)
  },
  sO = function (r, i, l, u, s) {
    var d = [],
      g = r.required || (!r.required && u.hasOwnProperty(r.field))
    if (g) {
      if (tn(i) && !r.required) return l()
      Qe.required(r, i, u, d, s),
        i !== void 0 && (Qe.type(r, i, u, d, s), Qe.range(r, i, u, d, s))
    }
    l(d)
  },
  fO = function (r, i, l, u, s) {
    var d = [],
      g = r.required || (!r.required && u.hasOwnProperty(r.field))
    if (g) {
      if (tn(i) && !r.required) return l()
      Qe.required(r, i, u, d, s), i !== void 0 && Qe.type(r, i, u, d, s)
    }
    l(d)
  },
  dO = function (r, i, l, u, s) {
    var d = [],
      g = r.required || (!r.required && u.hasOwnProperty(r.field))
    if (g) {
      if ((i === '' && (i = void 0), tn(i) && !r.required)) return l()
      Qe.required(r, i, u, d, s),
        i !== void 0 && (Qe.type(r, i, u, d, s), Qe.range(r, i, u, d, s))
    }
    l(d)
  },
  vO = function (r, i, l, u, s) {
    var d = [],
      g = r.required || (!r.required && u.hasOwnProperty(r.field))
    if (g) {
      if (tn(i) && !r.required) return l()
      Qe.required(r, i, u, d, s), i !== void 0 && Qe.type(r, i, u, d, s)
    }
    l(d)
  },
  gO = function (r, i, l, u, s) {
    var d = [],
      g = r.required || (!r.required && u.hasOwnProperty(r.field))
    if (g) {
      if (tn(i, 'string') && !r.required) return l()
      Qe.required(r, i, u, d, s), tn(i, 'string') || Qe.pattern(r, i, u, d, s)
    }
    l(d)
  },
  hO = function (r, i, l, u, s) {
    var d = [],
      g = r.required || (!r.required && u.hasOwnProperty(r.field))
    if (g) {
      if (tn(i) && !r.required) return l()
      Qe.required(r, i, u, d, s), tn(i) || Qe.type(r, i, u, d, s)
    }
    l(d)
  },
  mO = function (r, i, l, u, s) {
    var d = [],
      g = Array.isArray(i) ? 'array' : Ne(i)
    Qe.required(r, i, u, d, s, g), l(d)
  },
  pO = function (r, i, l, u, s) {
    var d = [],
      g = r.required || (!r.required && u.hasOwnProperty(r.field))
    if (g) {
      if (tn(i, 'string') && !r.required) return l()
      Qe.required(r, i, u, d, s, 'string'),
        tn(i, 'string') ||
          (Qe.type(r, i, u, d, s),
          Qe.range(r, i, u, d, s),
          Qe.pattern(r, i, u, d, s),
          r.whitespace === !0 && Qe.whitespace(r, i, u, d, s))
    }
    l(d)
  },
  Wf = function (r, i, l, u, s) {
    var d = r.type,
      g = [],
      h = r.required || (!r.required && u.hasOwnProperty(r.field))
    if (h) {
      if (tn(i, d) && !r.required) return l()
      Qe.required(r, i, u, g, s, d), tn(i, d) || Qe.type(r, i, u, g, s)
    }
    l(g)
  }
const Oo = {
  string: pO,
  method: fO,
  number: dO,
  boolean: iO,
  regexp: hO,
  integer: sO,
  float: cO,
  array: rO,
  object: vO,
  enum: uO,
  pattern: gO,
  date: lO,
  url: Wf,
  hex: Wf,
  email: Wf,
  required: mO,
  any: aO,
}
var Po = (function () {
  function n(r) {
    bn(this, n),
      V(this, 'rules', null),
      V(this, '_messages', kd),
      this.define(r)
  }
  return (
    Sn(n, [
      {
        key: 'define',
        value: function (i) {
          var l = this
          if (!i) throw new Error('Cannot configure a schema with no rules')
          if (Ne(i) !== 'object' || Array.isArray(i))
            throw new Error('Rules must be an object')
          ;(this.rules = {}),
            Object.keys(i).forEach(function (u) {
              var s = i[u]
              l.rules[u] = Array.isArray(s) ? s : [s]
            })
        },
      },
      {
        key: 'messages',
        value: function (i) {
          return i && (this._messages = sp(Yd(), i)), this._messages
        },
      },
      {
        key: 'validate',
        value: function (i) {
          var l = this,
            u =
              arguments.length > 1 && arguments[1] !== void 0
                ? arguments[1]
                : {},
            s =
              arguments.length > 2 && arguments[2] !== void 0
                ? arguments[2]
                : function () {},
            d = i,
            g = u,
            h = s
          if (
            (typeof g == 'function' && ((h = g), (g = {})),
            !this.rules || Object.keys(this.rules).length === 0)
          )
            return h && h(null, d), Promise.resolve(d)
          function v(x) {
            var O = [],
              C = {}
            function A(N) {
              if (Array.isArray(N)) {
                var H
                O = (H = O).concat.apply(H, be(N))
              } else O.push(N)
            }
            for (var R = 0; R < x.length; R++) A(x[R])
            O.length ? ((C = Zd(O)), h(O, C)) : h(null, d)
          }
          if (g.messages) {
            var m = this.messages()
            m === kd && (m = Yd()), sp(m, g.messages), (g.messages = m)
          } else g.messages = this.messages()
          var S = {},
            b = g.keys || Object.keys(this.rules)
          b.forEach(function (x) {
            var O = l.rules[x],
              C = d[x]
            O.forEach(function (A) {
              var R = A
              typeof R.transform == 'function' &&
                (d === i && (d = K({}, d)),
                (C = d[x] = R.transform(C)),
                C != null &&
                  (R.type = R.type || (Array.isArray(C) ? 'array' : Ne(C)))),
                typeof R == 'function'
                  ? (R = { validator: R })
                  : (R = K({}, R)),
                (R.validator = l.getValidationMethod(R)),
                R.validator &&
                  ((R.field = x),
                  (R.fullField = R.fullField || x),
                  (R.type = l.getType(R)),
                  (S[x] = S[x] || []),
                  S[x].push({ rule: R, value: C, source: d, field: x }))
            })
          })
          var w = {}
          return Qw(
            S,
            g,
            function (x, O) {
              var C = x.rule,
                A =
                  (C.type === 'object' || C.type === 'array') &&
                  (Ne(C.fields) === 'object' || Ne(C.defaultField) === 'object')
              ;(A = A && (C.required || (!C.required && x.value))),
                (C.field = x.field)
              function R(_, G) {
                return K(
                  K({}, G),
                  {},
                  {
                    fullField: ''.concat(C.fullField, '.').concat(_),
                    fullFields: C.fullFields
                      ? [].concat(be(C.fullFields), [_])
                      : [_],
                  }
                )
              }
              function N() {
                var _ =
                    arguments.length > 0 && arguments[0] !== void 0
                      ? arguments[0]
                      : [],
                  G = Array.isArray(_) ? _ : [_]
                !g.suppressWarning &&
                  G.length &&
                  n.warning('async-validator:', G),
                  G.length && C.message !== void 0 && (G = [].concat(C.message))
                var P = G.map(cp(C, d))
                if (g.first && P.length) return (w[C.field] = 1), O(P)
                if (!A) O(P)
                else {
                  if (C.required && !x.value)
                    return (
                      C.message !== void 0
                        ? (P = [].concat(C.message).map(cp(C, d)))
                        : g.error &&
                          (P = [g.error(C, Kn(g.messages.required, C.field))]),
                      O(P)
                    )
                  var Y = {}
                  C.defaultField &&
                    Object.keys(x.value).map(function (ae) {
                      Y[ae] = C.defaultField
                    }),
                    (Y = K(K({}, Y), x.rule.fields))
                  var te = {}
                  Object.keys(Y).forEach(function (ae) {
                    var k = Y[ae],
                      ne = Array.isArray(k) ? k : [k]
                    te[ae] = ne.map(R.bind(null, ae))
                  })
                  var W = new n(te)
                  W.messages(g.messages),
                    x.rule.options &&
                      ((x.rule.options.messages = g.messages),
                      (x.rule.options.error = g.error)),
                    W.validate(x.value, x.rule.options || g, function (ae) {
                      var k = []
                      P && P.length && k.push.apply(k, be(P)),
                        ae && ae.length && k.push.apply(k, be(ae)),
                        O(k.length ? k : null)
                    })
                }
              }
              var H
              if (C.asyncValidator)
                H = C.asyncValidator(C, x.value, N, x.source, g)
              else if (C.validator) {
                try {
                  H = C.validator(C, x.value, N, x.source, g)
                } catch (_) {
                  var M, j
                  ;(M = (j = console).error) === null ||
                    M === void 0 ||
                    M.call(j, _),
                    g.suppressValidatorError ||
                      setTimeout(function () {
                        throw _
                      }, 0),
                    N(_.message)
                }
                H === !0
                  ? N()
                  : H === !1
                    ? N(
                        typeof C.message == 'function'
                          ? C.message(C.fullField || C.field)
                          : C.message ||
                              ''.concat(C.fullField || C.field, ' fails')
                      )
                    : H instanceof Array
                      ? N(H)
                      : H instanceof Error && N(H.message)
              }
              H &&
                H.then &&
                H.then(
                  function () {
                    return N()
                  },
                  function (_) {
                    return N(_)
                  }
                )
            },
            function (x) {
              v(x)
            },
            d
          )
        },
      },
      {
        key: 'getType',
        value: function (i) {
          if (
            (i.type === void 0 &&
              i.pattern instanceof RegExp &&
              (i.type = 'pattern'),
            typeof i.validator != 'function' &&
              i.type &&
              !Oo.hasOwnProperty(i.type))
          )
            throw new Error(Kn('Unknown rule type %s', i.type))
          return i.type || 'string'
        },
      },
      {
        key: 'getValidationMethod',
        value: function (i) {
          if (typeof i.validator == 'function') return i.validator
          var l = Object.keys(i),
            u = l.indexOf('message')
          return (
            u !== -1 && l.splice(u, 1),
            l.length === 1 && l[0] === 'required'
              ? Oo.required
              : Oo[this.getType(i)] || void 0
          )
        },
      },
    ]),
    n
  )
})()
V(Po, 'register', function (r, i) {
  if (typeof i != 'function')
    throw new Error(
      'Cannot register a validator by type, validator is not a function'
    )
  Oo[r] = i
})
V(Po, 'warning', Pw)
V(Po, 'messages', kd)
V(Po, 'validators', Oo)
var kn = "'${name}' is not a valid ${type}",
  hb = {
    default: "Validation error on field '${name}'",
    required: "'${name}' is required",
    enum: "'${name}' must be one of [${enum}]",
    whitespace: "'${name}' cannot be empty",
    date: {
      format: "'${name}' is invalid for format date",
      parse: "'${name}' could not be parsed as date",
      invalid: "'${name}' is invalid date",
    },
    types: {
      string: kn,
      method: kn,
      array: kn,
      object: kn,
      number: kn,
      date: kn,
      boolean: kn,
      integer: kn,
      float: kn,
      regexp: kn,
      email: kn,
      url: kn,
      hex: kn,
    },
    string: {
      len: "'${name}' must be exactly ${len} characters",
      min: "'${name}' must be at least ${min} characters",
      max: "'${name}' cannot be longer than ${max} characters",
      range: "'${name}' must be between ${min} and ${max} characters",
    },
    number: {
      len: "'${name}' must equal ${len}",
      min: "'${name}' cannot be less than ${min}",
      max: "'${name}' cannot be greater than ${max}",
      range: "'${name}' must be between ${min} and ${max}",
    },
    array: {
      len: "'${name}' must be exactly ${len} in length",
      min: "'${name}' cannot be less than ${min} in length",
      max: "'${name}' cannot be greater than ${max} in length",
      range: "'${name}' must be between ${min} and ${max} in length",
    },
    pattern: { mismatch: "'${name}' does not match pattern ${pattern}" },
  },
  dp = Po
function yO(n, r) {
  return n.replace(/\\?\$\{\w+\}/g, function (i) {
    if (i.startsWith('\\')) return i.slice(1)
    var l = i.slice(2, -1)
    return r[l]
  })
}
var vp = 'CODE_LOGIC_ERROR'
function Kd(n, r, i, l, u) {
  return Id.apply(this, arguments)
}
function Id() {
  return (
    (Id = Go(
      da().mark(function n(r, i, l, u, s) {
        var d, g, h, v, m, S, b, w, x
        return da().wrap(
          function (C) {
            for (;;)
              switch ((C.prev = C.next)) {
                case 0:
                  return (
                    (d = K({}, l)),
                    delete d.ruleIndex,
                    (dp.warning = function () {}),
                    d.validator &&
                      ((g = d.validator),
                      (d.validator = function () {
                        try {
                          return g.apply(void 0, arguments)
                        } catch (A) {
                          return console.error(A), Promise.reject(vp)
                        }
                      })),
                    (h = null),
                    d &&
                      d.type === 'array' &&
                      d.defaultField &&
                      ((h = d.defaultField), delete d.defaultField),
                    (v = new dp(V({}, r, [d]))),
                    (m = ol(hb, u.validateMessages)),
                    v.messages(m),
                    (S = []),
                    (C.prev = 10),
                    (C.next = 13),
                    Promise.resolve(v.validate(V({}, r, i), K({}, u)))
                  )
                case 13:
                  C.next = 18
                  break
                case 15:
                  ;(C.prev = 15),
                    (C.t0 = C.catch(10)),
                    C.t0.errors &&
                      (S = C.t0.errors.map(function (A, R) {
                        var N = A.message,
                          H = N === vp ? m.default : N
                        return p.isValidElement(H)
                          ? p.cloneElement(H, { key: 'error_'.concat(R) })
                          : H
                      }))
                case 18:
                  if (!(!S.length && h)) {
                    C.next = 23
                    break
                  }
                  return (
                    (C.next = 21),
                    Promise.all(
                      i.map(function (A, R) {
                        return Kd(''.concat(r, '.').concat(R), A, h, u, s)
                      })
                    )
                  )
                case 21:
                  return (
                    (b = C.sent),
                    C.abrupt(
                      'return',
                      b.reduce(function (A, R) {
                        return [].concat(be(A), be(R))
                      }, [])
                    )
                  )
                case 23:
                  return (
                    (w = K(
                      K({}, l),
                      {},
                      { name: r, enum: (l.enum || []).join(', ') },
                      s
                    )),
                    (x = S.map(function (A) {
                      return typeof A == 'string' ? yO(A, w) : A
                    })),
                    C.abrupt('return', x)
                  )
                case 26:
                case 'end':
                  return C.stop()
              }
          },
          n,
          null,
          [[10, 15]]
        )
      })
    )),
    Id.apply(this, arguments)
  )
}
function bO(n, r, i, l, u, s) {
  var d = n.join('.'),
    g = i
      .map(function (m, S) {
        var b = m.validator,
          w = K(K({}, m), {}, { ruleIndex: S })
        return (
          b &&
            (w.validator = function (x, O, C) {
              var A = !1,
                R = function () {
                  for (
                    var M = arguments.length, j = new Array(M), _ = 0;
                    _ < M;
                    _++
                  )
                    j[_] = arguments[_]
                  Promise.resolve().then(function () {
                    In(
                      !A,
                      'Your validator function has already return a promise. `callback` will be ignored.'
                    ),
                      A || C.apply(void 0, j)
                  })
                },
                N = b(x, O, R)
              ;(A =
                N &&
                typeof N.then == 'function' &&
                typeof N.catch == 'function'),
                In(
                  A,
                  '`callback` is deprecated. Please return a promise instead.'
                ),
                A &&
                  N.then(function () {
                    C()
                  }).catch(function (H) {
                    C(H || ' ')
                  })
            }),
          w
        )
      })
      .sort(function (m, S) {
        var b = m.warningOnly,
          w = m.ruleIndex,
          x = S.warningOnly,
          O = S.ruleIndex
        return !!b == !!x ? w - O : b ? 1 : -1
      }),
    h
  if (u === !0)
    h = new Promise(
      (function () {
        var m = Go(
          da().mark(function S(b, w) {
            var x, O, C
            return da().wrap(function (R) {
              for (;;)
                switch ((R.prev = R.next)) {
                  case 0:
                    x = 0
                  case 1:
                    if (!(x < g.length)) {
                      R.next = 12
                      break
                    }
                    return (O = g[x]), (R.next = 5), Kd(d, r, O, l, s)
                  case 5:
                    if (((C = R.sent), !C.length)) {
                      R.next = 9
                      break
                    }
                    return w([{ errors: C, rule: O }]), R.abrupt('return')
                  case 9:
                    ;(x += 1), (R.next = 1)
                    break
                  case 12:
                    b([])
                  case 13:
                  case 'end':
                    return R.stop()
                }
            }, S)
          })
        )
        return function (S, b) {
          return m.apply(this, arguments)
        }
      })()
    )
  else {
    var v = g.map(function (m) {
      return Kd(d, r, m, l, s).then(function (S) {
        return { errors: S, rule: m }
      })
    })
    h = (u ? CO(v) : SO(v)).then(function (m) {
      return Promise.reject(m)
    })
  }
  return (
    h.catch(function (m) {
      return m
    }),
    h
  )
}
function SO(n) {
  return Wd.apply(this, arguments)
}
function Wd() {
  return (
    (Wd = Go(
      da().mark(function n(r) {
        return da().wrap(function (l) {
          for (;;)
            switch ((l.prev = l.next)) {
              case 0:
                return l.abrupt(
                  'return',
                  Promise.all(r).then(function (u) {
                    var s,
                      d = (s = []).concat.apply(s, be(u))
                    return d
                  })
                )
              case 1:
              case 'end':
                return l.stop()
            }
        }, n)
      })
    )),
    Wd.apply(this, arguments)
  )
}
function CO(n) {
  return Jd.apply(this, arguments)
}
function Jd() {
  return (
    (Jd = Go(
      da().mark(function n(r) {
        var i
        return da().wrap(function (u) {
          for (;;)
            switch ((u.prev = u.next)) {
              case 0:
                return (
                  (i = 0),
                  u.abrupt(
                    'return',
                    new Promise(function (s) {
                      r.forEach(function (d) {
                        d.then(function (g) {
                          g.errors.length && s([g]),
                            (i += 1),
                            i === r.length && s([])
                        })
                      })
                    })
                  )
                )
              case 2:
              case 'end':
                return u.stop()
            }
        }, n)
      })
    )),
    Jd.apply(this, arguments)
  )
}
function Gt(n) {
  return Xd(n)
}
function gp(n, r) {
  var i = {}
  return (
    r.forEach(function (l) {
      var u = Ba(n, l)
      i = Oa(i, l, u)
    }),
    i
  )
}
function fl(n, r) {
  var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1
  return (
    n &&
    n.some(function (l) {
      return mb(r, l, i)
    })
  )
}
function mb(n, r) {
  var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1
  return !n || !r || (!i && n.length !== r.length)
    ? !1
    : r.every(function (l, u) {
        return n[u] === l
      })
}
function EO(n, r) {
  if (n === r) return !0
  if (
    (!n && r) ||
    (n && !r) ||
    !n ||
    !r ||
    Ne(n) !== 'object' ||
    Ne(r) !== 'object'
  )
    return !1
  var i = Object.keys(n),
    l = Object.keys(r),
    u = new Set([].concat(i, l))
  return be(u).every(function (s) {
    var d = n[s],
      g = r[s]
    return typeof d == 'function' && typeof g == 'function' ? !0 : d === g
  })
}
function xO(n) {
  var r = arguments.length <= 1 ? void 0 : arguments[1]
  return r && r.target && Ne(r.target) === 'object' && n in r.target
    ? r.target[n]
    : r
}
function hp(n, r, i) {
  var l = n.length
  if (r < 0 || r >= l || i < 0 || i >= l) return n
  var u = n[r],
    s = r - i
  return s > 0
    ? [].concat(
        be(n.slice(0, i)),
        [u],
        be(n.slice(i, r)),
        be(n.slice(r + 1, l))
      )
    : s < 0
      ? [].concat(
          be(n.slice(0, r)),
          be(n.slice(r + 1, i + 1)),
          [u],
          be(n.slice(i + 1, l))
        )
      : n
}
var wO = ['name'],
  ca = []
function Jf(n, r, i, l, u, s) {
  return typeof n == 'function'
    ? n(r, i, 'source' in s ? { source: s.source } : {})
    : l !== u
}
var wv = (function (n) {
  vi(i, n)
  var r = gi(i)
  function i(l) {
    var u
    if (
      (bn(this, i),
      (u = r.call(this, l)),
      V(Fe(u), 'state', { resetCount: 0 }),
      V(Fe(u), 'cancelRegisterFunc', null),
      V(Fe(u), 'mounted', !1),
      V(Fe(u), 'touched', !1),
      V(Fe(u), 'dirty', !1),
      V(Fe(u), 'validatePromise', void 0),
      V(Fe(u), 'prevValidating', void 0),
      V(Fe(u), 'errors', ca),
      V(Fe(u), 'warnings', ca),
      V(Fe(u), 'cancelRegister', function () {
        var h = u.props,
          v = h.preserve,
          m = h.isListField,
          S = h.name
        u.cancelRegisterFunc && u.cancelRegisterFunc(m, v, Gt(S)),
          (u.cancelRegisterFunc = null)
      }),
      V(Fe(u), 'getNamePath', function () {
        var h = u.props,
          v = h.name,
          m = h.fieldContext,
          S = m.prefixName,
          b = S === void 0 ? [] : S
        return v !== void 0 ? [].concat(be(b), be(v)) : []
      }),
      V(Fe(u), 'getRules', function () {
        var h = u.props,
          v = h.rules,
          m = v === void 0 ? [] : v,
          S = h.fieldContext
        return m.map(function (b) {
          return typeof b == 'function' ? b(S) : b
        })
      }),
      V(Fe(u), 'refresh', function () {
        u.mounted &&
          u.setState(function (h) {
            var v = h.resetCount
            return { resetCount: v + 1 }
          })
      }),
      V(Fe(u), 'metaCache', null),
      V(Fe(u), 'triggerMetaEvent', function (h) {
        var v = u.props.onMetaChange
        if (v) {
          var m = K(K({}, u.getMeta()), {}, { destroy: h })
          bd(u.metaCache, m) || v(m), (u.metaCache = m)
        } else u.metaCache = null
      }),
      V(Fe(u), 'onStoreChange', function (h, v, m) {
        var S = u.props,
          b = S.shouldUpdate,
          w = S.dependencies,
          x = w === void 0 ? [] : w,
          O = S.onReset,
          C = m.store,
          A = u.getNamePath(),
          R = u.getValue(h),
          N = u.getValue(C),
          H = v && fl(v, A)
        switch (
          (m.type === 'valueUpdate' &&
            m.source === 'external' &&
            !bd(R, N) &&
            ((u.touched = !0),
            (u.dirty = !0),
            (u.validatePromise = null),
            (u.errors = ca),
            (u.warnings = ca),
            u.triggerMetaEvent()),
          m.type)
        ) {
          case 'reset':
            if (!v || H) {
              ;(u.touched = !1),
                (u.dirty = !1),
                (u.validatePromise = void 0),
                (u.errors = ca),
                (u.warnings = ca),
                u.triggerMetaEvent(),
                O == null || O(),
                u.refresh()
              return
            }
            break
          case 'remove': {
            if (b && Jf(b, h, C, R, N, m)) {
              u.reRender()
              return
            }
            break
          }
          case 'setField': {
            var M = m.data
            if (H) {
              'touched' in M && (u.touched = M.touched),
                'validating' in M &&
                  !('originRCField' in M) &&
                  (u.validatePromise = M.validating
                    ? Promise.resolve([])
                    : null),
                'errors' in M && (u.errors = M.errors || ca),
                'warnings' in M && (u.warnings = M.warnings || ca),
                (u.dirty = !0),
                u.triggerMetaEvent(),
                u.reRender()
              return
            } else if ('value' in M && fl(v, A, !0)) {
              u.reRender()
              return
            }
            if (b && !A.length && Jf(b, h, C, R, N, m)) {
              u.reRender()
              return
            }
            break
          }
          case 'dependenciesUpdate': {
            var j = x.map(Gt)
            if (
              j.some(function (_) {
                return fl(m.relatedFields, _)
              })
            ) {
              u.reRender()
              return
            }
            break
          }
          default:
            if (H || ((!x.length || A.length || b) && Jf(b, h, C, R, N, m))) {
              u.reRender()
              return
            }
            break
        }
        b === !0 && u.reRender()
      }),
      V(Fe(u), 'validateRules', function (h) {
        var v = u.getNamePath(),
          m = u.getValue(),
          S = h || {},
          b = S.triggerName,
          w = S.validateOnly,
          x = w === void 0 ? !1 : w,
          O = Promise.resolve().then(
            Go(
              da().mark(function C() {
                var A, R, N, H, M, j, _
                return da().wrap(function (P) {
                  for (;;)
                    switch ((P.prev = P.next)) {
                      case 0:
                        if (u.mounted) {
                          P.next = 2
                          break
                        }
                        return P.abrupt('return', [])
                      case 2:
                        if (
                          ((A = u.props),
                          (R = A.validateFirst),
                          (N = R === void 0 ? !1 : R),
                          (H = A.messageVariables),
                          (M = A.validateDebounce),
                          (j = u.getRules()),
                          b &&
                            (j = j
                              .filter(function (Y) {
                                return Y
                              })
                              .filter(function (Y) {
                                var te = Y.validateTrigger
                                if (!te) return !0
                                var W = Xd(te)
                                return W.includes(b)
                              })),
                          !(M && b))
                        ) {
                          P.next = 10
                          break
                        }
                        return (
                          (P.next = 8),
                          new Promise(function (Y) {
                            setTimeout(Y, M)
                          })
                        )
                      case 8:
                        if (u.validatePromise === O) {
                          P.next = 10
                          break
                        }
                        return P.abrupt('return', [])
                      case 10:
                        return (
                          (_ = bO(v, m, j, h, N, H)),
                          _.catch(function (Y) {
                            return Y
                          }).then(function () {
                            var Y =
                              arguments.length > 0 && arguments[0] !== void 0
                                ? arguments[0]
                                : ca
                            if (u.validatePromise === O) {
                              var te
                              u.validatePromise = null
                              var W = [],
                                ae = []
                              ;(te = Y.forEach) === null ||
                                te === void 0 ||
                                te.call(Y, function (k) {
                                  var ne = k.rule.warningOnly,
                                    $ = k.errors,
                                    L = $ === void 0 ? ca : $
                                  ne
                                    ? ae.push.apply(ae, be(L))
                                    : W.push.apply(W, be(L))
                                }),
                                (u.errors = W),
                                (u.warnings = ae),
                                u.triggerMetaEvent(),
                                u.reRender()
                            }
                          }),
                          P.abrupt('return', _)
                        )
                      case 13:
                      case 'end':
                        return P.stop()
                    }
                }, C)
              })
            )
          )
        return (
          x ||
            ((u.validatePromise = O),
            (u.dirty = !0),
            (u.errors = ca),
            (u.warnings = ca),
            u.triggerMetaEvent(),
            u.reRender()),
          O
        )
      }),
      V(Fe(u), 'isFieldValidating', function () {
        return !!u.validatePromise
      }),
      V(Fe(u), 'isFieldTouched', function () {
        return u.touched
      }),
      V(Fe(u), 'isFieldDirty', function () {
        if (u.dirty || u.props.initialValue !== void 0) return !0
        var h = u.props.fieldContext,
          v = h.getInternalHooks(fi),
          m = v.getInitialValue
        return m(u.getNamePath()) !== void 0
      }),
      V(Fe(u), 'getErrors', function () {
        return u.errors
      }),
      V(Fe(u), 'getWarnings', function () {
        return u.warnings
      }),
      V(Fe(u), 'isListField', function () {
        return u.props.isListField
      }),
      V(Fe(u), 'isList', function () {
        return u.props.isList
      }),
      V(Fe(u), 'isPreserve', function () {
        return u.props.preserve
      }),
      V(Fe(u), 'getMeta', function () {
        u.prevValidating = u.isFieldValidating()
        var h = {
          touched: u.isFieldTouched(),
          validating: u.prevValidating,
          errors: u.errors,
          warnings: u.warnings,
          name: u.getNamePath(),
          validated: u.validatePromise === null,
        }
        return h
      }),
      V(Fe(u), 'getOnlyChild', function (h) {
        if (typeof h == 'function') {
          var v = u.getMeta()
          return K(
            K(
              {},
              u.getOnlyChild(h(u.getControlled(), v, u.props.fieldContext))
            ),
            {},
            { isFunction: !0 }
          )
        }
        var m = ur(h)
        return m.length !== 1 || !p.isValidElement(m[0])
          ? { child: m, isFunction: !1 }
          : { child: m[0], isFunction: !1 }
      }),
      V(Fe(u), 'getValue', function (h) {
        var v = u.props.fieldContext.getFieldsValue,
          m = u.getNamePath()
        return Ba(h || v(!0), m)
      }),
      V(Fe(u), 'getControlled', function () {
        var h =
            arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
          v = u.props,
          m = v.name,
          S = v.trigger,
          b = v.validateTrigger,
          w = v.getValueFromEvent,
          x = v.normalize,
          O = v.valuePropName,
          C = v.getValueProps,
          A = v.fieldContext,
          R = b !== void 0 ? b : A.validateTrigger,
          N = u.getNamePath(),
          H = A.getInternalHooks,
          M = A.getFieldsValue,
          j = H(fi),
          _ = j.dispatch,
          G = u.getValue(),
          P =
            C ||
            function (k) {
              return V({}, O, k)
            },
          Y = h[S],
          te = m !== void 0 ? P(G) : {},
          W = K(K({}, h), te)
        W[S] = function () {
          ;(u.touched = !0), (u.dirty = !0), u.triggerMetaEvent()
          for (
            var k, ne = arguments.length, $ = new Array(ne), L = 0;
            L < ne;
            L++
          )
            $[L] = arguments[L]
          w ? (k = w.apply(void 0, $)) : (k = xO.apply(void 0, [O].concat($))),
            x && (k = x(k, G, M(!0))),
            k !== G && _({ type: 'updateValue', namePath: N, value: k }),
            Y && Y.apply(void 0, $)
        }
        var ae = Xd(R || [])
        return (
          ae.forEach(function (k) {
            var ne = W[k]
            W[k] = function () {
              ne && ne.apply(void 0, arguments)
              var $ = u.props.rules
              $ &&
                $.length &&
                _({ type: 'validateField', namePath: N, triggerName: k })
            }
          }),
          W
        )
      }),
      l.fieldContext)
    ) {
      var s = l.fieldContext.getInternalHooks,
        d = s(fi),
        g = d.initEntityValue
      g(Fe(u))
    }
    return u
  }
  return (
    Sn(i, [
      {
        key: 'componentDidMount',
        value: function () {
          var u = this.props,
            s = u.shouldUpdate,
            d = u.fieldContext
          if (((this.mounted = !0), d)) {
            var g = d.getInternalHooks,
              h = g(fi),
              v = h.registerField
            this.cancelRegisterFunc = v(this)
          }
          s === !0 && this.reRender()
        },
      },
      {
        key: 'componentWillUnmount',
        value: function () {
          this.cancelRegister(), this.triggerMetaEvent(!0), (this.mounted = !1)
        },
      },
      {
        key: 'reRender',
        value: function () {
          this.mounted && this.forceUpdate()
        },
      },
      {
        key: 'render',
        value: function () {
          var u = this.state.resetCount,
            s = this.props.children,
            d = this.getOnlyChild(s),
            g = d.child,
            h = d.isFunction,
            v
          return (
            h
              ? (v = g)
              : p.isValidElement(g)
                ? (v = p.cloneElement(g, this.getControlled(g.props)))
                : (In(!g, '`children` of Field is not validate ReactElement.'),
                  (v = g)),
            p.createElement(p.Fragment, { key: u }, v)
          )
        },
      },
    ]),
    i
  )
})(p.Component)
V(wv, 'contextType', yl)
V(wv, 'defaultProps', { trigger: 'onChange', valuePropName: 'value' })
function pb(n) {
  var r,
    i = n.name,
    l = Wn(n, wO),
    u = p.useContext(yl),
    s = p.useContext(wc),
    d = i !== void 0 ? Gt(i) : void 0,
    g = (r = l.isListField) !== null && r !== void 0 ? r : !!s,
    h = 'keep'
  return (
    g || (h = '_'.concat((d || []).join('_'))),
    p.createElement(
      wv,
      Dt({ key: h, name: d, isListField: g }, l, { fieldContext: u })
    )
  )
}
function OO(n) {
  var r = n.name,
    i = n.initialValue,
    l = n.children,
    u = n.rules,
    s = n.validateTrigger,
    d = n.isListField,
    g = p.useContext(yl),
    h = p.useContext(wc),
    v = p.useRef({ keys: [], id: 0 }),
    m = v.current,
    S = p.useMemo(
      function () {
        var O = Gt(g.prefixName) || []
        return [].concat(be(O), be(Gt(r)))
      },
      [g.prefixName, r]
    ),
    b = p.useMemo(
      function () {
        return K(K({}, g), {}, { prefixName: S })
      },
      [g, S]
    ),
    w = p.useMemo(
      function () {
        return {
          getKey: function (C) {
            var A = S.length,
              R = C[A]
            return [m.keys[R], C.slice(A + 1)]
          },
        }
      },
      [S]
    )
  if (typeof l != 'function')
    return In(!1, 'Form.List only accepts function as children.'), null
  var x = function (C, A, R) {
    var N = R.source
    return N === 'internal' ? !1 : C !== A
  }
  return p.createElement(
    wc.Provider,
    { value: w },
    p.createElement(
      yl.Provider,
      { value: b },
      p.createElement(
        pb,
        {
          name: [],
          shouldUpdate: x,
          rules: u,
          validateTrigger: s,
          initialValue: i,
          isList: !0,
          isListField: d ?? !!h,
        },
        function (O, C) {
          var A = O.value,
            R = A === void 0 ? [] : A,
            N = O.onChange,
            H = g.getFieldValue,
            M = function () {
              var P = H(S || [])
              return P || []
            },
            j = {
              add: function (P, Y) {
                var te = M()
                Y >= 0 && Y <= te.length
                  ? ((m.keys = [].concat(
                      be(m.keys.slice(0, Y)),
                      [m.id],
                      be(m.keys.slice(Y))
                    )),
                    N([].concat(be(te.slice(0, Y)), [P], be(te.slice(Y)))))
                  : ((m.keys = [].concat(be(m.keys), [m.id])),
                    N([].concat(be(te), [P]))),
                  (m.id += 1)
              },
              remove: function (P) {
                var Y = M(),
                  te = new Set(Array.isArray(P) ? P : [P])
                te.size <= 0 ||
                  ((m.keys = m.keys.filter(function (W, ae) {
                    return !te.has(ae)
                  })),
                  N(
                    Y.filter(function (W, ae) {
                      return !te.has(ae)
                    })
                  ))
              },
              move: function (P, Y) {
                if (P !== Y) {
                  var te = M()
                  P < 0 ||
                    P >= te.length ||
                    Y < 0 ||
                    Y >= te.length ||
                    ((m.keys = hp(m.keys, P, Y)), N(hp(te, P, Y)))
                }
              },
            },
            _ = R || []
          return (
            Array.isArray(_) || (_ = []),
            l(
              _.map(function (G, P) {
                var Y = m.keys[P]
                return (
                  Y === void 0 &&
                    ((m.keys[P] = m.id), (Y = m.keys[P]), (m.id += 1)),
                  { name: P, key: Y, isListField: !0 }
                )
              }),
              j,
              C
            )
          )
        }
      )
    )
  )
}
function TO(n) {
  var r = !1,
    i = n.length,
    l = []
  return n.length
    ? new Promise(function (u, s) {
        n.forEach(function (d, g) {
          d.catch(function (h) {
            return (r = !0), h
          }).then(function (h) {
            ;(i -= 1), (l[g] = h), !(i > 0) && (r && s(l), u(l))
          })
        })
      })
    : Promise.resolve([])
}
var yb = '__@field_split__'
function ed(n) {
  return n
    .map(function (r) {
      return ''.concat(Ne(r), ':').concat(r)
    })
    .join(yb)
}
var al = (function () {
    function n() {
      bn(this, n), V(this, 'kvs', new Map())
    }
    return (
      Sn(n, [
        {
          key: 'set',
          value: function (i, l) {
            this.kvs.set(ed(i), l)
          },
        },
        {
          key: 'get',
          value: function (i) {
            return this.kvs.get(ed(i))
          },
        },
        {
          key: 'update',
          value: function (i, l) {
            var u = this.get(i),
              s = l(u)
            s ? this.set(i, s) : this.delete(i)
          },
        },
        {
          key: 'delete',
          value: function (i) {
            this.kvs.delete(ed(i))
          },
        },
        {
          key: 'map',
          value: function (i) {
            return be(this.kvs.entries()).map(function (l) {
              var u = se(l, 2),
                s = u[0],
                d = u[1],
                g = s.split(yb)
              return i({
                key: g.map(function (h) {
                  var v = h.match(/^([^:]*):(.*)$/),
                    m = se(v, 3),
                    S = m[1],
                    b = m[2]
                  return S === 'number' ? Number(b) : b
                }),
                value: d,
              })
            })
          },
        },
        {
          key: 'toJSON',
          value: function () {
            var i = {}
            return (
              this.map(function (l) {
                var u = l.key,
                  s = l.value
                return (i[u.join('.')] = s), null
              }),
              i
            )
          },
        },
      ]),
      n
    )
  })(),
  RO = ['name'],
  AO = Sn(function n(r) {
    var i = this
    bn(this, n),
      V(this, 'formHooked', !1),
      V(this, 'forceRootUpdate', void 0),
      V(this, 'subscribable', !0),
      V(this, 'store', {}),
      V(this, 'fieldEntities', []),
      V(this, 'initialValues', {}),
      V(this, 'callbacks', {}),
      V(this, 'validateMessages', null),
      V(this, 'preserve', null),
      V(this, 'lastValidatePromise', null),
      V(this, 'getForm', function () {
        return {
          getFieldValue: i.getFieldValue,
          getFieldsValue: i.getFieldsValue,
          getFieldError: i.getFieldError,
          getFieldWarning: i.getFieldWarning,
          getFieldsError: i.getFieldsError,
          isFieldsTouched: i.isFieldsTouched,
          isFieldTouched: i.isFieldTouched,
          isFieldValidating: i.isFieldValidating,
          isFieldsValidating: i.isFieldsValidating,
          resetFields: i.resetFields,
          setFields: i.setFields,
          setFieldValue: i.setFieldValue,
          setFieldsValue: i.setFieldsValue,
          validateFields: i.validateFields,
          submit: i.submit,
          _init: !0,
          getInternalHooks: i.getInternalHooks,
        }
      }),
      V(this, 'getInternalHooks', function (l) {
        return l === fi
          ? ((i.formHooked = !0),
            {
              dispatch: i.dispatch,
              initEntityValue: i.initEntityValue,
              registerField: i.registerField,
              useSubscribe: i.useSubscribe,
              setInitialValues: i.setInitialValues,
              destroyForm: i.destroyForm,
              setCallbacks: i.setCallbacks,
              setValidateMessages: i.setValidateMessages,
              getFields: i.getFields,
              setPreserve: i.setPreserve,
              getInitialValue: i.getInitialValue,
              registerWatch: i.registerWatch,
            })
          : (In(
              !1,
              '`getInternalHooks` is internal usage. Should not call directly.'
            ),
            null)
      }),
      V(this, 'useSubscribe', function (l) {
        i.subscribable = l
      }),
      V(this, 'prevWithoutPreserves', null),
      V(this, 'setInitialValues', function (l, u) {
        if (((i.initialValues = l || {}), u)) {
          var s,
            d = ol(l, i.store)
          ;(s = i.prevWithoutPreserves) === null ||
            s === void 0 ||
            s.map(function (g) {
              var h = g.key
              d = Oa(d, h, Ba(l, h))
            }),
            (i.prevWithoutPreserves = null),
            i.updateStore(d)
        }
      }),
      V(this, 'destroyForm', function (l) {
        if (l) i.updateStore({})
        else {
          var u = new al()
          i.getFieldEntities(!0).forEach(function (s) {
            i.isMergedPreserve(s.isPreserve()) || u.set(s.getNamePath(), !0)
          }),
            (i.prevWithoutPreserves = u)
        }
      }),
      V(this, 'getInitialValue', function (l) {
        var u = Ba(i.initialValues, l)
        return l.length ? ol(u) : u
      }),
      V(this, 'setCallbacks', function (l) {
        i.callbacks = l
      }),
      V(this, 'setValidateMessages', function (l) {
        i.validateMessages = l
      }),
      V(this, 'setPreserve', function (l) {
        i.preserve = l
      }),
      V(this, 'watchList', []),
      V(this, 'registerWatch', function (l) {
        return (
          i.watchList.push(l),
          function () {
            i.watchList = i.watchList.filter(function (u) {
              return u !== l
            })
          }
        )
      }),
      V(this, 'notifyWatch', function () {
        var l =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : []
        if (i.watchList.length) {
          var u = i.getFieldsValue(),
            s = i.getFieldsValue(!0)
          i.watchList.forEach(function (d) {
            d(u, s, l)
          })
        }
      }),
      V(this, 'timeoutId', null),
      V(this, 'warningUnhooked', function () {}),
      V(this, 'updateStore', function (l) {
        i.store = l
      }),
      V(this, 'getFieldEntities', function () {
        var l =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1
        return l
          ? i.fieldEntities.filter(function (u) {
              return u.getNamePath().length
            })
          : i.fieldEntities
      }),
      V(this, 'getFieldsMap', function () {
        var l =
            arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1,
          u = new al()
        return (
          i.getFieldEntities(l).forEach(function (s) {
            var d = s.getNamePath()
            u.set(d, s)
          }),
          u
        )
      }),
      V(this, 'getFieldEntitiesForNamePathList', function (l) {
        if (!l) return i.getFieldEntities(!0)
        var u = i.getFieldsMap(!0)
        return l.map(function (s) {
          var d = Gt(s)
          return u.get(d) || { INVALIDATE_NAME_PATH: Gt(s) }
        })
      }),
      V(this, 'getFieldsValue', function (l, u) {
        i.warningUnhooked()
        var s, d, g
        if (
          (l === !0 || Array.isArray(l)
            ? ((s = l), (d = u))
            : l && Ne(l) === 'object' && ((g = l.strict), (d = l.filter)),
          s === !0 && !d)
        )
          return i.store
        var h = i.getFieldEntitiesForNamePathList(Array.isArray(s) ? s : null),
          v = []
        return (
          h.forEach(function (m) {
            var S,
              b,
              w =
                'INVALIDATE_NAME_PATH' in m
                  ? m.INVALIDATE_NAME_PATH
                  : m.getNamePath()
            if (g) {
              var x, O
              if ((x = (O = m).isList) !== null && x !== void 0 && x.call(O))
                return
            } else if (
              !s &&
              (S = (b = m).isListField) !== null &&
              S !== void 0 &&
              S.call(b)
            )
              return
            if (!d) v.push(w)
            else {
              var C = 'getMeta' in m ? m.getMeta() : null
              d(C) && v.push(w)
            }
          }),
          gp(i.store, v.map(Gt))
        )
      }),
      V(this, 'getFieldValue', function (l) {
        i.warningUnhooked()
        var u = Gt(l)
        return Ba(i.store, u)
      }),
      V(this, 'getFieldsError', function (l) {
        i.warningUnhooked()
        var u = i.getFieldEntitiesForNamePathList(l)
        return u.map(function (s, d) {
          return s && !('INVALIDATE_NAME_PATH' in s)
            ? {
                name: s.getNamePath(),
                errors: s.getErrors(),
                warnings: s.getWarnings(),
              }
            : { name: Gt(l[d]), errors: [], warnings: [] }
        })
      }),
      V(this, 'getFieldError', function (l) {
        i.warningUnhooked()
        var u = Gt(l),
          s = i.getFieldsError([u])[0]
        return s.errors
      }),
      V(this, 'getFieldWarning', function (l) {
        i.warningUnhooked()
        var u = Gt(l),
          s = i.getFieldsError([u])[0]
        return s.warnings
      }),
      V(this, 'isFieldsTouched', function () {
        i.warningUnhooked()
        for (var l = arguments.length, u = new Array(l), s = 0; s < l; s++)
          u[s] = arguments[s]
        var d = u[0],
          g = u[1],
          h,
          v = !1
        u.length === 0
          ? (h = null)
          : u.length === 1
            ? Array.isArray(d)
              ? ((h = d.map(Gt)), (v = !1))
              : ((h = null), (v = d))
            : ((h = d.map(Gt)), (v = g))
        var m = i.getFieldEntities(!0),
          S = function (C) {
            return C.isFieldTouched()
          }
        if (!h)
          return v
            ? m.every(function (O) {
                return S(O) || O.isList()
              })
            : m.some(S)
        var b = new al()
        h.forEach(function (O) {
          b.set(O, [])
        }),
          m.forEach(function (O) {
            var C = O.getNamePath()
            h.forEach(function (A) {
              A.every(function (R, N) {
                return C[N] === R
              }) &&
                b.update(A, function (R) {
                  return [].concat(be(R), [O])
                })
            })
          })
        var w = function (C) {
            return C.some(S)
          },
          x = b.map(function (O) {
            var C = O.value
            return C
          })
        return v ? x.every(w) : x.some(w)
      }),
      V(this, 'isFieldTouched', function (l) {
        return i.warningUnhooked(), i.isFieldsTouched([l])
      }),
      V(this, 'isFieldsValidating', function (l) {
        i.warningUnhooked()
        var u = i.getFieldEntities()
        if (!l)
          return u.some(function (d) {
            return d.isFieldValidating()
          })
        var s = l.map(Gt)
        return u.some(function (d) {
          var g = d.getNamePath()
          return fl(s, g) && d.isFieldValidating()
        })
      }),
      V(this, 'isFieldValidating', function (l) {
        return i.warningUnhooked(), i.isFieldsValidating([l])
      }),
      V(this, 'resetWithFieldInitialValue', function () {
        var l =
            arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
          u = new al(),
          s = i.getFieldEntities(!0)
        s.forEach(function (h) {
          var v = h.props.initialValue,
            m = h.getNamePath()
          if (v !== void 0) {
            var S = u.get(m) || new Set()
            S.add({ entity: h, value: v }), u.set(m, S)
          }
        })
        var d = function (v) {
            v.forEach(function (m) {
              var S = m.props.initialValue
              if (S !== void 0) {
                var b = m.getNamePath(),
                  w = i.getInitialValue(b)
                if (w !== void 0)
                  In(
                    !1,
                    "Form already set 'initialValues' with path '".concat(
                      b.join('.'),
                      "'. Field can not overwrite it."
                    )
                  )
                else {
                  var x = u.get(b)
                  if (x && x.size > 1)
                    In(
                      !1,
                      "Multiple Field with path '".concat(
                        b.join('.'),
                        "' set 'initialValue'. Can not decide which one to pick."
                      )
                    )
                  else if (x) {
                    var O = i.getFieldValue(b),
                      C = m.isListField()
                    !C &&
                      (!l.skipExist || O === void 0) &&
                      i.updateStore(Oa(i.store, b, be(x)[0].value))
                  }
                }
              }
            })
          },
          g
        l.entities
          ? (g = l.entities)
          : l.namePathList
            ? ((g = []),
              l.namePathList.forEach(function (h) {
                var v = u.get(h)
                if (v) {
                  var m
                  ;(m = g).push.apply(
                    m,
                    be(
                      be(v).map(function (S) {
                        return S.entity
                      })
                    )
                  )
                }
              }))
            : (g = s),
          d(g)
      }),
      V(this, 'resetFields', function (l) {
        i.warningUnhooked()
        var u = i.store
        if (!l) {
          i.updateStore(ol(i.initialValues)),
            i.resetWithFieldInitialValue(),
            i.notifyObservers(u, null, { type: 'reset' }),
            i.notifyWatch()
          return
        }
        var s = l.map(Gt)
        s.forEach(function (d) {
          var g = i.getInitialValue(d)
          i.updateStore(Oa(i.store, d, g))
        }),
          i.resetWithFieldInitialValue({ namePathList: s }),
          i.notifyObservers(u, s, { type: 'reset' }),
          i.notifyWatch(s)
      }),
      V(this, 'setFields', function (l) {
        i.warningUnhooked()
        var u = i.store,
          s = []
        l.forEach(function (d) {
          var g = d.name,
            h = Wn(d, RO),
            v = Gt(g)
          s.push(v),
            'value' in h && i.updateStore(Oa(i.store, v, h.value)),
            i.notifyObservers(u, [v], { type: 'setField', data: d })
        }),
          i.notifyWatch(s)
      }),
      V(this, 'getFields', function () {
        var l = i.getFieldEntities(!0),
          u = l.map(function (s) {
            var d = s.getNamePath(),
              g = s.getMeta(),
              h = K(K({}, g), {}, { name: d, value: i.getFieldValue(d) })
            return Object.defineProperty(h, 'originRCField', { value: !0 }), h
          })
        return u
      }),
      V(this, 'initEntityValue', function (l) {
        var u = l.props.initialValue
        if (u !== void 0) {
          var s = l.getNamePath(),
            d = Ba(i.store, s)
          d === void 0 && i.updateStore(Oa(i.store, s, u))
        }
      }),
      V(this, 'isMergedPreserve', function (l) {
        var u = l !== void 0 ? l : i.preserve
        return u ?? !0
      }),
      V(this, 'registerField', function (l) {
        i.fieldEntities.push(l)
        var u = l.getNamePath()
        if ((i.notifyWatch([u]), l.props.initialValue !== void 0)) {
          var s = i.store
          i.resetWithFieldInitialValue({ entities: [l], skipExist: !0 }),
            i.notifyObservers(s, [l.getNamePath()], {
              type: 'valueUpdate',
              source: 'internal',
            })
        }
        return function (d, g) {
          var h =
            arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : []
          if (
            ((i.fieldEntities = i.fieldEntities.filter(function (S) {
              return S !== l
            })),
            !i.isMergedPreserve(g) && (!d || h.length > 1))
          ) {
            var v = d ? void 0 : i.getInitialValue(u)
            if (
              u.length &&
              i.getFieldValue(u) !== v &&
              i.fieldEntities.every(function (S) {
                return !mb(S.getNamePath(), u)
              })
            ) {
              var m = i.store
              i.updateStore(Oa(m, u, v, !0)),
                i.notifyObservers(m, [u], { type: 'remove' }),
                i.triggerDependenciesUpdate(m, u)
            }
          }
          i.notifyWatch([u])
        }
      }),
      V(this, 'dispatch', function (l) {
        switch (l.type) {
          case 'updateValue': {
            var u = l.namePath,
              s = l.value
            i.updateValue(u, s)
            break
          }
          case 'validateField': {
            var d = l.namePath,
              g = l.triggerName
            i.validateFields([d], { triggerName: g })
            break
          }
        }
      }),
      V(this, 'notifyObservers', function (l, u, s) {
        if (i.subscribable) {
          var d = K(K({}, s), {}, { store: i.getFieldsValue(!0) })
          i.getFieldEntities().forEach(function (g) {
            var h = g.onStoreChange
            h(l, u, d)
          })
        } else i.forceRootUpdate()
      }),
      V(this, 'triggerDependenciesUpdate', function (l, u) {
        var s = i.getDependencyChildrenFields(u)
        return (
          s.length && i.validateFields(s),
          i.notifyObservers(l, s, {
            type: 'dependenciesUpdate',
            relatedFields: [u].concat(be(s)),
          }),
          s
        )
      }),
      V(this, 'updateValue', function (l, u) {
        var s = Gt(l),
          d = i.store
        i.updateStore(Oa(i.store, s, u)),
          i.notifyObservers(d, [s], {
            type: 'valueUpdate',
            source: 'internal',
          }),
          i.notifyWatch([s])
        var g = i.triggerDependenciesUpdate(d, s),
          h = i.callbacks.onValuesChange
        if (h) {
          var v = gp(i.store, [s])
          h(v, i.getFieldsValue())
        }
        i.triggerOnFieldsChange([s].concat(be(g)))
      }),
      V(this, 'setFieldsValue', function (l) {
        i.warningUnhooked()
        var u = i.store
        if (l) {
          var s = ol(i.store, l)
          i.updateStore(s)
        }
        i.notifyObservers(u, null, { type: 'valueUpdate', source: 'external' }),
          i.notifyWatch()
      }),
      V(this, 'setFieldValue', function (l, u) {
        i.setFields([{ name: l, value: u, errors: [], warnings: [] }])
      }),
      V(this, 'getDependencyChildrenFields', function (l) {
        var u = new Set(),
          s = [],
          d = new al()
        i.getFieldEntities().forEach(function (h) {
          var v = h.props.dependencies
          ;(v || []).forEach(function (m) {
            var S = Gt(m)
            d.update(S, function () {
              var b =
                arguments.length > 0 && arguments[0] !== void 0
                  ? arguments[0]
                  : new Set()
              return b.add(h), b
            })
          })
        })
        var g = function h(v) {
          var m = d.get(v) || new Set()
          m.forEach(function (S) {
            if (!u.has(S)) {
              u.add(S)
              var b = S.getNamePath()
              S.isFieldDirty() && b.length && (s.push(b), h(b))
            }
          })
        }
        return g(l), s
      }),
      V(this, 'triggerOnFieldsChange', function (l, u) {
        var s = i.callbacks.onFieldsChange
        if (s) {
          var d = i.getFields()
          if (u) {
            var g = new al()
            u.forEach(function (v) {
              var m = v.name,
                S = v.errors
              g.set(m, S)
            }),
              d.forEach(function (v) {
                v.errors = g.get(v.name) || v.errors
              })
          }
          var h = d.filter(function (v) {
            var m = v.name
            return fl(l, m)
          })
          h.length && s(h, d)
        }
      }),
      V(this, 'validateFields', function (l, u) {
        i.warningUnhooked()
        var s, d
        Array.isArray(l) || typeof l == 'string' || typeof u == 'string'
          ? ((s = l), (d = u))
          : (d = l)
        var g = !!s,
          h = g ? s.map(Gt) : [],
          v = [],
          m = String(Date.now()),
          S = new Set(),
          b = d || {},
          w = b.recursive,
          x = b.dirty
        i.getFieldEntities(!0).forEach(function (R) {
          if (
            (g || h.push(R.getNamePath()),
            !(!R.props.rules || !R.props.rules.length) &&
              !(x && !R.isFieldDirty()))
          ) {
            var N = R.getNamePath()
            if ((S.add(N.join(m)), !g || fl(h, N, w))) {
              var H = R.validateRules(
                K({ validateMessages: K(K({}, hb), i.validateMessages) }, d)
              )
              v.push(
                H.then(function () {
                  return { name: N, errors: [], warnings: [] }
                }).catch(function (M) {
                  var j,
                    _ = [],
                    G = []
                  return (
                    (j = M.forEach) === null ||
                      j === void 0 ||
                      j.call(M, function (P) {
                        var Y = P.rule.warningOnly,
                          te = P.errors
                        Y ? G.push.apply(G, be(te)) : _.push.apply(_, be(te))
                      }),
                    _.length
                      ? Promise.reject({ name: N, errors: _, warnings: G })
                      : { name: N, errors: _, warnings: G }
                  )
                })
              )
            }
          }
        })
        var O = TO(v)
        ;(i.lastValidatePromise = O),
          O.catch(function (R) {
            return R
          }).then(function (R) {
            var N = R.map(function (H) {
              var M = H.name
              return M
            })
            i.notifyObservers(i.store, N, { type: 'validateFinish' }),
              i.triggerOnFieldsChange(N, R)
          })
        var C = O.then(function () {
          return i.lastValidatePromise === O
            ? Promise.resolve(i.getFieldsValue(h))
            : Promise.reject([])
        }).catch(function (R) {
          var N = R.filter(function (H) {
            return H && H.errors.length
          })
          return Promise.reject({
            values: i.getFieldsValue(h),
            errorFields: N,
            outOfDate: i.lastValidatePromise !== O,
          })
        })
        C.catch(function (R) {
          return R
        })
        var A = h.filter(function (R) {
          return S.has(R.join(m))
        })
        return i.triggerOnFieldsChange(A), C
      }),
      V(this, 'submit', function () {
        i.warningUnhooked(),
          i
            .validateFields()
            .then(function (l) {
              var u = i.callbacks.onFinish
              if (u)
                try {
                  u(l)
                } catch (s) {
                  console.error(s)
                }
            })
            .catch(function (l) {
              var u = i.callbacks.onFinishFailed
              u && u(l)
            })
      }),
      (this.forceRootUpdate = r)
  })
function bb(n) {
  var r = p.useRef(),
    i = p.useState({}),
    l = se(i, 2),
    u = l[1]
  if (!r.current)
    if (n) r.current = n
    else {
      var s = function () {
          u({})
        },
        d = new AO(s)
      r.current = d.getForm()
    }
  return [r.current]
}
var ev = p.createContext({
    triggerFormChange: function () {},
    triggerFormFinish: function () {},
    registerForm: function () {},
    unregisterForm: function () {},
  }),
  MO = function (r) {
    var i = r.validateMessages,
      l = r.onFormChange,
      u = r.onFormFinish,
      s = r.children,
      d = p.useContext(ev),
      g = p.useRef({})
    return p.createElement(
      ev.Provider,
      {
        value: K(
          K({}, d),
          {},
          {
            validateMessages: K(K({}, d.validateMessages), i),
            triggerFormChange: function (v, m) {
              l && l(v, { changedFields: m, forms: g.current }),
                d.triggerFormChange(v, m)
            },
            triggerFormFinish: function (v, m) {
              u && u(v, { values: m, forms: g.current }),
                d.triggerFormFinish(v, m)
            },
            registerForm: function (v, m) {
              v && (g.current = K(K({}, g.current), {}, V({}, v, m))),
                d.registerForm(v, m)
            },
            unregisterForm: function (v) {
              var m = K({}, g.current)
              delete m[v], (g.current = m), d.unregisterForm(v)
            },
          }
        ),
      },
      s
    )
  },
  _O = [
    'name',
    'initialValues',
    'fields',
    'form',
    'preserve',
    'children',
    'component',
    'validateMessages',
    'validateTrigger',
    'onValuesChange',
    'onFieldsChange',
    'onFinish',
    'onFinishFailed',
    'clearOnDestroy',
  ],
  zO = function (r, i) {
    var l = r.name,
      u = r.initialValues,
      s = r.fields,
      d = r.form,
      g = r.preserve,
      h = r.children,
      v = r.component,
      m = v === void 0 ? 'form' : v,
      S = r.validateMessages,
      b = r.validateTrigger,
      w = b === void 0 ? 'onChange' : b,
      x = r.onValuesChange,
      O = r.onFieldsChange,
      C = r.onFinish,
      A = r.onFinishFailed,
      R = r.clearOnDestroy,
      N = Wn(r, _O),
      H = p.useRef(null),
      M = p.useContext(ev),
      j = bb(d),
      _ = se(j, 1),
      G = _[0],
      P = G.getInternalHooks(fi),
      Y = P.useSubscribe,
      te = P.setInitialValues,
      W = P.setCallbacks,
      ae = P.setValidateMessages,
      k = P.setPreserve,
      ne = P.destroyForm
    p.useImperativeHandle(i, function () {
      return K(K({}, G), {}, { nativeElement: H.current })
    }),
      p.useEffect(
        function () {
          return (
            M.registerForm(l, G),
            function () {
              M.unregisterForm(l)
            }
          )
        },
        [M, G, l]
      ),
      ae(K(K({}, M.validateMessages), S)),
      W({
        onValuesChange: x,
        onFieldsChange: function (I) {
          if ((M.triggerFormChange(l, I), O)) {
            for (
              var ue = arguments.length,
                ce = new Array(ue > 1 ? ue - 1 : 0),
                he = 1;
              he < ue;
              he++
            )
              ce[he - 1] = arguments[he]
            O.apply(void 0, [I].concat(ce))
          }
        },
        onFinish: function (I) {
          M.triggerFormFinish(l, I), C && C(I)
        },
        onFinishFailed: A,
      }),
      k(g)
    var $ = p.useRef(null)
    te(u, !$.current),
      $.current || ($.current = !0),
      p.useEffect(function () {
        return function () {
          return ne(R)
        }
      }, [])
    var L,
      Z = typeof h == 'function'
    if (Z) {
      var oe = G.getFieldsValue(!0)
      L = h(oe, G)
    } else L = h
    Y(!Z)
    var T = p.useRef()
    p.useEffect(
      function () {
        EO(T.current || [], s || []) || G.setFields(s || []), (T.current = s)
      },
      [s, G]
    )
    var q = p.useMemo(
        function () {
          return K(K({}, G), {}, { validateTrigger: w })
        },
        [G, w]
      ),
      ee = p.createElement(
        wc.Provider,
        { value: null },
        p.createElement(yl.Provider, { value: q }, L)
      )
    return m === !1
      ? ee
      : p.createElement(
          m,
          Dt({}, N, {
            ref: H,
            onSubmit: function (I) {
              I.preventDefault(), I.stopPropagation(), G.submit()
            },
            onReset: function (I) {
              var ue
              I.preventDefault(),
                G.resetFields(),
                (ue = N.onReset) === null || ue === void 0 || ue.call(N, I)
            },
          }),
          ee
        )
  }
function mp(n) {
  try {
    return JSON.stringify(n)
  } catch {
    return Math.random()
  }
}
function $O() {
  for (var n = arguments.length, r = new Array(n), i = 0; i < n; i++)
    r[i] = arguments[i]
  var l = r[0],
    u = r[1],
    s = u === void 0 ? {} : u,
    d = Uw(s) ? { form: s } : s,
    g = d.form,
    h = p.useState(),
    v = se(h, 2),
    m = v[0],
    S = v[1],
    b = p.useMemo(
      function () {
        return mp(m)
      },
      [m]
    ),
    w = p.useRef(b)
  w.current = b
  var x = p.useContext(yl),
    O = g || x,
    C = O && O._init,
    A = Gt(l),
    R = p.useRef(A)
  return (
    (R.current = A),
    p.useEffect(
      function () {
        if (C) {
          var N = O.getFieldsValue,
            H = O.getInternalHooks,
            M = H(fi),
            j = M.registerWatch,
            _ = function (te, W) {
              var ae = d.preserve ? W : te
              return typeof l == 'function' ? l(ae) : Ba(ae, R.current)
            },
            G = j(function (Y, te) {
              var W = _(Y, te),
                ae = mp(W)
              w.current !== ae && ((w.current = ae), S(W))
            }),
            P = _(N(), N(!0))
          return m !== P && S(P), G
        }
      },
      [C]
    ),
    m
  )
}
var NO = p.forwardRef(zO),
  Xo = NO
Xo.FormProvider = MO
Xo.Field = pb
Xo.List = OO
Xo.useForm = bb
Xo.useWatch = $O
const tv = p.createContext({}),
  jO = ({ children: n, status: r, override: i }) => {
    const l = p.useContext(tv),
      u = p.useMemo(() => {
        const s = Object.assign({}, l)
        return (
          i && delete s.isFormItemInput,
          r && (delete s.status, delete s.hasFeedback, delete s.feedbackIcon),
          s
        )
      }, [r, i, l])
    return p.createElement(tv.Provider, { value: u }, n)
  },
  DO = p.createContext(void 0),
  HO = (n) => {
    const { space: r, form: i, children: l } = n
    if (l == null) return null
    let u = l
    return (
      i && (u = ze.createElement(jO, { override: !0, status: !0 }, u)),
      r && (u = ze.createElement(uw, null, u)),
      u
    )
  }
var BO = function (r) {
  if ($n() && window.document.documentElement) {
    var i = Array.isArray(r) ? r : [r],
      l = window.document.documentElement
    return i.some(function (u) {
      return u in l.style
    })
  }
  return !1
}
function pp(n, r) {
  return BO(n)
}
const LO = function () {
  if (typeof navigator > 'u' || typeof window > 'u') return !1
  var n = navigator.userAgent || navigator.vendor || window.opera
  return (
    /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(
      n
    ) ||
    /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw-(n|u)|c55\/|capi|ccwa|cdm-|cell|chtm|cldc|cmd-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc-s|devi|dica|dmob|do(c|p)o|ds(12|-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(-|_)|g1 u|g560|gene|gf-5|g-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd-(m|p|t)|hei-|hi(pt|ta)|hp( i|ip)|hs-c|ht(c(-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i-(20|go|ma)|i230|iac( |-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|-[a-w])|libw|lynx|m1-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|-([1-8]|c))|phil|pire|pl(ay|uc)|pn-2|po(ck|rt|se)|prox|psio|pt-g|qa-a|qc(07|12|21|32|60|-[2-7]|i-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h-|oo|p-)|sdk\/|se(c(-|0|1)|47|mc|nd|ri)|sgh-|shar|sie(-|m)|sk-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h-|v-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl-|tdg-|tel(i|m)|tim-|t-mo|to(pl|sh)|ts(70|m-|m3|m5)|tx-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas-|your|zeto|zte-/i.test(
      n == null ? void 0 : n.substr(0, 4)
    )
  )
}
function VO(n) {
  var r = n.prefixCls,
    i = n.align,
    l = n.arrow,
    u = n.arrowPos,
    s = l || {},
    d = s.className,
    g = s.content,
    h = u.x,
    v = h === void 0 ? 0 : h,
    m = u.y,
    S = m === void 0 ? 0 : m,
    b = p.useRef()
  if (!i || !i.points) return null
  var w = { position: 'absolute' }
  if (i.autoArrow !== !1) {
    var x = i.points[0],
      O = i.points[1],
      C = x[0],
      A = x[1],
      R = O[0],
      N = O[1]
    C === R || !['t', 'b'].includes(C)
      ? (w.top = S)
      : C === 't'
        ? (w.top = 0)
        : (w.bottom = 0),
      A === N || !['l', 'r'].includes(A)
        ? (w.left = v)
        : A === 'l'
          ? (w.left = 0)
          : (w.right = 0)
  }
  return p.createElement(
    'div',
    { ref: b, className: $e(''.concat(r, '-arrow'), d), style: w },
    g
  )
}
function UO(n) {
  var r = n.prefixCls,
    i = n.open,
    l = n.zIndex,
    u = n.mask,
    s = n.motion
  return u
    ? p.createElement(
        Ev,
        Dt({}, s, { motionAppear: !0, visible: i, removeOnLeave: !0 }),
        function (d) {
          var g = d.className
          return p.createElement('div', {
            style: { zIndex: l },
            className: $e(''.concat(r, '-mask'), g),
          })
        }
      )
    : null
}
var FO = p.memo(
    function (n) {
      var r = n.children
      return r
    },
    function (n, r) {
      return r.cache
    }
  ),
  qO = p.forwardRef(function (n, r) {
    var i = n.popup,
      l = n.className,
      u = n.prefixCls,
      s = n.style,
      d = n.target,
      g = n.onVisibleChanged,
      h = n.open,
      v = n.keepDom,
      m = n.fresh,
      S = n.onClick,
      b = n.mask,
      w = n.arrow,
      x = n.arrowPos,
      O = n.align,
      C = n.motion,
      A = n.maskMotion,
      R = n.forceRender,
      N = n.getPopupContainer,
      H = n.autoDestroy,
      M = n.portal,
      j = n.zIndex,
      _ = n.onMouseEnter,
      G = n.onMouseLeave,
      P = n.onPointerEnter,
      Y = n.onPointerDownCapture,
      te = n.ready,
      W = n.offsetX,
      ae = n.offsetY,
      k = n.offsetR,
      ne = n.offsetB,
      $ = n.onAlign,
      L = n.onPrepare,
      Z = n.stretch,
      oe = n.targetWidth,
      T = n.targetHeight,
      q = typeof i == 'function' ? i() : i,
      ee = h || v,
      J = (N == null ? void 0 : N.length) > 0,
      I = p.useState(!N || !J),
      ue = se(I, 2),
      ce = ue[0],
      he = ue[1]
    if (
      (jt(
        function () {
          !ce && J && d && he(!0)
        },
        [ce, J, d]
      ),
      !ce)
    )
      return null
    var de = 'auto',
      Se = { left: '-1000vw', top: '-1000vh', right: de, bottom: de }
    if (te || !h) {
      var Le,
        He = O.points,
        Ce =
          O.dynamicInset ||
          ((Le = O._experimental) === null || Le === void 0
            ? void 0
            : Le.dynamicInset),
        Ve = Ce && He[0][1] === 'r',
        qe = Ce && He[0][0] === 'b'
      Ve ? ((Se.right = k), (Se.left = de)) : ((Se.left = W), (Se.right = de)),
        qe
          ? ((Se.bottom = ne), (Se.top = de))
          : ((Se.top = ae), (Se.bottom = de))
    }
    var _e = {}
    return (
      Z &&
        (Z.includes('height') && T
          ? (_e.height = T)
          : Z.includes('minHeight') && T && (_e.minHeight = T),
        Z.includes('width') && oe
          ? (_e.width = oe)
          : Z.includes('minWidth') && oe && (_e.minWidth = oe)),
      h || (_e.pointerEvents = 'none'),
      p.createElement(
        M,
        {
          open: R || ee,
          getContainer:
            N &&
            function () {
              return N(d)
            },
          autoDestroy: H,
        },
        p.createElement(UO, {
          prefixCls: u,
          open: h,
          zIndex: j,
          mask: b,
          motion: A,
        }),
        p.createElement(Vo, { onResize: $, disabled: !h }, function (xe) {
          return p.createElement(
            Ev,
            Dt(
              {
                motionAppear: !0,
                motionEnter: !0,
                motionLeave: !0,
                removeOnLeave: !1,
                forceRender: R,
                leavedClassName: ''.concat(u, '-hidden'),
              },
              C,
              {
                onAppearPrepare: L,
                onEnterPrepare: L,
                visible: h,
                onVisibleChanged: function (De) {
                  var Pe
                  C == null ||
                    (Pe = C.onVisibleChanged) === null ||
                    Pe === void 0 ||
                    Pe.call(C, De),
                    g(De)
                },
              }
            ),
            function (pe, De) {
              var Pe = pe.className,
                _t = pe.style,
                je = $e(u, Pe, l)
              return p.createElement(
                'div',
                {
                  ref: Tc(xe, r, De),
                  className: je,
                  style: K(
                    K(
                      K(
                        K(
                          {
                            '--arrow-x': ''.concat(x.x || 0, 'px'),
                            '--arrow-y': ''.concat(x.y || 0, 'px'),
                          },
                          Se
                        ),
                        _e
                      ),
                      _t
                    ),
                    {},
                    { boxSizing: 'border-box', zIndex: j },
                    s
                  ),
                  onMouseEnter: _,
                  onMouseLeave: G,
                  onPointerEnter: P,
                  onClick: S,
                  onPointerDownCapture: Y,
                },
                w &&
                  p.createElement(VO, {
                    prefixCls: u,
                    arrow: w,
                    arrowPos: x,
                    align: O,
                  }),
                p.createElement(FO, { cache: !h && !m }, q)
              )
            }
          )
        })
      )
    )
  }),
  GO = p.forwardRef(function (n, r) {
    var i = n.children,
      l = n.getTriggerDOMNode,
      u = Rc(i),
      s = p.useCallback(
        function (g) {
          lv(r, l ? l(g) : g)
        },
        [l]
      ),
      d = ov(s, uv(i))
    return u ? p.cloneElement(i, { ref: d }) : i
  }),
  yp = p.createContext(null)
function bp(n) {
  return n ? (Array.isArray(n) ? n : [n]) : []
}
function PO(n, r, i, l) {
  return p.useMemo(
    function () {
      var u = bp(i ?? r),
        s = bp(l ?? r),
        d = new Set(u),
        g = new Set(s)
      return (
        n &&
          (d.has('hover') && (d.delete('hover'), d.add('click')),
          g.has('hover') && (g.delete('hover'), g.add('click'))),
        [d, g]
      )
    },
    [n, r, i, l]
  )
}
function XO() {
  var n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
    r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [],
    i = arguments.length > 2 ? arguments[2] : void 0
  return i ? n[0] === r[0] : n[0] === r[0] && n[1] === r[1]
}
function YO(n, r, i, l) {
  for (var u = i.points, s = Object.keys(n), d = 0; d < s.length; d += 1) {
    var g,
      h = s[d]
    if (XO((g = n[h]) === null || g === void 0 ? void 0 : g.points, u, l))
      return ''.concat(r, '-placement-').concat(h)
  }
  return ''
}
function Sp(n, r, i, l) {
  return (
    r ||
    (i
      ? { motionName: ''.concat(n, '-').concat(i) }
      : l
        ? { motionName: l }
        : null)
  )
}
function Yo(n) {
  return n.ownerDocument.defaultView
}
function nv(n) {
  for (
    var r = [],
      i = n == null ? void 0 : n.parentElement,
      l = ['hidden', 'scroll', 'clip', 'auto'];
    i;

  ) {
    var u = Yo(i).getComputedStyle(i),
      s = u.overflowX,
      d = u.overflowY,
      g = u.overflow
    ;[s, d, g].some(function (h) {
      return l.includes(h)
    }) && r.push(i),
      (i = i.parentElement)
  }
  return r
}
function Bo(n) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1
  return Number.isNaN(n) ? r : n
}
function Co(n) {
  return Bo(parseFloat(n), 0)
}
function Cp(n, r) {
  var i = K({}, n)
  return (
    (r || []).forEach(function (l) {
      if (!(l instanceof HTMLBodyElement || l instanceof HTMLHtmlElement)) {
        var u = Yo(l).getComputedStyle(l),
          s = u.overflow,
          d = u.overflowClipMargin,
          g = u.borderTopWidth,
          h = u.borderBottomWidth,
          v = u.borderLeftWidth,
          m = u.borderRightWidth,
          S = l.getBoundingClientRect(),
          b = l.offsetHeight,
          w = l.clientHeight,
          x = l.offsetWidth,
          O = l.clientWidth,
          C = Co(g),
          A = Co(h),
          R = Co(v),
          N = Co(m),
          H = Bo(Math.round((S.width / x) * 1e3) / 1e3),
          M = Bo(Math.round((S.height / b) * 1e3) / 1e3),
          j = (x - O - R - N) * H,
          _ = (b - w - C - A) * M,
          G = C * M,
          P = A * M,
          Y = R * H,
          te = N * H,
          W = 0,
          ae = 0
        if (s === 'clip') {
          var k = Co(d)
          ;(W = k * H), (ae = k * M)
        }
        var ne = S.x + Y - W,
          $ = S.y + G - ae,
          L = ne + S.width + 2 * W - Y - te - j,
          Z = $ + S.height + 2 * ae - G - P - _
        ;(i.left = Math.max(i.left, ne)),
          (i.top = Math.max(i.top, $)),
          (i.right = Math.min(i.right, L)),
          (i.bottom = Math.min(i.bottom, Z))
      }
    }),
    i
  )
}
function Ep(n) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
    i = ''.concat(r),
    l = i.match(/^(.*)\%$/)
  return l ? n * (parseFloat(l[1]) / 100) : parseFloat(i)
}
function xp(n, r) {
  var i = r || [],
    l = se(i, 2),
    u = l[0],
    s = l[1]
  return [Ep(n.width, u), Ep(n.height, s)]
}
function wp() {
  var n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : ''
  return [n[0], n[1]]
}
function rl(n, r) {
  var i = r[0],
    l = r[1],
    u,
    s
  return (
    i === 't'
      ? (s = n.y)
      : i === 'b'
        ? (s = n.y + n.height)
        : (s = n.y + n.height / 2),
    l === 'l'
      ? (u = n.x)
      : l === 'r'
        ? (u = n.x + n.width)
        : (u = n.x + n.width / 2),
    { x: u, y: s }
  )
}
function Dr(n, r) {
  var i = { t: 'b', b: 't', l: 'r', r: 'l' }
  return n
    .map(function (l, u) {
      return u === r ? i[l] || 'c' : l
    })
    .join('')
}
function kO(n, r, i, l, u, s, d) {
  var g = p.useState({
      ready: !1,
      offsetX: 0,
      offsetY: 0,
      offsetR: 0,
      offsetB: 0,
      arrowX: 0,
      arrowY: 0,
      scaleX: 1,
      scaleY: 1,
      align: u[l] || {},
    }),
    h = se(g, 2),
    v = h[0],
    m = h[1],
    S = p.useRef(0),
    b = p.useMemo(
      function () {
        return r ? nv(r) : []
      },
      [r]
    ),
    w = p.useRef({}),
    x = function () {
      w.current = {}
    }
  n || x()
  var O = Zn(function () {
      if (r && i && n) {
        let Wt = function (Ln, En) {
            var Pa =
                arguments.length > 2 && arguments[2] !== void 0
                  ? arguments[2]
                  : Ut,
              vr = I.x + Ln,
              Xr = I.y + En,
              Xa = vr + Ve,
              fe = Xr + Ce,
              Ee = Math.max(vr, Pa.left),
              lt = Math.max(Xr, Pa.top),
              ot = Math.min(Xa, Pa.right),
              gt = Math.min(fe, Pa.bottom)
            return Math.max(0, (ot - Ee) * (gt - lt))
          },
          _a = function () {
            ;(gn = I.y + Ke), (an = gn + Ce), (tt = I.x + We), (ya = tt + Ve)
          }
        var Qo = Wt,
          Pr = _a,
          R,
          N,
          H,
          M,
          j = r,
          _ = j.ownerDocument,
          G = Yo(j),
          P = G.getComputedStyle(j),
          Y = P.width,
          te = P.height,
          W = P.position,
          ae = j.style.left,
          k = j.style.top,
          ne = j.style.right,
          $ = j.style.bottom,
          L = j.style.overflow,
          Z = K(K({}, u[l]), s),
          oe = _.createElement('div')
        ;(R = j.parentElement) === null || R === void 0 || R.appendChild(oe),
          (oe.style.left = ''.concat(j.offsetLeft, 'px')),
          (oe.style.top = ''.concat(j.offsetTop, 'px')),
          (oe.style.position = W),
          (oe.style.height = ''.concat(j.offsetHeight, 'px')),
          (oe.style.width = ''.concat(j.offsetWidth, 'px')),
          (j.style.left = '0'),
          (j.style.top = '0'),
          (j.style.right = 'auto'),
          (j.style.bottom = 'auto'),
          (j.style.overflow = 'hidden')
        var T
        if (Array.isArray(i)) T = { x: i[0], y: i[1], width: 0, height: 0 }
        else {
          var q,
            ee,
            J = i.getBoundingClientRect()
          ;(J.x = (q = J.x) !== null && q !== void 0 ? q : J.left),
            (J.y = (ee = J.y) !== null && ee !== void 0 ? ee : J.top),
            (T = { x: J.x, y: J.y, width: J.width, height: J.height })
        }
        var I = j.getBoundingClientRect()
        ;(I.x = (N = I.x) !== null && N !== void 0 ? N : I.left),
          (I.y = (H = I.y) !== null && H !== void 0 ? H : I.top)
        var ue = _.documentElement,
          ce = ue.clientWidth,
          he = ue.clientHeight,
          de = ue.scrollWidth,
          Se = ue.scrollHeight,
          Le = ue.scrollTop,
          He = ue.scrollLeft,
          Ce = I.height,
          Ve = I.width,
          qe = T.height,
          _e = T.width,
          xe = { left: 0, top: 0, right: ce, bottom: he },
          pe = { left: -He, top: -Le, right: de - He, bottom: Se - Le },
          De = Z.htmlRegion,
          Pe = 'visible',
          _t = 'visibleFirst'
        De !== 'scroll' && De !== _t && (De = Pe)
        var je = De === _t,
          at = Cp(pe, b),
          Re = Cp(xe, b),
          Ut = De === Pe ? Re : at,
          zt = je ? Re : Ut
        ;(j.style.left = 'auto'),
          (j.style.top = 'auto'),
          (j.style.right = '0'),
          (j.style.bottom = '0')
        var ct = j.getBoundingClientRect()
        ;(j.style.left = ae),
          (j.style.top = k),
          (j.style.right = ne),
          (j.style.bottom = $),
          (j.style.overflow = L),
          (M = j.parentElement) === null || M === void 0 || M.removeChild(oe)
        var rt = Bo(Math.round((Ve / parseFloat(Y)) * 1e3) / 1e3),
          Et = Bo(Math.round((Ce / parseFloat(te)) * 1e3) / 1e3)
        if (rt === 0 || Et === 0 || (To(i) && !aw(i))) return
        var st = Z.offset,
          Xt = Z.targetOffset,
          vt = xp(I, st),
          et = se(vt, 2),
          Me = et[0],
          Oe = et[1],
          Ot = xp(T, Xt),
          ve = se(Ot, 2),
          ye = ve[0],
          $t = ve[1]
        ;(T.x -= ye), (T.y -= $t)
        var Jn = Z.points || [],
          ha = se(Jn, 2),
          Va = ha[0],
          ma = ha[1],
          wn = wp(ma),
          It = wp(Va),
          jn = rl(T, wn),
          Tt = rl(I, It),
          vn = K({}, Z),
          We = jn.x - Tt.x + Me,
          Ke = jn.y - Tt.y + Oe,
          bt = Wt(We, Ke),
          St = Wt(We, Ke, Re),
          Ht = rl(T, ['t', 'l']),
          Xe = rl(I, ['t', 'l']),
          pa = rl(T, ['b', 'r']),
          Ua = rl(I, ['b', 'r']),
          it = Z.overflow || {},
          wt = it.adjustX,
          Yt = it.adjustY,
          kt = it.shiftX,
          nn = it.shiftY,
          On = function (En) {
            return typeof En == 'boolean' ? En : En >= 0
          },
          gn,
          an,
          tt,
          ya
        _a()
        var ea = On(Yt),
          Bt = It[0] === wn[0]
        if (ea && It[0] === 't' && (an > zt.bottom || w.current.bt)) {
          var Rt = Ke
          Bt ? (Rt -= Ce - qe) : (Rt = Ht.y - Ua.y - Oe)
          var mi = Wt(We, Rt),
            pi = Wt(We, Rt, Re)
          mi > bt || (mi === bt && (!je || pi >= St))
            ? ((w.current.bt = !0),
              (Ke = Rt),
              (Oe = -Oe),
              (vn.points = [Dr(It, 0), Dr(wn, 0)]))
            : (w.current.bt = !1)
        }
        if (ea && It[0] === 'b' && (gn < zt.top || w.current.tb)) {
          var Ma = Ke
          Bt ? (Ma += Ce - qe) : (Ma = pa.y - Xe.y - Oe)
          var yi = Wt(We, Ma),
            cr = Wt(We, Ma, Re)
          yi > bt || (yi === bt && (!je || cr >= St))
            ? ((w.current.tb = !0),
              (Ke = Ma),
              (Oe = -Oe),
              (vn.points = [Dr(It, 0), Dr(wn, 0)]))
            : (w.current.tb = !1)
        }
        var Fa = On(wt),
          Tn = It[1] === wn[1]
        if (Fa && It[1] === 'l' && (ya > zt.right || w.current.rl)) {
          var ba = We
          Tn ? (ba -= Ve - _e) : (ba = Ht.x - Ua.x - Me)
          var Fr = Wt(ba, Ke),
            Dn = Wt(ba, Ke, Re)
          Fr > bt || (Fr === bt && (!je || Dn >= St))
            ? ((w.current.rl = !0),
              (We = ba),
              (Me = -Me),
              (vn.points = [Dr(It, 1), Dr(wn, 1)]))
            : (w.current.rl = !1)
        }
        if (Fa && It[1] === 'r' && (tt < zt.left || w.current.lr)) {
          var Hn = We
          Tn ? (Hn += Ve - _e) : (Hn = pa.x - Xe.x - Me)
          var sr = Wt(Hn, Ke),
            bi = Wt(Hn, Ke, Re)
          sr > bt || (sr === bt && (!je || bi >= St))
            ? ((w.current.lr = !0),
              (We = Hn),
              (Me = -Me),
              (vn.points = [Dr(It, 1), Dr(wn, 1)]))
            : (w.current.lr = !1)
        }
        _a()
        var Bn = kt === !0 ? 0 : kt
        typeof Bn == 'number' &&
          (tt < Re.left &&
            ((We -= tt - Re.left - Me),
            T.x + _e < Re.left + Bn && (We += T.x - Re.left + _e - Bn)),
          ya > Re.right &&
            ((We -= ya - Re.right - Me),
            T.x > Re.right - Bn && (We += T.x - Re.right + Bn)))
        var At = nn === !0 ? 0 : nn
        typeof At == 'number' &&
          (gn < Re.top &&
            ((Ke -= gn - Re.top - Oe),
            T.y + qe < Re.top + At && (Ke += T.y - Re.top + qe - At)),
          an > Re.bottom &&
            ((Ke -= an - Re.bottom - Oe),
            T.y > Re.bottom - At && (Ke += T.y - Re.bottom + At)))
        var qa = I.x + We,
          fr = qa + Ve,
          Cn = I.y + Ke,
          Si = Cn + Ce,
          Ga = T.x,
          El = Ga + _e,
          rn = T.y,
          qr = rn + qe,
          Ci = Math.max(qa, Ga),
          Gr = Math.min(fr, El),
          Sa = (Ci + Gr) / 2,
          Ei = Sa - qa,
          xi = Math.max(Cn, rn),
          Ca = Math.min(Si, qr),
          xl = (xi + Ca) / 2,
          wi = xl - Cn
        d == null || d(r, vn)
        var dr = ct.right - I.x - (We + I.width),
          Rn = ct.bottom - I.y - (Ke + I.height)
        rt === 1 && ((We = Math.round(We)), (dr = Math.round(dr))),
          Et === 1 && ((Ke = Math.round(Ke)), (Rn = Math.round(Rn)))
        var wl = {
          ready: !0,
          offsetX: We / rt,
          offsetY: Ke / Et,
          offsetR: dr / rt,
          offsetB: Rn / Et,
          arrowX: Ei / rt,
          arrowY: wi / Et,
          scaleX: rt,
          scaleY: Et,
          align: vn,
        }
        m(wl)
      }
    }),
    C = function () {
      S.current += 1
      var N = S.current
      Promise.resolve().then(function () {
        S.current === N && O()
      })
    },
    A = function () {
      m(function (N) {
        return K(K({}, N), {}, { ready: !1 })
      })
    }
  return (
    jt(A, [l]),
    jt(
      function () {
        n || A()
      },
      [n]
    ),
    [
      v.ready,
      v.offsetX,
      v.offsetY,
      v.offsetR,
      v.offsetB,
      v.arrowX,
      v.arrowY,
      v.scaleX,
      v.scaleY,
      v.align,
      C,
    ]
  )
}
function QO(n, r, i, l, u) {
  jt(
    function () {
      if (n && r && i) {
        let b = function () {
          l(), u()
        }
        var S = b,
          s = r,
          d = i,
          g = nv(s),
          h = nv(d),
          v = Yo(d),
          m = new Set([v].concat(be(g), be(h)))
        return (
          m.forEach(function (w) {
            w.addEventListener('scroll', b, { passive: !0 })
          }),
          v.addEventListener('resize', b, { passive: !0 }),
          l(),
          function () {
            m.forEach(function (w) {
              w.removeEventListener('scroll', b),
                v.removeEventListener('resize', b)
            })
          }
        )
      }
    },
    [n, r, i]
  )
}
function ZO(n, r, i, l, u, s, d, g) {
  var h = p.useRef(n)
  h.current = n
  var v = p.useRef(!1)
  p.useEffect(
    function () {
      if (r && l && (!u || s)) {
        var S = function () {
            v.current = !1
          },
          b = function (C) {
            var A
            h.current &&
              !d(
                ((A = C.composedPath) === null ||
                A === void 0 ||
                (A = A.call(C)) === null ||
                A === void 0
                  ? void 0
                  : A[0]) || C.target
              ) &&
              !v.current &&
              g(!1)
          },
          w = Yo(l)
        w.addEventListener('pointerdown', S, !0),
          w.addEventListener('mousedown', b, !0),
          w.addEventListener('contextmenu', b, !0)
        var x = Ec(i)
        return (
          x &&
            (x.addEventListener('mousedown', b, !0),
            x.addEventListener('contextmenu', b, !0)),
          function () {
            w.removeEventListener('pointerdown', S, !0),
              w.removeEventListener('mousedown', b, !0),
              w.removeEventListener('contextmenu', b, !0),
              x &&
                (x.removeEventListener('mousedown', b, !0),
                x.removeEventListener('contextmenu', b, !0))
          }
        )
      }
    },
    [r, i, l, u, s]
  )
  function m() {
    v.current = !0
  }
  return m
}
var KO = [
  'prefixCls',
  'children',
  'action',
  'showAction',
  'hideAction',
  'popupVisible',
  'defaultPopupVisible',
  'onPopupVisibleChange',
  'afterPopupVisibleChange',
  'mouseEnterDelay',
  'mouseLeaveDelay',
  'focusDelay',
  'blurDelay',
  'mask',
  'maskClosable',
  'getPopupContainer',
  'forceRender',
  'autoDestroy',
  'destroyPopupOnHide',
  'popup',
  'popupClassName',
  'popupStyle',
  'popupPlacement',
  'builtinPlacements',
  'popupAlign',
  'zIndex',
  'stretch',
  'getPopupClassNameFromAlign',
  'fresh',
  'alignPoint',
  'onPopupClick',
  'onPopupAlign',
  'arrow',
  'popupMotion',
  'maskMotion',
  'popupTransitionName',
  'popupAnimation',
  'maskTransitionName',
  'maskAnimation',
  'className',
  'getTriggerDOMNode',
]
function IO() {
  var n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : db,
    r = p.forwardRef(function (i, l) {
      var u = i.prefixCls,
        s = u === void 0 ? 'rc-trigger-popup' : u,
        d = i.children,
        g = i.action,
        h = g === void 0 ? 'hover' : g,
        v = i.showAction,
        m = i.hideAction,
        S = i.popupVisible,
        b = i.defaultPopupVisible,
        w = i.onPopupVisibleChange,
        x = i.afterPopupVisibleChange,
        O = i.mouseEnterDelay,
        C = i.mouseLeaveDelay,
        A = C === void 0 ? 0.1 : C,
        R = i.focusDelay,
        N = i.blurDelay,
        H = i.mask,
        M = i.maskClosable,
        j = M === void 0 ? !0 : M,
        _ = i.getPopupContainer,
        G = i.forceRender,
        P = i.autoDestroy,
        Y = i.destroyPopupOnHide,
        te = i.popup,
        W = i.popupClassName,
        ae = i.popupStyle,
        k = i.popupPlacement,
        ne = i.builtinPlacements,
        $ = ne === void 0 ? {} : ne,
        L = i.popupAlign,
        Z = i.zIndex,
        oe = i.stretch,
        T = i.getPopupClassNameFromAlign,
        q = i.fresh,
        ee = i.alignPoint,
        J = i.onPopupClick,
        I = i.onPopupAlign,
        ue = i.arrow,
        ce = i.popupMotion,
        he = i.maskMotion,
        de = i.popupTransitionName,
        Se = i.popupAnimation,
        Le = i.maskTransitionName,
        He = i.maskAnimation,
        Ce = i.className,
        Ve = i.getTriggerDOMNode,
        qe = Wn(i, KO),
        _e = P || Y || !1,
        xe = p.useState(!1),
        pe = se(xe, 2),
        De = pe[0],
        Pe = pe[1]
      jt(function () {
        Pe(LO())
      }, [])
      var _t = p.useRef({}),
        je = p.useContext(yp),
        at = p.useMemo(
          function () {
            return {
              registerSubPopup: function (Ee, lt) {
                ;(_t.current[Ee] = lt),
                  je == null || je.registerSubPopup(Ee, lt)
              },
            }
          },
          [je]
        ),
        Re = vb(),
        Ut = p.useState(null),
        zt = se(Ut, 2),
        ct = zt[0],
        rt = zt[1],
        Et = p.useRef(null),
        st = Zn(function (fe) {
          ;(Et.current = fe),
            To(fe) && ct !== fe && rt(fe),
            je == null || je.registerSubPopup(Re, fe)
        }),
        Xt = p.useState(null),
        vt = se(Xt, 2),
        et = vt[0],
        Me = vt[1],
        Oe = p.useRef(null),
        Ot = Zn(function (fe) {
          To(fe) && et !== fe && (Me(fe), (Oe.current = fe))
        }),
        ve = p.Children.only(d),
        ye = (ve == null ? void 0 : ve.props) || {},
        $t = {},
        Jn = Zn(function (fe) {
          var Ee,
            lt,
            ot = et
          return (
            (ot == null ? void 0 : ot.contains(fe)) ||
            ((Ee = Ec(ot)) === null || Ee === void 0 ? void 0 : Ee.host) ===
              fe ||
            fe === ot ||
            (ct == null ? void 0 : ct.contains(fe)) ||
            ((lt = Ec(ct)) === null || lt === void 0 ? void 0 : lt.host) ===
              fe ||
            fe === ct ||
            Object.values(_t.current).some(function (gt) {
              return (gt == null ? void 0 : gt.contains(fe)) || fe === gt
            })
          )
        }),
        ha = Sp(s, ce, Se, de),
        Va = Sp(s, he, He, Le),
        ma = p.useState(b || !1),
        wn = se(ma, 2),
        It = wn[0],
        jn = wn[1],
        Tt = S ?? It,
        vn = Zn(function (fe) {
          S === void 0 && jn(fe)
        })
      jt(
        function () {
          jn(S || !1)
        },
        [S]
      )
      var We = p.useRef(Tt)
      We.current = Tt
      var Ke = p.useRef([])
      Ke.current = []
      var bt = Zn(function (fe) {
          var Ee
          vn(fe),
            ((Ee = Ke.current[Ke.current.length - 1]) !== null && Ee !== void 0
              ? Ee
              : Tt) !== fe && (Ke.current.push(fe), w == null || w(fe))
        }),
        St = p.useRef(),
        Ht = function () {
          clearTimeout(St.current)
        },
        Xe = function (Ee) {
          var lt =
            arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0
          Ht(),
            lt === 0
              ? bt(Ee)
              : (St.current = setTimeout(function () {
                  bt(Ee)
                }, lt * 1e3))
        }
      p.useEffect(function () {
        return Ht
      }, [])
      var pa = p.useState(!1),
        Ua = se(pa, 2),
        it = Ua[0],
        wt = Ua[1]
      jt(
        function (fe) {
          ;(!fe || Tt) && wt(!0)
        },
        [Tt]
      )
      var Yt = p.useState(null),
        kt = se(Yt, 2),
        nn = kt[0],
        On = kt[1],
        gn = p.useState(null),
        an = se(gn, 2),
        tt = an[0],
        ya = an[1],
        ea = function (Ee) {
          ya([Ee.clientX, Ee.clientY])
        },
        Bt = kO(Tt, ct, ee && tt !== null ? tt : et, k, $, L, I),
        Rt = se(Bt, 11),
        mi = Rt[0],
        pi = Rt[1],
        Ma = Rt[2],
        yi = Rt[3],
        cr = Rt[4],
        Fa = Rt[5],
        Tn = Rt[6],
        ba = Rt[7],
        Fr = Rt[8],
        Dn = Rt[9],
        Hn = Rt[10],
        sr = PO(De, h, v, m),
        bi = se(sr, 2),
        Bn = bi[0],
        At = bi[1],
        qa = Bn.has('click'),
        fr = At.has('click') || At.has('contextMenu'),
        Cn = Zn(function () {
          it || Hn()
        }),
        Si = function () {
          We.current && ee && fr && Xe(!1)
        }
      QO(Tt, et, ct, Cn, Si),
        jt(
          function () {
            Cn()
          },
          [tt, k]
        ),
        jt(
          function () {
            Tt && !($ != null && $[k]) && Cn()
          },
          [JSON.stringify(L)]
        )
      var Ga = p.useMemo(
        function () {
          var fe = YO($, s, Dn, ee)
          return $e(fe, T == null ? void 0 : T(Dn))
        },
        [Dn, T, $, s, ee]
      )
      p.useImperativeHandle(l, function () {
        return {
          nativeElement: Oe.current,
          popupElement: Et.current,
          forceAlign: Cn,
        }
      })
      var El = p.useState(0),
        rn = se(El, 2),
        qr = rn[0],
        Ci = rn[1],
        Gr = p.useState(0),
        Sa = se(Gr, 2),
        Ei = Sa[0],
        xi = Sa[1],
        Ca = function () {
          if (oe && et) {
            var Ee = et.getBoundingClientRect()
            Ci(Ee.width), xi(Ee.height)
          }
        },
        xl = function () {
          Ca(), Cn()
        },
        wi = function (Ee) {
          wt(!1), Hn(), x == null || x(Ee)
        },
        dr = function () {
          return new Promise(function (Ee) {
            Ca(),
              On(function () {
                return Ee
              })
          })
        }
      jt(
        function () {
          nn && (Hn(), nn(), On(null))
        },
        [nn]
      )
      function Rn(fe, Ee, lt, ot) {
        $t[fe] = function (gt) {
          var Ya
          ot == null || ot(gt), Xe(Ee, lt)
          for (
            var Oi = arguments.length,
              Yr = new Array(Oi > 1 ? Oi - 1 : 0),
              ka = 1;
            ka < Oi;
            ka++
          )
            Yr[ka - 1] = arguments[ka]
          ;(Ya = ye[fe]) === null ||
            Ya === void 0 ||
            Ya.call.apply(Ya, [ye, gt].concat(Yr))
        }
      }
      ;(qa || fr) &&
        ($t.onClick = function (fe) {
          var Ee
          We.current && fr ? Xe(!1) : !We.current && qa && (ea(fe), Xe(!0))
          for (
            var lt = arguments.length,
              ot = new Array(lt > 1 ? lt - 1 : 0),
              gt = 1;
            gt < lt;
            gt++
          )
            ot[gt - 1] = arguments[gt]
          ;(Ee = ye.onClick) === null ||
            Ee === void 0 ||
            Ee.call.apply(Ee, [ye, fe].concat(ot))
        })
      var wl = ZO(Tt, fr, et, ct, H, j, Jn, Xe),
        Qo = Bn.has('hover'),
        Pr = At.has('hover'),
        Wt,
        _a
      Qo &&
        (Rn('onMouseEnter', !0, O, function (fe) {
          ea(fe)
        }),
        Rn('onPointerEnter', !0, O, function (fe) {
          ea(fe)
        }),
        (Wt = function (Ee) {
          ;(Tt || it) &&
            ct !== null &&
            ct !== void 0 &&
            ct.contains(Ee.target) &&
            Xe(!0, O)
        }),
        ee &&
          ($t.onMouseMove = function (fe) {
            var Ee
            ;(Ee = ye.onMouseMove) === null || Ee === void 0 || Ee.call(ye, fe)
          })),
        Pr &&
          (Rn('onMouseLeave', !1, A),
          Rn('onPointerLeave', !1, A),
          (_a = function () {
            Xe(!1, A)
          })),
        Bn.has('focus') && Rn('onFocus', !0, R),
        At.has('focus') && Rn('onBlur', !1, N),
        Bn.has('contextMenu') &&
          ($t.onContextMenu = function (fe) {
            var Ee
            We.current && At.has('contextMenu') ? Xe(!1) : (ea(fe), Xe(!0)),
              fe.preventDefault()
            for (
              var lt = arguments.length,
                ot = new Array(lt > 1 ? lt - 1 : 0),
                gt = 1;
              gt < lt;
              gt++
            )
              ot[gt - 1] = arguments[gt]
            ;(Ee = ye.onContextMenu) === null ||
              Ee === void 0 ||
              Ee.call.apply(Ee, [ye, fe].concat(ot))
          }),
        Ce && ($t.className = $e(ye.className, Ce))
      var Ln = K(K({}, ye), $t),
        En = {},
        Pa = [
          'onContextMenu',
          'onClick',
          'onMouseDown',
          'onTouchStart',
          'onMouseEnter',
          'onMouseLeave',
          'onFocus',
          'onBlur',
        ]
      Pa.forEach(function (fe) {
        qe[fe] &&
          (En[fe] = function () {
            for (
              var Ee, lt = arguments.length, ot = new Array(lt), gt = 0;
              gt < lt;
              gt++
            )
              ot[gt] = arguments[gt]
            ;(Ee = Ln[fe]) === null ||
              Ee === void 0 ||
              Ee.call.apply(Ee, [Ln].concat(ot)),
              qe[fe].apply(qe, ot)
          })
      })
      var vr = p.cloneElement(ve, K(K({}, Ln), En)),
        Xr = { x: Fa, y: Tn },
        Xa = ue ? K({}, ue !== !0 ? ue : {}) : null
      return p.createElement(
        p.Fragment,
        null,
        p.createElement(
          Vo,
          { disabled: !Tt, ref: Ot, onResize: xl },
          p.createElement(GO, { getTriggerDOMNode: Ve }, vr)
        ),
        p.createElement(
          yp.Provider,
          { value: at },
          p.createElement(qO, {
            portal: n,
            ref: st,
            prefixCls: s,
            popup: te,
            className: $e(W, Ga),
            style: ae,
            target: et,
            onMouseEnter: Wt,
            onMouseLeave: _a,
            onPointerEnter: Wt,
            zIndex: Z,
            open: Tt,
            keepDom: it,
            fresh: q,
            onClick: J,
            onPointerDownCapture: wl,
            mask: H,
            motion: ha,
            maskMotion: Va,
            onVisibleChanged: wi,
            onPrepare: dr,
            forceRender: G,
            autoDestroy: _e,
            getPopupContainer: _,
            align: Dn,
            arrow: Xa,
            arrowPos: Xr,
            ready: mi,
            offsetX: pi,
            offsetY: Ma,
            offsetR: yi,
            offsetB: cr,
            onAlign: Cn,
            stretch: oe,
            targetWidth: qr / ba,
            targetHeight: Ei / Fr,
          })
        )
      )
    })
  return r
}
const WO = IO(db)
function JO(n, r, i) {
  return $e({
    [`${n}-status-success`]: r === 'success',
    [`${n}-status-warning`]: r === 'warning',
    [`${n}-status-error`]: r === 'error',
    [`${n}-status-validating`]: r === 'validating',
    [`${n}-has-feedback`]: i,
  })
}
const eT = (n, r) => r || n,
  tT = (n, r, i = void 0) => {
    var l, u
    const { variant: s, [n]: d } = p.useContext(Nn),
      g = p.useContext(DO),
      h = d == null ? void 0 : d.variant
    let v
    typeof r < 'u'
      ? (v = r)
      : i === !1
        ? (v = 'borderless')
        : (v =
            (u = (l = g ?? h) !== null && l !== void 0 ? l : s) !== null &&
            u !== void 0
              ? u
              : 'outlined')
    const m = Cx.includes(v)
    return [v, m]
  }
var nT = {
    icon: {
      tag: 'svg',
      attrs: { viewBox: '64 64 896 896', focusable: 'false' },
      children: [
        {
          tag: 'path',
          attrs: {
            d: 'M912 190h-69.9c-9.8 0-19.1 4.5-25.1 12.2L404.7 724.5 207 474a32 32 0 00-25.1-12.2H112c-6.7 0-10.4 7.7-6.3 12.9l273.9 347c12.8 16.2 37.4 16.2 50.3 0l488.4-618.9c4.1-5.1.4-12.8-6.3-12.8z',
          },
        },
      ],
    },
    name: 'check',
    theme: 'outlined',
  },
  aT = function (r, i) {
    return p.createElement(ga, Dt({}, r, { ref: i, icon: nT }))
  },
  rT = p.forwardRef(aT)
const iT = (n, r) => {
    typeof (n == null ? void 0 : n.addEventListener) < 'u'
      ? n.addEventListener('change', r)
      : typeof (n == null ? void 0 : n.addListener) < 'u' && n.addListener(r)
  },
  lT = (n, r) => {
    typeof (n == null ? void 0 : n.removeEventListener) < 'u'
      ? n.removeEventListener('change', r)
      : typeof (n == null ? void 0 : n.removeListener) < 'u' &&
        n.removeListener(r)
  }
function Sb(n) {
  var r = n.children,
    i = n.prefixCls,
    l = n.id,
    u = n.overlayInnerStyle,
    s = n.bodyClassName,
    d = n.className,
    g = n.style
  return p.createElement(
    'div',
    { className: $e(''.concat(i, '-content'), d), style: g },
    p.createElement(
      'div',
      {
        className: $e(''.concat(i, '-inner'), s),
        id: l,
        role: 'tooltip',
        style: u,
      },
      typeof r == 'function' ? r() : r
    )
  )
}
var il = { shiftX: 64, adjustY: 1 },
  ll = { adjustX: 1, shiftY: !0 },
  sa = [0, 0],
  oT = {
    left: {
      points: ['cr', 'cl'],
      overflow: ll,
      offset: [-4, 0],
      targetOffset: sa,
    },
    right: {
      points: ['cl', 'cr'],
      overflow: ll,
      offset: [4, 0],
      targetOffset: sa,
    },
    top: {
      points: ['bc', 'tc'],
      overflow: il,
      offset: [0, -4],
      targetOffset: sa,
    },
    bottom: {
      points: ['tc', 'bc'],
      overflow: il,
      offset: [0, 4],
      targetOffset: sa,
    },
    topLeft: {
      points: ['bl', 'tl'],
      overflow: il,
      offset: [0, -4],
      targetOffset: sa,
    },
    leftTop: {
      points: ['tr', 'tl'],
      overflow: ll,
      offset: [-4, 0],
      targetOffset: sa,
    },
    topRight: {
      points: ['br', 'tr'],
      overflow: il,
      offset: [0, -4],
      targetOffset: sa,
    },
    rightTop: {
      points: ['tl', 'tr'],
      overflow: ll,
      offset: [4, 0],
      targetOffset: sa,
    },
    bottomRight: {
      points: ['tr', 'br'],
      overflow: il,
      offset: [0, 4],
      targetOffset: sa,
    },
    rightBottom: {
      points: ['bl', 'br'],
      overflow: ll,
      offset: [4, 0],
      targetOffset: sa,
    },
    bottomLeft: {
      points: ['tl', 'bl'],
      overflow: il,
      offset: [0, 4],
      targetOffset: sa,
    },
    leftBottom: {
      points: ['br', 'bl'],
      overflow: ll,
      offset: [-4, 0],
      targetOffset: sa,
    },
  },
  uT = [
    'overlayClassName',
    'trigger',
    'mouseEnterDelay',
    'mouseLeaveDelay',
    'overlayStyle',
    'prefixCls',
    'children',
    'onVisibleChange',
    'afterVisibleChange',
    'transitionName',
    'animation',
    'motion',
    'placement',
    'align',
    'destroyTooltipOnHide',
    'defaultVisible',
    'getTooltipContainer',
    'overlayInnerStyle',
    'arrowContent',
    'overlay',
    'id',
    'showArrow',
    'classNames',
    'styles',
  ],
  cT = function (r, i) {
    var l = r.overlayClassName,
      u = r.trigger,
      s = u === void 0 ? ['hover'] : u,
      d = r.mouseEnterDelay,
      g = d === void 0 ? 0 : d,
      h = r.mouseLeaveDelay,
      v = h === void 0 ? 0.1 : h,
      m = r.overlayStyle,
      S = r.prefixCls,
      b = S === void 0 ? 'rc-tooltip' : S,
      w = r.children,
      x = r.onVisibleChange,
      O = r.afterVisibleChange,
      C = r.transitionName,
      A = r.animation,
      R = r.motion,
      N = r.placement,
      H = N === void 0 ? 'right' : N,
      M = r.align,
      j = M === void 0 ? {} : M,
      _ = r.destroyTooltipOnHide,
      G = _ === void 0 ? !1 : _,
      P = r.defaultVisible,
      Y = r.getTooltipContainer,
      te = r.overlayInnerStyle
    r.arrowContent
    var W = r.overlay,
      ae = r.id,
      k = r.showArrow,
      ne = k === void 0 ? !0 : k,
      $ = r.classNames,
      L = r.styles,
      Z = Wn(r, uT),
      oe = vb(ae),
      T = p.useRef(null)
    p.useImperativeHandle(i, function () {
      return T.current
    })
    var q = K({}, Z)
    'visible' in r && (q.popupVisible = r.visible)
    var ee = function () {
        return p.createElement(
          Sb,
          {
            key: 'content',
            prefixCls: b,
            id: oe,
            bodyClassName: $ == null ? void 0 : $.body,
            overlayInnerStyle: K(K({}, te), L == null ? void 0 : L.body),
          },
          W
        )
      },
      J = function () {
        var ue = p.Children.only(w),
          ce = (ue == null ? void 0 : ue.props) || {},
          he = K(K({}, ce), {}, { 'aria-describedby': W ? oe : null })
        return p.cloneElement(w, he)
      }
    return p.createElement(
      WO,
      Dt(
        {
          popupClassName: $e(l, $ == null ? void 0 : $.root),
          prefixCls: b,
          popup: ee,
          action: s,
          builtinPlacements: oT,
          popupPlacement: H,
          ref: T,
          popupAlign: j,
          getPopupContainer: Y,
          onPopupVisibleChange: x,
          afterPopupVisibleChange: O,
          popupTransitionName: C,
          popupAnimation: A,
          popupMotion: R,
          defaultPopupVisible: P,
          autoDestroy: G,
          mouseLeaveDelay: v,
          popupStyle: K(K({}, m), L == null ? void 0 : L.root),
          mouseEnterDelay: g,
          arrow: ne,
        },
        q
      ),
      J()
    )
  }
const sT = p.forwardRef(cT)
function fT(n) {
  const { sizePopupArrow: r, borderRadiusXS: i, borderRadiusOuter: l } = n,
    u = r / 2,
    s = 0,
    d = u,
    g = (l * 1) / Math.sqrt(2),
    h = u - l * (1 - 1 / Math.sqrt(2)),
    v = u - i * (1 / Math.sqrt(2)),
    m = l * (Math.sqrt(2) - 1) + i * (1 / Math.sqrt(2)),
    S = 2 * u - v,
    b = m,
    w = 2 * u - g,
    x = h,
    O = 2 * u - s,
    C = d,
    A = u * Math.sqrt(2) + l * (Math.sqrt(2) - 2),
    R = l * (Math.sqrt(2) - 1),
    N = `polygon(${R}px 100%, 50% ${R}px, ${2 * u - R}px 100%, ${R}px 100%)`,
    H = `path('M ${s} ${d} A ${l} ${l} 0 0 0 ${g} ${h} L ${v} ${m} A ${i} ${i} 0 0 1 ${S} ${b} L ${w} ${x} A ${l} ${l} 0 0 0 ${O} ${C} Z')`
  return { arrowShadowWidth: A, arrowPath: H, arrowPolygon: N }
}
const dT = (n, r, i) => {
    const {
      sizePopupArrow: l,
      arrowPolygon: u,
      arrowPath: s,
      arrowShadowWidth: d,
      borderRadiusXS: g,
      calc: h,
    } = n
    return {
      pointerEvents: 'none',
      width: l,
      height: l,
      overflow: 'hidden',
      '&::before': {
        position: 'absolute',
        bottom: 0,
        insetInlineStart: 0,
        width: l,
        height: h(l).div(2).equal(),
        background: r,
        clipPath: { _multi_value_: !0, value: [u, s] },
        content: '""',
      },
      '&::after': {
        content: '""',
        position: 'absolute',
        width: d,
        height: d,
        bottom: 0,
        insetInline: 0,
        margin: 'auto',
        borderRadius: { _skip_check_: !0, value: `0 0 ${Ze(g)} 0` },
        transform: 'translateY(50%) rotate(-135deg)',
        boxShadow: i,
        zIndex: 0,
        background: 'transparent',
      },
    }
  },
  Cb = 8
function Eb(n) {
  const { contentRadius: r, limitVerticalRadius: i } = n,
    l = r > 12 ? r + 2 : 12
  return { arrowOffsetHorizontal: l, arrowOffsetVertical: i ? Cb : l }
}
function ic(n, r) {
  return n ? r : {}
}
function vT(n, r, i) {
  const {
      componentCls: l,
      boxShadowPopoverArrow: u,
      arrowOffsetVertical: s,
      arrowOffsetHorizontal: d,
    } = n,
    {
      arrowDistance: g = 0,
      arrowPlacement: h = { left: !0, right: !0, top: !0, bottom: !0 },
    } = {}
  return {
    [l]: Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            {
              [`${l}-arrow`]: [
                Object.assign(
                  Object.assign(
                    { position: 'absolute', zIndex: 1, display: 'block' },
                    dT(n, r, u)
                  ),
                  { '&:before': { background: r } }
                ),
              ],
            },
            ic(!!h.top, {
              [[
                `&-placement-top > ${l}-arrow`,
                `&-placement-topLeft > ${l}-arrow`,
                `&-placement-topRight > ${l}-arrow`,
              ].join(',')]: {
                bottom: g,
                transform: 'translateY(100%) rotate(180deg)',
              },
              [`&-placement-top > ${l}-arrow`]: {
                left: { _skip_check_: !0, value: '50%' },
                transform: 'translateX(-50%) translateY(100%) rotate(180deg)',
              },
              '&-placement-topLeft': {
                '--arrow-offset-horizontal': d,
                [`> ${l}-arrow`]: { left: { _skip_check_: !0, value: d } },
              },
              '&-placement-topRight': {
                '--arrow-offset-horizontal': `calc(100% - ${Ze(d)})`,
                [`> ${l}-arrow`]: { right: { _skip_check_: !0, value: d } },
              },
            })
          ),
          ic(!!h.bottom, {
            [[
              `&-placement-bottom > ${l}-arrow`,
              `&-placement-bottomLeft > ${l}-arrow`,
              `&-placement-bottomRight > ${l}-arrow`,
            ].join(',')]: { top: g, transform: 'translateY(-100%)' },
            [`&-placement-bottom > ${l}-arrow`]: {
              left: { _skip_check_: !0, value: '50%' },
              transform: 'translateX(-50%) translateY(-100%)',
            },
            '&-placement-bottomLeft': {
              '--arrow-offset-horizontal': d,
              [`> ${l}-arrow`]: { left: { _skip_check_: !0, value: d } },
            },
            '&-placement-bottomRight': {
              '--arrow-offset-horizontal': `calc(100% - ${Ze(d)})`,
              [`> ${l}-arrow`]: { right: { _skip_check_: !0, value: d } },
            },
          })
        ),
        ic(!!h.left, {
          [[
            `&-placement-left > ${l}-arrow`,
            `&-placement-leftTop > ${l}-arrow`,
            `&-placement-leftBottom > ${l}-arrow`,
          ].join(',')]: {
            right: { _skip_check_: !0, value: g },
            transform: 'translateX(100%) rotate(90deg)',
          },
          [`&-placement-left > ${l}-arrow`]: {
            top: { _skip_check_: !0, value: '50%' },
            transform: 'translateY(-50%) translateX(100%) rotate(90deg)',
          },
          [`&-placement-leftTop > ${l}-arrow`]: { top: s },
          [`&-placement-leftBottom > ${l}-arrow`]: { bottom: s },
        })
      ),
      ic(!!h.right, {
        [[
          `&-placement-right > ${l}-arrow`,
          `&-placement-rightTop > ${l}-arrow`,
          `&-placement-rightBottom > ${l}-arrow`,
        ].join(',')]: {
          left: { _skip_check_: !0, value: g },
          transform: 'translateX(-100%) rotate(-90deg)',
        },
        [`&-placement-right > ${l}-arrow`]: {
          top: { _skip_check_: !0, value: '50%' },
          transform: 'translateY(-50%) translateX(-100%) rotate(-90deg)',
        },
        [`&-placement-rightTop > ${l}-arrow`]: { top: s },
        [`&-placement-rightBottom > ${l}-arrow`]: { bottom: s },
      })
    ),
  }
}
function gT(n, r, i, l) {
  if (l === !1) return { adjustX: !1, adjustY: !1 }
  const u = l && typeof l == 'object' ? l : {},
    s = {}
  switch (n) {
    case 'top':
    case 'bottom':
      ;(s.shiftX = r.arrowOffsetHorizontal * 2 + i),
        (s.shiftY = !0),
        (s.adjustY = !0)
      break
    case 'left':
    case 'right':
      ;(s.shiftY = r.arrowOffsetVertical * 2 + i),
        (s.shiftX = !0),
        (s.adjustX = !0)
      break
  }
  const d = Object.assign(Object.assign({}, s), u)
  return d.shiftX || (d.adjustX = !0), d.shiftY || (d.adjustY = !0), d
}
const Op = {
    left: { points: ['cr', 'cl'] },
    right: { points: ['cl', 'cr'] },
    top: { points: ['bc', 'tc'] },
    bottom: { points: ['tc', 'bc'] },
    topLeft: { points: ['bl', 'tl'] },
    leftTop: { points: ['tr', 'tl'] },
    topRight: { points: ['br', 'tr'] },
    rightTop: { points: ['tl', 'tr'] },
    bottomRight: { points: ['tr', 'br'] },
    rightBottom: { points: ['bl', 'br'] },
    bottomLeft: { points: ['tl', 'bl'] },
    leftBottom: { points: ['br', 'bl'] },
  },
  hT = {
    topLeft: { points: ['bl', 'tc'] },
    leftTop: { points: ['tr', 'cl'] },
    topRight: { points: ['br', 'tc'] },
    rightTop: { points: ['tl', 'cr'] },
    bottomRight: { points: ['tr', 'bc'] },
    rightBottom: { points: ['bl', 'cr'] },
    bottomLeft: { points: ['tl', 'bc'] },
    leftBottom: { points: ['br', 'cl'] },
  },
  mT = new Set([
    'topLeft',
    'topRight',
    'bottomLeft',
    'bottomRight',
    'leftTop',
    'leftBottom',
    'rightTop',
    'rightBottom',
  ])
function pT(n) {
  const {
      arrowWidth: r,
      autoAdjustOverflow: i,
      arrowPointAtCenter: l,
      offset: u,
      borderRadius: s,
    } = n,
    d = r / 2,
    g = {}
  return (
    Object.keys(Op).forEach((h) => {
      const v = (l && hT[h]) || Op[h],
        m = Object.assign(Object.assign({}, v), {
          offset: [0, 0],
          dynamicInset: !0,
        })
      switch (((g[h] = m), mT.has(h) && (m.autoArrow = !1), h)) {
        case 'top':
        case 'topLeft':
        case 'topRight':
          m.offset[1] = -d - u
          break
        case 'bottom':
        case 'bottomLeft':
        case 'bottomRight':
          m.offset[1] = d + u
          break
        case 'left':
        case 'leftTop':
        case 'leftBottom':
          m.offset[0] = -d - u
          break
        case 'right':
        case 'rightTop':
        case 'rightBottom':
          m.offset[0] = d + u
          break
      }
      const S = Eb({ contentRadius: s, limitVerticalRadius: !0 })
      if (l)
        switch (h) {
          case 'topLeft':
          case 'bottomLeft':
            m.offset[0] = -S.arrowOffsetHorizontal - d
            break
          case 'topRight':
          case 'bottomRight':
            m.offset[0] = S.arrowOffsetHorizontal + d
            break
          case 'leftTop':
          case 'rightTop':
            m.offset[1] = -S.arrowOffsetHorizontal * 2 + d
            break
          case 'leftBottom':
          case 'rightBottom':
            m.offset[1] = S.arrowOffsetHorizontal * 2 - d
            break
        }
      ;(m.overflow = gT(h, S, r, i)), (m.htmlRegion = 'visibleFirst')
    }),
    g
  )
}
const yT = (n) => {
    const {
        calc: r,
        componentCls: i,
        tooltipMaxWidth: l,
        tooltipColor: u,
        tooltipBg: s,
        tooltipBorderRadius: d,
        zIndexPopup: g,
        controlHeight: h,
        boxShadowSecondary: v,
        paddingSM: m,
        paddingXS: S,
        arrowOffsetHorizontal: b,
        sizePopupArrow: w,
      } = n,
      x = r(d).add(w).add(b).equal(),
      O = r(d).mul(2).add(w).equal()
    return [
      {
        [i]: Object.assign(
          Object.assign(
            Object.assign(Object.assign({}, Sv(n)), {
              position: 'absolute',
              zIndex: g,
              display: 'block',
              width: 'max-content',
              maxWidth: l,
              visibility: 'visible',
              '--valid-offset-x':
                'var(--arrow-offset-horizontal, var(--arrow-x))',
              transformOrigin: [
                'var(--valid-offset-x, 50%)',
                'var(--arrow-y, 50%)',
              ].join(' '),
              '&-hidden': { display: 'none' },
              '--antd-arrow-background-color': s,
              [`${i}-inner`]: {
                minWidth: O,
                minHeight: h,
                padding: `${Ze(n.calc(m).div(2).equal())} ${Ze(S)}`,
                color: u,
                textAlign: 'start',
                textDecoration: 'none',
                wordWrap: 'break-word',
                backgroundColor: s,
                borderRadius: d,
                boxShadow: v,
                boxSizing: 'border-box',
              },
              [[
                '&-placement-topLeft',
                '&-placement-topRight',
                '&-placement-bottomLeft',
                '&-placement-bottomRight',
              ].join(',')]: { minWidth: x },
              [[
                '&-placement-left',
                '&-placement-leftTop',
                '&-placement-leftBottom',
                '&-placement-right',
                '&-placement-rightTop',
                '&-placement-rightBottom',
              ].join(',')]: { [`${i}-inner`]: { borderRadius: n.min(d, Cb) } },
              [`${i}-content`]: { position: 'relative' },
            }),
            Ix(n, (C, { darkColor: A }) => ({
              [`&${i}-${C}`]: {
                [`${i}-inner`]: { backgroundColor: A },
                [`${i}-arrow`]: { '--antd-arrow-background-color': A },
              },
            }))
          ),
          { '&-rtl': { direction: 'rtl' } }
        ),
      },
      vT(n, 'var(--antd-arrow-background-color)'),
      {
        [`${i}-pure`]: {
          position: 'relative',
          maxWidth: 'none',
          margin: n.sizePopupArrow,
        },
      },
    ]
  },
  bT = (n) =>
    Object.assign(
      Object.assign(
        { zIndexPopup: n.zIndexPopupBase + 70 },
        Eb({ contentRadius: n.borderRadius, limitVerticalRadius: !0 })
      ),
      fT(La(n, { borderRadiusOuter: Math.min(n.borderRadiusOuter, 4) }))
    ),
  xb = (n, r = !0) =>
    Ur(
      'Tooltip',
      (l) => {
        const {
            borderRadius: u,
            colorTextLightSolid: s,
            colorBgSpotlight: d,
          } = l,
          g = La(l, {
            tooltipMaxWidth: 250,
            tooltipColor: s,
            tooltipBorderRadius: u,
            tooltipBg: d,
          })
        return [yT(g), Rw(l, 'zoom-big-fast')]
      },
      bT,
      { resetStyle: !1, injectStyle: r }
    )(n),
  ST = Cc.map((n) => `${n}-inverse`)
function CT(n, r = !0) {
  return r ? [].concat(be(ST), be(Cc)).includes(n) : Cc.includes(n)
}
function wb(n, r) {
  const i = CT(r),
    l = $e({ [`${n}-${r}`]: r && i }),
    u = {},
    s = {}
  return (
    r && !i && ((u.background = r), (s['--antd-arrow-background-color'] = r)),
    { className: l, overlayStyle: u, arrowStyle: s }
  )
}
const ET = (n) => {
  const {
      prefixCls: r,
      className: i,
      placement: l = 'top',
      title: u,
      color: s,
      overlayInnerStyle: d,
    } = n,
    { getPrefixCls: g } = p.useContext(Nn),
    h = g('tooltip', r),
    [v, m, S] = xb(h),
    b = wb(h, s),
    w = b.arrowStyle,
    x = Object.assign(Object.assign({}, d), b.overlayStyle),
    O = $e(m, S, h, `${h}-pure`, `${h}-placement-${l}`, i, b.className)
  return v(
    p.createElement(
      'div',
      { className: O, style: w },
      p.createElement('div', { className: `${h}-arrow` }),
      p.createElement(
        Sb,
        Object.assign({}, n, {
          className: m,
          prefixCls: h,
          overlayInnerStyle: x,
        }),
        u
      )
    )
  )
}
var xT = function (n, r) {
  var i = {}
  for (var l in n)
    Object.prototype.hasOwnProperty.call(n, l) &&
      r.indexOf(l) < 0 &&
      (i[l] = n[l])
  if (n != null && typeof Object.getOwnPropertySymbols == 'function')
    for (var u = 0, l = Object.getOwnPropertySymbols(n); u < l.length; u++)
      r.indexOf(l[u]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(n, l[u]) &&
        (i[l[u]] = n[l[u]])
  return i
}
const wT = p.forwardRef((n, r) => {
    var i, l
    const {
        prefixCls: u,
        openClassName: s,
        getTooltipContainer: d,
        color: g,
        overlayInnerStyle: h,
        children: v,
        afterOpenChange: m,
        afterVisibleChange: S,
        destroyTooltipOnHide: b,
        destroyOnHidden: w,
        arrow: x = !0,
        title: O,
        overlay: C,
        builtinPlacements: A,
        arrowPointAtCenter: R = !1,
        autoAdjustOverflow: N = !0,
        motion: H,
        getPopupContainer: M,
        placement: j = 'top',
        mouseEnterDelay: _ = 0.1,
        mouseLeaveDelay: G = 0.1,
        overlayStyle: P,
        rootClassName: Y,
        overlayClassName: te,
        styles: W,
        classNames: ae,
      } = n,
      k = xT(n, [
        'prefixCls',
        'openClassName',
        'getTooltipContainer',
        'color',
        'overlayInnerStyle',
        'children',
        'afterOpenChange',
        'afterVisibleChange',
        'destroyTooltipOnHide',
        'destroyOnHidden',
        'arrow',
        'title',
        'overlay',
        'builtinPlacements',
        'arrowPointAtCenter',
        'autoAdjustOverflow',
        'motion',
        'getPopupContainer',
        'placement',
        'mouseEnterDelay',
        'mouseLeaveDelay',
        'overlayStyle',
        'rootClassName',
        'overlayClassName',
        'styles',
        'classNames',
      ]),
      ne = !!x,
      [, $] = Sl(),
      {
        getPopupContainer: L,
        getPrefixCls: Z,
        direction: oe,
        className: T,
        style: q,
        classNames: ee,
        styles: J,
      } = Fo('tooltip'),
      I = Ry(),
      ue = p.useRef(null),
      ce = () => {
        var vt
        ;(vt = ue.current) === null || vt === void 0 || vt.forceAlign()
      }
    p.useImperativeHandle(r, () => {
      var vt, et
      return {
        forceAlign: ce,
        forcePopupAlign: () => {
          I.deprecated(!1, 'forcePopupAlign', 'forceAlign'), ce()
        },
        nativeElement:
          (vt = ue.current) === null || vt === void 0
            ? void 0
            : vt.nativeElement,
        popupElement:
          (et = ue.current) === null || et === void 0
            ? void 0
            : et.popupElement,
      }
    })
    const [he, de] = Ho(!1, {
        value: (i = n.open) !== null && i !== void 0 ? i : n.visible,
        defaultValue:
          (l = n.defaultOpen) !== null && l !== void 0 ? l : n.defaultVisible,
      }),
      Se = !O && !C && O !== 0,
      Le = (vt) => {
        var et, Me
        de(Se ? !1 : vt),
          Se ||
            ((et = n.onOpenChange) === null || et === void 0 || et.call(n, vt),
            (Me = n.onVisibleChange) === null ||
              Me === void 0 ||
              Me.call(n, vt))
      },
      He = p.useMemo(() => {
        var vt, et
        let Me = R
        return (
          typeof x == 'object' &&
            (Me =
              (et =
                (vt = x.pointAtCenter) !== null && vt !== void 0
                  ? vt
                  : x.arrowPointAtCenter) !== null && et !== void 0
                ? et
                : R),
          A ||
            pT({
              arrowPointAtCenter: Me,
              autoAdjustOverflow: N,
              arrowWidth: ne ? $.sizePopupArrow : 0,
              borderRadius: $.borderRadius,
              offset: $.marginXXS,
            })
        )
      }, [R, x, A, $]),
      Ce = p.useMemo(() => (O === 0 ? O : C || O || ''), [C, O]),
      Ve = p.createElement(
        HO,
        { space: !0 },
        typeof Ce == 'function' ? Ce() : Ce
      ),
      qe = Z('tooltip', u),
      _e = Z(),
      xe = n['data-popover-inject']
    let pe = he
    !('open' in n) && !('visible' in n) && Se && (pe = !1)
    const De =
        p.isValidElement(v) && !X2(v) ? v : p.createElement('span', null, v),
      Pe = De.props,
      _t =
        !Pe.className || typeof Pe.className == 'string'
          ? $e(Pe.className, s || `${qe}-open`)
          : Pe.className,
      [je, at, Re] = xb(qe, !xe),
      Ut = wb(qe, g),
      zt = Ut.arrowStyle,
      ct = $e(
        te,
        { [`${qe}-rtl`]: oe === 'rtl' },
        Ut.className,
        Y,
        at,
        Re,
        T,
        ee.root,
        ae == null ? void 0 : ae.root
      ),
      rt = $e(ee.body, ae == null ? void 0 : ae.body),
      [Et, st] = J2('Tooltip', k.zIndex),
      Xt = p.createElement(
        sT,
        Object.assign({}, k, {
          zIndex: Et,
          showArrow: ne,
          placement: j,
          mouseEnterDelay: _,
          mouseLeaveDelay: G,
          prefixCls: qe,
          classNames: { root: ct, body: rt },
          styles: {
            root: Object.assign(
              Object.assign(
                Object.assign(Object.assign(Object.assign({}, zt), J.root), q),
                P
              ),
              W == null ? void 0 : W.root
            ),
            body: Object.assign(
              Object.assign(
                Object.assign(Object.assign({}, J.body), h),
                W == null ? void 0 : W.body
              ),
              Ut.overlayStyle
            ),
          },
          getTooltipContainer: M || d || L,
          ref: ue,
          builtinPlacements: He,
          overlay: Ve,
          visible: pe,
          onVisibleChange: Le,
          afterVisibleChange: m ?? S,
          arrowContent: p.createElement('span', {
            className: `${qe}-arrow-content`,
          }),
          motion: {
            motionName: nw(_e, 'zoom-big-fast', n.transitionName),
            motionDeadline: 1e3,
          },
          destroyTooltipOnHide: w ?? !!b,
        }),
        pe ? ab(De, { className: _t }) : De
      )
    return je(p.createElement(rb.Provider, { value: st }, Xt))
  }),
  jc = wT
jc._InternalPanelDoNotUseOrYouWillBeFired = ET
var OT = {
    icon: {
      tag: 'svg',
      attrs: { viewBox: '64 64 896 896', focusable: 'false' },
      children: [
        {
          tag: 'path',
          attrs: {
            d: 'M724 218.3V141c0-6.7-7.7-10.4-12.9-6.3L260.3 486.8a31.86 31.86 0 000 50.3l450.8 352.1c5.3 4.1 12.9.4 12.9-6.3v-77.3c0-4.9-2.3-9.6-6.1-12.6l-360-281 360-281.1c3.8-3 6.1-7.7 6.1-12.6z',
          },
        },
      ],
    },
    name: 'left',
    theme: 'outlined',
  },
  TT = function (r, i) {
    return p.createElement(ga, Dt({}, r, { ref: i, icon: OT }))
  },
  Tp = p.forwardRef(TT),
  RT = {
    icon: {
      tag: 'svg',
      attrs: { viewBox: '0 0 1024 1024', focusable: 'false' },
      children: [
        {
          tag: 'path',
          attrs: {
            d: 'M912 192H328c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h584c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm0 284H328c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h584c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm0 284H328c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h584c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zM104 228a56 56 0 10112 0 56 56 0 10-112 0zm0 284a56 56 0 10112 0 56 56 0 10-112 0zm0 284a56 56 0 10112 0 56 56 0 10-112 0z',
          },
        },
      ],
    },
    name: 'bars',
    theme: 'outlined',
  },
  AT = function (r, i) {
    return p.createElement(ga, Dt({}, r, { ref: i, icon: RT }))
  },
  MT = p.forwardRef(AT)
const Ob = p.createContext({
    siderHook: { addSider: () => null, removeSider: () => null },
  }),
  _T = (n) => {
    const {
      antCls: r,
      componentCls: i,
      colorText: l,
      footerBg: u,
      headerHeight: s,
      headerPadding: d,
      headerColor: g,
      footerPadding: h,
      fontSize: v,
      bodyBg: m,
      headerBg: S,
    } = n
    return {
      [i]: {
        display: 'flex',
        flex: 'auto',
        flexDirection: 'column',
        minHeight: 0,
        background: m,
        '&, *': { boxSizing: 'border-box' },
        [`&${i}-has-sider`]: {
          flexDirection: 'row',
          [`> ${i}, > ${i}-content`]: { width: 0 },
        },
        [`${i}-header, &${i}-footer`]: { flex: '0 0 auto' },
        '&-rtl': { direction: 'rtl' },
      },
      [`${i}-header`]: {
        height: s,
        padding: d,
        color: g,
        lineHeight: Ze(s),
        background: S,
        [`${r}-menu`]: { lineHeight: 'inherit' },
      },
      [`${i}-footer`]: { padding: h, color: l, fontSize: v, background: u },
      [`${i}-content`]: { flex: 'auto', color: l, minHeight: 0 },
    }
  },
  Tb = (n) => {
    const {
        colorBgLayout: r,
        controlHeight: i,
        controlHeightLG: l,
        colorText: u,
        controlHeightSM: s,
        marginXXS: d,
        colorTextLightSolid: g,
        colorBgContainer: h,
      } = n,
      v = l * 1.25
    return {
      colorBgHeader: '#001529',
      colorBgBody: r,
      colorBgTrigger: '#002140',
      bodyBg: r,
      headerBg: '#001529',
      headerHeight: i * 2,
      headerPadding: `0 ${v}px`,
      headerColor: u,
      footerPadding: `${s}px ${v}px`,
      footerBg: r,
      siderBg: '#001529',
      triggerHeight: l + d * 2,
      triggerBg: '#002140',
      triggerColor: g,
      zeroTriggerWidth: l,
      zeroTriggerHeight: l,
      lightSiderBg: h,
      lightTriggerBg: h,
      lightTriggerColor: u,
    }
  },
  Rb = [
    ['colorBgBody', 'bodyBg'],
    ['colorBgHeader', 'headerBg'],
    ['colorBgTrigger', 'triggerBg'],
  ],
  Ab = Ur('Layout', (n) => [_T(n)], Tb, { deprecatedTokens: Rb }),
  zT = (n) => {
    const {
      componentCls: r,
      siderBg: i,
      motionDurationMid: l,
      motionDurationSlow: u,
      antCls: s,
      triggerHeight: d,
      triggerColor: g,
      triggerBg: h,
      headerHeight: v,
      zeroTriggerWidth: m,
      zeroTriggerHeight: S,
      borderRadiusLG: b,
      lightSiderBg: w,
      lightTriggerColor: x,
      lightTriggerBg: O,
      bodyBg: C,
    } = n
    return {
      [r]: {
        position: 'relative',
        minWidth: 0,
        background: i,
        transition: `all ${l}, background 0s`,
        '&-has-trigger': { paddingBottom: d },
        '&-right': { order: 1 },
        [`${r}-children`]: {
          height: '100%',
          marginTop: -0.1,
          paddingTop: 0.1,
          [`${s}-menu${s}-menu-inline-collapsed`]: { width: 'auto' },
        },
        [`&-zero-width ${r}-children`]: { overflow: 'hidden' },
        [`${r}-trigger`]: {
          position: 'fixed',
          bottom: 0,
          zIndex: 1,
          height: d,
          color: g,
          lineHeight: Ze(d),
          textAlign: 'center',
          background: h,
          cursor: 'pointer',
          transition: `all ${l}`,
        },
        [`${r}-zero-width-trigger`]: {
          position: 'absolute',
          top: v,
          insetInlineEnd: n.calc(m).mul(-1).equal(),
          zIndex: 1,
          width: m,
          height: S,
          color: g,
          fontSize: n.fontSizeXL,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: i,
          borderRadius: `0 ${Ze(b)} ${Ze(b)} 0`,
          cursor: 'pointer',
          transition: `background ${u} ease`,
          '&::after': {
            position: 'absolute',
            inset: 0,
            background: 'transparent',
            transition: `all ${u}`,
            content: '""',
          },
          '&:hover::after': { background: 'rgba(255, 255, 255, 0.2)' },
          '&-right': {
            insetInlineStart: n.calc(m).mul(-1).equal(),
            borderRadius: `${Ze(b)} 0 0 ${Ze(b)}`,
          },
        },
        '&-light': {
          background: w,
          [`${r}-trigger`]: { color: x, background: O },
          [`${r}-zero-width-trigger`]: {
            color: x,
            background: O,
            border: `1px solid ${C}`,
            borderInlineStart: 0,
          },
        },
      },
    }
  },
  $T = Ur(['Layout', 'Sider'], (n) => [zT(n)], Tb, { deprecatedTokens: Rb })
var NT = function (n, r) {
  var i = {}
  for (var l in n)
    Object.prototype.hasOwnProperty.call(n, l) &&
      r.indexOf(l) < 0 &&
      (i[l] = n[l])
  if (n != null && typeof Object.getOwnPropertySymbols == 'function')
    for (var u = 0, l = Object.getOwnPropertySymbols(n); u < l.length; u++)
      r.indexOf(l[u]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(n, l[u]) &&
        (i[l[u]] = n[l[u]])
  return i
}
const Rp = {
    xs: '479.98px',
    sm: '575.98px',
    md: '767.98px',
    lg: '991.98px',
    xl: '1199.98px',
    xxl: '1599.98px',
  },
  jT = (n) => !Number.isNaN(Number.parseFloat(n)) && isFinite(n),
  Mb = p.createContext({}),
  DT = (() => {
    let n = 0
    return (r = '') => ((n += 1), `${r}${n}`)
  })(),
  _b = p.forwardRef((n, r) => {
    const {
        prefixCls: i,
        className: l,
        trigger: u,
        children: s,
        defaultCollapsed: d = !1,
        theme: g = 'dark',
        style: h = {},
        collapsible: v = !1,
        reverseArrow: m = !1,
        width: S = 200,
        collapsedWidth: b = 80,
        zeroWidthTriggerStyle: w,
        breakpoint: x,
        onCollapse: O,
        onBreakpoint: C,
      } = n,
      A = NT(n, [
        'prefixCls',
        'className',
        'trigger',
        'children',
        'defaultCollapsed',
        'theme',
        'style',
        'collapsible',
        'reverseArrow',
        'width',
        'collapsedWidth',
        'zeroWidthTriggerStyle',
        'breakpoint',
        'onCollapse',
        'onBreakpoint',
      ]),
      { siderHook: R } = p.useContext(Ob),
      [N, H] = p.useState('collapsed' in n ? n.collapsed : d),
      [M, j] = p.useState(!1)
    p.useEffect(() => {
      'collapsed' in n && H(n.collapsed)
    }, [n.collapsed])
    const _ = (de, Se) => {
        'collapsed' in n || H(de), O == null || O(de, Se)
      },
      { getPrefixCls: G, direction: P } = p.useContext(Nn),
      Y = G('layout-sider', i),
      [te, W, ae] = $T(Y),
      k = p.useRef(null)
    ;(k.current = (de) => {
      j(de.matches),
        C == null || C(de.matches),
        N !== de.matches && _(de.matches, 'responsive')
    }),
      p.useEffect(() => {
        function de(Le) {
          var He
          return (He = k.current) === null || He === void 0
            ? void 0
            : He.call(k, Le)
        }
        let Se
        return (
          typeof (window == null ? void 0 : window.matchMedia) < 'u' &&
            x &&
            x in Rp &&
            ((Se = window.matchMedia(`screen and (max-width: ${Rp[x]})`)),
            iT(Se, de),
            de(Se)),
          () => {
            lT(Se, de)
          }
        )
      }, [x]),
      p.useEffect(() => {
        const de = DT('ant-sider-')
        return R.addSider(de), () => R.removeSider(de)
      }, [])
    const ne = () => {
        _(!N, 'clickTrigger')
      },
      $ = $c(A, ['collapsed']),
      L = N ? b : S,
      Z = jT(L) ? `${L}px` : String(L),
      oe =
        parseFloat(String(b || 0)) === 0
          ? p.createElement(
              'span',
              {
                onClick: ne,
                className: $e(
                  `${Y}-zero-width-trigger`,
                  `${Y}-zero-width-trigger-${m ? 'right' : 'left'}`
                ),
                style: w,
              },
              u || p.createElement(MT, null)
            )
          : null,
      T = (P === 'rtl') == !m,
      J = {
        expanded: T ? p.createElement(J0, null) : p.createElement(Tp, null),
        collapsed: T ? p.createElement(Tp, null) : p.createElement(J0, null),
      }[N ? 'collapsed' : 'expanded'],
      I =
        u !== null
          ? oe ||
            p.createElement(
              'div',
              { className: `${Y}-trigger`, onClick: ne, style: { width: Z } },
              u || J
            )
          : null,
      ue = Object.assign(Object.assign({}, h), {
        flex: `0 0 ${Z}`,
        maxWidth: Z,
        minWidth: Z,
        width: Z,
      }),
      ce = $e(
        Y,
        `${Y}-${g}`,
        {
          [`${Y}-collapsed`]: !!N,
          [`${Y}-has-trigger`]: v && u !== null && !oe,
          [`${Y}-below`]: !!M,
          [`${Y}-zero-width`]: parseFloat(Z) === 0,
        },
        l,
        W,
        ae
      ),
      he = p.useMemo(() => ({ siderCollapsed: N }), [N])
    return te(
      p.createElement(
        Mb.Provider,
        { value: he },
        p.createElement(
          'aside',
          Object.assign({ className: ce }, $, { style: ue, ref: r }),
          p.createElement('div', { className: `${Y}-children` }, s),
          v || (M && oe) ? I : null
        )
      )
    )
  })
function Ov(n) {
  return La(n, { inputAffixPadding: n.paddingXXS })
}
const Tv = (n) => {
    const {
        controlHeight: r,
        fontSize: i,
        lineHeight: l,
        lineWidth: u,
        controlHeightSM: s,
        controlHeightLG: d,
        fontSizeLG: g,
        lineHeightLG: h,
        paddingSM: v,
        controlPaddingHorizontalSM: m,
        controlPaddingHorizontal: S,
        colorFillAlter: b,
        colorPrimaryHover: w,
        colorPrimary: x,
        controlOutlineWidth: O,
        controlOutline: C,
        colorErrorOutline: A,
        colorWarningOutline: R,
        colorBgContainer: N,
        inputFontSize: H,
        inputFontSizeLG: M,
        inputFontSizeSM: j,
      } = n,
      _ = H || i,
      G = j || _,
      P = M || g,
      Y = Math.round(((r - _ * l) / 2) * 10) / 10 - u,
      te = Math.round(((s - G * l) / 2) * 10) / 10 - u,
      W = Math.ceil(((d - P * h) / 2) * 10) / 10 - u
    return {
      paddingBlock: Math.max(Y, 0),
      paddingBlockSM: Math.max(te, 0),
      paddingBlockLG: Math.max(W, 0),
      paddingInline: v - u,
      paddingInlineSM: m - u,
      paddingInlineLG: S - u,
      addonBg: b,
      activeBorderColor: x,
      hoverBorderColor: w,
      activeShadow: `0 0 0 ${O}px ${C}`,
      errorActiveShadow: `0 0 0 ${O}px ${A}`,
      warningActiveShadow: `0 0 0 ${O}px ${R}`,
      hoverBg: N,
      activeBg: N,
      inputFontSize: _,
      inputFontSizeLG: P,
      inputFontSizeSM: G,
    }
  },
  HT = (n) => ({ borderColor: n.hoverBorderColor, backgroundColor: n.hoverBg }),
  Rv = (n) => ({
    color: n.colorTextDisabled,
    backgroundColor: n.colorBgContainerDisabled,
    borderColor: n.colorBorder,
    boxShadow: 'none',
    cursor: 'not-allowed',
    opacity: 1,
    'input[disabled], textarea[disabled]': { cursor: 'not-allowed' },
    '&:hover:not([disabled])': Object.assign(
      {},
      HT(
        La(n, {
          hoverBorderColor: n.colorBorder,
          hoverBg: n.colorBgContainerDisabled,
        })
      )
    ),
  }),
  zb = (n, r) => ({
    background: n.colorBgContainer,
    borderWidth: n.lineWidth,
    borderStyle: n.lineType,
    borderColor: r.borderColor,
    '&:hover': { borderColor: r.hoverBorderColor, backgroundColor: n.hoverBg },
    '&:focus, &:focus-within': {
      borderColor: r.activeBorderColor,
      boxShadow: r.activeShadow,
      outline: 0,
      backgroundColor: n.activeBg,
    },
  }),
  Ap = (n, r) => ({
    [`&${n.componentCls}-status-${r.status}:not(${n.componentCls}-disabled)`]:
      Object.assign(Object.assign({}, zb(n, r)), {
        [`${n.componentCls}-prefix, ${n.componentCls}-suffix`]: {
          color: r.affixColor,
        },
      }),
    [`&${n.componentCls}-status-${r.status}${n.componentCls}-disabled`]: {
      borderColor: r.borderColor,
    },
  }),
  BT = (n, r) => ({
    '&-outlined': Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              {},
              zb(n, {
                borderColor: n.colorBorder,
                hoverBorderColor: n.hoverBorderColor,
                activeBorderColor: n.activeBorderColor,
                activeShadow: n.activeShadow,
              })
            ),
            {
              [`&${n.componentCls}-disabled, &[disabled]`]: Object.assign(
                {},
                Rv(n)
              ),
            }
          ),
          Ap(n, {
            status: 'error',
            borderColor: n.colorError,
            hoverBorderColor: n.colorErrorBorderHover,
            activeBorderColor: n.colorError,
            activeShadow: n.errorActiveShadow,
            affixColor: n.colorError,
          })
        ),
        Ap(n, {
          status: 'warning',
          borderColor: n.colorWarning,
          hoverBorderColor: n.colorWarningBorderHover,
          activeBorderColor: n.colorWarning,
          activeShadow: n.warningActiveShadow,
          affixColor: n.colorWarning,
        })
      ),
      r
    ),
  }),
  Mp = (n, r) => ({
    [`&${n.componentCls}-group-wrapper-status-${r.status}`]: {
      [`${n.componentCls}-group-addon`]: {
        borderColor: r.addonBorderColor,
        color: r.addonColor,
      },
    },
  }),
  LT = (n) => ({
    '&-outlined': Object.assign(
      Object.assign(
        Object.assign(
          {
            [`${n.componentCls}-group`]: {
              '&-addon': {
                background: n.addonBg,
                border: `${Ze(n.lineWidth)} ${n.lineType} ${n.colorBorder}`,
              },
              '&-addon:first-child': { borderInlineEnd: 0 },
              '&-addon:last-child': { borderInlineStart: 0 },
            },
          },
          Mp(n, {
            status: 'error',
            addonBorderColor: n.colorError,
            addonColor: n.colorErrorText,
          })
        ),
        Mp(n, {
          status: 'warning',
          addonBorderColor: n.colorWarning,
          addonColor: n.colorWarningText,
        })
      ),
      {
        [`&${n.componentCls}-group-wrapper-disabled`]: {
          [`${n.componentCls}-group-addon`]: Object.assign({}, Rv(n)),
        },
      }
    ),
  }),
  VT = (n, r) => {
    const { componentCls: i } = n
    return {
      '&-borderless': Object.assign(
        {
          background: 'transparent',
          border: 'none',
          '&:focus, &:focus-within': { outline: 'none' },
          [`&${i}-disabled, &[disabled]`]: {
            color: n.colorTextDisabled,
            cursor: 'not-allowed',
          },
          [`&${i}-status-error`]: {
            '&, & input, & textarea': { color: n.colorError },
          },
          [`&${i}-status-warning`]: {
            '&, & input, & textarea': { color: n.colorWarning },
          },
        },
        r
      ),
    }
  },
  $b = (n, r) => {
    var i
    return {
      background: r.bg,
      borderWidth: n.lineWidth,
      borderStyle: n.lineType,
      borderColor: 'transparent',
      'input&, & input, textarea&, & textarea': {
        color:
          (i = r == null ? void 0 : r.inputColor) !== null && i !== void 0
            ? i
            : 'unset',
      },
      '&:hover': { background: r.hoverBg },
      '&:focus, &:focus-within': {
        outline: 0,
        borderColor: r.activeBorderColor,
        backgroundColor: n.activeBg,
      },
    }
  },
  _p = (n, r) => ({
    [`&${n.componentCls}-status-${r.status}:not(${n.componentCls}-disabled)`]:
      Object.assign(Object.assign({}, $b(n, r)), {
        [`${n.componentCls}-prefix, ${n.componentCls}-suffix`]: {
          color: r.affixColor,
        },
      }),
  }),
  UT = (n, r) => ({
    '&-filled': Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              {},
              $b(n, {
                bg: n.colorFillTertiary,
                hoverBg: n.colorFillSecondary,
                activeBorderColor: n.activeBorderColor,
              })
            ),
            {
              [`&${n.componentCls}-disabled, &[disabled]`]: Object.assign(
                {},
                Rv(n)
              ),
            }
          ),
          _p(n, {
            status: 'error',
            bg: n.colorErrorBg,
            hoverBg: n.colorErrorBgHover,
            activeBorderColor: n.colorError,
            inputColor: n.colorErrorText,
            affixColor: n.colorError,
          })
        ),
        _p(n, {
          status: 'warning',
          bg: n.colorWarningBg,
          hoverBg: n.colorWarningBgHover,
          activeBorderColor: n.colorWarning,
          inputColor: n.colorWarningText,
          affixColor: n.colorWarning,
        })
      ),
      r
    ),
  }),
  zp = (n, r) => ({
    [`&${n.componentCls}-group-wrapper-status-${r.status}`]: {
      [`${n.componentCls}-group-addon`]: {
        background: r.addonBg,
        color: r.addonColor,
      },
    },
  }),
  FT = (n) => ({
    '&-filled': Object.assign(
      Object.assign(
        Object.assign(
          {
            [`${n.componentCls}-group-addon`]: {
              background: n.colorFillTertiary,
              '&:last-child': { position: 'static' },
            },
          },
          zp(n, {
            status: 'error',
            addonBg: n.colorErrorBg,
            addonColor: n.colorErrorText,
          })
        ),
        zp(n, {
          status: 'warning',
          addonBg: n.colorWarningBg,
          addonColor: n.colorWarningText,
        })
      ),
      {
        [`&${n.componentCls}-group-wrapper-disabled`]: {
          [`${n.componentCls}-group`]: {
            '&-addon': {
              background: n.colorFillTertiary,
              color: n.colorTextDisabled,
            },
            '&-addon:first-child': {
              borderInlineStart: `${Ze(n.lineWidth)} ${n.lineType} ${n.colorBorder}`,
              borderTop: `${Ze(n.lineWidth)} ${n.lineType} ${n.colorBorder}`,
              borderBottom: `${Ze(n.lineWidth)} ${n.lineType} ${n.colorBorder}`,
            },
            '&-addon:last-child': {
              borderInlineEnd: `${Ze(n.lineWidth)} ${n.lineType} ${n.colorBorder}`,
              borderTop: `${Ze(n.lineWidth)} ${n.lineType} ${n.colorBorder}`,
              borderBottom: `${Ze(n.lineWidth)} ${n.lineType} ${n.colorBorder}`,
            },
          },
        },
      }
    ),
  }),
  Nb = (n, r) => ({
    background: n.colorBgContainer,
    borderWidth: `${Ze(n.lineWidth)} 0`,
    borderStyle: `${n.lineType} none`,
    borderColor: `transparent transparent ${r.borderColor} transparent`,
    borderRadius: 0,
    '&:hover': {
      borderColor: `transparent transparent ${r.borderColor} transparent`,
      backgroundColor: n.hoverBg,
    },
    '&:focus, &:focus-within': {
      borderColor: `transparent transparent ${r.borderColor} transparent`,
      outline: 0,
      backgroundColor: n.activeBg,
    },
  }),
  $p = (n, r) => ({
    [`&${n.componentCls}-status-${r.status}:not(${n.componentCls}-disabled)`]:
      Object.assign(Object.assign({}, Nb(n, r)), {
        [`${n.componentCls}-prefix, ${n.componentCls}-suffix`]: {
          color: r.affixColor,
        },
      }),
    [`&${n.componentCls}-status-${r.status}${n.componentCls}-disabled`]: {
      borderColor: `transparent transparent ${r.borderColor} transparent`,
    },
  }),
  qT = (n, r) => ({
    '&-underlined': Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              {},
              Nb(n, {
                borderColor: n.colorBorder,
                hoverBorderColor: n.hoverBorderColor,
                activeBorderColor: n.activeBorderColor,
                activeShadow: n.activeShadow,
              })
            ),
            {
              [`&${n.componentCls}-disabled, &[disabled]`]: {
                color: n.colorTextDisabled,
                boxShadow: 'none',
                cursor: 'not-allowed',
                '&:hover': {
                  borderColor: `transparent transparent ${n.colorBorder} transparent`,
                },
              },
              'input[disabled], textarea[disabled]': { cursor: 'not-allowed' },
            }
          ),
          $p(n, {
            status: 'error',
            borderColor: n.colorError,
            hoverBorderColor: n.colorErrorBorderHover,
            activeBorderColor: n.colorError,
            activeShadow: n.errorActiveShadow,
            affixColor: n.colorError,
          })
        ),
        $p(n, {
          status: 'warning',
          borderColor: n.colorWarning,
          hoverBorderColor: n.colorWarningBorderHover,
          activeBorderColor: n.colorWarning,
          activeShadow: n.warningActiveShadow,
          affixColor: n.colorWarning,
        })
      ),
      r
    ),
  }),
  GT = (n) => ({
    '&::-moz-placeholder': { opacity: 1 },
    '&::placeholder': { color: n, userSelect: 'none' },
    '&:placeholder-shown': { textOverflow: 'ellipsis' },
  }),
  jb = (n) => {
    const {
      paddingBlockLG: r,
      lineHeightLG: i,
      borderRadiusLG: l,
      paddingInlineLG: u,
    } = n
    return {
      padding: `${Ze(r)} ${Ze(u)}`,
      fontSize: n.inputFontSizeLG,
      lineHeight: i,
      borderRadius: l,
    }
  },
  Db = (n) => ({
    padding: `${Ze(n.paddingBlockSM)} ${Ze(n.paddingInlineSM)}`,
    fontSize: n.inputFontSizeSM,
    borderRadius: n.borderRadiusSM,
  }),
  Hb = (n) =>
    Object.assign(
      Object.assign(
        {
          position: 'relative',
          display: 'inline-block',
          width: '100%',
          minWidth: 0,
          padding: `${Ze(n.paddingBlock)} ${Ze(n.paddingInline)}`,
          color: n.colorText,
          fontSize: n.inputFontSize,
          lineHeight: n.lineHeight,
          borderRadius: n.borderRadius,
          transition: `all ${n.motionDurationMid}`,
        },
        GT(n.colorTextPlaceholder)
      ),
      {
        '&-lg': Object.assign({}, jb(n)),
        '&-sm': Object.assign({}, Db(n)),
        '&-rtl, &-textarea-rtl': { direction: 'rtl' },
      }
    ),
  PT = (n) => {
    const { componentCls: r, antCls: i } = n
    return {
      position: 'relative',
      display: 'table',
      width: '100%',
      borderCollapse: 'separate',
      borderSpacing: 0,
      "&[class*='col-']": {
        paddingInlineEnd: n.paddingXS,
        '&:last-child': { paddingInlineEnd: 0 },
      },
      [`&-lg ${r}, &-lg > ${r}-group-addon`]: Object.assign({}, jb(n)),
      [`&-sm ${r}, &-sm > ${r}-group-addon`]: Object.assign({}, Db(n)),
      [`&-lg ${i}-select-single ${i}-select-selector`]: {
        height: n.controlHeightLG,
      },
      [`&-sm ${i}-select-single ${i}-select-selector`]: {
        height: n.controlHeightSM,
      },
      [`> ${r}`]: {
        display: 'table-cell',
        '&:not(:first-child):not(:last-child)': { borderRadius: 0 },
      },
      [`${r}-group`]: {
        '&-addon, &-wrap': {
          display: 'table-cell',
          width: 1,
          whiteSpace: 'nowrap',
          verticalAlign: 'middle',
          '&:not(:first-child):not(:last-child)': { borderRadius: 0 },
        },
        '&-wrap > *': { display: 'block !important' },
        '&-addon': {
          position: 'relative',
          padding: `0 ${Ze(n.paddingInline)}`,
          color: n.colorText,
          fontWeight: 'normal',
          fontSize: n.inputFontSize,
          textAlign: 'center',
          borderRadius: n.borderRadius,
          transition: `all ${n.motionDurationSlow}`,
          lineHeight: 1,
          [`${i}-select`]: {
            margin: `${Ze(n.calc(n.paddingBlock).add(1).mul(-1).equal())} ${Ze(n.calc(n.paddingInline).mul(-1).equal())}`,
            [`&${i}-select-single:not(${i}-select-customize-input):not(${i}-pagination-size-changer)`]:
              {
                [`${i}-select-selector`]: {
                  backgroundColor: 'inherit',
                  border: `${Ze(n.lineWidth)} ${n.lineType} transparent`,
                  boxShadow: 'none',
                },
              },
          },
          [`${i}-cascader-picker`]: {
            margin: `-9px ${Ze(n.calc(n.paddingInline).mul(-1).equal())}`,
            backgroundColor: 'transparent',
            [`${i}-cascader-input`]: {
              textAlign: 'start',
              border: 0,
              boxShadow: 'none',
            },
          },
        },
      },
      [r]: {
        width: '100%',
        marginBottom: 0,
        textAlign: 'inherit',
        '&:focus': { zIndex: 1, borderInlineEndWidth: 1 },
        '&:hover': {
          zIndex: 1,
          borderInlineEndWidth: 1,
          [`${r}-search-with-button &`]: { zIndex: 0 },
        },
      },
      [`> ${r}:first-child, ${r}-group-addon:first-child`]: {
        borderStartEndRadius: 0,
        borderEndEndRadius: 0,
        [`${i}-select ${i}-select-selector`]: {
          borderStartEndRadius: 0,
          borderEndEndRadius: 0,
        },
      },
      [`> ${r}-affix-wrapper`]: {
        [`&:not(:first-child) ${r}`]: {
          borderStartStartRadius: 0,
          borderEndStartRadius: 0,
        },
        [`&:not(:last-child) ${r}`]: {
          borderStartEndRadius: 0,
          borderEndEndRadius: 0,
        },
      },
      [`> ${r}:last-child, ${r}-group-addon:last-child`]: {
        borderStartStartRadius: 0,
        borderEndStartRadius: 0,
        [`${i}-select ${i}-select-selector`]: {
          borderStartStartRadius: 0,
          borderEndStartRadius: 0,
        },
      },
      [`${r}-affix-wrapper`]: {
        '&:not(:last-child)': {
          borderStartEndRadius: 0,
          borderEndEndRadius: 0,
          [`${r}-search &`]: {
            borderStartStartRadius: n.borderRadius,
            borderEndStartRadius: n.borderRadius,
          },
        },
        [`&:not(:first-child), ${r}-search &:not(:first-child)`]: {
          borderStartStartRadius: 0,
          borderEndStartRadius: 0,
        },
      },
      [`&${r}-group-compact`]: Object.assign(
        Object.assign({ display: 'block' }, Yx()),
        {
          [`${r}-group-addon, ${r}-group-wrap, > ${r}`]: {
            '&:not(:first-child):not(:last-child)': {
              borderInlineEndWidth: n.lineWidth,
              '&:hover, &:focus': { zIndex: 1 },
            },
          },
          '& > *': {
            display: 'inline-flex',
            float: 'none',
            verticalAlign: 'top',
            borderRadius: 0,
          },
          [`
        & > ${r}-affix-wrapper,
        & > ${r}-number-affix-wrapper,
        & > ${i}-picker-range
      `]: { display: 'inline-flex' },
          '& > *:not(:last-child)': {
            marginInlineEnd: n.calc(n.lineWidth).mul(-1).equal(),
            borderInlineEndWidth: n.lineWidth,
          },
          [r]: { float: 'none' },
          [`& > ${i}-select > ${i}-select-selector,
      & > ${i}-select-auto-complete ${r},
      & > ${i}-cascader-picker ${r},
      & > ${r}-group-wrapper ${r}`]: {
            borderInlineEndWidth: n.lineWidth,
            borderRadius: 0,
            '&:hover, &:focus': { zIndex: 1 },
          },
          [`& > ${i}-select-focused`]: { zIndex: 1 },
          [`& > ${i}-select > ${i}-select-arrow`]: { zIndex: 1 },
          [`& > *:first-child,
      & > ${i}-select:first-child > ${i}-select-selector,
      & > ${i}-select-auto-complete:first-child ${r},
      & > ${i}-cascader-picker:first-child ${r}`]: {
            borderStartStartRadius: n.borderRadius,
            borderEndStartRadius: n.borderRadius,
          },
          [`& > *:last-child,
      & > ${i}-select:last-child > ${i}-select-selector,
      & > ${i}-cascader-picker:last-child ${r},
      & > ${i}-cascader-picker-focused:last-child ${r}`]: {
            borderInlineEndWidth: n.lineWidth,
            borderStartEndRadius: n.borderRadius,
            borderEndEndRadius: n.borderRadius,
          },
          [`& > ${i}-select-auto-complete ${r}`]: { verticalAlign: 'top' },
          [`${r}-group-wrapper + ${r}-group-wrapper`]: {
            marginInlineStart: n.calc(n.lineWidth).mul(-1).equal(),
            [`${r}-affix-wrapper`]: { borderRadius: 0 },
          },
          [`${r}-group-wrapper:not(:last-child)`]: {
            [`&${r}-search > ${r}-group`]: {
              [`& > ${r}-group-addon > ${r}-search-button`]: {
                borderRadius: 0,
              },
              [`& > ${r}`]: {
                borderStartStartRadius: n.borderRadius,
                borderStartEndRadius: 0,
                borderEndEndRadius: 0,
                borderEndStartRadius: n.borderRadius,
              },
            },
          },
        }
      ),
    }
  },
  XT = (n) => {
    const { componentCls: r, controlHeightSM: i, lineWidth: l, calc: u } = n,
      d = u(i).sub(u(l).mul(2)).sub(16).div(2).equal()
    return {
      [r]: Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(Object.assign({}, Sv(n)), Hb(n)),
                BT(n)
              ),
              UT(n)
            ),
            VT(n)
          ),
          qT(n)
        ),
        {
          '&[type="color"]': {
            height: n.controlHeight,
            [`&${r}-lg`]: { height: n.controlHeightLG },
            [`&${r}-sm`]: { height: i, paddingTop: d, paddingBottom: d },
          },
          '&[type="search"]::-webkit-search-cancel-button, &[type="search"]::-webkit-search-decoration':
            { appearance: 'none' },
        }
      ),
    }
  },
  YT = (n) => {
    const { componentCls: r } = n
    return {
      [`${r}-clear-icon`]: {
        margin: 0,
        padding: 0,
        lineHeight: 0,
        color: n.colorTextQuaternary,
        fontSize: n.fontSizeIcon,
        verticalAlign: -1,
        cursor: 'pointer',
        transition: `color ${n.motionDurationSlow}`,
        border: 'none',
        outline: 'none',
        backgroundColor: 'transparent',
        '&:hover': { color: n.colorIcon },
        '&:active': { color: n.colorText },
        '&-hidden': { visibility: 'hidden' },
        '&-has-suffix': { margin: `0 ${Ze(n.inputAffixPadding)}` },
      },
    }
  },
  kT = (n) => {
    const {
        componentCls: r,
        inputAffixPadding: i,
        colorTextDescription: l,
        motionDurationSlow: u,
        colorIcon: s,
        colorIconHover: d,
        iconCls: g,
      } = n,
      h = `${r}-affix-wrapper`,
      v = `${r}-affix-wrapper-disabled`
    return {
      [h]: Object.assign(
        Object.assign(
          Object.assign(Object.assign({}, Hb(n)), {
            display: 'inline-flex',
            [`&:not(${r}-disabled):hover`]: {
              zIndex: 1,
              [`${r}-search-with-button &`]: { zIndex: 0 },
            },
            '&-focused, &:focus': { zIndex: 1 },
            [`> input${r}`]: { padding: 0 },
            [`> input${r}, > textarea${r}`]: {
              fontSize: 'inherit',
              border: 'none',
              borderRadius: 0,
              outline: 'none',
              background: 'transparent',
              color: 'inherit',
              '&::-ms-reveal': { display: 'none' },
              '&:focus': { boxShadow: 'none !important' },
            },
            '&::before': {
              display: 'inline-block',
              width: 0,
              visibility: 'hidden',
              content: '"\\a0"',
            },
            [r]: {
              '&-prefix, &-suffix': {
                display: 'flex',
                flex: 'none',
                alignItems: 'center',
                '> *:not(:last-child)': { marginInlineEnd: n.paddingXS },
              },
              '&-show-count-suffix': { color: l, direction: 'ltr' },
              '&-show-count-has-suffix': { marginInlineEnd: n.paddingXXS },
              '&-prefix': { marginInlineEnd: i },
              '&-suffix': { marginInlineStart: i },
            },
          }),
          YT(n)
        ),
        {
          [`${g}${r}-password-icon`]: {
            color: s,
            cursor: 'pointer',
            transition: `all ${u}`,
            '&:hover': { color: d },
          },
        }
      ),
      [`${r}-underlined`]: { borderRadius: 0 },
      [v]: {
        [`${g}${r}-password-icon`]: {
          color: s,
          cursor: 'not-allowed',
          '&:hover': { color: s },
        },
      },
    }
  },
  QT = (n) => {
    const { componentCls: r, borderRadiusLG: i, borderRadiusSM: l } = n
    return {
      [`${r}-group`]: Object.assign(
        Object.assign(Object.assign({}, Sv(n)), PT(n)),
        {
          '&-rtl': { direction: 'rtl' },
          '&-wrapper': Object.assign(
            Object.assign(
              Object.assign(
                {
                  display: 'inline-block',
                  width: '100%',
                  textAlign: 'start',
                  verticalAlign: 'top',
                  '&-rtl': { direction: 'rtl' },
                  '&-lg': {
                    [`${r}-group-addon`]: {
                      borderRadius: i,
                      fontSize: n.inputFontSizeLG,
                    },
                  },
                  '&-sm': { [`${r}-group-addon`]: { borderRadius: l } },
                },
                LT(n)
              ),
              FT(n)
            ),
            {
              [`&:not(${r}-compact-first-item):not(${r}-compact-last-item)${r}-compact-item`]:
                { [`${r}, ${r}-group-addon`]: { borderRadius: 0 } },
              [`&:not(${r}-compact-last-item)${r}-compact-first-item`]: {
                [`${r}, ${r}-group-addon`]: {
                  borderStartEndRadius: 0,
                  borderEndEndRadius: 0,
                },
              },
              [`&:not(${r}-compact-first-item)${r}-compact-last-item`]: {
                [`${r}, ${r}-group-addon`]: {
                  borderStartStartRadius: 0,
                  borderEndStartRadius: 0,
                },
              },
              [`&:not(${r}-compact-last-item)${r}-compact-item`]: {
                [`${r}-affix-wrapper`]: {
                  borderStartEndRadius: 0,
                  borderEndEndRadius: 0,
                },
              },
              [`&:not(${r}-compact-first-item)${r}-compact-item`]: {
                [`${r}-affix-wrapper`]: {
                  borderStartStartRadius: 0,
                  borderEndStartRadius: 0,
                },
              },
            }
          ),
        }
      ),
    }
  },
  ZT = (n) => {
    const { componentCls: r, antCls: i } = n,
      l = `${r}-search`
    return {
      [l]: {
        [r]: {
          '&:hover, &:focus': {
            [`+ ${r}-group-addon ${l}-button:not(${i}-btn-color-primary):not(${i}-btn-variant-text)`]:
              { borderInlineStartColor: n.colorPrimaryHover },
          },
        },
        [`${r}-affix-wrapper`]: { height: n.controlHeight, borderRadius: 0 },
        [`${r}-lg`]: { lineHeight: n.calc(n.lineHeightLG).sub(2e-4).equal() },
        [`> ${r}-group`]: {
          [`> ${r}-group-addon:last-child`]: {
            insetInlineStart: -1,
            padding: 0,
            border: 0,
            [`${l}-button`]: {
              marginInlineEnd: -1,
              borderStartStartRadius: 0,
              borderEndStartRadius: 0,
              boxShadow: 'none',
            },
            [`${l}-button:not(${i}-btn-color-primary)`]: {
              color: n.colorTextDescription,
              '&:hover': { color: n.colorPrimaryHover },
              '&:active': { color: n.colorPrimaryActive },
              [`&${i}-btn-loading::before`]: { inset: 0 },
            },
          },
        },
        [`${l}-button`]: {
          height: n.controlHeight,
          '&:hover, &:focus': { zIndex: 1 },
        },
        '&-large': {
          [`${r}-affix-wrapper, ${l}-button`]: { height: n.controlHeightLG },
        },
        '&-small': {
          [`${r}-affix-wrapper, ${l}-button`]: { height: n.controlHeightSM },
        },
        '&-rtl': { direction: 'rtl' },
        [`&${r}-compact-item`]: {
          [`&:not(${r}-compact-last-item)`]: {
            [`${r}-group-addon`]: {
              [`${r}-search-button`]: {
                marginInlineEnd: n.calc(n.lineWidth).mul(-1).equal(),
                borderRadius: 0,
              },
            },
          },
          [`&:not(${r}-compact-first-item)`]: {
            [`${r},${r}-affix-wrapper`]: { borderRadius: 0 },
          },
          [`> ${r}-group-addon ${r}-search-button,
        > ${r},
        ${r}-affix-wrapper`]: { '&:hover, &:focus, &:active': { zIndex: 2 } },
          [`> ${r}-affix-wrapper-focused`]: { zIndex: 2 },
        },
      },
    }
  },
  KT = (n) => {
    const { componentCls: r } = n
    return {
      [`${r}-out-of-range`]: {
        [`&, & input, & textarea, ${r}-show-count-suffix, ${r}-data-count`]: {
          color: n.colorError,
        },
      },
    }
  },
  IT = Ur(
    ['Input', 'Shared'],
    (n) => {
      const r = La(n, Ov(n))
      return [XT(r), kT(r)]
    },
    Tv,
    { resetFont: !1 }
  )
Ur(
  ['Input', 'Component'],
  (n) => {
    const r = La(n, Ov(n))
    return [QT(r), ZT(r), KT(r), _w(r)]
  },
  Tv,
  { resetFont: !1 }
)
function WT(n) {
  return !!(n.addonBefore || n.addonAfter)
}
function JT(n) {
  return !!(n.prefix || n.suffix || n.allowClear)
}
function Np(n, r, i) {
  var l = r.cloneNode(!0),
    u = Object.create(n, { target: { value: l }, currentTarget: { value: l } })
  return (
    (l.value = i),
    typeof r.selectionStart == 'number' &&
      typeof r.selectionEnd == 'number' &&
      ((l.selectionStart = r.selectionStart),
      (l.selectionEnd = r.selectionEnd)),
    (l.setSelectionRange = function () {
      r.setSelectionRange.apply(r, arguments)
    }),
    u
  )
}
function jp(n, r, i, l) {
  if (i) {
    var u = r
    if (r.type === 'click') {
      ;(u = Np(r, n, '')), i(u)
      return
    }
    if (n.type !== 'file' && l !== void 0) {
      ;(u = Np(r, n, l)), i(u)
      return
    }
    i(u)
  }
}
function eR(n, r) {
  if (n) {
    n.focus(r)
    var i = r || {},
      l = i.cursor
    if (l) {
      var u = n.value.length
      switch (l) {
        case 'start':
          n.setSelectionRange(0, 0)
          break
        case 'end':
          n.setSelectionRange(u, u)
          break
        default:
          n.setSelectionRange(0, u)
      }
    }
  }
}
var tR = ze.forwardRef(function (n, r) {
    var i,
      l,
      u,
      s = n.inputElement,
      d = n.children,
      g = n.prefixCls,
      h = n.prefix,
      v = n.suffix,
      m = n.addonBefore,
      S = n.addonAfter,
      b = n.className,
      w = n.style,
      x = n.disabled,
      O = n.readOnly,
      C = n.focused,
      A = n.triggerFocus,
      R = n.allowClear,
      N = n.value,
      H = n.handleReset,
      M = n.hidden,
      j = n.classes,
      _ = n.classNames,
      G = n.dataAttrs,
      P = n.styles,
      Y = n.components,
      te = n.onClear,
      W = d ?? s,
      ae = (Y == null ? void 0 : Y.affixWrapper) || 'span',
      k = (Y == null ? void 0 : Y.groupWrapper) || 'span',
      ne = (Y == null ? void 0 : Y.wrapper) || 'span',
      $ = (Y == null ? void 0 : Y.groupAddon) || 'span',
      L = p.useRef(null),
      Z = function (_e) {
        var xe
        ;(xe = L.current) !== null &&
          xe !== void 0 &&
          xe.contains(_e.target) &&
          (A == null || A())
      },
      oe = JT(n),
      T = p.cloneElement(W, {
        value: N,
        className:
          $e(
            (i = W.props) === null || i === void 0 ? void 0 : i.className,
            !oe && (_ == null ? void 0 : _.variant)
          ) || null,
      }),
      q = p.useRef(null)
    if (
      (ze.useImperativeHandle(r, function () {
        return { nativeElement: q.current || L.current }
      }),
      oe)
    ) {
      var ee = null
      if (R) {
        var J = !x && !O && N,
          I = ''.concat(g, '-clear-icon'),
          ue =
            Ne(R) === 'object' && R !== null && R !== void 0 && R.clearIcon
              ? R.clearIcon
              : '✖'
        ee = ze.createElement(
          'button',
          {
            type: 'button',
            tabIndex: -1,
            onClick: function (_e) {
              H == null || H(_e), te == null || te()
            },
            onMouseDown: function (_e) {
              return _e.preventDefault()
            },
            className: $e(
              I,
              V(
                V({}, ''.concat(I, '-hidden'), !J),
                ''.concat(I, '-has-suffix'),
                !!v
              )
            ),
          },
          ue
        )
      }
      var ce = ''.concat(g, '-affix-wrapper'),
        he = $e(
          ce,
          V(
            V(
              V(
                V(
                  V({}, ''.concat(g, '-disabled'), x),
                  ''.concat(ce, '-disabled'),
                  x
                ),
                ''.concat(ce, '-focused'),
                C
              ),
              ''.concat(ce, '-readonly'),
              O
            ),
            ''.concat(ce, '-input-with-clear-btn'),
            v && R && N
          ),
          j == null ? void 0 : j.affixWrapper,
          _ == null ? void 0 : _.affixWrapper,
          _ == null ? void 0 : _.variant
        ),
        de =
          (v || R) &&
          ze.createElement(
            'span',
            {
              className: $e(
                ''.concat(g, '-suffix'),
                _ == null ? void 0 : _.suffix
              ),
              style: P == null ? void 0 : P.suffix,
            },
            ee,
            v
          )
      T = ze.createElement(
        ae,
        Dt(
          {
            className: he,
            style: P == null ? void 0 : P.affixWrapper,
            onClick: Z,
          },
          G == null ? void 0 : G.affixWrapper,
          { ref: L }
        ),
        h &&
          ze.createElement(
            'span',
            {
              className: $e(
                ''.concat(g, '-prefix'),
                _ == null ? void 0 : _.prefix
              ),
              style: P == null ? void 0 : P.prefix,
            },
            h
          ),
        T,
        de
      )
    }
    if (WT(n)) {
      var Se = ''.concat(g, '-group'),
        Le = ''.concat(Se, '-addon'),
        He = ''.concat(Se, '-wrapper'),
        Ce = $e(
          ''.concat(g, '-wrapper'),
          Se,
          j == null ? void 0 : j.wrapper,
          _ == null ? void 0 : _.wrapper
        ),
        Ve = $e(
          He,
          V({}, ''.concat(He, '-disabled'), x),
          j == null ? void 0 : j.group,
          _ == null ? void 0 : _.groupWrapper
        )
      T = ze.createElement(
        k,
        { className: Ve, ref: q },
        ze.createElement(
          ne,
          { className: Ce },
          m && ze.createElement($, { className: Le }, m),
          T,
          S && ze.createElement($, { className: Le }, S)
        )
      )
    }
    return ze.cloneElement(T, {
      className:
        $e((l = T.props) === null || l === void 0 ? void 0 : l.className, b) ||
        null,
      style: K(
        K({}, (u = T.props) === null || u === void 0 ? void 0 : u.style),
        w
      ),
      hidden: M,
    })
  }),
  nR = ['show']
function aR(n, r) {
  return p.useMemo(
    function () {
      var i = {}
      r && (i.show = Ne(r) === 'object' && r.formatter ? r.formatter : !!r),
        (i = K(K({}, i), n))
      var l = i,
        u = l.show,
        s = Wn(l, nR)
      return K(
        K({}, s),
        {},
        {
          show: !!u,
          showFormatter: typeof u == 'function' ? u : void 0,
          strategy:
            s.strategy ||
            function (d) {
              return d.length
            },
        }
      )
    },
    [n, r]
  )
}
const rR = (n) => {
  let r
  return (
    typeof n == 'object' && n != null && n.clearIcon
      ? (r = n)
      : n && (r = { clearIcon: ze.createElement(P2, null) }),
    r
  )
}
function Dp(n) {
  return ['small', 'middle', 'large'].includes(n)
}
function Hp(n) {
  return n ? typeof n == 'number' && !Number.isNaN(n) : !1
}
const Bb = ze.createContext({ latestIndex: 0 }),
  iR = Bb.Provider,
  lR = ({ className: n, index: r, children: i, split: l, style: u }) => {
    const { latestIndex: s } = p.useContext(Bb)
    return i == null
      ? null
      : p.createElement(
          p.Fragment,
          null,
          p.createElement('div', { className: n, style: u }, i),
          r < s && l && p.createElement('span', { className: `${n}-split` }, l)
        )
  }
var oR = function (n, r) {
  var i = {}
  for (var l in n)
    Object.prototype.hasOwnProperty.call(n, l) &&
      r.indexOf(l) < 0 &&
      (i[l] = n[l])
  if (n != null && typeof Object.getOwnPropertySymbols == 'function')
    for (var u = 0, l = Object.getOwnPropertySymbols(n); u < l.length; u++)
      r.indexOf(l[u]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(n, l[u]) &&
        (i[l[u]] = n[l[u]])
  return i
}
const uR = p.forwardRef((n, r) => {
    var i
    const {
        getPrefixCls: l,
        direction: u,
        size: s,
        className: d,
        style: g,
        classNames: h,
        styles: v,
      } = Fo('space'),
      {
        size: m = s ?? 'small',
        align: S,
        className: b,
        rootClassName: w,
        children: x,
        direction: O = 'horizontal',
        prefixCls: C,
        split: A,
        style: R,
        wrap: N = !1,
        classNames: H,
        styles: M,
      } = n,
      j = oR(n, [
        'size',
        'align',
        'className',
        'rootClassName',
        'children',
        'direction',
        'prefixCls',
        'split',
        'style',
        'wrap',
        'classNames',
        'styles',
      ]),
      [_, G] = Array.isArray(m) ? m : [m, m],
      P = Dp(G),
      Y = Dp(_),
      te = Hp(G),
      W = Hp(_),
      ae = ur(x, { keepEmpty: !0 }),
      k = S === void 0 && O === 'horizontal' ? 'center' : S,
      ne = l('space', C),
      [$, L, Z] = cb(ne),
      oe = $e(
        ne,
        d,
        L,
        `${ne}-${O}`,
        {
          [`${ne}-rtl`]: u === 'rtl',
          [`${ne}-align-${k}`]: k,
          [`${ne}-gap-row-${G}`]: P,
          [`${ne}-gap-col-${_}`]: Y,
        },
        b,
        w,
        Z
      ),
      T = $e(
        `${ne}-item`,
        (i = H == null ? void 0 : H.item) !== null && i !== void 0 ? i : h.item
      )
    let q = 0
    const ee = ae.map((ue, ce) => {
        var he
        ue != null && (q = ce)
        const de = (ue == null ? void 0 : ue.key) || `${T}-${ce}`
        return p.createElement(
          lR,
          {
            className: T,
            key: de,
            index: ce,
            split: A,
            style:
              (he = M == null ? void 0 : M.item) !== null && he !== void 0
                ? he
                : v.item,
          },
          ue
        )
      }),
      J = p.useMemo(() => ({ latestIndex: q }), [q])
    if (ae.length === 0) return null
    const I = {}
    return (
      N && (I.flexWrap = 'wrap'),
      !Y && W && (I.columnGap = _),
      !P && te && (I.rowGap = G),
      $(
        p.createElement(
          'div',
          Object.assign(
            {
              ref: r,
              className: oe,
              style: Object.assign(Object.assign(Object.assign({}, I), g), R),
            },
            j
          ),
          p.createElement(iR, { value: J }, ee)
        )
      )
    )
  }),
  av = uR
av.Compact = sw
var cR = `
  min-height:0 !important;
  max-height:none !important;
  height:0 !important;
  visibility:hidden !important;
  overflow:hidden !important;
  position:absolute !important;
  z-index:-1000 !important;
  top:0 !important;
  right:0 !important;
  pointer-events: none !important;
`,
  sR = [
    'letter-spacing',
    'line-height',
    'padding-top',
    'padding-bottom',
    'font-family',
    'font-weight',
    'font-size',
    'font-variant',
    'text-rendering',
    'text-transform',
    'width',
    'text-indent',
    'padding-left',
    'padding-right',
    'border-width',
    'box-sizing',
    'word-break',
    'white-space',
  ],
  td = {},
  Qn
function fR(n) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1,
    i =
      n.getAttribute('id') ||
      n.getAttribute('data-reactid') ||
      n.getAttribute('name')
  if (r && td[i]) return td[i]
  var l = window.getComputedStyle(n),
    u =
      l.getPropertyValue('box-sizing') ||
      l.getPropertyValue('-moz-box-sizing') ||
      l.getPropertyValue('-webkit-box-sizing'),
    s =
      parseFloat(l.getPropertyValue('padding-bottom')) +
      parseFloat(l.getPropertyValue('padding-top')),
    d =
      parseFloat(l.getPropertyValue('border-bottom-width')) +
      parseFloat(l.getPropertyValue('border-top-width')),
    g = sR
      .map(function (v) {
        return ''.concat(v, ':').concat(l.getPropertyValue(v))
      })
      .join(';'),
    h = { sizingStyle: g, paddingSize: s, borderSize: d, boxSizing: u }
  return r && i && (td[i] = h), h
}
function dR(n) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1,
    i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : null,
    l = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : null
  Qn ||
    ((Qn = document.createElement('textarea')),
    Qn.setAttribute('tab-index', '-1'),
    Qn.setAttribute('aria-hidden', 'true'),
    Qn.setAttribute('name', 'hiddenTextarea'),
    document.body.appendChild(Qn)),
    n.getAttribute('wrap')
      ? Qn.setAttribute('wrap', n.getAttribute('wrap'))
      : Qn.removeAttribute('wrap')
  var u = fR(n, r),
    s = u.paddingSize,
    d = u.borderSize,
    g = u.boxSizing,
    h = u.sizingStyle
  Qn.setAttribute('style', ''.concat(h, ';').concat(cR)),
    (Qn.value = n.value || n.placeholder || '')
  var v = void 0,
    m = void 0,
    S,
    b = Qn.scrollHeight
  if (
    (g === 'border-box' ? (b += d) : g === 'content-box' && (b -= s),
    i !== null || l !== null)
  ) {
    Qn.value = ' '
    var w = Qn.scrollHeight - s
    i !== null &&
      ((v = w * i),
      g === 'border-box' && (v = v + s + d),
      (b = Math.max(v, b))),
      l !== null &&
        ((m = w * l),
        g === 'border-box' && (m = m + s + d),
        (S = b > m ? '' : 'hidden'),
        (b = Math.min(m, b)))
  }
  var x = { height: b, overflowY: S, resize: 'none' }
  return v && (x.minHeight = v), m && (x.maxHeight = m), x
}
var vR = [
    'prefixCls',
    'defaultValue',
    'value',
    'autoSize',
    'onResize',
    'className',
    'style',
    'disabled',
    'onChange',
    'onInternalAutoSize',
  ],
  nd = 0,
  ad = 1,
  rd = 2,
  gR = p.forwardRef(function (n, r) {
    var i = n,
      l = i.prefixCls,
      u = i.defaultValue,
      s = i.value,
      d = i.autoSize,
      g = i.onResize,
      h = i.className,
      v = i.style,
      m = i.disabled,
      S = i.onChange
    i.onInternalAutoSize
    var b = Wn(i, vR),
      w = Ho(u, {
        value: s,
        postState: function (I) {
          return I ?? ''
        },
      }),
      x = se(w, 2),
      O = x[0],
      C = x[1],
      A = function (I) {
        C(I.target.value), S == null || S(I)
      },
      R = p.useRef()
    p.useImperativeHandle(r, function () {
      return { textArea: R.current }
    })
    var N = p.useMemo(
        function () {
          return d && Ne(d) === 'object' ? [d.minRows, d.maxRows] : []
        },
        [d]
      ),
      H = se(N, 2),
      M = H[0],
      j = H[1],
      _ = !!d,
      G = function () {
        try {
          if (document.activeElement === R.current) {
            var I = R.current,
              ue = I.selectionStart,
              ce = I.selectionEnd,
              he = I.scrollTop
            R.current.setSelectionRange(ue, ce), (R.current.scrollTop = he)
          }
        } catch {}
      },
      P = p.useState(rd),
      Y = se(P, 2),
      te = Y[0],
      W = Y[1],
      ae = p.useState(),
      k = se(ae, 2),
      ne = k[0],
      $ = k[1],
      L = function () {
        W(nd)
      }
    jt(
      function () {
        _ && L()
      },
      [s, M, j, _]
    ),
      jt(
        function () {
          if (te === nd) W(ad)
          else if (te === ad) {
            var J = dR(R.current, !1, M, j)
            W(rd), $(J)
          } else G()
        },
        [te]
      )
    var Z = p.useRef(),
      oe = function () {
        Mo.cancel(Z.current)
      },
      T = function (I) {
        te === rd &&
          (g == null || g(I),
          d &&
            (oe(),
            (Z.current = Mo(function () {
              L()
            }))))
      }
    p.useEffect(function () {
      return oe
    }, [])
    var q = _ ? ne : null,
      ee = K(K({}, v), q)
    return (
      (te === nd || te === ad) &&
        ((ee.overflowY = 'hidden'), (ee.overflowX = 'hidden')),
      p.createElement(
        Vo,
        { onResize: T, disabled: !(d || g) },
        p.createElement(
          'textarea',
          Dt({}, b, {
            ref: R,
            style: ee,
            className: $e(l, h, V({}, ''.concat(l, '-disabled'), m)),
            disabled: m,
            value: O,
            onChange: A,
          })
        )
      )
    )
  }),
  hR = [
    'defaultValue',
    'value',
    'onFocus',
    'onBlur',
    'onChange',
    'allowClear',
    'maxLength',
    'onCompositionStart',
    'onCompositionEnd',
    'suffix',
    'prefixCls',
    'showCount',
    'count',
    'className',
    'style',
    'disabled',
    'hidden',
    'classNames',
    'styles',
    'onResize',
    'onClear',
    'onPressEnter',
    'readOnly',
    'autoSize',
    'onKeyDown',
  ],
  mR = ze.forwardRef(function (n, r) {
    var i,
      l = n.defaultValue,
      u = n.value,
      s = n.onFocus,
      d = n.onBlur,
      g = n.onChange,
      h = n.allowClear,
      v = n.maxLength,
      m = n.onCompositionStart,
      S = n.onCompositionEnd,
      b = n.suffix,
      w = n.prefixCls,
      x = w === void 0 ? 'rc-textarea' : w,
      O = n.showCount,
      C = n.count,
      A = n.className,
      R = n.style,
      N = n.disabled,
      H = n.hidden,
      M = n.classNames,
      j = n.styles,
      _ = n.onResize,
      G = n.onClear,
      P = n.onPressEnter,
      Y = n.readOnly,
      te = n.autoSize,
      W = n.onKeyDown,
      ae = Wn(n, hR),
      k = Ho(l, { value: u, defaultValue: l }),
      ne = se(k, 2),
      $ = ne[0],
      L = ne[1],
      Z = $ == null ? '' : String($),
      oe = ze.useState(!1),
      T = se(oe, 2),
      q = T[0],
      ee = T[1],
      J = ze.useRef(!1),
      I = ze.useState(null),
      ue = se(I, 2),
      ce = ue[0],
      he = ue[1],
      de = p.useRef(null),
      Se = p.useRef(null),
      Le = function () {
        var Oe
        return (Oe = Se.current) === null || Oe === void 0
          ? void 0
          : Oe.textArea
      },
      He = function () {
        Le().focus()
      }
    p.useImperativeHandle(r, function () {
      var Me
      return {
        resizableTextArea: Se.current,
        focus: He,
        blur: function () {
          Le().blur()
        },
        nativeElement:
          ((Me = de.current) === null || Me === void 0
            ? void 0
            : Me.nativeElement) || Le(),
      }
    }),
      p.useEffect(
        function () {
          ee(function (Me) {
            return !N && Me
          })
        },
        [N]
      )
    var Ce = ze.useState(null),
      Ve = se(Ce, 2),
      qe = Ve[0],
      _e = Ve[1]
    ze.useEffect(
      function () {
        if (qe) {
          var Me
          ;(Me = Le()).setSelectionRange.apply(Me, be(qe))
        }
      },
      [qe]
    )
    var xe = aR(C, O),
      pe = (i = xe.max) !== null && i !== void 0 ? i : v,
      De = Number(pe) > 0,
      Pe = xe.strategy(Z),
      _t = !!pe && Pe > pe,
      je = function (Oe, Ot) {
        var ve = Ot
        !J.current &&
          xe.exceedFormatter &&
          xe.max &&
          xe.strategy(Ot) > xe.max &&
          ((ve = xe.exceedFormatter(Ot, { max: xe.max })),
          Ot !== ve && _e([Le().selectionStart || 0, Le().selectionEnd || 0])),
          L(ve),
          jp(Oe.currentTarget, Oe, g, ve)
      },
      at = function (Oe) {
        ;(J.current = !0), m == null || m(Oe)
      },
      Re = function (Oe) {
        ;(J.current = !1), je(Oe, Oe.currentTarget.value), S == null || S(Oe)
      },
      Ut = function (Oe) {
        je(Oe, Oe.target.value)
      },
      zt = function (Oe) {
        Oe.key === 'Enter' && P && P(Oe), W == null || W(Oe)
      },
      ct = function (Oe) {
        ee(!0), s == null || s(Oe)
      },
      rt = function (Oe) {
        ee(!1), d == null || d(Oe)
      },
      Et = function (Oe) {
        L(''), He(), jp(Le(), Oe, g)
      },
      st = b,
      Xt
    xe.show &&
      (xe.showFormatter
        ? (Xt = xe.showFormatter({ value: Z, count: Pe, maxLength: pe }))
        : (Xt = ''.concat(Pe).concat(De ? ' / '.concat(pe) : '')),
      (st = ze.createElement(
        ze.Fragment,
        null,
        st,
        ze.createElement(
          'span',
          {
            className: $e(
              ''.concat(x, '-data-count'),
              M == null ? void 0 : M.count
            ),
            style: j == null ? void 0 : j.count,
          },
          Xt
        )
      )))
    var vt = function (Oe) {
        var Ot
        _ == null || _(Oe),
          (Ot = Le()) !== null && Ot !== void 0 && Ot.style.height && he(!0)
      },
      et = !te && !O && !h
    return ze.createElement(
      tR,
      {
        ref: de,
        value: Z,
        allowClear: h,
        handleReset: Et,
        suffix: st,
        prefixCls: x,
        classNames: K(
          K({}, M),
          {},
          {
            affixWrapper: $e(
              M == null ? void 0 : M.affixWrapper,
              V(
                V({}, ''.concat(x, '-show-count'), O),
                ''.concat(x, '-textarea-allow-clear'),
                h
              )
            ),
          }
        ),
        disabled: N,
        focused: q,
        className: $e(A, _t && ''.concat(x, '-out-of-range')),
        style: K(K({}, R), ce && !et ? { height: 'auto' } : {}),
        dataAttrs: {
          affixWrapper: { 'data-count': typeof Xt == 'string' ? Xt : void 0 },
        },
        hidden: H,
        readOnly: Y,
        onClear: G,
      },
      ze.createElement(
        gR,
        Dt({}, ae, {
          autoSize: te,
          maxLength: v,
          onKeyDown: zt,
          onChange: Ut,
          onFocus: ct,
          onBlur: rt,
          onCompositionStart: at,
          onCompositionEnd: Re,
          className: $e(M == null ? void 0 : M.textarea),
          style: K(
            K({}, j == null ? void 0 : j.textarea),
            {},
            { resize: R == null ? void 0 : R.resize }
          ),
          disabled: N,
          prefixCls: x,
          onResize: vt,
          ref: Se,
          readOnly: Y,
        })
      )
    )
  })
const pR = (n) => {
    const { componentCls: r, paddingLG: i } = n,
      l = `${r}-textarea`
    return {
      [`textarea${r}`]: {
        maxWidth: '100%',
        height: 'auto',
        minHeight: n.controlHeight,
        lineHeight: n.lineHeight,
        verticalAlign: 'bottom',
        transition: `all ${n.motionDurationSlow}`,
        resize: 'vertical',
        [`&${r}-mouse-active`]: {
          transition: `all ${n.motionDurationSlow}, height 0s, width 0s`,
        },
      },
      [`${r}-textarea-affix-wrapper-resize-dirty`]: { width: 'auto' },
      [l]: {
        position: 'relative',
        '&-show-count': {
          [`${r}-data-count`]: {
            position: 'absolute',
            bottom: n.calc(n.fontSize).mul(n.lineHeight).mul(-1).equal(),
            insetInlineEnd: 0,
            color: n.colorTextDescription,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          },
        },
        [`
        &-allow-clear > ${r},
        &-affix-wrapper${l}-has-feedback ${r}
      `]: { paddingInlineEnd: i },
        [`&-affix-wrapper${r}-affix-wrapper`]: {
          padding: 0,
          [`> textarea${r}`]: {
            fontSize: 'inherit',
            border: 'none',
            outline: 'none',
            background: 'transparent',
            minHeight: n
              .calc(n.controlHeight)
              .sub(n.calc(n.lineWidth).mul(2))
              .equal(),
            '&:focus': { boxShadow: 'none !important' },
          },
          [`${r}-suffix`]: {
            margin: 0,
            '> *:not(:last-child)': { marginInline: 0 },
            [`${r}-clear-icon`]: {
              position: 'absolute',
              insetInlineEnd: n.paddingInline,
              insetBlockStart: n.paddingXS,
            },
            [`${l}-suffix`]: {
              position: 'absolute',
              top: 0,
              insetInlineEnd: n.paddingInline,
              bottom: 0,
              zIndex: 1,
              display: 'inline-flex',
              alignItems: 'center',
              margin: 'auto',
              pointerEvents: 'none',
            },
          },
        },
        [`&-affix-wrapper${r}-affix-wrapper-rtl`]: {
          [`${r}-suffix`]: {
            [`${r}-data-count`]: { direction: 'ltr', insetInlineStart: 0 },
          },
        },
        [`&-affix-wrapper${r}-affix-wrapper-sm`]: {
          [`${r}-suffix`]: {
            [`${r}-clear-icon`]: { insetInlineEnd: n.paddingInlineSM },
          },
        },
      },
    }
  },
  yR = Ur(
    ['Input', 'TextArea'],
    (n) => {
      const r = La(n, Ov(n))
      return [pR(r)]
    },
    Tv,
    { resetFont: !1 }
  )
var bR = function (n, r) {
  var i = {}
  for (var l in n)
    Object.prototype.hasOwnProperty.call(n, l) &&
      r.indexOf(l) < 0 &&
      (i[l] = n[l])
  if (n != null && typeof Object.getOwnPropertySymbols == 'function')
    for (var u = 0, l = Object.getOwnPropertySymbols(n); u < l.length; u++)
      r.indexOf(l[u]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(n, l[u]) &&
        (i[l[u]] = n[l[u]])
  return i
}
const SR = p.forwardRef((n, r) => {
  var i
  const {
      prefixCls: l,
      bordered: u = !0,
      size: s,
      disabled: d,
      status: g,
      allowClear: h,
      classNames: v,
      rootClassName: m,
      className: S,
      style: b,
      styles: w,
      variant: x,
      showCount: O,
      onMouseDown: C,
      onResize: A,
    } = n,
    R = bR(n, [
      'prefixCls',
      'bordered',
      'size',
      'disabled',
      'status',
      'allowClear',
      'classNames',
      'rootClassName',
      'className',
      'style',
      'styles',
      'variant',
      'showCount',
      'onMouseDown',
      'onResize',
    ]),
    {
      getPrefixCls: N,
      direction: H,
      allowClear: M,
      autoComplete: j,
      className: _,
      style: G,
      classNames: P,
      styles: Y,
    } = Fo('textArea'),
    te = p.useContext(Sc),
    W = d ?? te,
    { status: ae, hasFeedback: k, feedbackIcon: ne } = p.useContext(tv),
    $ = eT(ae, g),
    L = p.useRef(null)
  p.useImperativeHandle(r, () => {
    var xe
    return {
      resizableTextArea:
        (xe = L.current) === null || xe === void 0
          ? void 0
          : xe.resizableTextArea,
      focus: (pe) => {
        var De, Pe
        eR(
          (Pe =
            (De = L.current) === null || De === void 0
              ? void 0
              : De.resizableTextArea) === null || Pe === void 0
            ? void 0
            : Pe.textArea,
          pe
        )
      },
      blur: () => {
        var pe
        return (pe = L.current) === null || pe === void 0 ? void 0 : pe.blur()
      },
    }
  })
  const Z = N('input', l),
    oe = k2(Z),
    [T, q, ee] = IT(Z, m),
    [J] = yR(Z, oe),
    { compactSize: I, compactItemClassnames: ue } = ow(Z, H),
    ce = ub((xe) => {
      var pe
      return (pe = s ?? I) !== null && pe !== void 0 ? pe : xe
    }),
    [he, de] = tT('textArea', x, u),
    Se = rR(h ?? M),
    [Le, He] = p.useState(!1),
    [Ce, Ve] = p.useState(!1),
    qe = (xe) => {
      He(!0), C == null || C(xe)
      const pe = () => {
        He(!1), document.removeEventListener('mouseup', pe)
      }
      document.addEventListener('mouseup', pe)
    },
    _e = (xe) => {
      var pe, De
      if ((A == null || A(xe), Le && typeof getComputedStyle == 'function')) {
        const Pe =
          (De =
            (pe = L.current) === null || pe === void 0
              ? void 0
              : pe.nativeElement) === null || De === void 0
            ? void 0
            : De.querySelector('textarea')
        Pe && getComputedStyle(Pe).resize === 'both' && Ve(!0)
      }
    }
  return T(
    J(
      p.createElement(
        mR,
        Object.assign({ autoComplete: j }, R, {
          style: Object.assign(Object.assign({}, G), b),
          styles: Object.assign(Object.assign({}, Y), w),
          disabled: W,
          allowClear: Se,
          className: $e(
            ee,
            oe,
            S,
            m,
            ue,
            _,
            Ce && `${Z}-textarea-affix-wrapper-resize-dirty`
          ),
          classNames: Object.assign(Object.assign(Object.assign({}, v), P), {
            textarea: $e(
              { [`${Z}-sm`]: ce === 'small', [`${Z}-lg`]: ce === 'large' },
              q,
              v == null ? void 0 : v.textarea,
              P.textarea,
              Le && `${Z}-mouse-active`
            ),
            variant: $e({ [`${Z}-${he}`]: de }, JO(Z, $)),
            affixWrapper: $e(
              `${Z}-textarea-affix-wrapper`,
              {
                [`${Z}-affix-wrapper-rtl`]: H === 'rtl',
                [`${Z}-affix-wrapper-sm`]: ce === 'small',
                [`${Z}-affix-wrapper-lg`]: ce === 'large',
                [`${Z}-textarea-show-count`]:
                  O ||
                  ((i = n.count) === null || i === void 0 ? void 0 : i.show),
              },
              q
            ),
          }),
          prefixCls: Z,
          suffix:
            k &&
            p.createElement('span', { className: `${Z}-textarea-suffix` }, ne),
          showCount: O,
          ref: L,
          onResize: _e,
          onMouseDown: qe,
        })
      )
    )
  )
})
function CR(n, r, i) {
  return typeof i == 'boolean'
    ? i
    : n.length
      ? !0
      : ur(r).some((u) => u.type === _b)
}
var Lb = function (n, r) {
  var i = {}
  for (var l in n)
    Object.prototype.hasOwnProperty.call(n, l) &&
      r.indexOf(l) < 0 &&
      (i[l] = n[l])
  if (n != null && typeof Object.getOwnPropertySymbols == 'function')
    for (var u = 0, l = Object.getOwnPropertySymbols(n); u < l.length; u++)
      r.indexOf(l[u]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(n, l[u]) &&
        (i[l[u]] = n[l[u]])
  return i
}
function Dc({ suffixCls: n, tagName: r, displayName: i }) {
  return (l) =>
    p.forwardRef((s, d) =>
      p.createElement(l, Object.assign({ ref: d, suffixCls: n, tagName: r }, s))
    )
}
const Av = p.forwardRef((n, r) => {
    const { prefixCls: i, suffixCls: l, className: u, tagName: s } = n,
      d = Lb(n, ['prefixCls', 'suffixCls', 'className', 'tagName']),
      { getPrefixCls: g } = p.useContext(Nn),
      h = g('layout', i),
      [v, m, S] = Ab(h),
      b = l ? `${h}-${l}` : h
    return v(
      p.createElement(
        s,
        Object.assign({ className: $e(i || b, u, m, S), ref: r }, d)
      )
    )
  }),
  ER = p.forwardRef((n, r) => {
    const { direction: i } = p.useContext(Nn),
      [l, u] = p.useState([]),
      {
        prefixCls: s,
        className: d,
        rootClassName: g,
        children: h,
        hasSider: v,
        tagName: m,
        style: S,
      } = n,
      b = Lb(n, [
        'prefixCls',
        'className',
        'rootClassName',
        'children',
        'hasSider',
        'tagName',
        'style',
      ]),
      w = $c(b, ['suffixCls']),
      { getPrefixCls: x, className: O, style: C } = Fo('layout'),
      A = x('layout', s),
      R = CR(l, h, v),
      [N, H, M] = Ab(A),
      j = $e(
        A,
        { [`${A}-has-sider`]: R, [`${A}-rtl`]: i === 'rtl' },
        O,
        d,
        g,
        H,
        M
      ),
      _ = p.useMemo(
        () => ({
          siderHook: {
            addSider: (G) => {
              u((P) => [].concat(be(P), [G]))
            },
            removeSider: (G) => {
              u((P) => P.filter((Y) => Y !== G))
            },
          },
        }),
        []
      )
    return N(
      p.createElement(
        Ob.Provider,
        { value: _ },
        p.createElement(
          m,
          Object.assign(
            {
              ref: r,
              className: j,
              style: Object.assign(Object.assign({}, C), S),
            },
            w
          ),
          h
        )
      )
    )
  }),
  xR = Dc({ tagName: 'div', displayName: 'Layout' })(ER),
  wR = Dc({ suffixCls: 'header', tagName: 'header', displayName: 'Header' })(
    Av
  ),
  OR = Dc({ suffixCls: 'footer', tagName: 'footer', displayName: 'Footer' })(
    Av
  ),
  TR = Dc({ suffixCls: 'content', tagName: 'main', displayName: 'Content' })(
    Av
  ),
  hi = xR
hi.Header = wR
hi.Footer = OR
hi.Content = TR
hi.Sider = _b
hi._InternalSiderContext = Mb
const RR = (n, r = !1) => (r && n == null ? [] : Array.isArray(n) ? n : [n])
var AR = {
    icon: {
      tag: 'svg',
      attrs: { viewBox: '64 64 896 896', focusable: 'false' },
      children: [
        {
          tag: 'path',
          attrs: {
            d: 'M832 64H296c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h496v688c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8V96c0-17.7-14.3-32-32-32zM704 192H192c-17.7 0-32 14.3-32 32v530.7c0 8.5 3.4 16.6 9.4 22.6l173.3 173.3c2.2 2.2 4.7 4 7.4 5.5v1.9h4.2c3.5 1.3 7.2 2 11 2H704c17.7 0 32-14.3 32-32V224c0-17.7-14.3-32-32-32zM350 856.2L263.9 770H350v86.2zM664 888H414V746c0-22.1-17.9-40-40-40H232V264h432v624z',
          },
        },
      ],
    },
    name: 'copy',
    theme: 'outlined',
  },
  MR = function (r, i) {
    return p.createElement(ga, Dt({}, r, { ref: i, icon: AR }))
  },
  _R = p.forwardRef(MR),
  zR = {
    icon: {
      tag: 'svg',
      attrs: { viewBox: '64 64 896 896', focusable: 'false' },
      children: [
        {
          tag: 'path',
          attrs: {
            d: 'M257.7 752c2 0 4-.2 6-.5L431.9 722c2-.4 3.9-1.3 5.3-2.8l423.9-423.9a9.96 9.96 0 000-14.1L694.9 114.9c-1.9-1.9-4.4-2.9-7.1-2.9s-5.2 1-7.1 2.9L256.8 538.8c-1.5 1.5-2.4 3.3-2.8 5.3l-29.5 168.2a33.5 33.5 0 009.4 29.8c6.6 6.4 14.9 9.9 23.8 9.9zm67.4-174.4L687.8 215l73.3 73.3-362.7 362.6-88.9 15.7 15.6-89zM880 836H144c-17.7 0-32 14.3-32 32v36c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-36c0-17.7-14.3-32-32-32z',
          },
        },
      ],
    },
    name: 'edit',
    theme: 'outlined',
  },
  $R = function (r, i) {
    return p.createElement(ga, Dt({}, r, { ref: i, icon: zR }))
  },
  NR = p.forwardRef($R),
  jR = {
    icon: {
      tag: 'svg',
      attrs: { viewBox: '64 64 896 896', focusable: 'false' },
      children: [
        {
          tag: 'path',
          attrs: {
            d: 'M864 170h-60c-4.4 0-8 3.6-8 8v518H310v-73c0-6.7-7.8-10.5-13-6.3l-141.9 112a8 8 0 000 12.6l141.9 112c5.3 4.2 13 .4 13-6.3v-75h498c35.3 0 64-28.7 64-64V178c0-4.4-3.6-8-8-8z',
          },
        },
      ],
    },
    name: 'enter',
    theme: 'outlined',
  },
  DR = function (r, i) {
    return p.createElement(ga, Dt({}, r, { ref: i, icon: jR }))
  },
  HR = p.forwardRef(DR)
const BR = (n, r, i, l) => {
    const { titleMarginBottom: u, fontWeightStrong: s } = l
    return {
      marginBottom: u,
      color: i,
      fontWeight: s,
      fontSize: n,
      lineHeight: r,
    }
  },
  LR = (n) => {
    const r = [1, 2, 3, 4, 5],
      i = {}
    return (
      r.forEach((l) => {
        i[
          `
      h${l}&,
      div&-h${l},
      div&-h${l} > textarea,
      h${l}
    `
        ] = BR(
          n[`fontSizeHeading${l}`],
          n[`lineHeightHeading${l}`],
          n.colorTextHeading,
          n
        )
      }),
      i
    )
  },
  VR = (n) => {
    const { componentCls: r } = n
    return {
      'a&, a': Object.assign(Object.assign({}, Fy(n)), {
        userSelect: 'text',
        [`&[disabled], &${r}-disabled`]: {
          color: n.colorTextDisabled,
          cursor: 'not-allowed',
          '&:active, &:hover': { color: n.colorTextDisabled },
          '&:active': { pointerEvents: 'none' },
        },
      }),
    }
  },
  UR = (n) => ({
    code: {
      margin: '0 0.2em',
      paddingInline: '0.4em',
      paddingBlock: '0.2em 0.1em',
      fontSize: '85%',
      fontFamily: n.fontFamilyCode,
      background: 'rgba(150, 150, 150, 0.1)',
      border: '1px solid rgba(100, 100, 100, 0.2)',
      borderRadius: 3,
    },
    kbd: {
      margin: '0 0.2em',
      paddingInline: '0.4em',
      paddingBlock: '0.15em 0.1em',
      fontSize: '90%',
      fontFamily: n.fontFamilyCode,
      background: 'rgba(150, 150, 150, 0.06)',
      border: '1px solid rgba(100, 100, 100, 0.2)',
      borderBottomWidth: 2,
      borderRadius: 3,
    },
    mark: { padding: 0, backgroundColor: yc[2] },
    'u, ins': { textDecoration: 'underline', textDecorationSkipInk: 'auto' },
    's, del': { textDecoration: 'line-through' },
    strong: { fontWeight: 600 },
    'ul, ol': {
      marginInline: 0,
      marginBlock: '0 1em',
      padding: 0,
      li: {
        marginInline: '20px 0',
        marginBlock: 0,
        paddingInline: '4px 0',
        paddingBlock: 0,
      },
    },
    ul: { listStyleType: 'circle', ul: { listStyleType: 'disc' } },
    ol: { listStyleType: 'decimal' },
    'pre, blockquote': { margin: '1em 0' },
    pre: {
      padding: '0.4em 0.6em',
      whiteSpace: 'pre-wrap',
      wordWrap: 'break-word',
      background: 'rgba(150, 150, 150, 0.1)',
      border: '1px solid rgba(100, 100, 100, 0.2)',
      borderRadius: 3,
      fontFamily: n.fontFamilyCode,
      code: {
        display: 'inline',
        margin: 0,
        padding: 0,
        fontSize: 'inherit',
        fontFamily: 'inherit',
        background: 'transparent',
        border: 0,
      },
    },
    blockquote: {
      paddingInline: '0.6em 0',
      paddingBlock: 0,
      borderInlineStart: '4px solid rgba(100, 100, 100, 0.2)',
      opacity: 0.85,
    },
  }),
  FR = (n) => {
    const { componentCls: r, paddingSM: i } = n,
      l = i
    return {
      '&-edit-content': {
        position: 'relative',
        'div&': {
          insetInlineStart: n.calc(n.paddingSM).mul(-1).equal(),
          marginTop: n.calc(l).mul(-1).equal(),
          marginBottom: `calc(1em - ${Ze(l)})`,
        },
        [`${r}-edit-content-confirm`]: {
          position: 'absolute',
          insetInlineEnd: n.calc(n.marginXS).add(2).equal(),
          insetBlockEnd: n.marginXS,
          color: n.colorIcon,
          fontWeight: 'normal',
          fontSize: n.fontSize,
          fontStyle: 'normal',
          pointerEvents: 'none',
        },
        textarea: {
          margin: '0!important',
          MozTransition: 'none',
          height: '1em',
        },
      },
    }
  },
  qR = (n) => ({
    [`${n.componentCls}-copy-success`]: {
      '\n    &,\n    &:hover,\n    &:focus': { color: n.colorSuccess },
    },
    [`${n.componentCls}-copy-icon-only`]: { marginInlineStart: 0 },
  }),
  GR = () => ({
    '\n  a&-ellipsis,\n  span&-ellipsis\n  ': {
      display: 'inline-block',
      maxWidth: '100%',
    },
    '&-ellipsis-single-line': {
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      'a&, span&': { verticalAlign: 'bottom' },
      '> code': {
        paddingBlock: 0,
        maxWidth: 'calc(100% - 1.2em)',
        display: 'inline-block',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        verticalAlign: 'bottom',
        boxSizing: 'content-box',
      },
    },
    '&-ellipsis-multiple-line': {
      display: '-webkit-box',
      overflow: 'hidden',
      WebkitLineClamp: 3,
      WebkitBoxOrient: 'vertical',
    },
  }),
  PR = (n) => {
    const { componentCls: r, titleMarginTop: i } = n
    return {
      [r]: Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign(
                    Object.assign(
                      Object.assign(
                        {
                          color: n.colorText,
                          wordBreak: 'break-word',
                          lineHeight: n.lineHeight,
                          [`&${r}-secondary`]: {
                            color: n.colorTextDescription,
                          },
                          [`&${r}-success`]: { color: n.colorSuccessText },
                          [`&${r}-warning`]: { color: n.colorWarningText },
                          [`&${r}-danger`]: {
                            color: n.colorErrorText,
                            'a&:active, a&:focus': {
                              color: n.colorErrorTextActive,
                            },
                            'a&:hover': { color: n.colorErrorTextHover },
                          },
                          [`&${r}-disabled`]: {
                            color: n.colorTextDisabled,
                            cursor: 'not-allowed',
                            userSelect: 'none',
                          },
                          '\n        div&,\n        p\n      ': {
                            marginBottom: '1em',
                          },
                        },
                        LR(n)
                      ),
                      {
                        [`
      & + h1${r},
      & + h2${r},
      & + h3${r},
      & + h4${r},
      & + h5${r}
      `]: { marginTop: i },
                        '\n      div,\n      ul,\n      li,\n      p,\n      h1,\n      h2,\n      h3,\n      h4,\n      h5':
                          {
                            '\n        + h1,\n        + h2,\n        + h3,\n        + h4,\n        + h5\n        ':
                              { marginTop: i },
                          },
                      }
                    ),
                    UR(n)
                  ),
                  VR(n)
                ),
                {
                  [`
        ${r}-expand,
        ${r}-collapse,
        ${r}-edit,
        ${r}-copy
      `]: Object.assign(Object.assign({}, Fy(n)), {
                    marginInlineStart: n.marginXXS,
                  }),
                }
              ),
              FR(n)
            ),
            qR(n)
          ),
          GR()
        ),
        { '&-rtl': { direction: 'rtl' } }
      ),
    }
  },
  XR = () => ({ titleMarginTop: '1.2em', titleMarginBottom: '0.5em' }),
  Vb = Ur('Typography', (n) => [PR(n)], XR),
  YR = (n) => {
    const {
        prefixCls: r,
        'aria-label': i,
        className: l,
        style: u,
        direction: s,
        maxLength: d,
        autoSize: g = !0,
        value: h,
        onSave: v,
        onCancel: m,
        onEnd: S,
        component: b,
        enterIcon: w = p.createElement(HR, null),
      } = n,
      x = p.useRef(null),
      O = p.useRef(!1),
      C = p.useRef(null),
      [A, R] = p.useState(h)
    p.useEffect(() => {
      R(h)
    }, [h]),
      p.useEffect(() => {
        var k
        if (
          !((k = x.current) === null || k === void 0) &&
          k.resizableTextArea
        ) {
          const { textArea: ne } = x.current.resizableTextArea
          ne.focus()
          const { length: $ } = ne.value
          ne.setSelectionRange($, $)
        }
      }, [])
    const N = ({ target: k }) => {
        R(k.value.replace(/[\n\r]/g, ''))
      },
      H = () => {
        O.current = !0
      },
      M = () => {
        O.current = !1
      },
      j = ({ keyCode: k }) => {
        O.current || (C.current = k)
      },
      _ = () => {
        v(A.trim())
      },
      G = ({ keyCode: k, ctrlKey: ne, altKey: $, metaKey: L, shiftKey: Z }) => {
        C.current !== k ||
          O.current ||
          ne ||
          $ ||
          L ||
          Z ||
          (k === K0.ENTER ? (_(), S == null || S()) : k === K0.ESC && m())
      },
      P = () => {
        _()
      },
      [Y, te, W] = Vb(r),
      ae = $e(
        r,
        `${r}-edit-content`,
        { [`${r}-rtl`]: s === 'rtl', [`${r}-${b}`]: !!b },
        l,
        te,
        W
      )
    return Y(
      p.createElement(
        'div',
        { className: ae, style: u },
        p.createElement(SR, {
          ref: x,
          maxLength: d,
          value: A,
          onChange: N,
          onKeyDown: j,
          onKeyUp: G,
          onCompositionStart: H,
          onCompositionEnd: M,
          onBlur: P,
          'aria-label': i,
          rows: 1,
          autoSize: g,
        }),
        w !== null ? ab(w, { className: `${r}-edit-content-confirm` }) : null
      )
    )
  }
var id, Bp
function kR() {
  return (
    Bp ||
      ((Bp = 1),
      (id = function () {
        var n = document.getSelection()
        if (!n.rangeCount) return function () {}
        for (
          var r = document.activeElement, i = [], l = 0;
          l < n.rangeCount;
          l++
        )
          i.push(n.getRangeAt(l))
        switch (r.tagName.toUpperCase()) {
          case 'INPUT':
          case 'TEXTAREA':
            r.blur()
            break
          default:
            r = null
            break
        }
        return (
          n.removeAllRanges(),
          function () {
            n.type === 'Caret' && n.removeAllRanges(),
              n.rangeCount ||
                i.forEach(function (u) {
                  n.addRange(u)
                }),
              r && r.focus()
          }
        )
      })),
    id
  )
}
var ld, Lp
function QR() {
  if (Lp) return ld
  Lp = 1
  var n = kR(),
    r = { 'text/plain': 'Text', 'text/html': 'Url', default: 'Text' },
    i = 'Copy to clipboard: #{key}, Enter'
  function l(s) {
    var d = (/mac os x/i.test(navigator.userAgent) ? '⌘' : 'Ctrl') + '+C'
    return s.replace(/#{\s*key\s*}/g, d)
  }
  function u(s, d) {
    var g,
      h,
      v,
      m,
      S,
      b,
      w = !1
    d || (d = {}), (g = d.debug || !1)
    try {
      ;(v = n()),
        (m = document.createRange()),
        (S = document.getSelection()),
        (b = document.createElement('span')),
        (b.textContent = s),
        (b.ariaHidden = 'true'),
        (b.style.all = 'unset'),
        (b.style.position = 'fixed'),
        (b.style.top = 0),
        (b.style.clip = 'rect(0, 0, 0, 0)'),
        (b.style.whiteSpace = 'pre'),
        (b.style.webkitUserSelect = 'text'),
        (b.style.MozUserSelect = 'text'),
        (b.style.msUserSelect = 'text'),
        (b.style.userSelect = 'text'),
        b.addEventListener('copy', function (O) {
          if ((O.stopPropagation(), d.format))
            if ((O.preventDefault(), typeof O.clipboardData > 'u')) {
              g && console.warn('unable to use e.clipboardData'),
                g && console.warn('trying IE specific stuff'),
                window.clipboardData.clearData()
              var C = r[d.format] || r.default
              window.clipboardData.setData(C, s)
            } else
              O.clipboardData.clearData(), O.clipboardData.setData(d.format, s)
          d.onCopy && (O.preventDefault(), d.onCopy(O.clipboardData))
        }),
        document.body.appendChild(b),
        m.selectNodeContents(b),
        S.addRange(m)
      var x = document.execCommand('copy')
      if (!x) throw new Error('copy command was unsuccessful')
      w = !0
    } catch (O) {
      g && console.error('unable to copy using execCommand: ', O),
        g && console.warn('trying IE specific stuff')
      try {
        window.clipboardData.setData(d.format || 'text', s),
          d.onCopy && d.onCopy(window.clipboardData),
          (w = !0)
      } catch (C) {
        g && console.error('unable to copy using clipboardData: ', C),
          g && console.error('falling back to prompt'),
          (h = l('message' in d ? d.message : i)),
          window.prompt(h, s)
      }
    } finally {
      S &&
        (typeof S.removeRange == 'function'
          ? S.removeRange(m)
          : S.removeAllRanges()),
        b && document.body.removeChild(b),
        v()
    }
    return w
  }
  return (ld = u), ld
}
var ZR = QR()
const KR = Lo(ZR)
var IR = function (n, r, i, l) {
  function u(s) {
    return s instanceof i
      ? s
      : new i(function (d) {
          d(s)
        })
  }
  return new (i || (i = Promise))(function (s, d) {
    function g(m) {
      try {
        v(l.next(m))
      } catch (S) {
        d(S)
      }
    }
    function h(m) {
      try {
        v(l.throw(m))
      } catch (S) {
        d(S)
      }
    }
    function v(m) {
      m.done ? s(m.value) : u(m.value).then(g, h)
    }
    v((l = l.apply(n, r || [])).next())
  })
}
const WR = ({ copyConfig: n, children: r }) => {
  const [i, l] = p.useState(!1),
    [u, s] = p.useState(!1),
    d = p.useRef(null),
    g = () => {
      d.current && clearTimeout(d.current)
    },
    h = {}
  n.format && (h.format = n.format), p.useEffect(() => g, [])
  const v = Zn((m) =>
    IR(void 0, void 0, void 0, function* () {
      var S
      m == null || m.preventDefault(), m == null || m.stopPropagation(), s(!0)
      try {
        const b = typeof n.text == 'function' ? yield n.text() : n.text
        KR(b || RR(r, !0).join('') || '', h),
          s(!1),
          l(!0),
          g(),
          (d.current = setTimeout(() => {
            l(!1)
          }, 3e3)),
          (S = n.onCopy) === null || S === void 0 || S.call(n, m)
      } catch (b) {
        throw (s(!1), b)
      }
    })
  )
  return { copied: i, copyLoading: u, onClick: v }
}
function od(n, r) {
  return p.useMemo(() => {
    const i = !!n
    return [
      i,
      Object.assign(Object.assign({}, r), i && typeof n == 'object' ? n : null),
    ]
  }, [n])
}
const JR = (n) => {
    const r = p.useRef(void 0)
    return (
      p.useEffect(() => {
        r.current = n
      }),
      r.current
    )
  },
  eA = (n, r, i) =>
    p.useMemo(
      () =>
        n === !0
          ? { title: r ?? i }
          : p.isValidElement(n)
            ? { title: n }
            : typeof n == 'object'
              ? Object.assign({ title: r ?? i }, n)
              : { title: n },
      [n, r, i]
    )
var tA = function (n, r) {
  var i = {}
  for (var l in n)
    Object.prototype.hasOwnProperty.call(n, l) &&
      r.indexOf(l) < 0 &&
      (i[l] = n[l])
  if (n != null && typeof Object.getOwnPropertySymbols == 'function')
    for (var u = 0, l = Object.getOwnPropertySymbols(n); u < l.length; u++)
      r.indexOf(l[u]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(n, l[u]) &&
        (i[l[u]] = n[l[u]])
  return i
}
const Ub = p.forwardRef((n, r) => {
  const {
      prefixCls: i,
      component: l = 'article',
      className: u,
      rootClassName: s,
      setContentRef: d,
      children: g,
      direction: h,
      style: v,
    } = n,
    m = tA(n, [
      'prefixCls',
      'component',
      'className',
      'rootClassName',
      'setContentRef',
      'children',
      'direction',
      'style',
    ]),
    {
      getPrefixCls: S,
      direction: b,
      className: w,
      style: x,
    } = Fo('typography'),
    O = h ?? b,
    C = d ? Tc(r, d) : r,
    A = S('typography', i),
    [R, N, H] = Vb(A),
    M = $e(A, w, { [`${A}-rtl`]: O === 'rtl' }, u, s, N, H),
    j = Object.assign(Object.assign({}, x), v)
  return R(
    p.createElement(l, Object.assign({ className: M, style: j, ref: C }, m), g)
  )
})
function Vp(n) {
  return n === !1 ? [!1, !1] : Array.isArray(n) ? n : [n]
}
function ud(n, r, i) {
  return n === !0 || n === void 0 ? r : n || (i && r)
}
function nA(n) {
  const r = document.createElement('em')
  n.appendChild(r)
  const i = n.getBoundingClientRect(),
    l = r.getBoundingClientRect()
  return (
    n.removeChild(r),
    i.left > l.left || l.right > i.right || i.top > l.top || l.bottom > i.bottom
  )
}
const Mv = (n) => ['string', 'number'].includes(typeof n),
  aA = ({
    prefixCls: n,
    copied: r,
    locale: i,
    iconOnly: l,
    tooltips: u,
    icon: s,
    tabIndex: d,
    onCopy: g,
    loading: h,
  }) => {
    const v = Vp(u),
      m = Vp(s),
      { copied: S, copy: b } = i ?? {},
      w = r ? S : b,
      x = ud(v[r ? 1 : 0], w),
      O = typeof x == 'string' ? x : w
    return p.createElement(
      jc,
      { title: x },
      p.createElement(
        'button',
        {
          type: 'button',
          className: $e(`${n}-copy`, {
            [`${n}-copy-success`]: r,
            [`${n}-copy-icon-only`]: l,
          }),
          onClick: g,
          'aria-label': O,
          tabIndex: d,
        },
        r
          ? ud(m[1], p.createElement(rT, null), !0)
          : ud(
              m[0],
              h ? p.createElement(K2, null) : p.createElement(_R, null),
              !0
            )
      )
    )
  },
  lc = p.forwardRef(({ style: n, children: r }, i) => {
    const l = p.useRef(null)
    return (
      p.useImperativeHandle(i, () => ({
        isExceed: () => {
          const u = l.current
          return u.scrollHeight > u.clientHeight
        },
        getHeight: () => l.current.clientHeight,
      })),
      p.createElement(
        'span',
        {
          'aria-hidden': !0,
          ref: l,
          style: Object.assign(
            {
              position: 'fixed',
              display: 'block',
              left: 0,
              top: 0,
              pointerEvents: 'none',
              backgroundColor: 'rgba(255, 0, 0, 0.65)',
            },
            n
          ),
        },
        r
      )
    )
  }),
  rA = (n) => n.reduce((r, i) => r + (Mv(i) ? String(i).length : 1), 0)
function Up(n, r) {
  let i = 0
  const l = []
  for (let u = 0; u < n.length; u += 1) {
    if (i === r) return l
    const s = n[u],
      g = Mv(s) ? String(s).length : 1,
      h = i + g
    if (h > r) {
      const v = r - i
      return l.push(String(s).slice(0, v)), l
    }
    l.push(s), (i = h)
  }
  return n
}
const cd = 0,
  sd = 1,
  fd = 2,
  dd = 3,
  Fp = 4,
  oc = {
    display: '-webkit-box',
    overflow: 'hidden',
    WebkitBoxOrient: 'vertical',
  }
function iA(n) {
  const {
      enableMeasure: r,
      width: i,
      text: l,
      children: u,
      rows: s,
      expanded: d,
      miscDeps: g,
      onEllipsis: h,
    } = n,
    v = p.useMemo(() => ur(l), [l]),
    m = p.useMemo(() => rA(v), [l]),
    S = p.useMemo(() => u(v, !1), [l]),
    [b, w] = p.useState(null),
    x = p.useRef(null),
    O = p.useRef(null),
    C = p.useRef(null),
    A = p.useRef(null),
    R = p.useRef(null),
    [N, H] = p.useState(!1),
    [M, j] = p.useState(cd),
    [_, G] = p.useState(0),
    [P, Y] = p.useState(null)
  jt(() => {
    j(r && i && m ? sd : cd)
  }, [i, l, s, r, v]),
    jt(() => {
      var k, ne, $, L
      if (M === sd) {
        j(fd)
        const Z = O.current && getComputedStyle(O.current).whiteSpace
        Y(Z)
      } else if (M === fd) {
        const Z = !!(
          !((k = C.current) === null || k === void 0) && k.isExceed()
        )
        j(Z ? dd : Fp), w(Z ? [0, m] : null), H(Z)
        const oe =
            ((ne = C.current) === null || ne === void 0
              ? void 0
              : ne.getHeight()) || 0,
          T =
            s === 1
              ? 0
              : (($ = A.current) === null || $ === void 0
                  ? void 0
                  : $.getHeight()) || 0,
          q =
            ((L = R.current) === null || L === void 0
              ? void 0
              : L.getHeight()) || 0,
          ee = Math.max(oe, T + q)
        G(ee + 1), h(Z)
      }
    }, [M])
  const te = b ? Math.ceil((b[0] + b[1]) / 2) : 0
  jt(() => {
    var k
    const [ne, $] = b || [0, 0]
    if (ne !== $) {
      const Z =
        (((k = x.current) === null || k === void 0 ? void 0 : k.getHeight()) ||
          0) > _
      let oe = te
      $ - ne === 1 && (oe = Z ? ne : $), w(Z ? [ne, oe] : [oe, $])
    }
  }, [b, te])
  const W = p.useMemo(
      () => {
        if (!r) return u(v, !1)
        if (M !== dd || !b || b[0] !== b[1]) {
          const k = u(v, !1)
          return [Fp, cd].includes(M)
            ? k
            : p.createElement(
                'span',
                {
                  style: Object.assign(Object.assign({}, oc), {
                    WebkitLineClamp: s,
                  }),
                },
                k
              )
        }
        return u(d ? v : Up(v, b[0]), N)
      },
      [d, M, b, v].concat(be(g))
    ),
    ae = {
      width: i,
      margin: 0,
      padding: 0,
      whiteSpace: P === 'nowrap' ? 'normal' : 'inherit',
    }
  return p.createElement(
    p.Fragment,
    null,
    W,
    M === fd &&
      p.createElement(
        p.Fragment,
        null,
        p.createElement(
          lc,
          {
            style: Object.assign(Object.assign(Object.assign({}, ae), oc), {
              WebkitLineClamp: s,
            }),
            ref: C,
          },
          S
        ),
        p.createElement(
          lc,
          {
            style: Object.assign(Object.assign(Object.assign({}, ae), oc), {
              WebkitLineClamp: s - 1,
            }),
            ref: A,
          },
          S
        ),
        p.createElement(
          lc,
          {
            style: Object.assign(Object.assign(Object.assign({}, ae), oc), {
              WebkitLineClamp: 1,
            }),
            ref: R,
          },
          u([], !0)
        )
      ),
    M === dd &&
      b &&
      b[0] !== b[1] &&
      p.createElement(
        lc,
        { style: Object.assign(Object.assign({}, ae), { top: 400 }), ref: x },
        u(Up(v, te), !0)
      ),
    M === sd &&
      p.createElement('span', { style: { whiteSpace: 'inherit' }, ref: O })
  )
}
const lA = ({
  enableEllipsis: n,
  isEllipsis: r,
  children: i,
  tooltipProps: l,
}) =>
  !(l != null && l.title) || !n
    ? i
    : p.createElement(jc, Object.assign({ open: r ? void 0 : !1 }, l), i)
var oA = function (n, r) {
  var i = {}
  for (var l in n)
    Object.prototype.hasOwnProperty.call(n, l) &&
      r.indexOf(l) < 0 &&
      (i[l] = n[l])
  if (n != null && typeof Object.getOwnPropertySymbols == 'function')
    for (var u = 0, l = Object.getOwnPropertySymbols(n); u < l.length; u++)
      r.indexOf(l[u]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(n, l[u]) &&
        (i[l[u]] = n[l[u]])
  return i
}
function uA(
  {
    mark: n,
    code: r,
    underline: i,
    delete: l,
    strong: u,
    keyboard: s,
    italic: d,
  },
  g
) {
  let h = g
  function v(m, S) {
    S && (h = p.createElement(m, {}, h))
  }
  return (
    v('strong', u),
    v('u', i),
    v('del', l),
    v('code', r),
    v('mark', n),
    v('kbd', s),
    v('i', d),
    h
  )
}
const cA = '...',
  qp = ['delete', 'mark', 'code', 'underline', 'strong', 'keyboard', 'italic'],
  Hc = p.forwardRef((n, r) => {
    var i
    const {
        prefixCls: l,
        className: u,
        style: s,
        type: d,
        disabled: g,
        children: h,
        ellipsis: v,
        editable: m,
        copyable: S,
        component: b,
        title: w,
      } = n,
      x = oA(n, [
        'prefixCls',
        'className',
        'style',
        'type',
        'disabled',
        'children',
        'ellipsis',
        'editable',
        'copyable',
        'component',
        'title',
      ]),
      { getPrefixCls: O, direction: C } = p.useContext(Nn),
      [A] = ax('Text'),
      R = p.useRef(null),
      N = p.useRef(null),
      H = O('typography', l),
      M = $c(x, qp),
      [j, _] = od(m),
      [G, P] = Ho(!1, { value: _.editing }),
      { triggerType: Y = ['icon'] } = _,
      te = (ve) => {
        var ye
        ve && ((ye = _.onStart) === null || ye === void 0 || ye.call(_)), P(ve)
      },
      W = JR(G)
    jt(() => {
      var ve
      !G && W && ((ve = N.current) === null || ve === void 0 || ve.focus())
    }, [G])
    const ae = (ve) => {
        ve == null || ve.preventDefault(), te(!0)
      },
      k = (ve) => {
        var ye
        ;(ye = _.onChange) === null || ye === void 0 || ye.call(_, ve), te(!1)
      },
      ne = () => {
        var ve
        ;(ve = _.onCancel) === null || ve === void 0 || ve.call(_), te(!1)
      },
      [$, L] = od(S),
      {
        copied: Z,
        copyLoading: oe,
        onClick: T,
      } = WR({ copyConfig: L, children: h }),
      [q, ee] = p.useState(!1),
      [J, I] = p.useState(!1),
      [ue, ce] = p.useState(!1),
      [he, de] = p.useState(!1),
      [Se, Le] = p.useState(!0),
      [He, Ce] = od(v, {
        expandable: !1,
        symbol: (ve) =>
          ve
            ? A == null
              ? void 0
              : A.collapse
            : A == null
              ? void 0
              : A.expand,
      }),
      [Ve, qe] = Ho(Ce.defaultExpanded || !1, { value: Ce.expanded }),
      _e = He && (!Ve || Ce.expandable === 'collapsible'),
      { rows: xe = 1 } = Ce,
      pe = p.useMemo(
        () =>
          _e &&
          (Ce.suffix !== void 0 || Ce.onEllipsis || Ce.expandable || j || $),
        [_e, Ce, j, $]
      )
    jt(() => {
      He && !pe && (ee(pp('webkitLineClamp')), I(pp('textOverflow')))
    }, [pe, He])
    const [De, Pe] = p.useState(_e),
      _t = p.useMemo(() => (pe ? !1 : xe === 1 ? J : q), [pe, J, q])
    jt(() => {
      Pe(_t && _e)
    }, [_t, _e])
    const je = _e && (De ? he : ue),
      at = _e && xe === 1 && De,
      Re = _e && xe > 1 && De,
      Ut = (ve, ye) => {
        var $t
        qe(ye.expanded),
          ($t = Ce.onExpand) === null || $t === void 0 || $t.call(Ce, ve, ye)
      },
      [zt, ct] = p.useState(0),
      rt = ({ offsetWidth: ve }) => {
        ct(ve)
      },
      Et = (ve) => {
        var ye
        ce(ve),
          ue !== ve &&
            ((ye = Ce.onEllipsis) === null || ye === void 0 || ye.call(Ce, ve))
      }
    p.useEffect(() => {
      const ve = R.current
      if (He && De && ve) {
        const ye = nA(ve)
        he !== ye && de(ye)
      }
    }, [He, De, h, Re, Se, zt]),
      p.useEffect(() => {
        const ve = R.current
        if (typeof IntersectionObserver > 'u' || !ve || !De || !_e) return
        const ye = new IntersectionObserver(() => {
          Le(!!ve.offsetParent)
        })
        return (
          ye.observe(ve),
          () => {
            ye.disconnect()
          }
        )
      }, [De, _e])
    const st = eA(Ce.tooltip, _.text, h),
      Xt = p.useMemo(() => {
        if (!(!He || De)) return [_.text, h, w, st.title].find(Mv)
      }, [He, De, w, st.title, je])
    if (G)
      return p.createElement(YR, {
        value:
          (i = _.text) !== null && i !== void 0
            ? i
            : typeof h == 'string'
              ? h
              : '',
        onSave: k,
        onCancel: ne,
        onEnd: _.onEnd,
        prefixCls: H,
        className: u,
        style: s,
        direction: C,
        component: b,
        maxLength: _.maxLength,
        autoSize: _.autoSize,
        enterIcon: _.enterIcon,
      })
    const vt = () => {
        const { expandable: ve, symbol: ye } = Ce
        return ve
          ? p.createElement(
              'button',
              {
                type: 'button',
                key: 'expand',
                className: `${H}-${Ve ? 'collapse' : 'expand'}`,
                onClick: ($t) => Ut($t, { expanded: !Ve }),
                'aria-label': Ve ? A.collapse : A == null ? void 0 : A.expand,
              },
              typeof ye == 'function' ? ye(Ve) : ye
            )
          : null
      },
      et = () => {
        if (!j) return
        const { icon: ve, tooltip: ye, tabIndex: $t } = _,
          Jn = ur(ye)[0] || (A == null ? void 0 : A.edit),
          ha = typeof Jn == 'string' ? Jn : ''
        return Y.includes('icon')
          ? p.createElement(
              jc,
              { key: 'edit', title: ye === !1 ? '' : Jn },
              p.createElement(
                'button',
                {
                  type: 'button',
                  ref: N,
                  className: `${H}-edit`,
                  onClick: ae,
                  'aria-label': ha,
                  tabIndex: $t,
                },
                ve || p.createElement(NR, { role: 'button' })
              )
            )
          : null
      },
      Me = () =>
        $
          ? p.createElement(
              aA,
              Object.assign({ key: 'copy' }, L, {
                prefixCls: H,
                copied: Z,
                locale: A,
                onCopy: T,
                loading: oe,
                iconOnly: h == null,
              })
            )
          : null,
      Oe = (ve) => [ve && vt(), et(), Me()],
      Ot = (ve) => [
        ve &&
          !Ve &&
          p.createElement('span', { 'aria-hidden': !0, key: 'ellipsis' }, cA),
        Ce.suffix,
        Oe(ve),
      ]
    return p.createElement(Vo, { onResize: rt, disabled: !_e }, (ve) =>
      p.createElement(
        lA,
        { tooltipProps: st, enableEllipsis: _e, isEllipsis: je },
        p.createElement(
          Ub,
          Object.assign(
            {
              className: $e(
                {
                  [`${H}-${d}`]: d,
                  [`${H}-disabled`]: g,
                  [`${H}-ellipsis`]: He,
                  [`${H}-ellipsis-single-line`]: at,
                  [`${H}-ellipsis-multiple-line`]: Re,
                },
                u
              ),
              prefixCls: l,
              style: Object.assign(Object.assign({}, s), {
                WebkitLineClamp: Re ? xe : void 0,
              }),
              component: b,
              ref: Tc(ve, R, r),
              direction: C,
              onClick: Y.includes('text') ? ae : void 0,
              'aria-label': Xt == null ? void 0 : Xt.toString(),
              title: w,
            },
            M
          ),
          p.createElement(
            iA,
            {
              enableMeasure: _e && !De,
              text: h,
              rows: xe,
              width: zt,
              onEllipsis: Et,
              expanded: Ve,
              miscDeps: [Z, Ve, oe, j, $, A].concat(be(qp.map((ye) => n[ye]))),
            },
            (ye, $t) =>
              uA(
                n,
                p.createElement(
                  p.Fragment,
                  null,
                  ye.length > 0 && $t && !Ve && Xt
                    ? p.createElement(
                        'span',
                        { key: 'show-content', 'aria-hidden': !0 },
                        ye
                      )
                    : ye,
                  Ot($t)
                )
              )
          )
        )
      )
    )
  })
var sA = function (n, r) {
  var i = {}
  for (var l in n)
    Object.prototype.hasOwnProperty.call(n, l) &&
      r.indexOf(l) < 0 &&
      (i[l] = n[l])
  if (n != null && typeof Object.getOwnPropertySymbols == 'function')
    for (var u = 0, l = Object.getOwnPropertySymbols(n); u < l.length; u++)
      r.indexOf(l[u]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(n, l[u]) &&
        (i[l[u]] = n[l[u]])
  return i
}
const fA = p.forwardRef((n, r) => {
    var { ellipsis: i, rel: l } = n,
      u = sA(n, ['ellipsis', 'rel'])
    const s = Object.assign(Object.assign({}, u), {
      rel: l === void 0 && u.target === '_blank' ? 'noopener noreferrer' : l,
    })
    return (
      delete s.navigate,
      p.createElement(
        Hc,
        Object.assign({}, s, { ref: r, ellipsis: !!i, component: 'a' })
      )
    )
  }),
  dA = p.forwardRef((n, r) =>
    p.createElement(Hc, Object.assign({ ref: r }, n, { component: 'div' }))
  )
var vA = function (n, r) {
  var i = {}
  for (var l in n)
    Object.prototype.hasOwnProperty.call(n, l) &&
      r.indexOf(l) < 0 &&
      (i[l] = n[l])
  if (n != null && typeof Object.getOwnPropertySymbols == 'function')
    for (var u = 0, l = Object.getOwnPropertySymbols(n); u < l.length; u++)
      r.indexOf(l[u]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(n, l[u]) &&
        (i[l[u]] = n[l[u]])
  return i
}
const gA = (n, r) => {
    var { ellipsis: i } = n,
      l = vA(n, ['ellipsis'])
    const u = p.useMemo(
      () => (i && typeof i == 'object' ? $c(i, ['expandable', 'rows']) : i),
      [i]
    )
    return p.createElement(
      Hc,
      Object.assign({ ref: r }, l, { ellipsis: u, component: 'span' })
    )
  },
  hA = p.forwardRef(gA)
var mA = function (n, r) {
  var i = {}
  for (var l in n)
    Object.prototype.hasOwnProperty.call(n, l) &&
      r.indexOf(l) < 0 &&
      (i[l] = n[l])
  if (n != null && typeof Object.getOwnPropertySymbols == 'function')
    for (var u = 0, l = Object.getOwnPropertySymbols(n); u < l.length; u++)
      r.indexOf(l[u]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(n, l[u]) &&
        (i[l[u]] = n[l[u]])
  return i
}
const pA = [1, 2, 3, 4, 5],
  yA = p.forwardRef((n, r) => {
    const { level: i = 1 } = n,
      l = mA(n, ['level']),
      u = pA.includes(i) ? `h${i}` : 'h1'
    return p.createElement(Hc, Object.assign({ ref: r }, l, { component: u }))
  }),
  ko = Ub
ko.Text = hA
ko.Link = fA
ko.Title = yA
ko.Paragraph = dA
const { Header: bA, Content: SA, Footer: CA } = hi,
  { Title: Gp, Text: vd } = ko
function EA() {
  return pn.jsxs(hi, {
    className: 'app-layout',
    children: [
      pn.jsx(bA, {
        className: 'app-header',
        children: pn.jsx(av, {
          align: 'center',
          size: 'large',
          children: pn.jsx(Gp, {
            level: 2,
            className: 'app-title',
            children: 'Kenney Asset Viewer',
          }),
        }),
      }),
      pn.jsx(SA, {
        className: 'app-content',
        children: pn.jsx('div', {
          className: 'content-container',
          children: pn.jsxs(av, {
            direction: 'vertical',
            size: 'large',
            style: { width: '100%' },
            children: [
              pn.jsxs('div', {
                className: 'welcome-section',
                children: [
                  pn.jsx(Gp, {
                    level: 3,
                    children: 'Welcome to Kenney Asset Viewer',
                  }),
                  pn.jsx(vd, {
                    type: 'secondary',
                    children:
                      'Browse and explore Kenney game assets with advanced search and preview capabilities.',
                  }),
                ],
              }),
              pn.jsx('div', {
                className: 'status-section',
                children: pn.jsx(vd, {
                  children: 'Project Status: Phase 1 - Setting up foundation',
                }),
              }),
            ],
          }),
        }),
      }),
      pn.jsx(CA, {
        className: 'app-footer',
        children: pn.jsx(vd, {
          type: 'secondary',
          children: 'Kenney Asset Viewer © 2025',
        }),
      }),
    ],
  })
}
IS.createRoot(document.getElementById('root')).render(
  pn.jsx(ze.StrictMode, { children: pn.jsx(EA, {}) })
)
