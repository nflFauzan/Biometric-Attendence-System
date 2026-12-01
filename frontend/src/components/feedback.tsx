import { AlertCircle, Inbox } from 'lucide-react'
import type { ReactNode } from 'react'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { cn } from '@/lib/utils'

/** Pesan error yang tetap tampil sampai masalahnya selesai (docs/design-system.md §6.7). */
export function ErrorAlert({ message, className }: { message: string; className?: string }) {
  return (
    <Alert variant="destructive" className={cn('border-danger/25 bg-danger-bg text-danger', className)}>
      <AlertCircle />
      <AlertDescription className="text-danger">{message}</AlertDescription>
    </Alert>
  )
}

/** Keadaan kosong: ikon semantik netral, satu kalimat, dan satu aksi (§6.13). */
export function EmptyState({ message, action }: { message: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
      <div
        aria-hidden="true"
        className="flex size-12 items-center justify-center rounded-xl bg-steel-100/80 text-muted-foreground/70 shadow-xs ring-1 ring-black/5 dark:bg-secondary/60 dark:text-muted-foreground/50 dark:ring-white/10"
      >
        <Inbox className="size-6 stroke-[1.75]" />
      </div>
      <p className="text-sm text-muted-foreground">{message}</p>
      {action}
    </div>
  )
}

/** Placeholder berbentuk baris selama data dimuat. */
export function SkeletonLines({ count = 3 }: { count?: number }) {
  return (
    <div className="flex flex-col gap-3 p-4" aria-busy="true" aria-label="Memuat">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="h-9 animate-pulse rounded-md bg-steel-100 dark:bg-secondary" />
      ))}
    </div>
  )
}
