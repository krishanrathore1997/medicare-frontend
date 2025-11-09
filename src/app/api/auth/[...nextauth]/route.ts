// /app/api/auth/[...nextauth]/route.ts
import NextAuth, { NextAuthOptions, Session } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import { authService } from "@/app/services/api/authService";

// Types
interface NestUser {
  id: string;
  name: string;
  email: string;
  token: string;
}

interface ResponseType {
  token: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

interface JWTToken extends Record<string, any> {
  accessToken?: string;
  id?: string;
}

interface AuthSession extends Session {
  user: {
    id: string;
    name: string;
    email: string;
    token?: string;
  };
}

// 🔐 NextAuth Configuration
export const authOptions: NextAuthOptions = {
  providers: [
    // ✅ Credentials Provider (Your custom API)
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials): Promise<NestUser | null> {
        console.log("Authorizing user with credentials:", credentials);
        if (!credentials?.email || !credentials?.password) return null;

        try {
          const data = await authService.login({
            email: credentials.email,
            password: credentials.password,
          });
          console.log("Login result:", data);
          if (data?.token && data.user) {
            const { id, name, email } = data.user;
            return { id, name, email, token: data.token };
          }

          return null;
        } catch (error: any) {
          console.error("Login failed:", error.response?.data || error.message);
          return null;
        }
      },
    }),

    // ✅ Google Login
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    // ✅ GitHub Login
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],

  pages: {
    signIn: "/auth/login", // Your custom login page
  },

  session: { strategy: "jwt" },
  jwt: { secret: process.env.NEXTAUTH_SECRET },

  callbacks: {
    async jwt({ token, user, account }) {
      // When signing in
      if (user) {
        const u = user as NestUser;
        token.id = u.id;
        token.name = u.name;
        token.email = u.email;

        // For credentials provider
        if ((user as NestUser)?.token) {
          token.accessToken = (user as NestUser).token;
        }

        // For OAuth (Google/GitHub) - attempt to upsert user in backend and use backend token if available
        if (account?.provider && account.provider !== 'credentials') {
          try {
            const payload = {
              provider: account.provider,
              providerId: (user as any)?.id || (user as any)?.sub,
              email: (user as any)?.email,
              name: (user as any)?.name,
              accessToken: account.access_token,
              avatar: (user as any)?.picture || (user as any)?.avatar_url,
            };

            const result = await authService.socialUpsert(payload);
            if (result?.token) {
              token.accessToken = result.token;
            } else if (account.access_token) {
              token.accessToken = account.access_token;
            }

            if (result?.user?.id) token.id = result.user.id;
            if (result?.user?.name) token.name = result.user.name;
            if (result?.user?.email) token.email = result.user.email;
          } catch (err) {
            console.error('JWT social upsert failed', err);
            // fallback to provider access token
            if (account.access_token) token.accessToken = account.access_token;
          }
        }
      }

      return token;
    },

    async session({ session, token }) {
      const s = session as AuthSession;
      s.user = {
        id: token.id as string,
        name: token.name as string,
        email: token.email as string,
        token: token.accessToken as string,
      };
      return s;
    },
  },
  // Events run after successful sign in. Use signIn event to upsert social users in backend.
  events: {
    async signIn({ user, account, profile, isNewUser }) {
      try {
        // Only act for OAuth providers (not credentials)
        if (account && account.provider && account.provider !== 'credentials') {
          const providerId = (profile as any)?.sub || (profile as any)?.id || undefined;
          const payload = {
            provider: account.provider,
            providerId,
            email: (user as any)?.email || (profile as any)?.email,
            name: (user as any)?.name || (profile as any)?.name,
            accessToken: account.access_token,
            // optionally include avatar
            avatar: (profile as any)?.picture || (profile as any)?.avatar_url,
          };

          console.log('Upserting social user to backend with payload:', { provider: payload.provider, email: payload.email });

          const result = await authService.socialUpsert(payload);
          console.log('Social upsert result:', result);

          // If backend returned a token and user, you might want to attach it to the token via jwt callback.
          // NextAuth events cannot modify the token, but jwt callback will run after sign-in and receives user param
          // For credentials provider we already return token on authorize(). For OAuth, NextAuth sets user from profile.
        }
      } catch (err) {
        console.error('Social upsert failed', err);
      }
    }
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
