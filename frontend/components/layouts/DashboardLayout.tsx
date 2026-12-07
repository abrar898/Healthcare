'use client'

import { ReactNode, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import type { IconType } from 'react-icons'
import {
  FiActivity, FiAlertTriangle, FiBarChart2, FiBell, FiCalendar, FiClipboard, FiClock, FiCpu, FiFileText,
  FiGrid, FiHeart, FiHome, FiLogOut, FiMapPin, FiMenu, FiMessageSquare, FiMic, FiPackage,
  FiPlusCircle, FiShoppingBag, FiThermometer, FiUserPlus, FiUsers, FiVideo, FiX,
} from 'react-icons/fi'
import { authService } from '@/services/authService'
import { User } from '@/types'
import { Logo } from '@/components/Brand'

type Role = 'admin' | 'doctor' | 'patient' | 'lhw' | 'pharmacist'
type NavItem = { name: string; href: string; icon: IconType }
type NavGroup = { title?: string; items: NavItem[] }

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

const ROLE_LABEL: Record<Role, string> = {
  admin: 'Administrator', doctor: 'Doctor', patient: 'Patient', lhw: 'Health worker', pharmacist: 'Pharmacist',
}

// Roles that have a notifications page.
const HAS_NOTIFICATIONS: Role[] = ['admin', 'doctor', 'patient']

const NAVIGATION: Record<Role, NavGroup[]> = {
  admin: [
    { items: [{ name: 'Overview', href: '/dashboard/admin', icon: FiGrid }] },
    {
      title: 'Manage', items: [
        { name: 'Patients', href: '/dashboard/admin/users', icon: FiUsers },
        { name: 'Doctors', href: '/dashboard/admin/doctors', icon: FiActivity },
        { name: 'Hospitals', href: '/dashboard/admin/hospitals', icon: FiHome },
        { name: 'Pharmacy', href: '/dashboard/admin/pharmacy', icon: FiPackage },
        { name: 'Notifications', href: '/dashboard/admin/notifications', icon: FiBell },
      ],
    },
  ],
  doctor: [
    { items: [{ name: 'Overview', href: '/dashboard/doctor', icon: FiGrid }] },
    {
      title: 'Care', items: [
        { name: 'Appointments', href: '/dashboard/doctor/appointments', icon: FiCalendar },
        { name: 'Patients', href: '/dashboard/doctor/patients', icon: FiUsers },
        { name: 'Consultations', href: '/dashboard/doctor/consultations', icon: FiClipboard },
        { name: 'Prescriptions', href: '/dashboard/doctor/prescriptions', icon: FiFileText },
        { name: 'Vitals', href: '/dashboard/doctor/vitals', icon: FiHeart },
      ],
    },
    {
      title: 'Communicate', items: [
        { name: 'Messages', href: '/dashboard/doctor/chat', icon: FiMessageSquare },
        { name: 'Video call', href: '/dashboard/doctor/video-call', icon: FiVideo },
        { name: 'Voice notes', href: '/dashboard/doctor/voice-notes', icon: FiMic },
        { name: 'Alerts', href: '/dashboard/doctor/alerts', icon: FiAlertTriangle },
      ],
    },
    {
      title: 'Practice', items: [
        { name: 'Availability', href: '/dashboard/doctor/availability', icon: FiClock },
        { name: 'Analytics', href: '/dashboard/doctor/analytics', icon: FiBarChart2 },
      ],
    },
  ],
  patient: [
    { items: [{ name: 'Overview', href: '/dashboard/patient', icon: FiGrid }] },
    {
      title: 'Care', items: [
        { name: 'Appointments', href: '/dashboard/patient/appointments', icon: FiCalendar },
        { name: 'Find a doctor', href: '/dashboard/patient/doctors', icon: FiActivity },
        { name: 'Consultations', href: '/dashboard/patient/consultations', icon: FiClipboard },
        { name: 'Prescriptions', href: '/dashboard/patient/prescriptions', icon: FiFileText },
        { name: 'Health records', href: '/dashboard/patient/health-records', icon: FiHeart },
        { name: 'Conditions', href: '/dashboard/patient/diseases', icon: FiThermometer },
      ],
    },
    {
      title: 'Talk to someone', items: [
        { name: 'Messages', href: '/dashboard/patient/messages', icon: FiMessageSquare },
        { name: 'Video call', href: '/dashboard/patient/video-call', icon: FiVideo },
        { name: 'AI assistant', href: '/dashboard/patient/chatbot', icon: FiCpu },
        { name: 'Symptom checker', href: '/dashboard/patient/symptom-checker', icon: FiActivity },
      ],
    },
    {
      title: 'Nearby', items: [
        { name: 'Pharmacy', href: '/dashboard/patient/pharmacy', icon: FiShoppingBag },
        { name: 'Hospitals', href: '/dashboard/patient/nearby-hospitals', icon: FiMapPin },
      ],
    },
  ],
  lhw: [
    { items: [{ name: 'Overview', href: '/dashboard/lhw', icon: FiGrid }] },
    {
      title: 'Field work', items: [
        { name: 'Register patient', href: '/dashboard/lhw/register-patient', icon: FiUserPlus },
        { name: 'My patients', href: '/dashboard/lhw/patients', icon: FiUsers },
        { name: 'Start consultation', href: '/dashboard/lhw/start-consultation', icon: FiClipboard },
      ],
    },
  ],
  pharmacist: [
    { items: [{ name: 'Overview', href: '/dashboard/pharmacist', icon: FiGrid }] },
    {
      title: 'Pharmacy', items: [
        { name: 'Prescriptions', href: '/dashboard/pharmacist/prescriptions', icon: FiFileText },
        { name: 'Medicines', href: '/dashboard/pharmacist/medicines', icon: FiPackage },
        { name: 'Add medicine', href: '/dashboard/pharmacist/add-medicine', icon: FiPlusCircle },
      ],
    },
  ],
}

function isActive(pathname: string, href: string, role: Role) {
  if (href === `/dashboard/${role}`) return pathname === href
  return pathname === href || pathname.startsWith(href + '/')
}

function Avatar({ name }: { name: string }) {
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-teal-600 text-sm font-semibold text-white">
      {name.slice(0, 1).toUpperCase()}
    </span>
  )
}

function Sidebar({ role, user, pathname, onNavigate, onLogout }: {
  role: Role; user: User; pathname: string; onNavigate?: () => void; onLogout: () => void
}) {
  const displayName = user.name || user.email
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5">
        <Logo href={`/dashboard/${role}`} subtitle={`${ROLE_LABEL[role]} portal`} />
      </div>
      <nav className="flex-1 overflow-y-auto px-3 pb-4" aria-label="Main">
        {NAVIGATION[role].map((group, gi) => (
          <div key={gi} className={gi ? 'mt-5' : 'mt-2'}>
            {group.title && (
              <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">{group.title}</p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(pathname, item.href, role)
                const Icon = item.icon
                return (
                  <li key={item.href}>
                    <Link href={item.href} onClick={onNavigate} aria-current={active ? 'page' : undefined}
                      className={`group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${active
                        ? 'bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white'}`}>
                      <Icon className={`h-[18px] w-[18px] shrink-0 ${active ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'}`} />
                      {item.name}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="border-t border-slate-200/80 p-3 dark:border-white/5">
        <div className="flex items-center gap-3 rounded-xl p-2">
          <Avatar name={displayName} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{displayName}</p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
          </div>
          <button onClick={onLogout} title="Sign out" aria-label="Sign out"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10">
            <FiLogOut className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default function DashboardLayout({ children, role }: { children: ReactNode; role: Role }) {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState<User | null>(null)
  const [unread, setUnread] = useState(0)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const current = authService.getCurrentUser()
    if (!current) { router.replace('/auth/login'); return }
    if (current.role !== role) { router.replace(`/dashboard/${current.role}`); return }
    setUser(current)
  }, [role, router])

  // Unread badge (only for roles that have a notifications page).
  useEffect(() => {
    if (!user || !HAS_NOTIFICATIONS.includes(role)) return
    const load = async () => {
      try {
        const res = await fetch(`${API}/notifications`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
        if (res.ok) {
          const data = await res.json()
          if (Array.isArray(data)) setUnread(data.filter((n: { read?: boolean }) => !n.read).length)
        }
      } catch { /* offline or API asleep; keep the last count */ }
    }
    load()
    const id = setInterval(load, 30000)
    return () => clearInterval(id)
  }, [user, role])

  // Close the drawer on navigation and scroll the content back to top.
  useEffect(() => {
    setDrawerOpen(false)
    window.scrollTo({ top: 0 })
  }, [pathname])

  useEffect(() => {
    if (!drawerOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawerOpen(false) }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [drawerOpen])

  const pageTitle = useMemo(() => {
    const items = NAVIGATION[role].flatMap((g) => g.items)
    const match = items.filter((i) => isActive(pathname, i.href, role)).sort((a, b) => b.href.length - a.href.length)[0]
    return match?.name ?? (pathname.endsWith('/notifications') ? 'Notifications' : 'Dashboard')
  }, [pathname, role])

  const logout = () => {
    authService.logout()
    router.replace('/')
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#0b1120]">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-teal-600 border-r-transparent" role="status" aria-label="Loading" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b1120]">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200/80 bg-white dark:border-white/5 dark:bg-[#0f172a] lg:block">
        <Sidebar role={role} user={user} pathname={pathname} onLogout={logout} />
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[min(18rem,85vw)] animate-slide-in bg-white shadow-2xl dark:bg-[#0f172a]">
            <button onClick={() => setDrawerOpen(false)} aria-label="Close menu"
              className="absolute right-3 top-3.5 flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5">
              <FiX className="h-5 w-5" />
            </button>
            <Sidebar role={role} user={user} pathname={pathname} onNavigate={() => setDrawerOpen(false)} onLogout={logout} />
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-lg dark:border-white/5 dark:bg-[#0b1120]/85 sm:px-6">
          <button onClick={() => setDrawerOpen(true)} aria-label="Open menu"
            className="-ml-1 flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5 lg:hidden">
            <FiMenu className="h-5 w-5" />
          </button>
          <h1 className="min-w-0 flex-1 truncate font-display text-lg font-semibold text-slate-900 dark:text-white">{pageTitle}</h1>

          {HAS_NOTIFICATIONS.includes(role) && (
            <Link href={`/dashboard/${role}/notifications`} aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
              className="relative flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white">
              <FiBell className="h-[18px] w-[18px]" />
              {unread > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                  {unread > 9 ? '9+' : unread}
                </span>
              )}
            </Link>
          )}
          <span className="hidden sm:block"><Avatar name={user.name || user.email} /></span>
        </header>

        <main className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-6 sm:py-6">
          <div className="min-w-0 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-soft dark:border-white/5 dark:bg-slate-900/60 sm:rounded-3xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
