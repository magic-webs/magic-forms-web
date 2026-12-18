import type { CSSProperties } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Analytics01Icon,
  ArrowRight02Icon,
  Building02Icon,
  CheckmarkCircle02Icon,
  FolderLibraryIcon,
  Layers01Icon,
  Link03Icon,
  Message01Icon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";

import { Logo } from "@/components/logo";
import { BentoGrid } from "@/components/landing/bento-grid";
import { ChoreoSection } from "@/components/landing/choreo";
import { DeveloperShowcase } from "@/components/landing/developer-showcase";
import { HeroStage } from "@/components/landing/hero-stage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const WORKFLOW_DELAYS = [95, 165, 220, 260] as const;
const HIGHLIGHT_DELAYS = [80, 145, 195] as const;

function seqStyle(
  delay: number,
  dur = 480,
  y = 10,
  s?: number,
): CSSProperties {
  return {
    ["--delay" as string]: `${delay}ms`,
    ["--dur" as string]: `${dur}ms`,
    ["--y" as string]: `${y}px`,
    ...(s !== undefined ? { ["--s" as string]: String(s) } : {}),
  };
}

const WORKFLOW_STEPS = [
  {
    step: "01",
    icon: Building02Icon,
    title: "Create a workspace",
    body: "Set up a home for your team and invite editors or viewers.",
  },
  {
    step: "02",
    icon: Layers01Icon,
    title: "Design guided steps",
    body: "Use 23 field types and show follow-ups only when they apply.",
  },
  {
    step: "03",
    icon: Link03Icon,
    title: "Share one link",
    body: "Publish one form, a group chooser page, or a prefilled link.",
  },
  {
    step: "04",
    icon: Analytics01Icon,
    title: "Review & automate",
    body: "Watch live responses, share WhatsApp summaries, or export CSVs.",
  },
];

const HIGHLIGHTS = [
  {
    icon: FolderLibraryIcon,
    title: "One link for multiple forms",
    subtitle: "Form groups",
    body: "Bundle sales, support, and onboarding forms into one clean chooser page.",
  },
  {
    icon: Message01Icon,
    title: "WhatsApp-ready summaries",
    subtitle: "Instant receipts",
    body: "Every submission generates a clean text summary and private receipt link.",
  },
  {
    icon: Shield01Icon,
    title: "Validated every time",
    subtitle: "Live & server checks",
    body: "Required fields, regex rules, and file limits run live and before saving.",
  },
];

export default function LandingPage() {
  return (
    <div id="top" className="flex flex-1 flex-col bg-background text-foreground">
      {/* ---------- nav ---------- */}
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
        <nav className="mx-auto flex h-14 w-full max-w-6xl items-center gap-2 px-4 sm:gap-3 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <Logo size={28} priority />
            <span className="whitespace-nowrap text-sm font-semibold tracking-tight">
              Magic Forms
            </span>
          </Link>

          <div className="ml-4 hidden items-center gap-1 md:flex">
            <Button
              nativeButton={false}
              variant="ghost"
              size="sm"
              className="mf-press"
              render={<Link href="#features" />}
            >
              Features
            </Button>
            <Button
              nativeButton={false}
              variant="ghost"
              size="sm"
              className="mf-press"
              render={<Link href="#workflow" />}
            >
              How it works
            </Button>
            <Button
              nativeButton={false}
              variant="ghost"
              size="sm"
              className="mf-press"
              render={<Link href="#highlights" />}
            >
              Highlights
            </Button>
            <Button
              nativeButton={false}
              variant="ghost"
              size="sm"
              className="mf-press"
              render={<Link href="#developers" />}
            >
              Developers
            </Button>
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Button
              nativeButton={false}
              variant="ghost"
              size="sm"
              className="mf-press px-2.5 sm:px-3"
              render={<Link href="/sign-in" />}
            >
              Sign in
            </Button>
            <Button
              nativeButton={false}
              size="sm"
              className="mf-3d px-2.5 sm:px-3"
              render={<Link href="/sign-up" />}
            >
              Start building
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                className="hidden size-3.5 min-[380px]:inline"
                strokeWidth={2}
              />
            </Button>
          </div>
        </nav>
      </header>

      <main className="flex flex-1 flex-col overflow-x-clip">
        {/* ---------- hero ---------- */}
        <section className="relative overflow-hidden border-b">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_16%_-10%,var(--primary)_0%,transparent_48%)] opacity-[0.09]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:56px_56px] opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
          />

          <div className="relative mx-auto grid w-full max-w-6xl gap-7 px-4 py-8 sm:gap-10 sm:px-6 sm:py-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12 lg:py-20">
            <div className="flex min-w-0 flex-col items-start gap-4 sm:gap-5">
              <div className="mf-hero-item max-w-full" style={seqStyle(0, 360, 0)}>
                <Badge
                  variant="secondary"
                  className="h-auto max-w-full gap-2 px-3 py-1 font-medium"
                >
                  <span className="size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                  <span className="truncate">Multi-step forms · Instant summaries</span>
                </Badge>
              </div>

              <h1
                className="mf-hero-item text-balance text-[2.125rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.35rem]"
                style={seqStyle(0, 520, 10)}
              >
                Build forms people
                <span className="block text-primary">actually finish.</span>
              </h1>

              <p
                className="mf-hero-item max-w-md text-pretty text-[0.9375rem] leading-6 text-muted-foreground sm:text-[1.0625rem] sm:leading-7"
                style={seqStyle(70, 440, 8)}
              >
                Smart conditional steps, one clean link, and instant WhatsApp summaries.
              </p>

              <div
                className="mf-hero-item grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-row sm:gap-3"
                style={seqStyle(130, 400, 6)}
              >
                <Button
                  nativeButton={false}
                  size="lg"
                  className="mf-3d h-11 sm:h-10"
                  render={<Link href="/sign-up" />}
                >
                  Start free
                  <HugeiconsIcon icon={ArrowRight02Icon} className="size-4" strokeWidth={2} />
                </Button>
                <Button
                  nativeButton={false}
                  size="lg"
                  variant="outline"
                  className="mf-3d-outline h-11 sm:h-10"
                  render={<Link href="#workflow" />}
                >
                  How it works
                </Button>
              </div>

              <div
                className="mf-hero-item flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground"
                style={seqStyle(175, 360, 0)}
              >
                {["Free to start", "No credit card", "WhatsApp ready"].map(
                  (item) => (
                    <span key={item} className="flex items-center gap-1.5">
                      <HugeiconsIcon
                        icon={CheckmarkCircle02Icon}
                        className="size-3.5 text-primary"
                        strokeWidth={2}
                      />
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="mf-hero-item w-full min-w-0" style={seqStyle(60, 560, 10, 0.985)}>
              <HeroStage />
            </div>
          </div>
        </section>

        {/* ---------- bento grid ---------- */}
        <ChoreoSection id="features" className="scroll-mt-16 border-b">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-24">
            <div className="max-w-2xl">
              <div className="mf-seq" style={seqStyle(0, 540, 10)}>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Why Magic Forms
                </p>
                <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                  Everything from first question to follow-up
                </h2>
              </div>
              <p
                className="mf-seq mt-2.5 text-pretty text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7"
                style={seqStyle(80, 460, 6)}
              >
                One calm workspace for guided forms, live responses, and team workflows.
              </p>
            </div>

            <div className="mt-8 sm:mt-10">
              <BentoGrid />
            </div>
          </div>
        </ChoreoSection>

        {/* ---------- how it works ---------- */}
        <ChoreoSection id="workflow" className="scroll-mt-16 border-b bg-muted/25">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-22">
            <div className="max-w-xl">
              <div className="mf-seq" style={seqStyle(0, 520, 10)}>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  How it works
                </p>
                <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                  Live answers in four steps
                </h2>
              </div>
              <p
                className="mf-seq mt-2.5 text-pretty text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7"
                style={seqStyle(75, 460, 6)}
              >
                From form builder to delivery logs, everything lives under one roof.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className="mf-seq mf-lift flex flex-col gap-3 rounded-2xl border bg-background p-5 shadow-xs"
                  style={seqStyle(WORKFLOW_DELAYS[idx] ?? 260, 480, 10)}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <HugeiconsIcon icon={item.icon} className="size-4.5" strokeWidth={2} />
                    </span>
                    <span className="font-mono text-xs font-medium text-muted-foreground">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
                  <p className="text-sm leading-6 text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </ChoreoSection>

        {/* ---------- thoughtful details ---------- */}
        <ChoreoSection id="highlights" className="scroll-mt-16 border-b">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
            <div className="mf-seq mb-8 max-w-xl sm:mb-10" style={seqStyle(0, 520, 10)}>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Built for real workflows
              </p>
              <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                Thoughtful details your customers and team will notice
              </h2>
            </div>

            <div className="grid gap-4 sm:gap-6 lg:grid-cols-3 lg:gap-8">
              {HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item.title}
                  className="mf-seq mf-lift flex flex-col gap-3 rounded-2xl border bg-muted/20 p-5 sm:p-6"
                  style={seqStyle(HIGHLIGHT_DELAYS[idx] ?? 195, 480, 10)}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-background text-primary ring-1 ring-border">
                      <HugeiconsIcon icon={item.icon} className="size-4.5" strokeWidth={2} />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-primary">{item.subtitle}</p>
                      <h3 className="text-sm font-semibold">{item.title}</h3>
                    </div>
                  </div>
                  <p className="text-sm leading-6 text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </ChoreoSection>

        {/* ---------- developers & MCP ---------- */}
        <ChoreoSection id="developers" className="scroll-mt-16 border-b bg-muted/30">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:py-24">
            <div className="flex min-w-0 flex-col gap-4">
              <div className="mf-seq" style={seqStyle(0, 520, 10)}>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Developers &amp; AI Agents
                </p>
                <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                  Signed webhooks, open REST, and hosted MCP
                </h2>
              </div>
              <p
                className="mf-seq text-pretty text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7"
                style={seqStyle(80, 460, 6)}
              >
                Verify signed webhooks, submit over REST, or manage forms directly via
                your hosted MCP endpoint.
              </p>
              <div
                className="mf-seq flex flex-wrap gap-2 pt-1"
                style={seqStyle(135, 400, 0)}
              >
                {[
                  "HMAC-SHA256 signed",
                  "15s & 60s retries",
                  "Delivery log",
                  "CORS open",
                  "28 MCP tools",
                ].map((chip) => (
                  <Badge key={chip} variant="outline" className="bg-background font-normal">
                    {chip}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mf-seq min-w-0" style={seqStyle(70, 540, 10)}>
              <DeveloperShowcase />
            </div>
          </div>
        </ChoreoSection>

        {/* ---------- final cta ---------- */}
        <ChoreoSection className="relative overflow-hidden border-b">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,var(--primary)_0%,transparent_55%)] opacity-[0.11]"
          />
          <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center gap-5 px-4 py-14 text-center sm:px-6 sm:py-20">
            <div className="mf-seq" style={seqStyle(0, 420, 6)}>
              <Logo size={54} />
            </div>
            <h2
              className="mf-seq text-balance text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl"
              style={seqStyle(55, 540, 10)}
            >
              Ready to launch a better form?
            </h2>
            <p
              className="mf-seq max-w-md text-pretty text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7"
              style={seqStyle(115, 460, 6)}
            >
              Create your workspace in seconds and publish your first guided form today.
            </p>
            <div
              className="mf-seq mt-1 flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row"
              style={seqStyle(165, 440, 6)}
            >
              <Button
                nativeButton={false}
                size="lg"
                className="mf-3d h-11 sm:h-10"
                render={<Link href="/sign-up" />}
              >
                Start building free
                <HugeiconsIcon icon={ArrowRight02Icon} className="size-4" strokeWidth={2} />
              </Button>
              <Button
                nativeButton={false}
                size="lg"
                variant="outline"
                className="mf-3d-outline h-11 sm:h-10"
                render={<Link href="/sign-in" />}
              >
                Sign in
              </Button>
            </div>
          </div>
        </ChoreoSection>
      </main>

      {/* ---------- footer ---------- */}
      <footer className="relative overflow-hidden bg-[#111416] text-[#f3f5f7]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(55%_100%_at_50%_0%,rgba(20,184,166,0.16),transparent_72%)]"
        />

        <div className="relative mx-auto w-full max-w-6xl px-4 pb-8 pt-12 sm:px-6 sm:pb-10 sm:pt-14 lg:pt-16">
          <div className="grid grid-cols-1 gap-x-6 gap-y-8 min-[400px]:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-10">
            {/* Brand & live summary */}
            <div className="flex flex-col items-start gap-4 min-[400px]:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3">
                <Link href="/" className="flex w-fit items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-white shadow-sm">
                    <Logo size={22} />
                  </span>
                  <span className="text-base font-semibold tracking-tight text-white">
                    Magic Forms
                  </span>
                </Link>
                <a
                  href="https://magicwebs.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-[#5eead4] transition-colors hover:border-[#2dd4bf]/50 hover:bg-white/[0.09]"
                >
                  by MagicWebs
                </a>
              </div>

              <p className="max-w-xs text-sm leading-6 text-[#9ba5ad]">
                Guided multi-step forms, shareable form groups, WhatsApp-ready summaries,
                and real-time automation—built by{" "}
                <a
                  href="https://magicwebs.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#5eead4] hover:decoration-[#5eead4]"
                >
                  MagicWebs
                </a>
                .
              </p>
            </div>

            {/* Product */}
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/90">
                Product
              </p>
              <ul className="flex flex-col gap-2.5 text-sm text-[#9ba5ad]">
                <li>
                  <Link href="#features" className="transition-colors hover:text-white">
                    Platform overview
                  </Link>
                </li>
                <li>
                  <Link href="#workflow" className="transition-colors hover:text-white">
                    How it works
                  </Link>
                </li>
                <li>
                  <Link href="#highlights" className="transition-colors hover:text-white">
                    Form groups &amp; summaries
                  </Link>
                </li>
                <li>
                  <Link href="#features" className="transition-colors hover:text-white">
                    23 input types &amp; logic
                  </Link>
                </li>
              </ul>
            </div>

            {/* Developers */}
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/90">
                Developers
              </p>
              <ul className="flex flex-col gap-2.5 text-sm text-[#9ba5ad]">
                <li>
                  <Link href="#developers" className="transition-colors hover:text-white">
                    Signed webhooks
                  </Link>
                </li>
                <li>
                  <Link href="#developers" className="transition-colors hover:text-white">
                    Public REST API
                  </Link>
                </li>
                <li>
                  <Link href="#developers" className="transition-colors hover:text-white">
                    Hosted MCP endpoint
                  </Link>
                </li>
                <li>
                  <Link href="#features" className="transition-colors hover:text-white">
                    Prefilled links (mf_link)
                  </Link>
                </li>
              </ul>
            </div>

            {/* Workspace & MagicWebs */}
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/90">
                Workspace &amp; Company
              </p>
              <ul className="flex flex-col gap-2.5 text-sm text-[#9ba5ad]">
                <li>
                  <Link href="/sign-up" className="transition-colors hover:text-white">
                    Create free workspace
                  </Link>
                </li>
                <li>
                  <Link href="/sign-in" className="transition-colors hover:text-white">
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link href="/app" className="transition-colors hover:text-white">
                    Open dashboard
                  </Link>
                </li>
                <li>
                  <a
                    href="https://magicwebs.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#5eead4] transition-colors hover:text-white"
                  >
                    More from MagicWebs ↗
                  </a>
                </li>
              </ul>
              <Link
                href="/sign-up"
                className="mf-3d mt-1 inline-flex w-fit items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium text-white"
              >
                Start building free
                <HugeiconsIcon icon={ArrowRight02Icon} className="size-3.5" strokeWidth={2} />
              </Link>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#8b959e] sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} Magic Forms · A{" "}
              <a
                href="https://magicwebs.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#cbd5d9] transition-colors hover:text-white"
              >
                MagicWebs
              </a>{" "}
              product.
            </p>
            <div className="flex items-center gap-5">
              <Link
                href="/privacy"
                className="text-[#cbd5d9] transition-colors hover:text-white"
              >
                Privacy policy
              </Link>
              <Link
                href="#top"
                className="inline-flex items-center gap-1 text-[#cbd5d9] transition-colors hover:text-white"
              >
                Back to top ↑
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
