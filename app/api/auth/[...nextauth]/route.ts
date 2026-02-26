import NextAuth, { type NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { connectDB } from '@/lib/db/mongoose'
import User from '@/lib/models/User'

export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  debug: true,
  pages: {
    signIn: '/login',
    error:  '/login',
  },

  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email:    { label: 'Email',    type: 'email'    },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        await connectDB()
        const user = await User.findOne({ email: credentials.email })
        console.log('找到 user:', !!user, credentials.email)

        if (!user) return null

        const valid = await user.comparePassword(credentials.password)
        console.log('密碼比對:', valid)

        if (!valid) return null

        return {
          id:           user._id.toString(),
          name:         user.name,
          email:        user.email,
          role:         user.role,
          department:   user.department,
          avatarInitial: user.avatarInitial,
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id           = user.id
        token.role         = (user as any).role
        token.department   = (user as any).department
        token.avatarInitial = (user as any).avatarInitial
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id           = token.id
        ;(session.user as any).role         = token.role
        ;(session.user as any).department   = token.department
        ;(session.user as any).avatarInitial = token.avatarInitial
      }
      return session
    },
  },
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }