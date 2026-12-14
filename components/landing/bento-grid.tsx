"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  Avatar,
  Badge,
  Bar,
  BrandMark,
  Connector,
  Count,
  Icon,
  Stage,
  States,
  Text,
  Toggle,
  Window,
  useReducedMotion,
  type Act,
  type Layout,
  type Rect,
} from "@/components/stageshow-kit";
import "./magic-forms-look.css";
import "./bento-grid.css";

const LEAD = 380;
// Non-uniform wave: gaps shrink across reading order (130 -> 100 -> 80 -> 65 -> 50ms)
const TILE_OFFSETS = [0, 130, 230, 310, 375, 425] as const;

type Beat = { on: boolean };
const before: Beat = { on: false };
const after: Beat = { on: true };

const beat = (i: number) => async (a: Act<Beat>) => {
  await a.wait(LEAD + (TILE_OFFSETS[i] ?? i * 90));
  await a.set({ on: true });
};

function Tile({
  area,
  title,
  children,
  picture,
  tone,
}: {
  area: string;
  title: ReactNode;
  children?: ReactNode;
  picture?: ReactNode;
  tone?: "dark" | "tint";
}) {
  return (
    <section
      className={`mf-b-tile mf-b-tile--${area}`}
      data-tone={tone}
      data-crop=""
    >
      {title ? (
        <p className="mf-b-copy">
          {title} {children}
        </p>
      ) : (
        children
      )}
      {picture}
    </section>
  );
}

function usePictureWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(340);
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () =>
      setWidth(Math.max(1, Math.round(node.getBoundingClientRect().width)));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

function useInView<T extends Element>(delay: number) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => setSeen(true), delay);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [delay]);
  return [ref, seen] as const;
}

/* ---------------- 1. Responses (Hero UI, 2x1) ---------------- */

const FILLER_ROWS = [
  { name: 82, form: 64 },
  { name: 66, form: 54 },
  { name: 92, form: 70 },
  { name: 74, form: 58 },
];

function InboxWindow({ on, layout }: { on: boolean; layout: Layout }) {
  const wide = layout === "wide";
  const rows = (
    <div className="mf-b-inbox">
      <div className="mf-b-row" data-real={on || undefined}>
        <Avatar name="Priya Nair" size={26} tone="accent" />
        <Text className="mf-b-row-name">Priya Nair</Text>
        <Text className="mf-b-row-form">Supplier intake</Text>
        <States
          value={on ? "synced" : "new"}
          align={wide ? "start" : "end"}
          className="mf-b-row-state"
          states={{
            new: <Badge tone="warning">New</Badge>,
            synced: (
              <Badge tone="success" icon={<Icon name="check" size={12} />}>
                Synced
              </Badge>
            ),
          }}
        />
        <span className="mf-b-row-rest">
          <Text className="mf-b-row-ref">Kestrel Labs</Text>
          <Bar w={56} h={6} tone={2} />
        </span>
      </div>
      {FILLER_ROWS.map((r, i) => (
        <div key={i} className="mf-b-row">
          <Bar w={26} h={26} r={13} tone={2} />
          <Bar w={r.name} h={6} tone={3} />
          <Bar w={r.form} h={6} tone={2} />
          <Bar w={64} h={20} r={10} tone={1} className="mf-b-row-state" />
          <span className="mf-b-row-rest">
            <Bar w={72} h={6} tone={2} />
            <Bar w={48} h={6} tone={1} />
          </span>
        </div>
      ))}
    </div>
  );

  if (!wide) {
    return (
      <Window
        title="Responses"
        className="mf-b-win mf-b-win--compact"
        body={{ "data-crop": "" }}
      >
        {rows}
      </Window>
    );
  }

  return (
    <Window
      title="Responses"
      className="mf-b-win"
      body={{ "data-crop": "" }}
      sidebarWidth={146}
      toolbar={
        <span className="mf-b-win-tools">
          <Bar w={52} h={22} r={6} tone={2} />
          <Bar w={22} h={22} r={6} tone={2} />
        </span>
      }
      sidebar={
        <nav className="mf-b-win-side">
          {[56, 70, 48, 60].map((w, i) => (
            <span
              key={i}
              className="mf-b-win-nav"
              data-active={i === 1 || undefined}
            >
              <Bar w={12} h={12} r={3} tone={i === 1 ? 5 : 2} />
              <Bar w={w} h={6} tone={i === 1 ? 5 : 2} />
            </span>
          ))}
        </nav>
      }
    >
      {rows}
    </Window>
  );
}

function ResponsesTile() {
  const [ref, width] = usePictureWidth();
  const compact = width < 560;
  return (
    <Tile
      area="hero"
      title={<b>Responses land in real time.</b>}
      picture={
        <div ref={ref} className="mf-b-pic mf-b-pic--full">
          <Stage<Beat>
            width={width}
            height={compact ? 296 : 282}
            initial={before}
            poster={after}
            play="once"
            script={beat(0)}
            className="mf-b-stage"
          >
            {(s) => (
              <InboxWindow on={s.on} layout={compact ? "compact" : "wide"} />
            )}
          </Stage>
        </div>
      }
    >
      Filter submissions, export CSV, or open a WhatsApp-ready summary link in one tap.
    </Tile>
  );
}

/* ---------------- 2. Field Count (Stat, 1x1 dark) ---------------- */

function FieldCountTile() {
  const reduced = useReducedMotion();
  const [ref, seen] = useInView<HTMLDivElement>(LEAD + TILE_OFFSETS[1]);
  return (
    <Tile area="stat" tone="dark" title={null}>
      <div ref={ref} className="mf-b-stat">
        <span className="mf-b-stat-lead">
          <Icon name="bolt" filled size={15} className="mf-b-stat-bolt" />
          Built-in inputs
        </span>
        <span className="mf-b-stat-num">
          <Count value={seen || reduced ? 23 : 1} duration={1100} />
          <span className="mf-b-stat-unit"> types</span>
        </span>
        <span className="mf-b-stat-label">
          From one-time codes and file uploads to star ratings and sliders.
        </span>
      </div>
    </Tile>
  );
}

/* ---------------- 3. Magic Link (Object, 1x1) ---------------- */

function MagicLinkTile() {
  return (
    <Tile
      area="link"
      title={<b>Carry context in one link.</b>}
      picture={
        <div className="mf-b-pic mf-b-pic--center">
          <Stage<Beat>
            width={360}
            height={206}
            initial={before}
            poster={after}
            play="once"
            script={beat(2)}
            className="mf-b-stage"
          >
            {(s) => (
              <div className="mf-b-linkcard" data-on={s.on || undefined}>
                <div className="mf-b-linkcard-top">
                  <span className="mf-b-linkcard-brand">
                    <img
                      src="/images/logo-mark.png"
                      alt=""
                      width={16}
                      height={16}
                    />
                    Magic Link
                  </span>
                  <span className="mf-b-linkcard-pill">Single-use</span>
                </div>
                <div className="mf-b-linkcard-url">
                  forms.magicwebs.ai/f/studio?mf_link=7a9d
                </div>
                <div className="mf-b-linkcard-meta">
                  <span>ref: order_419</span>
                  <span>+91 •••• 3210</span>
                </div>
              </div>
            )}
          </Stage>
        </div>
      }
    >
      Attach a hidden ref and WhatsApp number without cluttering the URL.
    </Tile>
  );
}

/* ---------------- 4. Conditional Logic (Component, 1x1) ---------------- */

function LogicTile() {
  const [ref, width] = usePictureWidth();
  return (
    <Tile
      area="logic"
      title={<b>Show steps when they apply.</b>}
      picture={
        <div ref={ref} className="mf-b-pic mf-b-pic--full">
          <Stage<Beat>
            width={width}
            height={204}
            initial={before}
            poster={after}
            play="once"
            script={beat(3)}
            className="mf-b-stage"
          >
            {(s) => (
              <div className="mf-b-rulecard">
                <div className="mf-b-rulecard-head">
                  <Text className="mf-b-rulecard-tag">If Plan = Agency</Text>
                  <States
                    value={s.on ? "shown" : "hidden"}
                    align="end"
                    className="mf-b-rulecard-state"
                    states={{
                      hidden: <Text className="mf-b-rulecard-off">Paused</Text>,
                      shown: <Text className="mf-b-rulecard-on">Active</Text>,
                    }}
                  />
                </div>
                <div className="mf-b-rulecard-row">
                  <div className="mf-b-rulecard-copy">
                    <Text className="mf-b-rulecard-title">
                      Show billing step
                    </Text>
                    <Text className="mf-b-rulecard-sub">
                      Validated on every submission
                    </Text>
                  </div>
                  <Toggle on={s.on} />
                </div>
                <div className="mf-b-rulecard-foot" aria-hidden>
                  <Bar w={78} h={6} tone={3} />
                  <Bar w={46} h={6} tone={2} />
                </div>
              </div>
            )}
          </Stage>
        </div>
      }
    >
      Branch any step or field from previous answers, enforced server-side too.
    </Tile>
  );
}

/* ---------------- 5. Webhooks (Diagram, 1x1) ---------------- */

const DESTS = [
  { id: "slack", label: "Slack", brand: "slack" as const },
  { id: "linear", label: "Linear", brand: "linear" as const },
  { id: "sheets", label: "Sheets", brand: "google-sheets" as const },
];

function WebhooksTile() {
  const [ref, width] = usePictureWidth();
  return (
    <Tile
      area="routes"
      tone="tint"
      title={<b>Signed webhooks, zero drops.</b>}
      picture={
        <div ref={ref} className="mf-b-pic mf-b-pic--full">
          <Stage<Beat>
            width={width}
            height={204}
            initial={before}
            poster={after}
            play="once"
            script={beat(4)}
            className="mf-b-stage"
          >
            {(s, rect) => {
              const right = (r: Rect) => ({
                x: r.x + r.width,
                y: r.y + r.height / 2,
              });
              const left = (r: Rect) => ({
                x: r.x,
                y: r.y + r.height / 2,
              });
              const from = rect("event-src");
              return (
                <>
                  <span
                    className="mf-b-src"
                    data-target="event-src"
                    data-on={s.on || undefined}
                  >
                    <span className="mf-b-src-tag">HMAC-256</span>
                    <Text className="mf-b-src-name">Submit</Text>
                  </span>
                  <div className="mf-b-dests">
                    {DESTS.map((d) => (
                      <span
                        key={d.id}
                        className="mf-b-dest"
                        data-target={`dest-${d.id}`}
                        data-on={s.on || undefined}
                      >
                        <BrandMark brand={d.brand} size={18} tile={false} />
                        <Text className="mf-b-dest-name">{d.label}</Text>
                      </span>
                    ))}
                  </div>
                  {from.width > 0 &&
                    DESTS.map((d, i) => {
                      const to = rect(`dest-${d.id}`);
                      return to.width > 0 ? (
                        <Connector
                          key={d.id}
                          from={right(from)}
                          to={left(to)}
                          route="step"
                          show={s.on}
                          className={`mf-b-conn mf-b-conn--${i}`}
                        />
                      ) : null;
                    })}
                </>
              );
            }}
          </Stage>
        </div>
      }
    >
      Ten events with automatic 15s and 60s retries plus a full delivery log.
    </Tile>
  );
}

/* ---------------- 6. 23 Field Types (Collection, 3x1) ---------------- */

const FIELD_ROWS = [
  [
    "Short answer",
    "Long answer",
    "Email",
    "Phone",
    "URL",
    "Password",
    "Number",
    "Date",
    "Time",
    "Dropdown",
  ],
  [
    "Multi-select",
    "Radio group",
    "Checkbox group",
    "Single checkbox",
    "Switch",
    "Slider",
    "Star rating",
    "One-time code",
  ],
  [
    "File upload",
    "Hidden field",
    "Heading",
    "Paragraph",
    "Divider",
    "Half width",
    "Third width",
    "Regex rules",
    "Min / Max",
  ],
];

function FieldCollectionTile() {
  return (
    <Tile
      area="fields"
      title={<b>Every field type, ready to validate.</b>}
      picture={
        <div className="mf-b-pic mf-b-pic--collection">
          <Stage<Beat>
            width={1420}
            height={148}
            initial={before}
            poster={after}
            play="once"
            script={beat(5)}
            className="mf-b-stage"
          >
            {(s) => (
              <div className="mf-b-pills" data-crop="" data-on={s.on || undefined}>
                {FIELD_ROWS.map((row, idx) => (
                  <div
                    key={idx}
                    className="mf-b-pills-row"
                    style={{
                      ["--dir" as string]: idx % 2 ? 1 : -1,
                      ["--off" as string]: `${[40, 10, 28][idx]}px`,
                    }}
                  >
                    {row.map((label) => (
                      <span key={label} className="mf-b-pill">
                        {label}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </Stage>
        </div>
      }
    >
      Full, half, or third-column layouts that stack cleanly on every phone.
    </Tile>
  );
}

export function BentoGrid() {
  return (
    <div className="mf-look mf-bento">
      <div className="mf-b-grid">
        <ResponsesTile />
        <FieldCountTile />
        <MagicLinkTile />
        <LogicTile />
        <WebhooksTile />
        <FieldCollectionTile />
      </div>
    </div>
  );
}
