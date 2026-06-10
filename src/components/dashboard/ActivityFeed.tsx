import { UserPlus, CreditCard, AlertTriangle, Star, XCircle } from 'lucide-react'
import { activityItems, ActivityItem } from '../../data/activity'
import { timeAgo } from '../../utils/formatDate'
import { cn } from '../../utils/cn'

const iconMap = {
  signup:  { icon: UserPlus,      bg: 'bg-blue-100 dark:bg-blue-500/10',   color: 'text-blue-600 dark:text-blue-400' },
  payment: { icon: CreditCard,    bg: 'bg-green-100 dark:bg-green-500/10', color: 'text-green-600 dark:text-green-400' },
  warning: { icon: AlertTriangle, bg: 'bg-amber-100 dark:bg-amber-500/10', color: 'text-amber-600 dark:text-amber-400' },
  review:  { icon: Star,          bg: 'bg-purple-100 dark:bg-purple-500/10',color: 'text-purple-600 dark:text-purple-400' },
  cancel:  { icon: XCircle,       bg: 'bg-red-100 dark:bg-red-500/10',     color: 'text-red-600 dark:text-red-400' },
}

export default function ActivityFeed() {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Recent Activity</h3>
      <div className="space-y-1">
        {activityItems.map((item: ActivityItem, i) => {
          const { icon: Icon, bg, color } = iconMap[item.type]
          return (
            <div key={item.id} className={cn('flex gap-3 py-3', i > 0 && 'border-t border-gray-100 dark:border-gray-800')}>
              <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0', bg)}>
                <Icon size={14} className={color} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-snug">{item.title}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{timeAgo(item.time)}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
