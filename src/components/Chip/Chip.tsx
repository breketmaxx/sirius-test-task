import { forwardRef, ButtonHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'
import styles from './Chip.module.css'

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string
  selected?: boolean
  onClick?: () => void
  className?: string
  variant?: 'default' | 'more'
  size?: 'default' | 'small'
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(
  (
    {
      label,
      selected = false,
      onClick,
      className = '',
      variant = 'default',
      size = 'default',
      ...rest
    },
    ref
  ) => {
    const content = variant === 'more' ? (
      <span className={styles.ellipsis} aria-label="Показать ещё">⋯</span>
    ) : (
      label
    )

    return (
      <button
        ref={ref}
        type="button"
        className={cn(styles.chip, styles[size], { [styles.selected]: selected }, className)}
        onClick={onClick}
        aria-pressed={selected}
        {...rest}
      >
        {content}
      </button>
    )
  }
)

Chip.displayName = 'Chip'
