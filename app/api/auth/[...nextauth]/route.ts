import NextAuth from "next-auth";
import type { NextAuthOptions, User } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import type {
  LoginTokenResponse,
  OAuthTokenResponse,
  TokenRefreshResponse,
} from "@/types/auth";

const backendUrl =
  process.env.BACKEND_ROOT_URL ?? process.env.NEXT_PUBLIC_API_URL;

function endpoint(path: string) {
  if (!backendUrl) throw new Error("BACKEND_ROOT_URL is not configured.");
  return `${backendUrl.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

async function exchangeGoogleToken(idToken: string) {
  const response = await fetch(endpoint("/api/auth/oauth/"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ provider: "google", token: idToken }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Google authentication was rejected.");
  return (await response.json()) as OAuthTokenResponse;
}

function backendTokens(data: TokenRefreshResponse) {
  const { accessToken, refreshToken, expires_at: expiresAt } = data;

  if (!accessToken || !refreshToken) {
    throw new Error("The authentication response did not contain both tokens.");
  }
  return { accessToken, refreshToken, expiresAt };
}

function toIsoExpiry(expiresAt: unknown): string | undefined {
  if (typeof expiresAt === "number" && Number.isFinite(expiresAt)) {
    const ms = expiresAt < 1e12 ? expiresAt * 1000 : expiresAt;
    return new Date(ms).toISOString();
  }
  if (typeof expiresAt === "string") {
    const parsed = new Date(expiresAt);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
  }
  return undefined;
}

async function refreshBackendToken(refreshToken: string) {
  const response = await fetch(endpoint("/api/auth/token/refresh/"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("The authentication session has expired.");
  return backendTokens((await response.json()) as TokenRefreshResponse);
}

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [
    CredentialsProvider({
      name: "Email and password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;

        const response = await fetch(endpoint("/api/auth/login/"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: credentials.email,
            password: credentials.password,
          }),
          cache: "no-store",
        });
        if (!response.ok) return null;
        const authData = (await response.json()) as LoginTokenResponse;

        if (!authData.accessToken || !authData.user?.email) return null;

        return {
          id: String(authData.user.email),
          name: authData.user.name,
          email: authData.user.email,
          accessToken: authData.accessToken,
          refreshToken: authData.refreshToken,
          expiresAt: toIsoExpiry(authData.expires_at),
        } satisfies User;
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  pages: { signIn: "/login" },
  callbacks: {
    async jwt({ token, user, account, trigger, session }) {
      if (trigger === "update" && session?.user) {
        token.user = {
          email:
            typeof session.user.email === "string"
              ? session.user.email
              : (token.user?.email ?? ""),
          name:
            typeof session.user.name === "string"
              ? session.user.name
              : token.user?.name,
        };
      } else if (account?.provider === "google" && account.id_token) {
        const authData = await exchangeGoogleToken(account.id_token);
        if (!authData.accessToken || !authData.refreshToken) {
          throw new Error(
            "Failed to exchange Google token for backend tokens.",
          );
        }

        token.accessToken = authData.accessToken;
        token.refreshToken = authData.refreshToken;
        token.expiresAt = toIsoExpiry(authData.expires_at);
        token.error = undefined;
        token.user = authData.user
          ? {
              email: authData.user.email,
              name: authData.user.name,
            }
          : undefined;
      } else if (user && "accessToken" in user && "refreshToken" in user) {
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
        token.expiresAt = toIsoExpiry(user.expiresAt);
        token.error = undefined;
        token.user = {
          email: user.email ?? "",
          name: user.name ?? undefined,
        };
      }

      // Refresh the access token if it has expired
      const expiresAtMs = token.expiresAt
        ? new Date(token.expiresAt).getTime()
        : NaN;
      if (
        token.accessToken &&
        token.refreshToken &&
        Number.isFinite(expiresAtMs) &&
        Date.now() >= expiresAtMs
      ) {
        try {
          const tokens = await refreshBackendToken(token.refreshToken);

          token.accessToken = tokens.accessToken;
          token.refreshToken = tokens.refreshToken;
          token.expiresAt = toIsoExpiry(tokens.expiresAt);
          token.error = undefined;
        } catch (error) {
          console.error(
            "Unable to refresh backend token; clearing session:",
            error,
          );
          delete token.accessToken;
          delete token.refreshToken;
          delete token.expiresAt;
          delete token.user;
          token.error = "RefreshTokenError";
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (token.error || !token.user || !token.accessToken) {
        session.accessToken = undefined;
        session.error = token.error;
        session.user = { name: null, email: null };
        return session;
      }

      session.user = token.user;
      session.accessToken = token.accessToken;
      session.error = undefined;
      const isoExpires = toIsoExpiry(token.expiresAt);
      if (isoExpires) {
        session.expires = isoExpires;
      }
      return session;
    },
  },
};

const handler = NextAuth(authOptions);

type AuthRouteContext = {
  params: Promise<{ nextauth?: string[] }>;
};

function withAuthParams(request: Request) {
  const pathname = new URL(request.url).pathname;
  const nextauth = pathname
    .replace(/^\/api\/auth\/?/, "")
    .split("/")
    .filter(Boolean);

  return {
    params: Promise.resolve({ nextauth }),
  } satisfies AuthRouteContext;
}

export async function GET(request: Request) {
  return handler(request, withAuthParams(request));
}

export async function POST(request: Request) {
  return handler(request, withAuthParams(request));
}
