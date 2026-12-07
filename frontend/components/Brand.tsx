import Link from 'next/link'

export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    // Solid fills only: an SVG gradient id would be shared by every logo on the
    // page and break when the first copy sits inside a hidden element.
    <svg viewBox="0 0 32 32" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#0d9488" />
      <path d="M16 0h7a9 9 0 0 1 9 9v7z" fill="#14b8a6" opacity=".55" />
      <path d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z" fill="#fff" />
    </svg>
  )
}

export function Logo({ href = '/', subtitle }: { href?: string; subtitle?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5" aria-label="BioCare home">
      <LogoMark />
      <span className="flex flex-col leading-tight">
        <span className="font-display text-[17px] font-bold text-slate-900 dark:text-white">BioCare</span>
        {subtitle && <span className="text-[11px] capitalize text-slate-500 dark:text-slate-400">{subtitle}</span>}
      </span>
    </Link>
  )
}

export const DEMO_ACCOUNTS = [
  { role: 'patient', label: 'Patient', email: 'patient@demo.care', blurb: 'Book visits, chat with the AI, find hospitals' },
  { role: 'doctor', label: 'Doctor', email: 'doctor@demo.care', blurb: 'Appointments, consultations, prescriptions' },
  { role: 'lhw', label: 'Health worker', email: 'lhw@demo.care', blurb: 'Register patients in the field' },
  { role: 'pharmacist', label: 'Pharmacist', email: 'pharmacist@demo.care', blurb: 'Fill prescriptions, manage stock' },
  { role: 'admin', label: 'Admin', email: 'admin@demo.care', blurb: 'Users, doctors, hospitals, pharmacy' },
] as const

export const DEMO_PASSWORD = 'demo1234'
