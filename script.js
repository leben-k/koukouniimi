(function () {
  'use strict';

  // ---- メニュー「高校別のあらまし」 ----
  var btn = document.querySelector('.dd-btn');
  var panel = document.getElementById('dd-panel');
  if (btn && panel) {
    var setOpen = function (open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { panel.removeAttribute('hidden'); } else { panel.setAttribute('hidden', ''); }
    };
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('click', function (e) {
      if (!panel.contains(e.target) && e.target !== btn) { setOpen(false); }
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setOpen(false); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setOpen(false); btn.focus(); }
    });
  }

  // ---- 学校ページの年表：種類でしぼりこむ ----
  var filt = document.querySelector('.filters:not(.lines)');
  var tl = document.querySelector('[data-tl]');
  if (filt && tl) {
    var b1 = filt.querySelectorAll('button');
    var items = tl.querySelectorAll('.ev');
    b1.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-f');
        b1.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        items.forEach(function (li) {
          if (f === 'all' || li.getAttribute('data-tag') === f) { li.removeAttribute('hidden'); } else { li.setAttribute('hidden', ''); }
        });
      });
    });
  }

  // ---- 年表ページ：学校の流れでしぼりこむ ----
  var lf = document.querySelector('.filters.lines');
  if (lf) {
    var b2 = lf.querySelectorAll('button');
    var evs = document.querySelectorAll('.tev');
    b2.forEach(function (b) {
      b.addEventListener('click', function () {
        var l = b.getAttribute('data-l');
        b2.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        evs.forEach(function (li) {
          if (l === 'all' || li.getAttribute('data-line') === l) { li.removeAttribute('hidden'); } else { li.setAttribute('hidden', ''); }
        });
      });
    });
  }

  // ---- ホーム「校名から探す」 ----
  var jump = document.querySelector('[data-jump]');
  if (jump) {
    jump.addEventListener('change', function () { if (jump.value) { window.location.href = jump.value; } });
  }

  // ---- お問い合わせフォーム（Formspree） ----
  var form = document.getElementById('contact-form');
  if (form) {
    var msg = form.querySelector('.form-msg');
    var send = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (e) {
      if (!window.fetch || !window.FormData) { return; }
      e.preventDefault();
      send.disabled = true;
      msg.textContent = '送信しています…';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
        .then(function (res) {
          if (res.ok) { form.reset(); msg.textContent = '送信しました。お問い合わせありがとうございます。'; }
          else if (res.status === 422) { msg.textContent = '入力内容をもう一度ご確認ください。'; }
          else { form.submit(); }
        })
        .catch(function () { msg.textContent = '送信できませんでした。時間をおいて、もう一度お試しください。'; })
        .then(function () { send.disabled = false; });
    });
  }
})();
