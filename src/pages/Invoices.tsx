import PageHeader from '../components/layout/PageHeader'
import Card from '../components/ui/Card'

export default function Invoices() {
  const invoices = [
    { id: 'INV-1094', customer: 'Amara Nwosu', amount: '$1,200', status: 'Paid', due: 'Jun 5, 2026' },
    { id: 'INV-1093', customer: 'Sola Eze', amount: '$490', status: 'Paid', due: 'Jun 5, 2026' },
    { id: 'INV-1092', customer: 'Kolade Balogun', amount: '$99', status: 'Pending', due: 'Jun 10, 2026' },
    { id: 'INV-1091', customer: 'Emeka Okonkwo', amount: '$1,200', status: 'Paid', due: 'Jun 4, 2026' },
    { id: 'INV-1090', customer: 'Chidi Obi', amount: '$299', status: 'Overdue', due: 'Jun 1, 2026' },
  ]

  const statusColor: Record<string, string> = {
    Paid: 'text-green-400', Pending: 'text-amber-400', Overdue: 'text-red-400'
  }

  return (
    <>
      <PageHeader title="Invoices" subtitle="Manage your billing and invoices" />
      <Card padding={false}>
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              {['Invoice', 'Customer', 'Amount', 'Status', 'Due Date'].map((h) => (
                <th key={h} className="text-left text-[11px] font-semibold uppercase tracking-widest text-gray-500 px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-b border-gray-800/60 hover:bg-gray-800/40 transition-colors">
                <td className="px-4 py-3 text-sm font-mono text-accent">{inv.id}</td>
                <td className="px-4 py-3 text-sm text-gray-300">{inv.customer}</td>
                <td className="px-4 py-3 text-sm font-semibold text-gray-200">{inv.amount}</td>
                <td className={`px-4 py-3 text-sm font-semibold ${statusColor[inv.status]}`}>{inv.status}</td>
                <td className="px-4 py-3 text-sm text-gray-400">{inv.due}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  )
}
