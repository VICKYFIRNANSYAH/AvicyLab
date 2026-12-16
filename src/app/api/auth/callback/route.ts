import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import prisma from '@/lib/prisma';
import { signJWT, hashPassword } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');

  if (code) {
    try {
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);

      if (!error && data.session?.user) {
        const userEmail = data.session.user.email?.toLowerCase();
        const userName =
          data.session.user.user_metadata?.full_name ||
          data.session.user.email?.split('@')[0] ||
          'User Avicy';
        const userAvatar = data.session.user.user_metadata?.avatar_url || null;

        if (userEmail) {
          // If email is firnansyah15@gmail.com, ensure role is always ADMIN
          const userRole = userEmail === 'firnansyah15@gmail.com' ? 'ADMIN' : 'STUDENT';

          // Upsert user in our database
          const dbUser = await prisma.user.upsert({
            where: { email: userEmail },
            update: {
              avatar: userAvatar,
            },
            create: {
              name: userName,
              email: userEmail,
              password: await hashPassword(crypto.randomUUID()),
              role: userRole,
              avatar: userAvatar,
              isActive: true,
            },
          });

          // Create application JWT token
          const token = await signJWT({
            id: dbUser.id,
            email: dbUser.email,
            name: dbUser.name,
            role: dbUser.role as any,
          });

          // Redirect to appropriate dashboard
          const redirectPath =
            dbUser.role === 'ADMIN'
              ? '/admin/dashboard'
              : dbUser.role === 'TEACHER'
              ? '/guru/dashboard'
              : '/siswa/dashboard';

          const response = NextResponse.redirect(new URL(redirectPath, requestUrl.origin));
          
          response.cookies.set('avicylab_session', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 24 * 7, // 7 days
          });

          return response;
        }
      }
    } catch (err) {
      console.error('Error during Google OAuth callback:', err);
    }
  }

  // Fallback redirect to login with error
  return NextResponse.redirect(new URL('/login?error=oauth_failed', requestUrl.origin));
}
