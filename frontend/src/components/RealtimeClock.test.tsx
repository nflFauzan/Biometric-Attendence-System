import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { RealtimeClock } from './RealtimeClock'

describe('RealtimeClock', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 4, 8, 5, 9)) // 4 Des 2026, 08:05:09
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('menampilkan jam saat ini dengan format HH:mm:ss dan memperbarui tiap detik', () => {
    render(<RealtimeClock />)

    expect(screen.getByText('08:05:09')).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(1000)
    })

    expect(screen.getByText('08:05:10')).toBeInTheDocument()
  })
})
