(function () {
  var nodes = [].slice.call(document.querySelectorAll("[data-i18n]"));
  var T = { en: {}, ur: I18N.ur, ar: I18N.ar };
  nodes.forEach(function (n) {
    T.en[n.getAttribute("data-i18n")] = n.innerHTML;
  });
  var DIR = { en: "ltr", ur: "rtl", ar: "rtl" };
  var TITLE = {
    en: "Madrasa Dar-ul-Quran le Ishaat al-Tawheed wal-Sunnah",
    ur: "مدرسہ دار القرآن لاشاعت التوحید والسنۃ",
    ar: "مدرسة دار القرآن لإشاعة التوحيد والسنة",
  };
  var msgKey = null;

  function setLang(l) {
    if (!T[l]) l = "en";
    document.documentElement.lang = l;
    document.documentElement.dir = DIR[l];
    document.title = TITLE[l];
    nodes.forEach(function (n) {
      var v = T[l][n.getAttribute("data-i18n")];
      if (v !== undefined) n.innerHTML = v;
    });
    [].forEach.call(document.querySelectorAll(".lang button"), function (b) {
      b.setAttribute(
        "aria-pressed",
        b.getAttribute("data-l") === l ? "true" : "false",
      );
    });
    if (msgKey) showMsg(msgKey);
    try {
      localStorage.setItem("madrasa-lang", l);
    } catch (e) {}
  }

  var views = [
    "home",
    "about",
    "programs",
    "admissions",
    "faculty",
    "gallery",
    "contact",
  ];
  function route() {
    var h = (location.hash || "#home").slice(1);
    if (views.indexOf(h) < 0) h = "home";
    views.forEach(function (v) {
      document.getElementById(v).classList.toggle("on", v === h);
    });
    [].forEach.call(document.querySelectorAll("nav a"), function (a) {
      if (a.getAttribute("href") === "#" + h)
        a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
  }

  function showMsg(key) {
    msgKey = key;
    var l = document.documentElement.lang;
    document.getElementById("ok").textContent = T[l][key];
  }

  document.getElementById("send").addEventListener("click", function () {
    var n = document.getElementById("fn").value.trim();
    var p = document.getElementById("fp").value.trim();
    showMsg(n && p ? "fl_ok" : "fl_err");
  });
  [].forEach.call(document.querySelectorAll(".lang button"), function (b) {
    b.addEventListener("click", function () {
      setLang(b.getAttribute("data-l"));
    });
  });
  window.addEventListener("hashchange", route);

  var root = document.documentElement;
  document.getElementById("theme").addEventListener("click", function () {
    var t = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", t);
    try {
      localStorage.setItem("madrasa-theme", t);
    } catch (e) {}
  });

  var menu = document.getElementById("menu"),
    nav = document.getElementById("nav");
  menu.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    }
  });

  var saved = "en";
  try {
    saved = localStorage.getItem("madrasa-lang") || "en";
  } catch (e) {}
  setLang(saved);
  route();
})();
