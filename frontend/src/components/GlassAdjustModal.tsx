import { Check, Image as ImageIcon, RotateCcw, Settings2, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import {
  DEFAULT_GLASS,
  GLASS_PRESETS,
  loadGlassSettings,
  loadWallpaper,
  matchGlassPreset,
  normalizeGlass,
  saveGlassSettings,
  saveWallpaper,
  WALLPAPER_PRESETS,
  type GlassSettings,
} from '@/lib/glassTheme'
import { cn } from '@/lib/utils'

interface GlassAdjustModalProps {
  open: boolean
  onClose: () => void
}

export function GlassAdjustModal({ open, onClose }: GlassAdjustModalProps) {
  const [settings, setSettings] = useState<GlassSettings>(() => loadGlassSettings())
  const [wallpaper, setWallpaper] = useState<string>(() => loadWallpaper())
  const [customUrl, setCustomUrl] = useState('')

  useEffect(() => {
    if (!open) return
    setSettings(loadGlassSettings())
    setWallpaper(loadWallpaper())

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const activePreset = matchGlassPreset(settings)

  const handleUpdate = (patch: Partial<GlassSettings>) => {
    const next = normalizeGlass({ ...settings, ...patch })
    setSettings(next)
    saveGlassSettings(next)
  }

  const handleSelectWallpaper = (url: string) => {
    setWallpaper(url)
    saveWallpaper(url)
  }

  const handleCustomWallpaper = (e: React.FormEvent) => {
    e.preventDefault()
    if (customUrl.trim()) {
      handleSelectWallpaper(customUrl.trim())
      setCustomUrl('')
    }
  }

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Sesuaikan Efek Kaca"
        className="fixed inset-x-3 top-16 z-50 mx-auto flex max-h-[calc(100dvh-5rem)] max-w-[380px] flex-col overflow-y-auto rounded-3xl border border-border/70 bg-card/95 p-5 text-foreground shadow-2xl backdrop-blur-2xl sm:inset-x-auto sm:top-20 sm:right-6 sm:mx-0 sm:w-[360px] dark:border-white/20 dark:bg-card/85"
      >
        <div className="flex items-center justify-between border-b border-border/60 pb-3 dark:border-white/10">
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-lg bg-primary/15 text-primary">
              <Settings2 className="size-4" />
            </span>
            <h2 className="font-heading text-sm font-bold">Pengaturan Kaca & Latar</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-full hover:bg-accent/60"
            aria-label="Tutup"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-5 text-xs">
          {/* Preset Kaca */}
          <div>
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Preset Kaca
              </label>
              {!activePreset && (
                <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold text-primary">
                  Kustom
                </span>
              )}
            </div>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {GLASS_PRESETS.map((p) => {
                const isActive = activePreset === p.id
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleUpdate(p.value)}
                    className={cn(
                      'h-9 rounded-xl border font-semibold transition-all active:scale-95',
                      isActive
                        ? 'border-primary bg-primary/15 text-primary ring-1 ring-primary/40'
                        : 'border-border/70 bg-secondary/50 text-foreground/80 hover:bg-secondary dark:border-white/15 dark:bg-white/10 dark:hover:bg-white/20',
                    )}
                  >
                    {p.name}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Sliders Kaca */}
          <div className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-secondary/35 p-3.5 dark:border-white/10 dark:bg-white/5">
            <label className="flex flex-col gap-1">
              <span className="flex justify-between font-medium">
                <span>Blur Kaca</span>
                <span className="font-mono text-muted-foreground">{Math.round(settings.blur)}px</span>
              </span>
              <input
                type="range"
                min="0"
                max="40"
                step="1"
                value={settings.blur}
                onChange={(e) => handleUpdate({ blur: Number(e.target.value) })}
                className="cursor-pointer accent-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="flex justify-between font-medium">
                <span>Opasitas</span>
                <span className="font-mono text-muted-foreground">{Math.round(settings.opacity * 100)}%</span>
              </span>
              <input
                type="range"
                min="0.08"
                max="0.9"
                step="0.01"
                value={settings.opacity}
                onChange={(e) => handleUpdate({ opacity: Number(e.target.value) })}
                className="cursor-pointer accent-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="flex justify-between font-medium">
                <span>Saturasi</span>
                <span className="font-mono text-muted-foreground">{Math.round(settings.saturation * 100)}%</span>
              </span>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.05"
                value={settings.saturation}
                onChange={(e) => handleUpdate({ saturation: Number(e.target.value) })}
                className="cursor-pointer accent-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="flex justify-between font-medium">
                <span>Kilau Tepi (Edge Light)</span>
                <span className="font-mono text-muted-foreground">{Math.round(settings.edge * 100)}%</span>
              </span>
              <input
                type="range"
                min="0"
                max="1.0"
                step="0.05"
                value={settings.edge}
                onChange={(e) => handleUpdate({ edge: Number(e.target.value) })}
                className="cursor-pointer accent-primary"
              />
            </label>
          </div>

          {/* Wallpaper Picker */}
          <div>
            <label className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              <ImageIcon className="size-3" />
              <span>Pilihan Latar Belakang (Produksi)</span>
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {WALLPAPER_PRESETS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectWallpaper(item.url)}
                  className={cn(
                    'relative flex h-16 flex-col justify-end overflow-hidden rounded-xl border p-1.5 text-left transition-all',
                    wallpaper === item.url
                      ? 'border-primary ring-2 ring-primary/40'
                      : 'border-border/60 hover:border-primary/40 dark:border-white/10 dark:hover:border-white/30',
                  )}
                >
                  <img src={item.thumbnail} alt="" className="absolute inset-0 size-full object-cover" />
                  <span className="relative z-10 block truncate text-[9.5px] font-bold text-white drop-shadow-md">
                    {item.name}
                  </span>
                  {wallpaper === item.url && (
                    <span className="absolute top-1 right-1 z-10 grid size-4 place-items-center rounded-full bg-primary text-white">
                      <Check className="size-2.5" />
                    </span>
                  )}
                </button>
              ))}
            </div>

            <form onSubmit={handleCustomWallpaper} className="mt-2.5 flex gap-1.5">
              <input
                type="url"
                placeholder="Atau tempel URL gambar kustom..."
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                className="h-9 flex-1 rounded-lg border border-border/70 bg-secondary/40 px-2.5 text-[11px] placeholder:text-muted-foreground focus:outline-primary dark:border-white/15 dark:bg-white/10"
              />
              <button
                type="submit"
                className="h-9 rounded-lg bg-primary px-3 text-[11px] font-semibold text-white hover:brightness-110"
              >
                Pasang
              </button>
            </form>
          </div>

          {/* Reset Button */}
          <button
            type="button"
            onClick={() => handleUpdate(DEFAULT_GLASS)}
            className="mt-1 flex h-9 items-center justify-center gap-1.5 rounded-xl border border-border/70 text-[11px] font-medium text-muted-foreground hover:bg-accent/50 hover:text-foreground dark:border-white/15"
          >
            <RotateCcw className="size-3" />
            <span>Kembalikan Setelan Kaca Bawaan</span>
          </button>
        </div>
      </div>
    </>
  )
}
