import { Mail, MapPin, Calendar, ShoppingBag, TrendingUp } from 'lucide-react'
import { customers } from '../../data/customers'
import { useUIStore } from '../../store/useUIStore'
import Modal from '../ui/Modal'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import { formatMRR, formatCurrency } from '../../utils/formatCurrency'
import { formatDate } from '../../utils/formatDate'

export default function CustomerModal() {
  const { selectedCustomerId, setSelectedCustomerId } = useUIStore()
  const customer = customers.find((c) => c.id === selectedCustomerId)
  if (!customer) return null

  const stats = [
    { label: 'MRR',          value: formatMRR(customer.mrr) },
    { label: 'Total Spent',  value: formatCurrency(customer.totalSpent) },
    { label: 'Orders',       value: customer.ordersCount.toString() },
  ]

  return (
    <Modal isOpen={!!selectedCustomerId} onClose={() => setSelectedCustomerId(null)} title="Customer Details" size="md">
      <div className="flex items-center gap-4 pb-5 border-b border-gray-100 dark:border-gray-800 mb-5">
        <Avatar initials={customer.avatar} size="lg" />
        <div className="flex-1">
          <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">{customer.name}</h3>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <Badge variant={customer.status} dot>{customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}</Badge>
            <Badge variant={customer.plan}>{customer.plan}</Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">
        {stats.map((s) => (
          <div key={s.label} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 text-center">
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">{s.label}</p>
            <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {[
          { icon: <Mail size={14} />,     label: 'Email',   value: customer.email },
          { icon: <MapPin size={14} />,   label: 'Country', value: customer.country },
          { icon: <Calendar size={14} />, label: 'Joined',  value: formatDate(customer.joinedAt) },
        ].map((row) => (
          <div key={row.label} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 flex-shrink-0">{row.icon}</div>
            <div>
              <p className="text-xs text-gray-400 dark:text-gray-500">{row.label}</p>
              <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">{row.value}</p>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  )
}
