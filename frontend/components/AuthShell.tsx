import { ReactNode } from 'react'
import Link from 'next/link'
import { FiCheckCircle, FiMapPin, FiShield, FiVideo } from 'react-icons/fi'
import { Logo } from '@/components/Brand'

const POINTS = [
  { icon: FiVideo, text: 'See a doctor over video from anywhere' },
  { icon: FiShield, text: 'Prescriptions sent straight to your pharmacy' },
  { icon: FiMapPin, text: 'Find the nearest hospital in seconds' },
]

export default function AuthShell({ title, subtitle, children, footer }: {
  title: string; subtitle: string; children: ReactNode; footer: ReactNode
}) {
  return (
    <div className="grid min-h-[100dvh] bg-white dark:bg-[#0b1120] lg:grid-cols-[1.05fr_1fr]">
      <main className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Logo />
          <Link href="/" className="text-sm font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white">← Home</Link>
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10 animate-fade-up">
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">{title}</h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">{footer}</p>
        </div>
      </main>

      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-teal-600 via-teal-700 to-cyan-900 lg:flex lg:flex-col lg:justify-center lg:px-14 xl:px-20">
        <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-teal-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="relative max-w-md">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-50 ring-1 ring-white/20">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Care that reaches every village
          </span>
          <h2 className="mt-6 font-display text-4xl font-bold leading-tight text-white xl:text-5xl">Healthcare, without the waiting room.</h2>
          <ul className="mt-10 space-y-4">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-teal-50">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15"><Icon className="h-5 w-5" /></span>
                {text}
              </li>
            ))}
          </ul>
          <figure className="mt-12 rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur">
            <blockquote className="text-sm leading-relaxed text-teal-50">
              “I registered twelve mothers in one morning and two of them saw a doctor the same day. That used to take a week.”
            </blockquote>
            <figcaption className="mt-3 flex items-center gap-2 text-xs font-semibold text-white">
              <FiCheckCircle className="h-4 w-4 text-emerald-300" /> Lady Health Worker, Rawalpindi
            </figcaption>
          </figure>
        </div>
      </aside>
    </div>
  )
}

export const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-500/15 dark:border-white/10'
export const labelClass = 'mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300'
export const primaryButton =
  'inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700 active:scale-[.99] disabled:cursor-not-allowed disabled:opacity-60'
