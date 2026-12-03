(() => {
  'use strict';

  const width = 1600;
  const height = 960;
  const fontFamily = 'Arial, Helvetica, sans-serif';

  function resultsFor(attempt) {
    const scores = attempt.skills.map(skill => {
      const label = IELTS.title(skill);
      if (skill === 'listening' || skill === 'reading') {
        const { score, total } = IELTS.objectiveResult(attempt, skill);
        return { label, value: `${score} / ${total}`, detail: 'Raw score' };
      }
      if (skill === 'speaking') {
        const summary = window.RonnSpeaking?.summary(attempt.work.speaking?.reviews ?? {});
        if (Number.isFinite(summary?.overall)) {
          return { label, value: summary.overall.toFixed(1), detail: 'AI band estimate' };
        }
      }
      return { label, value: 'Unscored', detail: '' };
    });
    const completed = new Date(attempt.dates?.completed ?? '');
    const date = Number.isNaN(completed.getTime()) ? '' : completed.toLocaleDateString('en-GB', {
      day: 'numeric', month: 'long', year: 'numeric'
    });
    return { scores, date };
  }

  function drawCard(canvas, { name, mode, attempt, logo }) {
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    const { scores, date } = resultsFor(attempt);
    const meta = [IELTS.tracks[attempt.track], IELTS.levels[attempt.level], mode].filter(Boolean).join(' · ');
    const ink = '#172936';
    const muted = '#4a606e';
    const accent = '#08766c';

    function block(x, y, w, h, radius, color) {
      context.fillStyle = color;
      context.beginPath();
      context.roundRect(x, y, w, h, radius);
      context.fill();
    }

    function line(value, x, y, { size, weight = 400, color = ink, maxWidth } = {}) {
      context.font = `${weight} ${size}px ${fontFamily}`;
      context.fillStyle = color;
      if (maxWidth) {
        const measured = context.measureText(value).width;
        if (measured > maxWidth) context.font = `${weight} ${Math.floor(size * maxWidth / measured)}px ${fontFamily}`;
      }
      context.fillText(value, x, y);
    }

    context.fillStyle = '#e8eff1';
    context.fillRect(0, 0, width, height);
    block(24, 24, 1552, 912, 26, '#ffffff');
    if (logo) {
      const scale = Math.min(410 / logo.naturalWidth, 92 / logo.naturalHeight);
      context.drawImage(logo, 100, 100, logo.naturalWidth * scale, logo.naturalHeight * scale);
    } else {
      line('English with Ronn', 100, 160, { size: 48, weight: 700 });
    }
    line('ronn.cc/english', 101, 216, { size: 23, color: muted });
    context.textAlign = 'right';
    line('PRACTICE CERTIFICATE', 1500, 174, { size: 26, weight: 700, color: accent });
    context.textAlign = 'left';
    line('IELTS Mock Test', 96, 328, { size: 86, weight: 700 });
    line('Completed by', 100, 412, { size: 29, color: muted });
    line(name, 94, 513, { size: 96, weight: 700, maxWidth: 1405 });
    line(meta, 100, 574, { size: 29, color: muted, maxWidth: 1400 });

    const gap = 18;
    const tileWidth = (1400 - gap * (scores.length - 1)) / scores.length;
    scores.forEach(({ label, value, detail }, index) => {
      const x = 100 + index * (tileWidth + gap);
      block(x, 626, tileWidth, 166, 18, '#eaf3f4');
      line(label, x + 23, 669, { size: 26, weight: 700, color: muted, maxWidth: tileWidth - 46 });
      line(value, x + 22, 728, { size: 46, weight: 700, maxWidth: tileWidth - 46 });
      if (detail) line(detail, x + 23, 764, { size: 24, color: muted, maxWidth: tileWidth - 46 });
    });
    if (date) line(date, 100, 860, { size: 25, color: muted });
    context.textAlign = 'right';
    line('Independent practice · ronn.cc', 1500, 860, { size: 25, color: muted });

    canvas.setAttribute('aria-label', [
      `English with Ronn IELTS Mock Test practice certificate for ${name}`, meta,
      ...scores.map(({ label, value, detail }) => `${label}: ${value}${detail ? ` (${detail})` : ''}`),
      date
    ].filter(Boolean).join('. '));
  }

  function mount(container, attempt, { mode, logoURL, onSave } = {}) {
    if (!container || !attempt?.completed) return;
    container.innerHTML = `<section class="pane stack certificate-section" aria-labelledby="certificate-title">
      <h2 id="certificate-title">Your practice certificate</h2>
      <form class="certificate-form">
        <div class="certificate-field">
          <label for="certificate-name">Name to show on the certificate</label>
          <input class="short" id="certificate-name" name="certificate-name" type="text" autocomplete="name" maxlength="80" required>
        </div>
        <button class="btn primary" type="submit">Create certificate</button>
      </form>
      <div class="certificate-preview stack" hidden>
        <canvas role="img"></canvas>
        <div><button class="btn" type="button">Download certificate PNG</button></div>
      </div>
      <p class="small muted certificate-status" role="status"></p>
    </section>`;
    const form = container.querySelector('form');
    const input = form.querySelector('input');
    const preview = container.querySelector('.certificate-preview');
    const canvas = preview.querySelector('canvas');
    const download = preview.querySelector('button');
    const status = container.querySelector('.certificate-status');
    let name = typeof attempt.certificateName === 'string' ? attempt.certificateName : '';
    let logo;

    function draw(image = logo) {
      drawCard(canvas, { name, mode, attempt, logo: image });
    }

    if (logoURL) {
      const image = new Image();
      download.disabled = true;
      const source = new URL(logoURL, document.baseURI);
      if (source.protocol.startsWith('http') && source.origin !== location.origin) image.crossOrigin = 'anonymous';
      image.addEventListener('load', () => {
        download.disabled = false;
        if (image.naturalWidth && image.naturalHeight) logo = image;
        if (name && container.isConnected) draw();
      }, { once: true });
      image.addEventListener('error', () => { download.disabled = false; }, { once: true });
      image.src = source.href;
    }

    if (name) {
      input.value = name;
      draw();
      preview.hidden = false;
    }
    input.addEventListener('input', () => input.setCustomValidity(''));
    form.addEventListener('submit', event => {
      event.preventDefault();
      const candidate = input.value.trim().replace(/\s+/g, ' ');
      if (!candidate) {
        input.setCustomValidity('Enter your name to create a certificate.');
        input.reportValidity();
        return;
      }
      name = candidate;
      attempt.certificateName = candidate;
      onSave?.();
      draw();
      preview.hidden = false;
      status.textContent = 'Your certificate is ready.';
    });

    download.addEventListener('click', () => {
      draw();
      function saveImage(blob) {
        if (blob) IELTS.download(blob, 'ronn-ielts-mock-certificate.png');
        else status.textContent = 'The certificate image could not be saved.';
      }
      try {
        canvas.toBlob(saveImage, 'image/png');
      } catch {
        // An image can taint a canvas when the app is opened from a local file.
        logo = undefined;
        draw();
        canvas.toBlob(saveImage, 'image/png');
      }
    });

    return () => { if (name && container.isConnected) draw(); };
  }

  window.RonnCertificate = { mount };
})();
