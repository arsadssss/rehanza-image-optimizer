'use client';

import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export function PWALoader() {
  const { toast } = useToast();
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(registration => {
          console.log('SW registered: ', registration);
        }).catch(registrationError => {
          console.log('SW registration failed: ', registrationError);
          toast({
            variant: 'destructive',
            title: 'Offline mode failed',
            description: 'The app could not be prepared for offline use.',
          });
        });
      });
    }
  }, [toast]);

  return null;
}
