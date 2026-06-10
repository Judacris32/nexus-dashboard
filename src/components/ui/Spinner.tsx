import { cn } from '../../utils/cn'

export default function Spinner({ className }: { className?: string }) {
  return (
    <div className={cn('w-5 h-5 border-2 border-gray-700 border-t-accent rounded-full animate-spin', className)} />
  )
}
