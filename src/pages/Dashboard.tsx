import { useEffect, useState } from 'react'
import MetricsRow from '../components/dashboard/MetricsRow'
import RevenueChart from '../components/charts/RevenueChart'
import DonutChart from '../components/charts/DonutChart'
import CustomerTable from '../components/dashboard/CustomerTable'
import ActivityFeed from '../components/dashboard/ActivityFeed'
import CustomerModal from '../components/dashboard/CustomerModal'
import Card from '../components/ui/Card'
import PageHeader from '../components/layout/PageHeader'
import { DashboardSkeleton } from '../components/ui/Skeleton'

export default function Dashboard() {
  const [loading, setLoading] = useState(true)

  // Simulate data fetch — replace with real API call later
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400)
    return () => clearTimeout(timer)
  }, [])

  if (loading) return <DashboardSkeleton />

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Welcome back, Ade. Here's what's happening." />

      <MetricsRow />

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4 mt-4">
        <Card className="xl:col-span-3"><RevenueChart /></Card>
        <Card className="xl:col-span-2"><DonutChart /></Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4 mt-4">
        <Card className="xl:col-span-3"><CustomerTable /></Card>
        <Card className="xl:col-span-2"><ActivityFeed /></Card>
      </div>

      <CustomerModal />
    </>
  )
}
