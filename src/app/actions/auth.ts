'use server'

import { signIn, signOut } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { AuthError } from 'next-auth'
import { redirect } from 'next/navigation'

type FormState = {
  error?: string
  fieldErrors?: {
    email?: string[]
    password?: string[]
    name?: string[]
    confirmPassword?: string[]
  }
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function login(
  _prevState: FormState | undefined,
  formData: FormData
): Promise<FormState> {
  const email = (formData.get('email') as string) || ''
  const password = (formData.get('password') as string) || ''

  const fieldErrors: FormState['fieldErrors'] = {}

  if (!email || !isValidEmail(email)) {
    fieldErrors.email = ['Please enter a valid email address.']
  }
  if (!password || password.length < 6) {
    fieldErrors.password = ['Password must be at least 6 characters.']
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors }
  }

  try {
    await signIn('credentials', { email, password, redirectTo: '/' })
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: 'Invalid email or password.' }
    }
    throw error
  }

  redirect('/')
}

export async function signup(
  _prevState: FormState | undefined,
  formData: FormData
): Promise<FormState> {
  const name = (formData.get('name') as string) || ''
  const email = (formData.get('email') as string) || ''
  const password = (formData.get('password') as string) || ''
  const confirmPassword = (formData.get('confirmPassword') as string) || ''

  const fieldErrors: FormState['fieldErrors'] = {}

  if (!name || name.trim().length < 2) {
    fieldErrors.name = ['Name must be at least 2 characters.']
  }
  if (!email || !isValidEmail(email)) {
    fieldErrors.email = ['Please enter a valid email address.']
  }
  if (!password || password.length < 6) {
    fieldErrors.password = ['Password must be at least 6 characters.']
  }
  if (password !== confirmPassword) {
    fieldErrors.confirmPassword = ['Passwords do not match.']
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors }
  }

  const existingUser = await prisma.user.findUnique({ where: { email } })
  if (existingUser) {
    return { fieldErrors: { email: ['An account with this email already exists.'] } }
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  await prisma.user.create({
    data: {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: hashedPassword,
    },
  })

  try {
    await signIn('credentials', {
      email: email.trim().toLowerCase(),
      password,
      redirectTo: '/',
    })
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: 'Account created but sign in failed. Please try logging in.' }
    }
    throw error
  }

  redirect('/')
}

export async function logout() {
  await signOut({ redirectTo: '/login' })
}
