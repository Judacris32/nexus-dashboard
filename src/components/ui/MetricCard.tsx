import { ReactNode } from 'react'
import { cn } from '../../utils/cn'

interface Props {
  label: string
  value: string
  delta: string
  deltaUp: boolean
  icon: ReactNode
  iconColor?: string
}

export default function MetricCard({ label, value, delta, deltaUp, icon, iconColor = 'text-accent' }: Props) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">{label}</span>
        <span className={cn('text-lg', iconColor)}>{icon}</span>
      </div>
      <p className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-1">{value}</p>
      <p className={cn('text-xs flex items-center gap-1 font-medium', deltaUp ? 'text-green-500 dark:text-green-400' : 'text-red-500 dark:text-red-400')}>
        <span>{deltaUp ? '▲' : '▼'}</span>{delta}
      </p>
    </div>
  )
}
