"use client";

import NextImage, { ImageProps } from "next/image";
import { useState } from "react";

type AppImageProps = ImageProps & {
  fallbackSrc?: string;
};

export function Image({
  src,
  fallbackSrc = "/placeholder.png",
  alt,
  priority,
  ...props
}: AppImageProps) {
  const [error, setError] = useState(false);

  return (
    <NextImage
      {...props}
      src={error ? fallbackSrc : src}
      alt={alt}
      priority={priority}
      loading={priority ? undefined : "lazy"} // ✅ FIX
      onError={() => setError(true)}
    />
  );
}
