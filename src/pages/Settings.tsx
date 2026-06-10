import { useState } from 'react'
import { Check, AlertCircle, User, Bell, Shield, Palette, Eye, EyeOff } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { useThemeStore } from '../store/useThemeStore'
import { cn } from '../utils/cn'

// ── Types ─────────────────────────────────────────────────────────────
interface FieldError { [key: string]: string }

interface ProfileForm {
  fullName: string
  email: string
  role: string
  company: string
  bio: string
}

interface PasswordForm {
  current: string
  newPass: string
  confirm: string
}

interface NotifSettings {
  newSignup:   boolean
  payment:     boolean
  systemAlert: boolean
  marketing:   boolean
  weeklyReport:boolean
}

// ── Toggle component ──────────────────────────────────────────────────
function Toggle({ checked, onChange, label, description }: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  description?: string
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex-1 pr-4">
        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{label}</p>
        {description && <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{description}</p>}
      </div>
      <button
        onClick={() => onChange(!checked)}
        aria-label={label}
        className={cn(
          'relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none flex-shrink-0',
          checked ? 'bg-accent' : 'bg-gray-200 dark:bg-gray-700'
        )}
      >
        <span className={cn(
          'absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200',
          checked ? 'translate-x-5' : 'translate-x-0'
        )} />
      </button>
    </div>
  )
}

// ── Input field with validation ───────────────────────────────────────
function Field({ label, value, onChange, error, type = 'text', placeholder, hint, textarea }: {
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  type?: string
  placeholder?: string
  hint?: string
  textarea?: boolean
}) {
  const [show, setShow] = useState(false)
  const inputType = type === 'password' ? (show ? 'text' : 'password') : type

  return (
    <div>
      <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-1.5 block">
        {label}
      </label>
      <div className="relative">
        {textarea ? (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={3}
            className={cn(
              'w-full bg-gray-50 dark:bg-gray-800 border rounded-lg text-sm px-4 py-2.5 resize-none',
              'text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600',
              'focus:outline-none focus:ring-2 transition-all',
              error
                ? 'border-red-400 dark:border-red-500 focus:ring-red-400/20'
                : 'border-gray-200 dark:border-gray-700 focus:border-accent focus:ring-accent/20'
            )}
          />
        ) : (
          <input
            type={inputType}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={cn(
              'w-full bg-gray-50 dark:bg-gray-800 border rounded-lg text-sm px-4 py-2.5',
              'text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600',
              'focus:outline-none focus:ring-2 transition-all',
              type === 'password' ? 'pr-10' : '',
              error
                ? 'border-red-400 dark:border-red-500 focus:ring-red-400/20'
                : 'border-gray-200 dark:border-gray-700 focus:border-accent focus:ring-accent/20'
            )}
          />
        )}
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            {show ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        )}
      </div>
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1.5">
          <AlertCircle size={12} />{error}
        </p>
      )}
      {hint && !error && (
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{hint}</p>
      )}
    </div>
  )
}

// ── Toast ─────────────────────────────────────────────────────────────
function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useState(() => { setTimeout(onDone, 3000) })
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium px-4 py-3 rounded-xl shadow-2xl animate-in">
      <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
        <Check size={11} className="text-white" />
      </div>
      {message}
    </div>
  )
}

// ── Section tab ───────────────────────────────────────────────────────
const tabs = [
  { id: 'profile',       label: 'Profile',      icon: User    },
  { id: 'notifications', label: 'Notifications', icon: Bell    },
  { id: 'security',      label: 'Security',      icon: Shield  },
  { id: 'appearance',    label: 'Appearance',    icon: Palette },
]

// ── Page ──────────────────────────────────────────────────────────────
export default function Settings() {
  const { isDark, toggle } = useThemeStore()
  const [activeTab, setActiveTab] = useState('profile')
  const [toast,     setToast]     = useState('')

  // Profile form
  const [profile, setProfile] = useState<ProfileForm>({
    fullName: 'Ade Okafor',
    email:    'ade@nexus.io',
    role:     'Admin',
    company:  'Nexus Inc.',
    bio:      'Managing the Nexus business suite dashboard.',
  })
  const [profileErrors, setProfileErrors] = useState<FieldError>({})

  // Password form
  const [passwords, setPasswords] = useState<PasswordForm>({ current: '', newPass: '', confirm: '' })
  const [passErrors, setPassErrors] = useState<FieldError>({})

  // Notifications
  const [notifs, setNotifs] = useState<NotifSettings>({
    newSignup:    true,
    payment:      true,
    systemAlert:  true,
    marketing:    false,
    weeklyReport: true,
  })

  // ── Validation ──────────────────────────────────────────────────────
  const validateProfile = () => {
    const errors: FieldError = {}
    if (!profile.fullName.trim())          errors.fullName = 'Full name is required'
    if (!profile.email.trim())             errors.email    = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(profile.email)) errors.email = 'Enter a valid email address'
    if (!profile.role.trim())              errors.role     = 'Role is required'
    setProfileErrors(errors)
    return Object.keys(errors).length === 0
  }

  const validatePassword = () => {
    const errors: FieldError = {}
    if (!passwords.current)                errors.current  = 'Current password is required'
    if (!passwords.newPass)                errors.newPass  = 'New password is required'
    else if (passwords.newPass.length < 8) errors.newPass  = 'Password must be at least 8 characters'
    else if (!/[A-Z]/.test(passwords.newPass)) errors.newPass = 'Must include at least one uppercase letter'
    else if (!/[0-9]/.test(passwords.newPass)) errors.newPass = 'Must include at least one number'
    if (!passwords.confirm)                errors.confirm  = 'Please confirm your new password'
    else if (passwords.newPass !== passwords.confirm) errors.confirm = 'Passwords do not match'
    setPassErrors(errors)
    return Object.keys(errors).length === 0
  }

  // Password strength
  const passStrength = (() => {
    const p = passwords.newPass
    if (!p) return null
    let score = 0
    if (p.length >= 8)          score++
    if (/[A-Z]/.test(p))        score++
    if (/[0-9]/.test(p))        score++
    if (/[^A-Za-z0-9]/.test(p)) score++
    if (score <= 1) return { label: 'Weak',   color: 'bg-red-500',   width: 'w-1/4' }
    if (score === 2) return { label: 'Fair',   color: 'bg-amber-500', width: 'w-2/4' }
    if (score === 3) return { label: 'Good',   color: 'bg-blue-500',  width: 'w-3/4' }
    return               { label: 'Strong', color: 'bg-green-500', width: 'w-full' }
  })()

  const handleSaveProfile = () => {
    if (validateProfile()) setToast('Profile updated successfully')
  }

  const handleSavePassword = () => {
    if (validatePassword()) {
      setPasswords({ current: '', newPass: '', confirm: '' })
      setToast('Password changed successfully')
    }
  }

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your account and preferences" />

      <div className="flex flex-col xl:flex-row gap-6">

        {/* Sidebar tabs */}
        <div className="xl:w-48 flex-shrink-0">
          <Card padding={false}>
            <nav className="p-2">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all mb-0.5',
                    activeTab === id
                      ? 'bg-accent/10 text-accent'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800'
                  )}
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </nav>
          </Card>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-4 max-w-2xl">

          {/* ── Profile ── */}
          {activeTab === 'profile' && (
            <>
              <Card>
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-5">Profile Information</h3>
                <div className="space-y-4">
                  {/* Avatar row */}
                  <div className="flex items-center gap-4 pb-4 border-b border-gray-100 dark:border-gray-800">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center text-xl font-bold text-white">
                      AO
                    </div>
                    <div>
                      <Button variant="secondary" size="sm">Change Photo</Button>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-1.5">JPG, PNG or GIF. Max 2MB.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Full Name" value={profile.fullName} onChange={(v) => setProfile({ ...profile, fullName: v })} error={profileErrors.fullName} placeholder="Your full name" />
                    <Field label="Email Address" value={profile.email} onChange={(v) => setProfile({ ...profile, email: v })} error={profileErrors.email} placeholder="you@example.com" type="email" />
                    <Field label="Role" value={profile.role} onChange={(v) => setProfile({ ...profile, role: v })} error={profileErrors.role} placeholder="e.g. Admin" />
                    <Field label="Company" value={profile.company} onChange={(v) => setProfile({ ...profile, company: v })} placeholder="Your company" />
                  </div>
                  <Field label="Bio" value={profile.bio} onChange={(v) => setProfile({ ...profile, bio: v })} placeholder="Tell us a little about yourself" textarea hint="Max 200 characters" />
                </div>
                <div className="flex justify-end mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <Button variant="primary" onClick={handleSaveProfile}>Save Changes</Button>
                </div>
              </Card>
            </>
          )}

          {/* ── Notifications ── */}
          {activeTab === 'notifications' && (
            <Card>
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-1">Notification Preferences</h3>
              <p className="text-xs text-gray-400 dark:text-gray-500 mb-5">Choose what you want to be notified about.</p>

              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                <Toggle checked={notifs.newSignup}    onChange={(v) => setNotifs({ ...notifs, newSignup:    v })} label="New user signup"    description="Get notified when a new user registers" />
                <Toggle checked={notifs.payment}      onChange={(v) => setNotifs({ ...notifs, payment:      v })} label="Payment received"   description="Get notified when an invoice is paid" />
                <Toggle checked={notifs.systemAlert}  onChange={(v) => setNotifs({ ...notifs, systemAlert:  v })} label="System alerts"      description="Critical server and uptime alerts" />
                <Toggle checked={notifs.marketing}    onChange={(v) => setNotifs({ ...notifs, marketing:    v })} label="Marketing emails"   description="Product updates, tips, and offers" />
                <Toggle checked={notifs.weeklyReport} onChange={(v) => setNotifs({ ...notifs, weeklyReport: v })} label="Weekly report"      description="Summary of your dashboard every Monday" />
              </div>

              <div className="flex justify-end mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
                <Button variant="primary" onClick={() => setToast('Notification preferences saved')}>Save Preferences</Button>
              </div>
            </Card>
          )}

          {/* ── Security ── */}
          {activeTab === 'security' && (
            <>
              <Card>
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-5">Change Password</h3>
                <div className="space-y-4">
                  <Field label="Current Password" value={passwords.current} onChange={(v) => setPasswords({ ...passwords, current: v })} error={passErrors.current} type="password" placeholder="Enter current password" />
                  <Field label="New Password" value={passwords.newPass} onChange={(v) => setPasswords({ ...passwords, newPass: v })} error={passErrors.newPass} type="password" placeholder="Min. 8 characters" />

                  {/* Password strength bar */}
                  {passwords.newPass && passStrength && (
                    <div>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-gray-400 dark:text-gray-500">Password strength</span>
                        <span className={cn('font-semibold',
                          passStrength.label === 'Weak'   && 'text-red-500',
                          passStrength.label === 'Fair'   && 'text-amber-500',
                          passStrength.label === 'Good'   && 'text-blue-500',
                          passStrength.label === 'Strong' && 'text-green-500',
                        )}>{passStrength.label}</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div className={cn('h-full rounded-full transition-all duration-300', passStrength.color, passStrength.width)} />
                      </div>
                    </div>
                  )}

                  <Field label="Confirm New Password" value={passwords.confirm} onChange={(v) => setPasswords({ ...passwords, confirm: v })} error={passErrors.confirm} type="password" placeholder="Repeat new password" />
                </div>
                <div className="flex justify-end mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <Button variant="primary" onClick={handleSavePassword}>Update Password</Button>
                </div>
              </Card>

              <Card>
                <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-1">Two-Factor Authentication</h3>
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">Add an extra layer of security to your account.</p>
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Authenticator App</p>
                    <p className="text-xs text-gray-400 mt-0.5">Not configured</p>
                  </div>
                  <Button variant="secondary" size="sm">Enable</Button>
                </div>
              </Card>

              <Card>
                <h3 className="text-sm font-bold text-red-500 mb-1">Danger Zone</h3>
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">These actions are permanent and cannot be undone.</p>
                <div className="flex flex-wrap gap-2">
                  <Button variant="danger" size="sm">Reset Dashboard Data</Button>
                  <Button variant="danger" size="sm">Delete Account</Button>
                </div>
              </Card>
            </>
          )}

          {/* ── Appearance ── */}
          {activeTab === 'appearance' && (
            <Card>
              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 mb-1">Appearance</h3>
              <p className="text-xs text-gray-400 dark:text-gray-500 mb-5">Customise how Nexus looks for you.</p>

              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                <Toggle
                  checked={isDark}
                  onChange={toggle}
                  label="Dark Mode"
                  description="Switch between dark and light theme"
                />
              </div>

              {/* Theme preview */}
              <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">Theme Preview</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Dark',  bg: 'bg-gray-950', card: 'bg-gray-900', text: 'text-gray-100', border: 'border-gray-800', active: isDark },
                    { label: 'Light', bg: 'bg-slate-100', card: 'bg-white',   text: 'text-gray-900', border: 'border-gray-200', active: !isDark },
                  ].map(({ label, bg, card, text, border, active }) => (
                    <button
                      key={label}
                      onClick={() => { if (label === 'Dark' && !isDark) toggle(); if (label === 'Light' && isDark) toggle() }}
                      className={cn('rounded-xl p-3 border-2 transition-all', active ? 'border-accent' : 'border-transparent')}
                    >
                      <div className={cn('rounded-lg p-3', bg)}>
                        <div className={cn('rounded-md p-2 border', card, border)}>
                          <div className="flex gap-1.5 mb-2">
                            <div className="w-2 h-2 rounded-full bg-red-400" />
                            <div className="w-2 h-2 rounded-full bg-amber-400" />
                            <div className="w-2 h-2 rounded-full bg-green-400" />
                          </div>
                          <div className="space-y-1">
                            <div className={cn('h-1.5 rounded w-3/4 opacity-60', text === 'text-gray-100' ? 'bg-gray-600' : 'bg-gray-300')} />
                            <div className={cn('h-1.5 rounded w-1/2 opacity-40', text === 'text-gray-100' ? 'bg-gray-600' : 'bg-gray-300')} />
                          </div>
                        </div>
                      </div>
                      <p className={cn('text-xs font-semibold mt-2', active ? 'text-accent' : 'text-gray-400 dark:text-gray-500')}>{label}{active ? ' ✓' : ''}</p>
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          )}

        </div>
      </div>

      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </>
  )
}
