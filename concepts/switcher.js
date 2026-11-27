/* Concept switcher: shared bar fixed to the bottom of every concept page. */
(function () {
  var concepts = [
    { file: 'concept-a.html', key: 'A', name: 'Blue Sky', note: 'Bright, photo-led, audience-first' },
    { file: 'concept-b.html', key: 'B', name: 'Schedule', note: 'Technical, spec-sheet precision' },
    { file: 'concept-c.html', key: 'C', name: 'Gippsland Made', note: 'Warm editorial, people-first' },
    { file: 'concept-d.html', key: 'D', name: 'Airflow', note: 'Bold, modern, service-led' }
  ];
  var here = location.pathname.split('/').pop() || 'index.html';

  var css = '' +
    '.wbx-switch{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:4px;' +
    'padding:6px;border-radius:999px;background:rgba(17,20,28,.88);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);' +
    'box-shadow:0 10px 30px rgba(0,0,0,.25),0 0 0 1px rgba(255,255,255,.08) inset;font:500 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;color:#fff;max-width:calc(100vw - 32px)}' +
    '.wbx-switch a{color:inherit;text-decoration:none;display:flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;white-space:nowrap;transition:background .2s}' +
    '.wbx-switch a:hover{background:rgba(255,255,255,.1)}' +
    '.wbx-switch a[aria-current]{background:#fff;color:#11141c}' +
    '.wbx-switch b{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:rgba(255,255,255,.14);font-size:11px}' +
    '.wbx-switch a[aria-current] b{background:#11141c;color:#fff}' +
    '.wbx-switch .wbx-lbl{opacity:.55;padding:0 8px 0 10px;font-size:11px;letter-spacing:.08em;text-transform:uppercase}' +
    '.wbx-switch .wbx-home{opacity:.7}' +
    '@media (max-width:640px){.wbx-switch .wbx-name,.wbx-switch .wbx-lbl{display:none}.wbx-switch a{padding:9px 10px}}' +
    'body{padding-bottom:84px}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var bar = document.createElement('nav');
  bar.className = 'wbx-switch';
  bar.setAttribute('aria-label', 'Concept selector');
  var html = '<span class="wbx-lbl">Concepts</span>';
  html += '<a class="wbx-home" href="index.html"' + (here === 'index.html' ? ' aria-current="page"' : '') + ' title="All concepts">' +
    '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="1" y="1" width="6" height="6" rx="1"/><rect x="9" y="1" width="6" height="6" rx="1"/><rect x="1" y="9" width="6" height="6" rx="1"/><rect x="9" y="9" width="6" height="6" rx="1"/></svg>' +
    '<span class="wbx-name">Overview</span></a>';
  concepts.forEach(function (c) {
    html += '<a href="' + c.file + '"' + (here === c.file ? ' aria-current="page"' : '') + ' title="' + c.note + ' (press ' + c.key + ')">' +
      '<b>' + c.key + '</b><span class="wbx-name">' + c.name + '</span></a>';
  });
  bar.innerHTML = html;
  document.body.appendChild(bar);

  // Keyboard: A / B / C / D to jump between concepts (ignored while typing in a field)
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT' || e.target.isContentEditable) return;
    var k = e.key.toUpperCase();
    concepts.forEach(function (c) { if (c.key === k && here !== c.file) location.href = c.file; });
  });
})();
