'use client';

import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

type AuthMode = 'login' | 'register' | 'forgot';
type Values = { name?: string; email: string; password?: string };

export function AuthForm({ mode }: { mode: AuthMode }) {
  const { register, handleSubmit, formState } = useForm<Values>();
  const title = mode === 'login' ? 'Welcome back' : mode === 'register' ? 'Create your account' : 'Reset your password';
  const button = mode === 'login' ? 'Login' : mode === 'register' ? 'Register' : 'Send reset link';

  function onSubmit() {
    // This is prepared for Clerk or a backend auth service.
  }

  return (
    <main className="container-shell section-padding">
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
        <h1 className="text-2xl font-bold text-slate-950">{title}</h1>
        <p className="mt-2 text-sm text-slate-600">Secure access for patients, hospital teams, and administrators.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4">
          {mode === 'register' ? (
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Full name
              <span className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} /><Input className="pl-10" {...register('name', { required: true })} /></span>
            </label>
          ) : null}
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Email
            <span className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} /><Input className="pl-10" type="email" {...register('email', { required: true })} /></span>
          </label>
          {mode !== 'forgot' ? (
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Password
              <span className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} /><Input className="pl-10" type="password" {...register('password', { required: true, minLength: 8 })} /></span>
            </label>
          ) : null}
          <Button type="submit" disabled={formState.isSubmitting}>{button}<ArrowRight size={17} /></Button>
        </form>
        <div className="mt-5 grid gap-2 text-sm text-slate-600">
          <button className="rounded-xl border border-slate-200 px-4 py-2 font-medium text-slate-700">Continue with Google</button>
          <button className="rounded-xl border border-slate-200 px-4 py-2 font-medium text-slate-700">Continue with Facebook</button>
        </div>
        <div className="mt-5 flex justify-between text-sm">
          <Link className="text-sky-700 hover:underline" href="/auth/login">Login</Link>
          <Link className="text-sky-700 hover:underline" href="/auth/register">Register</Link>
          <Link className="text-sky-700 hover:underline" href="/auth/forgot-password">Forgot password</Link>
        </div>
      </div>
    </main>
  );
}

