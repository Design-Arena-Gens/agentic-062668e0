'use client';

import { useMemo, useState } from "react";
import { AutomationPanel } from "@/components/AutomationPanel";
import { CampaignTable } from "@/components/CampaignTable";
import { ContentIdeaGenerator } from "@/components/ContentIdeaGenerator";
import { InsightsPanel } from "@/components/InsightsPanel";
import { MetricCard } from "@/components/MetricCard";
import { ScheduleBoard } from "@/components/ScheduleBoard";
import { Sidebar } from "@/components/Sidebar";
import { SignalList } from "@/components/SignalList";
import { StageStrip } from "@/components/StageStrip";
import { TaskBoard } from "@/components/TaskBoard";
import { WorkflowBuilder } from "@/components/WorkflowBuilder";
import {
  automations as seedAutomations,
  campaigns as seedCampaigns,
  contentIdeas as seedContentIdeas,
  insights as seedInsights,
  intelligenceSignals as seedSignals,
  scheduledPosts as seedScheduledPosts,
  tasks as seedTasks
} from "@/lib/data";
import { ContentIdea, ScheduledPost, Task } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";
import clsx from "clsx";

interface AILog {
  id: string;
  summary: string;
  timestamp: Date;
  detail: string;
}

export default function Page() {
  const [campaigns] = useState(seedCampaigns);
  const [tasks, setTasks] = useState(seedTasks);
  const [scheduledPosts, setScheduledPosts] = useState(seedScheduledPosts);
  const [contentIdeas, setContentIdeas] = useState(seedContentIdeas);
  const [automations] = useState(seedAutomations);
  const [insights] = useState(seedInsights);
  const [signals] = useState(seedSignals);
  const [aiLog, setAiLog] = useState<AILog[]>([
    {
      id: "log-1",
      summary: "Optimized ICU awareness runway and reallocated budget to reels.",
      timestamp: new Date(),
      detail: "Rebalanced mix after AI detected 3.1x uplift via reels vs static posts."
    },
    {
      id: "log-2",
      summary: "Triggered compliance fast-lane for dialysis FAQ corrections.",
      timestamp: new Date(Date.now() - 1000 * 60 * 37),
      detail: "Mitigated misinformation within 27 minutes via myth-buster asset."
    }
  ]);

  const metrics = useMemo(() => {
    const liveAutomations = automations.filter((automation) => automation.enabled).length;
    const inMotionTasks = tasks.filter((task) => task.status !== "completed").length;
    const readyPosts = scheduledPosts.filter((post) => post.status !== "published").length;
    const workflowCoverage = Math.min(100, Math.round((tasks.length / 24) * 100));

    return [
      {
        title: "Workflow Coverage",
        value: `${workflowCoverage}%`,
        delta: "+8%",
        sublabel: "AI coverage across campaign stages"
      },
      {
        title: "Active Automations",
        value: `${liveAutomations}`,
        delta: "↑ 2 live",
        sublabel: "Safeguards and proactive nudges",
        tone: "success" as const
      },
      {
        title: "Execution Load",
        value: `${inMotionTasks}`,
        delta: "3 tasks queued",
        sublabel: "Tasks in flight across teams",
        tone: "warning" as const
      },
      {
        title: "Launch Queue",
        value: `${readyPosts}`,
        delta: "Schedules synced",
        sublabel: "Posts awaiting publishing"
      }
    ];
  }, [automations, scheduledPosts, tasks]);

  const handleWorkflowGenerated = ({
    tasks: generatedTasks,
    schedule,
    ideas,
    campaign
  }: {
    tasks: Task[];
    schedule: ScheduledPost[];
    ideas: ContentIdea[];
    campaign: (typeof seedCampaigns)[number];
  }) => {
    setTasks((prev) => [...generatedTasks, ...prev]);
    setScheduledPosts((prev) => [...schedule, ...prev]);
    setContentIdeas((prev) => [...ideas, ...prev]);
    setAiLog((prev) => [
      {
        id: `log-${Date.now()}`,
        summary: `AI orchestrated ${generatedTasks.length} tasks and ${schedule.length} runway slots for ${campaign.name}.`,
        timestamp: new Date(),
        detail: `Blended objective "${campaign.objective.replace("_", " ")}" with ${campaign.platforms.join(
          ", "
        )} mix and injected ${ideas.length} content sparks.`
      },
      ...prev
    ]);
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <main style={{ display: "grid", gap: "1.5rem" }}>
        <section id="command" style={{ display: "grid", gap: "1.25rem" }}>
          <div
            className="surface"
            style={{
              padding: "1.5rem",
              display: "grid",
              gap: "0.75rem",
              background: "linear-gradient(135deg, rgba(0,85,255,0.07), rgba(123,97,255,0.07))"
            }}
          >
            <div className="badge">Bharat Life Care · Executive Ops</div>
            <h2 className="headline">Agentic Social Media Manager</h2>
            <p className="muted" style={{ margin: 0 }}>
              Central nervous system for strategies, creatives, compliance and outcomes across Bharat-first
              channels.
            </p>
          </div>
          <div className="grid grid-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            {metrics.map((metric) => (
              <MetricCard key={metric.title} {...metric} />
            ))}
          </div>
        </section>

        <StageStrip />

        <section id="workflow" style={{ display: "grid", gap: "1.25rem" }}>
          <WorkflowBuilder onWorkflowGenerated={handleWorkflowGenerated} />
          <div className="surface" style={{ padding: "1.5rem", display: "grid", gap: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <h2 className="section-title" style={{ margin: 0 }}>
                AI Command Log
              </h2>
              <span className="pill">{aiLog.length} actions</span>
            </div>
            <div style={{ display: "grid", gap: "0.85rem" }}>
              {aiLog.map((log) => (
                <div
                  key={log.id}
                  style={{
                    borderRadius: "14px",
                    border: "1px solid rgba(15, 23, 42, 0.08)",
                    padding: "0.9rem 1.1rem",
                    display: "grid",
                    gap: "0.3rem",
                    background: "rgba(255,255,255,0.95)"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong>{log.summary}</strong>
                    <span className="muted" style={{ fontSize: "0.75rem" }}>
                      {formatDistanceToNow(log.timestamp, { addSuffix: true })}
                    </span>
                  </div>
                  <div className="muted" style={{ fontSize: "0.85rem" }}>
                    {log.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="operations" style={{ display: "grid", gap: "1.25rem" }}>
          <CampaignTable campaigns={campaigns} />
          <TaskBoard tasks={tasks} />
          <ScheduleBoard posts={scheduledPosts} />
        </section>

        <section id="automation" style={{ display: "grid", gap: "1.25rem" }}>
          <AutomationPanel automations={automations} />
        </section>

        <section
          id="intelligence"
          style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}
        >
          <SignalList signals={signals} />
          <InsightsPanel insights={insights} />
        </section>

        <section id="content" style={{ display: "grid", gap: "1.25rem" }}>
          <ContentIdeaGenerator
            ideas={contentIdeas}
            onRequestNewIdea={() => {
              // basic remix by cloning the top idea with slight variations to simulate AI spin.
              setContentIdeas((prev) => {
                const seed = prev[0] ?? seedContentIdeas[0];
                const remix: ContentIdea = {
                  ...seed,
                  id: `idea-${Date.now()}`,
                  theme: `${seed.theme} · Remix`,
                  stage: seed.stage,
                  hook: `Remix: ${seed.hook} (localized)`,
                  cta: seed.cta.replace("Bharat", "Bharat Life Care"),
                  aiOutline: seed.aiOutline.map((line, idx) =>
                    idx === 1 ? `${line} · localized testimonials` : line
                  )
                };
                return [remix, ...prev];
              });
              setAiLog((prev) => [
                {
                  id: `log-${Date.now()}-remix`,
                  summary: "Generated remix idea with localized narrative.",
                  timestamp: new Date(),
                  detail: "Cloned high-performing concept for rapid regional activation."
                },
                ...prev
              ]);
            }}
          />
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <div className="surface" style={{ padding: "1.5rem", display: "grid", gap: "0.75rem" }}>
            <h2 className="section-title" style={{ margin: 0 }}>
              Governance & Next Actions
            </h2>
            <div className="grid grid-2">
              <GovernanceCallout
                title="Compliance Synchronization"
                items={[
                  "Dialysis myth-buster fast tracked · ready for legal sign-off.",
                  "Women's wellness recap auto-archived with audit trail."
                ]}
              />
              <GovernanceCallout
                title="Next AI Objectives"
                items={[
                  "Launch omni-channel drip for home care program.",
                  "Pilot patient community AMA with medical directors."
                ]}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function GovernanceCallout({ title, items }: { title: string; items: string[] }) {
  return (
    <div
      style={{
        borderRadius: "16px",
        padding: "1.1rem",
        border: "1px solid rgba(15, 23, 42, 0.1)",
        background: "rgba(255,255,255,0.97)",
        display: "grid",
        gap: "0.5rem"
      }}
    >
      <div style={{ fontWeight: 700 }}>{title}</div>
      <ul style={{ margin: 0, paddingLeft: "1.2rem", display: "grid", gap: "0.35rem" }}>
        {items.map((item, idx) => (
          <li key={`${title}-${idx}`} className={clsx("muted")} style={{ fontSize: "0.9rem" }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
