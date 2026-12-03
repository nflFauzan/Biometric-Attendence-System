// Pasang tema dan pengaturan kaca sebelum halaman tampil agar tidak berkedip saat refresh (docs/rencana-tema-kaca.md §4).
// Logikanya sama dengan src/lib/theme.ts dan src/lib/glassTheme.ts; kunci penyimpanan harus sama.
try {
  var tema = localStorage.getItem('tema')
  var gelap = tema === 'dark' || (tema !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('dark', gelap)
  document.documentElement.style.colorScheme = gelap ? 'dark' : 'light'

  var rawGlass = localStorage.getItem('takka_glass_settings')
  if (rawGlass) {
    var g = JSON.parse(rawGlass)
    var clamp = function (v, min, max, fb) {
      var n = typeof v === 'number' ? v : parseFloat(String(v))
      return isFinite(n) ? Math.min(max, Math.max(min, n)) : fb
    }
    var rootStyle = document.documentElement.style
    rootStyle.setProperty('--gw-blur', clamp(g.blur, 0, 40, 22) + 'px')
    rootStyle.setProperty('--gw-opacity', String(clamp(g.opacity, 0.08, 0.9, 0.3)))
    rootStyle.setProperty('--gw-saturation', String(clamp(g.saturation, 0.5, 2.0, 1.25)))
    rootStyle.setProperty('--gw-edge', String(clamp(g.edge, 0, 1.0, 0.6)))
    if (typeof g.tint === 'string' && /^#[0-9a-f]{6}$/i.test(g.tint)) {
      rootStyle.setProperty('--gw-tint', g.tint)
    }
  }
} catch {
  // localStorage diblokir: biarkan bawaan, aplikasi akan menyesuaikan setelah dimuat.
}
