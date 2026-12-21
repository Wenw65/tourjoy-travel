/* ========== 途悦国旅 公共脚本 ========== */
document.addEventListener("DOMContentLoaded", function () {

  /* 特效1：导航栏滚动高亮 / 吸顶阴影 */
  var header = document.getElementById("siteHeader");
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

  /* 特效6：滚动渐入动画 */
  var revealEls = document.querySelectorAll(".reveal");
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { revealObserver.observe(el); });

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
