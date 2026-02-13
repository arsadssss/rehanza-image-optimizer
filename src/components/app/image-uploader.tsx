'use client';

import { useState, useCallback } from 'react';
import type { DragEvent, ChangeEvent } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Folder, UploadCloud } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  isProcessing: boolean;
}

export function ImageUploader({ onImageUpload, isProcessing }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const { toast } = useToast();

  const handleFile = useCallback((file: File | null | undefined) => {
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
    } else if (file) {
      toast({
        variant: 'destructive',
        title: 'Invalid File Type',
        description: 'Please upload an image file (e.g., JPG, PNG, WEBP).',
      });
    }
  }, [onImageUpload, toast]);

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    handleFile(file);
    // Reset file input to allow uploading the same file again
    e.target.value = '';
  };
  
  const handleBrowseClick = () => {
    document.getElementById('file-upload')?.click();
  };

  return (
    <div
      className={cn(
        'relative w-full max-w-lg rounded-2xl border border-slate-700/80 bg-slate-900/50 p-6 text-center shadow-2xl backdrop-blur-lg sm:p-8',
        isDragging && 'border-primary'
      )}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:text-left">
        <div className="rounded-lg bg-primary/10 p-3">
          <Folder className="h-10 w-10 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-foreground">Upload files</h2>
          <p className="text-sm text-muted-foreground">
            Select and upload the files of your choice.
          </p>
        </div>
      </div>

      <label
        htmlFor="file-upload"
        className="relative mt-6 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-700 bg-slate-900/50 p-6 transition-colors hover:border-primary/80 hover:bg-slate-800/50"
      >
        <div className="flex flex-col items-center justify-center">
          <UploadCloud className="mb-3 h-8 w-8 text-muted-foreground" />
          <p className="mb-1 text-sm font-semibold text-foreground">
            Choose a file or drag & drop it here
          </p>
          <p className="text-xs text-muted-foreground">
            PNG, JPG, or WEBP. All processing is done offline.
          </p>
        </div>
        <input
          id="file-upload"
          type="file"
          className="sr-only"
          onChange={handleFileChange}
          accept="image/*"
          disabled={isProcessing}
        />
      </label>

      <div className="mt-6">
        <Button
            onClick={handleBrowseClick}
            disabled={isProcessing}
            className="w-full"
            size="lg"
        >
            Browse File
        </Button>
      </div>
    </div>
  );
}
