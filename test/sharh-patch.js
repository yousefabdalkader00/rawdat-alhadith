/* ==================== طبقة تجريبية: شروح «مشكاة» (فتح الباري / الزرقاني) من CDN ====================
   تُحمَّل بعد next-app.js. لا تلمس أي شرح موجود: أي حديث له شرح من المصدر القديم يفضل زي ما هو،
   والطبقة دي بتضيف الشرح للأحاديث اللي ملهاش شرح، وبس بعد التحقق إن نص الحديث نفسه مذكور داخل الشرح. */
(function () {
  "use strict";
  var CDN = [
    "https://cdn.jsdelivr.net/gh/msh3ban74/mishkat-data@main/",
    "https://raw.githubusercontent.com/msh3ban74/mishkat-data/main/"
  ];
  var MISH = {
    bukhari: {
      f: "sharh_bukhari.json.gz", max: 7563, dlen: 60197246,
      bits: "AOowUnIk6MVAwYLIIT/ClRqVuHe8XLalu2/yJmbREGjtbzU2b8n+ue8L+54+ayypGY2w8EO8dGVFEPQmC7B/3+8ZX1n9tff3Pv3nuxy968/rHe6/zedbz/8/+fX/ff9ff6/16u//91/Z7rL+/f+/0719fnhpvJs//N+3bX9f8b+fXeX53FN9zuf7Jve6+7t8nLva33puvv///72p4/e8y3u+3vfd7/zt6vfC/rfvuOb68+3t5+7t+/TZejn9xf33Yvy1v+f/r9uyvut+zrP9q7nzr6v+9///7793rf3pnv+a47/bbc+/7uX/v/u/bfm3D0/+3v+/3q/3rv/reR/27HcHsR+95sa902/nD/+pv8frfnzxT77VbSO1U/N9N7GPJGMGs1/yRpr6fM0vr972t3z7uR3Udv3vmbXXr/9F+1d+pj/fUXezrvZ9f68/W0vNfy93/eyX3rcdLb/rz3M5fdu2/633d//fLLfp1ff/etzH07N///3+79v9yeW9+bz1v/fN/n7sr/Hn/8eeb+/7+qu//8d3/9/+8/T//vs3/Td/Du734++ff++vc3/V+u7Df/7/X79+/0+84+7293/q/c9/+4efOB33nvWPv3+d/R+uaB7k/r32/fWbG7s5b8n/fvc///+d/of7u/zv982h//3Ha/f+3u3+q+/3742//v9///9O+/z7t/q/m/f/778/djoqn/F/q/fVbTW/G/sH+v1vu+H///f//299di/2/Z/d//v84xtrf9v/e/+F/++/P/bv+2Tu3b/7b/7/7bl3/9/9j//+/+G3/6f6y7/7/+f9P/7178/e+6v//vm/f/ru+/+7+fv//7///+//99d9Xm/7f/7Ptt3+++6f3X/f///f/Hr2H3b3vttRNn7/////XP//X/v++/dbO/9+v9/u3///39///v/+z/+mf//b/f//fd/L//dvz9cXPvL/7f6r/j/W//f7P7v+////v/1/3+37L/7q3/8e7cufd7v//tf39/7/++/sEP/7+ff9//+/1///O7+///+333/68t/Z/97X/+f4+/7v1zf////jb9+//3/v//7//u/n/963+///7+//7P++fvds/vX//f/+329/1f9//v//u6++v/9/zz/////+NvPWu7/3+//n/u7r/9/v/t+7+/9///769/5fGT/bvrL//3M/+f//97//62/6/v71/v8/7////+f/u+/3//6///5fv/795P43///P/q+//v////////7/////3/+9Bw==",
      btn: "\u0634\u0631\u062d \u0641\u062a\u062d \u0627\u0644\u0628\u0627\u0631\u064a",
      hide: "\u0625\u062e\u0641\u0627\u0621 \u0634\u0631\u062d \u0641\u062a\u062d \u0627\u0644\u0628\u0627\u0631\u064a",
      title: "\u0634\u0631\u062d \u0641\u062a\u062d \u0627\u0644\u0628\u0627\u0631\u064a\u060c \u0627\u0628\u0646 \u062d\u062c\u0631 \u0627\u0644\u0639\u0633\u0642\u0644\u0627\u0646\u064a",
      src: "\u00ab\u0641\u062a\u062d \u0627\u0644\u0628\u0627\u0631\u064a \u0628\u0634\u0631\u062d \u0635\u062d\u064a\u062d \u0627\u0644\u0628\u062e\u0627\u0631\u064a\u00bb \u0644\u0644\u062d\u0627\u0641\u0638 \u0627\u0628\u0646 \u062d\u062c\u0631 \u0627\u0644\u0639\u0633\u0642\u0644\u0627\u0646\u064a\u060c \u0627\u0644\u0646\u0635 \u0645\u0646 \u0646\u0633\u062e\u0629 \u0631\u0642\u0645\u064a\u0629 \u0644\u0644\u0645\u0637\u0628\u0648\u0639 (\u0645\u0643\u062a\u0628\u0629 \u0634\u0627\u0645\u0644\u0629) \u0639\u0628\u0631 \u0645\u0634\u0631\u0648\u0639 mishkat-data."
    },
    malik: {
      f: "sharh_malik.json.gz", max: 1858, dlen: 10518034,
      bits: "+Pv13uP77r/73/9DdLD+//8AAIA++////8//Lw7w///lv98f8PB7APv/1uP/nuDX903///9Mnf8ft7t/3v//G/Dq+7vM/w/6L3//X/+/P/H/8b5r/++X9//v/wLd3v//n////1//v5YAAAAAAAAAIAAA+H/+/3+73////+v93f/dAAAAAAAAAAAIAAAAAADgp//z/hdlEBoA6Pt7n/80R3BgAHb/89n592ECZRUVgCGASwBUBRD+7IxS7VmTAOA6AdC7xaoVl5sziJIBBAAIAKAlBQEAyAsECDmCIPj+LlL8Z/d35cC7jwY=",
      btn: "\u0634\u0631\u062d \u0627\u0644\u0632\u0631\u0642\u0627\u0646\u064a \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0637\u0623",
      hide: "\u0625\u062e\u0641\u0627\u0621 \u0627\u0644\u0634\u0631\u062d",
      title: "\u0634\u0631\u062d \u0627\u0644\u0632\u0631\u0642\u0627\u0646\u064a \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0637\u0623",
      src: "\u00ab\u0634\u0631\u062d \u0627\u0644\u0632\u0631\u0642\u0627\u0646\u064a \u0639\u0644\u0649 \u0645\u0648\u0637\u0623 \u0627\u0644\u0625\u0645\u0627\u0645 \u0645\u0627\u0644\u0643\u00bb \u0644\u0645\u062d\u0645\u062f \u0628\u0646 \u0639\u0628\u062f \u0627\u0644\u0628\u0627\u0642\u064a \u0627\u0644\u0632\u0631\u0642\u0627\u0646\u064a\u060c \u0627\u0644\u0646\u0635 \u0645\u0646 \u0646\u0633\u062e\u0629 \u0631\u0642\u0645\u064a\u0629 \u0644\u0644\u0645\u0637\u0628\u0648\u0639 (\u0645\u0643\u062a\u0628\u0629 \u0634\u0627\u0645\u0644\u0629) \u0639\u0628\u0631 \u0645\u0634\u0631\u0648\u0639 mishkat-data."
    }
  };

  function escHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function bitsOf(m) {
    if (m._b) return m._b;
    var s = atob(m.bits), b = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    return (m._b = b);
  }
  function hasMish(bookId, n) {
    var m = MISH[bookId];
    if (!m || !n || n < 1 || n > m.max) return false;
    var b = bitsOf(m);
    return !!((b[n >> 3] >> (n & 7)) & 1);
  }

  var cache = {}, pending = {};
  function mb(x) { return (x / 1048576).toFixed(1) + " \u0645\u064a\u062c\u0627"; }

  function grab(bookId, n, onProg) {
    var m = MISH[bookId], key = bookId + "|" + n;
    if (pending[key]) return pending[key];
    var p = fetch(CDN[0] + m.f, { cache: "force-cache" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      if (typeof DecompressionStream === "undefined") throw new Error("nogzip");
      var stream = r.body.pipeThrough(new DecompressionStream("gzip"));
      var reader = stream.getReader(), dec = new TextDecoder("utf-8");
      var needle = '"num":' + n + ',"sharh":"';
      var buf = "", seen = 0, hit = -1;
      function scan() {
        if (hit < 0) { hit = buf.indexOf(needle); if (hit < 0) return undefined; }
        var start = hit + needle.length, j = start, es = false;
        for (; j < buf.length; j++) {
          var ch = buf.charAt(j);
          if (es) { es = false; continue; }
          if (ch === "\\") { es = true; continue; }
          if (ch === '"') {
            var raw = buf.slice(start, j);
            try { return { v: JSON.parse('"' + raw + '"') }; }
            catch (e) { hit = -1; buf = buf.slice(start); return undefined; }
          }
        }
        return undefined;
      }
      function pump() {
        return reader.read().then(function (res) {
          if (res.done) return null;
          seen += res.value.length;
          if (onProg) onProg(Math.min(1, seen / m.dlen));
          buf += dec.decode(res.value, { stream: true });
          var s = scan();
          if (s) { try { reader.cancel(); } catch (e) {} return s.v; }
          if (hit < 0 && buf.length > 8000) buf = buf.slice(-4000);
          return pump();
        });
      }
      return pump();
    });
    pending[key] = p;
    return p;
  }

  var BAB = /^[\u0660-\u06690-9]{1,5}\s*[-\u2013\u2014.]?\s*(\u0628\u0627\u0628|\u0643\u062a\u0627\u0628)(\s|$)/;
  function renderMish(box, m, txt) {
    var paras = String(txt).split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
    while (paras.length > 1 && BAB.test(paras[paras.length - 1])) paras.pop();
    box.innerHTML = "<h4>" + escHtml(m.title) + "</h4>" +
      '<div class="fb-text">' + paras.map(function (p) { return "<p>" + escHtml(p) + "</p>"; }).join("") + "</div>" +
      '<div class="fb-note">\u0627\u0644\u0646\u0635 \u0643\u0645\u0627 \u0647\u0648 \u0641\u064a \u0627\u0644\u0645\u0635\u062f\u0631 \u062f\u0648\u0646 \u062a\u0644\u062e\u064a\u0635 \u0623\u0648 \u062a\u0639\u062f\u064a\u0644\u060c \u0648\u0642\u062f \u064a\u062a\u0646\u0627\u0648\u0644 \u0627\u0644\u0634\u0631\u062d \u0623\u0644\u0641\u0627\u0638\u064b\u0627 \u0645\u0646 \u0627\u0644\u062d\u062f\u064a\u062b \u0646\u0641\u0633\u0647. \u0627\u0644\u0645\u0635\u062f\u0631: ' + escHtml(m.src) +
      ' <a href="https://github.com/msh3ban74/mishkat-data" target="_blank" rel="noopener">mishkat-data</a></div>';
  }

  function toggleMish(btn, book, h, box, m) {
    if (!box.classList.contains("hidden")) {
      box.classList.add("hidden"); btn.textContent = m.btn; btn.setAttribute("aria-expanded", "false"); return;
    }
    btn.textContent = m.hide; btn.setAttribute("aria-expanded", "true");
    box.classList.remove("hidden");
    var ck = book.id + "|" + h.n;
    if (cache[ck]) { renderMish(box, m, cache[ck]); return; }
    box.innerHTML = '<div class="sh-loading" role="status">\u062c\u0627\u0631\u064d \u062a\u062c\u0647\u064a\u0632 \u0627\u0644\u0634\u0631\u062d\u2026 (\u0623\u0648\u0644 \u0645\u0631\u0629 \u0641\u0642\u0637)</div>';
    grab(book.id, +h.n, function (p) {
      var el = box.querySelector(".sh-loading");
      if (el) el.textContent = "\u062c\u0627\u0631\u064d \u062a\u062c\u0647\u064a\u0632 \u0627\u0644\u0634\u0631\u062d\u2026 " + Math.round(p * 100) + "%";
    }).then(function (t) {
      if (!t) throw new Error("empty");
      cache[ck] = t; renderMish(box, m, t);
    }).catch(function (err) {
      box.innerHTML = "<div>\u062a\u0639\u0630\u0651\u0631 \u062c\u0644\u0628 \u0627\u0644\u0634\u0631\u062d \u0627\u0644\u0622\u0646" +
        (err && err.message === "nogzip" ? "\u061b \u0627\u0644\u0645\u062a\u0635\u0641\u062d \u0644\u0627 \u064a\u062f\u0639\u0645 \u0641\u0643 \u0627\u0644\u0636\u063a\u0637 \u062f\u0627\u062e\u0644 \u0627\u0644\u0635\u0641\u062d\u0629" : "") +
        "\u061b \u062a\u062d\u0642\u0642 \u0645\u0646 \u0627\u0644\u0627\u062a\u0635\u0627\u0644 \u062b\u0645 \u0623\u0639\u062f \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629.</div>" +
        '<button type="button" class="mini-btn retry-mish">\u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0645\u062d\u0627\u0648\u0644\u0629</button>';
      var rb = box.querySelector(".retry-mish");
      if (rb) rb.onclick = function () { box.classList.add("hidden"); toggleMish(btn, book, h, box, m); };
    });
  }

  function install() {
    var origFB = window.fbOf, origToggle = window.toggleFB;
    if (typeof origFB !== "function" || typeof origToggle !== "function") {
      console.warn("[sharh-test] next-app.js not found; patch skipped");
      return;
    }
    window.fbOf = function (book, h) {
      var c = origFB(book, h);
      if (c) return c;
      var m = MISH[book.id];
      if (!m || !hasMish(book.id, +h.n)) return null;
      return { __mish: book.id, btn: m.btn, hide: m.hide, title: m.title };
    };
    window.toggleFB = function (btn, book, h, box) {
      var cfg = (typeof FB_CFG !== "undefined" && FB_CFG) ? FB_CFG[book.id] : null;
      var inOld = !!(cfg && cfg.idx && cfg.idx[String(h.n)]);
      var m = MISH[book.id];
      if (inOld || !m || !hasMish(book.id, +h.n)) return origToggle(btn, book, h, box);
      return toggleMish(btn, book, h, box, m);
    };
    var bar = document.createElement("div");
    bar.textContent = "\u0646\u0633\u062e\u0629 \u062a\u062c\u0631\u064a\u0628\u064a\u0629 \u2014 \u0627\u0644\u0634\u0631\u062d \u0645\u0646 \u0645\u0635\u062f\u0631 \u062c\u062f\u064a\u062f (\u0641\u062a\u062d \u0627\u0644\u0628\u0627\u0631\u064a / \u0627\u0644\u0632\u0631\u0642\u0627\u0646\u064a \u0643\u0627\u0645\u0644)";
    bar.style.cssText = "position:sticky;top:0;z-index:9999;background:#1d1d1f;color:#fff;font:600 12px/1.7 Tahoma,Arial,sans-serif;padding:6px 10px;text-align:center";
    if (document.body) document.body.insertBefore(bar, document.body.firstChild);
    window.__mishDebug = { has: hasMish, MISH: MISH };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install);
  else install();
})();
