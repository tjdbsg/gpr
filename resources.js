// Check only same-origin published research artifacts. No tracking or third-party requests.
document.querySelectorAll('[data-file]').forEach(async (link) => {
  const filename = link.dataset.file;
  const status = document.querySelector('[data-status="' + filename + '"]');
  if (location.protocol === 'file:') {
    status.textContent = 'Check after publishing';
    return;
  }
  try {
    const response = await fetch(link.href, {method: 'HEAD', cache: 'no-store'});
    const type = response.headers.get('content-type') || '';
    if (!response.ok || type.includes('text/html')) throw new Error('Unavailable');
    link.hidden = false;
    status.hidden = true;
    if (filename === 'demo.mp4') {
      const preview = document.getElementById('demo-preview');
      preview.src = link.href;
      preview.hidden = false;
    }
  } catch (_) {
    status.textContent = 'Not available yet';
  }
});
