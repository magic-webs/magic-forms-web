"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle02Icon, Copy01Icon } from "@hugeicons/core-free-icons";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TABS = [
  {
    value: "webhook",
    label: "Webhook",
    meta: "x-magicforms-event: submission.created · 200 OK · 142ms",
    code: `{
  "event": "submission.created",
  "formSlug": "demo-request",
  "externalRef": "conv_8f2c",
  "whatsapp": "919876543210",
  "data": {
    "full_name": "Ada Lovelace",
    "work_email": "ada@analytical.dev",
    "team_size": "51-200"
  }
}`,
  },
  {
    value: "rest",
    label: "REST API",
    meta: "POST /api/v1/submit/{workspace}/{form} · CORS open",
    code: `curl -X POST \\
  https://forms.magicwebs.ai/api/v1/submit/acme-inc/demo-request \\
  -H "content-type: application/json" \\
  -d '{
    "full_name": "Ada Lovelace",
    "work_email": "ada@analytical.dev",
    "team_size": "51-200"
  }'`,
  },
  {
    value: "mcp",
    label: "Hosted MCP",
    meta: "Streamable HTTP · /api/mcp/mf_mcp_... · 28 tools",
    code: `// Point any MCP client at your workspace endpoint:
// https://forms.magicwebs.ai/api/mcp/mf_mcp_9a4f...

await client.callTool("build_form", {
  workspaceId: "ws_acme",
  title: "Supplier onboarding",
  publish: true,
  steps: [
    {
      title: "Company details",
      fields: [
        { type: "text", label: "Company name", key: "company", required: true },
        { type: "email", label: "Contact email", key: "email", required: true }
      ]
    }
  ]
});`,
  },
] as const;

export function DeveloperShowcase() {
  const [active, setActive] = useState<string>("webhook");
  const [copied, setCopied] = useState(false);

  const current = TABS.find((t) => t.value === active) ?? TABS[0];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted contexts; ignore quietly
    }
  }

  return (
    <Tabs
      value={active}
      onValueChange={(v) => {
        setActive(v);
        setCopied(false);
      }}
      className="w-full min-w-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <TabsList className="max-w-full overflow-x-auto">
          {TABS.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <button
          type="button"
          onClick={handleCopy}
          className="mf-3d-outline inline-flex h-8 min-w-[76px] items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <HugeiconsIcon
            icon={copied ? CheckmarkCircle02Icon : Copy01Icon}
            className={copied ? "size-3.5 text-primary transition-transform duration-150" : "size-3.5 text-muted-foreground transition-transform duration-150"}
            strokeWidth={2}
          />
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>

      {TABS.map((tab) => (
        <TabsContent key={tab.value} value={tab.value} className="mf-tab-panel mt-2 min-w-0">
          <Card className="overflow-hidden border-border/80 bg-background py-0 shadow-sm">
            <div className="flex min-w-0 items-center justify-between gap-3 border-b bg-muted/40 px-3.5 py-2 sm:px-4">
              <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-muted-foreground">
                {tab.meta}
              </span>
              <Badge variant="secondary" className="shrink-0 font-mono text-[10px] font-normal">
                {tab.label}
              </Badge>
            </div>
            <div className="overflow-x-auto">
              <pre className="p-3.5 text-[11.5px] leading-5.5 sm:p-4 sm:text-[12.5px] sm:leading-6">
                <code className="font-mono text-foreground">{tab.code}</code>
              </pre>
            </div>
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  );
}
