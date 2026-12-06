(function () {
  // 키즈동심 방문자 수 (무료 카운터 abacus.jasoncameron.dev, 한국 시간 기준)
  // 같은 IP는 하루 한 번만 집계(브라우저 기록도 함께 사용). 2026-11-29 0시(한국 시간)부터 0에서 새로 셈.
  var wrap = document.querySelector('header.top .wrap');
  if (!wrap) return;
  var API = 'https://abacus.jasoncameron.dev', NS = 'kidsdongsim-from-20261129';
  var BASE_TOTAL = 0, BASE_DAY = {};
  var cta = document.querySelector('header.top a.btn-teal');
  var st = document.createElement('style');
  st.textContent = 'header.top a.btn-teal{position:relative}' +
    'header.top a.btn-teal .visit-stat{position:absolute;top:auto;right:auto;bottom:100%;left:50%;transform:translateX(-50%);margin-bottom:3px;font-size:11px;line-height:1;color:#8A98AD;font-weight:500;letter-spacing:-.01em;white-space:nowrap;pointer-events:none;text-align:center}' +
    'header.top a.btn-teal .visit-stat b{color:#5B6B82;font-weight:700}' +
    '@media (max-width:680px){header.top a.btn-teal .visit-stat{font-size:10px;margin-bottom:2px}}';
  document.head.appendChild(st);
  var el = document.createElement('span');
  el.className = 'visit-stat';
  el.setAttribute('aria-label', '방문자 수');
  el.innerHTML = '오늘 <b>-</b> · 누적 <b>-</b>';
  // 카운터 서버 응답이 느릴 수 있어, 이 브라우저가 마지막으로 본 숫자를 먼저 보여 준다
  try { var last = JSON.parse(localStorage.getItem('kd-visit-last2') || 'null'); if (last && last.total) el.innerHTML = '오늘 <b>' + Number(last.day === new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10) ? last.today : 0).toLocaleString('ko-KR') + '</b> · 누적 <b>' + Number(last.total).toLocaleString('ko-KR') + '</b>'; } catch (e) {}
  if (cta) { el.setAttribute('aria-hidden', 'true'); cta.appendChild(el); } else { wrap.appendChild(el); }
  var day = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  var dayKey = 'day-' + day.replace(/-/g, '');
  // 2026-11-29 00:00(한국 시간)부터 0에서 새로 셈. 그 전에는 세지 않고 0으로 표시
  var started = Date.now() >= Date.parse('2026-11-29T00:00:00+09:00');
  var counted = false;
  try { counted = localStorage.getItem('kd-visit-day') === day; } catch (e) {}
  var bot = navigator.webdriver || /bot|crawl|spider|slurp|preview/i.test(navigator.userAgent);
  var fmt = function (n) { return Number(n || 0).toLocaleString('ko-KR'); };
  var get = function (key) { return fetch(API + '/get/' + NS + '/' + key, { cache: 'no-store' }).then(function (r) { if (r.status === 404) return { value: 0 }; if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) { return Number(d.value) || 0; }); };
  var hitK = function (key) { return fetch(API + '/hit/' + NS + '/' + key, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) { return Number(d.value) || 0; }); };
  var sha = function (s) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b).slice(0, 8), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); };
  // 같은 IP는 하루(한국 시간)에 한 번만 셈: IP는 원문을 저장하지 않고 날짜와 섞은 해시로만 확인
  var isNewVisit = Promise.resolve(false);
  if (started && !counted && !bot && window.crypto && crypto.subtle) {
    isNewVisit = fetch('https://api.ipify.org?format=json', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) { return sha('kd|' + day + '|' + j.ip); })
      .then(function (h) { var ipKey = 'ip-' + day.replace(/-/g, '') + '-' + h; return get(ipKey).then(function (n) { if (n > 0) return false; return hitK(ipKey).then(function () { return true; }); }); })
      .catch(function () { return false; });
  }
  isNewVisit
    .then(function (isNew) { return isNew ? Promise.all([hitK(dayKey), hitK('total')]) : Promise.all([get(dayKey), get('total')]); })
    .then(function (v) {
      if (started) { try { localStorage.setItem('kd-visit-day', day); } catch (e) {} }
      var td = started ? v[0] : 0, tt = started ? v[1] : 0;
      el.innerHTML = '오늘 <b>' + fmt(td) + '</b> · 누적 <b>' + fmt(tt) + '</b>';
      try { localStorage.setItem('kd-visit-last2', JSON.stringify({ day: day, today: td, total: tt })); } catch (e) {}
    })
    .catch(function () { if (/<b>-<\/b>/.test(el.innerHTML)) el.remove(); });
})();

/* 2026-12-06 대표님 요청: 하단 'PC 버전으로 보기' 버튼 (휴대폰·태블릿) */
(function () { try { var P = document.createElement('script'); P.src = '/assets/pcview.js?v=1'; document.head.appendChild(P); } catch (e) {} })();
