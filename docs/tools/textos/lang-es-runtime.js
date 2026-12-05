/* Tradutor PT → ES: o site monta tudo em português e este script troca os textos pelos do dicionário. */
(function () {
  var on = false;
  try { on = localStorage.getItem("lovac.site.lang") === "es"; } catch (e) {}
  var D = window.LV_ES_DICT || {}, M = {}, F = [];
  function n(s) { return String(s).replace(/\s+/g, " ").trim(); }
  Object.keys(D).forEach(function (k) {
    var t = n(k); if (t && !(t in M)) M[t] = n(D[k]);
    if (k !== k.trim() && k.trim().length > 3) F.push([k, D[k]]);
  });
  F.sort(function (a, b) { return b[0].length - a[0].length; });
  var ES = {}; Object.keys(M).forEach(function (k) { ES[M[k]] = 1; });
  function t(s) {
    if (!on || s == null || typeof s !== "string") return s;
    if (Object.prototype.hasOwnProperty.call(D, s)) return D[s];
    var k = n(s);
    if (!k) return s;
    if (Object.prototype.hasOwnProperty.call(M, k)) { var m = s.match(/^\s*/)[0], e = s.match(/\s*$/)[0]; return m + M[k] + e; }
    if (ES[k]) return s;
    if (s.length > 160) return s;
    /* frase montada por partes (ex.: "Ver os " + número + " estudos de caso de " + tema): troca cada parte conhecida */
    var parts = [s];
    F.forEach(function (f) {
      var out = [];
      parts.forEach(function (q) {
        if (typeof q !== "string" || q.indexOf(f[0]) < 0) { out.push(q); return; }
        q.split(f[0]).forEach(function (z, j) { if (j) out.push({ v: f[1] }); if (z) out.push(z); });
      });
      parts = out;
    });
    if (parts.length === 1) return s;
    return parts.map(function (q) {
      if (typeof q !== "string") return q.v;
      var k2 = n(q); if (!Object.prototype.hasOwnProperty.call(M, k2)) return q;
      return q.match(/^\s*/)[0] + M[k2] + q.match(/\s*$/)[0];
    }).join("");
  }
  window.LV_T = t;
  window.LV_ES_ON = on;
  window.LV_T_READY = true;
  if (!on) { if (window.LV_ES_WAIT) window.LV_ES_WAIT(); return; }
  var ATTR = ["alt", "title", "aria-label", "placeholder"];
  function node(x) {
    if (x.nodeType === 3) {
      var p = x.parentNode; if (p && /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) return;
      var v = x.nodeValue, w = t(v); if (w !== v) x.nodeValue = w;
    } else if (x.nodeType === 1) {
      if (/^(SCRIPT|STYLE)$/.test(x.nodeName)) return;
      for (var i = 0; i < ATTR.length; i++) { var a = x.getAttribute(ATTR[i]); if (a) { var b = t(a); if (b !== a) x.setAttribute(ATTR[i], b); } }
      if ((x.nodeName === "INPUT" && /^(button|submit)$/i.test(x.type)) && x.value) { var vv = t(x.value); if (vv !== x.value) x.value = vv; }
      for (var c = x.firstChild; c; c = c.nextSibling) node(c);
    }
  }
  function title() {
    var d = document.title, w = t(d);
    if (w === d && d.indexOf(" | ") > 0) { var q = d.split(" | "); q[0] = t(q[0]); w = q.join(" | "); }
    if (w !== d) document.title = w;
    var md = document.querySelector('meta[name="description"]');
    if (md) { var c = md.getAttribute("content"), c2 = t(c); if (c2 !== c) md.setAttribute("content", c2); }
  }
  function all() { document.documentElement.lang = "es"; title(); if (document.body) node(document.body); }
  window.LV_ES_APPLY = all;
  function start() {
    all();
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "characterData") node(m.target);
        else if (m.type === "attributes") { var a = m.target.getAttribute(m.attributeName); if (a) { var b = t(a); if (b !== a) m.target.setAttribute(m.attributeName, b); } }
        else for (var i = 0; i < m.addedNodes.length; i++) node(m.addedNodes[i]);
      });
      title();
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  if (window.LV_ES_WAIT) window.LV_ES_WAIT();
})();
