import Image from "next/image";
import type { Photo } from "@/content/types";

type PhotoFrameProps = { photo: Photo; sizes: string; className?: string; preload?: boolean };

/** Keeps the photo's shape from the start, so swapping in a real one moves nothing. */
export function PhotoFrame({ photo, sizes, className = "", preload }: PhotoFrameProps) {
  const { src, alt, width, height } = photo;
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      style={{ aspectRatio: `${width} / ${height}` }}
      className={`h-auto w-full rounded-panel object-cover ${className}`}
    />
  );
}
