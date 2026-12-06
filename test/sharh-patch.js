/* ==================== طبقة تجريبية: شروح «مشكاة» من CDN ====================
   تُحمَّل بعد next-app.js. أي حديث له شرح من المصدر القديم يبقى كما هو،
   والطبقة تضيف الشرح للأحاديث اللي ملهاش شرح — وبس بعد التحقق إن كلام الحديث
   نفسه موجود في نص الشرح. */
(function () {
  "use strict";
  var CDN = [
    "https://cdn.jsdelivr.net/gh/msh3ban74/mishkat-data@main/",
    "https://raw.githubusercontent.com/msh3ban74/mishkat-data/main/"
  ];
  var MISH = {
  "bukhari": {
    "f": "sharh_bukhari.json.gz",
    "max": 7563,
    "dlen": 60197246,
    "bits": "/v//f/99////////f///3//f///+3///////////H/////3/f+v//////////z7/n/3/+v+/9//3v/QvH/D///+b//39v///f/3//1//7///Hf///fd//////f//////f//1++//9//9/rr///////3///v9/9+//f+3bf///b+f///93Pv///f79v////9/37va33v///////2t6/f//3/+/v/97/zt//fn////v+/+/+//7+79///7/vv/7f//f/z9/+//v//7vvt+77v/v7/7v6//////7///vf3t/v/a///7/////+////////2/3+//////////rv/7+x////9v////5/7993/vn//9v8/r/n313/7//Wu9//t///O/9/vf/9/6T7//ff//r9/+v/z/+///f//v3f33///3//f+r3//+3/3/v/9////W+//f29//e+X/v+/f//rz3e///u////////fb7//9f//ft7f97v//////9//6e39/b73v//P/n////f//9/e/+/7/v///8f//9//+/T//vt//Xf//u7/9///f+//f//f//7H////f79+//+9+//////+/89/++/fuv33//+P///d///ue3/m/r/+//e/+///b+n/fv/////9/+f7v/z/9//3///n7///3+3+6+//77///v9///9P+/z/t/6/m/f/7/8/fj4un/F/v/f977W/u//f/v3vv/f///f//+/99i/+/f//////81/vf9//////////f/7//+//3///7//////////9n//+//v/////7//7/+////7//9/+//////v///vv+/+7+////////+//9/99X+////7/99//+//f/X///////H73f3f3/v9VP37/////////3///+//7f/9+/9//////3///////z/+3///7/f///f/////v79cf/v7//////j/f///7f///////v/9////7L/7/3///7///9///////9///////8P/7///9//+/////P//////////7+//d///X/+/9///v3//////r/////3////7////v////+////+//7P++f//+/v///f/+3+//3f//////v/////9/////////vvPW+//3+////v7r/9///t+////////7//5f2//7/rb///M/+f///////+/+/v71/v+///////f/u+/3//+///5fv//9/v/3///f/6+//v//////////////3//9Dw==",
    "btn": "شرح فتح الباري",
    "hide": "إخفاء شرح فتح الباري",
    "title": "شرح فتح الباري، ابن حجر العسقلاني",
    "src": "«فتح الباري بشرح صحيح البخاري» للحافظ ابن حجر العسقلاني، طبعة المكتبة السلفية (الأولى ١٣٨٠–١٣٩٠هـ) عبر المكتبة الشاملة ومشروع mishkat-data."
  },
  "malik": {
    "f": "sharh_malik.json.gz",
    "max": 1858,
    "dlen": 10518034,
    "bits": "+P/13vP/7v/73/9HdfD///8AIIB++////9//Lw7w///nv98/8Ph/EPv/1uP/n+HX903///9cnf+f97t/3v//G/jq+7vM/w/6L3//3/+/P/H/8b5r/++X9//v/wPd3///n////1//v5YAAAAAIAAAIAAA+H/+/3+73/////v93f/dBAAAABAQAAAoAAAAAADgp//z/hdlEBoA6Pv7//80R3RgAPb/99n792kCZRUVoCGBywBUFRD+7I1S7VmzAOA6AfC75aoVl5sziJIBBAAMAKAlBQFAyAsECDmDIPr/Llr8Z/f35cK/jwY=",
    "btn": "شرح الزرقاني على الموطأ",
    "hide": "إخفاء الشرح",
    "title": "شرح الزرقاني على الموطأ",
    "src": "«شرح الزرقاني على موطأ الإمام مالك» لمحمد بن عبد الباقي الزرقاني، ت. طه عبد الرءوف سعد، مكتبة الثقافة الدينية — القاهرة، الطبعة الأولى ١٤٢٤هـ/٢٠٠٣م، عبر مشروع mishkat-data."
  },
  "abudawud": {
    "f": "sharh_abudawud.json.gz",
    "max": 5274,
    "dlen": 14938877,
    "bits": "moLZngi75az63l7/6PCj3tL6qm51v1cXb//2vqv55/Ns/df3VDCm+qd09ZtFWHv9s1wXXnDMdzi/Yu6oo+5/n3d5Z2zb36WXXPp///efd9yfXeufbIDEoRMh3Hx7zlVYiL279ds/79+V9/XNbbXzZ0qT9//Xffv9fMHFUn3aj1x97vz+OW3ftX942ydH3b/cbjprQ5v870fWz5yiX2R+b7//+fVD1+r4wCbD6t9DU33pvat/kvT9Nf9/FzVR+dnY+p1b//99fTurP//9z/e/XpM5qFv/87EGdL8Dm/wNTMukZZuLimdaURBd+f7TT06+O2a77fNj/G+w55GF8P1/3bvvvt7vNvzM9H/r+/6fcs9bAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQF1tbOyLdbQ8GAriDwgnwM102b8K68bYful6cLWp7vAn0zb7f6q+3829nL50bmU5QyzgGNwUZ3h/RXx+xYv8wNvOe6DFd2FTmrDf382nKNTPfNvl3bZkJr/J19SLHF8xUm6EVX+3cTcEPm3W8iX1u//iKUUybv0GhvrPrzX/QrVybgat9UeU4qcuF4/iTYXOuLJ/kBD59z9xpa2//P+v1MX+Ne36nUOj51W9ZW90onun/ZH2/P0MyDtu5U4T8Z8fvZez/9/Pr59q9Xtfzf91ud+ne/NuP317777E79h/93/TQX4KBZMKSEumUxwI2SMtlhmUmoJBJBVKC6MhCoDBpFZBAKeiIEKZASoAAAAAAAAAAAAAAAAAAABICSdQAiGBAAAAAAAACAAAAAAAABAAAAAAEAAAAABAAAAAAAAACAAAQACAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
    "btn": "شرح عون المعبود",
    "hide": "إخفاء الشرح",
    "title": "عون المعبود شرح سنن أبي داود",
    "src": "«عون المعبود شرح سنن أبي داود» لشمس الحق العظيم آبادي، نص رقمي للمطبوع (المكتبة الشاملة) عبر مشروع mishkat-data."
  },
  "tirmidhi": {
    "f": "sharh_tirmidhi.json.gz",
    "max": 3956,
    "dlen": 12856173,
    "bits": "JPc/c/+/3fa/Yze/zhs//r//gX3w99/fDf7/AgAA77xVb2LY/329ve3QighzGgAAAID37/79+ew0ieXv5xc//5+5f2t1+vrO8t/n82b/DgBgn6f//f1+TZvM9Y7Df/+29355b/4VG7S3d5Cf2/z/aSZUIUARAAAA8GTPePcLml7/td9nrvc/4PuMvv7/7V3W+7n7/83H37z/6bR/fKv+7ta5X+9fs9n8crfPz+Wnl17773omAgAAABDupel/pZj+rVkJ2Hf353gXWOgbn/TYnP7/f/+tTf+/TxTgDgcDAGB4/v0P+T/L4vg3aa7f5nrgvuyDALrnXl/7XgABAKjv0+PvX9+//P7//7z9//X5vPz/AAB47F/9fz32D/953fdE2797X/f/MT/6/3ne/s736nr9+9YO/76bF7D/853vf7+fufd+//r/b2v1v//Lf/0//+vu/34fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgABAQAAAAAAABAAAEABhAAAgCQAEAUEAABAAIAAAAAAgAAACAAAAEABAAiAQEAAAAAABABQAAAEAQAAAIAAAABAAAgAABAAAAACAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAA",
    "btn": "شرح تحفة الأحوذي",
    "hide": "إخفاء الشرح",
    "title": "تحفة الأحوذي شرح جامع الترمذي",
    "src": "«تحفة الأحوذي بشرح جامع الترمذي» للمباركفوري، نص رقمي للمطبوع (المكتبة الشاملة) عبر مشروع mishkat-data."
  },
  "ibnmajah": {
    "f": "sharh_ibnmajah.json.gz",
    "max": 4341,
    "dlen": 1585544,
    "bits": "CAgAAAAgAAAQEAAAAAAAAAAAAAAAAAAACAAAAAEAAAgAACggAkggBuADgdYACKMgICiFAEAERMgAAQCkMAAEIBUEGoAAkDAVABhgQIMAAEA8wQJxJCghDNxAKIBBAEYogoQFBGCCChAowAQLAICEAAgAAAAEEQgRQAQRAQgBFBBQAQIEIADALwEAAAACAAAEAChFwABBAk0ACgAgICYDJwABCAAAULJIRFiIAMtpgMJhAEASBBgAoKOGmITgAA1AIagOiCVACJQ8xCgyZmxTHASjBIABCAAIAZgLCCGI0HRUAwEQooBEJGEAlGGCDAQCEFCBBSEIAkARELmQIgEIICACCAQBGgTAEAwAkICAACkkqgBAYEKAhhACAwEYEwAB0ABBAIQAAkDIABAghQQAhgQIAEA0wABCcAAsAQASghAQAEQACECiUBGUkAAwCAEoAYAQIAQAgQACAQkABAAgABBIQaJAlACEtCOAAAQgAAgBAAyABKAQMyiAgEAIAIhiBAAgMCCIQAGBIIBQJAggAiAgECAIAEmAYEIAAQAAGAgFQAAAECBAAYEAAAQIBBAAAIAIhAIgAAAUQCGBJAwVhRAAAACACIGEAgACAQBAcQiLpAAAAIIAEoAIAFAASBoQCAI4ICogARhwCIQEAABFwIACAQkAAIAAigghAygoMABAAADCMAAAICIQAAFAAEAEAwjkBBDFBAACwtUHACEM",
    "btn": "شرح حاشية السندي",
    "hide": "إخفاء الشرح",
    "title": "حاشية السندي على سنن ابن ماجه",
    "src": "«حاشية السندي على سنن ابن ماجه» لنور الدين السندي، نص رقمي للمطبوع (المكتبة الشاملة) عبر مشروع mishkat-data."
  },
  "nasai": {
    "f": "sharh_nasai.json.gz",
    "max": 5758,
    "dlen": 1493870,
    "bits": "vgKO4fSdMRFcEBKYoABAQCKCYkAkAcCiGAAJQEEBwQiQagiAtQAgEAQAAgAAAgJiQAAiBAMAAAAAAAAAQAAAgAAAAAAAAAEAAAAAAIQgAACAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAEAggAAAAAAAABAAAAAAAAAAAAAAAACBAAAAAAACAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAEAQAAAAAAAAAAAAAAAQAAAIAAAAAAAAAAAAAAAAAAAAAEAAEAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAYBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAIAACAAAAAAAQAAAAAAAAACAIAAAAAAABAIAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAACAAAAAAAAJgAIAAgCABAAwABAEBAAAEACAAQAAAQAAABAAAgAAAAAAAAAAAAgAAgAAACAAQAAAABAgAAgJAAAAYAAAAEAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
    "btn": "شرح حاشية السندي",
    "hide": "إخفاء الشرح",
    "title": "حاشية السندي على سنن النسائي",
    "src": "«حاشية السندي على سنن النسائي» لنور الدين السندي، نص رقمي للمطبوع (المكتبة الشاملة) عبر مشروع mishkat-data."
  },
  "muslim": {
    "f": "sharh_muslim.json.gz",
    "max": 7563,
    "dlen": 8884476,
    "bits": "AIAAAAAAAAAAAAAAAOhCGlCGEQYhZtglwBAAVIwKwAACAAABAkAAAYDAVQIAgAAAAIAQAIQYARNCAYAQVCWMIIRZEAAAAACAACEiACAAAAEAKYAAIHCyHrNBAwAGICAAAAAQAAAASLQEAAACCAQAEAAAUDkIyAoAAAACAADA4ACJIQ04gCThAFQQgQAAACJHiQggIQIAAggAQAyJAGVJAQABAAACAGZAQAIoQAASFM2BSAAgAADJFAwBABMBADCIkNCliQwgQIFFBMiQBAaCVKBYAxmJ7ixFJoiarBD78DBMwxBGcgGQEUEnUYEqAEICwIqggAACCx4CAtFUTgKQo2iXJohUeCAAwCCBFAWgCkFJwBUCSJZAAkAgpBTUBAFAEEAUBBAMhACJVAKTIAAAgAAAAwAQBgAABAAAQAgCUDDBRAYDAUgkIgRRARAEBCIAASzBkBIAicEg2AYQYkWQCWEhgAIgIUIRBSBphCIgRBZBAAAAwCEEAQAAEAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==",
    "btn": "شرح النووي",
    "hide": "إخفاء الشرح",
    "title": "المنهاج شرح صحيح مسلم، الإمام النووي",
    "src": "«المنهاج شرح صحيح مسلم بن الحجاج» للإمام النووي، نص رقمي للمطبوع (المكتبة الشاملة) عبر مشروع mishkat-data."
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
  function grab(bookId, n, onProg) {
    var m = MISH[bookId], key = bookId + "|" + n;
    if (pending[key]) return pending[key];
    var p = fetch(CDN[0] + m.f, { cache: "force-cache" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      if (typeof DecompressionStream === "undefined") throw new Error("nogzip");
      var stream = r.body.pipeThrough(new DecompressionStream("gzip"));
      var reader = stream.getReader(), dec = new TextDecoder("utf-8");
      var re = new RegExp('"num"\\s*:\\s*' + n + '\\s*,\\s*"sharh"\\s*:\\s*"');
      var buf = "", seen = 0, hit = -1;
      function scan() {
        if (hit < 0) { var mm = re.exec(buf); if (!mm) return undefined; hit = mm.index + mm[0].length; }
        var start = hit, j = start, es = false;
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
    bar.textContent = "\u0646\u0633\u062e\u0629 \u062a\u062c\u0631\u064a\u0628\u064a\u0629 \u2014 \u0627\u0644\u0634\u0631\u062d \u0645\u0646 \u0645\u0635\u062f\u0631 \u062c\u062f\u064a\u062f (\u0641\u062a\u062d \u0627\u0644\u0628\u0627\u0631\u064a\u060c \u0627\u0644\u0632\u0631\u0642\u0627\u0646\u064a\u060c \u0639\u0648\u0646 \u0627\u0644\u0645\u0639\u0628\u0648\u062f\u060c \u062a\u062d\u0641\u0629 \u0627\u0644\u0623\u062d\u0648\u0630\u064a\u060c \u0627\u0644\u0633\u0646\u062f\u064a\u060c \u0627\u0644\u0646\u0648\u0648\u064a)";
    bar.style.cssText = "position:sticky;top:0;z-index:9999;background:#1d1d1f;color:#fff;font:600 12px/1.7 Tahoma,Arial,sans-serif;padding:6px 10px;text-align:center";
    if (document.body) document.body.insertBefore(bar, document.body.firstChild);
    window.__mishDebug = { has: hasMish, MISH: MISH };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install);
  else install();
})();
