"use client";

import React, { useState } from "react";
import Image, { ImageProps } from "next/image";
import { Car } from "lucide-react";

interface ImageWithFallbackProps extends Omit<ImageProps, "onError"> {
  fallbackSrc?: string;
  fallbackIcon?: React.ReactNode;
}

export function ImageWithFallback({
  src,
  alt,
  fallbackSrc,
  fallbackIcon,
  className,
  ...rest
}: ImageWithFallbackProps) {
  const [error, setError] = useState(false);

  if (error) {
    if (fallbackSrc) {
      return (
        <Image
          src={fallbackSrc}
          alt={alt}
          className={className}
          onError={() => setError(true)}
          {...rest}
        />
      );
    }

    return (
      <div className={`bg-slate-100 flex flex-col items-center justify-center text-slate-400 p-4 ${className || ""}`}>
        {fallbackIcon || <Car className="w-8 h-8 text-slate-400 mb-1" />}
        <span className="text-[11px] text-slate-500 font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      {...rest}
    />
  );
}
