import Image from 'next/image'
import { cn } from '@/lib/cn'

export type EquipoFotoSize = { width: number; height: number }

type Props = {
  src: string
  alt: string
  size: EquipoFotoSize
  /** gallery = tres en fila; feature = bloque imagen + texto */
  layout?: 'gallery' | 'feature'
  priority?: boolean
  className?: string
}

export default function EquipoNotariaFotoContenida({
  src,
  alt,
  size,
  layout = 'feature',
  priority = false,
  className,
}: Props) {
  const isGallery = layout === 'gallery'

  return (
    <div
      className={cn(
        'flex w-full items-center justify-center rounded-2xl bg-gray-50 p-2 sm:p-2.5 ring-1 ring-black/5',
        isGallery ? 'shadow-md min-h-[200px] sm:min-h-[220px]' : 'shadow-lg mx-auto max-w-[min(100%,540px)] lg:mx-0 lg:max-w-none',
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={size.width}
        height={size.height}
        quality={isGallery ? 82 : 85}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        decoding="async"
        className={cn(
          'h-auto w-full object-contain rounded-xl',
          isGallery
            ? 'max-h-[min(56vw,248px)] sm:max-h-[260px] md:max-h-[280px]'
            : 'max-h-[min(68vh,400px)] sm:max-h-[min(62vh,460px)] lg:max-h-[min(520px,70vh)]',
        )}
        sizes={
          isGallery
            ? '(max-width: 768px) calc(100vw - 2.5rem), (max-width: 1024px) 45vw, 280px'
            : '(max-width: 640px) calc(100vw - 2.5rem), (max-width: 1024px) min(540px, 90vw), 520px'
        }
      />
    </div>
  )
}