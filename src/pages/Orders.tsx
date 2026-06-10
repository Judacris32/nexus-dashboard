import PageHeader from '../components/layout/PageHeader'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { orders } from '../data/orders'
import { formatMRR } from '../utils/formatCurrency'
import { formatDate } from '../utils/formatDate'

export default function Orders() {
  return (
    <>
      <PageHeader title="Orders" subtitle={`${orders.length} recent orders`} />
      <Card padding={false}>
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800">
              {['Order ID','Customer','Product','Amount','Status','Date'].map((h) => (
                <th key={h} className="text-left text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-gray-100 dark:border-gray-800/60 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                <td className="px-4 py-3 text-sm font-mono text-accent">{o.id}</td>
                <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">{o.customerName}</td>
                <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{o.product}</td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-800 dark:text-gray-200">{formatMRR(o.amount)}</td>
                <td className="px-4 py-3"><Badge variant={o.status}>{o.status.charAt(0).toUpperCase() + o.status.slice(1)}</Badge></td>
                <td className="px-4 py-3 text-sm text-gray-400 dark:text-gray-400">{formatDate(o.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  )
}
