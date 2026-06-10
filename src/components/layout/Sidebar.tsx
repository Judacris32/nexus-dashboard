import { useState, useRef, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, BarChart2, Users, ShoppingCart,
  Receipt, Settings, ChevronLeft, Zap,
  User, LogOut, ChevronUp, Moon, Sun
} from 'lucide-react'
import { cn } from '../../utils/cn'
import { useUIStore } from '../../store/useUIStore'
import { useThemeStore } from '../../store/useThemeStore'
import { useMediaQuery } from '../../hooks/useMediaQuery'

const navItems = [
  { section: 'Main', items: [
    { to: '/',          label: 'Dashboard', icon: LayoutDashboard, exact: true },
    { to: '/analytics', label: 'Analytics', icon: BarChart2 },
    { to: '/customers', label: 'Customers', icon: Users, badge: '3' },
    { to: '/orders',    label: 'Orders',    icon: ShoppingCart },
  ]},
  { section: 'Finance', items: [
    { to: '/invoices',  label: 'Invoices',  icon: Receipt },
    { to: '/settings',  label: 'Settings',  icon: Settings },
  ]},
]

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = useUIStore()
  const { isDark, toggle }              = useThemeStore()
  const isMobile                        = useMediaQuery('(max-width: 768px)')
  const location                        = useLocation()
  const [profileOpen, setProfileOpen]   = useState(false)
  const profileRef                      = useRef<HTMLDivElement>(null!)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!profileRef.current || profileRef.current.contains(e.target as Node)) return
      setProfileOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Close sidebar on mobile after nav click
  const handleNavClick = () => {
    if (isMobile) setSidebarOpen(false)
  }

  // On mobile, sidebar always shows full width when open
  const showFull = isMobile ? true : sidebarOpen

  return (
    <aside className={cn(
      'flex flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 flex-shrink-0 h-full',
      isMobile ? 'w-56' : sidebarOpen ? 'w-56' : 'w-16'
    )}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-200 dark:border-gray-800">
        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
          <Zap size={16} className="text-white" />
        </div>
        {showFull && (
          <div className="overflow-hidden">
            <p className="text-sm font-bold text-gray-900 dark:text-gray-100 leading-tight">Nexus</p>
            <p className="text-xs text-gray-400 dark:text-gray-500">Business Suite</p>
          </div>
        )}
        {showFull && !isMobile && (
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 overflow-y-auto scrollbar-hide">
        {navItems.map(({ section, items }) => (
          <div key={section} className="mb-2">
            {showFull && (
              <p className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-600">
                {section}
              </p>
            )}
            {items.map(({ to, label, icon: Icon, badge, exact }) => {
              const isActive = exact ? location.pathname === to : location.pathname.startsWith(to)
              return (
                <NavLink
                  key={to} to={to}
                  onClick={handleNavClick}
                  title={!showFull ? label : undefined}
                  className={cn(
                    'flex items-center gap-3 mx-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all mb-0.5',
                    isActive
                      ? 'bg-accent/10 text-accent'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800'
                  )}
                >
                  <Icon size={17} className="flex-shrink-0" />
                  {showFull && (
                    <>
                      <span className="flex-1">{label}</span>
                      {badge && (
                        <span className="bg-accent text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                          {badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Expand button when collapsed (desktop only) */}
      {!isMobile && !sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="mx-2 mb-3 p-2.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title="Expand sidebar"
        >
          <ChevronLeft size={16} className="rotate-180" />
        </button>
      )}

      {/* User profile */}
      {showFull && (
        <div ref={profileRef} className="p-3 border-t border-gray-200 dark:border-gray-800 relative">
          <button
            onClick={() => setProfileOpen((v) => !v)}
            className={cn(
              'w-full flex items-center gap-3 p-2 rounded-lg transition-colors',
              profileOpen ? 'bg-gray-100 dark:bg-gray-800' : 'hover:bg-gray-100 dark:hover:bg-gray-800'
            )}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              AO
            </div>
            <div className="flex-1 overflow-hidden text-left">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">Ade Okafor</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">Admin</p>
            </div>
            <ChevronUp size={14} className={cn('text-gray-400 transition-transform duration-200', !profileOpen && 'rotate-180')} />
          </button>

          {profileOpen && (
            <div className="absolute bottom-full left-3 right-3 mb-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-xl overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Ade Okafor</p>
                <p className="text-xs text-gray-400 mt-0.5">ade@nexus.io</p>
              </div>
              <div className="py-1.5">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <User size={15} />View Profile
                </button>
                <button
                  onClick={() => { toggle(); setProfileOpen(false) }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  {isDark ? <Sun size={15} /> : <Moon size={15} />}
                  {isDark ? 'Light Mode' : 'Dark Mode'}
                </button>
                <NavLink
                  to="/settings"
                  onClick={() => { setProfileOpen(false); handleNavClick() }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <Settings size={15} />Settings
                </NavLink>
              </div>
              <div className="py-1.5 border-t border-gray-100 dark:border-gray-800">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                  <LogOut size={15} />Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </aside>
  )
}
