// 라이트/다크 전환. 처음 칠할 때 깜빡이지 않도록 저장된 값은 <head>의 짧은 스크립트가 먼저 적용한다.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function current() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function label() {
    btn.setAttribute('aria-label', current() === 'dark' ? '라이트 모드로 보기' : '다크 모드로 보기');
  }

  btn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    function apply() {
      root.setAttribute('data-theme', next);
      label();
    }
    try { localStorage.setItem('theme', next); } catch (e) {}
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // 빠르게 두 번 누르면 앞 전환이 취소되는데, 색은 이미 바뀌었으므로 취소 알림은 무시한다
      document.startViewTransition(apply).ready.catch(function () {});
    } else {
      apply();
    }
  });
  label();
})();

// 사례 본문 그림을 누르면 화면 위에 크게 띄운다. 닫기 버튼, ESC, 바깥 누르기, 뒤로 가기로 닫힌다.
(function () {
  var imgs = document.querySelectorAll('.prose img');
  if (!imgs.length || typeof HTMLDialogElement !== 'function') return;

  var dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.setAttribute('aria-label', '그림 크게 보기');
  dlg.innerHTML = '<button type="button" class="lightbox-close" aria-label="닫기">✕</button><img alt="">';
  document.body.appendChild(dlg);
  var big = dlg.querySelector('img');
  var pushed = false;

  function open(src, alt) {
    big.src = src;
    big.alt = alt || '';
    dlg.showModal();
    document.documentElement.classList.add('lightbox-open');
    history.pushState({ lightbox: true }, '');
    pushed = true;
  }
  function close() {
    if (dlg.open) dlg.close();
  }

  dlg.addEventListener('close', function () {
    document.documentElement.classList.remove('lightbox-open');
    if (pushed) { pushed = false; history.back(); }
  });
  window.addEventListener('popstate', function () {
    if (dlg.open) { pushed = false; dlg.close(); }
  });
  dlg.querySelector('.lightbox-close').addEventListener('click', close);
  // 그림 바깥(어두운 바탕)을 누르면 닫기
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target === big) close(); });

  imgs.forEach(function (img) {
    var link = img.closest('a');
    var target = link || img;
    target.classList.add('zoomable');
    target.addEventListener('click', function (e) {
      e.preventDefault();
      open(link ? link.href : (img.currentSrc || img.src), img.alt);
    });
  });
})();

// 맨 위로: 위쪽 메뉴는 화면에 붙어 있어서 그쪽 앵커로는 안 움직인다. 페이지 맨 위로 직접 올린다.
(function () {
  var link = document.getElementById('to-top');
  if (!link) return;
  link.addEventListener('click', function (e) {
    e.preventDefault();
    var smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  });
})();

// 기술 칩을 누르면 그 기술을 쓴 사례 링크를 같은 줄 아래에 보여 준다. 자바스크립트가 꺼져 있으면 보통 칩으로 남는다.
(function () {
  var links = document.getElementById('case-links');
  if (!links) return;

  document.querySelectorAll('.skills dd').forEach(function (dd, i) {
    var list = document.createElement('ul');
    list.className = 'chip-cases';
    list.id = 'chip-cases-' + i;
    var opened = null;

    dd.querySelectorAll('li[data-cases]').forEach(function (li) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip-btn';
      btn.textContent = li.textContent;
      btn.setAttribute('aria-expanded', 'false');
      li.textContent = '';
      li.className = 'chip-on';
      li.appendChild(btn);

      btn.addEventListener('click', function () {
        if (opened) {
          opened.setAttribute('aria-expanded', 'false');
          opened.removeAttribute('aria-controls');
        }
        list.remove();
        if (opened === btn) { opened = null; return; }
        opened = btn;
        list.textContent = '';
        li.getAttribute('data-cases').split(' ').forEach(function (slug) {
          list.appendChild(links.querySelector('[data-slug="' + slug + '"]').cloneNode(true));
        });
        dd.appendChild(list);
        btn.setAttribute('aria-expanded', 'true');
        btn.setAttribute('aria-controls', list.id);
      });
    });
  });
  document.querySelector('.skills-hint').hidden = false;
})();

// 위쪽 메뉴에 지금 보고 있는 구역을 표시한다.
(function () {
  if (!('IntersectionObserver' in window)) return;
  var byId = {};
  document.querySelectorAll('.topnav a').forEach(function (a) { byId[a.hash.slice(1)] = a; });
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var a = byId[e.target.id];
      if (e.isIntersecting) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }, { rootMargin: '-40% 0px -60% 0px' });
  Object.keys(byId).forEach(function (id) {
    var section = document.getElementById(id);
    if (section) seen.observe(section);
  });
})();

// 전/후 막대는 화면에 들어올 때 한 번만 움직인다.
(function () {
  if (!('IntersectionObserver' in window)) return;
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.remove('wait');
        e.target.classList.add('play');
        seen.unobserve(e.target);
      } else {
        e.target.classList.add('wait');
      }
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.metric').forEach(function (m) {
    if (m.querySelector('.bar')) seen.observe(m);
  });
})();

// 첫 화면 선 그림. 터미널 창으로 시작하고, 누르면 서버 랙과 번갈아 바뀐다. 폰·태블릿·좁은 창에서는 파일을 아예 받지 않고, 못 받으면 빈자리로 둔다.
(function () {
  var box = document.getElementById('hero-figure');
  if (!box) return;
  var wide = window.matchMedia('(min-width: 1100px) and (hover: hover) and (pointer: fine)');
  // 코어 4개 이하인 저사양 PC에서도 받지 않는다
  if (!wide.matches || navigator.hardwareConcurrency <= 4) return;
  // 본문이 다 뜬 뒤에 받아서 첫 화면 표시를 늦추지 않는다
  window.addEventListener('load', function () {
    var s = document.createElement('script');
    s.src = '/assets/hairline-hero.js';
    s.onload = function () {
      var figures = [window.Hairline.terminal, window.Hairline.cabinet];
      var i = 0;
      var shown = figures[i](box);
      box.addEventListener('click', function () {
        shown.destroy();
        i = (i + 1) % figures.length;
        shown = figures[i](box);
      });
    };
    document.head.appendChild(s);
  });
})();
