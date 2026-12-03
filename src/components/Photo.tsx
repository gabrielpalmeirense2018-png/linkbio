type Props = {
  name: 'hero' | 'rosto' | 'labios' | 'skincare' | 'olhos' | 'loja';
  alt: string;
  sizes: string;
  ratio: [number, number];
  priority?: boolean;
  position?: string;
  className?: string;
};

/** Fotografia real otimizada (WebP responsivo, dimensões definidas para evitar layout shift). */
export function Photo({ name, alt, sizes, ratio, priority = false, position = 'center', className = '' }: Props) {
  const [w, h] = ratio;
  const srcSet = [400, 720, 1080].map((width) => `/images/${name}-${width}.webp ${width}w`).join(', ');
  return (
    <img
      src={`/images/${name}-720.webp`}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={1080}
      height={Math.round((1080 * h) / w)}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      style={{ objectPosition: position }}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
