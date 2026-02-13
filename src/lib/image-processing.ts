import type { Variant, VariantConfig } from './types';

async function loadImage(src: string): Promise<HTMLImageElement> {
  const img = new Image();
  img.crossOrigin = 'anonymous';

  let imageUrl = src;
  let objectUrlToRevoke: string | null = null;

  // If it's an external URL, fetch it as a blob to avoid canvas tainting.
  if (src.startsWith('http')) {
    try {
      // Using { cache: 'no-store' } to prevent browser caching issues with stickers/backgrounds
      const response = await fetch(src, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const blob = await response.blob();
      objectUrlToRevoke = URL.createObjectURL(blob);
      imageUrl = objectUrlToRevoke;
    } catch (error) {
      console.error(`Failed to fetch and create blob for image: ${src}`, error);
      // We can reject here to stop the whole process for this variant
      return Promise.reject(error);
    }
  }

  return new Promise((resolve, reject) => {
    img.onload = () => {
      if (objectUrlToRevoke) {
        URL.revokeObjectURL(objectUrlToRevoke);
      }
      resolve(img);
    };
    img.onerror = (err) => {
      if (objectUrlToRevoke) {
        URL.revokeObjectURL(objectUrlToRevoke);
      }
      reject(err);
    };
    img.src = imageUrl;
  });
}

export async function generateVariant(
  sourceImageFile: File,
  config: VariantConfig,
  canvasWidth: number,
  canvasHeight: number,
): Promise<Variant> {
  const canvas = document.createElement('canvas');
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Could not get canvas context');
  }

  // 1. Draw border frame by filling the whole canvas
  ctx.fillStyle = config.borderColor || 'transparent';
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // Border thickness is fixed at 25px
  const borderWidth = 25;

  const innerRectX = borderWidth;
  const innerRectY = borderWidth;
  const innerRectWidth = canvasWidth - (borderWidth * 2);
  const innerRectHeight = canvasHeight - (borderWidth * 2);

  // 2. Draw background for the image inside the border
  if (config.background.type === 'color') {
    ctx.fillStyle = config.background.color;
    ctx.fillRect(innerRectX, innerRectY, innerRectWidth, innerRectHeight);
  } else if (config.background.type === 'image' && config.background.src) {
    try {
        const backgroundImage = await loadImage(config.background.src);
        ctx.drawImage(backgroundImage, innerRectX, innerRectY, innerRectWidth, innerRectHeight);
    } catch(e) {
        console.warn(`Could not load background image from ${config.background.src}. Falling back to white.`);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(innerRectX, innerRectY, innerRectWidth, innerRectHeight);
    }
  }

  // 3. Draw Main Image (Aspect-fit, Centered, inside the inner rect)
  const sourceImageUrl = URL.createObjectURL(sourceImageFile);
  const sourceImage = await loadImage(sourceImageUrl);
  URL.revokeObjectURL(sourceImageUrl);

  const ratio = Math.min(innerRectWidth / sourceImage.width, innerRectHeight / sourceImage.height);
  const newWidth = sourceImage.width * ratio;
  const newHeight = sourceImage.height * ratio;
  
  const x = innerRectX + (innerRectWidth - newWidth) / 2;
  const y = innerRectY + (innerRectHeight - newHeight) / 2;
  ctx.drawImage(sourceImage, x, y, newWidth, newHeight);

  // 4. Draw Stickers
  if (config.stickers) {
    for (const stickerConfig of config.stickers) {
      try {
        const stickerImage = await loadImage(stickerConfig.src);
        const stickerWidth = canvasWidth * stickerConfig.width;
        const stickerHeight = (stickerImage.height / stickerImage.width) * stickerWidth;
        const stickerX = canvasWidth * stickerConfig.x;
        const stickerY = canvasHeight * stickerConfig.y;
        ctx.drawImage(stickerImage, stickerX, stickerY, stickerWidth, stickerHeight);
      } catch (e) {
          console.warn(`Could not load sticker from ${stickerConfig.src}. Skipping sticker.`)
      }
    }
  }

  // 5. Export to Blob
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve({
            id: config.id,
            name: config.name,
            blob,
            previewUrl: URL.createObjectURL(blob),
          });
        } else {
          reject(new Error('Canvas to Blob conversion failed'));
        }
      },
      'image/jpeg',
      config.quality
    );
  });
}
