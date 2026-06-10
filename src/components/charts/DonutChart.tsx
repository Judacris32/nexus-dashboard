import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { trafficSources } from '../../data/revenue'

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-2.5 text-xs shadow-xl">
      <p style={{ color: payload[0].payload.color }} className="font-semibold">{payload[0].name}: {payload[0].value}%</p>
    </div>
  )
}

export default function DonutChart() {
  return (
    <div>
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-100">Traffic Sources</h3>
        <p className="text-xs text-gray-500 mt-0.5">This month</p>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie data={trafficSources} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
            {trafficSources.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <div className="flex flex-col gap-2 mt-2">
        {trafficSources.map((src) => (
          <div key={src.name} className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: src.color }} />
              <span className="text-gray-400">{src.name}</span>
            </span>
            <span className="font-semibold text-gray-200">{src.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
