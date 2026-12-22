/** Illustration with small WebP sizes. The original JPEG stays as the fallback. */
export function PlateImage({
  src,
  alt,
  sizes,
  eager = false,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const base = src.match(/^(\/media\/[a-z]+)\.jpg$/)?.[1];
  return (
    <img
      src={src}
      srcSet={base ? `${base}-640.webp 640w, ${base}-1280.webp 1280w` : undefined}
      sizes={base ? sizes : undefined}
      alt={alt}
      width={1728}
      height={1152}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
}
