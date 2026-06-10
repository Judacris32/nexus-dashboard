export interface ActivityItem {
  id: string
  type: 'signup' | 'payment' | 'warning' | 'review' | 'cancel'
  title: string
  time: string
}

export const activityItems: ActivityItem[] = [
  { id: 'a1', type: 'signup', title: 'New user registered: Yemi Alabi', time: '2026-06-05T08:50:00Z' },
  { id: 'a2', type: 'payment', title: 'Invoice #INV-1094 paid — $1,200', time: '2026-06-05T08:36:00Z' },
  { id: 'a3', type: 'warning', title: 'Server load exceeded 80%', time: '2026-06-05T08:19:00Z' },
  { id: 'a4', type: 'review', title: '5-star review from Tayo Balogun', time: '2026-06-05T07:05:00Z' },
  { id: 'a5', type: 'cancel', title: 'Subscription cancelled: M. Adeyemi', time: '2026-06-05T06:00:00Z' },
  { id: 'a6', type: 'payment', title: 'Invoice #INV-1093 paid — $490', time: '2026-06-04T21:14:00Z' },
  { id: 'a7', type: 'signup', title: 'New user registered: Aisha Bello', time: '2026-06-04T18:30:00Z' },
]
