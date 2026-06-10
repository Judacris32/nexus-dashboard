import { cn } from '../../utils/cn'

interface Props {
  children: React.ReactNode
  className?: string
  padding?: boolean
}

export default function Card({ children, className, padding = true }: Props) {
  return (
    <div className={cn('bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl', padding && 'p-5', className)}>
      {children}
    </div>
  )
}
