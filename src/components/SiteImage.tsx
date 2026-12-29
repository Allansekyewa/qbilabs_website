type SiteImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function SiteImage({ src, alt, className = '', priority = false }: SiteImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={`h-full w-full object-cover ${className}`}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
