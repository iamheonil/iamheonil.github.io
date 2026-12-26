// 사례 본문의 눌러 보는 그림. 숫자는 모두 실제로 잰 값이고, 출처는 _includes/demo-*.html 맨 위에 적어 둔다.
// 누를 때만 움직이고, 화면은 opacity와 transform만 바꾼다.

// 웹 서버 멈춰 보기: 알림 30개를 1초에 하나씩 보내고, 5초 뒤 웹을 90초 멈춘 실험을 13배 빠르게 다시 보여 준다.
(function () {
  var box = document.getElementById('demo-kafka');
  if (!box) return;
  var TOTAL = 30, DOWN = 5, UP = 95, SPEED = 13;
  var LOST = { 6: 25, 7: 45, 8: 65, 9: 85 }; // 알림 번호: 버려지는 시각(초). 하나를 포기하는 데 약 20초
  var state = box.querySelector('.demo-state');
  var btn = box.querySelector('.btn');
  var msg = box.querySelector('.demo-msg');
  var timer = 0;

  var lanes = [].map.call(box.querySelectorAll('.lane'), function (el) {
    var cells = [];
    for (var i = 0; i < TOTAL; i++) {
      var c = document.createElement('i');
      c.className = 'cell';
      el.querySelector('.cells').appendChild(c);
      cells.push(c);
    }
    return { direct: el.getAttribute('data-lane') === 'direct', cells: cells, count: el.querySelector('.lane-count') };
  });

  function look(direct, n, t) {
    if (t < n) return '';
    if (n <= DOWN || t >= UP) return direct && LOST[n] ? 'lost' : 'got';
    return direct && LOST[n] && t >= LOST[n] ? 'lost' : 'wait';
  }
  function draw(t) {
    lanes.forEach(function (lane) {
      var sum = { got: 0, wait: 0, lost: 0 };
      lane.cells.forEach(function (c, i) {
        var s = look(lane.direct, i + 1, t);
        if (s) sum[s]++;
        var name = s ? 'cell ' + s : 'cell';
        if (c.className !== name) c.className = name;
      });
      lane.count.textContent = '도착 ' + sum.got + ' · 기다림 ' + sum.wait + ' · 사라짐 ' + sum.lost;
    });
    var on = t < DOWN || t >= UP;
    state.setAttribute('data-state', on ? 'on' : 'off');
    state.textContent = on ? '웹 서버 켜짐' : '웹 서버 멈춤 ' + Math.floor(t - DOWN) + '초';
  }
  function finish() {
    clearInterval(timer);
    timer = 0;
    draw(UP);
    btn.textContent = '다시 보기';
    msg.textContent = '직접 보내면 4개가 사라지고, Kafka를 거치면 30개가 모두 도착합니다.';
  }

  btn.addEventListener('click', function () {
    if (timer) { finish(); return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
    var start = performance.now();
    btn.textContent = '결과 바로 보기';
    msg.textContent = '멈춘 동안 온 알림은 기다리거나 사라집니다.';
    draw(0);
    timer = setInterval(function () {
      var t = (performance.now() - start) / 1000 * SPEED;
      if (t >= UP) finish(); else draw(t);
    }, 80);
  });
  draw(0);
  box.hidden = false;
})();

// 캐시 켜고 끄기: 초당 400건일 때의 p95만큼 실제로 기다려 보게 한다.
(function () {
  var box = document.getElementById('demo-cache');
  if (!box) return;
  var sw = box.querySelector('.switch');
  var btn = box.querySelector('.btn');
  var msg = box.querySelector('.demo-msg');
  var bar = box.querySelector('.wait-bar');
  var time = box.querySelector('.wait-time');
  var timer = 0;
  var on = false;

  function stop() {
    clearInterval(timer);
    timer = 0;
    bar.className = 'wait-bar';
    btn.textContent = '요청 보내기';
  }
  sw.addEventListener('click', function () {
    on = !on;
    stop();
    sw.setAttribute('aria-checked', String(on));
    box.querySelectorAll('dd').forEach(function (dd) { dd.textContent = dd.getAttribute(on ? 'data-on' : 'data-off'); });
    time.textContent = on ? '0ms' : '0.0초';
    msg.textContent = on ? '캐시를 켠 상태입니다.' : '캐시를 끈 상태입니다.';
  });
  btn.addEventListener('click', function () {
    if (timer) {
      stop();
      time.textContent = '0.0초';
      msg.textContent = '기다리다 그만뒀습니다. 끝까지 기다리면 11.2초입니다.';
      return;
    }
    stop();
    bar.offsetWidth; // 같은 움직임을 처음부터 다시 시작하게 함
    if (on) {
      bar.className = 'wait-bar fast';
      time.textContent = '36.7ms';
      msg.textContent = '바로 끝났습니다.';
      return;
    }
    bar.className = 'wait-bar slow';
    btn.textContent = '그만 기다리기';
    msg.textContent = '응답을 기다리고 있습니다. 중간에 캐시를 켜 봐도 됩니다.';
    var start = performance.now();
    timer = setInterval(function () {
      var s = (performance.now() - start) / 1000;
      if (s < 11.2) { time.textContent = s.toFixed(1) + '초'; return; }
      stop();
      bar.className = 'wait-bar done';
      time.textContent = '11.2초';
      msg.textContent = '이제 끝났습니다. 캐시를 켜고 다시 보내 보세요.';
    }, 100);
  });
  box.hidden = false;
})();

// 샘플 PR 따라가기: 여섯 단계를 한 칸에 겹쳐 두고 하나씩 보여 준다. 높이가 안 바뀌어서 아래 글이 밀리지 않는다.
(function () {
  var box = document.getElementById('demo-review');
  if (!box) return;
  var panels = box.querySelectorAll('.panels > li');
  var steps = box.querySelector('.steps');
  var foot = box.querySelector('.demo-foot');
  var next = foot.querySelector('.btn');
  var prev = foot.querySelector('.btn-sub');
  var now = 0;
  var tabs = [].map.call(panels, function (p, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'step';
    b.textContent = (i + 1) + '. ' + p.getAttribute('data-name');
    b.addEventListener('click', function () { show(i); });
    steps.appendChild(b);
    return b;
  });

  function show(i) {
    now = i;
    tabs.forEach(function (b, k) {
      if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      panels[k].classList.toggle('on', k === i);
    });
    next.textContent = i === panels.length - 1 ? '처음부터' : '다음 단계';
    prev.disabled = i === 0;
  }
  next.addEventListener('click', function () { show((now + 1) % panels.length); });
  prev.addEventListener('click', function () { show(now - 1); });
  box.querySelector('.panels').setAttribute('aria-live', 'polite');
  box.classList.add('live');
  steps.hidden = foot.hidden = false;
  show(0);
})();

// 접수번호 바꿔 보기: 본인 확인을 끄고 켰을 때 남의 지원서가 열리는지 보여 준다. 내용은 지어낸 예시.
(function () {
  var box = document.getElementById('demo-owner');
  if (!box) return;
  var DOCS = [
    ['김가온', '전산직', '010-0000-1024'],
    ['이나래', '행정직', '010-0000-1025'],
    ['박다온', '시설직', '010-0000-1026']
  ];
  var sw = box.querySelector('.switch');
  var doc = box.querySelector('.owner-doc');
  var cells = doc.querySelectorAll('dd');
  var msg = box.querySelector('.demo-msg');
  var steps = box.querySelectorAll('.step');
  var on = false;
  var now = 0;

  function draw() {
    var mine = now === 0;
    var state = mine ? 'mine' : on ? 'blocked' : 'leaked';
    sw.setAttribute('aria-checked', String(on));
    steps.forEach(function (b, i) {
      if (i === now) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    doc.setAttribute('data-state', state);
    cells.forEach(function (c, i) { c.textContent = state === 'blocked' ? '볼 수 없음' : DOCS[now][i]; });
    msg.textContent = mine ? '내 지원서라서 열립니다. 다른 번호로 바꿔 보세요.'
      : on ? '내 지원서가 아니라서 막습니다. 번호를 바꿔도 열리지 않습니다.'
        : '남의 지원서가 열렸습니다. 이제 본인 확인을 켜 보세요.';
  }
  sw.addEventListener('click', function () { on = !on; draw(); });
  steps.forEach(function (b, i) { b.addEventListener('click', function () { now = i; draw(); }); });
  draw();
  box.hidden = false;
})();
