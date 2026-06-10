import { useState, useRef, useEffect } from 'react'
import { Bell, MessageSquare, Search, SunMoon, X, Check, Menu } from 'lucide-react'
import { useThemeStore } from '../../store/useThemeStore'
import { useUIStore } from '../../store/useUIStore'
import { useLocation } from 'react-router-dom'

const notifications = [
  { id: 'n1', title: 'New user registered',   desc: 'Yemi Alabi just signed up',     time: '2m ago',  read: false, color: 'bg-blue-500'   },
  { id: 'n2', title: 'Invoice paid',           desc: '#INV-1094 — $1,200 received',   time: '14m ago', read: false, color: 'bg-green-500'  },
  { id: 'n3', title: 'Server alert',           desc: 'CPU load exceeded 80%',         time: '31m ago', read: false, color: 'bg-amber-500'  },
  { id: 'n4', title: '5-star review',          desc: 'From Tayo Balogun',             time: '1h ago',  read: true,  color: 'bg-purple-500' },
  { id: 'n5', title: 'Subscription cancelled', desc: 'M. Adeyemi cancelled Pro',      time: '2h ago',  read: true,  color: 'bg-red-500'    },
]

const messages = [
  { id: 'm1', name: 'Amara Nwosu',   avatar: 'AN', msg: 'Can you send the latest invoice?',    time: '5m ago',    unread: true  },
  { id: 'm2', name: 'Temi Adeleke',  avatar: 'TA', msg: 'Thanks for the quick support!',       time: '1h ago',    unread: true  },
  { id: 'm3', name: 'Emeka Okonkwo', avatar: 'EO', msg: 'When does my Enterprise plan renew?', time: '3h ago',    unread: false },
  { id: 'm4', name: 'Sola Eze',      avatar: 'SE', msg: 'Got the receipt, thank you.',          time: 'Yesterday', unread: false },
]

const pageTitles: Record<string, string> = {
  '/':           'Dashboard',
  '/analytics':  'Analytics',
  '/customers':  'Customers',
  '/orders':     'Orders',
  '/invoices':   'Invoices',
  '/settings':   'Settings',
}

function useClickOutside(ref: React.RefObject<HTMLElement>, handler: () => void) {
  useEffect(() => {
    const listener = (e: MouseEvent) => {
      if (!ref.current || ref.current.contains(e.target as Node)) return
      handler()
    }
    document.addEventListener('mousedown', listener)
    return () => document.removeEventListener('mousedown', listener)
  }, [ref, handler])
}

export default function Topbar() {
  const { isDark, toggle }           = useThemeStore()
  const { sidebarOpen, setSidebarOpen } = useUIStore()
  const location                     = useLocation()
  const [showNotif, setShowNotif]    = useState(false)
  const [showMsg,   setShowMsg]      = useState(false)
  const [notifs,    setNotifs]       = useState(notifications)
  const [msgs,      setMsgs]         = useState(messages)

  const notifRef = useRef<HTMLDivElement>(null!)
  const msgRef   = useRef<HTMLDivElement>(null!)

  useClickOutside(notifRef, () => setShowNotif(false))
  useClickOutside(msgRef,   () => setShowMsg(false))

  const unreadNotifs = notifs.filter((n) => !n.read).length
  const unreadMsgs   = msgs.filter((m)  => m.unread).length
  const pageTitle    = pageTitles[location.pathname] ?? 'Dashboard'

  return (
    <header className="h-14 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center gap-3 px-4 md:px-6 flex-shrink-0 relative z-30">

      {/* Hamburger — mobile only */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        <Menu size={18} />
      </button>

      <h1 className="text-sm font-semibold text-gray-900 dark:text-gray-100">{pageTitle}</h1>
      <span className="text-xs text-gray-400 hidden lg:block">
        {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
      </span>

      <div className="ml-auto flex items-center gap-2">
        {/* Search — hidden on small screens */}
        <div className="hidden md:flex items-center gap-2 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1.5">
          <Search size={13} className="text-gray-400" />
          <input className="bg-transparent border-none outline-none text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 w-40" placeholder="Search..." />
        </div>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => { setShowNotif((v) => !v); setShowMsg(false) }}
            className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            <Bell size={15} />
            {unreadNotifs > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                {unreadNotifs}
              </span>
            )}
          </button>
          {showNotif && (
            <div className="absolute right-0 top-11 w-72 md:w-80 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-800">
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">Notifications</span>
                <div className="flex items-center gap-2">
                  {unreadNotifs > 0 && (
                    <button onClick={() => setNotifs((p) => p.map((n) => ({ ...n, read: true })))} className="text-xs text-accent hover:underline">
                      Mark all read
                    </button>
                  )}
                  <button onClick={() => setShowNotif(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"><X size={14} /></button>
                </div>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifs.map((n) => (
                  <div key={n.id}
                    onClick={() => setNotifs((p) => p.map((x) => x.id === n.id ? { ...x, read: true } : x))}
                    className={`flex gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-b border-gray-100 dark:border-gray-800/50 ${!n.read ? 'bg-gray-50 dark:bg-gray-800/40' : ''}`}
                  >
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.color}`} />
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${!n.read ? 'text-gray-900 dark:text-gray-100 font-medium' : 'text-gray-500 dark:text-gray-400'}`}>{n.title}</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500 truncate">{n.desc}</p>
                      <p className="text-xs text-gray-300 dark:text-gray-600 mt-0.5">{n.time}</p>
                    </div>
                    {n.read && <Check size={12} className="text-gray-300 dark:text-gray-600 mt-1 flex-shrink-0" />}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Messages */}
        <div ref={msgRef} className="relative">
          <button
            onClick={() => { setShowMsg((v) => !v); setShowNotif(false) }}
            className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            <MessageSquare size={15} />
            {unreadMsgs > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent text-white text-[9px] font-bold flex items-center justify-center">
                {unreadMsgs}
              </span>
            )}
          </button>
          {showMsg && (
            <div className="absolute right-0 top-11 w-72 md:w-80 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-800">
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">Messages</span>
                <div className="flex items-center gap-2">
                  {unreadMsgs > 0 && (
                    <button onClick={() => setMsgs((p) => p.map((m) => ({ ...m, unread: false })))} className="text-xs text-accent hover:underline">
                      Mark all read
                    </button>
                  )}
                  <button onClick={() => setShowMsg(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"><X size={14} /></button>
                </div>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {msgs.map((m) => (
                  <div key={m.id}
                    onClick={() => setMsgs((p) => p.map((x) => x.id === m.id ? { ...x, unread: false } : x))}
                    className={`flex gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-b border-gray-100 dark:border-gray-800/50 ${m.unread ? 'bg-gray-50 dark:bg-gray-800/40' : ''}`}
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">{m.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className={`text-sm ${m.unread ? 'font-semibold text-gray-900 dark:text-gray-100' : 'text-gray-500 dark:text-gray-400'}`}>{m.name}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-600">{m.time}</p>
                      </div>
                      <p className="text-xs text-gray-400 dark:text-gray-500 truncate mt-0.5">{m.msg}</p>
                    </div>
                    {m.unread && <span className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />}
                  </div>
                ))}
              </div>
              <div className="px-4 py-2.5 border-t border-gray-200 dark:border-gray-800">
                <button className="text-xs text-accent hover:underline w-full text-center">View all messages</button>
              </div>
            </div>
          )}
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggle}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-accent dark:hover:text-accent hover:border-accent/40 transition-colors"
        >
          <SunMoon size={15} />
        </button>
      </div>
    </header>
  )
}
