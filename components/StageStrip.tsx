import { workflowStages } from "@/lib/data";

export function StageStrip() {
  return (
    <div
      className="surface"
      style={{
        padding: "1.5rem",
        display: "grid",
        gap: "1rem"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 className="section-title" style={{ margin: 0 }}>
          AI Workflow Spine
        </h2>
        <span className="pill">Fully Orchestrated</span>
      </div>
      <div
        style={{
          display: "grid",
          gap: "0.75rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))"
        }}
      >
        {workflowStages.map((stage, index) => (
          <div
            key={stage.id}
            style={{
              borderRadius: "16px",
              border: "1px solid rgba(15, 23, 42, 0.06)",
              padding: "1rem",
              background: "rgba(255,255,255,0.92)",
              display: "grid",
              gap: "0.4rem"
            }}
          >
            <div className="muted" style={{ fontSize: "0.75rem", fontWeight: 600 }}>
              {String(index + 1).padStart(2, "0")}
            </div>
            <div style={{ fontWeight: 700 }}>{stage.title}</div>
            <div className="muted" style={{ fontSize: "0.85rem", lineHeight: 1.5 }}>
              {stage.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
