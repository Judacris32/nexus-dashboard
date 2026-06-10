import { useState } from 'react'
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { revenueData6M, revenueData1Y } from '../../data/revenue'
import { formatCurrency } from '../../utils/formatCurrency'
import { cn } from '../../utils/cn'

type Range = '6M' | '1Y'

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 text-xs shadow-xl">
      <p className="font-semibold text-gray-900 dark:text-gray-200 mb-2">{label}</p>
      {payload.map((entry: any) => (
        <p key={entry.name} style={{ color: entry.color }} className="flex justify-between gap-6">
          <span>{entry.name}</span>
          <span className="font-semibold">{formatCurrency(entry.value)}</span>
        </p>
      ))}
    </div>
  )
}

export default function RevenueChart() {
  const [range, setRange] = useState<Range>('6M')
  const data = range === '6M' ? revenueData6M : revenueData1Y

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Revenue Overview</h3>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Monthly breakdown</p>
        </div>
        <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-0.5 gap-0.5">
          {(['6M','1Y'] as Range[]).map((r) => (
            <button key={r} onClick={() => setRange(r)}
              className={cn('px-3 py-1 text-xs font-medium rounded-md transition-all',
                range === r ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm' : 'text-gray-400 hover:text-gray-700 dark:hover:text-gray-200')}>
              {r}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <ComposedChart data={data} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:[stroke:#1f2937]" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v/1000}K`} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="revenue" name="Revenue" fill="#4f8ef7" radius={[4,4,0,0]} barSize={range === '6M' ? 28 : 16} opacity={0.85} />
          <Line dataKey="target" name="Target" stroke="#a78bfa" strokeWidth={2} dot={false} strokeDasharray="4 2" />
        </ComposedChart>
      </ResponsiveContainer>
      <div className="flex gap-5 mt-3">
        <span className="flex items-center gap-1.5 text-xs text-gray-400"><span className="w-2.5 h-2.5 rounded-sm bg-accent" />Revenue</span>
        <span className="flex items-center gap-1.5 text-xs text-gray-400"><span className="w-2.5 h-2.5 rounded-sm bg-purple-400" />Target</span>
      </div>
    </div>
  )
}
