'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { FiArrowRight, FiEye, FiEyeOff } from 'react-icons/fi'
import { authService } from '@/services/authService'
import AuthShell, { inputClass, labelClass, primaryButton } from '@/components/AuthShell'
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from '@/components/Brand'

function Spinner() {
  return <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" aria-hidden="true" />
}

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState<string | null>(null)
  const [error, setError] = useState('')

  async function signIn(mail: string, pass: string, key: string) {
    setBusy(key)
    setError('')
    try {
      const { user } = await authService.login(mail, pass)
      toast.success(`Welcome back${user?.name ? `, ${user.name.split(' ')[0]}` : ''}!`)
      router.push(`/dashboard/${user.role}`)
    } catch (err: any) {
      const message = err?.response?.data?.message
        || (err?.code === 'ERR_NETWORK' ? 'Cannot reach the server. It may be waking up; try again in a moment.' : 'Sign in failed')
      setError(message)
      setBusy(null)
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    signIn(email.trim(), password, 'form')
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your BioCare account."
      footer={<>New to BioCare? <Link href="/auth/register" className="font-semibold text-teal-700 hover:underline dark:text-teal-400">Create an account</Link></>}
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        {error && (
          <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">{error}</p>
        )}
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" type="email" autoComplete="email" required className={inputClass}
            placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label htmlFor="password" className={labelClass}>Password</label>
          <div className="relative">
            <input id="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required
              className={`${inputClass} pr-11`} value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-slate-400 hover:text-slate-600">
              {showPassword ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <button type="submit" className={primaryButton} disabled={!!busy || !email || !password}>
          {busy === 'form' ? <Spinner /> : <>Sign in <FiArrowRight className="h-4 w-4" /></>}
        </button>
      </form>

      <div className="my-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" /> Explore with a demo account <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {DEMO_ACCOUNTS.map((a) => (
          <button key={a.role} type="button" disabled={!!busy} onClick={() => signIn(a.email, DEMO_PASSWORD, a.role)}
            className="group flex items-start gap-3 rounded-xl border border-slate-200 px-3.5 py-3 text-left transition hover:border-teal-300 hover:bg-teal-50/60 disabled:opacity-60 dark:border-white/10 dark:hover:border-teal-500/40 dark:hover:bg-teal-500/5 sm:last:col-span-2">
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
                {a.label}
                {busy === a.role && <Spinner />}
              </span>
              <span className="mt-0.5 block text-xs leading-snug text-slate-500 dark:text-slate-400">{a.blurb}</span>
            </span>
            <FiArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-teal-600" />
          </button>
        ))}
      </div>
    </AuthShell>
  )
}
