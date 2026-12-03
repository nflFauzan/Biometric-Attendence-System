import { beforeEach, describe, expect, it } from 'vitest'
import {
  GLASS_PRESETS,
  initGlassTheme,
  loadGlassSettings,
  saveGlassSettings,
  loadWallpaper,
  saveWallpaper,
  WALLPAPER_PRESETS,
} from '../lib/glassTheme'

describe('Glass Theme State Manager', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.style.removeProperty('--gw-blur')
    document.documentElement.style.removeProperty('--gw-opacity')
    document.documentElement.style.removeProperty('--gw-saturation')
    document.documentElement.style.removeProperty('--gw-edge')
  })

  it('mengembalikan nilai bawaan jika localStorage kosong', () => {
    const s = loadGlassSettings()
    expect(s.blur).toBeGreaterThan(0)
    expect(s.opacity).toBeGreaterThan(0)
    expect(loadWallpaper()).toBe(WALLPAPER_PRESETS[0].url)
  })

  it('menormalkan nilai yang korup di localStorage ke rentang aman', () => {
    localStorage.setItem('takka_glass_settings', JSON.stringify({ blur: 999, opacity: -5 }))
    const s = loadGlassSettings()
    expect(s.blur).toBeLessThanOrEqual(40)
    expect(s.opacity).toBeGreaterThanOrEqual(0.08)
  })

  it('menyimpan dan memuat preferensi wallpaper', () => {
    saveGlassSettings({ blur: 15, opacity: 0.25, saturation: 1.2, tint: '#ffffff', edge: 0.7 })
    expect(loadGlassSettings().blur).toBe(15)
    saveWallpaper('https://example.com/custom.jpg')
    expect(loadWallpaper()).toBe('https://example.com/custom.jpg')
  })

  it('initGlassTheme menerapkan preset Solid tersimpan ke DOM saat halaman dimuat ulang', () => {
    const solid = GLASS_PRESETS.find((p) => p.id === 'solid')!
    localStorage.setItem('takka_glass_settings', JSON.stringify(solid.value))

    initGlassTheme()

    expect(document.documentElement.style.getPropertyValue('--gw-blur')).toBe(`${solid.value.blur}px`)
    expect(document.documentElement.style.getPropertyValue('--gw-opacity')).toBe(`${solid.value.opacity}`)
    expect(document.documentElement.style.getPropertyValue('--gw-saturation')).toBe(`${solid.value.saturation}`)
    expect(document.documentElement.style.getPropertyValue('--gw-edge')).toBe(`${solid.value.edge}`)
  })
})
