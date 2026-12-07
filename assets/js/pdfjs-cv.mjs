// Static ESM entry point; PDF.js, CMaps, fonts and its worker are local resources.
const viewer = document.querySelector('[data-cvjs-viewer]');
let resizeObserver;
let resizeTimer;
let startupTimer;
let loadingTask;
let pdfDoc;
let failed = false;

async function fail(reason) {
  if (failed) return;
  failed = true;
  resizeObserver?.disconnect();
  window.removeEventListener('resize', onResize);
  window.clearTimeout(resizeTimer);
  window.clearTimeout(startupTimer);
  // Restore a useful UI immediately, even if worker teardown takes time.
  viewer.dispatchEvent(new CustomEvent('cvjs-error', { detail: reason }));
  const task = loadingTask;
  const doc = pdfDoc;
  loadingTask = null;
  pdfDoc = null;
  try {
    // LoadingTask.destroy also tears down the document, worker and pending requests.
    if (task) await task.destroy();
    else if (doc) await doc.destroy();
  } catch (error) {
    console.warn('[CV PDF.js] 清理 PDF 资源时出错。', error);
  }
}

let requestRender;
const pixelRatio = () => Math.min(window.devicePixelRatio || 1, 2);
function onResize() {
  if (failed) return;
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => requestRender().catch(fail), 150);
}

async function start() {
  startupTimer = window.setTimeout(() => {
    void fail(new Error('简历加载超过 25 秒。'));
  }, 25000);
  // Dynamic import keeps library/network/parser failures inside the same fallback path.
  const pdfjsLib = await import('./pdfjs/pdf.min.mjs');
  if (failed) return;
  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('./pdfjs/pdf.worker.min.mjs', import.meta.url).href;
  loadingTask = pdfjsLib.getDocument({
    url: viewer.dataset.pdfUrl,
    cMapUrl: new URL('./pdfjs/cmaps/', import.meta.url).href,
    cMapPacked: true,
    standardFontDataUrl: new URL('./pdfjs/standard_fonts/', import.meta.url).href,
  });
  const loadedDoc = await loadingTask.promise;
  if (failed) return;
  pdfDoc = loadedDoc;
  const pdf = pdfDoc;
  const pages = viewer.querySelector('.cvjs-pages');
  const status = viewer.querySelector('.cvjs-status');
  pages.hidden = false;
  let running = false;
  let pending = false;
  let renderedWidth = 0;
  let renderedRatio = 0;

  requestRender = async () => {
    if (failed) return;
    pending = true;
    if (running) return;
    running = true;
    try {
      while (pending) {
        pending = false;
        if (failed) return;
        const width = pages.clientWidth;
        const ratio = pixelRatio();
        if (width === renderedWidth && ratio === renderedRatio) continue;
        if (width <= 0) throw new Error('简历容器没有可用宽度。');
        status.hidden = false;
        viewer.setAttribute('aria-busy', 'true');
        for (let number = 1; number <= pdf.numPages; number += 1) {
          if (failed) return;
          status.textContent = '正在加载简历…（第 ' + number + ' / ' + pdf.numPages + ' 页）';
          const page = await pdf.getPage(number);
          if (failed) return;
          const base = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: width / base.width * ratio });
          const canvas = document.createElement('canvas');
          canvas.className = 'cvjs-page';
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          canvas.setAttribute('role', 'img');
          canvas.setAttribute('aria-label', '简历，第 ' + number + ' 页，共 ' + pdf.numPages + ' 页');
          canvas.dataset.pageNumber = number;
          const context = canvas.getContext('2d');
          if (!context) throw new Error('浏览器无法创建 canvas 2D 上下文。');
          await page.render({ canvasContext: context, viewport, background: '#fff' }).promise;
          if (failed) return;
          // Publish each completed page immediately; never show a blank in-progress canvas.
          const previous = pages.children[number - 1];
          if (previous) previous.replaceWith(canvas);
          else pages.appendChild(canvas);
          // Once page 1 is visible, slow later pages must not trigger startup fallback.
          if (number === 1) window.clearTimeout(startupTimer);
        }
        renderedWidth = width;
        renderedRatio = ratio;
        pending = width !== pages.clientWidth || ratio !== pixelRatio();
      }
      status.hidden = true;
      viewer.setAttribute('aria-busy', 'false');
      viewer.dataset.cvjsState = 'ready';
    } finally {
      running = false;
    }
  };
  await requestRender();
  if (failed) return;
  window.clearTimeout(startupTimer);
  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(pages);
  }
  window.addEventListener('resize', onResize);
}

start().catch(fail);
