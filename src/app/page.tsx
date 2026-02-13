'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import Image from 'next/image';
import { ImageUploader } from '@/components/app/image-uploader';
import { PreviewGallery } from '@/components/app/preview-gallery';
import { generateVariant } from '@/lib/image-processing';
import type { Variant, VariantConfig } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const sticker1 = PlaceHolderImages.find(img => img.id === 'sticker-1');
const bestsellingSticker = PlaceHolderImages.find(img => img.id === 'bestselling-sticker');
const grabOfferSticker = PlaceHolderImages.find(img => img.id === 'grab-offer-sticker');
const bigSaleSticker = PlaceHolderImages.find(img => img.id === 'big-sale-sticker');
const newSticker1 = PlaceHolderImages.find(img => img.id === 'new-sticker-1');
const newSticker2 = PlaceHolderImages.find(img => img.id === 'new-sticker-2');
const newSticker3 = PlaceHolderImages.find(img => img.id === 'new-sticker-3');
const newSticker4 = PlaceHolderImages.find(img => img.id === 'new-sticker-4');
const outdoorBackground = PlaceHolderImages.find(img => img.id === 'outdoor-background-1');


export default function Home() {
  const [sourceImage, setSourceImage] = useState<File | null>(null);
  const [variants, setVariants] = useState<Variant[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const variantConfigs: VariantConfig[] = useMemo(() => [
    {
      id: 'A',
      name: 'Lime Border',
      background: { type: 'color', color: '#FFFFFF' },
      borderColor: '#A8D08D', // Lime Green
      quality: 0.8,
    },
    {
      id: 'B',
      name: 'Purple Border + Sticker 1',
      background: { type: 'color', color: '#FFFFFF' },
      borderColor: '#B4A7D6', // Purple
      stickers: sticker1 ? [{
        src: sticker1.imageUrl,
        x: 0.75, // bottom-right area
        y: 0.75,
        width: 0.35,
      }] : [],
      quality: 0.8,
    },
    {
      id: 'C',
      name: 'Outdoor BG + Cyan Border',
      background: { type: 'image', src: outdoorBackground?.imageUrl || '' },
      borderColor: '#4FC3F7', // Cyan
      quality: 0.82,
    },
    {
      id: 'D',
      name: 'Outdoor BG + Blue Border + Sticker 2',
      background: { type: 'image', src: outdoorBackground?.imageUrl || '' },
      borderColor: '#6FA8DC', // Blue
      stickers: bigSaleSticker ? [{
        src: bigSaleSticker.imageUrl,
        x: 0.65, // right-center
        y: 0.4,
        width: 0.35,
      }] : [],
      quality: 0.82,
    },
    {
      id: 'E',
      name: 'Promotional (Magenta Border) + Sticker 3',
      background: { type: 'color', color: '#FFFFFF' },
      borderColor: '#F06292', // Magenta/Pink
      stickers: [
        ...(bestsellingSticker ? [{ src: bestsellingSticker.imageUrl, x: 0.7, y: 0.75, width: 0.35 }] : []),
      ],
      quality: 0.78,
    },
    {
      id: 'F',
      name: 'Red Border + Sticker 4',
      background: { type: 'color', color: '#FFFFFF' },
      borderColor: '#EF5350', // Red
      stickers: grabOfferSticker ? [{
        src: grabOfferSticker.imageUrl,
        x: 0.05,
        y: 0.75,
        width: 0.35,
      }] : [],
      quality: 0.8,
    },
    {
      id: 'G',
      name: 'Outdoor BG + Yellow Border + Sticker 5',
      background: { type: 'image', src: outdoorBackground?.imageUrl || '' },
      borderColor: '#FFEB3B', // Yellow
      stickers: newSticker1 ? [{ src: newSticker1.imageUrl, x: 0.7, y: 0.1, width: 0.35 }] : [],
      quality: 0.82,
    },
    {
      id: 'H',
      name: 'Orange Border + Sticker 6',
      background: { type: 'color', color: '#FFFFFF' },
      borderColor: '#FFA726', // Orange
      stickers: [
        ...(newSticker2 ? [{ src: newSticker2.imageUrl, x: 0.1, y: 0.1, width: 0.35 }] : []),
      ],
      quality: 0.78,
    },
    {
      id: 'I',
      name: 'Outdoor BG + Magenta + Sticker 7',
      background: { type: 'image', src: outdoorBackground?.imageUrl || '' },
      borderColor: '#F06292', // Magenta/Pink
      stickers: newSticker3 ? [{
        src: newSticker3.imageUrl,
        x: 0.7,
        y: 0.75,
        width: 0.35,
      }] : [],
      quality: 0.82,
    },
    {
      id: 'J',
      name: 'Teal Border + Sticker 8',
      background: { type: 'color', color: '#FFFFFF' },
      borderColor: '#26A69A', // Teal
      stickers: newSticker4 ? [{ src: newSticker4.imageUrl, x: 0.1, y: 0.75, width: 0.35 }] : [],
      quality: 0.8,
    },
  ], [sticker1, bestsellingSticker, grabOfferSticker, bigSaleSticker, newSticker1, newSticker2, newSticker3, newSticker4, outdoorBackground]);

  const handleImageUpload = (file: File | null) => {
    setSourceImage(file);
    setVariants([]);
    setError(null);
  };

  const processImage = useCallback(async () => {
    if (!sourceImage) return;

    setIsProcessing(true);
    setError(null);
    setVariants([]);

    const image = new window.Image();
    const objectUrl = URL.createObjectURL(sourceImage);
    image.src = objectUrl;

    image.onload = async () => {
      URL.revokeObjectURL(objectUrl);
      
      const canvasWidth = image.naturalWidth;
      const canvasHeight = image.naturalHeight;

      try {
        const generatedVariants = await Promise.all(
          variantConfigs.map(config => generateVariant(sourceImage, config, canvasWidth, canvasHeight))
        );
        setVariants(generatedVariants);
      } catch (err) {
        console.error(err);
        setError('An error occurred during image processing. Please try a different image.');
      } finally {
        setIsProcessing(false);
      }
    };
    
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      setError('Could not load the image to determine its dimensions. Please try another file.');
      setIsProcessing(false);
    }

  }, [sourceImage, variantConfigs]);

  useEffect(() => {
    if (sourceImage) {
      processImage();
    }
  }, [sourceImage, processImage]);
  
  const handleDownloadAll = () => {
    variants.forEach((variant) => {
      const link = document.createElement('a');
      link.href = variant.previewUrl;
      link.download = `var.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };

  const handleReset = () => {
    setSourceImage(null);
    setVariants([]);
    setError(null);
  };

  return (
    <main className="flex min-h-dvh w-full flex-col items-center p-4">
      <header className="w-full max-w-7xl self-start px-4 py-4">
        <div className="flex items-center gap-3">
          <Image src="https://drive.google.com/uc?export=view&id=1V-someO7a4S5-_wsXX1Iq88a8my0qOCP" alt="Rehanza Logo" width={32} height={32} />
          <span className="font-headline text-2xl font-bold text-white">REHANZA</span>
        </div>
      </header>
      <div className="flex flex-1 flex-col items-center justify-center">
        {!sourceImage ? (
          <div className="flex flex-col items-center gap-8 text-center">
            <div className="mb-4 max-w-2xl">
              <h1 className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Rehanza Image Optimizer
              </h1>
              <p className="mt-4 text-lg text-slate-300">
                Process your product images to meet Rehanza's specifications and potentially lower shipping costs. All processing happens offline in your browser.
              </p>
            </div>
            <ImageUploader onImageUpload={handleImageUpload} isProcessing={isProcessing} />
          </div>
        ) : (
          <div className="flex w-full max-w-7xl flex-col items-center gap-8 py-8">
              <div className="relative w-48 h-64 rounded-lg overflow-hidden shadow-lg border-4 border-slate-700">
                  <Image src={URL.createObjectURL(sourceImage)} alt="Uploaded preview" fill style={{ objectFit: 'cover' }} />
              </div>

              {variants.length > 0 && (
                  <div className="flex gap-4">
                      <Button onClick={handleReset} variant="outline">
                          Upload New Image
                      </Button>
                      <Button onClick={handleDownloadAll} variant="default">
                          <Download className="mr-2 h-4 w-4" />
                          Download All
                      </Button>
                  </div>
              )}
              
              {error && <p className="text-center text-destructive mt-4">{error}</p>}

              <PreviewGallery variants={variants} isProcessing={isProcessing} sourceFileName={sourceImage?.name} />
          </div>
        )}
      </div>
    </main>
  );
}
