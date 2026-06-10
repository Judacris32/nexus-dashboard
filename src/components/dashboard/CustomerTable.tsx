import { useState } from 'react'
import { Search } from 'lucide-react'
import { customers } from '../../data/customers'
import { Customer } from '../../types/customer'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import Input from '../ui/Input'
import { formatMRR } from '../../utils/formatCurrency'
import { useUIStore } from '../../store/useUIStore'
import { useDebounce } from '../../hooks/useDebounce'

export default function CustomerTable() {
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query, 250)
  const setSelectedCustomerId = useUIStore((s) => s.setSelectedCustomerId)

  const filtered = customers.filter((c) => {
    const q = debounced.toLowerCase()
    return !q || c.name.toLowerCase().includes(q) || c.plan.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Recent Customers</h3>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Showing {filtered.length} of {customers.length}</p>
        </div>
        <div className="w-44">
          <Input icon={<Search size={13} />} placeholder="Filter..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              {['Customer','Plan','Status','MRR'].map((h) => (
                <th key={h} className="text-left text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 pb-3 pr-4">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 7).map((c: Customer) => (
              <tr key={c.id} onClick={() => setSelectedCustomerId(c.id)}
                className="border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer transition-colors group">
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2.5">
                    <Avatar initials={c.avatar} size="sm" />
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{c.name}</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">{c.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 pr-4"><Badge variant={c.plan}>{c.plan}</Badge></td>
                <td className="py-3 pr-4"><Badge variant={c.status} dot>{c.status.charAt(0).toUpperCase() + c.status.slice(1)}</Badge></td>
                <td className="py-3 text-sm font-semibold text-gray-800 dark:text-gray-200">{formatMRR(c.mrr)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
