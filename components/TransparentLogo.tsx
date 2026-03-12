'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface TransparentLogoProps {
  src: string;
  alt: string;
  className?: string;
}

export default function TransparentLogo({ src, alt, className = '' }: TransparentLogoProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = `/api/proxy-image?url=${encodeURIComponent(src)}`;
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      
      try {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          
          const dist = Math.sqrt(Math.pow(255 - r, 2) + Math.pow(255 - g, 2) + Math.pow(255 - b, 2));
          
          if (dist < 30) {
            data[i + 3] = 0;
          } else if (dist < 70) {
            const alpha = Math.floor(((dist - 30) / 40) * 255);
            data[i + 3] = alpha;
          }
        }
        
        ctx.putImageData(imageData, 0, 0);
      } catch (e) {
        console.error("Canvas error:", e);
        setFallback(true);
      }
    };
    
    img.onerror = () => {
      setFallback(true);
    };
  }, [src, mounted]);

  if (!mounted || fallback) {
    return (
      <Image 
        src={src} 
        alt={alt} 
        fill 
        className={className} 
        referrerPolicy="no-referrer" 
      />
    );
  }

  return <canvas ref={canvasRef} className={`w-full h-full object-contain ${className}`} />;
}
