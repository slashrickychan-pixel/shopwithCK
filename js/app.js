/*
 * Shop with CK — app logic (no build step, no dependencies).
 * Routes (hash-based, works on any static host and when opened as a file):
 *   #/                    home: banner + all products
 *   #/category/<id>       catalogue filtered by category (all | makeup | skincare)
 *   #/product/<id>        product detail
 *   #/info                how to order / store policies
 */
(function () {
  "use strict";

  var CONFIG = window.SITE_CONFIG || {};
  var PRODUCTS = window.PRODUCTS || [];
  var CATEGORIES = window.CATEGORIES || [];
  var main = document.getElementById("main");

  var IG_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/>' +
    '<circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" class="dot"/></svg>';

  // ---------- helpers ----------
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function money(n) {
    return (CONFIG.currency || "HK$") + Number(n).toLocaleString("en-HK");
  }
  function priceRange(p) {
    var prices = p.variants.map(function (v) { return v.price; });
    var min = Math.min.apply(null, prices);
    var max = Math.max.apply(null, prices);
    return min === max ? money(min) : money(min) + " 起";
  }
  function sizeSummary(p) {
    if (p.variants.length === 1) return p.variants[0].label;
    return p.variants.length + " 款選擇";
  }
  function categoryLabel(id) {
    var c = CATEGORIES.find(function (c) { return c.id === id; });
    return c ? c.label : "";
  }
  function igUsername() {
    return String(CONFIG.instagramUsername || "").trim().replace(/^@/, "");
  }
  function igUrl() {
    var u = igUsername();
    return u ? "https://www.instagram.com/" + encodeURIComponent(u) + "/" : "";
  }

  var toastTimer;
  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  // Instagram button markup. When no username is configured the button is
  // visibly disabled and labelled so the preview never links to a wrong account.
  function igButton(label, extraClass) {
    var url = igUrl();
    if (!url) {
      return '<a class="btn ' + (extraClass || "") + '" href="#" data-ig-missing aria-disabled="true">' +
        IG_ICON + "Instagram 尚未設定</a>";
    }
    return '<a class="btn ' + (extraClass || "") + '" href="' + esc(url) +
      '" target="_blank" rel="noopener">' + IG_ICON + esc(label) + "</a>";
  }


  // Configure a public Stripe Payment Link on each real product variant.
  // Never put Stripe secret keys in this static website.
  function stockNotice(p) {
    return p.availability === "in_stock" ? "有現貨 · 只限順豐到付，運費由客人承擔。" :
      "預訂貨品 · " + CONFIG.preorderDeadline + " 截單 · 預計 " + CONFIG.expectedArrival + " 到港（年份待確認）。只限順豐到付。";
  }

  function paymentPanel(p, selected) {
    var link = String(p.variants[selected].stripePaymentLink || "");
    var ready = CONFIG.stripeEnabled === true && !!CONFIG.preorderYear && !p.sample && /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_]+$/.test(link);
    return '<section class="desc" aria-label="訂購及付款"><h2>訂購及付款</h2>' +
      '<p>' + esc(stockNotice(p)) + '</p>' +
      '<p>只限順豐到付，運費由客人承擔。訂購須付全數；如缺貨，全數退回該件缺貨貨品的款項。</p>' +
      (ready ? '<a class="btn" href="' + esc(link) + '" target="_blank" rel="noopener">透過 Stripe 付款</a>' :
      '<button class="btn" type="button" disabled aria-disabled="true" style="opacity:.55;cursor:not-allowed">Stripe 付款尚未開放</button><p class="hint">暫未接受網上付款，請待付款功能開放。</p>') +
      '</section>';
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); }
      catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  // ---------- views ----------
  function productImageStyle(p) {
    return p.imagePosition ? ' style="object-fit:cover;object-position:' + esc(p.imagePosition) + '"' : "";
  }

  function productCard(p) {
    var badges = '<span class="badge">' + (p.availability === "in_stock" ? "有現貨" : "預訂") + '</span>';
    if (p.sample) badges += '<span class="badge badge-sample">示例</span>';
    if (p.isNew) badges += '<span class="badge">新品</span>';
    return (
      '<a class="card" href="#/product/' + esc(p.id) + '">' +
        '<div class="card-media">' +
          '<img src="' + esc(p.images[0]) + '"' + productImageStyle(p) + ' alt="' + esc(p.brand + " " + p.name) + '" loading="lazy" />' +
          (badges ? '<div class="badges">' + badges + "</div>" : "") +
        "</div>" +
        '<div class="card-body">' +
          '<span class="card-brand">' + esc(p.brand) + "</span>" +
          '<span class="card-name">' + esc(p.name) + "</span>" +
          '<span class="card-size">' + esc(p.englishName || "") + "</span>" +
          '<span class="card-size">' + esc(sizeSummary(p)) + "</span>" +
          '<span class="card-price">' + esc(priceRange(p)) + "</span>" +
        "</div>" +
      "</a>"
    );
  }

  function renderCatalogue(categoryId, withHero) {
    if (!CATEGORIES.some(function (c) { return c.id === categoryId; })) categoryId = "all";
    var list = PRODUCTS.filter(function (p) {
      return categoryId === "all" || p.category === categoryId;
    });

    var preorderNotice = '<aside class="preorder-notice"><strong>現貨及預訂貨品</strong><p>標示「有現貨」的產品不受預訂日期限制。以下日期只適用於預訂產品：</p><p>' + esc(CONFIG.preorderDeadline) + ' 截單 · 預計 ' + esc(CONFIG.expectedArrival) + ' 到港（年份待確認）</p><p>只限順豐到付 · 訂購須付全數 · 缺貨退回該件貨品全額</p></aside>';
    var hero = withHero
      ? '<section class="hero">' +
          '<p class="hero-eyebrow">BEAUTY SOURCING</p>' +
          "<h1>美妝護膚 · 代購服務</h1>" +
          "<p>為香港客人搜羅化妝品及護膚品。於網站挑選心水產品，提供現貨及預訂貨品，供應狀態以各產品頁標示為準，可透過 Instagram 查詢。Stripe 付款功能即將開放。</p>" +
          '<ol class="steps"><li>① 瀏覽產品</li><li>② 查看詳情</li><li>③ Stripe 付款（即將開放）</li></ol>' +
          '<a class="btn" href="#/category/all">瀏覽產品</a>' +
        "</section>"
      : "";

    var tabs = CATEGORIES.map(function (c) {
      return '<a href="#/category/' + c.id + '"' + (c.id === categoryId ? ' class="active" aria-current="page"' : "") +
        ">" + esc(c.label) + "</a>";
    }).join("");

    main.innerHTML =
      hero + preorderNotice +
      '<section class="container" id="catalogue">' +
        '<h2 class="section-title">' + esc(categoryLabel(categoryId)) +
          '<span class="count">(' + list.length + ")</span></h2>" +
        '<nav class="tabs" aria-label="產品分類">' + tabs + "</nav>" +
        (list.length
          ? '<div class="grid">' + list.map(productCard).join("") + "</div>"
          : '<p class="empty">此分類暫時未有產品。</p>') +
      "</section>";

    document.title = (withHero ? "" : categoryLabel(categoryId) + "｜") + CONFIG.brandName + "｜美妝護膚代購";
    setActiveNav(withHero ? "" : categoryId);
    setMobileBar("Instagram 私訊查詢");
  }

  function renderProduct(id) {
    var p = PRODUCTS.find(function (x) { return x.id === id; });
    if (!p) {
      main.innerHTML = '<div class="container"><p class="empty">找不到此產品。<br><a href="#/category/all">返回全部產品</a></p></div>';
      setActiveNav("");
      return;
    }
    var selected = 0;

    var thumbs = p.images.length > 1
      ? '<div class="thumbs">' + p.images.map(function (src, i) {
          return '<button type="button" data-img="' + i + '" aria-current="' + (i === 0) + '" aria-label="圖片 ' + (i + 1) + '">' +
            '<img src="' + esc(src) + '" alt="" /></button>';
        }).join("") + "</div>"
      : "";

    var variants = p.variants.map(function (v, i) {
      return '<button type="button" data-variant="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(v.label) + "</button>";
    }).join("");

    var desc = String(p.description || "").split("\n").map(function (line) {
      return "<p>" + esc(line) + "</p>";
    }).join("");

    var igNote = igUrl()
      ? ""
      : '<div class="ig-warning">預覽提示：Instagram 帳戶尚未設定，按鈕暫時不會開啟任何連結。</div>';

    main.innerHTML =
      '<div class="container">' +
        '<nav class="breadcrumb" aria-label="路徑"><a href="#/">主頁</a> / ' +
          '<a href="#/category/' + esc(p.category) + '">' + esc(categoryLabel(p.category)) + "</a> / " + esc(p.name) +
        "</nav>" +
        '<article class="detail">' +
          '<div class="gallery">' +
            '<div class="gallery-main"><img id="main-img" src="' + esc(p.images[0]) + '"' + productImageStyle(p) + ' alt="' + esc(p.brand + " " + p.name) + '" /></div>' +
            thumbs +
            (p.imageCaption ? '<p class="hint">' + esc(p.imageCaption) + "</p>" : "") +
          "</div>" +
          '<div class="detail-info">' +
            (p.sample ? '<p><span class="badge badge-sample">示例產品</span></p>' : "") +
            '<p class="detail-brand">' + esc(p.brand) + "</p>" +
            '<h1 class="detail-name">' + esc(p.name) + "</h1>" +
            '<p>' + esc(p.englishName || '') + '</p>' +
            '<p class="preorder-notice">' + esc(stockNotice(p)) + '</p>' +
            '<p class="detail-price" id="detail-price">' + esc(money(p.variants[0].price)) + "</p>" +
            '<p class="option-label">容量／款式：<span id="variant-label">' + esc(p.variants[0].label) + "</span></p>" +
            '<div class="variants" role="group" aria-label="容量／款式">' + variants + "</div>" +
            '<div id="payment-panel">' + paymentPanel(p, selected) + '</div>' +
            igNote +
            '<div class="actions">' +
              '<button type="button" class="btn btn-outline" id="copy-btn">複製產品資料</button>' +
              igButton("前往 Instagram 私訊") +
            "</div>" +
            '<p class="hint">建議先按「複製產品資料」，再到 Instagram 私訊貼上，方便我們確認你想訂購的產品。Instagram 不會自動填寫或發送訊息。</p>' +
            (p.whyIBuy ? '<section class="desc" aria-label="點解我想買"><h2>點解我想買</h2>' + String(p.whyIBuy).split("\n").map(function (line) { return "<p>" + esc(line) + "</p>"; }).join("") + "</section>" : "") +
            '<section class="desc"><h2>產品描述</h2>' + desc + "</section>" +
          "</div>" +
        "</article>" +
      "</div>";

    // gallery
    main.querySelectorAll("[data-img]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = Number(btn.getAttribute("data-img"));
        document.getElementById("main-img").src = p.images[i];
        main.querySelectorAll("[data-img]").forEach(function (b) {
          b.setAttribute("aria-current", String(b === btn));
        });
      });
    });

    // variants
    main.querySelectorAll("[data-variant]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selected = Number(btn.getAttribute("data-variant"));
        main.querySelectorAll("[data-variant]").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        document.getElementById("detail-price").textContent = money(p.variants[selected].price);
        document.getElementById("variant-label").textContent = p.variants[selected].label;
        document.getElementById("payment-panel").innerHTML = paymentPanel(p, selected);
      });
    });

    // copy product details
    document.getElementById("copy-btn").addEventListener("click", function () {
      var v = p.variants[selected];
      var lines = [
        "你好！我想查詢／訂購以下產品：",
        "品牌：" + p.brand,
        "產品：" + p.name,
        "容量／款式：" + v.label,
        "供應狀態：" + (p.availability === "in_stock" ? "有現貨" : "預訂"),
        "網站價錢：" + money(v.price),
      ];
      if (/^https?:/.test(location.protocol)) lines.push("產品連結：" + location.href);
      copyText(lines.join("\n")).then(
        function () { toast("已複製產品資料，可到 Instagram 私訊貼上"); },
        function () { toast("未能自動複製，請手動記下產品資料"); }
      );
    });

    document.title = p.name + "｜" + CONFIG.brandName;
    setActiveNav(p.category);
    setMobileBar("Instagram 私訊查詢此產品");
  }

  function renderInfo() {
    var tbc = '<p class="tbc">資料待店主確認後更新。</p>';
    var igLine = igUsername()
      ? '我們的 Instagram：<a href="' + esc(igUrl()) + '" target="_blank" rel="noopener">@' + esc(igUsername()) + "</a>"
      : '<span class="tbc">Instagram 帳戶尚未設定。</span>';

    main.innerHTML =
      '<div class="container info">' +
        '<h1 class="section-title">如何訂購</h1>' +
        "<h2>訂購流程</h2>" +
        "<ol>" +
          "<li>在網站瀏覽及挑選產品。</li>" +
          "<li>進入產品頁面，選擇容量／款式，並按「複製產品資料」。</li>" +
          "<li>按「前往 Instagram 私訊」開啟我們的 Instagram 帳戶。</li>" +
          "<li>發送私訊並貼上產品資料，我們會回覆確認詳情。</li>" +
        "</ol>" +
        "<p>" + igLine + "</p>" +
        "<p>網站價錢以港幣（HK$）顯示。付款將透過 Stripe 處理，目前尚未開放。</p>" +
        "<h2>送貨安排及運費</h2><p>只限順豐到付，運費由客人承擔。</p>" +
        "<h2>付款方式</h2><p>只限 Stripe，訂購須付全數。付款功能尚未開放，暫未接受網上付款。</p>" +
        "<h2>預訂及等候時間</h2><p>標示「有現貨」的產品毋須等候預訂團到港，寄出時間請查詢確認。以下日期只適用於預訂產品：今團2月20日截單，預計2月28日到港（年份待確認）；到港日期並非送達日期。</p>" +
        "<h2>退換及退款政策</h2><p>如個別貨品缺貨，將全數退回該件缺貨貨品的款項。</p><p>其他退換安排待店主確認。</p>" +
      "</div>";
    document.title = "如何訂購｜" + CONFIG.brandName;
    setActiveNav("info");
    setMobileBar("Instagram 私訊查詢");
  }

  // ---------- chrome ----------
  function setActiveNav(key) {
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      var on = a.getAttribute("data-nav") === key;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  function setMobileBar(label) {
    var bar = document.getElementById("mobile-ig-bar");
    bar.innerHTML = igButton(label) +
      (igUrl() ? "" : "<small>預覽：Instagram 帳戶尚未設定</small>");
  }

  function initChrome() {
    var name = CONFIG.brandName || "Shop with CK";
    document.getElementById("brand-link").textContent = name;
    document.getElementById("footer-brand").textContent = name;
    if (CONFIG.showPreviewNotice) document.getElementById("preview-notice").hidden = false;

    var headerIg = document.getElementById("header-ig");
    if (igUrl()) {
      headerIg.href = igUrl();
      headerIg.target = "_blank";
      headerIg.rel = "noopener";
    } else {
      headerIg.setAttribute("data-ig-missing", "");
      headerIg.title = "Instagram 尚未設定";
    }

    // Any Instagram button without a configured account shows a notice instead.
    document.addEventListener("click", function (e) {
      var el = e.target.closest("[data-ig-missing]");
      if (el) {
        e.preventDefault();
        toast("預覽版本：Instagram 帳戶尚未設定");
      }
    });
  }

  // ---------- router ----------
  function route() {
    var parts = (location.hash.replace(/^#\/?/, "") || "").split("/");
    if (parts[0] === "product" && parts[1]) {
      renderProduct(decodeURIComponent(parts[1]));
    } else if (parts[0] === "category") {
      renderCatalogue(parts[1] || "all", false);
    } else if (parts[0] === "info") {
      renderInfo();
    } else {
      renderCatalogue("all", true);
    }
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  initChrome();
  window.addEventListener("hashchange", route);
  route();
})();
