import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const publicRoutes = ['/login', '/signup']
const protectedRoutes = ['/']

export default auth((req) => {
  const path = req.nextUrl.pathname
  const isPublicRoute = publicRoutes.includes(path)
  const isProtectedRoute = protectedRoutes.includes(path) && !isPublicRoute

  if (isPublicRoute && req.auth) {
    return NextResponse.redirect(new URL('/', req.nextUrl))
  }

  if (isProtectedRoute && !req.auth) {
    return NextResponse.redirect(new URL('/login', req.nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
