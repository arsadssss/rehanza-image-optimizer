export type StickerConfig = {
  src: string;
  x: number; // as percentage of canvas width from left
  y: number; // as percentage of canvas height from top
  width: number; // as percentage of canvas width
};

export type VariantBackground = 
    | { type: 'color'; color: string }
    | { type: 'image'; src: string };

export type VariantConfig = {
  id: string;
  name: string;
  background: VariantBackground;
  borderColor?: string;
  stickers?: StickerConfig[];
  quality: number; // 0 to 1
};

export type Variant = {
  id: string;
  name: string;
  blob: Blob;
  previewUrl: string;
};
