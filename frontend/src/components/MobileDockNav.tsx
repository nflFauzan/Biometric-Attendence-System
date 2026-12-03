/*
 * From Uiverse.io by ParasSalunke - https://uiverse.io/ParasSalunke/calm-skunk-54
 * MIT License, Copyright (c) ParasSalunke (Paras Nitin Salunke)
 */
import { NavLink } from 'react-router'

import { getDockIcon, MoreDockIcon } from '@/components/DockIcons'
import { cn } from '@/lib/utils'
import type { MenuItem } from '@/navigation'

interface MobileDockNavProps {
  items: MenuItem[]
  onOpenMore: () => void
}

/**
 * Navigasi bawah mobile bergaya MacOS Dock (adaptasi Uiverse.io ParasSalunke/calm-skunk-54)
 * dengan ikon 3D squircle custom dan indikator titik aktif.
 */
export function MobileDockNav({ items, onOpenMore }: MobileDockNavProps) {
  return (
    <nav
      aria-label="Menu bawah"
      className="takka-dock-stage fixed inset-x-0 bottom-[calc(0.65rem+env(safe-area-inset-bottom))] z-30 flex items-center justify-center px-3 md:hidden"
    >
      <div className="takka-dock" role="toolbar" aria-label="Navigasi cepat">
        <div className="takka-dock__row">
          {items.map((item) => {
            const Icon = getDockIcon(item.path)
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  cn('takka-dock__item', isActive && 'takka-dock__item--active')
                }
              >
                <span className="takka-dock__icon-wrap">
                  <Icon aria-hidden={true} className="takka-dock__svg" />
                </span>
                <span className="takka-dock__label">{item.label}</span>
                <span className="takka-dock__dot" aria-hidden="true" />
              </NavLink>
            )
          })}

          <button
            type="button"
            onClick={onOpenMore}
            className="takka-dock__item"
          >
            <span className="takka-dock__icon-wrap">
              <MoreDockIcon aria-hidden={true} className="takka-dock__svg" />
            </span>
            <span className="takka-dock__label">Lainnya</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
