const PAPER = "#f6f8f6";
const SWEATER_RATIO = 290 / 300; // matches the SVG viewBox

export const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

const toBlob = (canvas) => new Promise((res) => canvas.toBlob(res, "image/png"));

function drawSquare(ctx, img, x, y, size) {
  const m = Math.min(img.width, img.height);
  ctx.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, x, y, size, size);
}

function drawCover(ctx, img, x, y, w, h) {
  const scale = Math.max(w / img.width, h / img.height);
  const sw = w / scale;
  const sh = h / scale;
  ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
}

async function svgToImage(svg, width) {
  const clone = svg.cloneNode(true);
  clone.setAttribute("width", width);
  clone.setAttribute("height", Math.round(width * SWEATER_RATIO));
  clone.removeAttribute("class");
  const xml = new XMLSerializer().serializeToString(clone);
  const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml" }));
  try {
    return await loadImage(url);
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
export async function renderSweaterPng(svg, face) {
  const W = 900;
  const H = Math.round(W * SWEATER_RATIO);
  const dy = face ? Math.round(W * 0.36) : 0;
  const sweater = await svgToImage(svg, W);
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H + dy;
  const ctx = canvas.getContext("2d");
  if (face) {
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, W, canvas.height);
    const w = W * 0.4;
    const h = (w * 4) / 3;
    const x = W * 0.3;
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x + w / 2, h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.clip();
    drawCover(ctx, await loadImage(face), x, 0, w, h);
    ctx.restore();
    ctx.strokeStyle = "#8ea6b8";
    ctx.lineWidth = W * 0.011;
    ctx.beginPath();
    ctx.ellipse(x + w / 2, h / 2, w / 2 - W * 0.005, h / 2 - W * 0.005, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.drawImage(sweater, 0, dy, W, H);
  return toBlob(canvas);
}
export async function renderStripPng(srcs) {
  const W = 480, P = 28, S = W - P * 2, G = 18, CAP = 80;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = P + srcs.length * S + (srcs.length - 1) * G + CAP;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fdfefd";
  ctx.fillRect(0, 0, W, canvas.height);
  for (let i = 0; i < srcs.length; i++) {
    drawSquare(ctx, await loadImage(srcs[i]), P, P + i * (S + G), S);
  }
  ctx.fillStyle = "#4d6477";
  ctx.font = "40px Caveat, cursive";
  ctx.textAlign = "center";
  ctx.fillText("\u273f", W / 2, canvas.height - 28);
  return toBlob(canvas);
}