export type TripoViewName = 'front' | 'left' | 'back' | 'right';

export interface TripoSquareTilePlan {
  view: TripoViewName;
  filename: string;
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  squareSize: number;
  dx: number;
  dy: number;
}

const VIEW_ORDER: TripoViewName[] = ['front', 'left', 'back', 'right'];

export function computeTripoSquareTilePlans(
  imageWidth: number,
  imageHeight: number,
  assetId: string
): TripoSquareTilePlan[] {
  if (!Number.isFinite(imageWidth) || !Number.isFinite(imageHeight) || imageWidth <= 0 || imageHeight <= 0) {
    return [];
  }

  const safeId = assetId.trim() || 'asset';
  const tileWidth = Math.floor(imageWidth / 4);
  const sh = Math.floor(imageHeight);
  const squareSize = Math.max(tileWidth, sh);

  return VIEW_ORDER.map((view, idx) => {
    const sx = idx * tileWidth;
    const sw = idx === 3 ? Math.max(1, imageWidth - sx) : Math.max(1, tileWidth);
    const localSquareSize = Math.max(sw, sh);
    const dx = Math.floor((localSquareSize - sw) / 2);
    const dy = Math.floor((localSquareSize - sh) / 2);

    return {
      view,
      filename: `${safeId}_${view}.png`,
      sx,
      sy: 0,
      sw,
      sh,
      squareSize: Math.max(squareSize, localSquareSize),
      dx,
      dy,
    };
  });
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function downloadSingleAssetImage(src: string, filename: string): Promise<void> {
  const res = await fetch(src);
  const blob = await res.blob();
  triggerBlobDownload(blob, filename);
}

export async function downloadTripoSquareTiles(
  imageSrc: string,
  assetId: string,
  fallbackGrayHex: string = '#CFD1D4'
): Promise<TripoSquareTilePlan[]> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.crossOrigin = 'anonymous';
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error(`Не удалось загрузить изображение ${imageSrc}`));
    el.src = imageSrc;
  });

  const width = img.naturalWidth || img.width;
  const height = img.naturalHeight || img.height;
  const plans = computeTripoSquareTilePlans(width, height, assetId);

  // Sample corner pixel from the source turnaround so square padding matches seamlessly
  let fillStyle = fallbackGrayHex;
  try {
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = 4;
    sampleCanvas.height = 4;
    const sctx = sampleCanvas.getContext('2d');
    if (sctx) {
      sctx.drawImage(img, 0, 0, 4, 4, 0, 0, 4, 4);
      const pixel = sctx.getImageData(2, 2, 1, 1).data;
      fillStyle = `rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})`;
    }
  } catch {
    fillStyle = fallbackGrayHex;
  }

  for (const plan of plans) {
    const canvas = document.createElement('canvas');
    canvas.width = plan.squareSize;
    canvas.height = plan.squareSize;
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;

    ctx.fillStyle = fillStyle;
    ctx.fillRect(0, 0, plan.squareSize, plan.squareSize);

    const drawX = Math.floor((plan.squareSize - plan.sw) / 2);
    const drawY = Math.floor((plan.squareSize - plan.sh) / 2);
    ctx.drawImage(img, plan.sx, plan.sy, plan.sw, plan.sh, drawX, drawY, plan.sw, plan.sh);

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (blob) {
      triggerBlobDownload(blob, plan.filename);
      await new Promise((r) => window.setTimeout(r, 120));
    }
  }

  return plans;
}
