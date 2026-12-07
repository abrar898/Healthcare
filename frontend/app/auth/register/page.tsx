'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import type { IconType } from 'react-icons'
import { FiActivity, FiPackage, FiUser, FiUsers } from 'react-icons/fi'
import { authService } from '@/services/authService'
import AuthShell, { inputClass, labelClass, primaryButton } from '@/components/AuthShell'

type Role = 'patient' | 'doctor' | 'lhw' | 'pharmacist'

const ROLES: { value: Role; label: string; icon: IconType }[] = [
  { value: 'patient', label: 'Patient', icon: FiUser },
  { value: 'doctor', label: 'Doctor', icon: FiActivity },
  { value: 'lhw', label: 'Health worker', icon: FiUsers },
  { value: 'pharmacist', label: 'Pharmacist', icon: FiPackage },
]

const SPECIALIZATIONS = ['General Medicine', 'Cardiology', 'Pediatrics', 'Dermatology', 'Neurology', 'Orthopedics', 'Gynecology', 'Psychiatry', 'ENT', 'Ophthalmology']

export default function RegisterPage() {
  const router = useRouter()
  const [role, setRole] = useState<Role>('patient')
  const [form, setForm] = useState({ name: '', email: '', password: '', age: '', gender: '', specialization: 'General Medicine' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [key]: e.target.value })

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    if (form.password.length < 6) return setError('Use at least 6 characters for your password.')
    if (role === 'patient' && (!form.age || !form.gender)) return setError('Please add your age and gender.')

    const extra: Record<string, unknown> = {}
    if (role === 'patient') Object.assign(extra, { age: parseInt(form.age, 10), gender: form.gender })
    if (role === 'doctor') extra.specialization = form.specialization

    setBusy(true)
    try {
      await authService.register(form.email.trim(), form.password, role, form.name.trim(), extra)
      await authService.login(form.email.trim(), form.password)
      toast.success('Your account is ready.')
      router.push(`/dashboard/${role}`)
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Could not create your account.')
      setBusy(false)
    }
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Free for patients and health workers. Takes under a minute."
      footer={<>Already have an account? <Link href="/auth/login" className="font-semibold text-teal-700 hover:underline dark:text-teal-400">Sign in</Link></>}
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <fieldset>
          <legend className={labelClass}>I am a</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ROLES.map(({ value, label, icon: Icon }) => (
              <label key={value}
                className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center text-xs font-semibold transition ${role === value
                  ? 'border-teal-500 bg-teal-50 text-teal-800 ring-2 ring-teal-500/20 dark:bg-teal-500/10 dark:text-teal-300'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300 dark:border-white/10 dark:text-slate-300'}`}>
                <input type="radio" name="role" value={value} checked={role === value} onChange={() => setRole(value)} className="sr-only" />
                <Icon className="h-5 w-5" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {error && (
          <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">{error}</p>
        )}

        <div>
          <label htmlFor="name" className={labelClass}>Full name</label>
          <input id="name" autoComplete="name" required className={inputClass} value={form.name} onChange={set('name')} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" type="email" autoComplete="email" required className={inputClass} value={form.email} onChange={set('email')} />
        </div>
        <div>
          <label htmlFor="password" className={labelClass}>Password</label>
          <input id="password" type="password" autoComplete="new-password" required minLength={6} className={inputClass}
            value={form.password} onChange={set('password')} aria-describedby="pw-hint" />
          <p id="pw-hint" className="mt-1.5 text-xs text-slate-400">At least 6 characters.</p>
        </div>

        {role === 'patient' && (
          <div className="grid grid-cols-2 gap-3 animate-fade-up">
            <div>
              <label htmlFor="age" className={labelClass}>Age</label>
              <input id="age" type="number" inputMode="numeric" min={0} max={120} required className={inputClass} value={form.age} onChange={set('age')} />
            </div>
            <div>
              <label htmlFor="gender" className={labelClass}>Gender</label>
              <select id="gender" required className={inputClass} value={form.gender} onChange={set('gender')}>
                <option value="" disabled>Select</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        )}

        {role === 'doctor' && (
          <div className="animate-fade-up">
            <label htmlFor="spec" className={labelClass}>Specialization</label>
            <select id="spec" className={inputClass} value={form.specialization} onChange={set('specialization')}>
              {SPECIALIZATIONS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        )}

        <button type="submit" className={primaryButton} disabled={busy || !form.name || !form.email || !form.password}>
          {busy ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" /> : 'Create account'}
        </button>
        <p className="text-center text-xs text-slate-400">BioCare is a demo project. Don’t enter real medical information.</p>
      </form>
    </AuthShell>
  )
}
