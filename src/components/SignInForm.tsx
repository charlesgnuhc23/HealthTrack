"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { createBrowserClient } from "@supabase/ssr";
import { Link } from "@/i18n/navigation";
import { Leaf } from "lucide-react";

type Variant = "staff" | "customer";

export function SignInForm({
  variant,
  switchHref,
}: {
  variant: Variant;
  switchHref: "/me/sign-in" | "/staff/sign-in";
}) {
  const tStaff = useTranslations("signInStaff");
  const tCust = useTranslations("signInCustomer");
  const c = useTranslations("common");
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const hasSupabase =
    typeof process.env.NEXT_PUBLIC_SUPABASE_URL === "string" &&
    process.env.NEXT_PUBLIC_SUPABASE_URL.length > 0 &&
    typeof process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY === "string" &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.length > 0;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!hasSupabase) {
      if (variant === "staff") router.push("/staff/customers");
      else router.push("/me");
      return;
    }
    setLoading(true);
    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      );
      const { error: err } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (err) {
        setError(err.message);
        return;
      }
      router.push(variant === "staff" ? "/staff/customers" : "/me");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  const title = variant === "staff" ? tStaff("title") : tCust("title");
  const subtitle = variant === "staff" ? tStaff("subtitle") : tCust("subtitle");
  const switchLabel =
    variant === "staff" ? tStaff("switchToCustomer") : tCust("switchToStaff");

  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center px-4 py-12">
      <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
        <Leaf className="h-8 w-8" />
      </div>
      <div className="w-full max-w-md rounded-2xl border border-card-border bg-card p-8 shadow-lg">
        <h1 className="text-center text-2xl font-semibold">{title}</h1>
        <p className="mt-1 text-center text-sm text-muted">{subtitle}</p>
        {!hasSupabase ? (
          <p className="mt-4 rounded-lg bg-accent px-3 py-2 text-center text-xs text-muted">
            Demo mode: set{" "}
            <code className="rounded bg-background px-1">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
            and <code className="rounded bg-background px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{" "}
            for real auth. Submitting will continue without credentials.
          </p>
        ) : null}
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">{c("email")}</label>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 w-full rounded-xl border border-card-border bg-background px-3 text-sm"
              required={hasSupabase}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">{c("password")}</label>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 w-full rounded-xl border border-card-border bg-background px-3 text-sm"
              required={hasSupabase}
            />
          </div>
          {error ? (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={loading}
            className="h-11 w-full rounded-xl bg-primary text-sm font-medium text-primary-foreground hover:bg-primary-hover disabled:opacity-60"
          >
            {loading ? c("loading") : c("signIn")}
          </button>
        </form>
        <p className="mt-6 text-center text-sm">
          <Link href={switchHref} className="font-medium text-primary hover:underline">
            {switchLabel}
          </Link>
        </p>
      </div>
    </div>
  );
}
