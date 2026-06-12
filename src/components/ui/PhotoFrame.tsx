interface PhotoFrameProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

export function PhotoFrame({ src, alt, caption, className = '' }: PhotoFrameProps) {
  return (
    <figure className={`group ${className}`}>
      <div className="relative rounded-2xl overflow-hidden border-3 border-aqua/40 shadow-lg group-hover:border-aqua group-hover:shadow-aqua/20 group-hover:shadow-xl transition-all duration-300">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-sm font-semibold text-navy/70">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
