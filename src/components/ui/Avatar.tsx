import { cn } from '../../utils/cn'

const colors = [
  'bg-blue-500/20 text-blue-400',
  'bg-purple-500/20 text-purple-400',
  'bg-green-500/20 text-green-400',
  'bg-amber-500/20 text-amber-400',
  'bg-pink-500/20 text-pink-400',
  'bg-teal-500/20 text-teal-400',
]

interface Props {
  initials: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export default function Avatar({ initials, size = 'md', className }: Props) {
  const colorIndex = initials.charCodeAt(0) % colors.length
  const sizes = { sm: 'w-7 h-7 text-xs', md: 'w-9 h-9 text-sm', lg: 'w-12 h-12 text-base' }
  return (
    <div className={cn('rounded-full flex items-center justify-center font-semibold flex-shrink-0', colors[colorIndex], sizes[size], className)}>
      {initials}
    </div>
  )
}
