type ClassValue = string | undefined | null | false

/**
 * Объединяет имена классов, поддерживает условное применение по boolean.
 *
 * @example
 * cn('foo', 'bar')                    // => 'foo bar'
 * cn('foo', isActive && 'active')     // => 'foo' или 'foo active'
 * cn({ active: true, disabled: false }) // => 'active'
 * cn('base', className)               // => 'base' + внешний className
 */
export function cn(...inputs: (ClassValue | Record<string, boolean>)[]): string {
  return inputs
    .flatMap((input) => {
      if (typeof input === 'object' && input !== null) {
        return Object.entries(input)
          .filter(([, value]) => Boolean(value))
          .map(([key]) => key)
      }
      return input
    })
    .filter(Boolean)
    .join(' ')
}
