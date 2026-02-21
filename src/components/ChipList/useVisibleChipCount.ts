import { useState, useCallback, useLayoutEffect, RefObject } from 'react'

const GAP = 8

export function useVisibleChipCount(
  containerRef: RefObject<HTMLDivElement | null>,
  measureRef: RefObject<HTMLDivElement | null>,
  moreButtonMeasureRef: RefObject<HTMLButtonElement | null>,
  itemsCount: number
): number {
  const [visibleCount, setVisibleCount] = useState(itemsCount)

  const updateVisibleCount = useCallback(() => {
    const container = containerRef.current
    const measureContainer = measureRef.current
    if (!container || !measureContainer || itemsCount === 0) {
      setVisibleCount(itemsCount)
      return
    }

    const containerWidth = container.clientWidth
    const chipElements = measureContainer.querySelectorAll('[data-chip]')
    const chipWidths: number[] = []
    chipElements.forEach((el) => {
      chipWidths.push((el as HTMLElement).offsetWidth)
    })

    if (chipWidths.length === 0) {
      setVisibleCount(0)
      return
    }

    const moreButtonWidth = moreButtonMeasureRef.current?.offsetWidth ?? 48

    let totalWidth = 0
    for (let i = 0; i < chipWidths.length; i++) {
      totalWidth += chipWidths[i] + (i > 0 ? GAP : 0)
    }
    if (totalWidth <= containerWidth) {
      setVisibleCount(itemsCount)
      return
    }

    const availableWidth = containerWidth - moreButtonWidth - GAP
    let usedWidth = 0
    let count = 0
    for (let i = 0; i < chipWidths.length; i++) {
      const needWidth = chipWidths[i] + (count > 0 ? GAP : 0)
      if (usedWidth + needWidth <= availableWidth) {
        usedWidth += needWidth
        count++
      } else {
        break
      }
    }
    setVisibleCount(count)
  }, [itemsCount])

  useLayoutEffect(() => {
    updateVisibleCount()

    const resizeObserver = new ResizeObserver(updateVisibleCount)
    const container = containerRef.current
    if (container) {
      resizeObserver.observe(container)
    }
    return () => resizeObserver.disconnect()
  }, [updateVisibleCount, containerRef])

  return visibleCount
}
