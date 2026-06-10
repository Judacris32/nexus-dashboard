import { useState, useMemo, useEffect } from 'react'
import { Search, UserPlus, ChevronLeft, ChevronRight, Users } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader'
import Card from '../components/ui/Card'
import Avatar from '../components/ui/Avatar'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import EmptyState from '../components/ui/EmptyState'
import { TableRowSkeleton } from '../components/ui/Skeleton'
import CustomerModal from '../components/dashboard/CustomerModal'
import { customers } from '../data/customers'
import { useUIStore } from '../store/useUIStore'
import { useDebounce } from '../hooks/useDebounce'
import { formatMRR } from '../utils/formatCurrency'
import { formatDate } from '../utils/formatDate'
import { cn } from '../utils/cn'
import type { Plan, Status } from '../types/customer'

const PLANS:    (Plan   | 'All')[] = ['All', 'Starter', 'Pro', 'Enterprise']
const STATUSES: (Status | 'All')[] = ['All', 'active', 'pending', 'inactive']
const PAGE_SIZE = 6

export default function Customers() {
  const [loading,       setLoading]       = useState(true)
  const [query,         setQuery]         = useState('')
  const [planFilter,    setPlanFilter]    = useState<Plan | 'All'>('All')
  const [statusFilter,  setStatusFilter]  = useState<Status | 'All'>('All')
  const [page,          setPage]          = useState(1)
  const [sortKey,       setSortKey]       = useState<'name' | 'mrr' | 'joinedAt'>('name')
  const [sortDir,       setSortDir]       = useState<'asc' | 'desc'>('asc')

  const debounced = useDebounce(query, 250)
  const setSelectedCustomerId = useUIStore((s) => s.setSelectedCustomerId)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(t)
  }, [])

  const filtered = useMemo(() => {
    const q = debounced.toLowerCase()
    return customers
      .filter((c) => {
        const matchSearch = !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)
        const matchPlan   = planFilter   === 'All' || c.plan   === planFilter
        const matchStatus = statusFilter === 'All' || c.status === statusFilter
        return matchSearch && matchPlan && matchStatus
      })
      .sort((a, b) => {
        let valA: string | number = a[sortKey]
        let valB: string | number = b[sortKey]
        if (typeof valA === 'string') valA = valA.toLowerCase()
        if (typeof valB === 'string') valB = valB.toLowerCase()
        if (valA < valB) return sortDir === 'asc' ? -1 : 1
        if (valA > valB) return sortDir === 'asc' ?  1 : -1
        return 0
      })
  }, [debounced, planFilter, statusFilter, sortKey, sortDir])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleSearch = (v: string) => { setQuery(v);         setPage(1) }
  const handlePlan   = (v: Plan   | 'All') => { setPlanFilter(v);   setPage(1) }
  const handleStatus = (v: Status | 'All') => { setStatusFilter(v); setPage(1) }

  const handleSort = (key: typeof sortKey) => {
    if (sortKey === key) setSortDir((d) => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
  }

  const SortIcon = ({ col }: { col: typeof sortKey }) => (
    <span className={cn('ml-1 text-[10px]', sortKey === col ? 'text-accent' : 'text-gray-300 dark:text-gray-600')}>
      {sortKey === col ? (sortDir === 'asc' ? '▲' : '▼') : '⇅'}
    </span>
  )

  const totalMRR     = customers.filter((c) => c.status === 'active').reduce((s, c) => s + c.mrr, 0)
  const activeCount  = customers.filter((c) => c.status === 'active').length
  const pendingCount = customers.filter((c) => c.status === 'pending').length

  const hasFilters = query || planFilter !== 'All' || statusFilter !== 'All'

  return (
    <>
      <PageHeader
        title="Customers"
        subtitle={`${customers.length} total customers`}
        actions={<Button variant="primary" size="sm"><UserPlus size={14} />Add Customer</Button>}
      />

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Customers', value: customers.length, sub: 'All time' },
          { label: 'Active',          value: activeCount,       sub: 'Paying now' },
          { label: 'Pending',         value: pendingCount,      sub: 'Awaiting payment' },
          { label: 'Total MRR',       value: formatMRR(totalMRR), sub: 'Active plans' },
        ].map(({ label, value, sub }) => (
          <Card key={label}>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1">{label}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{value}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{sub}</p>
          </Card>
        ))}
      </div>

      <Card padding={false}>
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex flex-wrap items-center gap-3">
          <div className="w-56">
            <Input icon={<Search size={13} />} placeholder="Search name or email..." value={query} onChange={(e) => handleSearch(e.target.value)} />
          </div>

          <div className="flex items-center gap-2 ml-auto flex-wrap">
            {/* Plan filter */}
            <div className="flex items-center gap-0.5 bg-gray-100 dark:bg-gray-800 rounded-lg p-0.5">
              {PLANS.map((p) => (
                <button key={p} onClick={() => handlePlan(p as Plan | 'All')}
                  className={cn('px-3 py-1.5 text-xs font-medium rounded-md transition-all',
                    planFilter === p ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200')}>
                  {p}
                </button>
              ))}
            </div>

            {/* Status filter */}
            <div className="flex items-center gap-0.5 bg-gray-100 dark:bg-gray-800 rounded-lg p-0.5">
              {STATUSES.map((s) => (
                <button key={s} onClick={() => handleStatus(s as Status | 'All')}
                  className={cn('px-3 py-1.5 text-xs font-medium rounded-md transition-all capitalize',
                    statusFilter === s ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200')}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                {[
                  { label: 'Customer', key: 'name'     as const },
                  { label: 'Plan',     key: null },
                  { label: 'Status',   key: null },
                  { label: 'MRR',      key: 'mrr'      as const },
                  { label: 'Joined',   key: 'joinedAt' as const },
                  { label: 'Orders',   key: null },
                ].map(({ label, key }) => (
                  <th key={label} className="text-left text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-4 py-3">
                    {key ? (
                      <button onClick={() => handleSort(key)} className="flex items-center hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
                        {label}<SortIcon col={key} />
                      </button>
                    ) : label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                // ── Skeleton rows ──
                Array.from({ length: PAGE_SIZE }).map((_, i) => (
                  <TableRowSkeleton key={i} cols={6} />
                ))
              ) : paginated.length === 0 ? (
                // ── Empty state ──
                <tr>
                  <td colSpan={6}>
                    <EmptyState
                      icon={<Users size={24} />}
                      title={hasFilters ? 'No customers match your filters' : 'No customers yet'}
                      description={hasFilters ? 'Try adjusting your search or filter criteria to find what you\'re looking for.' : 'Add your first customer to get started.'}
                      action={
                        hasFilters ? (
                          <button onClick={() => { setQuery(''); setPlanFilter('All'); setStatusFilter('All') }}
                            className="text-xs text-accent hover:underline font-medium">
                            Clear all filters
                          </button>
                        ) : (
                          <Button variant="primary" size="sm"><UserPlus size={13} />Add Customer</Button>
                        )
                      }
                    />
                  </td>
                </tr>
              ) : (
                // ── Real rows ──
                paginated.map((c) => (
                  <tr key={c.id} onClick={() => setSelectedCustomerId(c.id)}
                    className="border-b border-gray-100 dark:border-gray-800/60 hover:bg-gray-50 dark:hover:bg-gray-800/40 cursor-pointer transition-colors group">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar initials={c.avatar} size="sm" />
                        <div>
                          <p className="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{c.name}</p>
                          <p className="text-xs text-gray-400 dark:text-gray-500">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3"><Badge variant={c.plan}>{c.plan}</Badge></td>
                    <td className="px-4 py-3"><Badge variant={c.status} dot>{c.status.charAt(0).toUpperCase() + c.status.slice(1)}</Badge></td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-800 dark:text-gray-200">{formatMRR(c.mrr)}</td>
                    <td className="px-4 py-3 text-sm text-gray-400">{formatDate(c.joinedAt)}</td>
                    <td className="px-4 py-3 text-sm text-gray-400">{c.ordersCount}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && filtered.length > 0 && (
          <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Showing <span className="font-semibold text-gray-700 dark:text-gray-300">{(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)}</span> of{' '}
              <span className="font-semibold text-gray-700 dark:text-gray-300">{filtered.length}</span> customers
            </p>
            <div className="flex items-center gap-1">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                <ChevronLeft size={14} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button key={p} onClick={() => setPage(p)}
                  className={cn('w-8 h-8 flex items-center justify-center rounded-lg text-xs font-semibold transition-colors',
                    page === p ? 'bg-accent text-white' : 'border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800')}>
                  {p}
                </button>
              ))}
              <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </Card>

      <CustomerModal />
    </>
  )
}
