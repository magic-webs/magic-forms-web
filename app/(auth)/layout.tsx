import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { AuthModeSwitcher } from "./_components/auth-ui";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-svh flex-1 flex-col bg-background text-foreground">
      {/* header matching the landing page */}
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
        <nav className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo size={28} priority />
            <span className="text-sm font-semibold tracking-tight">Magic Forms</span>
          </Link>

          <Button
            nativeButton={false}
            variant="ghost"
            size="sm"
            className="mf-press text-muted-foreground hover:text-foreground"
            render={<Link href="/" />}
          >
            <HugeiconsIcon icon={ArrowLeft02Icon} className="size-3.5" strokeWidth={2} />
            Back to home
          </Button>
        </nav>
      </header>

      {/* centered auth canvas with landing hero backdrop */}
      <main className="relative flex flex-1 flex-col overflow-x-clip px-4 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,var(--primary)_0%,transparent_55%)] opacity-[0.09]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:56px_56px] opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
        />

        <div className="relative mx-auto my-auto w-full max-w-[440px]">
          <div className="mf-hero-item rounded-xl border bg-background/95 p-5 shadow-[0_14px_40px_-16px_rgba(15,123,114,0.12)] backdrop-blur-xs sm:rounded-2xl sm:p-8">
            <div className="mb-5">
              <AuthModeSwitcher />
            </div>
            {children}
          </div>

          <p className="mt-5 text-center text-xs text-muted-foreground sm:mt-6">
            © {new Date().getFullYear()} Magic Forms · A{" "}
            <a
              href="https://magicwebs.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
            >
              MagicWebs
            </a>{" "}
            product.
          </p>
        </div>
      </main>
    </div>
  );
}
