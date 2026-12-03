import type { ComponentType } from 'react'

export interface DockIconProps {
  className?: string
  'aria-hidden'?: boolean
}

/**
 * Ikon 3D clay/glossy squircle untuk MacOS Dock di mobile,
 * terinspirasi dari gaya ikon referensi yang diberikan pengguna.
 */
function SquircleBase({
  id,
  topColor,
  bottomColor,
  rimColor,
}: {
  id: string
  topColor: string
  bottomColor: string
  rimColor: string
}) {
  return (
    <defs>
      <linearGradient id={`${id}-bg`} x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stopColor={topColor} />
        <stop offset="100%" stopColor={bottomColor} />
      </linearGradient>
      <linearGradient id={`${id}-gloss`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
        <stop offset="55%" stopColor="#ffffff" stopOpacity="0.08" />
        <stop offset="100%" stopColor={rimColor} stopOpacity="0.22" />
      </linearGradient>
      <filter id={`${id}-shadow`} x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="2.2" stdDeviation="1.6" floodColor={rimColor} floodOpacity="0.45" />
      </filter>
    </defs>
  )
}

export function HomeDockIcon({ className, ...props }: DockIconProps) {
  const id = 'td-home'
  return (
    <svg viewBox="0 0 64 64" className={className} {...props}>
      <SquircleBase id={id} topColor="#bfe9f7" bottomColor="#7ecae6" rimColor="#1b5e7a" />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-bg)`} />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-gloss)`} />
      <rect x="3" y="3" width="58" height="58" rx="15" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />

      <g filter={`url(#${id}-shadow)`}>
        {/* Chimney */}
        <rect x="40" y="15" width="6" height="11" rx="1.8" fill="#ffffff" stroke="#e11d1d" strokeWidth="1.2" />
        {/* House body */}
        <path
          d="M17 30 L32 18 L47 30 V47.5 A2.5 2.5 0 0 1 44.5 50 H36.5 V39.5 A1.5 1.5 0 0 0 35 38 H29 A1.5 1.5 0 0 0 27.5 39.5 V50 H19.5 A2.5 2.5 0 0 1 17 47.5 Z"
          fill="#ffffff"
        />
        {/* Window */}
        <rect x="27" y="27" width="10" height="8.5" rx="2" fill="#e62222" />
        {/* 3D Red Roof */}
        <path
          d="M12.5 31.5 L30.2 16.4 A2.8 2.8 0 0 1 33.8 16.4 L51.5 31.5"
          fill="none"
          stroke="#e62222"
          strokeWidth="5.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13 30.8 L30.2 16.2 A2.8 2.8 0 0 1 33.8 16.2 L51 30.8"
          fill="none"
          stroke="#ff6b6b"
          strokeOpacity="0.55"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}

export function AttendanceDockIcon({ className, ...props }: DockIconProps) {
  const id = 'td-att'
  return (
    <svg viewBox="0 0 64 64" className={className} {...props}>
      <SquircleBase id={id} topColor="#bbf0e8" bottomColor="#6fd4c4" rimColor="#0f5e53" />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-bg)`} />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-gloss)`} />
      <rect x="3" y="3" width="58" height="58" rx="15" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />

      <g filter={`url(#${id}-shadow)`}>
        {/* Clipboard */}
        <rect x="16" y="16" width="32" height="36" rx="6" fill="#ffffff" />
        {/* Clip */}
        <rect x="24" y="12" width="16" height="7" rx="3.5" fill="#0ea58a" />
        {/* Lines */}
        <rect x="22" y="25" width="20" height="3" rx="1.5" fill="#cceee8" />
        <rect x="22" y="31.5" width="14" height="3" rx="1.5" fill="#cceee8" />
        {/* 3D Check Badge */}
        <circle cx="39" cy="41" r="9" fill="#10b981" />
        <path d="M34.8 41 L37.8 44 L43.5 38" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

export function LeaveDockIcon({ className, ...props }: DockIconProps) {
  const id = 'td-leave'
  return (
    <svg viewBox="0 0 64 64" className={className} {...props}>
      <SquircleBase id={id} topColor="#ffe9b3" bottomColor="#f8c146" rimColor="#8a5a00" />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-bg)`} />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-gloss)`} />
      <rect x="3" y="3" width="58" height="58" rx="15" fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.5" />

      <g filter={`url(#${id}-shadow)`}>
        {/* Calendar body */}
        <rect x="14" y="17" width="36" height="34" rx="7" fill="#ffffff" />
        {/* Red calendar top */}
        <path d="M14 24 A7 7 0 0 1 21 17 H43 A7 7 0 0 1 50 24 V27 H14 Z" fill="#ef4444" />
        {/* Rings */}
        <rect x="22" y="13" width="4" height="8" rx="2" fill="#ffffff" />
        <rect x="38" y="13" width="4" height="8" rx="2" fill="#ffffff" />
        {/* Checkmark */}
        <path d="M24 38.5 L29.5 44 L41 32.5" fill="none" stroke="#f59e0b" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

export function PayrollDockIcon({ className, ...props }: DockIconProps) {
  const id = 'td-pay'
  return (
    <svg viewBox="0 0 64 64" className={className} {...props}>
      <SquircleBase id={id} topColor="#c7dbff" bottomColor="#73a4f5" rimColor="#163d82" />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-bg)`} />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-gloss)`} />
      <rect x="3" y="3" width="58" height="58" rx="15" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />

      <g filter={`url(#${id}-shadow)`}>
        {/* Report sheet */}
        <rect x="15" y="14" width="29" height="36" rx="5.5" fill="#ffffff" />
        {/* Mini bars */}
        <rect x="21" y="34" width="4.5" height="9" rx="1.5" fill="#3b82f6" />
        <rect x="28" y="28" width="4.5" height="15" rx="1.5" fill="#2563eb" />
        <rect x="35" y="23" width="4.5" height="20" rx="1.5" fill="#1d4ed8" />
        {/* Gold coin */}
        <circle cx="43.5" cy="42.5" r="9.5" fill="#f5ce02" stroke="#ffffff" strokeWidth="2" />
        <path d="M43.5 37.5 V47.5 M40.5 40.5 H46.2 M40.5 44.5 H45.8" stroke="#8a6d00" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function ProfileDockIcon({ className, ...props }: DockIconProps) {
  const id = 'td-prof'
  return (
    <svg viewBox="0 0 64 64" className={className} {...props}>
      <SquircleBase id={id} topColor="#dfd4ff" bottomColor="#9c82f2" rimColor="#452b96" />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-bg)`} />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-gloss)`} />
      <rect x="3" y="3" width="58" height="58" rx="15" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />

      <g filter={`url(#${id}-shadow)`}>
        <circle cx="32" cy="24" r="8.5" fill="#ffffff" />
        <path d="M17 48 C17 38.5 23.8 34 32 34 C40.2 34 47 38.5 47 48 A2.5 2.5 0 0 1 44.5 50.5 H19.5 A2.5 2.5 0 0 1 17 48 Z" fill="#ffffff" />
      </g>
    </svg>
  )
}

export function MoreDockIcon({ className, ...props }: DockIconProps) {
  const id = 'td-more'
  return (
    <svg viewBox="0 0 64 64" className={className} {...props}>
      <SquircleBase id={id} topColor="#dce6f4" bottomColor="#96b0d8" rimColor="#163260" />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-bg)`} />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-gloss)`} />
      <rect x="3" y="3" width="58" height="58" rx="15" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />

      <g filter={`url(#${id}-shadow)`}>
        <rect x="16" y="16" width="13.5" height="13.5" rx="4" fill="#ffffff" />
        <rect x="34.5" y="16" width="13.5" height="13.5" rx="4" fill="#f5ce02" />
        <rect x="16" y="34.5" width="13.5" height="13.5" rx="4" fill="#ffffff" />
        <rect x="34.5" y="34.5" width="13.5" height="13.5" rx="4" fill="#ffffff" />
      </g>
    </svg>
  )
}

export function EmployeesDockIcon({ className, ...props }: DockIconProps) {
  const id = 'td-emp'
  return (
    <svg viewBox="0 0 64 64" className={className} {...props}>
      <SquircleBase id={id} topColor="#c5e3ff" bottomColor="#5f9df0" rimColor="#143b7a" />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-bg)`} />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-gloss)`} />
      <rect x="3" y="3" width="58" height="58" rx="15" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />

      <g filter={`url(#${id}-shadow)`}>
        {/* Back person */}
        <circle cx="41" cy="24" r="6" fill="#e2efff" />
        <path d="M33 44.5 C33 37.5 37 34.5 42 34.5 C47 34.5 50 37.5 50 44.5 A2 2 0 0 1 48 46.5 H35 A2 2 0 0 1 33 44.5 Z" fill="#e2efff" />
        {/* Front person */}
        <circle cx="26" cy="23.5" r="7.5" fill="#ffffff" />
        <path d="M13.5 46.5 C13.5 37.8 19.2 33.5 26 33.5 C32.8 33.5 38.5 37.8 38.5 46.5 A2.5 2.5 0 0 1 36 49 H16 A2.5 2.5 0 0 1 13.5 46.5 Z" fill="#ffffff" />
      </g>
    </svg>
  )
}

export function SettingsDockIcon({ className, ...props }: DockIconProps) {
  const id = 'td-set'
  return (
    <svg viewBox="0 0 64 64" className={className} {...props}>
      <SquircleBase id={id} topColor="#d6dfec" bottomColor="#7a90b3" rimColor="#1c2c47" />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-bg)`} />
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id}-gloss)`} />
      <rect x="3" y="3" width="58" height="58" rx="15" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />

      <g filter={`url(#${id}-shadow)`}>
        <path
          d="M28.8 14 H35.2 L36.6 19.1 A13.5 13.5 0 0 1 40.3 20.6 L44.9 18 L49.4 22.5 L46.8 27.1 A13.5 13.5 0 0 1 48.3 30.8 L53.4 32.2 V38.6 L48.3 40 A13.5 13.5 0 0 1 46.8 43.7 L49.4 48.3 L44.9 52.8 L40.3 50.2 A13.5 13.5 0 0 1 36.6 51.7 L35.2 56.8 H28.8 L27.4 51.7 A13.5 13.5 0 0 1 23.7 50.2 L19.1 52.8 L14.6 48.3 L17.2 43.7 A13.5 13.5 0 0 1 15.7 40 L10.6 38.6 V32.2 L15.7 30.8 A13.5 13.5 0 0 1 17.2 27.1 L14.6 22.5 L19.1 18 L23.7 20.6 A13.5 13.5 0 0 1 27.4 19.1 Z"
          transform="translate(0 -3.4)"
          fill="#ffffff"
        />
        <circle cx="32" cy="32" r="7.2" fill="#f5ce02" stroke="#1c2c47" strokeOpacity="0.2" strokeWidth="1.5" />
      </g>
    </svg>
  )
}

const DOCK_ICON_BY_PATH: Record<string, ComponentType<DockIconProps>> = {
  '/': HomeDockIcon,
  '/beranda': HomeDockIcon,
  '/absensi': AttendanceDockIcon,
  '/absensi-saya': AttendanceDockIcon,
  '/izin': LeaveDockIcon,
  '/izin-saya': LeaveDockIcon,
  '/gaji': PayrollDockIcon,
  '/karyawan': EmployeesDockIcon,
  '/pengaturan': SettingsDockIcon,
  '/profil': ProfileDockIcon,
}

export function getDockIcon(path: string): ComponentType<DockIconProps> {
  return DOCK_ICON_BY_PATH[path] ?? MoreDockIcon
}
