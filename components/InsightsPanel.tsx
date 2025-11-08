import { Insight } from "@/lib/types";

const impactColor: Record<Insight["impact"], string> = {
  high: "rgba(15, 157, 88, 0.15)",
  medium: "rgba(0, 85, 255, 0.15)",
  low: "rgba(123, 97, 255, 0.12)"
};

export function InsightsPanel({ insights }: { insights: Insight[] }) {
  return (
    <div className="surface" style={{ padding: "1.5rem", display: "grid", gap: "1.25rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 className="section-title" style={{ margin: 0 }}>
          Intelligence Insights
        </h2>
        <button className="action-button secondary">Share Digest</button>
      </div>
      <div className="grid grid-2">
        {insights.map((insight) => (
          <div
            key={insight.id}
            style={{
              borderRadius: "16px",
              border: "1px solid rgba(15, 23, 42, 0.08)",
              padding: "1.1rem",
              display: "grid",
              gap: "0.6rem",
              background: "rgba(255,255,255,0.96)"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <strong>{insight.title}</strong>
                <div className="muted" style={{ fontSize: "0.8rem" }}>
                  {insight.metric}
                </div>
              </div>
              <span
                className="pill"
                style={{ background: impactColor[insight.impact], color: "rgba(15,23,42,0.7)" }}
              >
                {insight.impact.toUpperCase()} IMPACT
              </span>
            </div>
            <p className="muted" style={{ margin: 0, lineHeight: 1.5 }}>
              {insight.description}
            </p>
            <div
              style={{
                borderRadius: "12px",
                background: "rgba(0, 85, 255, 0.08)",
                padding: "0.6rem 0.8rem",
                fontSize: "0.85rem",
                fontWeight: 600
              }}
            >
              Action: {insight.action}
            </div>
            <div style={{ fontSize: "0.9rem", fontWeight: 700 }}>{insight.delta}% delta</div>
          </div>
        ))}
      </div>
    </div>
  );
}
