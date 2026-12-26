import { showImagePlaceholders } from '../config'

type Props = { src: string; alt: string; file: string; className?: string }

// Shows the image when src is set. Otherwise shows a labelled placeholder (see showImagePlaceholders in config.ts).
export default function ImageSlot({ src, alt, file, className = '' }: Props) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        width="800"
        height="600"
        loading="lazy"
        decoding="async"
        className={`aspect-[4/3] w-full rounded-2xl border border-accent/15 object-cover ${className}`}
      />
    )
  }
  if (!showImagePlaceholders) return null
  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex aspect-[4/3] w-full flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-accent/40 bg-tint p-4 text-center ${className}`}
    >
      <span className="text-sm font-bold text-accent-dark">Image placeholder</span>
      <span className="text-xs text-slate-600">
        Add /public/images/{file}, then set its src in config.ts
      </span>
    </div>
  )
}
