import { cn } from '../../utils/cn'
import { InputHTMLAttributes, ReactNode } from 'react'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode
}

export default function Input({ icon, className, ...props }: Props) {
  return (
    <div className="relative">
      {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">{icon}</div>}
      <input
        className={cn(
          'w-full bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-sm',
          'text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500',
          'focus:outline-none focus:border-accent transition-colors',
          icon ? 'pl-9 pr-4 py-2' : 'px-4 py-2',
          className
        )}
        {...props}
      />
    </div>
  )
}
