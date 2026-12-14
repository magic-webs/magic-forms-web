"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Alert02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";

import { useSession } from "@/components/providers";
import { readError } from "@/lib/format";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { PasswordInput } from "../_components/auth-ui";

export default function SignInPage() {
  const router = useRouter();
  const { signIn, isAuthenticated, isLoading } = useSession();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (!isLoading && isAuthenticated) router.replace("/app");
  }, [isLoading, isAuthenticated, router]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await signIn(email, password);
      router.replace("/app");
    } catch (caught) {
      setError(readError(caught));
      setSubmitting(false);
    }
  }

  return (
    <div className="mf-tab-panel flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Welcome back</h1>
        <p className="text-sm text-muted-foreground">
          Sign in to your workspaces.
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mf-alert-enter">
          <HugeiconsIcon icon={Alert02Icon} className="size-4" strokeWidth={2} />
          <AlertTitle>Sign in failed</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Work email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            className="h-11 rounded-lg px-3 sm:h-10"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="password">Password</Label>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          className="mf-3d mt-1 h-11 w-full cursor-pointer font-medium sm:h-10"
        >
          {submitting && <Spinner />}
          {submitting ? "Signing in…" : "Sign in"}
          {!submitting && (
            <HugeiconsIcon icon={ArrowRight02Icon} className="size-4" strokeWidth={2} />
          )}
        </Button>
      </form>

      <Separator />

      <p className="text-center text-sm text-muted-foreground">
        New to Magic Forms?{" "}
        <Link href="/sign-up" className="font-medium text-primary hover:underline">
          Create a workspace
        </Link>
      </p>
    </div>
  );
}
