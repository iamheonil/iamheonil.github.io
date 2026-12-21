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
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    label();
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
