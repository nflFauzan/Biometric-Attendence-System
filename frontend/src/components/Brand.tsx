import { cn } from '@/lib/utils'

/**
 * Logo simbolik resmi Takka Steel (rasio 1:1).
 * `tone` menyesuaikan varian putih (latar gelap/kaca navy) atau warna asli (latar terang).
 */
export function BrandMark({ tone = 'dark', className }: { tone?: 'light' | 'dark'; className?: string }) {
  const isDark = tone === 'dark'
  return (
    <img
      src={isDark ? '/brand/takka-mark-white.png' : '/brand/takka-mark-color.png'}
      alt="Takka Steel"
      className={cn('size-8 shrink-0 object-contain', className)}
    />
  )
}

/**
 * Wordmark resmi "TAKKA STEEL" dengan keterangan aplikasi.
 * `tone` menyesuaikan aset logo untuk latar gelap (`tone='dark'`) atau latar terang (`tone='light'`).
 */
export function Wordmark({ tone = 'light', className }: { tone?: 'light' | 'dark'; className?: string }) {
  const isDark = tone === 'dark'
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <img
        src={isDark ? '/brand/takka-logo-dark.png' : '/brand/takka-logo-light.png'}
        alt="TAKKA STEEL"
        className="h-8 w-auto object-contain"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-heading text-[10px] font-semibold tracking-[0.16em] uppercase',
            isDark ? 'text-steel-300' : 'text-muted-foreground',
          )}
        >
          Absensi &amp; Penggajian
        </span>
      </span>
    </div>
  )
}
