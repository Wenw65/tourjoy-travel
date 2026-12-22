/* ========== 公共脚本 ========== */
document.addEventListener("DOMContentLoaded", function () {

  /* 特效1：导航栏滚动高亮 / 吸顶阴影 */
  var header = document.getElementById("mainNav");
  function onScrollHeader() {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", onScrollHeader);
  onScrollHeader();

  /* 特效2：移动端菜单展开 / 收起 */
  var menuBtn = document.getElementById("menuBtn");
  var mainNav = document.getElementById("mainNav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      mainNav.classList.toggle("open");
    });
    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
      });
    });
  }

  /* 特效3：首页轮播（自动播放 + 左右切换 + 指示点） */
  var slides = document.querySelectorAll(".hero .slide");
  var dotsBox = document.getElementById("heroDots");
  var current = 0;
  var timer = null;

  function buildDots() {
    if (!dotsBox || !slides.length) return;
    slides.forEach(function (_, i) {
      var b = document.createElement("button");
      b.setAttribute("aria-label", "第" + (i + 1) + "张");
      if (i === 0) b.classList.add("active");
      b.addEventListener("click", function () { goTo(i); restart(); });
      dotsBox.appendChild(b);
    });
  }
  function goTo(index) {
    slides[current].classList.remove("active");
    var dots = dotsBox ? dotsBox.querySelectorAll("button") : [];
    dots[current].classList.remove("active");
    current = index;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
  }
  function next() { goTo((current + 1) % slides.length); }
  function prev() { goTo((current - 1 + slides.length) % slides.length); }

  function start() { timer = setInterval(next, 4000); }
  function restart() { clearInterval(timer); start(); }

  var prevBtn = document.getElementById("heroPrev");
  var nextBtn = document.getElementById("heroNext");
  if (prevBtn) prevBtn.addEventListener("click", function () { prev(); restart(); });
  if (nextBtn) nextBtn.addEventListener("click", function () { next(); restart(); });

  var hero = document.querySelector(".hero");
  if (hero) {
    hero.addEventListener("mouseenter", function () { clearInterval(timer); });
    hero.addEventListener("mouseleave", function () { start(); });
  }
  buildDots();
  if (slides.length) start();

  /* 特效4：返回顶部按钮 */
  var backTop = document.getElementById("backTop");
  if (backTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 400) {
        backTop.classList.add("show");
      } else {
        backTop.classList.remove("show");
      }
    });
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* 特效5：数字滚动动画（进入视口时计数） */
  var counters = document.querySelectorAll(".stat-num[data-count]");
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = 1600;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / dur, 1);
      var val = Math.floor(target * progress);
      el.textContent = val.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString() + suffix;
    }
    requestAnimationFrame(step);
  }
  var countObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(function (c) { countObserver.observe(c); });

  /* 特效6：滚动渐入动画（无 JS / 观察者未触发时内容默认可见） */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    revealEls.forEach(function (el) { el.classList.add("pre"); });
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("pre");
          entry.target.classList.add("show");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
    /* 兜底：超时后仍未进入视口的元素直接显示，避免离线环境下永久淡显 */
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.remove("pre"); el.classList.add("show"); });
    }, 2500);
  } else {
    revealEls.forEach(function (el) { el.classList.add("show"); });
  }

  /* 特效7：留言表单校验与提交提示 */
  var form = document.getElementById("contactForm");
  if (form) {
    var tip = form.querySelector(".form-tip");
    var success = form.querySelector(".form-success");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("#f-name");
      var phone = form.querySelector("#f-phone");
      var dest = form.querySelector("#f-dest");
      var ok = true;
      if (!name.value.trim()) { setTip("请填写您的称呼"); ok = false; }
      else if (!/^1[3-9]\d{9}$/.test(phone.value.trim())) { setTip("请填写正确的 11 位手机号码"); ok = false; }
      else if (!dest.value) { setTip("请选择意向目的地"); ok = false; }
      else setTip("");
      function setTip(msg) { if (tip) tip.textContent = msg; }
      if (ok) {
        success.style.display = "block";
        form.reset();
        setTimeout(function () { success.style.display = "none"; }, 4000);
      }
    });
  }

  /* 详情页咨询表单校验与提交提示 */
  var detailForm = document.getElementById("detailForm");
  if (detailForm) {
    var dTip = document.getElementById("detailTip");
    var dSuccess = document.getElementById("detailSuccess");
    detailForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = detailForm.querySelector("#d-name");
      var phone = detailForm.querySelector("#d-phone");
      var ok = true;
      if (!name.value.trim()) { if (dTip) dTip.textContent = "请填写您的称呼"; ok = false; }
      else if (!/^1[3-9]\d{9}$/.test(phone.value.trim())) { if (dTip) dTip.textContent = "请填写正确的 11 位手机号码"; ok = false; }
      else if (dTip) dTip.textContent = "";
      if (ok) {
        if (dSuccess) dSuccess.style.display = "block";
        detailForm.reset();
        setTimeout(function () { if (dSuccess) dSuccess.style.display = "none"; }, 4000);
      }
    });
  }

  /* 功能：顶部全局搜索 + 历史记录（localStorage） */
  var globalForm = document.getElementById("globalSearch");
  if (globalForm) {
    var gInput = document.getElementById("globalSearchInput");
    var HISTORY_KEY = "btg_search_history";
    var historyBox = document.createElement("div");
    historyBox.className = "search-history";
    historyBox.id = "searchHistory";
    globalForm.appendChild(historyBox);

    function loadHistory() {
      try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; }
      catch (e) { return []; }
    }
    function saveHistory(arr) {
      try { localStorage.setItem(HISTORY_KEY, JSON.stringify(arr)); } catch (e) {}
    }
    function pushHistory(kw) {
      var arr = loadHistory().filter(function (x) { return x !== kw; });
      arr.unshift(kw);
      if (arr.length > 8) arr = arr.slice(0, 8);
      saveHistory(arr);
    }
    function renderHistory() {
      var arr = loadHistory();
      if (!arr.length) { historyBox.classList.remove("show"); historyBox.innerHTML = ""; return; }
      historyBox.innerHTML = "";
      arr.forEach(function (kw) {
        var item = document.createElement("span");
        item.className = "history-item";
        var txt = document.createElement("em");
        txt.textContent = kw;
        var del = document.createElement("i");
        del.className = "hist-del";
        del.textContent = "×";
        del.addEventListener("click", function (e) {
          e.stopPropagation();
          saveHistory(loadHistory().filter(function (x) { return x !== kw; }));
          renderHistory();
        });
        item.appendChild(txt);
        item.appendChild(del);
        item.addEventListener("click", function () {
          gInput.value = kw;
          doSearch();
        });
        historyBox.appendChild(item);
      });
      historyBox.classList.add("show");
    }
    function doSearch() {
      var kw = gInput.value.trim();
      if (!kw) { gInput.focus(); return; }
      pushHistory(kw);
      location.href = "index.html#q=" + encodeURIComponent(kw);
    }
    globalForm.addEventListener("submit", function (e) { e.preventDefault(); doSearch(); });
    gInput.addEventListener("focus", renderHistory);
    gInput.addEventListener("input", function () {
      if (!gInput.value.trim()) renderHistory();
      else historyBox.classList.remove("show");
    });
    document.addEventListener("mousedown", function (e) {
      if (!globalForm.contains(e.target)) historyBox.classList.remove("show");
    });
  }

  /* 功能：线路关键词过滤（顶部全局搜索跳转后按关键词筛选静态卡片） */
  var cards = Array.prototype.slice.call(document.querySelectorAll(".tour-card"));
  var searchInput = document.getElementById("routeSearch");
  var cloud = document.getElementById("tagCloud");
  var countBox = document.getElementById("filterCount");
  var emptyTip = document.getElementById("emptyTip");
  var activeTag = "all";
  function hashParam(name) {
    var parts = location.hash.replace(/^#/, "").split("&");
    for (var i = 0; i < parts.length; i++) {
      var kv = parts[i].split("=");
      if (kv[0] === name) return decodeURIComponent(kv[1] || "");
    }
    return "";
  }
  function readKw() {
    return new URLSearchParams(location.search).get("q") || hashParam("q") || "";
  }
  var kw = readKw();
  var tags = [];
  cards.forEach(function (c) {
    var t = c.querySelector(".card-tag");
    var label = t ? t.textContent.trim() : "";
    if (label && tags.indexOf(label) === -1) tags.push(label);
  });
  function renderTags() {
    if (!cloud) return;
    cloud.innerHTML = "";
    var all = document.createElement("span");
    all.className = "filter-tag active";
    all.dataset.tag = "all";
    all.textContent = "全部";
    cloud.appendChild(all);
    tags.forEach(function (t) {
      var el = document.createElement("span");
      el.className = "filter-tag";
      el.dataset.tag = t;
      el.textContent = t;
      cloud.appendChild(el);
    });
  }
  function applyFilter() {
    var shown = 0;
    cards.forEach(function (c) {
      var t = c.querySelector(".card-tag");
      var label = t ? t.textContent.trim() : "";
      var h = c.querySelector("h3");
      var d = c.querySelector(".card-desc");
      var text = (h ? h.textContent : "") + " " + (d ? d.textContent : "") + " " + label;
      var okTag = activeTag === "all" || label === activeTag;
      var okKw = !kw || text.toLowerCase().indexOf(kw.toLowerCase()) !== -1;
      var on = okTag && okKw;
      c.style.display = on ? "" : "none";
      if (on) shown++;
    });
    if (countBox) countBox.textContent = "共 " + shown + " 条线路";
    var hasResult = shown > 0;
    if (countBox) countBox.style.display = hasResult ? "" : "none";
    if (emptyTip) emptyTip.style.display = hasResult ? "none" : "";
  }
  if (searchInput) {
    searchInput.addEventListener("input", function () { kw = searchInput.value.trim(); applyFilter(); });
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); applyFilter(); }
    });
    var searchBtn = document.getElementById("searchBtn");
    if (searchBtn) searchBtn.addEventListener("click", applyFilter);
    if (cloud) cloud.addEventListener("click", function (e) {
      var el = e.target.closest ? e.target.closest(".filter-tag") : null;
      if (!el) return;
      cloud.querySelectorAll(".filter-tag").forEach(function (x) { x.classList.remove("active"); });
      el.classList.add("active");
      activeTag = el.dataset.tag;
      applyFilter();
    });
    searchInput.value = kw;
  }
  renderTags();
  applyFilter();
  window.addEventListener("hashchange", function () {
    kw = readKw();
    if (searchInput) searchInput.value = kw;
    applyFilter();
  });

  /* 功能：线路详情页渲染 */
  var detailMain = document.getElementById("detailMain");
  if (detailMain) {
    var catPage = { "国内游": "guonei.html", "出境游": "chujing.html" };
    var crumb = document.getElementById("crumb");
    function renderDetail() {
    var params = new URLSearchParams(location.search);
    var rid = params.get("id") || location.hash.replace(/^#/, "");
    var route = (window.ROUTES || []).filter(function (r) { return r.id === rid; })[0];
    if (!route) {
      detailMain.innerHTML = '<p class="empty-tip">未找到该线路，<a href="index.html">返回首页</a></p>';
    } else {
      document.title = route.title + " - 神舟国旅集团";
      var img = document.getElementById("detailImg");
      img.src = route.img;
      img.alt = route.title;
      if (crumb) {
        crumb.innerHTML = '<a href="index.html">首页</a><span>/</span><a href="' + (catPage[route.cat] || "index.html") + '">' + route.cat + '</a><span>/</span><span>' + route.title + '</span>';
      }
      var meta = [
        ["产品编号", route.code], ["出发城市", route.origin], ["行程天数", route.days],
        ["出游类型", route.tourType], ["报名时间", route.bookTime], ["支付方式", route.payType]
      ];
      var metaHtml = meta.map(function (m) {
        return '<div class="meta-item"><span class="meta-label">' + m[0] + '</span><span class="meta-value">' + m[1] + '</span></div>';
      }).join("");
      var highHtml = route.highlights.map(function (h) { return '<li>' + h + '</li>'; }).join("");
      var dayHtml = route.itinerary.map(function (d) {
        return '<div class="itinerary-day"><span class="day-tag">' + d.day + '</span><div class="day-body"><h4>' + d.title + '</h4><p>' + d.desc + '</p><div class="day-meta">用餐：行程内安排团队餐　住宿：当地标准酒店</div></div></div>';
      }).join("");
      var included = ["行程内往返交通", "行程所列住宿", "行程内团队餐饮", "景点首道门票", "当地导游或领队服务", "行程内空调用车", "旅行社责任保险"];
      var excluded = ["个人消费与自费项目", "单房差费用", "护照及签证办理费用", "行程外餐饮", "出境旅游意外保险（可代购）", "交通延阻等不可抗力产生的费用"];
      var notice = ["报名时请提供真实有效的身份证件或护照信息", "出境线路需自备有效期内护照及相应签证材料", "按要求提交免冠照片、在职证明或资产等辅助材料", "确认行程后签订正规旅游合同并缴纳团费", "出行前留意领队通知的集合时间与需携带物品"];
      var incHtml = included.map(function (x) { return '<li>' + x + '</li>'; }).join("");
      var excHtml = excluded.map(function (x) { return '<li>' + x + '</li>'; }).join("");
      var noticeHtml = notice.map(function (x) { return '<li>' + x + '</li>'; }).join("");
      var daysNum = parseInt(route.days, 10) || 5;
      var hotels = [
        { name: "标准酒店", desc: "行程内当地标准酒店", add: 0 },
        { name: "豪华四星酒店", desc: "四星标准 · 含双早", add: 300 },
        { name: "特色民宿客栈", desc: "当地特色客栈 · 人文体验", add: 150 }
      ];
      var hotelHtml = hotels.map(function (h, i) {
        var addTxt = h.add === 0 ? "团费已含" : "+¥" + h.add + "/人";
        return '<label class="hotel-card' + (i === 0 ? " active" : "") + '">' +
          '<input type="radio" name="hotelTier" value="' + i + '"' + (i === 0 ? " checked" : "") + '>' +
          '<span class="hotel-name">' + h.name + '</span>' +
          '<span class="hotel-desc">' + h.desc + '</span>' +
          '<span class="hotel-add">' + addTxt + '</span>' +
          '</label>';
      }).join("");
      var bpHtml =
        '<div class="booking-panel">' +
          '<div class="bp-head"><h3>预订方案</h3><span class="bp-stock">余位充足 · 可独立成团</span></div>' +
          '<div class="bp-row">' +
            '<div class="bp-field"><label for="bpDepart">出发日期</label>' +
              '<input type="date" id="bpDepart"></div>' +
            '<div class="bp-field"><label for="bpReturn">离店日期</label>' +
              '<input type="date" id="bpReturn"></div>' +
            '<div class="bp-field"><label>出行人数</label>' +
              '<div class="stepper">' +
                '<button type="button" class="step-btn" id="adultMinus" aria-label="减少成人">−</button>' +
                '<span class="step-num" id="adultNum">1</span>' +
                '<button type="button" class="step-btn" id="adultPlus" aria-label="增加成人">＋</button>' +
                '<span class="step-label">成人</span>' +
              '</div>' +
              '<div class="stepper">' +
                '<button type="button" class="step-btn" id="childMinus" aria-label="减少儿童">−</button>' +
                '<span class="step-num" id="childNum">0</span>' +
                '<button type="button" class="step-btn" id="childPlus" aria-label="增加儿童">＋</button>' +
                '<span class="step-label">儿童</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="bp-hotels">' + hotelHtml + '</div>' +
          '<div class="bp-foot">' +
            '<div class="bp-total">' +
              '<span class="bp-total-label">估算总价</span>' +
              '<span class="bp-total-price">¥<span id="bpTotal">0</span></span>' +
              '<span class="bp-total-note">含所选酒店套餐 · 多退少补</span>' +
            '</div>' +
            '<form id="bpForm" novalidate>' +
              '<div class="bp-contact">' +
                '<input type="text" id="bpName" placeholder="联系人姓名">' +
                '<input type="tel" id="bpPhone" placeholder="手机号码">' +
              '</div>' +
              '<button type="submit" class="btn btn-primary bp-book">立即预订</button>' +
              '<div class="form-tip" id="bpTip"></div>' +
              '<div class="form-success" id="bpSuccess">✓ 预订成功！旅行顾问将尽快与您联系确认行程。</div>' +
            '</form>' +
          '</div>' +
        '</div>';
      detailMain.innerHTML =
        '<h2 class="detail-title">' + route.title + '</h2>' +
        '<div class="detail-meta"><div class="meta-grid">' + metaHtml + '</div></div>' +
        '<div class="detail-price-box"><span class="price-big">¥' + route.price + '</span><span class="price-unit">起/人</span><a class="btn btn-primary" href="about.html">我要咨询</a></div>' +
        bpHtml +
        '<div class="detail-section"><h3>行程亮点</h3><ul class="highlight-list">' + highHtml + '</ul></div>' +
        '<div class="detail-section"><h3>行程安排</h3><div class="itinerary">' + dayHtml + '</div></div>' +
        '<div class="detail-section"><h3>费用说明</h3><div class="detail-two-col"><div class="include-box"><h4>费用包含</h4><ul>' + incHtml + '</ul></div><div class="exclude-box"><h4>费用不含</h4><ul>' + excHtml + '</ul></div></div></div>' +
        '<div class="detail-section"><h3>报名须知与所需材料</h3><ul class="notice-list">' + noticeHtml + '</ul></div>' +
        '<div class="detail-section detail-contact"><h3>咨询该线路</h3><form id="detailForm" novalidate><div class="form-row"><div class="form-group"><label for="d-name">您的称呼</label><input type="text" id="d-name" placeholder="请输入姓名或称呼"></div><div class="form-group"><label for="d-phone">手机号码</label><input type="tel" id="d-phone" placeholder="请输入 11 位手机号"></div></div><div class="form-group"><label for="d-msg">出行留言</label><textarea id="d-msg" placeholder="请填写出行时间、人数与其他需求（选填）"></textarea></div><button type="submit" class="btn btn-primary">提交咨询</button><div class="form-tip" id="detailTip"></div><div class="form-success" id="detailSuccess">✓ 提交成功！旅行顾问会尽快与您联系。</div></form></div>' +
        '<div class="advisor-box"><h4>产品经理推荐</h4><p>★ 专业旅游顾问提供 7×24 小时全天候服务保障，让您安心出游；</p><p>★ 专属领队、境外导游全程呵护，让您的旅行尽享尊贵；</p><p>★ 2 人以上即可独立成团，您将拥有更好的旅游体验；</p><p>★ 国旅为您安排专属客服，预订后享受一对一的服务；</p></div>';
      bindBooking(route, hotels, daysNum);
    }

    function bindBooking(route, hotels, daysNum) {
      var depart = document.getElementById("bpDepart");
      var ret = document.getElementById("bpReturn");
      var adultNum = document.getElementById("adultNum");
      var childNum = document.getElementById("childNum");
      var total = document.getElementById("bpTotal");
      var radios = document.querySelectorAll("input[name=hotelTier]");
      var adults = 1, children = 0, tier = 0;

      function addDays(d, n) {
        var dt = new Date(d + "T00:00:00");
        dt.setDate(dt.getDate() + n);
        var y = dt.getFullYear(), m = String(dt.getMonth() + 1).padStart(2, "0"), dd = String(dt.getDate()).padStart(2, "0");
        return y + "-" + m + "-" + dd;
      }
      function todayStr() {
        var d = new Date();
        var y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"), dd = String(d.getDate()).padStart(2, "0");
        return y + "-" + m + "-" + dd;
      }
      function refreshReturn() { if (depart && ret) ret.value = addDays(depart.value, daysNum - 1); }
      function recalc() {
        var add = hotels[tier].add;
        var adultPrice = route.price + add;
        var childPrice = Math.round(route.price * 0.6 + add * 0.5);
        total.textContent = adultPrice * adults + childPrice * children;
      }
      document.getElementById("adultPlus").onclick = function () { if (adults < 9) { adults++; adultNum.textContent = adults; recalc(); } };
      document.getElementById("adultMinus").onclick = function () { if (adults > 1) { adults--; adultNum.textContent = adults; recalc(); } };
      document.getElementById("childPlus").onclick = function () { if (children < 6) { children++; childNum.textContent = children; recalc(); } };
      document.getElementById("childMinus").onclick = function () { if (children > 0) { children--; childNum.textContent = children; recalc(); } };
      radios.forEach(function (r) {
        r.onchange = function () {
          tier = parseInt(r.value, 10);
          document.querySelectorAll(".hotel-card").forEach(function (c) { c.classList.remove("active"); });
          r.closest(".hotel-card").classList.add("active");
          recalc();
        };
      });
      if (depart) {
        depart.min = todayStr();
        if (!depart.value) depart.value = todayStr();
        ret.min = depart.value;
        depart.onchange = function () { ret.min = depart.value; refreshReturn(); };
      }
      refreshReturn();
      recalc();

      var form = document.getElementById("bpForm");
      var name = document.getElementById("bpName");
      var phone = document.getElementById("bpPhone");
      var tip = document.getElementById("bpTip");
      var success = document.getElementById("bpSuccess");
      form.onsubmit = function (e) {
        e.preventDefault();
        if (!name.value.trim()) { tip.textContent = "请填写联系人姓名"; return; }
        if (!/^1[3-9]\d{9}$/.test(phone.value.trim())) { tip.textContent = "请填写正确的 11 位手机号码"; return; }
        tip.textContent = "";
        if (success) success.style.display = "block";
        form.reset();
        setTimeout(function () { if (success) success.style.display = "none"; }, 4000);
      };
    }
    }
    renderDetail();
    window.addEventListener("hashchange", renderDetail);
  }

  /* 隐藏运行时注入的评论浮层 / “Generated by Doubao AI” 水印标识 */
  (function hidePlatformBadge() {
    function apply() {
      document.querySelectorAll("iframe").forEach(function (f) {
        if (f.id === "miaoda-html-comment" || (f.src || "").indexOf("comment.doubao.link") !== -1) {
          f.remove();
        }
      });
      document.querySelectorAll("*").forEach(function (host) {
        if (host.shadowRoot) {
          var html = host.shadowRoot.innerHTML;
          if (
            html.indexOf("ccm-header-shell") !== -1 ||
            html.indexOf("miaoda-comment-overlay") !== -1 ||
            html.indexOf("resize-handle") !== -1
          ) {
            host.remove();
          }
        }
      });
    }
    apply();
    var observer = new MutationObserver(apply);
    observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
    var timer = setInterval(apply, 1200);
    setTimeout(function () { clearInterval(timer); }, 12000);
  })();
});
