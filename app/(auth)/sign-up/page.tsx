"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  ArrowRight02Icon,
  CheckmarkCircle02Icon,
} from "@hugeicons/core-free-icons";

import { useSession } from "@/components/providers";
import { readError } from "@/lib/format";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { PasswordInput } from "../_components/auth-ui";

export default function SignUpPage() {
  const router = useRouter();
  const { signUp, isAuthenticated, isLoading } = useSession();
  const [name, setName] = React.useState("");
  const [company, setCompany] = React.useState("");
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
      await signUp({
        name,
        email,
        password,
        workspaceName: company.trim() || undefined,
      });
      router.replace("/app");
    } catch (caught) {
      setError(readError(caught));
      setSubmitting(false);
    }
  }

  return (
    <div className="mf-tab-panel flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Create your workspace
        </h1>
        <p className="text-sm text-muted-foreground">
          Start building calm forms in seconds.
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mf-alert-enter">
          <HugeiconsIcon icon={Alert02Icon} className="size-4" strokeWidth={2} />
          <AlertTitle>Could not sign you up</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Your name</Label>
          <Input
            id="name"
            autoComplete="name"
            required
            placeholder="Ada Lovelace"
            className="h-11 rounded-lg px-3 sm:h-10"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor="company">Company / workspace name</Label>
            <span className="text-[11px] text-muted-foreground">Optional</span>
          </div>
          <Input
            id="company"
            autoComplete="organization"
            placeholder="Acme Inc"
            className="h-11 rounded-lg px-3 sm:h-10"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            Becomes your workspace link. You can rename it later.
          </p>
        </div>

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
            autoComplete="new-password"
            required
            minLength={8}
            placeholder="At least 8 characters"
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
          {submitting ? "Creating workspace…" : "Create workspace"}
          {!submitting && (
            <HugeiconsIcon icon={ArrowRight02Icon} className="size-4" strokeWidth={2} />
          )}
        </Button>
      </form>

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
        {["Free to start", "No credit card", "Ready in seconds"].map((item) => (
          <span key={item} className="flex items-center gap-1.5">
            <HugeiconsIcon
              icon={CheckmarkCircle02Icon}
              className="size-3.5 text-primary"
              strokeWidth={2}
            />
            {item}
          </span>
        ))}
      </div>

      <Separator />

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-medium text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
