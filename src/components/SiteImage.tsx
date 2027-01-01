import { assetUrl } from '@/lib/assetUrl';

type SiteImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function SiteImage({ src, alt, className = '', priority = false }: SiteImageProps) {
  return (
    <img
      src={assetUrl(src)}
      alt={alt}
      className={`h-full w-full object-cover ${className}`}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
