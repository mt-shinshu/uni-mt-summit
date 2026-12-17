/* =========================================================
   大学山岳SUMMIT main.js
   data/site.json を読み込んでページに流し込みます。
   文章の更新は site.json だけでOK。このファイルは基本触らない。
   ========================================================= */
(function () {
  "use strict";

  var esc = function (s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };
  var get = function (o, p) { return p.split(".").reduce(function (a, k) { return a == null ? a : a[k]; }, o); };
  var INSTA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>';

  // ---------- 描画（data-render="名前"） ----------
  var R = {
    introText: function (d) { return d.intro.text.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join(""); },
    stats: function (d) {
      return d.intro.stats.map(function (s) {
        return "<div><dt>" + esc(s.num) + "<small>" + esc(s.unit) + "</small></dt><dd>" + esc(s.label) + "</dd></div>";
      }).join("");
    },
    contents: function (d) {
      return d.contents.map(function (c) {
        return '<article class="feature feature--' + esc(c.id) + '" id="' + esc(c.id) + '">' +
          '<div class="feature-media"><img src="' + esc(c.image) + '" alt="' + esc(c.title) + '" loading="lazy" width="1400" height="933"><span class="feature-tag">' + esc(c.en) + '</span></div>' +
          '<div class="feature-body"><h3 class="feature-title">' + esc(c.title) + '</h3>' +
          '<p class="feature-catch">' + esc(c.catch) + '</p>' +
          '<p class="feature-text">' + esc(c.text) + '</p>' +
          '<p class="feature-list-title">' + esc(c.listTitle) + '</p>' +
          '<ul class="feature-list">' + c.list.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + '</ul>' +
          (c.note ? '<p class="feature-note">' + esc(c.note) + '</p>' : "") +
          ((c.infoButton && c.infoButton.url) || (c.button && c.button.url) ? '<div class="feature-btns">' +
            (c.infoButton && c.infoButton.url ? '<a class="btn btn-outline btn-lg" href="' + esc(c.infoButton.url) + '" target="_blank" rel="noopener">' + INSTA + esc(c.infoButton.label) + '</a>' : "") +
            (c.button && c.button.url ? '<a class="btn btn-lime btn-lg" href="' + esc(c.button.url) + '" target="_blank" rel="noopener">' + esc(c.button.label) + '</a>' : "") +
          '</div>' : "") +
          '</div></article>';
      }).join("");
    },
    extra: function (d) {
      if (!d.extra || !d.extra.title) return "";
      return '<h3>' + esc(d.extra.title) + '</h3><p>' + esc(d.extra.text) + '</p>' + (d.extra.status ? '<span class="badge">' + esc(d.extra.status) + '</span>' : "");
    },
    info: function (d) {
      return d.info.map(function (i) {
        var v = i.url ? '<a href="' + esc(i.url) + '" target="_blank" rel="noopener">' + esc(i.value) + '</a>' : esc(i.value);
        return "<div><dt>" + esc(i.label) + "</dt><dd>" + v + "</dd></div>";
      }).join("");
    },
    join: function (d) {
      return d.join.map(function (j) { return '<div class="join-item"><h4>' + esc(j.what) + '</h4><p>' + esc(j.how) + '</p></div>'; }).join("");
    },
    entryButton: function (d) {
      var booth = d.boothUrl ? '<a class="btn btn-lime btn-lg" href="' + esc(d.boothUrl) + '" target="_blank" rel="noopener">学生ブースに申し込む</a>' : "";
      if (d.entryFormUrl) return '<div class="join-btns"><a class="btn btn-lime btn-lg" href="' + esc(d.entryFormUrl) + '" target="_blank" rel="noopener">大学山岳杯にエントリーする</a>' + booth + '</div>';
      return '<span class="btn btn-lg btn-disabled">大学山岳杯エントリー：受付開始前</span><p>受付開始は <a href="' + esc(d.sns.instagram.url) + '" target="_blank" rel="noopener">' + esc(d.sns.instagram.id) + '</a> でお知らせします。</p>';
    },
    upcoming: function (d) {
      return d.upcoming.map(function (u) {
        return '<li' + (u.done ? ' class="is-done"' : "") + '><span class="road-when">' + esc(u.when) + (u.done ? '<em>開催済み</em>' : "") + '</span><h3>' + esc(u.title) + '</h3><p>' + esc(u.text) + '</p>' + (u.link ? '<a class="road-link" href="' + esc(u.link) + '">' + esc(u.linkLabel || "詳しく見る") + ' →</a>' : "") + '</li>';
      }).join("");
    },
    instagram: function (d) {
      var a = d.sns.instagram, b = d.sns.instagramSub;
      var html = '<a class="insta-btn insta-btn--main" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + INSTA + '<span><small>' + esc(a.label) + '</small><strong>' + esc(a.id) + '</strong></span></a>';
      [b, d.sns.instagramAos].forEach(function (x) {
        if (x) html += '<a class="insta-btn" href="' + esc(x.url) + '" target="_blank" rel="noopener">' + INSTA + '<span><small>' + esc(x.label) + '</small><strong>' + esc(x.id) + '</strong></span></a>';
      });
      if (d.sns.instagramEmbedPostUrl) {
        html += '<div class="insta-embed"><blockquote class="instagram-media" data-instgrm-permalink="' + esc(d.sns.instagramEmbedPostUrl) + '" data-instgrm-version="14" style="max-width:540px;width:100%"></blockquote></div>';
        var s = document.createElement("script"); s.async = true; s.src = "https://www.instagram.com/embed.js"; document.body.appendChild(s);
      }
      return html;
    },
    organizers: function (d) {
      return d.organizers.map(function (o) {
        return '<article class="org"><img src="' + esc(o.logo) + '" alt="' + esc(o.name) + ' ロゴ" width="76" height="76">' +
          '<div><p class="org-role">' + esc(o.role) + '</p><h3>' + esc(o.name) + '</h3><p class="org-text">' + esc(o.text) + '</p>' +
          (o.url ? '<a href="' + esc(o.url) + '" target="_blank" rel="noopener">公式アカウント →</a>' : "") + '</div></article>';
      }).join("");
    },
    supporters: function (d) {
      return (d.supporters || []).map(function (p) {
        var inner = (p.logo ? '<img src="' + esc(p.logo) + '" alt="' + (p.showName ? "" : esc(p.name)) + '">' : "") + (p.showName || !p.logo ? '<span class="partner-name">' + esc(p.name) + '</span>' : "");
        return '<li><a class="supporter" href="' + esc(p.url) + '" target="_blank" rel="noopener" aria-label="' + esc(p.name) + '（公式サイトへ）">' + inner + '</a></li>';
      }).join("");
    },
    partners: function (d) {
      return (d.partners || []).map(function (p) {
        var inner = p.logo ? '<img src="' + esc(p.logo) + '" alt="' + esc(p.name) + '">' : '<span class="partner-name">' + esc(p.name) + '</span>';
        return '<li><a href="' + esc(p.url) + '" target="_blank" rel="noopener" aria-label="' + esc(p.name) + '（公式サイトへ）">' + inner + '</a></li>';
      }).join("");
    },
    partnerValues: function (d) {
      return d.partner.values.map(function (v) { return '<article class="card"><h3>' + esc(v.title) + '</h3><p>' + esc(v.text) + '</p></article>'; }).join("");
    },
    partnerField: function (d) { return '<h2>' + esc(d.partner.field.title) + '</h2><p>' + esc(d.partner.field.text) + '</p>'; },
    newsLatest: function (d) { return newsItems(d.news.slice().sort(byDate).slice(0, 3)); },
    newsAll: function (d) { return newsItems(d.news.slice().sort(byDate)); },
    faq: function (d) {
      return d.faq.map(function (f) { return '<details><summary>' + esc(f.q) + '</summary><p class="faq-a">' + esc(f.a) + '</p></details>'; }).join("");
    },
    map: function (d) {
      return '<iframe title="会場地図：あがたの森公園" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + encodeURIComponent(d.access.mapQuery) + '&output=embed"></iframe>';
    },
    contact: function (d) {
      return d.contact.map(function (c) {
        return '<article class="contact"><p class="contact-label">' + esc(c.label) + '</p><p class="contact-org">' + esc(c.org) + '</p>' +
          '<a class="mail" href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' + (c.note ? '<p class="contact-note">' + esc(c.note) + '</p>' : "") + '</article>';
      }).join("");
    }
  };


  // ---------- 改行の調整 ----------
  // ・「。」「！」「？」のあとで改行する
  // ・site.json の文章に \n を書くと、そこで改行する
  // ・それ以外は BudouX で文節を判定し、「思いっき/り」のような単語の途中では改行しない
  var KANJI = /[一-鿿々]/;
  // 途中で改行させたくない言葉（必要に応じて追加）
  var KEEP = ["あがたの森公園", "オンライン交流会", "エントリー受付", "出展募集", "お問い合わせ", "まるごと", "使い込んだ", "気になる", "決まり次第", "支える側", "として", "ありがとうございました"];
  function phrases(text) {
    var p = window.budouxJa ? window.budouxJa.parse(text) : [text];
    // 区切り位置（文字の番号）を集める
    var cuts = [], pos = 0;
    p.forEach(function (seg, i) { if (i > 0) cuts.push(pos); pos += seg.length; });
    // 漢字どうしの間（「部|活」など）では区切らない
    cuts = cuts.filter(function (c) { return !(KANJI.test(text.charAt(c - 1)) && KANJI.test(text.charAt(c))); });
    // KEEP の言葉の途中では区切らない
    KEEP.forEach(function (w) {
      var i = text.indexOf(w);
      while (i >= 0) { var a = i, b = i + w.length; cuts = cuts.filter(function (c) { return c <= a || c >= b; }); i = text.indexOf(w, b); }
    });
    var out = [], prev = 0;
    cuts.forEach(function (c) { out.push(text.slice(prev, c)); prev = c; });
    out.push(text.slice(prev));
    return out;
  }
  function typesetNode(node) {
    var text = node.nodeValue;
    if (!/[぀-ヿ一-鿿]/.test(text) && text.indexOf("\n") < 0) return;
    var frag = document.createDocumentFragment();
    // 文末（。！？）のあとに続きがあれば改行。直後の空白は消す
    var parts = text.replace(/([。！？])[ 　]*(?=[^」』）)\]。、！？\s])/g, "$1\n").split("\n");
    parts.forEach(function (part, i) {
      if (i > 0) frag.appendChild(document.createElement("br"));
      phrases(part).forEach(function (ph, j) {
        if (j > 0) frag.appendChild(document.createElement("wbr"));
        frag.appendChild(document.createTextNode(ph));
      });
    });
    node.parentNode.replaceChild(frag, node);
  }
  function typeset(root) {
    var targets = root.querySelectorAll("main h1, main h2, main h3, main h4, main p, main li, main dd, main summary, main .btn, .site-footer p");
    targets.forEach(function (el) {
      if (el.closest(".ticker") || el.dataset.typeset) return;
      el.dataset.typeset = "1";
      el.classList.add("bx");
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), nodes = [], n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(typesetNode);
    });
  }

  function byDate(a, b) { return String(b.date).localeCompare(String(a.date)); }
  function newsItems(list) {
    if (!list.length) return "<li>現在お知らせはありません。</li>";
    return list.map(function (n) {
      var t = n.link ? '<a href="' + esc(n.link) + '">' + esc(n.title) + "</a>" : esc(n.title);
      return '<li><time class="news-date" datetime="' + esc(n.date) + '">' + esc(String(n.date).replace(/-/g, ".")) + '</time><span class="news-title">' + t + "</span>" +
        (n.text ? '<p class="news-text">' + esc(n.text) + "</p>" : "") + "</li>";
    }).join("");
  }

  function apply(d) {
    document.querySelectorAll("[data-bind]").forEach(function (el) {
      var v = get(d, el.getAttribute("data-bind"));
      if (v != null && v !== "") el.textContent = v;
    });
    document.querySelectorAll("[data-lines]").forEach(function (el) {
      var v = get(d, el.getAttribute("data-lines"));
      if (Array.isArray(v)) el.innerHTML = v.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
    });
    document.querySelectorAll("[data-src-bind]").forEach(function (el) {
      var v = get(d, el.getAttribute("data-src-bind")); if (v) el.src = v;
    });
    document.querySelectorAll("[data-href]").forEach(function (el) {
      var v = get(d, el.getAttribute("data-href")); if (v) el.href = v;
    });
    document.querySelectorAll("[data-render]").forEach(function (el) {
      var fn = R[el.getAttribute("data-render")];
      if (fn) { try { el.innerHTML = fn(d); } catch (e) { console.error("render error:", el.getAttribute("data-render"), e); } }
    });
    countdown(d.event && d.event.date);
  }

  // 開催までのカウントダウン（日本時間）
  function countdown(iso) {
    var el = document.querySelector("[data-countdown]");
    if (!el || !iso) return;
    var start = new Date(iso + "T10:00:00+09:00"), end = new Date(iso + "T16:00:00+09:00"), now = new Date();
    if (now < start) {
      var days = Math.ceil((start - now) / 86400000);
      el.innerHTML = "開催まで あと<b>" + days + "</b>日";
    } else if (now <= end) { el.textContent = "ただいま開催中！"; }
    else { el.textContent = "ご来場ありがとうございました"; }
  }

  // ヘッダー：ヒーローを過ぎたら白背景に
  function initHeader() {
    var h = document.querySelector(".site-header");
    var hero = document.querySelector(".hero");
    if (!h || !hero || !("IntersectionObserver" in window)) { if (h) h.classList.add("is-solid"); return; }
    new IntersectionObserver(function (e) { h.classList.toggle("is-solid", !e[0].isIntersecting); }, { rootMargin: "-64px 0px 0px 0px" }).observe(hero);
  }
  // スマホ下部ボタン：ヒーローのボタンが見えている間は隠す
  function initMobileCta() {
    var cta = document.querySelector(".mobile-cta"), heroCta = document.querySelector(".hero-cta");
    if (!cta || !heroCta || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (e) { cta.classList.toggle("is-hidden", e[0].isIntersecting); }).observe(heroCta);
  }
  function initNav() {
    var btn = document.querySelector(".nav-toggle"), nav = document.getElementById("site-nav");
    if (!btn || !nav) return;
    var set = function (open) {
      btn.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open); document.body.style.overflow = open ? "hidden" : "";
    };
    btn.addEventListener("click", function () { set(btn.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNav(); initHeader(); initMobileCta();
    fetch("data/site.json", { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(apply)
      .catch(function (e) { console.error("site.json の読み込みに失敗しました。JSONの書式（カンマ・引用符）を確認してください。", e); })
      .then(function () { typeset(document); });
  });
})();
