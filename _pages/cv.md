---
layout: site
title: 简历
permalink: /cv/
nav: cv
description: 孙沁璇的简历，LaTeX 编译的 PDF 版本。
---

<section class="page on">
<div class="ph"><div class="crumb">CV</div><h1>简历</h1></div>
<div class="cvwrap cvjs-viewer" data-cvjs-viewer data-pdf-url="{{ '/files/cv_sqx.pdf' | relative_url }}">
<div class="cvjs-status" role="status" aria-live="polite" hidden>正在加载简历…</div>
<div class="cvjs-pages" aria-label="简历 PDF 页面" hidden></div>
<iframe class="cvjs-fallback" data-src="{{ '/files/cv_sqx.pdf' | relative_url }}#navpanes=0&toolbar=0&view=FitH" title="简历 PDF" hidden></iframe>
<noscript><iframe src="{{ '/files/cv_sqx.pdf' | relative_url }}#navpanes=0&toolbar=0&view=FitH" title="简历 PDF" loading="lazy"></iframe></noscript>
</div>
<script>
(function () {
  var viewer = document.querySelector('[data-cvjs-viewer]');
  var status = viewer.querySelector('.cvjs-status');
  var pages = viewer.querySelector('.cvjs-pages');
  var iframe = viewer.querySelector('.cvjs-fallback');
  function fallback(reason) {
    if (viewer.getAttribute('data-cvjs-state') === 'fallback') return;
    viewer.setAttribute('data-cvjs-state', 'fallback');
    viewer.setAttribute('aria-busy', 'false');
    pages.hidden = true;
    pages.textContent = '';
    status.hidden = true;
    iframe.src = iframe.getAttribute('data-src');
    iframe.hidden = false;
    console.warn('[CV PDF.js] 渲染不可用，已回退到原 PDF iframe。', reason);
  }
  var script = document.createElement('script');
  if (!('noModule' in script)) {
    fallback(new Error('浏览器不支持 ES modules。'));
    return;
  }
  viewer.addEventListener('cvjs-error', function (event) { fallback(event.detail); });
  viewer.setAttribute('data-cvjs-state', 'loading');
  viewer.setAttribute('aria-busy', 'true');
  iframe.hidden = true;
  status.hidden = false;
  script.type = 'module';
  script.src = "{{ '/assets/js/pdfjs-cv.mjs' | relative_url }}";
  script.onerror = function (event) { fallback(event); };
  document.head.appendChild(script);
}());
</script>
<div class="cvact"><a class="btn" href="{{ '/files/cv_sqx.pdf' | relative_url }}" target="_blank" rel="noopener">新窗口打开</a><a class="btn ghost" href="{{ '/files/cv_sqx.pdf' | relative_url }}" download>下载 PDF</a><span class="cvnote">最近更新：2025-12 · 源文件 cv_sqx.tex</span></div>
</section>