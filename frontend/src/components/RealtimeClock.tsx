import { Clock } from 'lucide-react'
import { useEffect, useState } from 'react'

import { cn } from '@/lib/utils'

const WEEKDAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

function formatClock(date: Date): { time: string; dateLabel: string } {
  const pad = (n: number) => String(n).padStart(2, '0')
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
  const dateLabel = `${WEEKDAYS[date.getDay()]}, ${date.getDate()} ${MONTHS[date.getMonth()]}`
  return { time, dateLabel }
}

/** Jam digital realtime di topbar agar pengguna selalu melihat waktu perangkat saat ini. */
export function RealtimeClock({ className }: { className?: string }) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const { time, dateLabel } = formatClock(now)

  return (
    <div
      aria-label={`Waktu sekarang ${dateLabel} ${time}`}
      className={cn(
        'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-border/50 bg-secondary/45 px-2.5 text-xs font-semibold text-foreground shadow-xs dark:border-white/15 dark:bg-white/10',
        className,
      )}
    >
      <Clock aria-hidden="true" className="size-3.5 shrink-0 text-gold-500" />
      <span className="hidden text-[11px] font-medium text-muted-foreground lg:inline">{dateLabel}</span>
      <span aria-hidden="true" className="hidden text-muted-foreground/50 lg:inline">
        •
      </span>
      <time dateTime={now.toISOString()} className="font-mono tabular-nums tracking-tight">
        {time}
      </time>
    </div>
  )
}
