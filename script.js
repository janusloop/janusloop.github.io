(function () {
  'use strict';

  var TITLES = {
    en: 'JanusLoop — Decode the Past. Generate the Future.',
    zh: 'JanusLoop — 洞悉来路，闭环启未来。'
  };
  var DESCRIPTIONS = {
    en: 'JanusLoop is the first closed-loop platform that bridges legacy enterprise systems and AI-native management. Look back to deconstruct, look forward to generate, close the loop to evolve.',
    zh: 'JanusLoop 是首个打通企业存量系统与 AI 原生管理的闭环平台：向后看解构现有系统，向前看生成 AI 原生管理系统，成闭环持续进化。'
  };

  var langButtons = document.querySelectorAll('[data-lang]');
  var i18nEls = document.querySelectorAll('[data-en]');
  var metaDesc = document.getElementById('meta-desc');

  function setLang(lang) {
    if (lang !== 'zh') lang = 'en';

    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = TITLES[lang];
    if (metaDesc) metaDesc.setAttribute('content', DESCRIPTIONS[lang]);

    i18nEls.forEach(function (el) {
      var val = el.getAttribute('data-' + lang);
      if (val !== null) el.innerHTML = val;
    });

    langButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try { localStorage.setItem('janusloop-lang', lang); } catch (e) { /* ignore */ }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLang(btn.getAttribute('data-lang'));
    });
  });

  var saved = null;
  try { saved = localStorage.getItem('janusloop-lang'); } catch (e) { /* ignore */ }
  setLang(saved === 'zh' ? 'zh' : 'en');

  // Nav shadow on scroll
  var nav = document.getElementById('nav');
  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll reveal
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }
})();
