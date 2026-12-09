/* RSS 订阅弹窗：点击 data-rss-open 打开，遮罩/Esc/关闭按钮关闭 */
(function () {
  'use strict';

  var modal = document.getElementById('rss-modal');
  if (!modal) return;

  var card = modal.querySelector('.rss-card');
  var mask = modal.querySelector('[data-rss-mask]');
  var input = modal.querySelector('[data-rss-url]');
  var copyBtn = modal.querySelector('[data-rss-copy]');
  var closeBtn = modal.querySelector('[data-rss-close]');
  var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var lastTrigger = null;
  var closeTimer = 0;
  var copyTimer = 0;
  var copyLabel = copyBtn ? copyBtn.textContent : '复制链接';

  if (!card || !copyBtn) return;

  function isOpen() {
    return !modal.hasAttribute('hidden');
  }

  function feedUrl() {
    if (input && input.value) return input.value;
    var origin = window.location.origin;
    if (!origin || origin === 'null') return '';
    return origin + '/feed.xml';
  }

  function syncUrl() {
    if (!input) return;
    var url = feedUrl();
    if (url) input.value = url;
  }

  function focusables() {
    var nodes = card.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    return Array.prototype.filter.call(nodes, function (el) {
      return !el.disabled && el.getClientRects().length > 0;
    });
  }

  function onKeydown(e) {
    if (e.key === 'Escape' || e.key === 'Esc') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== 'Tab') return;
    var list = focusables();
    if (!list.length) return;
    var first = list[0];
    var last = list[list.length - 1];
    if (!card.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
      return;
    }
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function resetCopy() {
    window.clearTimeout(copyTimer);
    copyTimer = 0;
    copyBtn.textContent = copyLabel;
    copyBtn.classList.remove('is-done');
    var status = modal && modal.querySelector('[data-rss-status]');
    if (status) status.textContent = '';
  }

  function flashCopy(text, ok) {
    window.clearTimeout(copyTimer);
    copyBtn.textContent = text;
    copyBtn.classList.toggle('is-done', ok);
    var status = modal && modal.querySelector('[data-rss-status]');
    if (status) status.textContent = text;
    copyTimer = window.setTimeout(resetCopy, 2000);
  }

  function lockBg(on) {
    var mainEl = document.querySelector('main');
    if (!mainEl) return;
    if (on) mainEl.setAttribute('inert', '');
    else mainEl.removeAttribute('inert');
  }

  function syncScale() {
    var scale = (window.visualViewport && window.visualViewport.scale) || 1;
    modal.classList.toggle('is-zoomed', scale < 0.7);
  }

  function open(trigger) {
    if (isOpen()) return;
    window.clearTimeout(closeTimer);
    closeTimer = 0;
    lastTrigger = trigger || document.activeElement;
    syncUrl();
    syncScale();
    resetCopy();
    modal.removeAttribute('hidden');
    void modal.offsetWidth;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    lockBg(true);
    document.addEventListener('keydown', onKeydown);
    copyBtn.focus();
  }

  function close() {
    if (!isOpen()) return;
    modal.classList.remove('is-open');
    document.removeEventListener('keydown', onKeydown);
    document.body.style.overflow = '';
    lockBg(false);
    resetCopy();
    var restore = function () {
      window.clearTimeout(closeTimer);
      closeTimer = 0;
      modal.setAttribute('hidden', '');
      var target = lastTrigger;
      lastTrigger = null;
      if (target && typeof target.focus === 'function') target.focus();
    };
    if (reduceMotion && reduceMotion.matches) {
      restore();
    } else {
      closeTimer = window.setTimeout(restore, 200);
    }
  }

  function legacyCopy() {
    return new Promise(function (resolve, reject) {
      if (!input) {
        reject(new Error('no source'));
        return;
      }
      input.focus();
      input.select();
      try {
        if (document.execCommand('copy')) resolve();
        else reject(new Error('copy rejected'));
      } catch (err) {
        reject(err);
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(legacyCopy);
    }
    return legacyCopy();
  }

  function doCopy() {
    var text = (input && input.value) || feedUrl();
    if (!text) return;
    copyText(text).then(
      function () {
        flashCopy('已复制', true);
      },
      function () {
        if (input) {
          input.focus();
          input.select();
        }
        flashCopy('复制失败', false);
      }
    );
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!(t instanceof Element)) return;

    var trigger = t.closest('[data-rss-open]');
    if (trigger) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      open(trigger);
      return;
    }

    if (!isOpen()) return;
    if (t === modal || t === mask) {
      close();
      return;
    }
    if (copyBtn === t || copyBtn.contains(t)) {
      doCopy();
      return;
    }
    if (t === closeBtn || closeBtn.contains(t)) {
      close();
    }
  });

  if (input) {
    input.addEventListener('click', function () {
      input.select();
    });
  }

})();