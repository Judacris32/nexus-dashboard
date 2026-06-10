import { useState } from 'react'
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import PageHeader from '../components/layout/PageHeader'
import Card from '../components/ui/Card'
import { cn } from '../utils/cn'

// ── Data ──────────────────────────────────────────────────────────────
const revenueVsExpenses = [
  { month: 'Jan', revenue: 38000, expenses: 22000, profit: 16000 },
  { month: 'Feb', revenue: 47000, expenses: 25000, profit: 22000 },
  { month: 'Mar', revenue: 52000, expenses: 28000, profit: 24000 },
  { month: 'Apr', revenue: 61000, expenses: 30000, profit: 31000 },
  { month: 'May', revenue: 58000, expenses: 27000, profit: 31000 },
  { month: 'Jun', revenue: 72000, expenses: 32000, profit: 40000 },
]

const userGrowth = [
  { month: 'Jan', newUsers: 420,  churned: 80  },
  { month: 'Feb', newUsers: 580,  churned: 95  },
  { month: 'Mar', newUsers: 740,  churned: 110 },
  { month: 'Apr', newUsers: 890,  churned: 130 },
  { month: 'May', newUsers: 1020, churned: 145 },
  { month: 'Jun', newUsers: 1240, churned: 160 },
]

const conversionData = [
  { week: 'W1', visitors: 4200, signups: 310, paid: 88  },
  { week: 'W2', visitors: 5100, signups: 420, paid: 114 },
  { week: 'W3', visitors: 4700, signups: 380, paid: 102 },
  { week: 'W4', visitors: 6200, signups: 510, paid: 139 },
]

const planBreakdown = [
  { month: 'Jan', Starter: 180, Pro: 140, Enterprise: 30 },
  { month: 'Feb', Starter: 210, Pro: 175, Enterprise: 38 },
  { month: 'Mar', Starter: 260, Pro: 210, Enterprise: 45 },
  { month: 'Apr', Starter: 290, Pro: 255, Enterprise: 52 },
  { month: 'May', Starter: 310, Pro: 280, Enterprise: 58 },
  { month: 'Jun', Starter: 340, Pro: 320, Enterprise: 64 },
]

// ── Tooltip ───────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label, prefix = '', suffix = '' }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 text-xs shadow-xl">
      <p className="font-semibold text-gray-800 dark:text-gray-200 mb-2">{label}</p>
      {payload.map((entry: any) => (
        <p key={entry.name} style={{ color: entry.color }} className="flex justify-between gap-6">
          <span className="capitalize">{entry.name}</span>
          <span className="font-semibold">{prefix}{entry.value.toLocaleString()}{suffix}</span>
        </p>
      ))}
    </div>
  )
}

// ── Filter tabs ───────────────────────────────────────────────────────
function FilterTabs({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-0.5 gap-0.5">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={cn(
            'px-3 py-1 text-xs font-medium rounded-md transition-all',
            value === o
              ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
              : 'text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
          )}
        >
          {o}
        </button>
      ))}
    </div>
  )
}

// ── Stat card ─────────────────────────────────────────────────────────
function StatCard({ label, value, delta, deltaUp, sub }: {
  label: string; value: string; delta: string; deltaUp: boolean; sub: string
}) {
  return (
    <Card>
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2">{label}</p>
      <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">{value}</p>
      <p className={cn('text-xs font-medium flex items-center gap-1 mt-1', deltaUp ? 'text-green-500 dark:text-green-400' : 'text-red-500 dark:text-red-400')}>
        <span>{deltaUp ? '▲' : '▼'}</span>{delta}
      </p>
      <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{sub}</p>
    </Card>
  )
}

// ── Page ──────────────────────────────────────────────────────────────
export default function Analytics() {
  const [revenueRange, setRevenueRange] = useState('6M')
  const [userRange,    setUserRange]    = useState('6M')

  return (
    <>
      <PageHeader title="Analytics" subtitle="Track performance across all channels." />

      {/* KPI row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Revenue"    value="$328,290" delta="+18.4% vs last month"  deltaUp={true}  sub="Cumulative 2026" />
        <StatCard label="Conversion Rate"  value="3.42%"    delta="+0.8% vs last month"   deltaUp={true}  sub="Visitors → Paid" />
        <StatCard label="Churn Rate"       value="1.8%"     delta="+0.3% vs last month"   deltaUp={false} sub="Monthly average" />
        <StatCard label="Avg Session"      value="4m 32s"   delta="+18s vs last month"    deltaUp={true}  sub="Per user" />
      </div>

      {/* Revenue vs Expenses area chart */}
      <Card className="mb-4">
        <div className="flex items-start justify-between mb-5">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Revenue vs Expenses</h3>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Monthly comparison with profit margin</p>
          </div>
          <FilterTabs options={['6M', '1Y']} value={revenueRange} onChange={setRevenueRange} />
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={revenueVsExpenses} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#4f8ef7" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#4f8ef7" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradExpenses" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#22c55e" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:[stroke:#1f2937]" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}K`} />
            <Tooltip content={<CustomTooltip prefix="$" />} />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
            <Area dataKey="revenue"  stroke="#4f8ef7" strokeWidth={2} fill="url(#gradRevenue)"  dot={false} />
            <Area dataKey="expenses" stroke="#ef4444" strokeWidth={2} fill="url(#gradExpenses)" dot={false} />
            <Area dataKey="profit"   stroke="#22c55e" strokeWidth={2} fill="url(#gradProfit)"   dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* User growth + Plan breakdown */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-4">

        {/* User growth line chart */}
        <Card>
          <div className="flex items-start justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">User Growth</h3>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">New signups vs churn</p>
            </div>
            <FilterTabs options={['6M', '1Y']} value={userRange} onChange={setUserRange} />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={userGrowth} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:[stroke:#1f2937]" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
              <Line dataKey="newUsers" name="New Users" stroke="#4f8ef7" strokeWidth={2.5} dot={{ r: 3, fill: '#4f8ef7' }} activeDot={{ r: 5 }} />
              <Line dataKey="churned"  name="Churned"   stroke="#ef4444" strokeWidth={2}   dot={{ r: 3, fill: '#ef4444' }} activeDot={{ r: 5 }} strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Plan breakdown stacked bar */}
        <Card>
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Plan Breakdown</h3>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Active subscribers by plan type</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={planBreakdown} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:[stroke:#1f2937]" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
              <Bar dataKey="Starter"    stackId="a" fill="#9ca3af" radius={[0, 0, 0, 0]} />
              <Bar dataKey="Pro"        stackId="a" fill="#4f8ef7" />
              <Bar dataKey="Enterprise" stackId="a" fill="#a78bfa" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Conversion funnel */}
      <Card>
        <div className="mb-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Conversion Funnel</h3>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Visitors → Signups → Paid — last 4 weeks</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Bar chart */}
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={conversionData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:[stroke:#1f2937]" vertical={false} />
              <XAxis dataKey="week" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
              <Bar dataKey="visitors" fill="#e5e7eb" radius={[4, 4, 0, 0]} barSize={18} name="Visitors" />
              <Bar dataKey="signups"  fill="#4f8ef7" radius={[4, 4, 0, 0]} barSize={18} name="Signups" />
              <Bar dataKey="paid"     fill="#22c55e" radius={[4, 4, 0, 0]} barSize={18} name="Paid" />
            </BarChart>
          </ResponsiveContainer>

          {/* Funnel steps */}
          <div className="flex flex-col justify-center gap-3">
            {[
              { label: 'Visitors',        value: '20,200', pct: 100, color: 'bg-gray-200 dark:bg-gray-700' },
              { label: 'Signups',         value: '1,620',  pct: 8,   color: 'bg-accent' },
              { label: 'Paid Customers',  value: '443',    pct: 2.2, color: 'bg-green-500' },
            ].map(({ label, value, pct, color }) => (
              <div key={label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-600 dark:text-gray-400 font-medium">{label}</span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">{value} <span className="text-gray-400 font-normal">({pct}%)</span></span>
                </div>
                <div className="h-2.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div className={cn('h-full rounded-full transition-all duration-700', color)} style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </>
  )
}
