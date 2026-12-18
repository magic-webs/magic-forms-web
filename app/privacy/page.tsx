import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

const CONTACT_EMAIL = "support@magicwebs.ai";
const EFFECTIVE_DATE = "18 December 2026";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Magic Forms, on the web and in the Android and iOS apps, collects, uses, shares and deletes your data.",
  alternates: { canonical: "/privacy" },
};

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 flex flex-col gap-3">
      <h2 className="text-lg font-semibold tracking-tight sm:text-xl">{title}</h2>
      <div className="flex flex-col gap-3 text-[0.9375rem] leading-7 text-muted-foreground [&_strong]:font-medium [&_strong]:text-foreground">
        {children}
      </div>
    </section>
  );
}

function List({ children }: { children: ReactNode }) {
  return <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-primary">{children}</ul>;
}

const mail = (
  <a
    href={`mailto:${CONTACT_EMAIL}`}
    className="font-medium text-primary underline underline-offset-4"
  >
    {CONTACT_EMAIL}
  </a>
);

export default function PrivacyPage() {
  return (
    <div className="flex min-h-svh flex-1 flex-col bg-background text-foreground">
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

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-col gap-3 border-b pb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Legal</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground">Effective {EFFECTIVE_DATE}</p>
          <p className="text-[0.9375rem] leading-7 text-muted-foreground">
            This policy explains how Magic Forms, a MagicWebs product (&ldquo;we&rdquo;,
            &ldquo;us&rdquo;), collects, uses, shares and deletes information when you use
            the Magic Forms website at forms.magicwebs.ai, the Magic Forms app for Android
            and iOS, and our API and MCP endpoints (together, the &ldquo;Service&rdquo;).
          </p>
        </div>

        <Section id="who" title="1. Two kinds of people use Magic Forms">
          <p>
            <strong>Account holders</strong> sign up, create workspaces and build forms.
            For their data, we decide how it is handled, and this policy applies in full.
          </p>
          <p>
            <strong>Respondents</strong> fill in a form someone else published. The
            workspace that published the form decides what it asks and what it does with
            the answers. We store and deliver those answers on its behalf. If you filled
            in a form and have a question about your answers, contact the organisation
            that sent you the form first. We will help where we can.
          </p>
        </Section>

        <Section id="collect" title="2. What we collect">
          <p>
            <strong>Account information.</strong> Your name, email address and password,
            and optionally your company name and a profile picture. We never store your
            password itself, only a salted hash of it.
          </p>
          <p>
            <strong>Sign-in sessions.</strong> When you sign in we create a session and
            record when it was created, when it expires and the browser or device
            description (user agent) it came from. In the mobile app the session token is
            kept in your device&rsquo;s encrypted secure storage.
          </p>
          <p>
            <strong>Workspace content.</strong> Workspaces, team members and their roles,
            forms, form groups, steps, fields, settings, webhooks, and API keys and MCP
            tokens. We store only a hash of each key and token.
          </p>
          <p>
            <strong>Form responses.</strong> The answers a respondent gives, any files they
            upload, the time of submission, and the browser user agent and referring page
            of the submission. If a respondent arrives through a link a workspace created,
            the response also carries that workspace&rsquo;s reference and, where it
            provided one, a WhatsApp number. What a form asks for is chosen by the
            workspace that built it.
          </p>
          <p>
            <strong>Webhook delivery logs.</strong> For each webhook delivery we keep the
            request body sent and the status, response and timing the receiving server
            returned, so workspace owners can troubleshoot their integrations.
          </p>
          <p>
            <strong>What we do not collect.</strong> We do not use advertising or
            analytics SDKs, we do not track you across other apps or websites, and the
            mobile app does not access your location, contacts, camera, microphone or
            photos. Files are only read when you choose one yourself.
          </p>
        </Section>

        <Section id="use" title="3. How we use it">
          <List>
            <li>To create and secure your account and keep you signed in.</li>
            <li>
              To run the Service: publishing forms, saving responses, showing them to your
              team, building WhatsApp-ready summaries, exporting CSV files and delivering
              webhooks.
            </li>
            <li>To prevent abuse, investigate problems and keep the Service secure.</li>
            <li>To answer you when you contact us.</li>
            <li>To meet legal obligations.</li>
          </List>
          <p>We do not sell your data and we do not use it for advertising.</p>
        </Section>

        <Section id="share" title="4. Who we share it with">
          <List>
            <li>
              <strong>Your workspace.</strong> Members of a workspace can see its forms
              and responses, according to the role the owner gave them.
            </li>
            <li>
              <strong>Infrastructure providers.</strong> Our database, file storage and
              server functions are hosted by Convex. App updates for the mobile app are
              delivered by Expo, which receives basic technical information such as the
              app version and platform. These providers process data only to run the
              Service for us.
            </li>
            <li>
              <strong>Destinations you choose.</strong> When a workspace sets up a webhook,
              API key or MCP connection, response data is sent to the URLs and tools that
              workspace configured. When you share a summary or a receipt link, for
              example over WhatsApp, it goes to whoever you send it to. Anyone holding a
              receipt link can view that one response.
            </li>
            <li>
              <strong>Legal reasons.</strong> If the law requires it, or to protect the
              rights, property or safety of our users, the public or us.
            </li>
            <li>
              <strong>Business transfers.</strong> If MagicWebs is part of a merger,
              acquisition or sale of assets, data may move with it under this policy.
            </li>
          </List>
        </Section>

        <Section id="security" title="5. Security">
          <p>
            All traffic between your device and the Service is encrypted with HTTPS.
            Passwords, API keys and access tokens are stored as hashes, webhooks are
            signed, and mobile sign-in tokens live in the device&rsquo;s secure storage. No
            system is perfectly secure, so please use a strong, unique password.
          </p>
        </Section>

        <Section id="retention" title="6. How long we keep it">
          <p>
            We keep account and workspace data for as long as your account is active.
            Responses stay until the workspace deletes them. Deleting a form deletes its
            steps, fields, responses and uploaded files, and deleting a workspace deletes
            everything in it. Expired sessions stop working and are no longer used to sign
            you in.
          </p>
        </Section>

        <Section id="delete" title="7. Your choices and deleting your account">
          <p>
            You can view and edit your profile, forms and responses in the app at any
            time, and delete forms, responses and workspaces you own.
          </p>
          <p>
            To delete your account and all of its data, email {mail} from the address you
            signed up with, with the subject &ldquo;Delete my account&rdquo;. We will
            confirm the request and delete your account, the workspaces you own and
            everything in them within 30 days. Copies in backups are removed as those
            backups expire.
          </p>
          <p>
            Depending on where you live, you may also have the right to access, correct,
            export or restrict the use of your data, and to object to how it is used.
            Email us to make any such request.
          </p>
        </Section>

        <Section id="children" title="8. Children">
          <p>
            Magic Forms is a tool for businesses and teams. It is not directed at children
            under 13, and we do not knowingly collect their personal information. If you
            believe a child has given us data, contact us and we will delete it.
          </p>
        </Section>

        <Section id="transfers" title="9. International transfers">
          <p>
            Our providers may store and process data in countries other than yours. Where
            they do, we rely on their contractual and security commitments to protect it.
          </p>
        </Section>

        <Section id="changes" title="10. Changes to this policy">
          <p>
            If we change this policy we will update the date at the top of this page.
            For significant changes we will also tell account holders by email or in the
            app.
          </p>
        </Section>

        <Section id="contact" title="11. Contact us">
          <p>
            Questions or requests about privacy: {mail}. Magic Forms is a product of{" "}
            <a
              href="https://magicwebs.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-4"
            >
              MagicWebs
            </a>
            .
          </p>
        </Section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} Magic Forms · A MagicWebs product.</p>
          <Link href="/" className="hover:text-foreground">
            Back to home
          </Link>
        </div>
      </footer>
    </div>
  );
}
