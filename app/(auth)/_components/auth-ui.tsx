"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { EyeIcon, EyeOffIcon } from "@hugeicons/core-free-icons";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

/**
 * Segmented mode switcher persisted in the auth layout so the clip-path active
 * indicator glides smoothly between Sign in and Create workspace routes.
 */
export function AuthModeSwitcher() {
  const pathname = usePathname();
  const isSignUp = pathname?.startsWith("/sign-up");

  return (
    <div
      role="tablist"
      aria-label="Authentication mode"
      className="relative grid grid-cols-2 rounded-xl border bg-muted/50 p-1 select-none"
    >
      {/* base (inactive) layer */}
      <Link
        href="/sign-in"
        role="tab"
        aria-selected={!isSignUp}
        className="mf-press rounded-lg px-3 py-2 text-center text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:py-1.5 sm:text-[13px]"
      >
        Sign in
      </Link>
      <Link
        href="/sign-up"
        role="tab"
        aria-selected={Boolean(isSignUp)}
        className="mf-press rounded-lg px-3 py-2 text-center text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:py-1.5 sm:text-[13px]"
      >
        Create workspace
      </Link>

      {/* active overlay clipped to the selected tab */}
      <div
        aria-hidden
        className="mf-tab-clip pointer-events-none absolute inset-1 grid grid-cols-2"
        style={{
          clipPath: isSignUp
            ? "inset(0 0 0 50% round 0.5rem)"
            : "inset(0 50% 0 0 round 0.5rem)",
        }}
      >
        <span className="flex items-center justify-center rounded-lg bg-background px-3 py-2 text-xs font-medium text-foreground shadow-xs ring-1 ring-border/70 sm:py-1.5 sm:text-[13px]">
          Sign in
        </span>
        <span className="flex items-center justify-center rounded-lg bg-background px-3 py-2 text-xs font-medium text-foreground shadow-xs ring-1 ring-border/70 sm:py-1.5 sm:text-[13px]">
          Create workspace
        </span>
      </div>
    </div>
  );
}

type PasswordInputProps = Omit<React.ComponentProps<typeof Input>, "type">;

/**
 * Password field with an accessible visibility toggle.
 */
export function PasswordInput({ className, ...props }: PasswordInputProps) {
  const [visible, setVisible] = React.useState(false);

  return (
    <div className="relative">
      <Input
        type={visible ? "text" : "password"}
        className={cn("h-11 rounded-lg pl-3 pr-11 sm:h-10 sm:pr-10", className)}
        {...props}
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        className="mf-press absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 sm:w-10"
      >
        <HugeiconsIcon
          icon={visible ? EyeOffIcon : EyeIcon}
          className="size-4"
          strokeWidth={2}
        />
      </button>
    </div>
  );
}
