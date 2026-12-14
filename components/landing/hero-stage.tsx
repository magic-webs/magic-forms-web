"use client";

import {
  Badge,
  Bar,
  Button,
  Collapse,
  Icon,
  Segmented,
  Stage,
  States,
  Text,
  Window,
  type Act,
} from "@/components/stageshow-kit";
import "./magic-forms-look.css";
import "./hero-stage.css";

type HeroState = {
  size: number;
  rule: boolean;
  published: boolean;
  webhook: boolean;
};

const INITIAL: HeroState = {
  size: 0,
  rule: false,
  published: false,
  webhook: false,
};

// Poster shows the settled payoff so reduced-motion & thumbnails tell the whole story
const POSTER: HeroState = {
  size: 1,
  rule: true,
  published: true,
  webhook: true,
};

const REST = {
  wide: { x: 280, y: 342 },
  compact: { x: 110, y: 280 },
};

async function script(a: Act<HeroState>) {
  await a.wait(700);

  // Beat 1: Choose "51-200" in Team size -> reveals conditional Security review field
  await a.move({ at: "seg-mid", x: 0.72, y: 0.55 });
  await a.wait(180);
  await a.click();
  await a.set({ size: 1 });
  await a.wait(160);
  await a.set({ rule: true });
  await a.wait(750);

  // Beat 2: Publish the form -> button confirms with check + status rolls to Live
  await a.move({ at: "publish", x: 0.78, y: 0.58 });
  await a.wait(200);
  await a.click();
  await a.set({ published: true });
  await a.wait(500);

  // Beat 3: Park cursor cleanly and fire the live webhook delivery satellite
  await a.move("rest");
  await a.set({ webhook: true });
  await a.wait(2400);

  // Beat 4: Clean reverse-stagger reset around the anchor so the loop has no seam
  await a.set({ webhook: false });
  await a.wait(140);
  await a.set({ published: false });
  await a.wait(140);
  await a.set({ rule: false, size: 0 });
  await a.wait(450);
}

export function HeroStage() {
  return (
    <div className="mf-look mf-hero">
      <Stage<HeroState>
        width={640}
        height={426}
        compact={{ below: 540, width: 358, height: 348 }}
        initial={INITIAL}
        poster={POSTER}
        script={script}
        play="loop"
        greys="cool"
        cursor={{ at: REST, style: "arrow", ripple: true }}
      >
        {(s, _rect, layout) => {
          const compact = layout === "compact";
          return (
            <>
              <Window
                className="mf-h-win"
                title={compact ? "Demo request" : undefined}
                sidebarWidth={compact ? undefined : 132}
                body={{ "data-crop": "" }}
                sidebar={
                  compact ? undefined : (
                    <aside className="mf-h-side">
                      <div className="mf-h-brand">
                        <img
                          src="/images/logo-mark.png"
                          alt=""
                          width={18}
                          height={18}
                          className="mf-h-brand-img"
                        />
                        <Text className="mf-h-brand-name">Acme Inc</Text>
                      </div>
                      {[
                        { w: 48, active: true },
                        { w: 66, active: false },
                        { w: 54, active: false },
                        { w: 42, active: false },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="mf-h-nav"
                          data-active={item.active || undefined}
                        >
                          <Bar w={12} h={12} r={3} tone={item.active ? 5 : 2} />
                          <Bar w={item.w} h={6} tone={item.active ? 5 : 2} />
                        </div>
                      ))}
                    </aside>
                  )
                }
              >
                <div className="mf-h-main">
                  <div className="mf-h-head">
                    <div className="mf-h-heading">
                      <Text className="mf-h-title">Demo request</Text>
                      {!compact && (
                        <States
                          value={s.published ? "live" : "draft"}
                          align="start"
                          states={{
                            draft: <Badge tone="neutral" dot>Draft</Badge>,
                            live: <Badge tone="accent" dot>/f/acme/demo</Badge>,
                          }}
                        />
                      )}
                    </div>
                    <Button
                      data-target="publish"
                      variant="primary"
                      size="medium"
                      icon={s.published ? <Icon name="check" size={12} /> : undefined}
                    >
                      {s.published ? "Published" : "Publish"}
                    </Button>
                  </div>

                  <div className="mf-h-canvas" data-crop="">
                    <div className="mf-h-field">
                      <Text className="mf-h-label">Work email</Text>
                      <div className="mf-h-input">
                        <Text className="mf-h-value">ada@analytical.dev</Text>
                      </div>
                    </div>

                    <div className="mf-h-field">
                      <div className="mf-h-label-row">
                        <Text className="mf-h-label">Team size</Text>
                        <Text className="mf-h-hint">Drives visibility</Text>
                      </div>
                      <Segmented
                        items={["1–50", "51–200", "200+"]}
                        value={s.size}
                        targets={[undefined, "seg-mid", undefined]}
                        cursor="pointer"
                        className="mf-h-seg"
                      />
                    </div>

                    <Collapse open={s.rule} reveal="drop">
                      <div className="mf-h-cond">
                        <div className="mf-h-cond-head">
                          <Text className="mf-h-cond-rule">
                            If Team size = 51–200
                          </Text>
                          <Text className="mf-h-cond-meta">Shown automatically</Text>
                        </div>
                        <div className="mf-h-cond-box">
                          <span className="mf-h-cond-left">
                            <span className="mf-h-check" />
                            <Text className="mf-h-cond-label">
                              SOC 2 security packet
                            </Text>
                          </span>
                          <Text className="mf-h-cond-req">Required</Text>
                        </div>
                      </div>
                    </Collapse>

                    <div className="mf-h-filler" aria-hidden>
                      <Bar w={72} h={6} tone={3} />
                      <Bar w="100%" h={32} r={8} tone={1} />
                    </div>
                  </div>
                </div>
              </Window>

              <div
                className="mf-h-sat"
                data-show={s.webhook || undefined}
                aria-hidden={!s.webhook}
              >
                <div className="mf-h-sat-head">
                  <span className="mf-h-sat-dot" />
                  <Text className="mf-h-sat-event">submission.created</Text>
                  <Badge tone="success" className="mf-h-sat-ok">
                    200 OK
                  </Badge>
                </div>
                <div className="mf-h-sat-body">
                  <div>
                    <span className="mf-h-sat-k">ref</span>{" "}
                    <span className="mf-h-sat-v">&quot;conv_8f2c&quot;</span>
                  </div>
                  <div>
                    <span className="mf-h-sat-k">team</span>{" "}
                    <span className="mf-h-sat-v">&quot;51–200&quot;</span>
                  </div>
                </div>
              </div>

              <span
                data-target="rest"
                style={{
                  position: "absolute",
                  left: REST[layout].x,
                  top: REST[layout].y,
                }}
              />
            </>
          );
        }}
      </Stage>
    </div>
  );
}
