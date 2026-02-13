'use client';

import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Loader2 } from 'lucide-react';
import type { Variant } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

interface PreviewGalleryProps {
  variants: Variant[];
  isProcessing: boolean;
  sourceFileName?: string;
}

export function PreviewGallery({ variants, isProcessing, sourceFileName }: PreviewGalleryProps) {
  const handleDownload = (variant: Variant) => {
    const link = document.createElement('a');
    link.href = variant.previewUrl;
    link.download = `var.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(variant.previewUrl);
  };

  if (isProcessing) {
    return (
        <div className="w-full mt-12">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-semibold tracking-tight">Generating Variants...</h2>
                <p className="text-muted-foreground">Please wait while we process your image.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array.from({ length: 10 }).map((_, index) => (
                <Card key={index} className="overflow-hidden animate-pulse">
                    <CardContent className="p-0">
                        <Skeleton className="w-full aspect-[3/4]" />
                    </CardContent>
                    <CardHeader>
                         <Skeleton className="h-5 w-3/4" />
                    </CardHeader>
                    <CardFooter>
                        <Skeleton className="h-10 w-full" />
                    </CardFooter>
                </Card>
            ))}
            </div>
      </div>
    );
  }

  if (variants.length === 0) {
    return null;
  }

  return (
    <div className="w-full mt-12">
        <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold tracking-tight">Generated Variants</h2>
            <p className="text-muted-foreground">Download individual variants or use the "Download All" button.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {variants.map((variant) => (
            <Card key={variant.id} className="overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">
            <CardContent className="p-0 flex-grow">
                <div className="w-full aspect-[3/4] relative bg-muted/50">
                    <Image
                    src={variant.previewUrl}
                    alt={`Preview of ${variant.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    style={{ objectFit: 'contain' }}
                    />
                </div>
            </CardContent>
            <div className="p-4">
                <CardTitle className="text-base font-medium truncate mb-4">{variant.name}</CardTitle>
                <CardFooter className="p-0">
                    <Button onClick={() => handleDownload(variant)} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                    </Button>
                </CardFooter>
            </div>
            </Card>
        ))}
        </div>
    </div>
  );
}
