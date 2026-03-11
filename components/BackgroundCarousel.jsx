'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function BackgroundCarousel({ images, interval = 5000 }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <div className="fixed inset-0 -z-10">
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={img}
            alt={`Background ${index + 1}`}
            fill
            priority={index === 0}
            quality={85}
            className="object-cover"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-black/50" />
    </div>
  );
}
