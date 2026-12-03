const page = { width: 1800, height: 1273, inset: 128 };
const ink = '#193c38';
const teal = '#2b5950';
const gold = '#95713c';
const muted = '#4e6059';
const paper = '#faf7ef';
const sans = '"Inter", Arial, sans-serif';
const serif = '"PT Serif", Georgia, serif';

async function loadBrand() {
  const image = new Image();
  image.src = new URL('../assets/ronn-wordmark.png', import.meta.url).href;
  try {
    await image.decode();
    const mark = document.createElement('canvas');
    mark.width = image.naturalWidth;
    mark.height = image.naturalHeight;
    const brush = mark.getContext('2d');
    brush.drawImage(image, 0, 0);
    brush.globalCompositeOperation = 'source-in';
    brush.fillStyle = ink;
    brush.fillRect(0, 0, mark.width, mark.height);
    return mark;
  } catch { return null; }
}

// Fine engraved page lines give the open book its shape at both print and screen sizes.
function bookplate(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  function ring(radius, color, weight) {
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.stroke();
  }
  ring(151, '#baa576', 1.4);
  ring(143, '#9c865a', 2);
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.arc(0, 0, 136, 0, 2 * Math.PI);
  ctx.fill();
  // A pair of interlacing ribbons around the publisher's book illustration.
  for (let strand = 0; strand < 2; strand++) {
    ctx.beginPath();
    for (let step = 0; step <= 1440; step++) {
      const angle = 2 * Math.PI * step / 1440;
      const radius = 125 + 4.7 * Math.cos(28 * angle + strand * Math.PI);
      const px = radius * Math.cos(angle);
      const py = radius * Math.sin(angle);
      if (step === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = '#ccb680';
    ctx.lineWidth = 1.35;
    ctx.stroke();
  }
  ring(114, '#a58e60', 1.2);
  ctx.strokeStyle = '#e7d7af';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    ctx.beginPath();
    ctx.moveTo(0, -27);
    ctx.bezierCurveTo(20, -50, 45, -53, 71, -54);
    ctx.lineTo(71, 26);
    ctx.bezierCurveTo(44, 25, 20, 33, 0, 54);
    ctx.closePath();
    ctx.strokeStyle = '#efe4c8';
    ctx.lineWidth = 3;
    ctx.stroke();
    for (let leaf = 0; leaf < 8; leaf++) {
      const offset = leaf * 8;
      ctx.beginPath();
      ctx.moveTo(7, -22 + offset);
      ctx.bezierCurveTo(26, -39 + offset, 48, -44 + offset, 64, -45 + offset);
      ctx.strokeStyle = leaf % 2 ? '#b49f6e' : '#decc9b';
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(78, -42);
    ctx.lineTo(81, 34);
    ctx.bezierCurveTo(48, 33, 24, 42, 0, 62);
    ctx.strokeStyle = '#d8c69b';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function frame(ctx) {
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, page.width, page.height);
  ctx.strokeStyle = '#547366';
  ctx.lineWidth = 1.65;
  ctx.strokeRect(43, 43, page.width - 86, page.height - 86);
  ctx.strokeStyle = '#c4b389';
  ctx.lineWidth = 1;
  ctx.strokeRect(54, 54, page.width - 108, page.height - 108);
  for (const [x,y,dx,dy] of [[54,54,1,1],[1746,54,-1,1],[54,1219,1,-1],[1746,1219,-1,-1]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dx, dy);
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(0, 53);
    ctx.lineTo(0, 0);
    ctx.lineTo(53, 0);
    ctx.moveTo(0, 28);
    ctx.quadraticCurveTo(22, 24, 28, 0);
    ctx.stroke();
    ctx.restore();
  }
}

export async function downloadCertificate({name, testName, minutes, ended, scores}) {
  const scale = 1.65;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(page.width * scale);
  canvas.height = Math.round(page.height * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  const fonts = document.fonts;
  const [mark] = await Promise.all([
    loadBrand(),
    ...(fonts ? [fonts.load('400 72px "PT Serif"', name + ' Certificate'), fonts.load('600 26px Inter'), fonts.load('400 26px Inter')] : [])
      .map(request => request.catch(() => []))
  ]);
  ctx.scale(scale, scale);
  frame(ctx);

  function setType(size, family, weight) { ctx.font = weight + ' ' + size + 'px ' + family; }
  function text(value, x, y, size, { color=ink, family=sans, weight=400, width=1544, align='left' } = {}) {
    setType(size, family, weight);
    while (size > 16 && ctx.measureText(value).width > width) setType(--size, family, weight);
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(value, x, y, width);
  }
  function line(x, y, x2, color, weight=1.2) {
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x2,y);
    ctx.stroke();
  }
  function label(value, x, y) {
    ctx.save();
    if ('letterSpacing' in ctx) ctx.letterSpacing = '2.6px';
    text(value, x, y, 20, {color:gold, weight:600});
    ctx.restore();
  }
  function excerpt(value, x, y, width) {
    const words = value.trim().split(/\s+/);
    setType(23, sans, 400);
    const rows = [];
    let row = '';
    for (const word of words) {
      const next = row ? row+' '+word : word;
      if (row && ctx.measureText(next).width > width) { rows.push(row); row = word; }
      else row = next;
    }
    if (row) rows.push(row);
    if (rows.length > 4) rows[3] = rows[3].replace(/[,;:]$/, '')+'…';
    rows.slice(0,4).forEach((r,i) => text(r,x,y+i*29,23,{color:muted,width}));
  }

  const left = page.inset, right = page.width - left;
  if (mark) ctx.drawImage(mark, left, 110, 165, 165 * mark.height / mark.width);
  else text('Ronn', left, 149, 49, {family:serif});
  line(left, 182, right, '#a8aa92');
  text('English with Ronn', left+190, 145, 28, {color:muted});
  text(new Date(ended).toLocaleDateString('en-GB', {day:'numeric',month:'long',year:'numeric'}),
    right, 145, 27, {align:'right', color:muted});
  text('Certificate of practice', left-3, 350, 94, {family:serif, width:1135});
  text(testName + '  ·  ' + minutes + ' minutes', left, 412, 34, {color:teal});
  bookplate(ctx, right-160, 392);

  label('PRESENTED TO', left, 503);
  text(name, left-3, 619, 93, {family:serif, width:right-left});
  line(left, 665, right, '#b8ab8b');

  label('CEFR SKILL PROFILE', left, 728);
  const gap = 34;
  const column = (right-left - gap*(scores.length-1)) / scores.length;
  for (const [index, score] of scores.entries()) {
    const x = left + index * (column+gap);
    if (index) {
      ctx.fillStyle = '#cbc6b3';
      ctx.fillRect(x - gap/2, 759, 1.5, 143);
    }
    text(score.title, x, 797, 31, {weight:600});
    text(score.value, x-1, 859, 55, {family:serif, color:teal, width:column-12});
    // The reviewer's full name is given its own line below the columns.
    const human = score.detail.startsWith('Reviewer rating');
    text(human ? 'Teacher-reviewed estimate' : score.detail, x, 900, 24, {color:muted, width:column-12});
  }
  line(left, 938, right, '#b8ab8b');
  const writing = scores.find(score => score.title === 'Writing');
  if (writing?.aiFeedback && writing.aiNextStep) {
    const half = (right-left-60)/2;
    label('AI WRITING FEEDBACK', left, 980);
    label('TRY THIS NEXT', left+half+60, 980);
    excerpt(writing.aiFeedback, left, 1017, half);
    excerpt(writing.aiNextStep, left+half+60, 1017, half);
  } else {
    text('Levels describe performance on the tasks in this test.', left, 1022, 26, {color:ink});
  }
  if (writing?.detail.startsWith('Reviewer rating')) {
    const reviewer = writing.detail.replace(/^Reviewer rating\s*·\s*/, '');
    const source = 'Writing reviewer: ' + reviewer + (writing.aiValue ? '   ·   AI practice estimate: ' + writing.aiValue : '');
    text(source, left, 1139, 23, {color:ink});
  }
  text('Independent practice record. Speaking was not assessed. This is not an official language qualification.',
    left, 1181, 22, {color:muted, width:1190});
  text('ronn.cc/english/tests', right, 1181, 25, {align:'right',color:teal,weight:600});

  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Certificate export failed');
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement('a'), {
    href: url, download: 'Ronn-English-proficiency-' + minutes + '-minute-certificate.png'
  });
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
