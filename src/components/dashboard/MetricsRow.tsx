import { DollarSign, Users, ShoppingBag, Star } from 'lucide-react'
import MetricCard from '../ui/MetricCard'

const metrics = [
  { label: 'Total Revenue', value: '$284,290', delta: '+18.4% vs last month', deltaUp: true, icon: <DollarSign size={18} />, iconColor: 'text-accent' },
  { label: 'Active Users',  value: '12,847',   delta: '+6.2% this week',      deltaUp: true, icon: <Users size={18} />,       iconColor: 'text-green-400' },
  { label: 'New Orders',    value: '3,421',     delta: '-2.1% vs yesterday',   deltaUp: false, icon: <ShoppingBag size={18} />, iconColor: 'text-amber-400' },
  { label: 'Avg Rating',    value: '4.82',      delta: '+0.3 pts this month',  deltaUp: true, icon: <Star size={18} />,        iconColor: 'text-purple-400' },
]

export default function MetricsRow() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {metrics.map((m) => <MetricCard key={m.label} {...m} />)}
    </div>
  )
}
