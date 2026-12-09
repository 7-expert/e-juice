import React, { useState } from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  aspectClass?: string;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  priority = false,
  className = '',
  aspectClass = 'aspect-square',
}) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-bone ${aspectClass} ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-bone animate-pulse" aria-hidden="true" />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
