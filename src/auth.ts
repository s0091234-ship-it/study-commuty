import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { prisma } from '@/lib/prisma';

// Sanitize any invalid NEXTAUTH_URL or AUTH_URL set in environment
['NEXTAUTH_URL', 'AUTH_URL'].forEach((key) => {
  if (process.env[key]) {
    try {
      new URL(process.env[key]!);
    } catch {
      delete process.env[key];
    }
  }
});

if (!process.env.NEXTAUTH_URL && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  process.env.NEXTAUTH_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
} else if (!process.env.NEXTAUTH_URL && process.env.VERCEL_URL) {
  process.env.NEXTAUTH_URL = `https://${process.env.VERCEL_URL}`;
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET || 'birdie-club-super-secret-key-32chars-min-2026',
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;
      try {
        // Upsert user into database
        let dbUser = await prisma.user.findUnique({
          where: { email: user.email.toLowerCase() },
        });

        if (!dbUser) {
          dbUser = await prisma.user.create({
            data: {
              name: user.name || '골퍼',
              email: user.email.toLowerCase(),
              avatar: user.image || '🌐',
              role: 'user',
              status: 'active',
              handicap: 90,
            },
          });
        } else if (dbUser.status === 'suspended') {
          return false;
        }
        return true;
      } catch (err) {
        console.error('Error syncing Google user to DB:', err);
        return false;
      }
    },
    async session({ session }) {
      if (session.user?.email) {
        const dbUser = await prisma.user.findUnique({
          where: { email: session.user.email.toLowerCase() },
        });
        if (dbUser) {
          (session.user as any).id = dbUser.id;
          (session.user as any).role = dbUser.role;
          (session.user as any).status = dbUser.status;
          (session.user as any).handicap = dbUser.handicap;
        }
      }
      return session;
    },
  },
});
