'use strict';
'function' != typeof Object.assign &&
Object.defineProperty(
  Object,
  'assign',
  {
    value: function (e) {
      if (null == e) throw new TypeError('Cannot convert undefined or null to object');
      for (var t = Object(e), o = 1; o < arguments.length; o++) {
        var a = arguments[o];
        if (null != a) for (var n in a) Object.prototype.hasOwnProperty.call(a, n) &&
        (t[n] = a[n])
      }
      return t
    },
    writable: !0,
    configurable: !0
  }
),
function () {
  var f = 'c 0,0 24.392087,19.72517 36.180844,54.66167 0,0 48.236745,-30.38694 50.617265,-27.46066 13.22774,16.26033 -2.13336,46.45082 -1.94161,63.80264 0.14492,13.11371 2.54331,25.66832 12.12811,41.90993 2.16927,3.67587 6.06061,-1.1205 4.33431,-4.78877 -3.63415,-7.7223 -17.6519,-25.84293 -0.90925,-64.0124 6.02747,-13.74129 1.27891,-27.63638 1.03513,-39.83038 -0.25802,-12.90538 4.23583,-16.17481 4.0553,-27.93207 -0.17944,-11.686206 -4.60483,-28.102606 -7.97309,-30.333313 -3.07478,-2.036354 -9.1407,-2.063158 -12.07717,-0.758219 -7.23781,3.216404 -8.52361,17.896966 -16.42196,28.01355 -3.415642,4.374902 -10.491978,9.350212 -22.103999,8.780002 -13.58177,0.24058 -27.395276,-5.03101 -46.92388,-2.05198 z',
  M = {
    bike: {
      wheelBase: 991,
      bottomBracketDrop: 66,
      wheelRadius: 340,
      handlebarDiameter: 31.8,
      stemLength: 110,
      stemAngle: 6,
      stemStack: 40,
      headsetBottomStack: 10,
      headsetTopStack: 20,
      headsetSpacersStack: 10,
      saddleLength: 275,
      saddleStack: 40,
      saddleAngle: 2,
      seatpostSetback: 25,
      forkLength: 350,
      forkRake: 45,
      topTubeCenterToCenter: 545,
      seatTubeCenterToTop: 540,
      headTubeLength: 125,
      chainStayLength: 406,
      seatTubeTopToTopTubeCenter: 70,
      headTubeTopToTopTubeCenter: 30,
      seatTubeAngle: 74,
      headTubeAngle: 72,
      crankLength: 172.5
    },
    undoHistory: [],
    shadowUndoHistory: [],
    shadowBike: {
    },
    lastHashBike: void 0,
    suppressHashChange: 0
  };
  function A(e, t) {
    void 0 !== e.headTubeLength &&
    void 0 !== e.forkLength &&
    void 0 !== e.headsetBottomStack &&
    (e.headsetBottomStack = void 0),
    void 0 === e.headTubeLength &&
    (
      void 0 === e.headsetBottomStack &&
      (e.headsetBottomStack = 2),
      void 0 !== e.forkLength
    ) &&
    (e.headTubeLength = t - e.forkLength - e.headsetBottomStack),
    void 0 === e.forkLength &&
    (
      void 0 === e.headsetBottomStack &&
      (e.headsetBottomStack = 2),
      e.forkLength = t - e.headTubeLength - e.headsetBottomStack
    ),
    void 0 === e.headsetBottomStack &&
    (
      e.headsetBottomStack = t - e.forkLength - e.headTubeLength,
      e.headsetBottomStack < 0
    ) &&
    (
      e.headsetBottomStack = 0,
      e.forkLength = t - e.headTubeLength - e.headsetBottomStack,
      e.forkLength < 0
    ) &&
    (e.forkLength = 0.5 * t, e.headTubeLength = 0.5 * t)
  }
  function H(e) {
    var t,
    o,
    a,
    n,
    d,
    r,
    i,
    s,
    l,
    p,
    h,
    c,
    b,
    u,
    k,
    S,
    T,
    m,
    v,
    f,
    g,
    $,
    w,
    B,
    M,
    H,
    C,
    L,
    F,
    X;
    void 0 === ($ = e).backHubX &&
    (
      void 0 === $.offsetX &&
      ($.offsetX = 0),
      void 0 === $.wheelRadius &&
      ($.wheelRadius = 340),
      $.backHubX = $.offsetX + $.wheelRadius
    ),
    void 0 === $.offsetX &&
    (
      void 0 === $.wheelRadius &&
      ($.wheelRadius = $.backHubX),
      $.offsetX = $.backHubX - $.wheelRadius
    ),
    $.wheelRadius = $.backHubX - $.offsetX,
    void 0 === $.hubY &&
    (
      void 0 === $.offsetY &&
      ($.offsetY = 4),
      $.hubY = $.offsetX + $.wheelRadius
    ),
    void 0 === $.offsetY &&
    ($.offsetY = $.hubY - $.wheelRadius),
    void 0 === $.bottomBracketY &&
    (
      void 0 === $.bottomBracketDrop &&
      (
        void 0 === $.bottomBracketHeight ? $.bottomBracketDrop = 70 : $.bottomBracketDrop = $.hubY - $.bottomBracketHeight - $.offsetY
      ),
      $.bottomBracketY = $.hubY - $.bottomBracketDrop
    ),
    $.bottomBracketDrop = $.hubY - $.bottomBracketY,
    $.bottomBracketHeight = $.hubY - $.bottomBracketDrop - $.offsetY,
    void 0 === $.bottomBracketX &&
    (
      void 0 === $.chainStayLength &&
      ($.chainStayLength = 410),
      $.bottomBracketX = $.backHubX + Math.sqrt(
        $.chainStayLength * $.chainStayLength - $.bottomBracketDrop * $.bottomBracketDrop
      )
    ),
    t = $.bottomBracketX - $.backHubX,
    $.chainStayLength = Math.sqrt(t * t + $.bottomBracketDrop * $.bottomBracketDrop),
    void 0 === (t = e).seatTubeTopCenterX &&
    (
      void 0 === t.seatTubeAngle &&
      (t.seatTubeAngle = 74),
      void 0 === t.seatTubeCenterToTop &&
      (t.seatTubeCenterToTop = 520),
      n = Snap.cos(t.seatTubeAngle),
      t.seatTubeTopCenterX = t.bottomBracketX - t.seatTubeCenterToTop * n
    ),
    void 0 === t.seatTubeTopCenterY &&
    (
      void 0 !== t.seatTubeAngle ? (
        o = t.bottomBracketX - t.seatTubeTopCenterX,
        i = Snap.tan(t.seatTubeAngle),
        t.seatTubeTopCenterY = (a = i * o) + t.bottomBracketY
      ) : void 0 !== t.seatTubeCenterToTop &&
      (
        o = t.bottomBracketX - t.seatTubeTopCenterX,
        C = t.seatTubeCenterToTop,
        a = Math.sqrt(C * C - o * o),
        t.seatTubeTopCenterY = a + t.bottomBracketY
      )
    ),
    o = t.bottomBracketX - t.seatTubeTopCenterX,
    a = t.seatTubeTopCenterY - t.bottomBracketY,
    t.seatTubeAngle = Snap.deg(Math.atan2(a, o)),
    void 0 === t.seatTubeCenterToTop &&
    (
      o = t.bottomBracketX - t.seatTubeTopCenterX,
      a = t.seatTubeTopCenterY - t.bottomBracketY,
      t.seatTubeCenterToTop = Math.sqrt(a * a + o * o)
    ),
    void 0 === t.seatpostSetback &&
    (t.seatpostSetback = 25),
    void 0 === t.saddleLength &&
    (t.saddleLength = 280),
    void 0 === t.saddleStack &&
    (t.saddleStack = 40),
    void 0 === t.saddleAngle &&
    (t.saddleAngle = 0),
    void 0 === t.saddleFrontToCenter &&
    (t.saddleFrontToCenter = 10 * Math.round(0.55 * t.saddleLength / 10)),
    n = t.saddleLength - t.saddleFrontToCenter,
    $ = Snap.cos(t.saddleAngle),
    void 0 === t.saddleBackX &&
    (
      void 0 === t.saddleTopY &&
      (
        void 0 === t.saddleTopToBottomBracket &&
        (t.saddleTopToBottomBracket = t.seatTubeCenterToTop + 210),
        t.saddleTopY = Snap.sin(t.seatTubeAngle) * t.saddleTopToBottomBracket + t.bottomBracketY
      ),
      B = t.bottomBracketX - Snap.cos(t.seatTubeAngle) * t.saddleTopToBottomBracket,
      t.saddleBackX = B - Snap.cos(t.saddleAngle) * n
    ),
    B = t.saddleBackX + $ * n,
    void 0 === t.saddleTopY &&
    (
      void 0 === t.saddleTopToBottomBracket ? (
        i = Snap.tan(t.seatTubeAngle),
        $ = t.bottomBracketX + t.bottomBracketY / i,
        t.saddleTopY = i * (o = $ - B)
      ) : (
        o = t.bottomBracketX - B,
        C = t.saddleTopToBottomBracket,
        t.saddleTopY = t.bottomBracketY + Math.sqrt(C * C - o * o)
      )
    ),
    o = t.bottomBracketX - B,
    a = t.saddleTopY - t.bottomBracketY,
    t.saddleTopToBottomBracket = Math.sqrt(a * a + o * o),
    void 0 === (n = e).frontHubX &&
    (
      void 0 === n.wheelBase &&
      (
        void 0 === n.bottomBracketToFrontHub ? n.wheelBase = 995 : (
          d = n.bottomBracketDrop,
          r = n.bottomBracketToFrontHub,
          n.wheelBase = n.bottomBracketX - n.backHubX + Math.sqrt(r * r - d * d)
        )
      ),
      n.frontHubX = n.backHubX + n.wheelBase
    ),
    n.wheelBase = n.frontHubX - n.backHubX,
    void 0 === n.bottomBracketToFrontHub &&
    (
      d = n.bottomBracketDrop,
      r = n.frontHubX - n.bottomBracketX,
      n.bottomBracketToFrontHub = Math.sqrt(r * r + d * d)
    ),
    null == (i = e).seatTubeTopToTopTubeCenter &&
    (i.seatTubeTopToTopTubeCenter = 30),
    null == i.headTubeTopToTopTubeCenter &&
    (i.headTubeTopToTopTubeCenter = 30),
    void 0 !== i.headTubeTopCenterX &&
    void 0 !== i.headTubeTopCenterY ||
    void 0 === i.reach ||
    void 0 === i.stack ||
    (
      i.headTubeTopCenterX = i.bottomBracketX + i.reach,
      i.headTubeTopCenterY = i.bottomBracketY + i.stack
    ),
    void 0 === i.headTubeTopCenterX &&
    (
      void 0 !== i.topTubeHorizontal ? i.headTubeTopCenterX = i.seatTubeTopCenterX + i.topTubeHorizontal : void 0 !== i.topTubeCenterToCenter &&
      (
        i.headTubeTopCenterX = i.seatTubeTopCenterX + i.topTubeCenterToCenter
      ),
      void 0 === i.headTubeTopCenterX &&
      void 0 === i.headTubeTopCenterY ? (
        void 0 === i.headTubeLength &&
        (i.headTubeLength = 140),
        void 0 === i.headTubeAngle &&
        (i.headTubeAngle = 72),
        void 0 === i.forkLength &&
        (i.forkLength = 370),
        void 0 === i.forkRake &&
        (i.forkRake = 45),
        void 0 === i.headsetBottomStack &&
        (i.headsetBottomStack = 2),
        c = 90 - i.headTubeAngle,
        k = i.forkLength + i.headsetBottomStack + i.headTubeLength,
        s = (p = i.forkRake) * Snap.cos(c),
        l = p * Snap.sin(c),
        v = i.frontHubX - s,
        g = i.hubY - l,
        s = k * Snap.cos(i.headTubeAngle),
        l = k * Snap.sin(i.headTubeAngle),
        i.headTubeTopCenterX = v - s,
        i.headTubeTopCenterY = g + l,
        s = (k = i.forkLength + i.headsetBottomStack) * Snap.cos(i.headTubeAngle),
        l = k * Snap.sin(i.headTubeAngle),
        i.headTubeBottomCenterX = v - s,
        i.headTubeBottomCenterY = g + l
      ) : void 0 === i.headTubeTopCenterY &&
      (
        s = i.frontHubX - i.headTubeTopCenterX,
        void 0 === i.headTubeAngle ? (
          void 0 === i.headTubeLength &&
          (i.headTubeLength = 125),
          void 0 === i.headsetBottomStack &&
          (i.headsetBottomStack = 2),
          void 0 === i.forkLength &&
          (i.forkLength = 370),
          k = i.headTubeLength + i.headsetBottomStack + i.forkLength,
          void 0 === i.forkRake &&
          (i.forkRake = 45),
          p = Math.sqrt(k * k + i.forkRake * i.forkRake),
          l = Math.sqrt(p * p - s * s),
          u = Snap.deg(Math.atan2(s, l)),
          b = Snap.asin(i.forkRake / p),
          i.headTubeAngle = 90 - (u - b),
          i.headTubeTopCenterY = l + i.hubY
        ) : void 0 === i.forkRake ? (
          void 0 === i.headTubeLength &&
          (i.headTubeLength = 125),
          void 0 === i.headsetBottomStack &&
          (i.headsetBottomStack = 2),
          void 0 === i.forkLength &&
          (i.forkLength = 370),
          g = k = i.headTubeLength + i.headsetBottomStack + i.forkLength,
          f = (S = Snap.cos(i.headTubeAngle)) * S,
          T = (m = Snap.sin(i.headTubeAngle)) * m,
          v = s,
          i.forkRake = - (Math.sqrt((1 - f) * v * v + g * g * T + g * g * f - g * g) - g * S * m) / (f - 1),
          l = - (g * m - S * Math.sqrt( - f * v * v + v * v + g * g * T + g * g * f - g * g)) / (f - 1),
          i.headTubeTopCenterY = l + i.hubY
        ) : (
          f = (S = Snap.cos(i.headTubeAngle)) * S,
          T = (m = Snap.sin(i.headTubeAngle)) * m,
          g = i.forkRake,
          v = s,
          k = - (Math.sqrt((1 - T) * v * v + (T + f - 1) * g * g) - S * m * g) / (T - 1),
          l = (S * g - m * Math.sqrt( - T * v * v + v * v + T * g * g + f * g * g - g * g)) / (T - 1),
          i.headTubeTopCenterY = l + i.hubY,
          A(i, k)
        )
      )
    ),
    void 0 !== i.headTubeTopCenterX &&
    void 0 !== i.headTubeTopCenterY &&
    (
      void 0 !== i.headTubeBottomCenterX &&
      void 0 !== i.headTubeBottomCenterY ? (
        s = i.headTubeBottomCenterX - i.headTubeTopCenterX,
        l = i.headTubeTopCenterY - i.headTubeBottomCenterY,
        i.headTubeLength = Math.sqrt(s * s + l * l),
        i.headTubeAngle = Snap.deg(Math.atan2(l, s)),
        i.forkRake = void 0
      ) : (i.headTubeBottomCenterX = void 0, i.headTubeBottomCenterY = void 0),
      s = i.frontHubX - i.headTubeTopCenterX,
      l = i.headTubeTopCenterY - i.hubY,
      p = Math.sqrt(s * s + l * l),
      u = Snap.deg(Math.atan2(s, l)),
      void 0 === i.headTubeAngle &&
      (
        void 0 === i.forkRake &&
        (i.forkRake = 45),
        b = Snap.asin(i.forkRake / p),
        i.headTubeAngle = 90 - (u - b)
      ),
      S = u - (90 - i.headTubeAngle),
      void 0 === i.forkRake &&
      (
        h = l / Snap.tan(i.headTubeAngle),
        i.forkRake = (s - h) * Snap.cos(90 - i.headTubeAngle),
        i.forkRake = p * Snap.sin(S)
      ),
      A(i, k = p * Snap.cos(S))
    ),
    void 0 !== i.headTubeBottomCenterX &&
    void 0 !== i.headTubeBottomCenterY ||
    (
      s = i.headTubeLength * Snap.cos(i.headTubeAngle),
      l = i.headTubeLength * Snap.sin(i.headTubeAngle),
      i.headTubeBottomCenterX = i.headTubeTopCenterX + s,
      i.headTubeBottomCenterY = i.headTubeTopCenterY - l
    ),
    i.stack = i.headTubeTopCenterY - i.bottomBracketY,
    i.reach = i.headTubeTopCenterX - i.bottomBracketX,
    c = 90 - i.seatTubeAngle,
    l = i.headTubeTopCenterY - i.seatTubeTopCenterY,
    i.topTubeHorizontal = i.headTubeTopCenterX - i.seatTubeTopCenterX + l * Snap.tan(c),
    m = Snap.cos(i.seatTubeAngle),
    v = Snap.sin(i.seatTubeAngle),
    f = Snap.cos(i.headTubeAngle),
    g = Snap.sin(i.headTubeAngle),
    h = i.headTubeTopToTopTubeCenter * f + i.headTubeTopCenterX - (i.seatTubeTopToTopTubeCenter * m + i.seatTubeTopCenterX),
    T = i.headTubeTopCenterY - i.headTubeTopToTopTubeCenter * g - (i.seatTubeTopCenterY - i.seatTubeTopToTopTubeCenter * v),
    i.topTubeCenterToCenter = Math.sqrt(h * h + T * T),
    s = (i.headTubeTopCenterY - i.offsetY) / Snap.tan(i.headTubeAngle),
    i.trail = i.headTubeTopCenterX + s - i.frontHubX,
    void 0 === ($ = e).handlebarDiameter &&
    ($.handlebarDiameter = 31.8),
    void 0 === $.stemAngle &&
    ($.stemAngle = 6),
    void 0 === $.stemStack &&
    ($.stemStack = 40),
    void 0 === $.headsetSpacersStack &&
    ($.headsetSpacersStack = 10),
    void 0 === $.headsetTopStack &&
    ($.headsetTopStack = 10),
    void 0 !== $.handlebarBackX &&
    void 0 !== $.handlebarTopY &&
    (
      void 0 === $.stemAngle &&
      ($.stemAngle = 6),
      X = 90 - $.headTubeAngle - $.stemAngle,
      H = $.handlebarBackX + 0.5 * $.handlebarDiameter,
      C = $.handlebarTopY - 0.5 * $.handlebarDiameter,
      w = (
        (L = Snap.tan(X)) * (B = Snap.tan(90 - $.headTubeAngle)) * (M = C - $.headTubeTopCenterY) + L * (F = H - $.headTubeTopCenterX)
      ) / (L * B + 1),
      F = $.headTubeTopCenterY + (M = (M - L * F) / (L * B + 1)),
      M = H - (L = $.headTubeTopCenterX - B * M),
      w = C - F,
      $.stemLength = Math.sqrt(M * M + w * w),
      M = $.headTubeTopCenterX - L,
      w = $.headTubeTopCenterY - F,
      (H = Math.sqrt(M * M + w * w)) >= $.stemStack / 2 + $.headsetTopStack ? $.headsetSpacersStack = H - $.stemStack / 2 - $.headsetTopStack : H >= $.stemStack / 2 ? ($.headsetSpacersStack = 0, $.headsetTopStack = H - $.stemStack / 2) : ($.headsetSpacersStack = 0, $.headsetTopStack = 0, $.stemStack = 2 * H),
      $.stemStack <= 0
    ) &&
    ($.stemStack = 1),
    M = (H = $.headsetTopStack + $.headsetSpacersStack + 0.5 * $.stemStack) * Snap.cos($.headTubeAngle),
    w = H * Snap.sin($.headTubeAngle),
    L = $.headTubeTopCenterX - M,
    F = $.headTubeTopCenterY + w,
    X = 90 - $.headTubeAngle - $.stemAngle,
    void 0 === $.handlebarBackX ? void 0 === $.stemLength &&
    ($.stemLength = 110) : (
      M = $.handlebarBackX + 0.5 * $.handlebarDiameter - L,
      $.stemLength = M / Snap.cos(X)
    ),
    M = (H = $.stemLength) * Snap.cos(X),
    w = H * Snap.sin(X),
    $.handlebarTopY = F + w + 0.5 * $.handlebarDiameter,
    $.handlebarBackX = L + M - 0.5 * $.handlebarDiameter,
    void 0 === $.hoodsRestTopX ||
    void 0 === $.hoodsRestTopY ? (
      void 0 === $.handlebarAndHoodsReach &&
      ($.handlebarAndHoodsReach = 116),
      void 0 === $.stemToHoodsAngle &&
      ($.stemToHoodsAngle = - 2),
      M = (H = $.handlebarAndHoodsReach) * Snap.cos($.stemToHoodsAngle),
      w = H * Snap.sin($.stemToHoodsAngle),
      $.hoodsRestTopX = $.handlebarBackX + 0.5 * $.handlebarDiameter + M,
      $.hoodsRestTopY = $.handlebarTopY - w
    ) : (
      M = $.hoodsRestTopX - $.handlebarBackX - 0.5 * $.handlebarDiameter,
      w = $.handlebarTopY - $.hoodsRestTopY,
      $.stemToHoodsAngle = Snap.deg(Math.atan2(w, M)),
      $.handlebarAndHoodsReach = Math.sqrt(M * M + w * w)
    ),
    void 0 === e.crankLength &&
    (e.crankLength = 172.5),
    void 0 === e.name &&
    (e.name = 'Unnamed')
  }
  function r(e) {
    for (var t = '', o = 0, a = e.length; o < a; o++) {
      var n = e.charAt(o);
      n == n.toUpperCase() ? t += ' ' + n.toLowerCase() : t += n
    }
    return t
  }
  function F(e) {
    var t;
    return 'handlebarDiameter' == e ||
    'handlebarBackX' == e ||
    'handlebarTopY' == e ? t = 'at the stem' : 'stemAngle' == e ? t = 'positive angle is down' : 'saddleAngle' == e ? t = 'positive angle is lower nose' : 'saddleBackX' == e ? t = 'closest point, not necessarily center depending on shape' : 'saddleLength' == e ? t = 'full length as seen from side' : 'saddleFrontToCenter' == e ? t = 'sit position' : 'offsetX' == e ? t = 'to outer wheel diameter' : 'offsetY' == e ? t = 'distance from floor to real ground level when bike is ridden' : 'wheelRadius' == e ? t = 'outer, with inflated tire' : 'topTubeHorizontal' == e ? t = 'from head tube top horizontally back to center of seattube/seatpost' : 'topTubeEffective' == e ? t = 'from top tube front horizontally back to center of seattube/seatpost' : 'bottomBracketHeight' == e ? t = 'includes height of inflated tires' : 'hoodsRestTopX' == e ||
    'hoodsRestTopY' == e ? t = 'where the purlicue rests' : 'handlebarAndHoodsReach' == e ? t = 'typical hoods only: 36mm' : 'saddleFrontToHandlebarCenter' == e ? t = 'horizontal' : 'steeringLength' == e ? t = 'along head tube angle' : 'standoverHeight' == e &&
    (t = 'to center of top tube, add radius for full height'),
    r(e) + (t ? ' (' + t + ')' : '')
  }
  function i(e) {
    var t,
    o,
    a = M.bike,
    n = 1,
    d = 0,
    r = 2000;
    return 'handlebarDiameter' == e ? (n = 0.1, d = 10, r = 50) : 'crankLength' == e ? (n = 0.1, d = 120, r = 200) : 'offsetX' == e ||
    'offsetY' == e ? (d = 0, r = 500) : 'backHubX' == e ? (d = a.offsetX + 200, r = a.offsetX + 500) : 'wheelRadius' == e ? (d = 200, r = 500) : 'frontHubX' == e ||
    'handlebarBackX' == e ||
    'headTubeTopCenterX' == e ||
    'headTubeBottomCenterX' == e ||
    'hoodsRestTopX' == e ? (d = a.bottomBracketX + 200, r = a.bottomBracketX + 1000) : 'hubY' == e ? (d = a.offsetY + 200, r = a.offsetY + 500) : 'seatTubeTopCenterX' == e ? (d = a.backHubX + 100, r = a.bottomBracketX + 200) : 'saddleBackX' == e ? (d = a.offsetX + 100, r = a.bottomBracketX + 500) : 'saddleLength' == e ? (d = 100, r = 400) : 'saddleFrontToCenter' == e ? (d = 10, r = 390) : 'saddleStack' == e ||
    'seatpostSetback' == e ? (d = 0, r = 200) : 'saddleAngle' == e ? (d = - 30, r = 30) : 'bottomBracketX' == e ? (d = a.offsetX + 100, r = 1500) : 'bottomBracketY' == e ? (d = a.offsetY, r = a.offsetY + 600) : 'saddleTopY' == e ||
    'seatTubeTopCenterY' == e ? (d = a.bottomBracketY + 200, r = 1800) : 'chainStayLength' == e ||
    'chainStayLengthHorizontal' == e ? (d = 200, r = 700) : 'bottomBracketToFrontHub' == e ||
    'bottomBracketToFrontHubHorizontal' == e ? (d = 200, r = 1200) : 'seatTubeCenterToTop' == e ? (d = 100, r = 1500) : 'seatTubeTopToTopTubeCenter' == e ||
    'headTubeTopToTopTubeCenter' == e ? (d = 0, r = 1000) : 'wheelBase' == e ? (d = 500, r = 2000) : 'seatTubeAngle' == e ? (d = 50, r = 89) : 'headTubeAngle' == e ? (d = 40, r = 100) : 'stack' == e ||
    'reach' == e ||
    'topTubeEffective' == e ||
    'topTubeHorizontal' == e ||
    'topTubeCenterToCenter' == e ? (d = 200, r = 1200) : 'headTubeLength' == e ? (d = 40, r = 400) : 'headsetBottomStack' == e ||
    'headsetTopStack' == e ||
    'headsetSpacersStack' == e ? (d = 0, r = 300) : 'stemStack' == e ? (d = 5, r = 100) : 'stemAngle' == e ? (d = - 260, r = 80) : 'stemToHoodsAngle' == e ? (d = - 80, r = 80) : 'stemLength' == e ||
    'handlebarAndHoodsReach' == e ? (d = 0, r = 300) : 'forkRake' == e ? (d = 0, r = 200) : 'forkLength' == e ||
    'forkLengthDiagonal' == e ? (d = 200, r = 600) : 'saddleTopToBottomBracket' == e ? (
      t = a.bottomBracketX - a.seatTubeTopCenterX,
      o = a.bottomBracketY - a.seatTubeTopCenterY,
      d = Math.floor(Math.sqrt(t * t + o * o) + a.saddleStack + 1.5 * a.seatpostSetback) + 15,
      r = 1200
    ) : 'seatpostExtension' == e ? (d = Math.floor(1.5 * a.seatpostSetback) + 15, r = 1000) : 'saddleFrontToBottomBracket' == e ||
    'saddleTopToHandlebarTop' == e ||
    'saddleTopToHoodsRest' == e ? (d = 0, r = 300) : 'saddleFrontToHandlebarCenter' == e ? (d = 200, r = a.topTubeHorizontal + 500) : 'pedalAxleToGround' == e ? (d = 20, r = 300) : 'pedalAxleToTire' == e ? (d = 5, r = 500) : 'steererColumnLength' == e ? (
      d = a.headTubeLength + a.headsetTopStack + a.headsetBottomStack + a.stemStack,
      r = 500
    ) : 'steeringLength' == e ? (
      d = a.headTubeLength + a.headsetTopStack + a.headsetBottomStack + a.stemStack + a.forkLength,
      r = 1200
    ) : 'standoverHeight' == e ? (d = a.bottomBracketY + 100, r = 1200) : 'frontHubToHandlebarBottom' == e &&
    (d = 100, r = 1000),
    {
      'edit-name': e,
      step: n,
      min: Math.round(d),
      max: Math.round(r)
    }
  }
  function C(e, t) {
    var e = i(e),
    o = parseFloat(e.min);
    return t < o ||
    (o = parseFloat(e.max)) < t ? o : t
  }
  function L(e) {
    var t = document.getElementById('bike'),
    e = $('#' + e + '-svg'),
    o = parseInt(e.css('font-size')),
    t = t.getBoundingClientRect(),
    a = Snap('#bike').attr('viewBox'),
    n = t.height / a.height,
    d = (t.width - n * a.width) / 2,
    o = n * o;
    $('#editNum').css({
      top: t.top + scrollY + n * (parseFloat(e.attr('y')) - a.y) - $('#editNumInputLayout').outerHeight() / 2,
      left: t.left + scrollX + d + n * (parseFloat(e.attr('x')) - a.x) - 2 * o
    })
  }
  function X(e, t, o, a, n) {
    var d,
    r,
    i = 90 - e.headTubeAngle - e.stemAngle,
    o = e.headTubeTopCenterX - o,
    a = e.headTubeTopCenterY - a,
    n = n + 0.5 * e.handlebarDiameter,
    e = (
      i = t ? (
        s = - Snap.cos(e.headTubeAngle),
        d = Snap.sin(e.headTubeAngle),
        r = Snap.cos(i) * e.stemLength,
        Snap.sin(i) * e.stemLength
      ) : (
        t = e.headsetTopStack + e.headsetSpacersStack + 0.5 * e.stemStack,
        s = Snap.cos(i),
        d = Snap.sin(i),
        r = - Snap.cos(e.headTubeAngle) * t,
        Snap.sin(e.headTubeAngle) * t
      ),
      Math.sqrt(
        s * s * - (a * a + 2 * a * i - n * n + i * i) + 2 * s * d * (o + r) * (a + i) - d * d * (o * o + 2 * o * r - n * n + r * r)
      )
    ),
    t = s * (o + r) + d * a + d * i,
    n = e - t,
    s = - e - t;
    return s < n &&
    0 < s ? s : n
  }
  function o() {
    var e,
    t,
    o,
    a,
    n,
    d,
    r,
    i,
    s,
    l,
    p,
    h,
    c,
    b,
    u,
    k,
    S,
    T,
    m,
    v,
    f = $('#editNumInput'),
    g = f.attr('edit-name'),
    w = parseFloat(f.val());
    function B(e, t, o, a) {
      var t = Snap.deg(Math.atan2(e[a] - e.hubY, e[o] - e.backHubX)) + t,
      n = Math.sqrt(
        (e[a] - e.hubY) * (e[a] - e.hubY) + (e[o] - e.backHubX) * (e[o] - e.backHubX)
      );
      e[o] = e.backHubX + n * Snap.cos(t),
      e[a] = e.hubY + n * Snap.sin(t)
    }
    isNaN(w) ? f.val(f.attr('old-value')) : (
      w < parseFloat(f.attr('min')) ? w = parseFloat(f.attr('min')) : w > parseFloat(f.attr('max')) &&
      (w = parseFloat(f.attr('max'))),
      void 0 !== (t = (e = Object.assign({
      }, M.bike)) [g]) ? e[g] = w : t = f.attr('old-value'),
      k = w - t,
      'offsetX' == g ? (
        e.wheelRadius -= k,
        e.wheelRadius < 50 &&
        (e.wheelRadius = 50, e.offsetX = void 0)
      ) : 'backHubX' == g ? (
        - k > e.offsetX ? (e.wheelRadius += e.offsetX + k, e.offsetX = 0) : e.offsetX += k,
        e.bottomBracketX += k,
        e.frontHubX += k,
        e.headTubeBottomCenterX += k,
        e.headTubeTopCenterX += k,
        e.seatTubeTopCenterX += k,
        e.handlebarBackX += k,
        e.hoodsRestTopX += k,
        e.saddleBackX += k
      ) : 'hubY' == g ? (
        e.bottomBracketY += k,
        e.headTubeBottomCenterY += k,
        e.headTubeTopCenterY += k,
        e.seatTubeTopCenterY += k,
        e.handlebarTopY += k,
        e.hoodsRestTopY += k,
        e.saddleTopY += k
      ) : 'saddleLength' == g ? w < e.saddleFrontToCenter + 10 &&
      (e.saddleFrontToCenter = w - 10) : 'saddleFrontToCenter' == g ? w > e.saddleLength - 10 &&
      (e.saddleLength = w + 10) : 'seatTubeTopCenterX' == g ? e.saddleBackX += k : 'headTubeTopCenterX' == g ||
      'headTubeTopCenterY' == g ||
      'headTubeBottomCenterX' == g ||
      'headTubeBottomCenterY' == g ? (
        n = e.headTubeBottomCenterX - e.headTubeTopCenterX,
        d = e.headTubeTopCenterY - e.headTubeBottomCenterY,
        S = Snap.deg(Math.atan2(d, n)),
        e.frontHubX = e.headTubeBottomCenterX + n / d * (e.headTubeBottomCenterY - e.hubY) + e.forkRake / Snap.cos(90 - S),
        e.stemToHoodsAngle += e.headTubeAngle - S,
        e.handlebarBackX = void 0,
        e.handlebarTopY = void 0,
        e.hoodsRestTopX = void 0,
        e.hoodsRestTopY = void 0
      ) : 'handlebarBackX' == g ? e.hoodsRestTopX += k : 'wheelRadius' == g ? (
        e.backHubX = void 0,
        e.frontHubX = void 0,
        e.hubY = void 0,
        e.bottomBracketX = void 0,
        e.bottomBracketY = void 0,
        e.bottomBracketHeight = void 0,
        e.saddleBackX = void 0,
        e.saddleTopY = void 0,
        e.seatTubeTopCenterX = void 0,
        e.seatTubeTopCenterY = void 0,
        e.headTubeBottomCenterX = void 0,
        e.headTubeBottomCenterY = void 0,
        e.headTubeTopCenterX = void 0,
        e.headTubeTopCenterY = void 0,
        e.handlebarBackX = void 0,
        e.handlebarTopY = void 0,
        e.hoodsRestTopX = void 0,
        e.hoodsRestTopY = void 0
      ) : 'chainStayLength' == g ||
      'chainStayLengthHorizontal' == g ? (
        n = 'chainStayLengthHorizontal' == g ? k : (d = e.bottomBracketDrop, Math.sqrt(w * w - d * d) - Math.sqrt(t * t - d * d)),
        e.bottomBracketX += n,
        e.saddleBackX += n,
        e.seatTubeTopCenterX += n,
        e.headTubeBottomCenterX += n,
        e.headTubeTopCenterX += n,
        e.handlebarBackX += n,
        e.hoodsRestTopX += n,
        e.frontHubX += n,
        e.wheelBase += n
      ) : 'bottomBracketToFrontHub' == g ||
      'bottomBracketToFrontHubHorizontal' == g ? (
        n = 'bottomBracketToFrontHubHorizontal' == g ? k : (d = e.bottomBracketDrop, Math.sqrt(w * w - d * d) - Math.sqrt(t * t - d * d)),
        e.frontHubX += n,
        e.headTubeBottomCenterX += n,
        e.headTubeTopCenterX += n,
        e.handlebarBackX += n,
        e.hoodsRestTopX += n
      ) : 'bottomBracketDrop' == g ? (
        e.saddleBackX = void 0,
        e.saddleTopY = void 0,
        e.seatTubeTopCenterX = void 0,
        e.seatTubeTopCenterY = void 0,
        e.bottomBracketY = void 0,
        e.bottomBracketHeight = void 0
      ) : 'bottomBracketHeight' == g ? (
        e.saddleBackX = void 0,
        e.saddleTopY = void 0,
        e.seatTubeTopCenterX = void 0,
        e.seatTubeTopCenterY = void 0,
        e.bottomBracketY = void 0,
        e.bottomBracketDrop = void 0
      ) : 'pedalAxleToGround' == g ? (
        e.bottomBracketHeight += k,
        e.saddleBackX = void 0,
        e.saddleTopY = void 0,
        e.seatTubeTopCenterX = void 0,
        e.seatTubeTopCenterY = void 0,
        e.bottomBracketY = void 0,
        e.bottomBracketDrop = void 0
      ) : 'seatTubeCenterToTop' == g ? (e.seatTubeTopCenterX = void 0, e.seatTubeTopCenterY = void 0) : 'seatTubeAngle' == g ? (
        e.saddleBackX = void 0,
        e.saddleTopY = void 0,
        e.seatTubeTopCenterX = void 0,
        e.seatTubeTopCenterY = void 0,
        e.topTubeHorizontal = void 0,
        e.topTubeCenterToCenter = void 0
      ) : 'headTubeAngle' == g ? (
        e.headTubeBottomCenterX = void 0,
        e.headTubeBottomCenterY = void 0,
        e.bottomBracketToFrontHub = void 0,
        e.topTubeCenterToCenter = void 0,
        e.wheelBase = void 0,
        e.handlebarBackX = void 0,
        e.handlebarTopY = void 0,
        e.hoodsRestTopX = void 0,
        e.hoodsRestTopY = void 0,
        e.headsetBottomStack = void 0,
        e.stemToHoodsAngle -= k,
        S = (d = e.headTubeTopCenterY - e.hubY) / Snap.tan(t) + e.forkRake / Snap.cos(90 - t),
        T = d / Snap.tan(w) + e.forkRake / Snap.cos(90 - w),
        e.frontHubX += T - S
      ) : 'stack' == g ||
      'standoverHeight' == g ? (
        T = e.headTubeTopCenterY - e.hubY,
        e.headTubeTopCenterY += k,
        S = e.headTubeTopCenterY - e.hubY,
        e.seatTubeTopCenterY += k,
        e.seatTubeTopCenterX -= k / Snap.tan(e.seatTubeAngle),
        e.handlebarTopY += k,
        e.hoodsRestTopY += k,
        e.headTubeLength = void 0,
        d = e.headTubeTopCenterY - e.headTubeBottomCenterY,
        e.headTubeBottomCenterX = e.headTubeTopCenterX + d / Snap.tan(e.headTubeAngle),
        e.bottomBracketToFrontHub = void 0,
        e.wheelBase = void 0,
        e.frontHubX += (S - T) / Snap.tan(e.headTubeAngle)
      ) : 'reach' == g ||
      'topTubeEffective' == g ||
      'topTubeHorizontal' == g ||
      'wheelBase' == g ? (
        e.frontHubX += k,
        e.headTubeBottomCenterX += k,
        e.headTubeTopCenterX += k,
        e.handlebarBackX += k,
        e.hoodsRestTopX += k
      ) : 'topTubeCenterToCenter' == g ? (
        S = Snap.cos(e.seatTubeAngle),
        T = Snap.sin(e.seatTubeAngle),
        p = Snap.cos(e.headTubeAngle),
        u = Snap.sin(e.headTubeAngle),
        S = e.seatTubeTopToTopTubeCenter * S + e.seatTubeTopCenterX,
        T = e.seatTubeTopCenterY - e.seatTubeTopToTopTubeCenter * T,
        n = e.headTubeTopToTopTubeCenter * p + e.headTubeTopCenterX - S,
        d = e.headTubeTopCenterY - e.headTubeTopToTopTubeCenter * u - T,
        r = Snap.deg(Math.atan2(d, n)),
        n = S + w * Snap.cos(r),
        d = T + w * Snap.sin(r),
        r = n - e.headTubeTopToTopTubeCenter * p - e.headTubeTopCenterX,
        p = d + e.headTubeTopToTopTubeCenter * u - e.headTubeTopCenterY,
        e.headTubeTopCenterX += r,
        e.headTubeTopCenterY += p,
        e.headTubeBottomCenterX = void 0,
        e.headTubeBottomCenterY = void 0,
        e.headTubeLength = void 0,
        e.handlebarBackX += r,
        e.handlebarTopY += p,
        e.hoodsRestTopX += r,
        e.hoodsRestTopY += p,
        e.frontHubX += r
      ) : 'pedalAxleToTire' == g ? (
        v = Snap.deg(
          Math.atan2(e.hubY - e.bottomBracketY, e.frontHubX - e.bottomBracketX)
        ),
        r = k / Snap.cos(v),
        e.headTubeTopCenterX += r,
        e.headTubeBottomCenterX += r,
        e.handlebarBackX += r,
        e.hoodsRestTopX += r,
        e.frontHubX += r
      ) : 'headTubeLength' == g ? 'fixedBottom' == $('#btnHeadTubeMode').attr('data-ddValue') ? (
        r = e.headTubeBottomCenterX - Snap.cos(e.headTubeAngle) * w - e.headTubeTopCenterX,
        p = e.headTubeBottomCenterY + Snap.sin(e.headTubeAngle) * w - e.headTubeTopCenterY,
        e.headTubeBottomCenterX -= r,
        e.frontHubX -= r,
        e.headTubeTopCenterY += p,
        e.handlebarTopY += p,
        e.hoodsRestTopY += p
      ) : (
        e.headTubeBottomCenterX = e.headTubeTopCenterX + Snap.cos(e.headTubeAngle) * w,
        e.headTubeBottomCenterY = e.headTubeTopCenterY - Snap.sin(e.headTubeAngle) * w,
        e.forkLength -= k
      ) : 'frontHubX' == g ? (
        e.headTubeBottomCenterX = void 0,
        e.headTubeBottomCenterY = void 0,
        e.headTubeAngle = void 0,
        e.forkLength = void 0
      ) : 'headsetBottomStack' == g ||
      'forkLength' == g ||
      'forkRake' == g ||
      'forkLengthDiagonal' == g ? (
        'forkLengthDiagonal' == g &&
        (
          t = e.forkLength,
          e.forkLength = Math.sqrt(w * w - e.forkRake * e.forkRake),
          k = (w = e.forkLength) - t
        ),
        'fixedAngle' == $('#btnForkMode').attr('data-ddValue') ? 'headsetBottomStack' == g ? e.forkLength - k < 20 ? (e.headsetBottomStack = e.forkLength + t - 20, e.forkLength = 20) : e.forkLength -= k : 'forkLength' == g ||
        'forkLengthDiagonal' == g ? (
          e.headTubeBottomCenterX = void 0,
          e.headTubeBottomCenterY = void 0,
          e.headTubeLength - k < 20 ? (e.forkLength = e.headTubeLength + t - 20, e.headTubeLength = 20) : e.headTubeLength -= k
        ) : 'forkRake' == g &&
        (
          v = 90 - e.headTubeAngle,
          e.frontHubX += k / Snap.cos(v),
          e.forkLength = void 0
        ) : (
          n = e.headTubeBottomCenterX - e.backHubX,
          d = e.headTubeBottomCenterY - e.hubY,
          S = Math.sqrt(n * n + d * d),
          T = Snap.deg(Math.atan2(d, n)),
          u = e.headTubeAngle,
          r = Math.sqrt(e.forkRake * e.forkRake + e.forkLength * e.forkLength),
          p = e.headTubeAngle - Snap.deg(Math.atan2(e.forkRake, e.forkLength)),
          v = e.headsetBottomStack,
          m = (h = Snap.cos(T)) * h,
          s = (i = Snap.cos(u)) * i,
          l = (b = Snap.cos(p)) * b,
          T = Snap.sin(T),
          u = Snap.sin(u),
          p = Snap.sin(p),
          h = Snap.acos(
            (S * h + v * i + r * b) / Math.sqrt(
              - 2 * S * v * T * u + 2 * S * v * h * i - 2 * S * r * T * p + 2 * S * r * h * b + S * S * (T * T) + S * S * m + 2 * r * v * u * p + 2 * r * v * i * b + v * v * (u * u) + v * v * s + r * r * (p * p) + r * r * l
            )
          ),
          w < t &&
          (h = - h),
          T = h = 'forkRake' == g ? - h : h,
          m = (S = e).saddleLength - S.saddleFrontToCenter,
          S.tempSaddleCX = S.saddleBackX + Snap.cos(S.saddleAngle) * m,
          S.tempHbBackY = S.handlebarTopY - S.handlebarDiameter / 2,
          S.tempHbTopX = S.handlebarBackX + S.handlebarDiameter / 2,
          B(S, T, 'bottomBracketX', 'bottomBracketY'),
          B(S, T, 'seatTubeTopCenterX', 'seatTubeTopCenterY'),
          B(S, T, 'headTubeTopCenterX', 'headTubeTopCenterY'),
          B(S, T, 'headTubeBottomCenterX', 'headTubeBottomCenterY'),
          B(S, T, 'handlebarBackX', 'tempHbBackY'),
          B(S, T, 'tempHbTopX', 'handlebarTopY'),
          B(S, T, 'hoodsRestTopX', 'hoodsRestTopY'),
          B(S, T, 'tempSaddleCX', 'saddleTopY'),
          S.saddleBackX = S.tempSaddleCX - Snap.cos(S.saddleAngle) * m,
          delete S.tempSaddleCX,
          delete S.tempHbBackY,
          delete S.tempHbTopX,
          n = e.headTubeBottomCenterX - e.headTubeTopCenterX,
          d = e.headTubeTopCenterY - e.headTubeBottomCenterY,
          e.headTubeAngle -= h,
          e.frontHubX = e.headTubeBottomCenterX + n / d * (e.headTubeBottomCenterY - e.hubY) + e.forkRake / Snap.cos(90 - e.headTubeAngle)
        )
      ) : 'headsetSpacersStack' == g ||
      'headsetTopStack' == g ||
      'steererColumnLength' == g ||
      'steeringLength' == g ? (
        n = k * Snap.cos(e.headTubeAngle),
        d = k * Snap.sin(e.headTubeAngle),
        e.handlebarBackX -= n,
        e.hoodsRestTopX -= n,
        e.handlebarTopY += d,
        e.hoodsRestTopY += d
      ) : 'stemStack' == g ? (
        n = 0.5 * k * Snap.cos(e.headTubeAngle),
        d = 0.5 * k * Snap.sin(e.headTubeAngle),
        e.handlebarBackX -= n,
        e.hoodsRestTopX -= n,
        e.handlebarTopY += d,
        e.hoodsRestTopY += d
      ) : 'stemAngle' == g ||
      'stemLength' == g ||
      'handlebarDiameter' == g ? (
        e.handlebarBackX = void 0,
        e.handlebarTopY = void 0,
        e.hoodsRestTopX = void 0,
        e.hoodsRestTopY = void 0
      ) : 'stemToHoodsAngle' == g ||
      'handlebarAndHoodsReach' == g ? (e.hoodsRestTopX = void 0, e.hoodsRestTopY = void 0) : 'saddleTopToBottomBracket' == g ||
      'seatpostExtension' == g ? (
        n = k * Snap.cos(e.seatTubeAngle),
        d = k * Snap.sin(e.seatTubeAngle),
        e.saddleBackX -= n,
        e.saddleTopY += d
      ) : 'saddleFrontToBottomBracket' == g ||
      'saddleCenterToBottomBracket' == g ? e.saddleBackX -= k : 'saddleTopToHandlebarTop' == g ||
      'saddleTopToHoodsRest' == g ? (
        (a = k / Snap.sin(e.headTubeAngle)) > e.headsetSpacersStack &&
        (k = (a = e.headsetSpacersStack) * Snap.sin(e.headTubeAngle)),
        e.handlebarTopY -= k,
        e.handlebarBackX = void 0,
        e.hoodsRestTopY -= k,
        e.hoodsRestTopX = void 0,
        e.headsetSpacersStack -= a
      ) : 'saddleFrontToHandlebarCenter' == g ? (
        i = 90 - e.headTubeAngle - e.stemAngle,
        k /= Snap.cos(i),
        e.stemLength = C('stemLength', e.stemLength + k),
        e.handlebarBackX = void 0,
        e.handlebarTopY = void 0,
        e.hoodsRestTopX = void 0,
        e.hoodsRestTopY = void 0
      ) : 'trail' == g ? (e.frontHubX -= k, e.forkRake = void 0, e.forkLength = void 0) : 'seatpostHeadCenterToSaddleFront' == g ? (
        e.saddleBackX += k * Snap.cos(e.saddleAngle),
        e.saddleTopY -= k * Snap.sin(e.saddleAngle)
      ) : 'saddleFrontToHandlebarBack' != g &&
      'saddleTopToStemFront' != g &&
      'bottomBracketToHandlebarBack' != g &&
      'frontHubToHandlebarBottom' != g ||
      (
        b = 'saddleTopToStemFront' == g ? (
          o = e.saddleBackX + Snap.cos(e.saddleAngle) * (e.saddleLength - e.saddleFrontToCenter),
          e.saddleTopY
        ) : 'saddleFrontToHandlebarBack' == g ? (
          o = e.saddleBackX + Snap.cos(e.saddleAngle) * e.saddleLength,
          e.saddleTopY - Snap.sin(e.saddleAngle) * e.saddleFrontToCenter
        ) : 'bottomBracketToHandlebarBack' == g ? (o = e.bottomBracketX, e.bottomBracketY) : (o = e.frontHubX, e.hubY),
        k = X(e, !(u = !1), o, b, w) - e.headsetTopStack - e.headsetSpacersStack - 0.5 * e.stemStack,
        isNaN(k) ||
        - k > e.headsetSpacersStack ? (k = - e.headsetSpacersStack, u = !0) : 50 < k &&
        (a = (c = X(e, !1, o, b, w)) - e.stemLength) < k &&
        0 <= c &&
        (u = !(k = 0)),
        e.headsetSpacersStack += k,
        n = k * Snap.cos(e.headTubeAngle),
        d = k * Snap.sin(e.headTubeAngle),
        e.handlebarBackX -= n,
        e.hoodsRestTopX -= n,
        e.handlebarTopY += d,
        e.hoodsRestTopY += d,
        u &&
        (
          H(e),
          (c = X(e, !1, o, b, w)) < 0 ||
          isNaN(c) ? e.stemLength = 0 : e.stemLength = C('stemLength', c),
          e.handlebarBackX = void 0,
          e.handlebarTopY = void 0,
          e.hoodsRestTopX = void 0,
          e.hoodsRestTopY = void 0
        )
      ),
      H(e),
      y(e),
      D(),
      void 0 !== (v = e[g]) ? (v = Math.round(1000 * v) / 1000, f.val(v)) : f.val($('#' + g + '-svg').text()),
      f.attr({
        'old-value': f.val()
      }),
      L(g)
    )
  }
  function x(e, t, o, a, n) {
    var d;
    !{
      saddleTopDeltaX: 1,
      saddleTopDeltaY: 1,
      bottomBracketDeltaX: 1,
      bottomBracketDeltaY: 1,
      hoodsTopDeltaX: 1,
      hoodsTopDeltaY: 1,
      stemFrontDeltaX: 1,
      stemFrontDeltaY: 1
    }
    [
      a
    ] ? (
      d = document.getElementById('bike').getBoundingClientRect(),
      t = t.attr('viewBox'),
      d = d.width / t.width * o,
      $('#editNumInput').val(n),
      t = $('#editNumInput'),
      (o = i(o = a)) ['old-value'] = t.val(),
      t.attr(o),
      $('#editNumInputLayout').css({
        width: 4 * d,
        'font-size': d
      }),
      $('#editNumInput').css({
        width: 4 * d,
        'font-size': d
      }),
      L(a),
      $('#editNum').show(),
      $('#editNumInput').focus(),
      e.stopPropagation()
    ) : (
      $('#alertTitle').text('Measurement can\'t be edited'),
      $('#alertText').text('There is no support for editing the "' + r(a) + '" measurement'),
      $('#alertModal').modal('show')
    )
  }
  var e,
  a = [
    {
      name: 'XY',
      measurements: {
        saddleFrontToCenter: 1,
        saddleLength: 1,
        saddleAngle: 1,
        stemAngle: 1,
        stemLength: 1,
        handlebarDiameter: 1,
        crankLength: 1,
        offsetX: 1,
        offsetY: 1,
        bottomBracketX: 1,
        bottomBracketY: 1,
        backHubX: 1,
        frontHubX: 1,
        hubY: 1,
        seatTubeTopCenterX: 1,
        seatTubeTopCenterY: 1,
        headTubeTopCenterX: 1,
        headTubeTopCenterY: 1,
        headTubeBottomCenterX: 1,
        headTubeBottomCenterY: 1,
        handlebarBackX: 1,
        handlebarTopY: 1,
        saddleTopY: 1,
        saddleBackX: 1,
        hoodsRestTopX: 1,
        hoodsRestTopY: 1,
        headTubeLength: 1,
        headsetBottomStack: 1,
        forkRake: 1,
        headsetTopStack: 1,
        headsetSpacersStack: 1,
        stemStack: 1,
        seatTubeTopToTopTubeCenter: 1,
        headTubeTopToTopTubeCenter: 1,
        saddleStack: 1,
        seatpostSetback: 1
      }
    },
    {
      name: 'Fit',
      measurements: {
        saddleFrontToCenter: 1,
        saddleAngle: 1,
        stemAngle: 1,
        headsetSpacersStack: 1,
        stemLength: 1,
        crankLength: 1,
        handlebarAndHoodsReach: 1,
        stemToHoodsAngle: 1,
        stack: 1,
        reach: 1,
        topTubeHorizontal: 1,
        seatTubeAngle: 1,
        headTubeAngle: 1,
        saddleFrontToBottomBracket: 1,
        saddleFrontToHandlebarCenter: 1,
        saddleTopToHandlebarTop: 1,
        saddleTopToBottomBracket: 1,
        headsetTopStack: 1,
        stemStack: 2,
        topTubeEffective: 2,
        seatpostExtension: 2,
        saddleLength: 2,
        handlebarDiameter: 2,
        seatpostSetback: 2,
        saddleStack: 2,
        standoverHeight: 2,
        saddleTopToHoodsRest: 2,
        pedalAxleToTire: 2,
        saddleCenterToBottomBracket: 2,
        saddleTopToStemFront: 2,
        wheelRadius: 2
      }
    },
    {
      name: 'Quick',
      measurements: {
        saddleFrontToCenter: 1,
        crankLength: 1,
        handlebarAndHoodsReach: 1,
        stemToHoodsAngle: 1,
        saddleTopToBottomBracket: 1,
        saddleFrontToHandlebarBack: 1,
        bottomBracketToHandlebarBack: 1,
        frontHubToHandlebarBottom: 1,
        headsetSpacersStack: 2,
        stemLength: 2,
        handlebarDiameter: 2,
        bottomBracketDrop: 2
      }
    },
    {
      name: 'Comp',
      measurements: {
        saddleLength: 1,
        saddleAngle: 1,
        stemAngle: 1,
        headsetBottomStack: 1,
        forkRake: 1,
        forkLength: 1,
        headsetTopStack: 1,
        headsetSpacersStack: 1,
        stemStack: 1,
        stemLength: 1,
        handlebarDiameter: 1,
        saddleStack: 1,
        seatpostSetback: 1,
        crankLength: 1,
        handlebarAndHoodsReach: 1,
        stemToHoodsAngle: 1,
        wheelRadius: 1,
        steererColumnLength: 2,
        steeringLength: 2,
        saddleFrontToCenter: 2,
        forkLengthDiagonal: 2
      }
    },
    {
      name: 'Frame',
      measurements: {
        headsetBottomStack: 1,
        forkRake: 1,
        forkLength: 1,
        stack: 1,
        reach: 1,
        topTubeHorizontal: 1,
        seatTubeAngle: 1,
        headTubeAngle: 1,
        bottomBracketDrop: 1,
        wheelBase: 1,
        chainStayLength: 1,
        bottomBracketToFrontHub: 1,
        seatTubeCenterToTop: 1,
        topTubeCenterToCenter: 1,
        headTubeLength: 1,
        trail: 1,
        forkLengthDiagonal: 2,
        bottomBracketHeight: 2,
        topTubeEffective: 2,
        seatTubeTopToTopTubeCenter: 2,
        headTubeTopToTopTubeCenter: 2,
        chainStayLengthHorizontal: 2,
        bottomBracketToFrontHubHorizontal: 2,
        pedalAxleToTire: 2,
        pedalAxleToGround: 2,
        standoverHeight: 2,
        wheelRadius: 2
      }
    },
    {
      name: 'Delta',
      measurements: {
        saddleTopDeltaX: 1,
        saddleTopDeltaY: 1,
        bottomBracketDeltaX: 1,
        bottomBracketDeltaY: 1,
        hoodsTopDeltaX: 1,
        hoodsTopDeltaY: 1,
        stemFrontDeltaX: 1,
        stemFrontDeltaY: 1
      }
    },
    {
      name: 'Extra',
      measurements: {
        seatpostHeadCenterToSaddleFront: 1
      }
    }
  ];
  function Y(e) {
    for (var t = 0; t < a.length; t++) if ($('#btnMeas' + a[t].name).hasClass('btn-success')) {
      var o = a[t].measurements[e];
      if (
        1 == o ||
        2 == o &&
        $('#btnExtraMeasurements').hasClass('btn-success')
      ) return 1
    }
  }
  function g(t, o, e, a, n, d, r, i, s, l) {
    var p,
    h,
    c,
    b,
    u,
    k,
    S,
    T,
    m,
    v,
    f,
    g,
    w,
    B,
    M,
    H,
    C,
    L;
    Y(t) &&
    (
      void 0 === r &&
      (r = !0),
      void 0 === i &&
      (i = 100),
      void 0 === s &&
      (s = !1),
      void 0 === l &&
      (l = 0.5),
      k = d - (a = 'number' == typeof a ? [
        a,
        a
      ] : a) [0],
      M = n - (e = 'number' == typeof e ? [
        e,
        e
      ] : e) [0],
      p = Math.sqrt(k * k + M * M),
      r = (h = Snap.deg(Math.atan2(k, M))) + (r ? 90 : - 90),
      p < 2.3 * (u = 20) &&
      (u = p / 2.3),
      c = e[0] + i * Snap.cos(r),
      b = a[0] + i * Snap.sin(r),
      C = n + i * Snap.cos(r),
      L = d + i * Snap.sin(r),
      M = u,
      k = 5,
      u = Math.sqrt(M * M + 25),
      M = h + (k = Snap.deg(Math.atan2(5, M))),
      k = h - k,
      v = c + u * Snap.cos(M),
      f = b + u * Snap.sin(M),
      g = c + u * Snap.cos(k),
      w = b + u * Snap.sin(k),
      B = C + u * Snap.cos(M + 180),
      M = L + u * Snap.sin(M + 180),
      H = C + u * Snap.cos(180 + k),
      u = L + u * Snap.sin(180 + k),
      (k = []).push(
        o.path(
          'M' + c + ' ' + b + 'L' + v + ' ' + f + 'L' + g + ' ' + w + 'L' + c + ' ' + b + 'L' + C + ' ' + L + 'L' + B + ' ' + M + 'L' + H + ' ' + u + 'L' + C + ' ' + L
        ).attr({
          fill: '#888',
          stroke: '#888',
          'stroke-width': 1
        })
      ),
      S = (s ? Math.round(10 * p) / 10 : Math.round(p)).toString(),
      p < 70 ? (
        T = c - 30 * Snap.cos(h),
        m = b - 30 * Snap.sin(h),
        k.push(o.line(c, b, T, m).attr({
          stroke: '#888',
          'stroke-width': 1
        }))
      ) : (T = c + p * l * Snap.cos(h), m = b + p * l * Snap.sin(h)),
      v = o.text(T, m, S).attr({
        'font-size': 30,
        fill: '#888',
        'text-anchor': 'middle',
        'dominant-baseline': 'middle',
        id: t + '-svg'
      }).click(function (e) {
        x(e, o, 30, t, S)
      }),
      k.push(v),
      0 < i &&
      (
        f = e[0] + (i + 10) * Snap.cos(r),
        g = a[0] + (i + 10) * Snap.sin(r),
        w = Math.sqrt((e[1] - f) * (e[1] - f) + (a[1] - g) * (a[1] - g)),
        B = e[0] + (i - 10) * Snap.cos(r),
        M = a[0] + (i - 10) * Snap.sin(r),
        H = Math.sqrt((e[1] - B) * (e[1] - B) + (a[1] - M) * (a[1] - M)),
        C = n + (i + 10) * Snap.cos(r),
        L = d + (i + 10) * Snap.sin(r),
        k.push(
          o.line(e[1], a[1], H < w ? f : B, H < w ? g : M).attr({
            stroke: '#888',
            'stroke-width': 1
          })
        ),
        k.push(o.line(C, L, n, d).attr({
          stroke: '#888',
          'stroke-width': 1
        }))
      ),
      o.g.apply(o, k).attr({
        class : 'measline'
      }).mouseover(function () {
        $('#measInfo').text(F(t)),
        $('#measInfo').show()
      }).mouseout(function () {
        $('#measInfo').hide()
      })
    )
  }
  function w(t, o, e, a, n, d, r, i) {
    var s,
    l,
    p,
    h,
    c;
    Y(t) &&
    (
      void 0 === r &&
      (i = a, r = e - 100),
      (s = []).push(o.line(e, a, n, d).attr({
        stroke: '#888',
        'stroke-width': 1
      })),
      s.push(o.line(e, a, r, i).attr({
        stroke: '#888',
        'stroke-width': 1
      })),
      l = (d = Snap.deg(Math.atan2(a - d, e - n))) - (n = Snap.deg(Math.atan2(a - i, e - r))),
      Math.abs(l + 360) < Math.abs(l) &&
      (l += 360),
      i = e - (r = Math.sqrt((r - e) * (r - e) + (i - a) * (i - a)) - 40) * Snap.cos(n),
      h = a - r * Snap.sin(n),
      p = e - r * Snap.cos(d),
      d = a - r * Snap.sin(d),
      s.push(
        o.path('M' + i + ' ' + h + 'A' + r + ' ' + r + ' 0 0 ' + (l < 0 ? '0' : '1') + ' ' + p + ' ' + d).attr({
          fill: 'none',
          stroke: '#888',
          'stroke-width': 1
        })
      ),
      i = e - Snap.cos(n + l / 2) * r,
      h = a - Snap.sin(n + l / 2) * r,
      c = (Math.round(100 * l) / 100).toString() + '°',
      s.push(
        o.text(i, h, c).attr({
          'font-size': 30,
          fill: '#888',
          'text-anchor': 'middle',
          'dominant-baseline': 'middle',
          id: t + '-svg'
        }).click(function (e) {
          x(e, o, 30, t, c.substring(0, c.length - 1))
        })
      ),
      o.g.apply(o, s).attr({
        class : 'measangle'
      }).mouseover(function () {
        $('#measInfo').text(F(t)),
        $('#measInfo').show()
      }).mouseout(function () {
        $('#measInfo').hide()
      })
    )
  }
  function n() {
    var e = t(M.bike);
    $.isEmptyObject(M.shadowBike) ||
    (e += t(M.shadowBike)),
    window.location.hash !== e &&
    (
      M.suppressHashChange++,
      window.location.hash = e,
      M.lastHashBike = e
    )
  }
  function d() {
    var e = M.bike.name;
    '' != e &&
    void 0 !== e ||
    (M.bike.name = e = 'Unnamed'),
    $('#bikeName').text(e),
    $('#bikeName').show(),
    $('#editBikeNameInput').hide()
  }
  function y(e) {
    500 < M.undoHistory.length &&
    M.undoHistory.pop(),
    M.undoHistory.push(Object.assign({
    }, M.bike)),
    M.bike = e,
    $('#btnUndo').prop('disabled', !1),
    d(),
    n(),
    D()
  }
  function B(e, t) {
    var o = {};
    return o.bbX = e.bottomBracketX,
    o.bbY = t - e.bottomBracketY,
    o.backWheelX = e.backHubX,
    o.frontWheelX = e.frontHubX,
    o.wheelY = t - e.hubY,
    o.seatTubeTopX = e.seatTubeTopCenterX,
    o.seatTubeTopY = t - e.seatTubeTopCenterY,
    o.headTubeTopX = e.headTubeTopCenterX,
    o.headTubeTopY = t - e.headTubeTopCenterY,
    o.headTubeBottomX = e.headTubeBottomCenterX,
    o.headTubeBottomY = t - e.headTubeBottomCenterY,
    o.headsetTopX = o.headTubeTopX - e.headsetTopStack * Snap.cos(e.headTubeAngle),
    o.headsetTopY = o.headTubeTopY - e.headsetTopStack * Snap.sin(e.headTubeAngle),
    o.spacerTopX = o.headsetTopX - e.headsetSpacersStack * Snap.cos(e.headTubeAngle),
    o.spacerTopY = o.headsetTopY - e.headsetSpacersStack * Snap.sin(e.headTubeAngle),
    o.headsetBottomX = o.headTubeBottomX + e.headsetBottomStack * Snap.cos(e.headTubeAngle),
    o.headsetBottomY = o.headTubeBottomY + e.headsetBottomStack * Snap.sin(e.headTubeAngle),
    o.cosSTAngle = Snap.cos(e.seatTubeAngle),
    o.sinSTAngle = Snap.sin(e.seatTubeAngle),
    o.tanSTAngle = Snap.tan(e.seatTubeAngle),
    o.cosHTAngle = Snap.cos(e.headTubeAngle),
    o.sinHTAngle = Snap.sin(e.headTubeAngle),
    o.topTubeBackX = e.seatTubeTopToTopTubeCenter * o.cosSTAngle + o.seatTubeTopX,
    o.topTubeBackY = o.seatTubeTopY + e.seatTubeTopToTopTubeCenter * o.sinSTAngle,
    o.topTubeFrontX = e.headTubeTopToTopTubeCenter * o.cosHTAngle + o.headTubeTopX,
    o.topTubeFrontY = o.headTubeTopY + e.headTubeTopToTopTubeCenter * o.sinHTAngle,
    o.steererTopLength = e.headsetTopStack + e.headsetSpacersStack + e.stemStack,
    o.stemAbsAngle = 90 - e.headTubeAngle - e.stemAngle,
    o.stemBackX = o.headTubeTopX - o.cosHTAngle * (o.steererTopLength - 0.5 * e.stemStack),
    o.stemBackY = o.headTubeTopY - o.sinHTAngle * (o.steererTopLength - 0.5 * e.stemStack),
    o.stemFrontX = o.stemBackX + Snap.cos(o.stemAbsAngle) * e.stemLength,
    o.stemFrontY = o.stemBackY - Snap.sin(o.stemAbsAngle) * e.stemLength,
    o.steererTopX = o.headTubeTopX - o.cosHTAngle * o.steererTopLength,
    o.steererTopY = o.headTubeTopY - o.sinHTAngle * o.steererTopLength,
    o.hoodsTopX = e.hoodsRestTopX,
    o.hoodsTopY = t - e.hoodsRestTopY,
    o.saddleCToBack = e.saddleLength - e.saddleFrontToCenter,
    o.cosSAngle = Snap.cos(e.saddleAngle),
    o.sinSAngle = Snap.sin(e.saddleAngle),
    o.tanSAngle = Snap.tan(e.saddleAngle),
    o.saddleCY = t - e.saddleTopY,
    o.saddleCX = e.saddleBackX + o.cosSAngle * o.saddleCToBack,
    o.saddleBackX = e.saddleBackX,
    o.saddleBackY = o.saddleCY - o.sinSAngle * o.saddleCToBack,
    o.saddleFrontX = o.saddleBackX + o.cosSAngle * e.saddleLength,
    o.saddleFrontY = o.saddleBackY + o.sinSAngle * e.saddleLength,
    o
  }
  function D() {
    var e = M.bike,
    t = Snap('#bike'),
    o = e.saddleTopY + 180,
    a = o,
    n = (t.clear(), B(e, o)),
    d = (
      t.ellipse(n.backWheelX, n.wheelY, e.wheelRadius - 13, e.wheelRadius - 13).attr({
        stroke: '#cec',
        'stroke-width': 26,
        fill: 'none'
      }),
      t.ellipse(n.backWheelX, n.wheelY, e.wheelRadius, e.wheelRadius).attr({
        stroke: '#0a0',
        'stroke-width': 2,
        fill: 'none'
      }),
      t.ellipse(n.frontWheelX, n.wheelY, e.wheelRadius - 13, e.wheelRadius - 13).attr({
        stroke: '#cec',
        'stroke-width': 26,
        fill: 'none'
      }),
      t.ellipse(n.frontWheelX, n.wheelY, e.wheelRadius, e.wheelRadius).attr({
        stroke: '#0a0',
        'stroke-width': 2,
        fill: 'none'
      }),
      $('#btnMeasXY').hasClass('btn-success') ? '#000' : 'transparent'
    ),
    r = (
      0 < e.offsetY &&
      t.line(e.backHubX - 150, o - e.offsetY, e.frontHubX + 150, o - e.offsetY).attr({
        stroke: d,
        'stroke-width': 1,
        'stroke-dasharray': '10, 10'
      }),
      0 < e.offsetX &&
      t.line(e.offsetX, o - e.hubY - 300, e.offsetX, o - e.hubY + 300).attr({
        stroke: d,
        'stroke-width': 1,
        'stroke-dasharray': '10, 10'
      }),
      t.line(
        n.topTubeBackX,
        n.topTubeBackY,
        n.topTubeFrontX,
        n.topTubeFrontY
      ).attr({
        stroke: '#fbb',
        'stroke-width': 30
      }),
      t.polygon(
        n.backWheelX,
        n.wheelY - 8,
        n.backWheelX,
        n.wheelY + 8,
        n.bbX,
        n.bbY + 15,
        n.bbX,
        n.bbY - 15
      ).attr({
        stroke: 'none',
        fill: '#fbb'
      }),
      t.line(
        n.headTubeTopX,
        n.headTubeTopY,
        n.headTubeBottomX,
        n.headTubeBottomY
      ).attr({
        stroke: '#fbb',
        'stroke-width': 30
      }),
      t.line(
        n.headTubeBottomX,
        n.headTubeBottomY,
        n.headsetBottomX,
        n.headsetBottomY
      ).attr({
        stroke: '#9f9',
        'stroke-width': 30
      }),
      t.line(n.headTubeTopX, n.headTubeTopY, n.headsetTopX, n.headsetTopY).attr({
        stroke: '#9f9',
        'stroke-width': 30
      }),
      t.line(n.headsetTopX, n.headsetTopY, n.spacerTopX, n.spacerTopY).attr({
        stroke: '#bbb',
        'stroke-width': 30
      }),
      t.line(n.bbX, n.bbY, n.seatTubeTopX, n.seatTubeTopY).attr({
        stroke: '#fbb',
        'stroke-width': 30
      }),
      t.line(
        n.topTubeBackX,
        n.topTubeBackY,
        n.topTubeFrontX,
        n.topTubeFrontY
      ).attr({
        stroke: '#a00',
        'stroke-width': 2
      }),
      t.line(n.backWheelX, n.wheelY, n.bbX, n.bbY).attr({
        stroke: '#a00',
        'stroke-width': 2
      }),
      t.line(n.bbX, n.bbY, n.seatTubeTopX, n.seatTubeTopY).attr({
        stroke: '#a00',
        'stroke-width': 2
      }),
      t.line(
        n.headTubeTopX,
        n.headTubeTopY,
        n.headTubeBottomX,
        n.headTubeBottomY
      ).attr({
        stroke: '#a00',
        'stroke-width': 2
      }),
      t.line(
        n.headTubeBottomX,
        n.headTubeBottomY,
        n.headTubeBottomX,
        n.headTubeBottomY
      ).attr({
        stroke: '#888',
        'stroke-width': 2
      }),
      t.line(n.headTubeTopX, n.headTubeTopY, n.headsetTopX, n.headsetTopY).attr({
        stroke: '#888',
        'stroke-width': 2
      }),
      t.line(
        n.headTubeBottomX,
        n.headTubeBottomY,
        n.headsetBottomX,
        n.headsetBottomY
      ).attr({
        stroke: '#aaa',
        'stroke-width': 2
      }),
      t.line(n.topTubeBackX, n.topTubeBackY, n.backWheelX, n.wheelY).attr({
        stroke: '#e66',
        'stroke-dasharray': '10, 10',
        'stroke-width': 2
      }),
      p = 30 * Snap.cos(e.headTubeAngle),
      h = 30 * Snap.sin(e.headTubeAngle),
      t.line(n.headTubeBottomX - p, n.headTubeBottomY - h, n.bbX, n.bbY).attr({
        stroke: '#e66',
        'stroke-dasharray': '10, 10',
        'stroke-width': 2
      }),
      p = Snap.cos(60) * e.crankLength,
      h = Snap.sin(60) * e.crankLength,
      t.path(
        'M' + (n.bbX - p) + ' ' + (n.bbY + h) + 'A' + e.crankLength + ' ' + e.crankLength + ' 0 0 0 ' + (n.bbX + Snap.cos(30) * e.crankLength) + ' ' + (n.bbY - Snap.sin(30) * e.crankLength)
      ).attr({
        fill: 'none',
        'stroke-dasharray': '5, 5',
        stroke: '#00a',
        'stroke-width': 1
      }),
      t.ellipse(n.bbX, n.bbY + e.crankLength, 5, 5).attr({
        stroke: '#00a',
        'stroke-width': 2,
        fill: 'none'
      }),
      p = Snap.cos(90 - e.headTubeAngle),
      h = Snap.sin(90 - e.headTubeAngle),
      t.polygon(
        n.headsetBottomX - 15 * p,
        n.headsetBottomY + 15 * h,
        n.headsetBottomX + 15 * p,
        n.headsetBottomY - 15 * h,
        n.frontWheelX + 8 * p,
        n.wheelY - 8 * h,
        n.frontWheelX - 8 * p,
        n.wheelY + 8 * h
      ).attr({
        stroke: 'none',
        fill: '#bbf'
      }),
      t.line(n.headsetBottomX, n.headsetBottomY, n.frontWheelX, n.wheelY).attr({
        stroke: '#00a',
        'stroke-width': 2
      }),
      t.ellipse(n.bbX, n.bbY, 20, 20).attr({
        stroke: '#a00',
        'stroke-width': 2,
        fill: '#fff',
        'fill-opacity': 1
      }),
      t.ellipse(n.bbX, n.bbY, 2, 2).attr({
        stroke: '#a00',
        'stroke-width': 2,
        fill: 'none'
      }),
      t.ellipse(n.backWheelX, n.wheelY, 10, 10).attr({
        stroke: '#a00',
        'stroke-width': 2,
        fill: '#fff',
        'fill-opacity': 1
      }),
      t.ellipse(n.backWheelX, n.wheelY, 2, 2).attr({
        stroke: '#a00',
        'stroke-width': 2,
        fill: 'none'
      }),
      t.ellipse(n.frontWheelX, n.wheelY, 10, 10).attr({
        stroke: '#a00',
        'stroke-width': 2,
        fill: '#fff',
        'fill-opacity': 1
      }),
      t.ellipse(n.frontWheelX, n.wheelY, 2, 2).attr({
        stroke: '#a00',
        'stroke-width': 2,
        fill: 'none'
      }),
      t.line(n.spacerTopX, n.spacerTopY, n.steererTopX, n.steererTopY).attr({
        stroke: '#bbf',
        'stroke-width': 30
      }),
      30
    ),
    r = (
      (
        r = (r = r > e.stemStack - 4 ? e.stemStack - 4 : r) > e.handlebarDiameter - 2 ? e.handlebarDiameter - 2 : r
      ) < 0 &&
      (r = 1),
      t.line(n.stemBackX, n.stemBackY, n.stemFrontX, n.stemFrontY).attr({
        stroke: '#bbf',
        'stroke-width': r
      }),
      t.line(n.headsetTopX, n.headsetTopY, n.steererTopX, n.steererTopY).attr({
        stroke: '#00a',
        'stroke-width': 2
      }),
      t.ellipse(
        n.stemFrontX,
        n.stemFrontY,
        0.5 * e.handlebarDiameter,
        0.5 * e.handlebarDiameter
      ).attr({
        stroke: '#00a',
        'stroke-width': 2,
        fill: '#fff',
        'fill-opacity': 1
      }),
      t.line(n.stemBackX, n.stemBackY, n.stemFrontX, n.stemFrontY).attr({
        stroke: '#00a',
        'stroke-width': 2
      }),
      p = n.hoodsTopX - 65.3,
      h = n.hoodsTopY + 3.1,
      t.path('m ' + p + ',' + h + f).attr({
        stroke: 'none',
        fill: '#ddd'
      }),
      t.line(
        n.stemFrontX,
        n.stemFrontY - 0.5 * e.handlebarDiameter,
        n.hoodsTopX,
        n.hoodsTopY
      ).attr({
        stroke: '#66e',
        'stroke-width': 2,
        'stroke-dasharray': '7, 7'
      }),
      t.ellipse(n.hoodsTopX, n.hoodsTopY, 5, 5).attr({
        stroke: '#00a',
        'stroke-width': 2,
        fill: 'none'
      }),
      t.polygon(
        n.saddleBackX,
        n.saddleBackY,
        n.saddleBackX - 20 * n.sinSAngle,
        n.saddleBackY + 20 * n.cosSAngle,
        n.saddleFrontX - 5 * n.sinSAngle,
        n.saddleFrontY + 5 * n.cosSAngle,
        n.saddleFrontX,
        n.saddleFrontY
      ).attr({
        stroke: 'none',
        fill: '#bbf'
      }),
      t.line(n.saddleBackX, n.saddleBackY, n.saddleFrontX, n.saddleFrontY).attr({
        stroke: '#00a',
        'stroke-width': 2
      }),
      t.ellipse(n.saddleCX, n.saddleCY, 5, 5).attr({
        stroke: '#00a',
        'stroke-width': 2,
        'fill-opacity': 0
      }),
      (
        n.bbX * n.tanSTAngle - n.saddleBackX * n.tanSAngle - n.bbY + n.saddleBackY
      ) / (n.tanSTAngle - n.tanSAngle)
    ),
    r = n.bbY - (n.bbX - r) * n.tanSTAngle + e.saddleStack / Snap.sin(e.seatTubeAngle - e.saddleAngle),
    i = n.seatTubeTopX - (n.seatTubeTopY - r) / n.tanSTAngle,
    s = 90 - e.seatTubeAngle + e.saddleAngle,
    s = e.seatpostSetback / Snap.cos(s),
    i = i - s * n.cosSAngle,
    r = r - s * n.sinSAngle,
    s = 60 - (90 - e.seatTubeAngle),
    l = e.seatpostSetback / Snap.cos(60),
    p = l * Snap.cos(s),
    h = l * Snap.sin(s),
    l = i + p,
    s = r + h,
    c = i - 20 * n.cosSAngle,
    b = r - 20 * n.sinSAngle,
    u = i + 20 * n.cosSAngle,
    k = r + 20 * n.sinSAngle,
    u = (
      t.polygon(
        c,
        b,
        u,
        k,
        l + 13.6 * Snap.cos(90 - e.seatTubeAngle),
        s - 13.6 * Snap.sin(90 - e.seatTubeAngle),
        n.seatTubeTopX + 13.6 * Snap.cos(90 - e.seatTubeAngle),
        n.seatTubeTopY - 13.6 * Snap.sin(90 - e.seatTubeAngle),
        n.seatTubeTopX - 13.6 * Snap.cos(90 - e.seatTubeAngle),
        n.seatTubeTopY + 13.6 * Snap.sin(90 - e.seatTubeAngle),
        l - 13.6 * Snap.cos(90 - e.seatTubeAngle),
        s + 13.6 * Snap.sin(90 - e.seatTubeAngle)
      ).attr({
        stroke: 'none',
        fill: '#bbf'
      }),
      t.line(c, b, u, k).attr({
        stroke: '#00a',
        'stroke-width': 2
      }),
      t.line(
        c,
        b,
        n.saddleBackX + 30 * n.cosSAngle,
        n.saddleBackY + 30 * n.sinSAngle
      ).attr({
        stroke: '#66e',
        'stroke-width': 2,
        'stroke-dasharray': '7, 7'
      }),
      t.line(
        u,
        k,
        n.saddleFrontX - 30 * n.cosSAngle,
        n.saddleFrontY - 30 * n.sinSAngle
      ).attr({
        stroke: '#66e',
        'stroke-width': 2,
        'stroke-dasharray': '7, 7'
      }),
      t.line(n.seatTubeTopX, n.seatTubeTopY, l, s).attr({
        stroke: '#00a',
        'stroke-width': 2
      }),
      t.line(l, s, i, r).attr({
        stroke: '#00a',
        'stroke-width': 2
      }),
      0.01
    ),
    S = (
      g(
        'saddleFrontToCenter',
        t,
        n.saddleCX,
        n.saddleCY,
        n.saddleFrontX,
        n.saddleFrontY,
        !1,
        60
      ),
      g(
        'saddleLength',
        t,
        n.saddleBackX,
        n.saddleBackY,
        n.saddleFrontX,
        n.saddleFrontY,
        !1,
        90
      ),
      w(
        'saddleAngle',
        t,
        n.saddleBackX,
        n.saddleBackY,
        n.saddleBackX - 100 * Snap.cos(e.saddleAngle),
        n.saddleBackY - 100 * Snap.sin(e.saddleAngle)
      ),
      k = e.headTubeAngle + e.stemAngle,
      w(
        'stemAngle',
        t,
        n.stemBackX,
        n.stemBackY,
        n.stemBackX - 180 * Snap.cos(k),
        n.stemBackY - 180 * Snap.sin(k),
        n.stemBackX - 180 * Snap.cos(e.headTubeAngle),
        n.stemBackY - 180 * Snap.sin(e.headTubeAngle)
      ),
      g('offsetX', t, 0 + e.offsetX + u, n.wheelY - 250, 0, n.wheelY - 250, !1, 0),
      g(
        'offsetY',
        t,
        p = n.backWheelX + e.wheelBase / 2 + 100,
        a - e.offsetY,
        p,
        a + u,
        !1,
        0
      ),
      g('bottomBracketX', t, n.bbX, n.bbY, 0, n.bbY, !1, 0),
      g('bottomBracketY', t, n.bbX, n.bbY, n.bbX, a, !1, 50),
      g('backHubX', t, n.backWheelX, n.wheelY, 0, n.wheelY, !1, 0),
      g('frontHubX', t, n.frontWheelX, n.wheelY, 0, n.wheelY, !0, 30, !1, 0.3),
      g('hubY', t, n.backWheelX, n.wheelY, n.backWheelX, a, !1, 0),
      g(
        'seatTubeTopCenterX',
        t,
        n.seatTubeTopX,
        n.seatTubeTopY,
        0,
        n.seatTubeTopY,
        !1,
        0
      ),
      g(
        'seatTubeTopCenterY',
        t,
        n.seatTubeTopX,
        n.seatTubeTopY,
        n.seatTubeTopX,
        a,
        !1,
        0
      ),
      g(
        'headTubeTopCenterX',
        t,
        n.headTubeTopX,
        n.headTubeTopY,
        0,
        n.headTubeTopY,
        !0,
        30,
        !1,
        0.3
      ),
      g(
        'headTubeTopCenterY',
        t,
        n.headTubeTopX,
        n.headTubeTopY,
        n.headTubeTopX,
        a,
        !1,
        0
      ),
      g(
        'headTubeBottomCenterX',
        t,
        n.headTubeBottomX,
        n.headTubeBottomY,
        0,
        n.headTubeBottomY,
        !1,
        0,
        !1,
        0.3
      ),
      g(
        'headTubeBottomCenterY',
        t,
        n.headTubeBottomX,
        n.headTubeBottomY,
        n.headTubeBottomX,
        a,
        !1,
        0
      ),
      n.stemFrontY - 0.5 * e.handlebarDiameter
    );
    if (
      g(
        'handlebarBackX',
        t,
        n.stemFrontX - 0.5 * e.handlebarDiameter,
        n.stemFrontY,
        0,
        n.stemFrontY,
        !0,
        0.5 * e.handlebarDiameter + 15,
        !1,
        0.3
      ),
      g(
        'handlebarTopY',
        t,
        n.stemFrontX,
        S,
        n.stemFrontX,
        a,
        !1,
        0.5 * e.handlebarDiameter + 15
      ),
      g('saddleTopY', t, n.saddleCX, n.saddleCY, n.saddleCX, a, !0, 0),
      g(
        'saddleBackX',
        t,
        n.saddleBackX,
        n.saddleBackY,
        0,
        n.saddleBackY,
        !0,
        50
      ),
      g(
        'hoodsRestTopX',
        t,
        n.hoodsTopX,
        n.hoodsTopY,
        0,
        n.hoodsTopY,
        !0,
        50,
        !1,
        0.3
      ),
      g(
        'hoodsRestTopY',
        t,
        n.hoodsTopX,
        n.hoodsTopY,
        n.hoodsTopX,
        a,
        !1,
        50
      ),
      g(
        'headsetBottomStack',
        t,
        n.headTubeBottomX - u * Snap.cos(e.headTubeAngle),
        n.headTubeBottomY - u * Snap.sin(e.headTubeAngle),
        n.headsetBottomX,
        n.headsetBottomY,
        !1,
        50
      ),
      p = (e.forkRake + u) * Snap.cos(90 - e.headTubeAngle),
      h = (e.forkRake + u) * Snap.sin(90 - e.headTubeAngle),
      g(
        'forkRake',
        t,
        [
          n.frontWheelX - p,
          n.headsetBottomX
        ],
        [
          n.wheelY + h,
          n.headsetBottomY
        ],
        n.frontWheelX,
        n.wheelY,
        !0,
        50
      ),
      g(
        'forkLength',
        t,
        [
          n.headsetBottomX + p,
          n.headsetBottomX
        ],
        [
          n.headsetBottomY - h,
          n.headsetBottomY
        ],
        n.frontWheelX,
        n.wheelY,
        !1,
        50
      ),
      g(
        'headsetTopStack',
        t,
        n.headTubeTopX,
        n.headTubeTopY,
        n.headsetTopX - u * Snap.cos(e.headTubeAngle),
        n.headsetTopY - u * Snap.sin(e.headTubeAngle),
        !0,
        50
      ),
      g(
        'headsetSpacersStack',
        t,
        n.spacerTopX - u * Snap.cos(e.headTubeAngle),
        n.spacerTopY - u * Snap.sin(e.headTubeAngle),
        n.headsetTopX,
        n.headsetTopY,
        !0,
        100
      ),
      g(
        'stemStack',
        t,
        n.steererTopX,
        n.steererTopY,
        n.spacerTopX,
        n.spacerTopY,
        !0,
        50
      ),
      g(
        'stemLength',
        t,
        n.stemBackX,
        n.stemBackY,
        n.stemFrontX,
        n.stemFrontY,
        !1,
        100
      ),
      g(
        'handlebarDiameter',
        t,
        n.stemFrontX + e.handlebarDiameter / 2,
        n.stemFrontY,
        n.stemFrontX - e.handlebarDiameter / 2,
        n.stemFrontY,
        !0,
        50,
        !0
      ),
      g(
        'saddleStack',
        t,
        c,
        b,
        c + Snap.sin(e.saddleAngle) * (e.saddleStack + u),
        b - Snap.cos(e.saddleAngle) * (e.saddleStack + u),
        !1,
        80
      ),
      g(
        'seatpostSetback',
        t,
        [
          l - Snap.cos(90 - e.seatTubeAngle) * (e.seatpostSetback + u),
          i
        ],
        [
          s + Snap.sin(90 - e.seatTubeAngle) * (e.seatpostSetback + u),
          r
        ],
        l,
        s,
        !0,
        25
      ),
      g(
        'crankLength',
        t,
        n.bbX,
        n.bbY,
        n.bbX,
        n.bbY + e.crankLength,
        !0,
        0,
        !0
      ),
      g(
        'handlebarAndHoodsReach',
        t,
        n.stemFrontX,
        n.stemFrontY - 0.5 * e.handlebarDiameter,
        n.hoodsTopX,
        n.hoodsTopY,
        !1,
        100 - e.handlebarDiameter / 2
      ),
      k = Snap.deg(
        Math.atan2(
          n.hoodsTopY - (n.stemFrontY - 0.5 * e.handlebarDiameter),
          n.hoodsTopX - n.stemFrontX
        )
      ),
      w(
        'stemToHoodsAngle',
        t,
        p = n.stemFrontX,
        h = n.stemFrontY - 0.5 * e.handlebarDiameter,
        p + 280 * Snap.cos(k),
        h + 280 * Snap.sin(k),
        p + 280,
        h
      ),
      g(
        'forkLengthDiagonal',
        t,
        n.headsetBottomX,
        n.headsetBottomY,
        n.frontWheelX,
        n.wheelY,
        !0,
        80
      ),
      g(
        'stack',
        t,
        [
          n.headTubeTopX,
          n.bbX
        ],
        n.bbY,
        n.headTubeTopX,
        n.headTubeTopY,
        !1,
        e.reach - 100
      ),
      g(
        'reach',
        t,
        n.headTubeTopX,
        [
          n.bbY,
          n.headTubeTopY
        ],
        n.bbX,
        n.bbY,
        !0,
        e.bottomBracketDrop + 100
      ),
      h = e.headTubeTopCenterY - e.seatTubeTopCenterY,
      g(
        'topTubeHorizontal',
        t,
        n.seatTubeTopX - h / Snap.tan(e.seatTubeAngle),
        n.headTubeTopY,
        n.headTubeTopX,
        n.headTubeTopY,
        !1,
        50
      ),
      h = n.seatTubeTopY - n.topTubeFrontY,
      g(
        'topTubeEffective',
        t,
        n.seatTubeTopX - h / Snap.tan(e.seatTubeAngle),
        n.topTubeFrontY,
        n.topTubeFrontX,
        n.topTubeFrontY,
        !0,
        70
      ),
      p = (e.bottomBracketY - e.offsetY) / Snap.tan(e.seatTubeAngle),
      w('seatTubeAngle', t, n.bbX + p, a - e.offsetY, n.bbX, n.bbY),
      p = (e.headTubeBottomCenterY - e.offsetY) / Snap.tan(e.headTubeAngle),
      w(
        'headTubeAngle',
        t,
        n.headTubeBottomX + p,
        a - e.offsetY,
        n.headTubeBottomX,
        n.headTubeBottomY
      ),
      g(
        'bottomBracketDrop',
        t,
        [
          n.bbX,
          n.backWheelX
        ],
        n.wheelY,
        n.bbX,
        n.bbY + u,
        !1,
        60
      ),
      g('bottomBracketHeight', t, n.bbX, n.bbY, n.bbX, a - e.offsetY, !0, 60),
      g(
        'wheelBase',
        t,
        n.backWheelX,
        n.wheelY,
        n.frontWheelX,
        n.wheelY,
        !0,
        100
      ),
      g(
        'wheelRadius',
        t,
        n.backWheelX,
        n.wheelY,
        n.backWheelX,
        n.wheelY - e.wheelRadius,
        !0,
        0
      ),
      g('chainStayLength', t, n.backWheelX, n.wheelY, n.bbX, n.bbY, !0, 120),
      g(
        'chainStayLengthHorizontal',
        t,
        n.bbX,
        [
          n.wheelY,
          n.bbY
        ],
        n.backWheelX,
        n.wheelY,
        !0,
        50
      ),
      g(
        'bottomBracketToFrontHub',
        t,
        n.bbX,
        n.bbY,
        n.frontWheelX,
        n.wheelY,
        !0,
        120
      ),
      g(
        'bottomBracketToFrontHubHorizontal',
        t,
        n.bbX,
        [
          n.wheelY,
          n.bbY
        ],
        n.frontWheelX,
        n.wheelY,
        !1,
        50
      ),
      g(
        'seatTubeCenterToTop',
        t,
        n.bbX,
        n.bbY,
        n.seatTubeTopX,
        n.seatTubeTopY,
        !1,
        100
      ),
      g(
        'topTubeCenterToCenter',
        t,
        n.topTubeBackX,
        n.topTubeBackY,
        n.topTubeFrontX,
        n.topTubeFrontY,
        !0,
        100
      ),
      g(
        'seatTubeTopToTopTubeCenter',
        t,
        n.topTubeBackX,
        n.topTubeBackY,
        n.seatTubeTopX - u * Snap.cos(e.seatTubeAngle),
        n.seatTubeTopY - u * Snap.sin(e.seatTubeAngle),
        !1,
        50
      ),
      g(
        'headTubeTopToTopTubeCenter',
        t,
        n.topTubeFrontX,
        n.topTubeFrontY,
        n.headTubeTopX - u * Snap.cos(e.headTubeAngle),
        n.headTubeTopY - u * Snap.sin(e.headTubeAngle),
        !1,
        100
      ),
      g(
        'headTubeLength',
        t,
        n.headTubeBottomX,
        n.headTubeBottomY,
        n.headTubeTopX,
        n.headTubeTopY,
        !0,
        100
      ),
      g(
        'saddleTopToBottomBracket',
        t,
        n.bbX,
        n.bbY,
        n.saddleCX,
        n.saddleCY,
        !1,
        150
      ),
      g(
        'seatpostExtension',
        t,
        [
          i + e.seatpostSetback * Snap.cos(90 - e.seatTubeAngle),
          i
        ],
        [
          r - e.seatpostSetback * Snap.sin(90 - e.seatTubeAngle),
          r
        ],
        n.seatTubeTopX,
        n.seatTubeTopY,
        !0,
        100
      ),
      g(
        'saddleFrontToBottomBracket',
        t,
        n.bbX,
        [
          n.saddleFrontY,
          n.bbY
        ],
        n.saddleFrontX,
        n.saddleFrontY,
        !1,
        n.bbY - n.saddleFrontY - 290
      ),
      g(
        'saddleFrontToHandlebarCenter',
        t,
        n.stemFrontX,
        [
          n.saddleFrontY,
          n.stemFrontY + e.handlebarDiameter / 2
        ],
        n.saddleFrontX,
        n.saddleFrontY,
        !0,
        50
      ),
      g(
        'saddleTopToHandlebarTop',
        t,
        [
          n.stemFrontX,
          n.saddleCX
        ],
        n.saddleCY,
        n.stemFrontX,
        n.stemFrontY - e.handlebarDiameter / 2,
        !0,
        n.stemFrontX - n.saddleFrontX - 30
      ),
      g(
        'saddleTopToStemFront',
        t,
        n.saddleCX,
        n.saddleCY,
        n.stemFrontX,
        n.stemFrontY,
        !1,
        165
      ),
      h = (n.saddleFrontX + 100 - n.topTubeFrontX) / (n.topTubeFrontX - n.topTubeBackX) * (n.topTubeBackY - n.topTubeFrontY),
      g(
        'standoverHeight',
        t,
        n.saddleFrontX + 100,
        n.topTubeFrontY - h,
        n.saddleFrontX + 100,
        a,
        !1,
        0
      ),
      k = Snap.deg(Math.atan2(n.wheelY - n.stemFrontY, n.frontWheelX - n.stemFrontX)),
      p = 0.5 * e.handlebarDiameter * Snap.cos(k),
      h = 0.5 * e.handlebarDiameter * Snap.sin(k),
      g(
        'frontHubToHandlebarBottom',
        t,
        n.stemFrontX + p,
        n.stemFrontY + h,
        n.frontWheelX,
        n.wheelY,
        !1,
        0
      ),
      k = Snap.deg(
        Math.atan2(n.stemFrontY - n.saddleFrontY, n.stemFrontX - n.saddleFrontX)
      ),
      p = 0.5 * e.handlebarDiameter * Snap.cos(k),
      h = 0.5 * e.handlebarDiameter * Snap.sin(k),
      g(
        'saddleFrontToHandlebarBack',
        t,
        n.saddleFrontX,
        n.saddleFrontY,
        n.stemFrontX - p,
        n.stemFrontY - h,
        !1,
        0
      ),
      k = Snap.deg(Math.atan2(n.bbY - n.stemFrontY, n.bbX - n.stemFrontX)),
      p = 0.5 * e.handlebarDiameter * Snap.cos(k),
      h = 0.5 * e.handlebarDiameter * Snap.sin(k),
      g(
        'bottomBracketToHandlebarBack',
        t,
        n.bbX,
        n.bbY,
        n.stemFrontX + p,
        n.stemFrontY + h,
        !1,
        0
      ),
      p = (e.headTubeBottomCenterY - e.offsetY) / Snap.tan(e.headTubeAngle),
      g(
        'trail',
        t,
        n.headTubeBottomX + p,
        [
          n.wheelY,
          a - e.offsetY
        ],
        n.frontWheelX,
        n.wheelY,
        !1,
        e.hubY - e.offsetY - 100
      ),
      g(
        'steererColumnLength',
        t,
        n.headsetBottomX,
        n.headsetBottomY,
        n.steererTopX,
        n.steererTopY,
        !1,
        150
      ),
      p = e.forkRake * Snap.cos(90 - e.headTubeAngle),
      h = e.forkRake * Snap.sin(90 - e.headTubeAngle),
      g(
        'steeringLength',
        t,
        [
          n.frontWheelX - p,
          n.frontWheelX
        ],
        [
          n.wheelY + h,
          n.wheelY
        ],
        n.steererTopX,
        n.steererTopY,
        !1,
        200
      ),
      g(
        'pedalAxleToGround',
        t,
        n.bbX,
        n.bbY + e.crankLength,
        n.bbX,
        a - e.offsetY,
        !0,
        30
      ),
      k = Snap.deg(Math.atan2(n.bbY - n.wheelY, n.frontWheelX - n.bbX)),
      g(
        'pedalAxleToTire',
        t,
        n.bbX + e.crankLength * Snap.cos(k),
        n.bbY - e.crankLength * Snap.sin(k),
        n.frontWheelX - e.wheelRadius * Snap.cos(k),
        n.wheelY + e.wheelRadius * Snap.sin(k),
        !1,
        0
      ),
      g(
        'seatpostHeadCenterToSaddleFront',
        t,
        [
          n.saddleFrontX - Snap.sin(e.saddleAngle) * e.saddleStack,
          n.saddleFrontX
        ],
        [
          n.saddleFrontY + Snap.cos(e.saddleAngle) * e.saddleStack,
          n.saddleFrontY
        ],
        i,
        r,
        !0,
        e.saddleStack + 30
      ),
      g(
        'saddleCenterToBottomBracket',
        t,
        n.saddleCX,
        [
          n.bbY,
          n.saddleCY
        ],
        n.bbX,
        n.bbY,
        !1,
        e.bottomBracketDrop + 100
      ),
      g(
        'saddleTopToHoodsRest',
        t,
        [
          n.hoodsTopX,
          n.saddleCX
        ],
        n.saddleCY,
        n.hoodsTopX,
        n.hoodsTopY,
        !0,
        n.hoodsTopX - n.saddleFrontX - 90
      ),
      $('#btnShadowBike').hasClass('btn-success')
    ) {
      var T = M.shadowBike,
      m = B(T, o),
      S = $('#btnShadowAnchor').attr('data-ddValue'),
      v = {
        x: 0,
        y: 0
      };
      switch (S) {
        case 'bottomBracket':
          v = {
            x: n.bbX - m.bbX,
            y: n.bbY - m.bbY
          };
          break;
        case 'saddleTop':
          v = {
            x: n.saddleCX - m.saddleCX,
            y: n.saddleCY - m.saddleCY
          };
          break;
        case 'hoodsTop':
          v = {
            x: n.hoodsTopX - m.hoodsTopX,
            y: n.hoodsTopY - m.hoodsTopY
          };
          break;
        case 'stemFront':
          v = {
            x: n.stemFrontX - m.stemFrontX,
            y: n.stemFrontY - m.stemFrontY
          };
          break;
        case 'ground':
          v = {
            x: n.bbX - m.bbX,
            y: e.hubY + e.offsetY - T.hubY - T.offsetY
          };
          break;
        case 'frontHub':
          v = {
            x: e.frontHubX - T.frontHubX,
            y: n.wheelY - m.wheelY
          };
          break;
        case 'backHub':
          v = {
            x: e.backHubX - T.backHubX,
            y: n.wheelY - m.wheelY
          }
      }
      c = t,
      b = T,
      l = m,
      p = (s = v).x,
      s = s.y,
      a = {
        stroke: h = 'rgba(0,0,0,0.5)',
        'stroke-width': 4,
        'stroke-dasharray': '4 4'
      },
      k = {
        stroke: h,
        'stroke-width': 2,
        'stroke-dasharray': '3 3'
      },
      h = {
        stroke: h,
        'stroke-width': 2,
        fill: 'none'
      },
      c.line(
        l.topTubeBackX + p,
        l.topTubeBackY + s,
        l.topTubeFrontX + p,
        l.topTubeFrontY + s
      ).attr(a),
      c.line(l.backWheelX + p, l.wheelY + s, l.bbX + p, l.bbY + s).attr(a),
      c.line(
        l.headTubeTopX + p,
        l.headTubeTopY + s,
        l.headTubeBottomX + p,
        l.headTubeBottomY + s
      ).attr(a),
      c.line(l.bbX + p, l.bbY + s, l.seatTubeTopX + p, l.seatTubeTopY + s).attr(a),
      c.line(
        l.headsetBottomX + p,
        l.headsetBottomY + s,
        l.frontWheelX + p,
        l.wheelY + s
      ).attr(a),
      c.ellipse(l.bbX + p, l.bbY + s, 20, 20).attr(a).attr('fill', 'none'),
      c.ellipse(l.bbX + p, l.bbY + s, 2, 2).attr(h),
      c.ellipse(l.backWheelX + p, l.wheelY + s, 2, 2).attr(h),
      c.ellipse(l.frontWheelX + p, l.wheelY + s, 2, 2).attr(h),
      c.ellipse(l.backWheelX + p, l.wheelY + s, b.wheelRadius, b.wheelRadius).attr(a).attr('fill', 'none'),
      c.ellipse(l.frontWheelX + p, l.wheelY + s, b.wheelRadius, b.wheelRadius).attr(a).attr('fill', 'none'),
      i = Snap.cos(60) * b.crankLength,
      r = Snap.sin(60) * b.crankLength,
      c.path(
        'M' + (l.bbX + p - i) + ' ' + (l.bbY + s + r) + 'A' + b.crankLength + ' ' + b.crankLength + ' 0 0 0 ' + (l.bbX + p + Snap.cos(30) * b.crankLength) + ' ' + (l.bbY + s - Snap.sin(30) * b.crankLength)
      ).attr(k).attr('fill', 'none'),
      c.line(l.stemBackX + p, l.stemBackY + s, l.stemFrontX + p, l.stemFrontY + s).attr(a),
      c.ellipse(
        l.stemFrontX + p,
        l.stemFrontY + s,
        0.5 * b.handlebarDiameter,
        0.5 * b.handlebarDiameter
      ).attr(a).attr({
        fill: 'none'
      }),
      i = l.hoodsTopX + p - 65.3,
      r = l.hoodsTopY + s + 3.1,
      c.path('m ' + i + ',' + r + f).attr(k).attr({
        fill: 'none'
      }),
      c.line(
        l.stemFrontX + p,
        l.stemFrontY + s - 0.5 * b.handlebarDiameter,
        l.hoodsTopX + p,
        l.hoodsTopY + s
      ).attr(k),
      c.ellipse(l.hoodsTopX + p, l.hoodsTopY + s, 5, 5).attr(h),
      c.line(
        l.saddleBackX + p,
        l.saddleBackY + s,
        l.saddleFrontX + p,
        l.saddleFrontY + s
      ).attr(a),
      c.ellipse(l.saddleCX + p, l.saddleCY + s, 5, 5).attr(h);
      S = v.x,
      i = v.y;
      g(
        'bottomBracketDeltaX',
        t,
        n.bbX,
        [
          m.bbY + i,
          n.bbY
        ],
        m.bbX + S + u,
        m.bbY + i,
        n.bbX < m.bbX + S + u,
        100
      ),
      g(
        'bottomBracketDeltaY',
        t,
        [
          m.bbX + S,
          n.bbX
        ],
        n.bbY,
        m.bbX + S,
        m.bbY + i + u,
        n.bbY > m.bbY + i + u,
        100
      ),
      g(
        'saddleTopDeltaX',
        t,
        n.saddleCX,
        [
          m.saddleCY + i,
          n.saddleCY
        ],
        m.saddleCX + S + u,
        m.saddleCY + i,
        n.saddleCX > m.saddleCX + S + u,
        50
      ),
      g(
        'saddleTopDeltaY',
        t,
        [
          m.saddleCX + S,
          n.saddleCX
        ],
        n.saddleCY,
        m.saddleCX + S,
        m.saddleCY + i + u,
        n.saddleCY < m.saddleCY + i + u,
        250
      ),
      g(
        'stemFrontDeltaX',
        t,
        n.stemFrontX,
        [
          m.stemFrontY + i,
          n.stemFrontY
        ],
        m.stemFrontX + S + u,
        m.stemFrontY + i,
        n.stemFrontX > m.stemFrontX + S + u,
        100
      ),
      g(
        'stemFrontDeltaY',
        t,
        [
          m.stemFrontX + S,
          n.stemFrontX
        ],
        n.stemFrontY,
        m.stemFrontX + S,
        m.stemFrontY + i + u,
        n.stemFrontY < m.stemFrontY + i + u,
        200
      ),
      g(
        'hoodsTopDeltaX',
        t,
        n.hoodsTopX,
        [
          m.hoodsTopY + i,
          n.hoodsTopY
        ],
        m.hoodsTopX + S + u,
        m.hoodsTopY + i,
        n.hoodsTopX > m.hoodsTopX + S + u,
        100
      ),
      g(
        'hoodsTopDeltaY',
        t,
        [
          m.hoodsTopX + S,
          n.hoodsTopX
        ],
        n.hoodsTopY,
        m.hoodsTopX + S,
        m.hoodsTopY + i + u,
        n.hoodsTopY > m.hoodsTopY + i + u,
        100
      )
    }
    t.line(0, 0, 0, o).attr({
      stroke: d,
      'stroke-width': 1
    });
    r = t.getBBox();
    t.line(0, o, r.w, o).attr({
      stroke: d,
      'stroke-width': 1
    }),
    t.attr({
      viewBox: r.x - 10 + ' ' + (r.y - 10) + ' ' + (r.w + 20) + ' ' + (r.h + 20)
    })
  }
  function s(e) {
    e &&
    (
      e.hasClass('btn-danger') ? (e.removeClass('btn-danger'), e.addClass('btn-success')) : (e.removeClass('btn-success'), e.addClass('btn-danger'))
    );
    e = $('#btnMeasFrame').hasClass('btn-success') ||
    $('#btnMeasComp').hasClass('btn-success') ||
    $('#btnMeasFit').hasClass('btn-success') ||
    $('#btnMeasQuick').hasClass('btn-success'),
    $('#btnExtraMeasurements').prop('disabled', !e),
    e = $('#btnShadowBike').hasClass('btn-success');
    $('#btnMeasDelta').prop('disabled', !e),
    $('#btnShadowAnchor').prop('disabled', !e),
    D()
  }
  function l(e) {
    e = function (e) {
      var t,
      o = [];
      for (t in e) Object.prototype.hasOwnProperty.call(e, t) &&
      o.push(t);
      o.sort();
      for (var a = {}, n = 0; n < o.length; n++) a[o[n]] = e[o[n]];
      return a
    }(e);
    return JSON.stringify(e, null, '   ')
  }
  function t(e) {
    var t,
    o = {},
    a = (
      o.a = e.offsetX,
      o.b = e.offsetY,
      o.c = e.bottomBracketX,
      o.d = e.bottomBracketY,
      o.e = e.seatTubeTopCenterX,
      o.f = e.seatTubeTopCenterY,
      o.g = e.saddleTopY,
      o.h = e.saddleBackX,
      o.i = e.hubY,
      o.j = e.backHubX,
      o.k = e.frontHubX,
      o.l = e.headTubeTopCenterY,
      o.m = e.headTubeTopCenterX,
      o.n = e.headTubeBottomCenterY,
      o.o = e.headTubeBottomCenterX,
      o.p = e.handlebarTopY,
      o.q = e.handlebarBackX,
      o.r = e.hoodsRestTopX,
      o.s = e.hoodsRestTopY,
      o.t = e.handlebarDiameter,
      o.u = e.stemStack,
      o.v = e.stemAngle,
      o.w = e.headsetBottomStack,
      o.x = e.headsetTopStack,
      o.y = e.saddleLength,
      o.z = e.saddleStack,
      o.A = e.saddleAngle,
      o.B = e.saddleFrontToCenter,
      o.C = e.seatpostSetback,
      o.D = e.forkLength,
      o.E = e.forkRake,
      o.F = e.crankLength,
      o.G = e.seatTubeTopToTopTubeCenter,
      o.H = e.headTubeTopToTopTubeCenter,
      ''
    ),
    e = encodeURIComponent(e.name).replace(/%20/g, '+');
    for (t in a += e.length.toString() + e, o) {
      var n = o[t];
      a += t + (n = Math.round(100000 * n) / 100000).toString()
    }
    return a + 'Z'
  }
  function p(e) {
    var t = {},
    o = '#' == e.charAt(0) ? 1 : 0,
    a = parseInt(e.substring(o)),
    n = (
      o += a.toString().length,
      decodeURIComponent(e.substring(o, o + a).replace(/\+/g, '%20'))
    );
    for (o += a; o < e.length; ) {
      var d = e.charAt(o);
      if ('Z' == d) {
        o++;
        break
      }
      o++;
      var r = e.substring(o).match('[a-z,A-Z]'),
      r = null == r ? e.length - o : r.index,
      i = parseFloat(e.substring(o, o + r));
      if (isNaN(i)) break;
      o += r,
      t[d] = i
    }
    return $.isEmptyObject(t) ? {
      bike: {
      },
      i: e.length
    }
     : (
      (a = {}).name = n,
      a.offsetX = t.a,
      a.offsetY = t.b,
      a.bottomBracketX = t.c,
      a.bottomBracketY = t.d,
      a.seatTubeTopCenterX = t.e,
      a.seatTubeTopCenterY = t.f,
      a.saddleTopY = t.g,
      a.saddleBackX = t.h,
      a.hubY = t.i,
      a.backHubX = t.j,
      a.frontHubX = t.k,
      a.headTubeTopCenterY = t.l,
      a.headTubeTopCenterX = t.m,
      a.headTubeBottomCenterY = t.n,
      a.headTubeBottomCenterX = t.o,
      a.handlebarTopY = t.p,
      a.handlebarBackX = t.q,
      a.hoodsRestTopX = t.r,
      a.hoodsRestTopY = t.s,
      a.handlebarDiameter = t.t,
      a.stemStack = t.u,
      a.stemAngle = t.v,
      a.headsetBottomStack = t.w,
      a.headsetTopStack = t.x,
      a.saddleLength = t.y,
      a.saddleStack = t.z,
      a.saddleAngle = t.A,
      a.saddleFrontToCenter = t.B,
      a.seatpostSetback = t.C,
      a.forkLength = t.D,
      a.forkRake = t.E,
      a.crankLength = t.F,
      a.seatTubeTopToTopTubeCenter = t.G,
      a.headTubeTopToTopTubeCenter = t.H,
      {
        bike: a,
        i: o
      }
    )
  }
  function h(e) {
    var t = p(e),
    o = {};
    return [t.bike,
    o = t.i < e.length ? p(e.substring(t.i)).bike : o]
  }
  function c(e) {
    var t = $('#right-column-menu').outerHeight(),
    e = $('#' + e).offset().top,
    o = $('#right-column-content').scrollTop();
    $('#right-column-content').animate({
      scrollTop: o + e - t
    })
  }
  function b() {
    function e() {
      var e = window.innerHeight - $('#buttonContainer').outerHeight() - $('#drawingHeader').outerHeight() - $('#drawingFooter').outerHeight();
      e < window.innerHeight / 2 &&
      (e = window.innerHeight / 2),
      $('#svgContainer').css('max-height', e),
      $('#bike').css('max-height', e - 2)
    }
    function t(e) {
      var t = $('#importUrlTextArea').val(),
      o = h(t = t.substring(t.indexOf('#')));
      void 0 !== o[e].name &&
      (
        $('#importUrlModal').modal('hide'),
        setTimeout(function () {
          H(o[e]),
          y(o[e])
        }, 0)
      )
    }
    $(window).on(
      'hashchange',
      function () {
        var e;
        0 < M.suppressHashChange ? M.suppressHashChange-- : M.lastHashBike != window.location.hash &&
        (H((e = h(window.location.hash)) [0]), y(e[0]))
      }
    ),
    $(window).resize(e),
    e(),
    $('#bikeName').on(
      'click',
      function () {
        $('#bikeName').hide(),
        $('#editBikeNameInput').val($('#bikeName').text()),
        $('#editBikeNameInput').show(),
        $('#editBikeNameInput').focus()
      }
    ),
    $('#editBikeNameInput').on(
      'focusout',
      function () {
        var e = $('#editBikeNameInput').val();
        '' == e &&
        (e = 'Unnamed'),
        $('#bikeName').text(e),
        M.bike.name = e,
        $('#bikeName').show(),
        $('#editBikeNameInput').hide(),
        n()
      }
    ),
    $('#editNumInput').on('change', o),
    $('#editNumInput').on('focusout', function () {
      $('#editNum').hide()
    }),
    $('#btnMeasXY').on('click', function () {
      s($('#btnMeasXY'))
    }),
    $('#btnMeasComp').on('click', function () {
      s($('#btnMeasComp'))
    }),
    $('#btnMeasFrame').on('click', function () {
      s($('#btnMeasFrame'))
    }),
    $('#btnMeasFit').on('click', function () {
      s($('#btnMeasFit'))
    }),
    $('#btnMeasQuick').on('click', function () {
      s($('#btnMeasQuick'))
    }),
    $('#btnMeasDelta').on('click', function () {
      s($('#btnMeasDelta'))
    }),
    $('#btnExtraMeasurements').on(
      'click',
      function () {
        var e = $('#btnExtraMeasurements');
        e.hasClass('btn-danger') ? (e.removeClass('btn-danger'), e.addClass('btn-success')) : (e.removeClass('btn-success'), e.addClass('btn-danger')),
        D()
      }
    ),
    $('#btnShadowBike').on(
      'click',
      function () {
        var e = $(this);
        e.hasClass('btn-danger') ? (
          e.removeClass('btn-danger'),
          e.addClass('btn-success'),
          $.isEmptyObject(M.shadowBike) &&
          (
            M.shadowBike = Object.assign({
            }, M.bike),
            M.shadowBike.name += ' #2',
            n()
          )
        ) : (e.removeClass('btn-success'), e.addClass('btn-danger')),
        s(),
        D()
      }
    ),
    screenfull.enabled ? screenfull.on(
      'change',
      function () {
        var e = $('#btnFullscreen');
        screenfull.isFullscreen ? (e.removeClass('btn-danger'), e.addClass('btn-success')) : (e.removeClass('btn-success'), e.addClass('btn-danger'))
      }
    ) : $('#btnFullscreen').prop('disabled', !0),
    $('#btnFullscreen').on(
      'click',
      function () {
        screenfull.isFullscreen ? screenfull.exit() : screenfull.request()
      }
    ),
    $('#btnSwapBikes').on(
      'click',
      function () {
        $.isEmptyObject(M.shadowBike) &&
        (
          M.shadowBike = Object.assign({
          }, M.bike),
          M.shadowBike.name += ' #2'
        );
        var e = M.shadowBike;
        M.shadowBike = M.bike,
        M.bike = e,
        e = M.shadowUndoHistory,
        M.shadowUndoHistory = M.undoHistory,
        M.undoHistory = e,
        $('#btnUndo').prop('disabled', 0 == M.undoHistory.length),
        d(),
        n(),
        D()
      }
    ),
    $('#btnUndo').on(
      'click',
      function () {
        M.bike = M.undoHistory.pop(),
        n(),
        d(),
        D(),
        0 == M.undoHistory.length &&
        $('#btnUndo').prop('disabled', !0)
      }
    ),
    $('#btnHelp').on(
      'click',
      function () {
        var e = $(this),
        t = [
          $('#right-column'),
          $('#right-column-content'),
          $('#right-column-menu')
        ];
        e.hasClass('btn-danger') ? (
          e.removeClass('btn-danger'),
          e.addClass('btn-success'),
          t.forEach(
            function (e) {
              e.removeClass('slide-out'),
              e.addClass('slide-in')
            }
          )
        ) : (
          e.removeClass('btn-success'),
          e.addClass('btn-danger'),
          t.forEach(
            function (e) {
              e.removeClass('slide-in'),
              e.addClass('slide-out')
            }
          )
        )
      }
    ),
    $('#btnCloseHelp').on('click', function () {
      $('#btnHelp').click()
    }),
    $('#btnReset').on(
      'click',
      function () {
        0 < M.undoHistory.length &&
        (M.undoHistory = [
          M.undoHistory[M.undoHistory.length - 1]
        ]);
        var e = {};
        H(e),
        y(e)
      }
    ),
    $('#btnRemoveShadow').on(
      'click',
      function () {
        M.shadowUndoHistory = [],
        M.shadowBike = {},
        $('#btnShadowBike').removeClass('btn-success'),
        $('#btnShadowBike').addClass('btn-danger'),
        n(),
        D()
      }
    ),
    $('.dropdown-item').on(
      'click',
      function (e) {
        null != e.target.parentElement.parentElement.firstElementChild.getAttribute('data-ddValue') &&
        (
          e.target.parentElement.parentElement.firstElementChild.textContent = e.target.getAttribute('data-textValue'),
          e.target.parentElement.parentElement.firstElementChild.setAttribute('data-ddValue', e.target.getAttribute('data-ddValue')),
          D()
        )
      }
    ),
    $('#btnSave').on(
      'click',
      function () {
        var e,
        t,
        o;
        e = 'bikecalc.txt',
        t = l(M.bike),
        t = new Blob([t], {
          type: 'text/plain'
        }),
        t = window.URL.createObjectURL(t),
        (o = document.createElement('a')).download = e,
        o.innerHTML = 'Download File',
        o.href = t,
        o.onclick = function (e) {
          document.body.removeChild(e.target)
        },
        o.style.display = 'none',
        document.body.appendChild(o),
        o.click(),
        $('#exportModal').modal('hide')
      }
    ),
    $(document).on(
      'change',
      ':file',
      function () {
        var e = $(this),
        t = e.get(0).files ? e.get(0).files.length : 1,
        o = e.val().replace(/\\/g, '/').replace(/.*\//, '');
        e.trigger('fileselect', [
          t,
          o
        ])
      }
    ),
    $(':file').on(
      'fileselect',
      function (e, t, o) {
        var a = $(this).parents('.input-group').find(':text'),
        t = 1 < t ? t + ' files selected' : o;
        a.length ? a.val(t) : t &&
        (
          o = e.target.files[0],
          a = function (e) {
            e = e.target.result;
            try {
              JSON.parse(e),
              $('#exportTextArea').val(e),
              $('#exportModal').modal('hide')
            } catch (e) {
              alert(e)
            }
          },
          (t = new FileReader).onload = a,
          t.readAsText(o, 'UTF-8')
        )
      }
    ),
    $('#btnClear').on('click', function () {
      $('#exportTextArea').val('')
    }),
    $('#btnCopy').on(
      'click',
      function () {
        document.getElementById('exportTextArea').select(),
        document.execCommand('Copy'),
        alert('Copied to the clipboard'),
        $('#exportModal').modal('hide')
      }
    ),
    $('#exportModal').on(
      'show.bs.modal',
      function () {
        $('#exportTextArea').val(l(M.bike))
      }
    ),
    $('#exportModal').on(
      'hide.bs.modal',
      function () {
        var e = $('#exportTextArea').val();
        if ('' != e && e != l(M.bike)) try {
          var t = JSON.parse(e);
          H(t),
          y(t)
        } catch (e) {
          return alert(e),
          !1
        }
      }
    ),
    $('#importUrlModal').on(
      'show.bs.modal',
      function () {
        $('#importUrlTextArea').val(''),
        $('#btnImportMain').text('Import Main Bike'),
        $('#btnImportMain').prop('disabled', !0),
        $('#btnImportShadow').text('Import Shadow Bike'),
        $('#btnImportShadow').prop('disabled', !0)
      }
    ),
    $('#importUrlTextArea').on(
      'input',
      function () {
        var e = $('#importUrlTextArea').val(),
        e = h(e = e.substring(e.indexOf('#')));
        void 0 !== e[0].name ? (
          $('#btnImportMain').prop('disabled', !1),
          $('#btnImportMain').text('Import ' + e[0].name)
        ) : (
          $('#btnImportMain').prop('disabled', !0),
          $('#btnImportMain').text('Import Main Bike')
        ),
        void 0 !== e[1].name ? (
          $('#btnImportShadow').prop('disabled', !1),
          $('#btnImportShadow').text('Import ' + e[1].name)
        ) : (
          $('#btnImportShadow').prop('disabled', !0),
          $('#btnImportShadow').text('Import Shadow Bike')
        )
      }
    ),
    $('#btnImportMain').on('click', function () {
      t(0)
    }),
    $('#btnImportShadow').on('click', function () {
      t(1)
    })
  }
  $(document).ready(
    (
      e = h(window.location.hash),
      M.bike = e[0],
      M.shadowBike = e[1],
      H(M.bike),
      $.isEmptyObject(M.shadowBike) ||
      H(M.shadowBike),
      $('#bikeName').text(M.bike.name),
      n(),
      $('#btnUndo').prop('disabled', !0),
      b(),
      $('#drawingContainer').show(),
      $('#buttonContainer').show(),
      s(),
      D(),
      window.app = {},
      void (window.app.scrollHelp = c)
    )
  )
}();
