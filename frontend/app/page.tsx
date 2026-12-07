'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { IconType } from 'react-icons'
import {
  FiActivity, FiArrowRight, FiCalendar, FiCheck, FiCpu, FiFileText, FiHeart, FiMapPin, FiMenu,
  FiMessageSquare, FiMoon, FiPackage, FiShield, FiSun, FiUserPlus, FiUsers, FiVideo, FiX,
} from 'react-icons/fi'
import { Logo } from '@/components/Brand'
import { useTheme } from '@/contexts/ThemeContext'
import { authService } from '@/services/authService'

const NAV = [
  { href: '#features', label: 'Features' },
  { href: '#how', label: 'How it works' },
  { href: '#roles', label: 'Who it’s for' },
  { href: '#faq', label: 'FAQ' },
]

const FEATURES: { icon: IconType; title: string; text: string; tint: string }[] = [
  { icon: FiVideo, title: 'Video consultations', text: 'Face-to-face visits in the browser. No app to install, works on a basic phone.', tint: 'bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300' },
  { icon: FiCpu, title: 'AI symptom checker', text: 'Describe how you feel and get safe triage guidance and the right specialist.', tint: 'bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300' },
  { icon: FiFileText, title: 'E-prescriptions', text: 'Doctors issue signed PDF prescriptions that go straight to the pharmacy.', tint: 'bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300' },
  { icon: FiMapPin, title: 'Nearby hospitals', text: 'A live map of hospitals around you with specialties and directions.', tint: 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300' },
  { icon: FiMessageSquare, title: 'Secure messaging', text: 'Chat, send photos and voice notes to your doctor between visits.', tint: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300' },
  { icon: FiPackage, title: 'Pharmacy & stock', text: 'Order medicines and let pharmacists track stock and fulfil orders.', tint: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' },
]

const STEPS = [
  { icon: FiActivity, title: 'Check your symptoms', text: 'Answer a few questions or chat with the AI assistant.' },
  { icon: FiCalendar, title: 'Book a doctor', text: 'Pick a specialist and a time that suits you, often the same day.' },
  { icon: FiVideo, title: 'Meet over video', text: 'Talk it through, share reports, and get a plan.' },
  { icon: FiPackage, title: 'Collect your medicine', text: 'Your prescription is waiting at the pharmacy.' },
]

const ROLES: { icon: IconType; role: string; text: string; points: string[] }[] = [
  { icon: FiHeart, role: 'Patients', text: 'Care without the queue.', points: ['Book and join visits', 'Records and prescriptions in one place', 'AI health assistant'] },
  { icon: FiActivity, role: 'Doctors', text: 'Run your practice online.', points: ['Availability and appointments', 'Consultation notes and vitals', 'One-click prescriptions'] },
  { icon: FiUserPlus, role: 'Health workers', text: 'Bring care door to door.', points: ['Register patients in the field', 'Start a consult for them', 'Follow up on visits'] },
  { icon: FiPackage, role: 'Pharmacists', text: 'Fill prescriptions faster.', points: ['Incoming e-prescriptions', 'Medicine inventory', 'Mark orders collected'] },
]

const FAQ = [
  { q: 'Is BioCare free?', a: 'This is a portfolio demo. Every feature is open to try with the demo accounts on the sign-in page.' },
  { q: 'Do I need to install anything?', a: 'No. Video calls, chat and the map all run in a modern browser on desktop or mobile.' },
  { q: 'Can the AI diagnose me?', a: 'No. The symptom checker gives triage guidance and suggests a specialist. Always confirm with a doctor.' },
  { q: 'Who can see my records?', a: 'Only you and the clinicians you consult. Every request is authenticated and checked against your role.' },
]

function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-teal-200/60 via-cyan-100/40 to-transparent blur-2xl dark:from-teal-500/20 dark:via-cyan-500/10" />
      <div className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900 sm:p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Good morning,</p>
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">Ali Raza</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">All vitals normal</span>
        </div>
        <div className="mt-4 rounded-2xl bg-gradient-to-br from-teal-600 to-cyan-700 p-4 text-white">
          <p className="text-xs text-teal-100">Next appointment</p>
          <div className="mt-2 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 font-semibold">SK</span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold">Dr. Sara Khan</p>
              <p className="text-xs text-teal-100">General Medicine · Today, 4:30 PM</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-teal-700"><FiVideo /> Join</span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[['72', 'Heart rate', 'bpm'], ['118/76', 'Blood pressure', ''], ['98%', 'Oxygen', '']].map(([v, l, u]) => (
            <div key={l} className="rounded-xl bg-slate-50 px-2 py-3 dark:bg-white/5">
              <p className="font-display text-base font-bold text-slate-900 dark:text-white">{v}<span className="text-xs font-medium text-slate-400"> {u}</span></p>
              <p className="text-[11px] text-slate-500">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-100 p-3 dark:border-white/5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600 dark:bg-violet-500/10"><FiCpu /></span>
          <p className="min-w-0 flex-1 truncate text-sm text-slate-600 dark:text-slate-300">“Mild fever for 2 days, sore throat…”</p>
          <span className="text-xs font-semibold text-violet-600">Low urgency</span>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-xl dark:border-white/10 dark:bg-slate-900 sm:flex">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white"><FiCheck /></span>
        <div className="text-xs">
          <p className="font-semibold text-slate-900 dark:text-white">Prescription ready</p>
          <p className="text-slate-500">City Pharmacy · 1.2 km</p>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [dashboardHref, setDashboardHref] = useState<string | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useEffect(() => {
    const user = authService.getCurrentUser()
    if (user) setDashboardHref(`/dashboard/${user.role}`)
  }, [])

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/80 backdrop-blur-lg dark:border-white/5 dark:bg-[#0b1120]/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white">{n.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-1.5">
            <button onClick={toggleTheme} aria-label="Toggle dark mode" className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5">
              {theme === 'light' ? <FiMoon /> : <FiSun />}
            </button>
            {dashboardHref ? (
              <Link href={dashboardHref} className="hidden rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 sm:inline-flex">Open dashboard</Link>
            ) : (
              <>
                <Link href="/auth/login" className="hidden rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5 sm:inline-flex">Sign in</Link>
                <Link href="/auth/register" className="hidden rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 sm:inline-flex">Get started</Link>
              </>
            )}
            <button onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Menu" className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5 md:hidden">
              {menuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="border-t border-slate-200/60 px-4 pb-4 pt-2 dark:border-white/5 md:hidden">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5">{n.label}</a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              {dashboardHref ? (
                <Link href={dashboardHref} className="col-span-2 rounded-xl bg-teal-600 px-4 py-2.5 text-center text-sm font-semibold text-white">Open dashboard</Link>
              ) : (
                <>
                  <Link href="/auth/login" className="rounded-xl border border-slate-200 px-4 py-2.5 text-center text-sm font-semibold dark:border-white/10">Sign in</Link>
                  <Link href="/auth/register" className="rounded-xl bg-teal-600 px-4 py-2.5 text-center text-sm font-semibold text-white">Get started</Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(20,184,166,0.12),transparent_55%)]" />
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-12 sm:px-6 sm:pt-20 lg:grid-cols-2 lg:gap-10 lg:pb-28">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-500" /> Telehealth for patients, clinics and field workers
              </span>
              <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                See a doctor <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">today</span>, from wherever you are.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                BioCare connects patients with doctors, health workers and pharmacies: video visits, an AI symptom checker,
                e-prescriptions and a map of nearby hospitals in one place.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={dashboardHref ?? '/auth/register'} className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-600/25 transition hover:bg-teal-700">
                  {dashboardHref ? 'Open your dashboard' : 'Create a free account'} <FiArrowRight />
                </Link>
                <Link href="/auth/login" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5">
                  Try a demo account
                </Link>
              </div>
              <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
                {[['5', 'Roles in one platform'], ['29', 'Partner hospitals'], ['24/7', 'AI assistant']].map(([v, l]) => (
                  <div key={l}>
                    <dt className="sr-only">{l}</dt>
                    <dd className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">{v}</dd>
                    <dd className="text-xs text-slate-500 dark:text-slate-400">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <DashboardPreview />
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-20 border-y border-slate-100 bg-slate-50/70 py-20 dark:border-white/5 dark:bg-white/[.02] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">Everything in one place</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">From first symptom to the pharmacy counter</h2>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, text, tint }) => (
                <div key={title} className="rounded-2xl border border-slate-200/80 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-soft dark:border-white/5 dark:bg-slate-900/60">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tint}`}><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">How it works</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">Four steps, no waiting room</h2>
            </div>
            <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="relative text-center">
                  {i < STEPS.length - 1 && <span className="absolute left-1/2 top-7 hidden h-px w-full bg-gradient-to-r from-teal-200 to-transparent dark:from-teal-500/30 lg:block" aria-hidden="true" />}
                  <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-600/25"><Icon className="h-6 w-6" /></span>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-400">Step {i + 1}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm text-slate-600 dark:text-slate-400">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Roles */}
        <section id="roles" className="scroll-mt-20 bg-slate-900 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-teal-300">Who it’s for</p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">A workspace for everyone in the care chain</h2>
              <p className="mt-4 text-slate-300">Each role gets its own dashboard, tuned to the job, while sharing one patient record.</p>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ROLES.map(({ icon: Icon, role, text, points }) => (
                <div key={role} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 transition hover:bg-white/[.08]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/15 text-teal-300"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-5 font-display text-lg font-semibold">{role}</h3>
                  <p className="mt-1 text-sm text-slate-400">{text}</p>
                  <ul className="mt-4 space-y-2">
                    {points.map((p) => (
                      <li key={p} className="flex gap-2 text-sm text-slate-300"><FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">FAQ</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">Questions, answered</h2>
              <p className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><FiShield className="text-teal-600" /> Demo data only. Please don’t enter real medical details.</p>
            </div>
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 dark:divide-white/5 dark:border-white/5">
              {FAQ.map(({ q, a }, i) => (
                <div key={q}>
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-slate-900 dark:text-white">
                    {q}
                    <span className={`text-xl leading-none text-teal-600 transition ${openFaq === i ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
                  </button>
                  {openFaq === i && <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 pb-20 sm:px-6">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-teal-600 to-cyan-800 px-6 py-14 text-center text-white sm:px-12">
            <FiUsers className="mx-auto h-8 w-8 text-teal-200" />
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold sm:text-4xl">Ready to try it? Pick a role and look around.</h2>
            <p className="mx-auto mt-3 max-w-xl text-teal-100">Five demo accounts are waiting on the sign-in page. No sign-up needed.</p>
            <Link href="/auth/login" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-teal-800 shadow-lg transition hover:bg-teal-50">
              Explore the demo <FiArrowRight />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/70 dark:border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-6">
          <Logo />
          <p>© {new Date().getFullYear()} BioCare. A portfolio project, not a medical service.</p>
        </div>
      </footer>
    </div>
  )
}
