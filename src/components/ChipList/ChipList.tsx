import { useState, useLayoutEffect, useRef, useCallback } from 'react'
import { Chip } from '../Chip'
import { cn } from '../../utils/cn'
import { useVisibleChipCount } from './useVisibleChipCount'
import styles from './ChipList.module.css'

export interface ChipItem {
  id: string
  label: string
}

export interface ChipListProps {
  items: ChipItem[]
  selectedId?: string | null
  onSelect?: (id: string) => void
  className?: string
}

export function ChipList({
  items,
  selectedId = null,
  onSelect,
  className = '',
}: ChipListProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const measureRef = useRef<HTMLDivElement>(null)
  const moreButtonMeasureRef = useRef<HTMLButtonElement>(null)
  const [popupOpen, setPopupOpen] = useState(false)

  const visibleCount = useVisibleChipCount(
    containerRef,
    measureRef,
    moreButtonMeasureRef,
    items.length
  )

  const visibleItems = items.slice(0, visibleCount)
  const overflowItems = items.slice(visibleCount)
  const showMoreButton = overflowItems.length > 0

  const handleSelect = useCallback(
    (id: string) => {
      onSelect?.(id)
    },
    [onSelect]
  )

  const handleMoreClick = useCallback(() => {
    setPopupOpen((prev) => !prev)
  }, [])

  const handlePopupItemClick = useCallback(
    (id: string) => {
      handleSelect(id)
      setPopupOpen(false)
    },
    [handleSelect]
  )

  const handleClickOutside = useCallback((e: MouseEvent) => {
    const target = e.target as Node
    const popup = document.querySelector('[data-chip-popup]')
    const moreBtn = document.querySelector('[data-chip-more]')
    if (
      popup &&
      !popup.contains(target) &&
      moreBtn &&
      !moreBtn.contains(target)
    ) {
      setPopupOpen(false)
    }
  }, [])

  useLayoutEffect(() => {
    if (popupOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [popupOpen, handleClickOutside])

  return (
    <div ref={containerRef} className={cn(styles.container, className)}>
      <div
        ref={measureRef}
        className={styles.measureContainer}
        aria-hidden="true"
      >
        {items.map((item) => (
          <Chip key={item.id} label={item.label} data-chip />
        ))}
        {items.length > 0 && (
          <Chip
            ref={moreButtonMeasureRef}
            label=""
            variant="more"
            data-chip-more-measure
          />
        )}
      </div>

      <div className={styles.row}>
        {visibleItems.map((item) => (
          <Chip
            key={item.id}
            label={item.label}
            selected={selectedId === item.id}
            onClick={() => handleSelect(item.id)}
            className={styles.chip}
          />
        ))}
        {showMoreButton && (
          <Chip
            label=""
            variant="more"
            onClick={handleMoreClick}
            className={cn(styles.chip, { [styles.moreButtonActive]: popupOpen })}
            data-chip-more
          />
        )}
      </div>

      {popupOpen && overflowItems.length > 0 && (
        <div
          className={styles.popup}
          data-chip-popup
          role="listbox"
          aria-label="Дополнительные чипсы"
        >
          <div className={styles.popupGrid}>
            {overflowItems.map((item) => (
              <Chip
                key={item.id}
                label={item.label}
                selected={selectedId === item.id}
                onClick={() => handlePopupItemClick(item.id)}
                size="small"
                className={styles.popupChip}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
